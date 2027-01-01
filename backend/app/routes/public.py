from __future__ import annotations

from typing import Optional
from fastapi import APIRouter, HTTPException, Query, status

from app.config import settings
from app.db import db
from app.models import BUYER_TYPES, ENQUIRY_STATUSES, QUANTITY_OPTIONS, EnquiryCreate
from app.seed_data import SEO_LANDING_PAGES

router = APIRouter(prefix="/api", tags=["public"])


@router.get("/health")
async def health_check():
    return {
        "status": "ok",
        "service": "Divine Creation API",
        "storage_mode": db.mode,
    }


@router.get("/config")
async def get_public_config():
    return {
        "site_name": settings.APP_NAME,
        "company_email": settings.COMPANY_EMAIL,
        "company_whatsapp": settings.COMPANY_WHATSAPP,
        "company_address": settings.COMPANY_ADDRESS,
        "buyer_types": BUYER_TYPES,
        "quantity_options": QUANTITY_OPTIONS,
        "enquiry_statuses": ENQUIRY_STATUSES,
    }


@router.get("/categories")
async def list_categories():
    categories = await db.list_categories(published_only=True)
    products = await db.list_products(published_only=True)
    counts: dict[str, int] = {}
    for p in products:
        slug = p.get("category_slug", "")
        counts[slug] = counts.get(slug, 0) + 1
    return [
        {**c, "product_count": counts.get(c["slug"], 0)} for c in categories
    ]


@router.get("/products")
async def list_products(
    category: Optional[str] = Query(default=None),
    fabric_type: Optional[str] = Query(default=None),
    composition: Optional[str] = Query(default=None),
    gsm_min: Optional[int] = Query(default=None, ge=0),
    gsm_max: Optional[int] = Query(default=None, ge=0),
    width: Optional[str] = Query(default=None),
    color: Optional[str] = Query(default=None),
    application: Optional[str] = Query(default=None),
    q: Optional[str] = Query(default=None),
    featured: Optional[bool] = Query(default=None),
):
    return await db.list_products(
        category=category,
        fabric_type=fabric_type,
        composition=composition,
        gsm_min=gsm_min,
        gsm_max=gsm_max,
        width=width,
        color=color,
        application=application,
        q=q,
        featured=featured,
        published_only=True,
    )


@router.get("/products/{slug}")
async def get_product_detail(slug: str):
    product = await db.get_product_by_slug(slug)
    if not product or not product.get("is_published", True):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Product not found."
        )
    same_cat = await db.list_products(
        category=product.get("category_slug"), published_only=True
    )
    related = [p for p in same_cat if p["slug"] != slug][:3]
    if len(related) < 3:
        others = await db.list_products(published_only=True)
        seen = {slug, *[r["slug"] for r in related]}
        for o in others:
            if o["slug"] not in seen:
                related.append(o)
                seen.add(o["slug"])
            if len(related) >= 3:
                break
    return {"product": product, "related": related}


@router.get("/seo-pages")
async def list_seo_pages():
    return SEO_LANDING_PAGES


@router.get("/seo-pages/{slug}")
async def get_seo_page(slug: str):
    page = next((p for p in SEO_LANDING_PAGES if p["slug"] == slug), None)
    if not page:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Page not found."
        )
    cat_slug = page.get("category_slug") or None
    products = await db.list_products(category=cat_slug, published_only=True)
    return {"page": page, "products": products[:6]}


@router.post("/enquiries", status_code=status.HTTP_201_CREATED)
async def submit_enquiry(payload: EnquiryCreate):
    if payload.website and payload.website.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unable to accept automated submission.",
        )

    record = await db.create_enquiry(payload.model_dump())
    return {
        "message": (
            "Thank you for contacting Divine Creation. Our Surat team has recorded "
            "your enquiry and will connect with you regarding specifications, samples, "
            "and competitive factory-direct pricing."
        ),
        "reference_id": record["reference_id"],
        "enquiry_id": record["id"],
        "storage_mode": db.mode,
    }
