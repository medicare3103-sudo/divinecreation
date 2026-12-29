// Mirror of the 5 core categories & 8 SEO guides so a standalone Vercel frontend preview
// works smoothly even before the FastAPI backend (Render) is connected via VITE_API_BASE_URL.

export const FALLBACK_CATEGORIES = [
  {
    id: 'cat-shirting',
    name: 'Shirting Fabrics',
    slug: 'shirting-fabrics',
    tagline: 'Crisp structure, breathable comfort & refined finish',
    description:
      'Premium shirting fabrics designed for comfort, elegance and everyday performance. Manufactured and supplied in bulk for garment factories, shirt brands, and textile wholesalers.',
    image_url: '/images/col-shirting.jpg',
    subcategories: [
      'Cotton Shirting',
      'Polyester Shirting',
      'Cotton-Polyester Blends',
      'Plain Dyed Fabrics',
      'Printed Shirting',
      'Checks and Stripes',
      'Poplin',
      'Twill',
    ],
    availability_status: 'Live',
    display_order: 1,
  },
  {
    id: 'cat-abaya',
    name: 'Abaya & Burqa Fabrics',
    slug: 'abaya-burqa-fabrics',
    tagline: 'Fluid drape, matte elegance & modest-fashion comfort',
    description:
      'Elegant, soft and flowing fabrics designed for contemporary modest fashion. Engineered for smooth fall, consistent dye depth, and reliable repeat wholesale supply.',
    image_url: '/images/col-abaya.jpg',
    subcategories: [
      'Premium Nida',
      'Polyester Nida',
      'Soft Crepe',
      'Matte Crepe',
      'Black Abaya Fabrics',
      'Coloured Abaya Fabrics',
      'Lightweight Flowing Fabrics',
    ],
    availability_status: 'Live',
    display_order: 2,
  },
  {
    id: 'cat-polyester',
    name: 'Polyester Fabrics',
    slug: 'polyester-fabrics',
    tagline: 'Versatile, durable & commercial-ready textiles',
    description:
      'Versatile polyester fabrics manufactured for commercial fashion and garment applications, balancing colour fastness, easy care, and competitive factory-direct pricing.',
    image_url: '/images/col-polyester.jpg',
    subcategories: [
      'Dyed Polyester',
      'Woven Polyester',
      'Polyester Fashion Fabrics',
      'Lightweight Polyester',
      'Medium-Weight Polyester',
    ],
    availability_status: 'Live',
    display_order: 3,
  },
  {
    id: 'cat-blended',
    name: 'Blended Fabrics',
    slug: 'blended-fabrics',
    tagline: 'Engineered performance blends for apparel & uniforms',
    description:
      'Functional and versatile textile blends designed for different apparel applications, combining breathability with long-wearing crease recovery for bulk garment programs.',
    image_url: '/images/col-blended.jpg',
    subcategories: [
      'Polyester Cotton',
      'Cotton Blends',
      'Apparel Blends',
      'Uniform Fabrics',
    ],
    availability_status: 'Live',
    display_order: 4,
  },
  {
    id: 'cat-other',
    name: 'Other & Custom Fabrics',
    slug: 'other-fabrics',
    tagline: 'Viscose, rayon, linen blends & custom development',
    description:
      'Select seasonal fashion textiles and custom specification developments available upon enquiry. Confirm current loom availability, MOQ, and lead times with our Surat sourcing team.',
    image_url: '/images/col-other.jpg',
    subcategories: [
      'Viscose',
      'Rayon',
      'Linen Blends',
      'Fashion Fabrics',
      'Custom Fabric Development',
    ],
    availability_status: 'Configurable',
    display_order: 5,
  },
];

export const FALLBACK_SEO_PAGES = [
  {
    slug: 'cotton-shirting-fabric-manufacturer',
    h1: 'Cotton Shirting Fabric Manufacturer in Surat, India',
    eyebrow: 'Shirting Division',
    seo_title: 'Cotton Shirting Fabric Manufacturer in India | Divine Creation',
    seo_description:
      'Direct B2B supply of cotton poplin, twill, plain dyed, checked and striped shirting fabrics from Divine Creation, Surat, Gujarat, India.',
    intro:
      'Divine Creation manufactures and supplies cotton shirting fabrics tailored for shirt makers, apparel brands, importers, and wholesale distributors looking for consistent hand-feel, dependable weaving quality, and competitive factory-direct pricing.',
    category_slug: 'shirting-fabrics',
    highlights: [
      'Plain dyed, poplin, twill, checks, stripes and printed shirting options',
      'Configurable GSM ranges, widths, and colourways for repeat garment programs',
      'Sample swatches and custom shade discussions available on enquiry',
      'Wholesale-focused supply directly from Surat, Gujarat, India',
    ],
    applications: ['Formal & Dress Shirts', 'Smart-Casual Menswear', 'Corporate & Uniform Shirting', 'Private-Label Apparel'],
    hero_image: '/images/col-shirting.jpg',
  },
  {
    slug: 'polyester-shirting-fabric-supplier',
    h1: 'Polyester Shirting Fabric Supplier for Global Wholesale',
    eyebrow: 'Commercial Shirting',
    seo_title: 'Polyester Shirting Fabric Supplier India | Divine Creation',
    seo_description:
      'Wholesale polyester shirting fabrics with wrinkle resistance and reliable dye consistency, supplied factory-direct from Surat, India.',
    intro:
      'Built for high-volume garment manufacturers and value-conscious fashion retailers, our polyester shirting program combines crisp visual presentation, easy-care performance, and competitive wholesale economics directly from India.',
    category_slug: 'shirting-fabrics',
    highlights: [
      'Smooth plain and subtle micro-structured shirting weaves',
      'Strong colour retention and low-wrinkle everyday performance',
      'Suitable for bulk export containers, repeat lots, and private labels',
      'Direct B2B quotation based on GSM, width, finish, and volume',
    ],
    applications: ['Value Retail Shirts', 'Workwear & Uniforms', 'Hospitality Apparel', 'Volume Export Garments'],
    hero_image: '/images/col-polyester.jpg',
  },
  {
    slug: 'polyester-fabric-manufacturer-in-india',
    h1: 'Polyester Fabric Manufacturer in India',
    eyebrow: 'Surat Textile Hub',
    seo_title: 'Polyester Fabric Manufacturer in India | Divine Creation Surat',
    seo_description:
      'Source dyed, woven, lightweight and medium-weight polyester fabrics directly from Surat manufacturer Divine Creation.',
    intro:
      "Rooted in Surat's renowned synthetic textile ecosystem, Divine Creation supplies commercial polyester fabrics across lightweight, medium-weight, piece-dyed, and print-ready constructions tailored for international apparel production.",
    category_slug: 'polyester-fabrics',
    highlights: [
      'Lightweight filament and medium-weight woven polyester lines',
      'Consistent width, weave tension, and batch-to-batch shade focus',
      'Flexible colour and finish enquiry options for bulk buyers',
      'Responsive international B2B communication and sample coordination',
    ],
    applications: ['Womenswear & Blouses', 'Trousers & Bottoms', 'Linings & Fashion Tops', 'Commercial Apparel'],
    hero_image: '/images/col-polyester.jpg',
  },
  {
    slug: 'nida-fabric-wholesale-supplier',
    h1: 'Nida Fabric Wholesale Supplier from Surat, India',
    eyebrow: 'Modest Fashion Division',
    seo_title: 'Nida Fabric Wholesale Supplier | Divine Creation Surat, India',
    seo_description:
      'Premium and polyester Nida abaya fabrics supplied wholesale directly from Surat, India. Fluid drape, rich black and custom dye options.',
    intro:
      'Nida remains the cornerstone textile for refined modestwear. Divine Creation supplies smooth, flowing, opaque Nida developed for abaya ateliers, regional wholesalers, and international modest fashion brands demanding luxury feel without inflated intermediary margins.',
    category_slug: 'abaya-burqa-fabrics',
    highlights: [
      'Premium silky-hand Nida and commercial polyester Nida qualities',
      'Rich deep black shades alongside refined neutral and jewel tones',
      'Wide-width options suited to abaya and kaftan cutting layouts',
      'Sample requests welcomed prior to bulk order commitment',
    ],
    applications: ['Classic & Luxury Abayas', 'Open-Front Kaftans', 'Occasion Modestwear', 'Burqas & Cloaks'],
    hero_image: '/images/col-abaya.jpg',
  },
  {
    slug: 'abaya-fabric-manufacturer-in-india',
    h1: 'Abaya & Burqa Fabric Manufacturer in India',
    eyebrow: 'Modestwear Textiles',
    seo_title: 'Abaya Fabric Manufacturer in India | Divine Creation',
    seo_description:
      'Wholesale abaya and burqa fabrics including Nida, soft crepe and matte crepe manufactured and supplied from Surat, India.',
    intro:
      'From featherlight everyday draping to rich structured occasion pieces, Divine Creation serves modest fashion houses and distributors across the Middle East, Africa, Europe, North America, and Asia with dependable Indian fabric manufacturing.',
    category_slug: 'abaya-burqa-fabrics',
    highlights: [
      'Curated modestwear library: Nida, Soft Crepe, Matte Crepe, and flowing blends',
      'Focus on opacity, breathability, anti-cling fall, and jet-black consistency',
      'Available in solid black and seasonal coloured abaya palettes',
      'Direct factory enquiry workflow for importers and garment brands',
    ],
    applications: ['Abayas & Jilbabs', 'Burqas', 'Modest Dresses & Co-ords', 'Kaftans & Evening Capes'],
    hero_image: '/images/col-abaya.jpg',
  },
  {
    slug: 'crepe-fabric-wholesale-supplier',
    h1: 'Crepe Fabric Wholesale Supplier for Apparel & Abayas',
    eyebrow: 'Crepe Collection',
    seo_title: 'Crepe Fabric Wholesale Supplier India | Divine Creation',
    seo_description:
      'Soft crepe and matte crepe fabrics supplied directly from Surat, India for modest fashion, dresses, and global wholesale buyers.',
    intro:
      'Engineered for effortless movement and wrinkle resistance, our soft crepe and matte crepe fabrics deliver an elevated matte finish that performs gracefully across warm-climate markets and high-turnover retail collections.',
    category_slug: 'abaya-burqa-fabrics',
    highlights: [
      'Matte pebbled crepe and silk-touch soft flowing crepe constructions',
      'Balanced GSM weights for breathable opacity without bulk',
      'Minimal creasing and easy care for garment end-customers',
      'Configurable colour runs upon wholesale quotation request',
    ],
    applications: ['Everyday Abayas', 'Dresses & Tunics', 'Modest Trousers', 'Scarves & Resort Apparel'],
    hero_image: '/images/col-abaya.jpg',
  },
  {
    slug: 'polyester-cotton-blend-fabric',
    h1: 'Polyester Cotton Blend Fabric Wholesale',
    eyebrow: 'Blended Textiles',
    seo_title: 'Polyester Cotton Blend Fabric Wholesale | Divine Creation India',
    seo_description:
      'Durable polyester-cotton blend and uniform fabrics supplied factory-direct from Surat, India to global garment manufacturers.',
    intro:
      'Polyester-cotton blends combine the natural comfort of cotton with the durability, shape retention, and laundering efficiency of polyester. Divine Creation supports apparel and uniform buyers seeking dependable repeat lots at competitive wholesale rates.',
    category_slug: 'blended-fabrics',
    highlights: [
      'Balanced plain and heavy twill PC blend constructions',
      'Designed for repeated commercial washing and strong seam stability',
      'Targeted for corporate uniforms, schoolwear, workwear, and daily shirting',
      'Transparent quotation based on blend ratio, GSM, width, and volume',
    ],
    applications: ['Corporate Uniforms', 'Industrial Workwear', 'Hospitality Linen & Shirting', 'Everyday Apparel'],
    hero_image: '/images/col-blended.jpg',
  },
  {
    slug: 'wholesale-fabric-exporter-from-surat-india',
    h1: 'Wholesale Fabric Exporter from Surat, Gujarat, India',
    eyebrow: 'Global B2B Supply',
    seo_title: 'Wholesale Fabric Exporter from Surat, India | Divine Creation',
    seo_description:
      'Connect with Divine Creation, a Surat-based textile manufacturer and wholesaler serving international importers, garment factories and brands.',
    intro:
      "Located in Surat's established RRTM-2 Saroli textile district, Divine Creation works directly with international importers, wholesalers, distributors, and garment manufacturers seeking transparent communication, quality-focused fabrics, and factory-direct pricing.",
    category_slug: '',
    highlights: [
      'Multi-category sourcing: Shirting, Abaya/Nida, Crepe, Polyester & Blends',
      'Sample enquiry pathway to verify handle and drape before bulk ordering',
      'Structured B2B quotation workflow tailored to international buyers',
      'Direct Surat location: F-217 RRTM-2, Saroli, Surat, Gujarat, India',
    ],
    applications: ['International Importers', 'Regional Wholesalers', 'Garment Factories', 'Fashion & Modestwear Brands'],
    hero_image: '/images/brand-heritage.jpg',
  },
];
