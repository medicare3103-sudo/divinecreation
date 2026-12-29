from __future__ import annotations

SEED_CATEGORIES = [
    {
        "id": "cat-shirting",
        "name": "Shirting Fabrics",
        "slug": "shirting-fabrics",
        "tagline": "Crisp structure, breathable comfort & refined finish",
        "description": (
            "Premium shirting fabrics designed for comfort, elegance and everyday performance. "
            "Manufactured and supplied in bulk for garment factories, shirt brands, and textile wholesalers."
        ),
        "image_url": "/images/col-shirting.jpg",
        "subcategories": [
            "Cotton Shirting",
            "Polyester Shirting",
            "Cotton-Polyester Blends",
            "Plain Dyed Fabrics",
            "Printed Shirting",
            "Checks and Stripes",
            "Poplin",
            "Twill",
        ],
        "availability_status": "Live",
        "display_order": 1,
    },
    {
        "id": "cat-abaya",
        "name": "Abaya & Burqa Fabrics",
        "slug": "abaya-burqa-fabrics",
        "tagline": "Fluid drape, matte elegance & modest-fashion comfort",
        "description": (
            "Elegant, soft and flowing fabrics designed for contemporary modest fashion. "
            "Engineered for smooth fall, consistent dye depth, and reliable repeat wholesale supply."
        ),
        "image_url": "/images/col-abaya.jpg",
        "subcategories": [
            "Premium Nida",
            "Polyester Nida",
            "Soft Crepe",
            "Matte Crepe",
            "Black Abaya Fabrics",
            "Coloured Abaya Fabrics",
            "Lightweight Flowing Fabrics",
        ],
        "availability_status": "Live",
        "display_order": 2,
    },
    {
        "id": "cat-polyester",
        "name": "Polyester Fabrics",
        "slug": "polyester-fabrics",
        "tagline": "Versatile, durable & commercial-ready textiles",
        "description": (
            "Versatile polyester fabrics manufactured for commercial fashion and garment applications, "
            "balancing colour fastness, easy care, and competitive factory-direct pricing."
        ),
        "image_url": "/images/col-polyester.jpg",
        "subcategories": [
            "Dyed Polyester",
            "Woven Polyester",
            "Polyester Fashion Fabrics",
            "Lightweight Polyester",
            "Medium-Weight Polyester",
        ],
        "availability_status": "Live",
        "display_order": 3,
    },
    {
        "id": "cat-blended",
        "name": "Blended Fabrics",
        "slug": "blended-fabrics",
        "tagline": "Engineered performance blends for apparel & uniforms",
        "description": (
            "Functional and versatile textile blends designed for different apparel applications, "
            "combining breathability with long-wearing crease recovery for bulk garment programs."
        ),
        "image_url": "/images/col-blended.jpg",
        "subcategories": [
            "Polyester Cotton",
            "Cotton Blends",
            "Apparel Blends",
            "Uniform Fabrics",
        ],
        "availability_status": "Live",
        "display_order": 4,
    },
    {
        "id": "cat-other",
        "name": "Other & Custom Fabrics",
        "slug": "other-fabrics",
        "tagline": "Viscose, rayon, linen blends & custom development",
        "description": (
            "Select seasonal fashion textiles and custom specification developments available upon enquiry. "
            "Confirm current loom availability, MOQ, and lead times with our Surat sourcing team."
        ),
        "image_url": "/images/col-other.jpg",
        "subcategories": [
            "Viscose",
            "Rayon",
            "Linen Blends",
            "Fashion Fabrics",
            "Custom Fabric Development",
        ],
        "availability_status": "Configurable",
        "display_order": 5,
    },
]

SEED_PRODUCTS = [
    {
        "id": "prod-cotton-poplin",
        "name": "Imperial Combed Cotton Poplin",
        "slug": "imperial-combed-cotton-poplin",
        "category_slug": "shirting-fabrics",
        "category_name": "Shirting Fabrics",
        "fabric_type": "Poplin",
        "composition": "100% Cotton (Sample Spec)",
        "gsm": 115,
        "gsm_label": "110–120 GSM",
        "width": '58" / 147 cm',
        "colors": ["Ivory", "Optic White", "Sky Slate", "Charcoal", "Soft Taupe"],
        "weave": "Plain Weave (Poplin)",
        "finish": "Soft Enzyme / Mercerised-Style Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Formal Shirts", "Smart Casual Shirts", "Corporate Apparel"],
        "description": (
            "Representative sample specification: A crisp, breathable plain-weave cotton poplin offering a clean surface, "
            "reliable stitch integrity, and refined drape suited for formal and smart-casual shirting programs. "
            "Final yarn count, shade card, and exact MOQ are confirmed on enquiry."
        ),
        "image_url": "/images/col-shirting.jpg",
        "gallery_urls": ["/images/col-shirting.jpg", "/images/brand-heritage.jpg"],
        "featured": True,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Cotton Poplin Shirting Fabric Manufacturer | Divine Creation Surat",
        "seo_description": "Wholesale cotton poplin shirting fabric supplied directly from Surat, India. Request swatch cards, technical specs and bulk B2B quotations.",
    },
    {
        "id": "prod-cotton-twill",
        "name": "Heritage Fine Twill Shirting",
        "slug": "heritage-fine-twill-shirting",
        "category_slug": "shirting-fabrics",
        "category_name": "Shirting Fabrics",
        "fabric_type": "Twill",
        "composition": "100% Cotton (Sample Spec)",
        "gsm": 135,
        "gsm_label": "130–140 GSM",
        "width": '58" / 147 cm',
        "colors": ["Warm Sand", "Ivory", "Midnight Navy", "Stone Grey", "Burgundy"],
        "weave": "2/1 Diagonal Twill",
        "finish": "Soft Peach / Easy-Care Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Business Shirts", "Tailored Apparel", "Uniform Shirting"],
        "description": (
            "Representative sample specification: Smooth diagonal twill construction delivering subtle lustre, enhanced opacity, "
            "and dependable durability across repeated laundering. Ideal for international shirt manufacturers and distributors."
        ),
        "image_url": "/images/col-shirting.jpg",
        "gallery_urls": ["/images/col-shirting.jpg", "/images/col-blended.jpg"],
        "featured": True,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Cotton Twill Shirting Fabric Wholesale | Divine Creation India",
        "seo_description": "Explore bulk cotton twill shirting fabric direct from Surat textile manufacturer Divine Creation. Competitive wholesale pricing for global buyers.",
    },
    {
        "id": "prod-poly-shirting",
        "name": "Executive Polyester Shirting",
        "slug": "executive-polyester-shirting",
        "category_slug": "shirting-fabrics",
        "category_name": "Shirting Fabrics",
        "fabric_type": "Polyester Shirting",
        "composition": "100% Polyester (Sample Spec)",
        "gsm": 105,
        "gsm_label": "95–115 GSM",
        "width": '58" / 147 cm',
        "colors": ["Ivory", "Champagne", "Slate Blue", "Jet Black", "Graphite"],
        "weave": "Plain / Micro-Structure",
        "finish": "Smooth Wrinkle-Resistant Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Commercial Shirts", "Workwear", "Export Garment Programs"],
        "description": (
            "Representative sample specification: Lightweight woven polyester shirting developed for high-value wholesale programs, "
            "offering strong colour retention, low shrinkage, and easy-care performance."
        ),
        "image_url": "/images/col-polyester.jpg",
        "gallery_urls": ["/images/col-polyester.jpg", "/images/col-shirting.jpg"],
        "featured": False,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Polyester Shirting Fabric Supplier India | Divine Creation",
        "seo_description": "Factory-direct polyester shirting fabrics from Surat, India. Wrinkle-resistant woven construction for wholesale importers and apparel brands.",
    },
    {
        "id": "prod-checks-stripes",
        "name": "Atelier Checks & Stripes Shirting",
        "slug": "atelier-checks-stripes-shirting",
        "category_slug": "shirting-fabrics",
        "category_name": "Shirting Fabrics",
        "fabric_type": "Checks and Stripes",
        "composition": "Cotton / Poly-Cotton Options (Sample Spec)",
        "gsm": 120,
        "gsm_label": "110–130 GSM",
        "width": '58" / 147 cm',
        "colors": ["Ivory & Slate", "Beige & Charcoal", "Burgundy & Cream", "Blue Pinstripe"],
        "weave": "Yarn-Dyed / Printed Checks & Stripes",
        "finish": "Crisp Soft-Hand Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Casual Shirts", "Resort Shirting", "Retail Collections"],
        "description": (
            "Representative sample specification: Classic yarn-dyed style checks, gingham motifs, and tailored pinstripes "
            "designed for contemporary menswear and womenswear shirting lines. Custom patterns can be discussed on enquiry."
        ),
        "image_url": "/images/col-shirting.jpg",
        "gallery_urls": ["/images/col-shirting.jpg"],
        "featured": False,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Checks & Stripes Shirting Fabric Wholesale | Divine Creation",
        "seo_description": "Wholesale checked and striped shirting fabrics manufactured in Surat, India for international fashion labels and garment exporters.",
    },
    {
        "id": "prod-premium-nida",
        "name": "Signature Luxury Nida",
        "slug": "signature-luxury-nida",
        "category_slug": "abaya-burqa-fabrics",
        "category_name": "Abaya & Burqa Fabrics",
        "fabric_type": "Premium Nida",
        "composition": "100% High-Grade Polyester Filament (Sample Spec)",
        "gsm": 135,
        "gsm_label": "125–145 GSM",
        "width": '58"–60" / 147–152 cm',
        "colors": ["Jet Black", "Deep Burgundy", "Champagne Taupe", "Espresso", "Dusty Rose"],
        "weave": "High-Twist Satin-Back Nida",
        "finish": "Silky Fluid Matte-Luxe Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Luxury Abayas", "Modest Gowns", "Kaftans", "Occasion Wear"],
        "description": (
            "Representative sample specification: Silky, opaque, and exquisitely fluid Nida engineered for modern modest fashion houses. "
            "Delivers a cool hand-feel, graceful movement, and rich deep-black or custom-dyed colour consistency."
        ),
        "image_url": "/images/col-abaya.jpg",
        "gallery_urls": ["/images/col-abaya.jpg", "/images/brand-heritage.jpg"],
        "featured": True,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Premium Nida Fabric Wholesale Supplier | Divine Creation Surat",
        "seo_description": "Source luxury Nida abaya fabric directly from Surat, India. Fluid drape, rich black and custom colours for Middle East, UK & global B2B buyers.",
    },
    {
        "id": "prod-matte-crepe",
        "name": "Sovereign Matte Crepe",
        "slug": "sovereign-matte-crepe",
        "category_slug": "abaya-burqa-fabrics",
        "category_name": "Abaya & Burqa Fabrics",
        "fabric_type": "Matte Crepe",
        "composition": "100% Polyester Crepe (Sample Spec)",
        "gsm": 145,
        "gsm_label": "135–160 GSM",
        "width": '58" / 147 cm',
        "colors": ["Jet Black", "Warm Stone", "Deep Burgundy", "Olive Taupe", "Midnight"],
        "weave": "Pebbled High-Twist Crepe",
        "finish": "Matte Anti-Cling Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Everyday Abayas", "Burqas", "Modest Dresses", "Wide-Leg Sets"],
        "description": (
            "Representative sample specification: Non-sheer, breathable matte crepe with refined pebble texture and subtle weight "
            "that resists clinging and creasing. Tailored for high-repeat modestwear wholesale programs."
        ),
        "image_url": "/images/col-abaya.jpg",
        "gallery_urls": ["/images/col-abaya.jpg"],
        "featured": True,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Matte Crepe Abaya Fabric Wholesale Supplier | Divine Creation",
        "seo_description": "Wholesale matte crepe and soft crepe fabrics for abayas and modest fashion. Factory-direct B2B supply from Surat, Gujarat, India.",
    },
    {
        "id": "prod-soft-crepe",
        "name": "Silk-Touch Soft Flowing Crepe",
        "slug": "silk-touch-soft-flowing-crepe",
        "category_slug": "abaya-burqa-fabrics",
        "category_name": "Abaya & Burqa Fabrics",
        "fabric_type": "Soft Crepe",
        "composition": "100% Micro Polyester (Sample Spec)",
        "gsm": 125,
        "gsm_label": "115–135 GSM",
        "width": '58" / 147 cm',
        "colors": ["Obsidian Black", "Ivory", "Champagne", "Mocha", "Plum Burgundy"],
        "weave": "Fine Soft Crepe",
        "finish": "Airy Soft-Drape Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Summer Abayas", "Hijabs & Scarves", "Kaftans", "Layered Dresses"],
        "description": (
            "Representative sample specification: Lightweight flowing crepe created for warm-climate markets requiring breathable modesty, "
            "supple fall, and vibrant dye uptake across neutral and statement palettes."
        ),
        "image_url": "/images/col-abaya.jpg",
        "gallery_urls": ["/images/col-abaya.jpg"],
        "featured": False,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Soft Crepe Fabric Wholesale India | Divine Creation",
        "seo_description": "Lightweight soft crepe fabric manufactured for modestwear brands and international distributors. Request sample swatches from Surat, India.",
    },
    {
        "id": "prod-woven-polyester",
        "name": "Architectural Dyed Woven Polyester",
        "slug": "architectural-dyed-woven-polyester",
        "category_slug": "polyester-fabrics",
        "category_name": "Polyester Fabrics",
        "fabric_type": "Woven Polyester",
        "composition": "100% Polyester (Sample Spec)",
        "gsm": 150,
        "gsm_label": "140–170 GSM",
        "width": '58" / 147 cm',
        "colors": ["Warm Ivory", "Champagne Gold", "Pebble Grey", "Charcoal", "Bronze"],
        "weave": "Medium-Weight Plain / Twill",
        "finish": "Smooth Piece-Dyed Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Trousers", "Outerwear", "Commercial Apparel", "Structured Dresses"],
        "description": (
            "Representative sample specification: Dependable medium-weight woven polyester designed for commercial garment production, "
            "uniform supply, and fashion lines demanding dimensional stability and cost-efficient bulk sourcing."
        ),
        "image_url": "/images/col-polyester.jpg",
        "gallery_urls": ["/images/col-polyester.jpg"],
        "featured": True,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Polyester Fabric Manufacturer in India | Divine Creation",
        "seo_description": "Bulk dyed and woven polyester fabrics supplied factory-direct from Surat, India to global importers, wholesalers and garment factories.",
    },
    {
        "id": "prod-lightweight-polyester",
        "name": "Featherlight Fashion Polyester",
        "slug": "featherlight-fashion-polyester",
        "category_slug": "polyester-fabrics",
        "category_name": "Polyester Fabrics",
        "fabric_type": "Lightweight Polyester",
        "composition": "100% Polyester (Sample Spec)",
        "gsm": 85,
        "gsm_label": "75–95 GSM",
        "width": '58" / 147 cm',
        "colors": ["Ivory", "Champagne", "Blush Sand", "Charcoal", "Deep Burgundy"],
        "weave": "Plain Filament Weave",
        "finish": "Soft Flowing / Print-Ready Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Blouses", "Linings", "Scarves", "Seasonal Fashion"],
        "description": (
            "Representative sample specification: Versatile lightweight polyester fabric suitable for piece dyeing, digital printing, "
            "blouses, lining applications, and fast-moving commercial apparel programs."
        ),
        "image_url": "/images/col-polyester.jpg",
        "gallery_urls": ["/images/col-polyester.jpg"],
        "featured": False,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Lightweight Polyester Fabric Exporter | Divine Creation Surat",
        "seo_description": "Competitive wholesale lightweight polyester fabrics from Surat, India for printing, fashion garments, and international bulk supply.",
    },
    {
        "id": "prod-pc-blend",
        "name": "Precision Polyester-Cotton Blend",
        "slug": "precision-polyester-cotton-blend",
        "category_slug": "blended-fabrics",
        "category_name": "Blended Fabrics",
        "fabric_type": "Polyester Cotton",
        "composition": "65% Polyester / 35% Cotton (Sample Spec)",
        "gsm": 130,
        "gsm_label": "115–150 GSM",
        "width": '58" / 147 cm',
        "colors": ["Ivory", "Warm Sand", "Olive Grey", "Navy Charcoal", "Sky Blue"],
        "weave": "Balanced Plain / Twill Blend",
        "finish": "Durable Easy-Care Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Corporate Uniforms", "Schoolwear", "Daily Shirts", "Hospitality"],
        "description": (
            "Representative sample specification: Engineered cotton-polyester blend balancing natural breathability with crease recovery, "
            "colour longevity, and economical repeat supply for institutional and retail garment manufacturers."
        ),
        "image_url": "/images/col-blended.jpg",
        "gallery_urls": ["/images/col-blended.jpg"],
        "featured": True,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Polyester Cotton Blend Fabric Wholesale | Divine Creation",
        "seo_description": "Polyester cotton blend and uniform fabrics from Surat, India. Consistent specs and factory-direct pricing for global B2B buyers.",
    },
    {
        "id": "prod-uniform-twill",
        "name": "Endurance Uniform Blend Twill",
        "slug": "endurance-uniform-blend-twill",
        "category_slug": "blended-fabrics",
        "category_name": "Blended Fabrics",
        "fabric_type": "Uniform Fabrics",
        "composition": "65% Polyester / 35% Cotton (Sample Spec)",
        "gsm": 185,
        "gsm_label": "170–210 GSM",
        "width": '58" / 147 cm',
        "colors": ["Khaki Sand", "Stone Grey", "Charcoal", "Deep Navy", "Ivory"],
        "weave": "3/1 Heavy Twill",
        "finish": "Anti-Pilling Industrial Wash Finish",
        "moq": "On Enquiry (Configurable)",
        "sample_available": True,
        "applications": ["Industrial Workwear", "Uniform Trousers", "Institutional Kits"],
        "description": (
            "Representative sample specification: Structured twill blend crafted for frequent industrial laundering and heavy-duty "
            "uniform programs. Available in configurable GSM and width specifications on wholesale enquiry."
        ),
        "image_url": "/images/col-blended.jpg",
        "gallery_urls": ["/images/col-blended.jpg"],
        "featured": False,
        "is_live": True,
        "is_sample_data": True,
        "seo_title": "Uniform Blend Twill Fabric Supplier India | Divine Creation",
        "seo_description": "Wholesale uniform twill and apparel blend fabrics supplied from Surat, India. Request specs, swatches and export quotes.",
    },
    {
        "id": "prod-linen-viscose",
        "name": "Resort Linen-Viscose Blend (Configurable)",
        "slug": "resort-linen-viscose-blend",
        "category_slug": "other-fabrics",
        "category_name": "Other & Custom Fabrics",
        "fabric_type": "Linen Blends",
        "composition": "Viscose / Rayon / Linen Blend Options (Sample Spec)",
        "gsm": 155,
        "gsm_label": "140–170 GSM",
        "width": '56"–58" / 142–147 cm',
        "colors": ["Oat Beige", "Warm Ivory", "Muted Rosewood", "Terracotta", "Champagne"],
        "weave": "Tactile Slub Plain Weave",
        "finish": "Soft Washed Natural-Feel Finish",
        "moq": "On Enquiry (Custom Development)",
        "sample_available": True,
        "applications": ["Resortwear", "Casual Shirts", "Modest Tunics", "Seasonal Apparel"],
        "description": (
            "Representative configurable option: Breathable slub-textured linen and viscose blends available through custom "
            "development and seasonal sourcing enquiry. Contact our Surat team to confirm live availability and sample lead times."
        ),
        "image_url": "/images/col-other.jpg",
        "gallery_urls": ["/images/col-other.jpg"],
        "featured": False,
        "is_live": False,
        "is_sample_data": True,
        "seo_title": "Custom Viscose, Rayon & Linen Blend Sourcing | Divine Creation",
        "seo_description": "Explore configurable viscose, rayon, and linen-blend fabric development options from Surat textile manufacturer Divine Creation.",
    },
]

SEO_LANDING_PAGES = [
    {
        "slug": "cotton-shirting-fabric-manufacturer",
        "h1": "Cotton Shirting Fabric Manufacturer in Surat, India",
        "eyebrow": "Shirting Division",
        "seo_title": "Cotton Shirting Fabric Manufacturer in India | Divine Creation",
        "seo_description": "Direct B2B supply of cotton poplin, twill, plain dyed, checked and striped shirting fabrics from Divine Creation, Surat, Gujarat, India.",
        "intro": (
            "Divine Creation manufactures and supplies cotton shirting fabrics tailored for shirt makers, apparel brands, "
            "importers, and wholesale distributors looking for consistent hand-feel, dependable weaving quality, and competitive factory-direct pricing."
        ),
        "category_slug": "shirting-fabrics",
        "highlights": [
            "Plain dyed, poplin, twill, checks, stripes and printed shirting options",
            "Configurable GSM ranges, widths, and colourways for repeat garment programs",
            "Sample swatches and custom shade discussions available on enquiry",
            "Wholesale-focused supply directly from Surat, Gujarat, India",
        ],
        "applications": ["Formal & Dress Shirts", "Smart-Casual Menswear", "Corporate & Uniform Shirting", "Private-Label Apparel"],
        "hero_image": "/images/col-shirting.jpg",
    },
    {
        "slug": "polyester-shirting-fabric-supplier",
        "h1": "Polyester Shirting Fabric Supplier for Global Wholesale",
        "eyebrow": "Commercial Shirting",
        "seo_title": "Polyester Shirting Fabric Supplier India | Divine Creation",
        "seo_description": "Wholesale polyester shirting fabrics with wrinkle resistance and reliable dye consistency, supplied factory-direct from Surat, India.",
        "intro": (
            "Built for high-volume garment manufacturers and value-conscious fashion retailers, our polyester shirting program "
            "combines crisp visual presentation, easy-care performance, and competitive wholesale economics directly from India."
        ),
        "category_slug": "shirting-fabrics",
        "highlights": [
            "Smooth plain and subtle micro-structured shirting weaves",
            "Strong colour retention and low-wrinkle everyday performance",
            "Suitable for bulk export containers, repeat lots, and private labels",
            "Direct B2B quotation based on GSM, width, finish, and volume",
        ],
        "applications": ["Value Retail Shirts", "Workwear & Uniforms", "Hospitality Apparel", "Volume Export Garments"],
        "hero_image": "/images/col-polyester.jpg",
    },
    {
        "slug": "polyester-fabric-manufacturer-in-india",
        "h1": "Polyester Fabric Manufacturer in India",
        "eyebrow": "Surat Textile Hub",
        "seo_title": "Polyester Fabric Manufacturer in India | Divine Creation Surat",
        "seo_description": "Source dyed, woven, lightweight and medium-weight polyester fabrics directly from Surat manufacturer Divine Creation.",
        "intro": (
            "Rooted in Surat's renowned synthetic textile ecosystem, Divine Creation supplies commercial polyester fabrics across "
            "lightweight, medium-weight, piece-dyed, and print-ready constructions tailored for international apparel production."
        ),
        "category_slug": "polyester-fabrics",
        "highlights": [
            "Lightweight filament and medium-weight woven polyester lines",
            "Consistent width, weave tension, and batch-to-batch shade focus",
            "Flexible colour and finish enquiry options for bulk buyers",
            "Responsive international B2B communication and sample coordination",
        ],
        "applications": ["Womenswear & Blouses", "Trousers & Bottoms", "Linings & Fashion Tops", "Commercial Apparel"],
        "hero_image": "/images/col-polyester.jpg",
    },
    {
        "slug": "nida-fabric-wholesale-supplier",
        "h1": "Nida Fabric Wholesale Supplier from Surat, India",
        "eyebrow": "Modest Fashion Division",
        "seo_title": "Nida Fabric Wholesale Supplier | Divine Creation Surat, India",
        "seo_description": "Premium and polyester Nida abaya fabrics supplied wholesale directly from Surat, India. Fluid drape, rich black and custom dye options.",
        "intro": (
            "Nida remains the cornerstone textile for refined modestwear. Divine Creation supplies smooth, flowing, opaque Nida "
            "developed for abaya ateliers, regional wholesalers, and international modest fashion brands demanding luxury feel without inflated intermediary margins."
        ),
        "category_slug": "abaya-burqa-fabrics",
        "highlights": [
            "Premium silky-hand Nida and commercial polyester Nida qualities",
            "Rich deep black shades alongside refined neutral and jewel tones",
            "58\"–60\" wide-width options suited to abaya and kaftan cutting layouts",
            "Sample requests welcomed prior to bulk order commitment",
        ],
        "applications": ["Classic & Luxury Abayas", "Open-Front Kaftans", "Occasion Modestwear", "Burqas & Cloaks"],
        "hero_image": "/images/col-abaya.jpg",
    },
    {
        "slug": "abaya-fabric-manufacturer-in-india",
        "h1": "Abaya & Burqa Fabric Manufacturer in India",
        "eyebrow": "Modestwear Textiles",
        "seo_title": "Abaya Fabric Manufacturer in India | Divine Creation",
        "seo_description": "Wholesale abaya and burqa fabrics including Nida, soft crepe and matte crepe manufactured and supplied from Surat, India.",
        "intro": (
            "From featherlight everyday draping to rich structured occasion pieces, Divine Creation serves modest fashion houses "
            "and distributors across the Middle East, Africa, Europe, North America, and Asia with dependable Indian fabric manufacturing."
        ),
        "category_slug": "abaya-burqa-fabrics",
        "highlights": [
            "Curated modestwear library: Nida, Soft Crepe, Matte Crepe, and flowing blends",
            "Focus on opacity, breathability, anti-cling fall, and jet-black consistency",
            "Available in solid black and seasonal coloured abaya palettes",
            "Direct factory enquiry workflow for importers and garment brands",
        ],
        "applications": ["Abayas & Jilbabs", "Burqas", "Modest Dresses & Co-ords", "Kaftans & Evening Capes"],
        "hero_image": "/images/col-abaya.jpg",
    },
    {
        "slug": "crepe-fabric-wholesale-supplier",
        "h1": "Crepe Fabric Wholesale Supplier for Apparel & Abayas",
        "eyebrow": "Crepe Collection",
        "seo_title": "Crepe Fabric Wholesale Supplier India | Divine Creation",
        "seo_description": "Soft crepe and matte crepe fabrics supplied directly from Surat, India for modest fashion, dresses, and global wholesale buyers.",
        "intro": (
            "Engineered for effortless movement and wrinkle resistance, our soft crepe and matte crepe fabrics deliver an elevated "
            "matte finish that performs gracefully across warm-climate markets and high-turnover retail collections."
        ),
        "category_slug": "abaya-burqa-fabrics",
        "highlights": [
            "Matte pebbled crepe and silk-touch soft flowing crepe constructions",
            "Balanced GSM weights for breathable opacity without bulk",
            "Minimal creasing and easy care for garment end-customers",
            "Configurable colour runs upon wholesale quotation request",
        ],
        "applications": ["Everyday Abayas", "Dresses & Tunics", "Modest Trousers", "Scarves & Resort Apparel"],
        "hero_image": "/images/col-abaya.jpg",
    },
    {
        "slug": "polyester-cotton-blend-fabric",
        "h1": "Polyester Cotton Blend Fabric Wholesale",
        "eyebrow": "Blended Textiles",
        "seo_title": "Polyester Cotton Blend Fabric Wholesale | Divine Creation India",
        "seo_description": "Durable polyester-cotton blend and uniform fabrics supplied factory-direct from Surat, India to global garment manufacturers.",
        "intro": (
            "Polyester-cotton blends combine the natural comfort of cotton with the durability, shape retention, and laundering "
            "efficiency of polyester. Divine Creation supports apparel and uniform buyers seeking dependable repeat lots at competitive wholesale rates."
        ),
        "category_slug": "blended-fabrics",
        "highlights": [
            "Balanced plain and heavy twill PC blend constructions",
            "Designed for repeated commercial washing and strong seam stability",
            "Targeted for corporate uniforms, schoolwear, workwear, and daily shirting",
            "Transparent quotation based on blend ratio, GSM, width, and volume",
        ],
        "applications": ["Corporate Uniforms", "Industrial Workwear", "Hospitality Linen & Shirting", "Everyday Apparel"],
        "hero_image": "/images/col-blended.jpg",
    },
    {
        "slug": "wholesale-fabric-exporter-from-surat-india",
        "h1": "Wholesale Fabric Exporter from Surat, Gujarat, India",
        "eyebrow": "Global B2B Supply",
        "seo_title": "Wholesale Fabric Exporter from Surat, India | Divine Creation",
        "seo_description": "Connect with Divine Creation, a Surat-based textile manufacturer and wholesaler serving international importers, garment factories and brands.",
        "intro": (
            "Located in Surat's established RRTM-2 Saroli textile district, Divine Creation works directly with international "
            "importers, wholesalers, distributors, and garment manufacturers seeking transparent communication, quality-focused fabrics, and factory-direct pricing."
        ),
        "category_slug": "",
        "highlights": [
            "Multi-category sourcing: Shirting, Abaya/Nida, Crepe, Polyester & Blends",
            "Sample enquiry pathway to verify handle and drape before bulk ordering",
            "Structured B2B quotation workflow tailored to international buyers",
            "Direct Surat location: F-217 RRTM-2, Saroli, Surat, Gujarat, India",
        ],
        "applications": ["International Importers", "Regional Wholesalers", "Garment Factories", "Fashion & Modestwear Brands"],
        "hero_image": "/images/brand-heritage.jpg",
    },
]
