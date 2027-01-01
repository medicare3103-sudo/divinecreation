from __future__ import annotations

# Central authoritative catalogue — FINAL 9 MAIN CATEGORIES, 14 PRODUCTS.
# No unverified GSM, width, pricing, MOQ, fibre %, certifications, or customer claims.
# Velvet Brasso is listed STRICTLY under Jacquard Fabrics (never under Velvet Fabrics).

SEED_VERSION = "v3_unique_product_photos"

SEED_CATEGORIES = [
    {
        "id": "cat-shirting",
        "name": "Shirting Fabrics",
        "slug": "shirting-fabrics",
        "tagline": "Refined fabrics for shirts and tailored shirting programs",
        "description": (
            "Wholesale shirting fabrics supplied from Surat, Gujarat, India for garment "
            "manufacturers, apparel brands, importers, and textile distributors. "
            "Specifications, colourways, and pricing are confirmed on enquiry."
        ),
        "image_url": "/images/col-shirting.jpg",
        "subcategories": ["Shirt Fabric", "Shirting Fabric", "Linen Shirting"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 1,
    },
    {
        "id": "cat-suiting",
        "name": "Suiting Fabrics",
        "slug": "suiting-fabrics",
        "tagline": "Structured fabrics designed for tailored suiting and apparel",
        "description": (
            "Wholesale suiting fabrics supplied directly from Surat, Gujarat, India for "
            "tailoring houses, uniform suppliers, apparel manufacturers, and distributors. "
            "Specifications and bulk pricing are confirmed on enquiry."
        ),
        "image_url": "/images/cat-suiting.jpg",
        "subcategories": ["Suiting Fabric"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 2,
    },
    {
        "id": "cat-velvet",
        "name": "Velvet Fabrics",
        "slug": "velvet-fabrics",
        "tagline": "Plush drape and luminous surface finishes for occasion wear",
        "description": (
            "Wholesale plain velvet and sparkling velvet fabrics supplied from Surat, India "
            "for fashion brands, occasion wear makers, and international B2B buyers. "
            "Available shades, finishes, and bulk terms are confirmed on enquiry."
        ),
        "image_url": "/images/cat-velvet.jpg",
        "subcategories": ["Plain Velvet", "Sparkling Velvet"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 3,
    },
    {
        "id": "cat-jacquard",
        "name": "Jacquard Fabrics",
        "slug": "jacquard-fabrics",
        "tagline": "Woven patterns and raised Velvet Brasso textures",
        "description": (
            "Woven jacquard and Velvet Brasso fabrics supplied directly from Surat, India "
            "for apparel brands, festive wear manufacturers, and wholesale buyers. "
            "Pattern options, shades, and quotations are confirmed on enquiry."
        ),
        "image_url": "/images/cat-jacquard.jpg",
        "subcategories": ["Jacquard", "Velvet Brasso"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 4,
    },
    {
        "id": "cat-digital-print",
        "name": "Digital Printed Fabrics",
        "slug": "digital-printed-fabrics",
        "tagline": "Contemporary printed textiles for fashion collections",
        "description": (
            "Digital print fabrics supplied from Surat, Gujarat, India for apparel brands, "
            "garment exporters, and wholesale buyers seeking crisp, versatile print designs. "
            "Current design libraries and custom print enquiries are confirmed directly."
        ),
        "image_url": "/images/cat-digital-print.jpg",
        "subcategories": ["Digital Print"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 5,
    },
    {
        "id": "cat-bsy",
        "name": "BSY × BSY Fabrics",
        "slug": "bsy-x-bsy-fabrics",
        "tagline": "Versatile BSY × BSY textile supply for wholesale buyers",
        "description": (
            "BSY × BSY fabrics supplied directly from Surat, Gujarat, India for garment "
            "manufacturers, importers, and wholesale textile distributors. "
            "Exact construction, finish, colours, and bulk terms are confirmed on enquiry."
        ),
        "image_url": "/images/cat-bsy.jpg",
        "subcategories": ["BSY × BSY"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 6,
    },
    {
        "id": "cat-cotton",
        "name": "Cotton Fabrics",
        "slug": "cotton-fabrics",
        "tagline": "Dependable cotton fabric supply for global apparel markets",
        "description": (
            "Wholesale cotton fabrics sourced and supplied from Surat, India for shirt makers, "
            "garment factories, fashion brands, and textile distributors. "
            "Exact weaves, weights, shades, and quotations are confirmed on enquiry."
        ),
        "image_url": "/images/cat-cotton.jpg",
        "subcategories": ["Cotton"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 7,
    },
    {
        "id": "cat-silk",
        "name": "Silk Fabrics",
        "slug": "silk-fabrics",
        "tagline": "Refined sheen and elegant drape for elevated apparel",
        "description": (
            "Wholesale silk fabrics supplied from Surat, Gujarat, India for fashion labels, "
            "occasion wear manufacturers, and international importers. "
            "Available qualities, shades, and pricing are confirmed directly on enquiry."
        ),
        "image_url": "/images/cat-silk.jpg",
        "subcategories": ["Silk"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 8,
    },
    {
        "id": "cat-embellished",
        "name": "Embellished Fabrics",
        "slug": "embellished-fabrics",
        "tagline": "Intricate embroidered and beaded textiles for statement pieces",
        "description": (
            "Embroidered and beaded fabrics supplied from Surat, India for couture houses, "
            "festive fashion labels, occasion wear manufacturers, and global distributors. "
            "Pattern availability, colour options, and quotations are confirmed on enquiry."
        ),
        "image_url": "/images/cat-embellished.jpg",
        "subcategories": ["Embroidered Fabric", "Beaded Fabric"],
        "availability_status": "Live",
        "is_published": True,
        "display_order": 9,
    },
]

# No invented technical specs (composition, GSM, width, weave, finish, MOQ, price).
# Administrators can add verified technical specifications anytime via /admin.
SEED_PRODUCTS = [
    {
        "id": "prod-shirt-fabric",
        "name": "Shirt Fabric",
        "slug": "shirt-fabric",
        "category_slug": "shirting-fabrics",
        "category_name": "Shirting Fabrics",
        "fabric_type": "Shirt Fabric",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Shirts", "Apparel Manufacturing", "Wholesale Supply"],
        "description": (
            "Wholesale shirt fabric supplied from Surat, Gujarat, India by Divine Creation. "
            "Contact our team to confirm verified specifications, available shades, sample options, "
            "and factory-direct wholesale pricing."
        ),
        "image_url": "/images/col-shirting.jpg",
        "gallery_urls": ["/images/col-shirting.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 1,
        "seo_title": "Shirt Fabric Wholesale Manufacturer | Divine Creation Surat",
        "seo_description": "Source wholesale shirt fabric directly from Divine Creation in Surat, Gujarat, India. Request samples and B2B quotations.",
    },
    {
        "id": "prod-shirting-fabric",
        "name": "Shirting Fabric",
        "slug": "shirting-fabric",
        "category_slug": "shirting-fabrics",
        "category_name": "Shirting Fabrics",
        "fabric_type": "Shirting Fabric",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Formal & Casual Shirts", "Garment Production", "Wholesale Distribution"],
        "description": (
            "Bulk shirting fabric supplied directly from Surat, India for garment factories, "
            "fashion brands, importers, and wholesalers. Reach out for current qualities, "
            "sample availability, and competitive wholesale quotations."
        ),
        "image_url": "/images/prod-shirting-swatches.jpg",
        "gallery_urls": ["/images/prod-shirting-swatches.jpg"],
        "featured": False,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 2,
        "seo_title": "Shirting Fabric Wholesale Supplier | Divine Creation India",
        "seo_description": "Wholesale shirting fabric manufacturer and exporter based in Surat, Gujarat, India. Enquire for samples and bulk supply.",
    },
    {
        "id": "prod-linen-shirting",
        "name": "Linen Shirting",
        "slug": "linen-shirting",
        "category_slug": "shirting-fabrics",
        "category_name": "Shirting Fabrics",
        "fabric_type": "Linen Shirting",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Shirting", "Resort & Casual Wear", "Apparel Brands"],
        "description": (
            "Wholesale linen shirting fabric supplied by Divine Creation from Surat, India. "
            "Contact our desk to discuss verified fabric specifications, shade availability, "
            "samples, and bulk order quotations."
        ),
        "image_url": "/images/col-other.jpg",
        "gallery_urls": ["/images/col-other.jpg", "/images/col-shirting.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 3,
        "seo_title": "Linen Shirting Fabric Wholesale | Divine Creation Surat",
        "seo_description": "Wholesale linen shirting fabric supplied from Surat, Gujarat, India for international B2B apparel buyers.",
    },
    {
        "id": "prod-suiting-fabric",
        "name": "Suiting Fabric",
        "slug": "suiting-fabric",
        "category_slug": "suiting-fabrics",
        "category_name": "Suiting Fabrics",
        "fabric_type": "Suiting Fabric",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Suits & Tailoring", "Trousers", "Uniforms & Formalwear"],
        "description": (
            "Wholesale suiting fabric supplied from Surat, Gujarat, India for tailoring houses, "
            "garment manufacturers, and textile importers. Verified technical specifications, "
            "colour ranges, and quotations are shared directly on enquiry."
        ),
        "image_url": "/images/cat-suiting.jpg",
        "gallery_urls": ["/images/cat-suiting.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 4,
        "seo_title": "Suiting Fabric Wholesale Manufacturer | Divine Creation India",
        "seo_description": "Wholesale suiting fabric supplier in Surat, Gujarat, India serving global tailoring and garment manufacturers.",
    },
    {
        "id": "prod-plain-velvet",
        "name": "Plain Velvet",
        "slug": "plain-velvet",
        "category_slug": "velvet-fabrics",
        "category_name": "Velvet Fabrics",
        "fabric_type": "Plain Velvet",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Occasion Wear", "Apparel", "Evening & Festive Fashion"],
        "description": (
            "Wholesale plain velvet fabric supplied from Surat, India by Divine Creation. "
            "Enquire directly for available shades, verified fabric details, sample swatches, "
            "and factory-direct bulk pricing."
        ),
        "image_url": "/images/cat-velvet.jpg",
        "gallery_urls": ["/images/cat-velvet.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 5,
        "seo_title": "Plain Velvet Fabric Wholesale | Divine Creation Surat",
        "seo_description": "Wholesale plain velvet fabric supplied from Surat, Gujarat, India. Contact Divine Creation for shades and bulk quotes.",
    },
    {
        "id": "prod-sparkling-velvet",
        "name": "Sparkling Velvet",
        "slug": "sparkling-velvet",
        "category_slug": "velvet-fabrics",
        "category_name": "Velvet Fabrics",
        "fabric_type": "Sparkling Velvet",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Festive Apparel", "Eveningwear", "Occasion Collections"],
        "description": (
            "Wholesale sparkling velvet fabric offering luminous visual appeal for festive "
            "and occasion fashion lines. Reach out to confirm available colours, finishes, "
            "sample availability, and wholesale pricing."
        ),
        "image_url": "/images/prod-sparkling-velvet.jpg",
        "gallery_urls": ["/images/prod-sparkling-velvet.jpg"],
        "featured": False,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 6,
        "seo_title": "Sparkling Velvet Fabric Wholesale | Divine Creation India",
        "seo_description": "Bulk sparkling velvet fabric from Surat, Gujarat, India for fashion brands and international textile wholesalers.",
    },
    {
        "id": "prod-jacquard",
        "name": "Jacquard",
        "slug": "jacquard",
        "category_slug": "jacquard-fabrics",
        "category_name": "Jacquard Fabrics",
        "fabric_type": "Jacquard",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Ethnic & Festive Wear", "Occasion Apparel", "Statement Garments"],
        "description": (
            "Wholesale jacquard fabric supplied from Surat, Gujarat, India by Divine Creation. "
            "Contact our team to review current woven designs, shade options, verified "
            "specifications, and bulk wholesale quotations."
        ),
        "image_url": "/images/cat-jacquard.jpg",
        "gallery_urls": ["/images/cat-jacquard.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 7,
        "seo_title": "Jacquard Fabric Wholesale Manufacturer | Divine Creation Surat",
        "seo_description": "Source wholesale jacquard fabric from Surat, Gujarat, India. Enquire for current patterns, samples and B2B pricing.",
    },
    {
        "id": "prod-velvet-brasso",
        "name": "Velvet Brasso",
        "slug": "velvet-brasso",
        "category_slug": "jacquard-fabrics",
        "category_name": "Jacquard Fabrics",
        "fabric_type": "Velvet Brasso",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Festive Fashion", "Eveningwear", "Boutique & Wholesale Apparel"],
        "description": (
            "Velvet Brasso fabric under our Jacquard Fabrics division, supplied wholesale from "
            "Surat, India. Connect with our team for current pattern options, colourways, "
            "sample requests, and competitive factory-direct pricing."
        ),
        "image_url": "/images/prod-velvet-brasso.jpg",
        "gallery_urls": ["/images/prod-velvet-brasso.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 8,
        "seo_title": "Velvet Brasso Fabric Wholesale (Jacquard Division) | Divine Creation",
        "seo_description": "Wholesale Velvet Brasso fabric under Jacquard Fabrics, supplied directly from Divine Creation in Surat, Gujarat, India.",
    },
    {
        "id": "prod-digital-print",
        "name": "Digital Print",
        "slug": "digital-print",
        "category_slug": "digital-printed-fabrics",
        "category_name": "Digital Printed Fabrics",
        "fabric_type": "Digital Print",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Fashion Apparel", "Seasonal Collections", "Garment Exporters"],
        "description": (
            "Wholesale digital printed fabrics supplied from Surat, Gujarat, India. "
            "Enquire directly to explore current print collections, discuss custom print "
            "requirements, request samples, and receive B2B quotations."
        ),
        "image_url": "/images/cat-digital-print.jpg",
        "gallery_urls": ["/images/cat-digital-print.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 9,
        "seo_title": "Digital Printed Fabric Wholesale Supplier | Divine Creation Surat",
        "seo_description": "Wholesale digital printed fabrics from Surat, Gujarat, India for fashion brands and international importers.",
    },
    {
        "id": "prod-bsy-x-bsy",
        "name": "BSY × BSY",
        "slug": "bsy-x-bsy",
        "category_slug": "bsy-x-bsy-fabrics",
        "category_name": "BSY × BSY Fabrics",
        "fabric_type": "BSY × BSY",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Apparel Manufacturing", "Bulk Wholesale", "Export Programs"],
        "description": (
            "BSY × BSY fabric supplied directly from Surat, Gujarat, India for wholesale buyers "
            "and garment manufacturers. Contact our team for verified fabric details, "
            "available colours, samples, and factory-direct pricing."
        ),
        "image_url": "/images/cat-bsy.jpg",
        "gallery_urls": ["/images/cat-bsy.jpg"],
        "featured": False,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 10,
        "seo_title": "BSY × BSY Fabric Wholesale Supplier | Divine Creation Surat",
        "seo_description": "Wholesale BSY × BSY fabrics supplied directly from Divine Creation in Surat, Gujarat, India.",
    },
    {
        "id": "prod-cotton",
        "name": "Cotton",
        "slug": "cotton",
        "category_slug": "cotton-fabrics",
        "category_name": "Cotton Fabrics",
        "fabric_type": "Cotton",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Shirts & Tops", "Everyday Apparel", "Garment Manufacturing"],
        "description": (
            "Wholesale cotton fabric supplied from Surat, India by Divine Creation. "
            "Reach out directly to confirm verified specifications, weaves, shades, "
            "sample availability, and wholesale pricing."
        ),
        "image_url": "/images/cat-cotton.jpg",
        "gallery_urls": ["/images/cat-cotton.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 11,
        "seo_title": "Cotton Fabric Wholesale Manufacturer | Divine Creation Surat",
        "seo_description": "Source wholesale cotton fabric directly from Surat, Gujarat, India. Request samples and B2B quotations.",
    },
    {
        "id": "prod-silk",
        "name": "Silk",
        "slug": "silk",
        "category_slug": "silk-fabrics",
        "category_name": "Silk Fabrics",
        "fabric_type": "Silk",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Occasion Wear", "Luxury Apparel", "Ethnic & Evening Fashion"],
        "description": (
            "Wholesale silk fabric supplied from Surat, Gujarat, India by Divine Creation. "
            "Contact our desk to discuss available silk qualities, colour cards, "
            "sample swatches, and bulk wholesale quotations."
        ),
        "image_url": "/images/cat-silk.jpg",
        "gallery_urls": ["/images/cat-silk.jpg", "/images/hero-fabric.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 12,
        "seo_title": "Silk Fabric Wholesale Supplier | Divine Creation Surat, India",
        "seo_description": "Wholesale silk fabrics supplied directly from Divine Creation in Surat, Gujarat, India for global B2B buyers.",
    },
    {
        "id": "prod-embroidered-fabric",
        "name": "Embroidered Fabric",
        "slug": "embroidered-fabric",
        "category_slug": "embellished-fabrics",
        "category_name": "Embellished Fabrics",
        "fabric_type": "Embroidered Fabric",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Festive Fashion", "Bridal & Occasion Wear", "Boutique Collections"],
        "description": (
            "Wholesale embroidered fabric supplied from Surat, India by Divine Creation. "
            "Connect with us to view current embroidery styles, available shades, "
            "sample requests, and B2B wholesale pricing."
        ),
        "image_url": "/images/cat-embellished.jpg",
        "gallery_urls": ["/images/cat-embellished.jpg"],
        "featured": True,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 13,
        "seo_title": "Embroidered Fabric Wholesale Supplier | Divine Creation Surat",
        "seo_description": "Source wholesale embroidered fabrics directly from Surat, Gujarat, India. Enquire for designs, samples and quotes.",
    },
    {
        "id": "prod-beaded-fabric",
        "name": "Beaded Fabric",
        "slug": "beaded-fabric",
        "category_slug": "embellished-fabrics",
        "category_name": "Embellished Fabrics",
        "fabric_type": "Beaded Fabric",
        "composition": "",
        "gsm": None,
        "gsm_label": "",
        "width": "",
        "colors": [],
        "weave": "",
        "finish": "",
        "moq": "",
        "sample_available": True,
        "applications": ["Eveningwear", "Bridal & Couture", "Occasion Apparel"],
        "description": (
            "Wholesale beaded fabric under our Embellished Fabrics collection, supplied "
            "from Surat, India. Contact our team for current embellished designs, colours, "
            "sample availability, and wholesale quotations."
        ),
        "image_url": "/images/prod-beaded-fabric.jpg",
        "gallery_urls": ["/images/prod-beaded-fabric.jpg"],
        "featured": False,
        "is_live": True,
        "is_published": True,
        "is_sample_data": False,
        "display_order": 14,
        "seo_title": "Beaded Fabric Wholesale Supplier | Divine Creation India",
        "seo_description": "Wholesale beaded fabrics supplied from Divine Creation in Surat, Gujarat, India for international fashion buyers.",
    },
]

SEO_LANDING_PAGES = [
    {
        "slug": "shirting-fabrics-manufacturer-surat",
        "h1": "Shirting Fabrics Manufacturer in Surat, India",
        "eyebrow": "Shirting Fabrics",
        "seo_title": "Shirting Fabrics Manufacturer in Surat, India | Divine Creation",
        "seo_description": "Wholesale Shirt Fabric, Shirting Fabric and Linen Shirting supplied directly from Divine Creation in Surat, Gujarat, India.",
        "intro": (
            "Divine Creation supplies Shirt Fabric, Shirting Fabric, and Linen Shirting from "
            "Surat, Gujarat, India for garment factories, shirt brands, importers, and wholesalers."
        ),
        "category_slug": "shirting-fabrics",
        "highlights": [
            "Dedicated range: Shirt Fabric, Shirting Fabric, and Linen Shirting",
            "Direct B2B enquiries for bulk orders and sample discussions",
            "Specifications and factory-direct pricing confirmed per enquiry",
            "Located in Saroli, Surat, Gujarat, India",
        ],
        "applications": ["Shirts", "Apparel Brands", "Garment Factories", "Wholesale Distributors"],
        "hero_image": "/images/col-shirting.jpg",
    },
    {
        "slug": "suiting-fabrics-wholesale-india",
        "h1": "Suiting Fabrics Wholesale Supplier in India",
        "eyebrow": "Suiting Fabrics",
        "seo_title": "Suiting Fabrics Wholesale Supplier in India | Divine Creation",
        "seo_description": "Source wholesale suiting fabric directly from Divine Creation in Surat, Gujarat, India for tailoring and garment manufacturing.",
        "intro": (
            "Connect with Divine Creation in Surat for wholesale suiting fabric supply tailored "
            "for tailoring houses, uniform makers, apparel brands, and global distributors."
        ),
        "category_slug": "suiting-fabrics",
        "highlights": [
            "Structured Suiting Fabric supplied for B2B wholesale buyers",
            "Samples and verified fabric details shared on enquiry",
            "Factory-direct quotation workflow from Surat, India",
            "Suitable for domestic and international sourcing enquiries",
        ],
        "applications": ["Suits", "Trousers", "Tailoring Houses", "Apparel Exporters"],
        "hero_image": "/images/cat-suiting.jpg",
    },
    {
        "slug": "velvet-fabrics-wholesale-surat",
        "h1": "Velvet Fabrics Wholesale Supplier — Plain & Sparkling Velvet",
        "eyebrow": "Velvet Fabrics",
        "seo_title": "Velvet Fabrics Wholesale Supplier | Divine Creation Surat",
        "seo_description": "Wholesale Plain Velvet and Sparkling Velvet fabrics supplied directly from Divine Creation in Surat, Gujarat, India.",
        "intro": (
            "Divine Creation supplies Plain Velvet and Sparkling Velvet fabrics for festive, "
            "evening, and occasion fashion brands, importers, and wholesale buyers worldwide."
        ),
        "category_slug": "velvet-fabrics",
        "highlights": [
            "Plain Velvet and Sparkling Velvet options under Velvet Fabrics",
            "Shades, finish details, and quotations confirmed on enquiry",
            "Sample requests welcomed prior to bulk order commitment",
            "Direct B2B communication from Surat, Gujarat, India",
        ],
        "applications": ["Occasion Wear", "Festive Fashion", "Eveningwear", "Boutique Supply"],
        "hero_image": "/images/cat-velvet.jpg",
    },
    {
        "slug": "jacquard-velvet-brasso-fabrics-india",
        "h1": "Jacquard & Velvet Brasso Fabrics Wholesale in India",
        "eyebrow": "Jacquard Fabrics",
        "seo_title": "Jacquard & Velvet Brasso Fabrics Wholesale | Divine Creation",
        "seo_description": "Wholesale Jacquard and Velvet Brasso fabrics supplied directly from Divine Creation in Surat, Gujarat, India.",
        "intro": (
            "Explore woven Jacquard and Velvet Brasso under Divine Creation's Jacquard Fabrics "
            "category, supplied wholesale from Surat to apparel manufacturers and fashion buyers."
        ),
        "category_slug": "jacquard-fabrics",
        "highlights": [
            "Jacquard and Velvet Brasso grouped cleanly under Jacquard Fabrics",
            "Direct enquiry pathway for current patterns and colour options",
            "Sample swatches discussed before bulk wholesale orders",
            "Competitive factory-direct wholesale communication",
        ],
        "applications": ["Festive Apparel", "Eveningwear", "Ethnic Fashion", "Wholesale Importers"],
        "hero_image": "/images/cat-jacquard.jpg",
    },
    {
        "slug": "digital-printed-fabrics-wholesale-surat",
        "h1": "Digital Printed Fabrics Wholesale Supplier from Surat",
        "eyebrow": "Digital Printed Fabrics",
        "seo_title": "Digital Printed Fabrics Wholesale | Divine Creation Surat",
        "seo_description": "Wholesale digital print fabrics supplied directly from Divine Creation in Surat, Gujarat, India.",
        "intro": (
            "Divine Creation supplies Digital Print fabrics from Surat for apparel labels, "
            "garment exporters, and textile distributors seeking vibrant seasonal print supply."
        ),
        "category_slug": "digital-printed-fabrics",
        "highlights": [
            "Dedicated Digital Print fabric category for B2B buyers",
            "Discuss current design options and custom requirements directly",
            "Sample coordination and wholesale pricing on enquiry",
            "Direct Surat location: F-217 RRTM-2, Saroli",
        ],
        "applications": ["Fashion Apparel", "Seasonal Collections", "Garment Exporters", "Distributors"],
        "hero_image": "/images/cat-digital-print.jpg",
    },
    {
        "slug": "bsy-x-bsy-fabrics-wholesale-india",
        "h1": "BSY × BSY Fabrics Wholesale Supplier in India",
        "eyebrow": "BSY × BSY Fabrics",
        "seo_title": "BSY × BSY Fabrics Wholesale Supplier | Divine Creation Surat",
        "seo_description": "Wholesale BSY × BSY fabrics supplied directly from Divine Creation in Surat, Gujarat, India.",
        "intro": (
            "Connect with Divine Creation for wholesale BSY × BSY fabric enquiries, samples, "
            "and direct factory-aligned quotations from Surat, Gujarat, India."
        ),
        "category_slug": "bsy-x-bsy-fabrics",
        "highlights": [
            "Focused BSY × BSY fabric category for bulk buyers",
            "Verified fabric specifications shared on enquiry",
            "Sample requests welcomed before volume orders",
            "Responsive international B2B communication",
        ],
        "applications": ["Apparel Manufacturing", "Bulk Wholesale", "Export Enquiries"],
        "hero_image": "/images/cat-bsy.jpg",
    },
    {
        "slug": "cotton-and-silk-fabrics-wholesale-surat",
        "h1": "Cotton & Silk Fabrics Wholesale from Surat, India",
        "eyebrow": "Cotton & Silk",
        "seo_title": "Cotton & Silk Fabrics Wholesale | Divine Creation Surat",
        "seo_description": "Source wholesale Cotton and Silk fabrics directly from Divine Creation in Surat, Gujarat, India.",
        "intro": (
            "Divine Creation offers dedicated Cotton Fabrics and Silk Fabrics categories "
            "for international wholesalers, garment factories, and fashion labels sourcing from India."
        ),
        "category_slug": "cotton-fabrics",
        "highlights": [
            "Separate dedicated Cotton Fabrics and Silk Fabrics categories",
            "Direct quotation based on verified specifications and quantity",
            "Sample enquiries available prior to bulk ordering",
            "Operating from Surat, Gujarat, India",
        ],
        "applications": ["Shirts & Tops", "Occasion Apparel", "Fashion Brands", "Global Importers"],
        "hero_image": "/images/cat-cotton.jpg",
    },
    {
        "slug": "embellished-embroidered-beaded-fabrics-india",
        "h1": "Embellished Fabrics Wholesale — Embroidered & Beaded",
        "eyebrow": "Embellished Fabrics",
        "seo_title": "Embroidered & Beaded Fabrics Wholesale | Divine Creation",
        "seo_description": "Wholesale Embroidered Fabric and Beaded Fabric supplied directly from Divine Creation in Surat, Gujarat, India.",
        "intro": (
            "Explore Embroidered Fabric and Beaded Fabric under Divine Creation's Embellished "
            "Fabrics collection, supplied wholesale from Surat for occasion and festive fashion."
        ),
        "category_slug": "embellished-fabrics",
        "highlights": [
            "Embroidered Fabric and Beaded Fabric options for B2B buyers",
            "Direct discussion of designs, colourways, and lead times",
            "Sample enquiries welcomed before bulk confirmation",
            "Factory-direct supply from Surat, Gujarat, India",
        ],
        "applications": ["Bridal & Couture", "Festive Fashion", "Eveningwear", "Boutique Houses"],
        "hero_image": "/images/cat-embellished.jpg",
    },
]
