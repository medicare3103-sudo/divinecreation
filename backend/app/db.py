from __future__ import annotations

import asyncio
import json
import uuid
from datetime import datetime, timezone
from typing import Any, Optional

from app.auth import hash_password
from app.config import settings
from app.seed_data import SEED_CATEGORIES, SEED_PRODUCTS, SEED_VERSION


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def clean_doc(doc: Optional[dict[str, Any]]) -> Optional[dict[str, Any]]:
    if not doc:
        return None
    out = dict(doc)
    out.pop("_id", None)
    return out


class DataStore:
    """Unified repository backed by MongoDB (via Motor) when available,
    with automatic fallback to a persistent local JSON store for immediate
    zero-setup development and testing."""

    def __init__(self) -> None:
        self.mode: str = "json"
        self.mongo_client = None
        self.mongo_db = None
        self._lock = asyncio.Lock()
        self._cache: dict[str, Any] = {
            "seed_version": "",
            "categories": [],
            "products": [],
            "enquiries": [],
            "admins": [],
        }

    async def init(self) -> None:
        if settings.MONGODB_URI:
            try:
                from motor.motor_asyncio import AsyncIOMotorClient

                client = AsyncIOMotorClient(
                    settings.MONGODB_URI, serverSelectionTimeoutMS=10000
                )
                await client.admin.command("ping")
                self.mongo_client = client
                self.mongo_db = client[settings.MONGODB_DB_NAME]
                self.mode = "mongodb"
                print(f"[DB] Connected to MongoDB database: {settings.MONGODB_DB_NAME}")
                await self._seed_mongo()
                return
            except Exception as exc:
                print(f"[DB] MongoDB unavailable ({exc}). Falling back to local JSON store.")

        self.mode = "json"
        await self._load_json()
        await self._seed_json()

    async def close(self) -> None:
        if self.mongo_client:
            self.mongo_client.close()

    # ---------- JSON helpers ----------
    async def _load_json(self) -> None:
        if settings.DATA_FILE.exists():
            try:
                raw = settings.DATA_FILE.read_text(encoding="utf-8")
                loaded = json.loads(raw)
                self._cache["seed_version"] = loaded.get("seed_version", "")
                for key in ("categories", "products", "enquiries", "admins"):
                    self._cache[key] = loaded.get(key, [])
                return
            except Exception as exc:
                print(f"[DB] Failed reading JSON store ({exc}); re-initializing.")
        self._cache = {
            "seed_version": "",
            "categories": [],
            "products": [],
            "enquiries": [],
            "admins": [],
        }

    async def _save_json(self) -> None:
        tmp = settings.DATA_FILE.with_suffix(".tmp")
        tmp.write_text(json.dumps(self._cache, indent=2, ensure_ascii=False), encoding="utf-8")
        tmp.replace(settings.DATA_FILE)

    async def _seed_json(self) -> None:
        async with self._lock:
            changed = False
            needs_catalog_reset = (
                self._cache.get("seed_version") != SEED_VERSION
                or not self._cache["categories"]
                or not self._cache["products"]
            )
            if needs_catalog_reset:
                # Preserve existing enquiries and admin accounts while migrating catalogue to final 9 categories
                now = utc_now_iso()
                self._cache["categories"] = [{**c, "created_at": now} for c in SEED_CATEGORIES]
                self._cache["products"] = [
                    {**p, "created_at": now, "updated_at": now} for p in SEED_PRODUCTS
                ]
                self._cache["seed_version"] = SEED_VERSION
                changed = True
            if not any(a["email"] == settings.ADMIN_EMAIL for a in self._cache["admins"]):
                self._cache["admins"].append(
                    {
                        "id": f"admin-{uuid.uuid4().hex[:8]}",
                        "email": settings.ADMIN_EMAIL,
                        "name": "Divine Creation Admin",
                        "password_hash": hash_password(settings.ADMIN_PASSWORD),
                        "role": "admin",
                        "created_at": utc_now_iso(),
                    }
                )
                changed = True
            if changed:
                await self._save_json()

    async def _seed_mongo(self) -> None:
        assert self.mongo_db is not None
        meta = await self.mongo_db.meta.find_one({"_id": "catalog"})
        if not meta or meta.get("seed_version") != SEED_VERSION:
            now = utc_now_iso()
            await self.mongo_db.categories.delete_many({})
            await self.mongo_db.products.delete_many({})
            await self.mongo_db.categories.insert_many(
                [{**c, "created_at": now} for c in SEED_CATEGORIES]
            )
            await self.mongo_db.products.insert_many(
                [{**p, "created_at": now, "updated_at": now} for p in SEED_PRODUCTS]
            )
            await self.mongo_db.meta.update_one(
                {"_id": "catalog"},
                {"$set": {"seed_version": SEED_VERSION, "updated_at": now}},
                upsert=True,
            )

        existing_admin = await self.mongo_db.admins.find_one({"email": settings.ADMIN_EMAIL})
        if not existing_admin:
            await self.mongo_db.admins.insert_one(
                {
                    "id": f"admin-{uuid.uuid4().hex[:8]}",
                    "email": settings.ADMIN_EMAIL,
                    "name": "Divine Creation Admin",
                    "password_hash": hash_password(settings.ADMIN_PASSWORD),
                    "role": "admin",
                    "created_at": utc_now_iso(),
                }
            )
        await self.mongo_db.products.create_index("slug", unique=True)
        await self.mongo_db.categories.create_index("slug", unique=True)

    # ---------- Admin ----------
    async def get_admin_by_email(self, email: str) -> Optional[dict[str, Any]]:
        email_norm = email.strip().lower()
        if self.mode == "mongodb":
            return clean_doc(await self.mongo_db.admins.find_one({"email": email_norm}))
        return next(
            (dict(a) for a in self._cache["admins"] if a["email"] == email_norm), None
        )

    # ---------- Categories ----------
    async def list_categories(self, *, published_only: bool = False) -> list[dict[str, Any]]:
        if self.mode == "mongodb":
            query = {"is_published": {"$ne": False}} if published_only else {}
            docs = await self.mongo_db.categories.find(query).sort("display_order", 1).to_list(200)
            return [clean_doc(d) for d in docs]
        items = [dict(c) for c in self._cache["categories"]]
        if published_only:
            items = [c for c in items if c.get("is_published", True)]
        return sorted(items, key=lambda x: (x.get("display_order", 99), x.get("name", "")))

    async def create_category(self, data: dict[str, Any]) -> dict[str, Any]:
        doc = {
            **data,
            "id": data.get("id") or f"cat-{uuid.uuid4().hex[:8]}",
            "is_published": data.get("is_published", True),
            "created_at": utc_now_iso(),
        }
        if self.mode == "mongodb":
            await self.mongo_db.categories.insert_one(dict(doc))
            return doc
        async with self._lock:
            self._cache["categories"].append(doc)
            await self._save_json()
        return doc

    async def update_category(self, cat_id: str, patch: dict[str, Any]) -> Optional[dict[str, Any]]:
        updates = {k: v for k, v in patch.items() if v is not None}
        if not updates:
            cats = await self.list_categories()
            return next((c for c in cats if c["id"] == cat_id), None)
        updates["updated_at"] = utc_now_iso()
        if self.mode == "mongodb":
            await self.mongo_db.categories.update_one({"id": cat_id}, {"$set": updates})
            return clean_doc(await self.mongo_db.categories.find_one({"id": cat_id}))
        async with self._lock:
            for idx, c in enumerate(self._cache["categories"]):
                if c["id"] == cat_id:
                    updated = {**c, **updates}
                    self._cache["categories"][idx] = updated
                    await self._save_json()
                    return dict(updated)
        return None

    async def reorder_categories(self, ordered_ids: list[str]) -> list[dict[str, Any]]:
        if self.mode == "mongodb":
            for pos, cid in enumerate(ordered_ids, start=1):
                await self.mongo_db.categories.update_one(
                    {"id": cid}, {"$set": {"display_order": pos, "updated_at": utc_now_iso()}}
                )
            return await self.list_categories()
        async with self._lock:
            order_map = {cid: pos for pos, cid in enumerate(ordered_ids, start=1)}
            for idx, c in enumerate(self._cache["categories"]):
                if c["id"] in order_map:
                    self._cache["categories"][idx] = {
                        **c,
                        "display_order": order_map[c["id"]],
                        "updated_at": utc_now_iso(),
                    }
            await self._save_json()
        return await self.list_categories()

    async def delete_category(self, cat_id: str) -> bool:
        if self.mode == "mongodb":
            res = await self.mongo_db.categories.delete_one({"id": cat_id})
            return res.deleted_count > 0
        async with self._lock:
            before = len(self._cache["categories"])
            self._cache["categories"] = [c for c in self._cache["categories"] if c["id"] != cat_id]
            if len(self._cache["categories"]) < before:
                await self._save_json()
                return True
        return False

    # ---------- Products ----------
    async def list_products(
        self,
        *,
        category: Optional[str] = None,
        fabric_type: Optional[str] = None,
        composition: Optional[str] = None,
        gsm_min: Optional[int] = None,
        gsm_max: Optional[int] = None,
        width: Optional[str] = None,
        color: Optional[str] = None,
        application: Optional[str] = None,
        q: Optional[str] = None,
        featured: Optional[bool] = None,
        published_only: bool = False,
    ) -> list[dict[str, Any]]:
        if self.mode == "mongodb":
            docs = await self.mongo_db.products.find().sort("display_order", 1).to_list(500)
            items = [clean_doc(d) for d in docs]
        else:
            items = [dict(p) for p in self._cache["products"]]

        def matches(p: dict[str, Any]) -> bool:
            if published_only and not p.get("is_published", True):
                return False
            if category and p.get("category_slug", "").lower() != category.lower():
                return False
            if fabric_type and fabric_type.lower() not in p.get("fabric_type", "").lower():
                return False
            if composition and composition.lower() not in p.get("composition", "").lower():
                return False
            raw_gsm = p.get("gsm")
            if gsm_min is not None and (raw_gsm is None or int(raw_gsm) < gsm_min):
                return False
            if gsm_max is not None and (raw_gsm is None or int(raw_gsm) > gsm_max):
                return False
            if width and width.lower() not in p.get("width", "").lower():
                return False
            if color:
                colors = [str(c).lower() for c in p.get("colors", [])]
                if not any(color.lower() in c for c in colors):
                    return False
            if application:
                apps = [str(a).lower() for a in p.get("applications", [])]
                if not any(application.lower() in a for a in apps):
                    return False
            if featured is not None and bool(p.get("featured")) != featured:
                return False
            if q:
                hay = " ".join(
                    [
                        p.get("name", ""),
                        p.get("category_name", ""),
                        p.get("fabric_type", ""),
                        p.get("composition", ""),
                        p.get("weave", ""),
                        p.get("finish", ""),
                        p.get("description", ""),
                        " ".join(p.get("colors", [])),
                        " ".join(p.get("applications", [])),
                    ]
                ).lower()
                if q.lower() not in hay:
                    return False
            return True

        filtered = [p for p in items if matches(p)]
        return sorted(filtered, key=lambda x: (x.get("display_order", 999), x.get("name", "")))

    async def get_product_by_slug(self, slug: str) -> Optional[dict[str, Any]]:
        if self.mode == "mongodb":
            return clean_doc(await self.mongo_db.products.find_one({"slug": slug}))
        return next((dict(p) for p in self._cache["products"] if p["slug"] == slug), None)

    async def get_product_by_id(self, product_id: str) -> Optional[dict[str, Any]]:
        if self.mode == "mongodb":
            return clean_doc(await self.mongo_db.products.find_one({"id": product_id}))
        return next((dict(p) for p in self._cache["products"] if p["id"] == product_id), None)

    async def create_product(self, data: dict[str, Any]) -> dict[str, Any]:
        now = utc_now_iso()
        doc = {
            **data,
            "id": data.get("id") or f"prod-{uuid.uuid4().hex[:8]}",
            "is_published": data.get("is_published", True),
            "created_at": now,
            "updated_at": now,
        }
        if self.mode == "mongodb":
            await self.mongo_db.products.insert_one(dict(doc))
            return doc
        async with self._lock:
            self._cache["products"].append(doc)
            await self._save_json()
        return doc

    async def update_product(self, product_id: str, patch: dict[str, Any]) -> Optional[dict[str, Any]]:
        updates = dict(patch)
        if not updates:
            return await self.get_product_by_id(product_id)
        updates["updated_at"] = utc_now_iso()
        if self.mode == "mongodb":
            await self.mongo_db.products.update_one({"id": product_id}, {"$set": updates})
            return await self.get_product_by_id(product_id)
        async with self._lock:
            for idx, p in enumerate(self._cache["products"]):
                if p["id"] == product_id:
                    updated = {**p, **updates}
                    self._cache["products"][idx] = updated
                    await self._save_json()
                    return dict(updated)
        return None

    async def reorder_products(self, ordered_ids: list[str]) -> list[dict[str, Any]]:
        if self.mode == "mongodb":
            for pos, pid in enumerate(ordered_ids, start=1):
                await self.mongo_db.products.update_one(
                    {"id": pid}, {"$set": {"display_order": pos, "updated_at": utc_now_iso()}}
                )
            return await self.list_products()
        async with self._lock:
            order_map = {pid: pos for pos, pid in enumerate(ordered_ids, start=1)}
            for idx, p in enumerate(self._cache["products"]):
                if p["id"] in order_map:
                    self._cache["products"][idx] = {
                        **p,
                        "display_order": order_map[p["id"]],
                        "updated_at": utc_now_iso(),
                    }
            await self._save_json()
        return await self.list_products()

    async def delete_product(self, product_id: str) -> bool:
        if self.mode == "mongodb":
            res = await self.mongo_db.products.delete_one({"id": product_id})
            return res.deleted_count > 0
        async with self._lock:
            before = len(self._cache["products"])
            self._cache["products"] = [p for p in self._cache["products"] if p["id"] != product_id]
            if len(self._cache["products"]) < before:
                await self._save_json()
                return True
        return False

    # ---------- Enquiries ----------
    async def create_enquiry(self, data: dict[str, Any]) -> dict[str, Any]:
        ref = f"DC-{datetime.now(timezone.utc).strftime('%Y%m%d')}-{uuid.uuid4().hex[:5].upper()}"
        doc = {
            **data,
            "id": f"enq-{uuid.uuid4().hex[:10]}",
            "reference_id": ref,
            "status": "New",
            "admin_notes": "",
            "created_at": utc_now_iso(),
            "updated_at": utc_now_iso(),
        }
        doc.pop("website", None)
        if self.mode == "mongodb":
            await self.mongo_db.enquiries.insert_one(dict(doc))
            return doc
        async with self._lock:
            self._cache["enquiries"].insert(0, doc)
            await self._save_json()
        return doc

    async def list_enquiries(
        self,
        *,
        country: Optional[str] = None,
        product: Optional[str] = None,
        status: Optional[str] = None,
        q: Optional[str] = None,
    ) -> list[dict[str, Any]]:
        if self.mode == "mongodb":
            docs = await self.mongo_db.enquiries.find().sort("created_at", -1).to_list(1000)
            items = [clean_doc(d) for d in docs]
        else:
            items = sorted(
                [dict(e) for e in self._cache["enquiries"]],
                key=lambda x: x.get("created_at", ""),
                reverse=True,
            )

        out = []
        for e in items:
            if country and country.lower() not in e.get("country", "").lower():
                continue
            if product:
                blob = f"{e.get('fabric_category', '')} {e.get('fabric_requirement', '')} {e.get('product_slug', '')}".lower()
                if product.lower() not in blob:
                    continue
            if status and e.get("status", "").lower() != status.lower():
                continue
            if q:
                blob = " ".join(
                    [
                        e.get("reference_id", ""),
                        e.get("full_name", ""),
                        e.get("company_name", ""),
                        e.get("business_email", ""),
                        e.get("country", ""),
                        e.get("fabric_category", ""),
                        e.get("fabric_requirement", ""),
                    ]
                ).lower()
                if q.lower() not in blob:
                    continue
            out.append(e)
        return out

    async def update_enquiry(
        self, enquiry_id: str, status_value: str, admin_notes: Optional[str] = None
    ) -> Optional[dict[str, Any]]:
        updates: dict[str, Any] = {
            "status": status_value,
            "updated_at": utc_now_iso(),
        }
        if admin_notes is not None:
            updates["admin_notes"] = admin_notes
        if self.mode == "mongodb":
            await self.mongo_db.enquiries.update_one({"id": enquiry_id}, {"$set": updates})
            return clean_doc(await self.mongo_db.enquiries.find_one({"id": enquiry_id}))
        async with self._lock:
            for idx, e in enumerate(self._cache["enquiries"]):
                if e["id"] == enquiry_id:
                    updated = {**e, **updates}
                    self._cache["enquiries"][idx] = updated
                    await self._save_json()
                    return dict(updated)
        return None

    async def delete_enquiry(self, enquiry_id: str) -> bool:
        if self.mode == "mongodb":
            res = await self.mongo_db.enquiries.delete_one({"id": enquiry_id})
            return res.deleted_count > 0
        async with self._lock:
            before = len(self._cache["enquiries"])
            self._cache["enquiries"] = [e for e in self._cache["enquiries"] if e["id"] != enquiry_id]
            if len(self._cache["enquiries"]) < before:
                await self._save_json()
                return True
        return False


db = DataStore()
