from __future__ import annotations

import csv
import io
import uuid
from collections import Counter
from pathlib import Path
from typing import Optional

from fastapi import APIRouter, Depends, File, HTTPException, Query, UploadFile, status
from fastapi.responses import StreamingResponse

from app.auth import create_access_token, get_current_admin, verify_password
from app.config import settings
from app.db import db
from app.models import (
    ENQUIRY_STATUSES,
    AdminLoginRequest,
    CategoryCreate,
    CategoryUpdate,
    EnquiryStatusUpdate,
    ProductCreate,
    ProductUpdate,
    ReorderRequest,
)

router = APIRouter(prefix="/api/admin", tags=["admin"])

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}


@router.post("/login")
async def admin_login(payload: AdminLoginRequest):
    admin = await db.get_admin_by_email(payload.email)
    if not admin or not verify_password(payload.password, admin["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )
    token = create_access_token(subject=admin["email"], role=admin.get("role", "admin"))
    return {
        "access_token": token,
        "token_type": "bearer",
        "admin": {
            "email": admin["email"],
            "name": admin.get("name", "Admin"),
            "role": admin.get("role", "admin"),
        },
    }


@router.get("/me")
async def admin_me(current=Depends(get_current_admin)):
    return {"email": current.get("sub"), "role": current.get("role"), "storage_mode": db.mode}


@router.get("/dashboard")
async def admin_dashboard(current=Depends(get_current_admin)):
    products = await db.list_products()
    categories = await db.list_categories()
    enquiries = await db.list_enquiries()

    by_status = Counter(e.get("status", "New") for e in enquiries)
    by_country = Counter(e.get("country", "Unknown") for e in enquiries)
    by_category = Counter(e.get("fabric_category", "General") for e in enquiries)

    return {
        "storage_mode": db.mode,
        "counts": {
            "products": len(products),
            "published_products": sum(1 for p in products if p.get("is_published", True)),
            "live_products": sum(1 for p in products if p.get("is_published", True)),
            "categories": len(categories),
            "published_categories": sum(1 for c in categories if c.get("is_published", True)),
            "enquiries": len(enquiries),
            "new_enquiries": by_status.get("New", 0),
            "sample_requests": sum(
                1
                for e in enquiries
                if "sample" in str(e.get("enquiry_type", "")).lower()
                or "sample" in str(e.get("estimated_quantity", "")).lower()
                or e.get("status") == "Sample Requested"
            ),
            "quotations_sent": by_status.get("Quotation Sent", 0),
        },
        "enquiries_by_status": {s: by_status.get(s, 0) for s in ENQUIRY_STATUSES},
        "top_countries": [
            {"country": k, "count": v} for k, v in by_country.most_common(6)
        ],
        "top_categories": [
            {"category": k, "count": v} for k, v in by_category.most_common(6)
        ],
        "recent_enquiries": enquiries[:8],
    }


# ---------- Products CRUD ----------
@router.get("/products")
async def admin_list_products(current=Depends(get_current_admin)):
    return await db.list_products()


@router.post("/products", status_code=status.HTTP_201_CREATED)
async def admin_create_product(payload: ProductCreate, current=Depends(get_current_admin)):
    existing = await db.get_product_by_slug(payload.slug)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A product with this slug already exists.",
        )
    return await db.create_product(payload.model_dump())


@router.post("/products/reorder")
async def admin_reorder_products(payload: ReorderRequest, current=Depends(get_current_admin)):
    return await db.reorder_products(payload.ordered_ids)


@router.put("/products/{product_id}")
async def admin_update_product(
    product_id: str, payload: ProductUpdate, current=Depends(get_current_admin)
):
    updated = await db.update_product(product_id, payload.model_dump(exclude_unset=True))
    if not updated:
        raise HTTPException(status_code=404, detail="Product not found.")
    return updated


@router.delete("/products/{product_id}")
async def admin_delete_product(product_id: str, current=Depends(get_current_admin)):
    ok = await db.delete_product(product_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Product not found.")
    return {"deleted": True, "id": product_id}


# ---------- Categories CRUD ----------
@router.get("/categories")
async def admin_list_categories(current=Depends(get_current_admin)):
    return await db.list_categories()


@router.post("/categories", status_code=status.HTTP_201_CREATED)
async def admin_create_category(payload: CategoryCreate, current=Depends(get_current_admin)):
    return await db.create_category(payload.model_dump())


@router.post("/categories/reorder")
async def admin_reorder_categories(payload: ReorderRequest, current=Depends(get_current_admin)):
    return await db.reorder_categories(payload.ordered_ids)


@router.put("/categories/{cat_id}")
async def admin_update_category(
    cat_id: str, payload: CategoryUpdate, current=Depends(get_current_admin)
):
    updated = await db.update_category(cat_id, payload.model_dump(exclude_unset=True))
    if not updated:
        raise HTTPException(status_code=404, detail="Category not found.")
    return updated


@router.delete("/categories/{cat_id}")
async def admin_delete_category(cat_id: str, current=Depends(get_current_admin)):
    ok = await db.delete_category(cat_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Category not found.")
    return {"deleted": True, "id": cat_id}


# ---------- Image Upload ----------
@router.post("/upload")
async def admin_upload_image(
    file: UploadFile = File(...), current=Depends(get_current_admin)
):
    ext = Path(file.filename or "").suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file type. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}",
        )
    content = await file.read()
    if len(content) > settings.MAX_UPLOAD_MB * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File exceeds {settings.MAX_UPLOAD_MB} MB limit.",
        )
    filename = f"fabric-{uuid.uuid4().hex[:12]}{ext}"
    dest = settings.UPLOAD_DIR / filename
    dest.write_bytes(content)
    return {"url": f"/uploads/{filename}", "filename": filename}


# ---------- Enquiries ----------
@router.get("/enquiries")
async def admin_list_enquiries(
    country: Optional[str] = Query(default=None),
    product: Optional[str] = Query(default=None),
    status_filter: Optional[str] = Query(default=None, alias="status"),
    q: Optional[str] = Query(default=None),
    current=Depends(get_current_admin),
):
    return await db.list_enquiries(
        country=country, product=product, status=status_filter, q=q
    )


@router.patch("/enquiries/{enquiry_id}")
async def admin_update_enquiry(
    enquiry_id: str, payload: EnquiryStatusUpdate, current=Depends(get_current_admin)
):
    if payload.status not in ENQUIRY_STATUSES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid status. Must be one of: {', '.join(ENQUIRY_STATUSES)}",
        )
    updated = await db.update_enquiry(enquiry_id, payload.status, payload.admin_notes)
    if not updated:
        raise HTTPException(status_code=404, detail="Enquiry not found.")
    return updated


@router.delete("/enquiries/{enquiry_id}")
async def admin_delete_enquiry(enquiry_id: str, current=Depends(get_current_admin)):
    ok = await db.delete_enquiry(enquiry_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Enquiry not found.")
    return {"deleted": True, "id": enquiry_id}


@router.get("/enquiries/export")
async def admin_export_enquiries_csv(
    country: Optional[str] = Query(default=None),
    product: Optional[str] = Query(default=None),
    status_filter: Optional[str] = Query(default=None, alias="status"),
    current=Depends(get_current_admin),
):
    rows = await db.list_enquiries(
        country=country, product=product, status=status_filter
    )
    buf = io.StringIO()
    writer = csv.writer(buf)
    headers = [
        "Reference ID",
        "Date",
        "Status",
        "Enquiry Type",
        "Full Name",
        "Company Name",
        "Business Email",
        "WhatsApp / Phone",
        "Country",
        "Buyer Type",
        "Fabric Category",
        "Fabric Requirement",
        "Required GSM",
        "Required Width",
        "Estimated Quantity",
        "Preferred Colour",
        "Additional Requirements",
        "Admin Notes",
    ]
    writer.writerow(headers)
    for r in rows:
        writer.writerow(
            [
                r.get("reference_id", ""),
                r.get("created_at", ""),
                r.get("status", ""),
                r.get("enquiry_type", ""),
                r.get("full_name", ""),
                r.get("company_name", ""),
                r.get("business_email", ""),
                r.get("whatsapp_phone", ""),
                r.get("country", ""),
                r.get("buyer_type", ""),
                r.get("fabric_category", ""),
                r.get("fabric_requirement", ""),
                r.get("required_gsm", ""),
                r.get("required_width", ""),
                r.get("estimated_quantity", ""),
                r.get("preferred_color", ""),
                r.get("additional_requirements", ""),
                r.get("admin_notes", ""),
            ]
        )
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={
            "Content-Disposition": 'attachment; filename="divine-creation-enquiries.csv"'
        },
    )
