from __future__ import annotations

from typing import Optional
from pydantic import BaseModel, EmailStr, Field

ENQUIRY_STATUSES = [
    "New",
    "Contacted",
    "Sample Requested",
    "Quotation Sent",
    "Negotiation",
    "Order Confirmed",
    "Closed",
]

BUYER_TYPES = [
    "Importer",
    "Wholesaler",
    "Distributor",
    "Garment Manufacturer",
    "Fashion Brand",
    "Retailer",
    "Other",
]

QUANTITY_OPTIONS = [
    "Sample Requirement",
    "100–500 metres",
    "500–1,000 metres",
    "1,000–5,000 metres",
    "5,000–10,000 metres",
    "Above 10,000 metres",
]


class CategoryBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    slug: str = Field(..., min_length=2, max_length=140)
    tagline: str = Field(default="", max_length=200)
    description: str = Field(default="", max_length=800)
    image_url: str = Field(default="/images/col-shirting.jpg")
    subcategories: list[str] = Field(default_factory=list)
    availability_status: str = Field(default="Live")  # Live | Configurable | Coming Soon
    is_published: bool = Field(default=True)
    display_order: int = Field(default=10)


class CategoryCreate(CategoryBase):
    pass


class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    tagline: Optional[str] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    subcategories: Optional[list[str]] = None
    availability_status: Optional[str] = None
    is_published: Optional[bool] = None
    display_order: Optional[int] = None


class ProductBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=160)
    slug: str = Field(..., min_length=2, max_length=180)
    category_slug: str = Field(..., min_length=2, max_length=140)
    category_name: str = Field(..., min_length=2, max_length=120)
    fabric_type: str = Field(default="", max_length=100)
    composition: str = Field(default="", max_length=160)
    gsm: Optional[int] = Field(default=None, ge=20, le=900)
    gsm_label: Optional[str] = Field(default="", max_length=60)
    width: str = Field(default="", max_length=80)
    colors: list[str] = Field(default_factory=list)
    weave: str = Field(default="", max_length=120)
    finish: str = Field(default="", max_length=140)
    moq: str = Field(default="", max_length=100)
    sample_available: bool = Field(default=True)
    applications: list[str] = Field(default_factory=list)
    description: str = Field(..., min_length=5, max_length=2000)
    image_url: str = Field(default="/images/col-shirting.jpg")
    gallery_urls: list[str] = Field(default_factory=list)
    featured: bool = Field(default=False)
    is_live: bool = Field(default=True)
    is_published: bool = Field(default=True)
    is_sample_data: bool = Field(default=False)
    display_order: int = Field(default=100)
    seo_title: Optional[str] = Field(default="", max_length=200)
    seo_description: Optional[str] = Field(default="", max_length=360)


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    category_slug: Optional[str] = None
    category_name: Optional[str] = None
    fabric_type: Optional[str] = None
    composition: Optional[str] = None
    gsm: Optional[int] = Field(default=None, ge=20, le=900)
    gsm_label: Optional[str] = None
    width: Optional[str] = None
    colors: Optional[list[str]] = None
    weave: Optional[str] = None
    finish: Optional[str] = None
    moq: Optional[str] = None
    sample_available: Optional[bool] = None
    applications: Optional[list[str]] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    gallery_urls: Optional[list[str]] = None
    featured: Optional[bool] = None
    is_live: Optional[bool] = None
    is_published: Optional[bool] = None
    is_sample_data: Optional[bool] = None
    display_order: Optional[int] = None
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None


class ReorderRequest(BaseModel):
    ordered_ids: list[str] = Field(..., min_length=1)


class EnquiryCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    company_name: str = Field(..., min_length=2, max_length=160)
    business_email: EmailStr
    whatsapp_phone: str = Field(..., min_length=6, max_length=40)
    country: str = Field(..., min_length=2, max_length=100)
    buyer_type: str = Field(default="Importer", min_length=2, max_length=80)
    fabric_category: Optional[str] = Field(default="General Enquiry", max_length=120)
    fabric_requirement: Optional[str] = Field(default="General Wholesale Enquiry", max_length=200)
    required_gsm: Optional[str] = Field(default="", max_length=60)
    required_width: Optional[str] = Field(default="", max_length=60)
    estimated_quantity: Optional[str] = Field(default="To Be Discussed", max_length=80)
    preferred_color: Optional[str] = Field(default="", max_length=120)
    additional_requirements: Optional[str] = Field(default="", max_length=2000)
    enquiry_type: str = Field(default="Wholesale Quote")  # Wholesale Quote | Sample Request | Contact
    product_slug: Optional[str] = Field(default="", max_length=180)
    website: Optional[str] = Field(default="", max_length=200)  # honeypot


class EnquiryStatusUpdate(BaseModel):
    status: str
    admin_notes: Optional[str] = None


class AdminLoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=4, max_length=200)
