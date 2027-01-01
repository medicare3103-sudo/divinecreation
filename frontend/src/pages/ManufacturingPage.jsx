import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Expand, X } from 'lucide-react';
import { RevealBlock } from '../components/MotionPrimitives';
import { MANUFACTURING_STAGES } from '../data/brandData';
import { usePageSeo } from '../lib/seo';

const FACTORY_GALLERY = [
  {
    id: 'airjet-loom',
    title: 'Airjet Loom Section',
    tag: 'Airjet Weaving',
    note: 'Representative Nano Banana visual — replace with your actual Airjet loom photos when ready',
    image: '/images/gallery-airjet.jpg',
    description:
      'Clean, high-consistency weaving environment suited for smooth shirting, suiting, and core woven fabric constructions.',
  },
  {
    id: 'powerloom-unit',
    title: 'Powerloom Production Floor',
    tag: 'Powerloom',
    note: 'Representative Nano Banana visual — replace with your actual Powerloom photos when ready',
    image: '/images/gallery-powerloom.jpg',
    description:
      'Warp-to-weft fabric formation supporting versatile weaves across core wholesale shirting and commercial apparel lines.',
  },
  {
    id: 'qc-inspection',
    title: 'Backlit Quality Inspection Frame',
    tag: 'Quality Control',
    note: 'Representative visual — replace with your actual inspection table photos',
    image: '/images/manufacturing-inspection.jpg',
    description:
      'Visual roll checking under illuminated inspection frames to review surface uniformity, weave clarity, and finish consistency.',
  },
  {
    id: 'fabric-rolls',
    title: 'Finished Fabric Rolls & Dispatch Prep',
    tag: 'Bulk Supply',
    note: 'Representative visual — replace with your actual warehouse roll photos',
    image: '/images/cat-suiting.jpg',
    description:
      'Neat roll winding, grouping, and packing preparation geared for domestic wholesale buyers and international export dispatch.',
  },
  {
    id: 'shirting-finish',
    title: 'Shirting Textile Presentation',
    tag: 'Shirting Line',
    note: 'Representative visual — replace with your actual shirting lot photos',
    image: '/images/col-shirting.jpg',
    description:
      'Folded and inspected shirting assortments across plain dyed, poplin, twill, checks, stripes, and printed finishes.',
  },
  {
    id: 'modestwear-drape',
    title: 'Jacquard & Velvet Brasso Showcase',
    tag: 'Jacquard Line',
    note: 'Representative visual — replace with your actual Jacquard & Velvet Brasso photos',
    image: '/images/cat-jacquard.jpg',
    description:
      'Woven jacquard and Velvet Brasso textures reviewed for pattern definition, depth, and refined hand-feel.',
  },
];

const CAPABILITIES = [
  {
    title: 'Loom & Weave Coverage',
    items: [
      'Airjet & Powerloom weaving (confirm exact specs on enquiry)',
      'Core divisions: Shirting, Suiting, Velvet, Jacquard & Velvet Brasso',
      'Digital Printed, BSY × BSY, Cotton, Silk & Embellished fabrics',
    ],
  },
  {
    title: 'Colour, Print & Finish',
    items: [
      'Solid dyed, deep jet-black modestwear & classic shirting neutrals',
      'Printed, checked & striped options across select categories',
      'Soft-hand, matte anti-cling & easy-care finishing discussions',
    ],
  },
  {
    title: 'Quality & Consistency',
    items: [
      'Illuminated visual inspection before packing & dispatch',
      'Focus on repeat-order consistency across bulk fabric lots',
      'Fabric swatches offered for hand-feel verification before bulk orders',
    ],
  },
  {
    title: 'Wholesale & Export Prep',
    items: [
      'B2B-oriented roll winding, folding & export-ready presentation',
      'Direct enquiries for importers, wholesalers & garment factories',
      'MOQ, lead time & shipping terms confirmed clearly per enquiry',
    ],
  },
];

export default function ManufacturingPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const lightboxRef = useRef(null);

  usePageSeo({
    title: 'Manufacturing Capabilities & Airjet / Powerloom Gallery | Divine Creation',
    description:
      'Explore Divine Creation manufacturing capabilities, Airjet & Powerloom weaving gallery, quality inspection, and wholesale dispatch from Surat, Gujarat, India.',
    canonicalPath: '/manufacturing',
  });

  const openLightbox = (item) => {
    setSelectedPhoto(item);
    lightboxRef.current?.showModal();
  };

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">Manufacturing &amp; Factory Gallery</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.3rem)' }}>
            From Surat to the World.
          </h1>
          <p className="mb-0" style={{ color: 'rgba(247,244,237,0.82)', maxWidth: '66ch' }}>
            Rooted in Surat&apos;s textile manufacturing ecosystem, Divine Creation brings together
            weaving knowledge, quality-focused checking, and factory-direct wholesale supply for
            international apparel buyers.
          </p>
        </div>
      </section>

      {/* Airjet & Powerloom Factory Gallery */}
      <section className="dc-section dc-surface-ivory" id="factory-gallery">
        <div className="container-xl">
          <RevealBlock className="mb-5">
            <span className="dc-eyebrow">Airjet &amp; Powerloom Gallery</span>
            <h2 className="dc-section-title mb-2">Inside Our Textile Production Process</h2>
            <p className="dc-lead mb-3" style={{ maxWidth: '66ch' }}>
              Explore the weaving, inspection, and finishing workflow behind our shirting, suiting,
              velvet, jacquard, digital print, cotton, silk, and embellished divisions. Click any photo to view full size.
            </p>
            <div
              className="d-inline-block px-3 py-2 border small"
              style={{
                background: 'var(--dc-beige)',
                borderColor: 'var(--dc-border-gold)',
                color: 'var(--dc-charcoal-soft)',
              }}
            >
              <strong>Transparency note:</strong> Photos shown below are representative visuals
              and will be replaced with verified Divine Creation factory photographs prior to advertising.
            </div>
          </RevealBlock>

          <div className="row g-4">
            {FACTORY_GALLERY.map((item, idx) => (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <RevealBlock delay={idx * 0.05} className="h-100">
                  <article
                    className="h-100 border d-flex flex-column"
                    style={{
                      background: 'var(--dc-ivory-soft)',
                      borderColor: 'var(--dc-border)',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => openLightbox(item)}
                      className="p-0 border-0 position-relative dc-card-media w-100 text-start"
                      style={{ cursor: 'zoom-in', background: 'var(--dc-beige)' }}
                      aria-label={`Enlarge ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading={idx < 3 ? 'eager' : 'lazy'}
                        width={800}
                        height={600}
                      />
                      <span
                        className="dc-card-badge"
                        style={{ position: 'absolute', top: 12, left: 12, right: 'auto' }}
                      >
                        {item.tag}
                      </span>
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          bottom: 10,
                          right: 10,
                          width: 34,
                          height: 34,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'rgba(32,32,32,0.78)',
                          color: 'var(--dc-ivory)',
                          border: '1px solid rgba(184,155,98,0.55)',
                          borderRadius: '2px',
                        }}
                      >
                        <Expand size={15} />
                      </span>
                    </button>
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h3 className="h6 dc-heading mb-1" style={{ fontSize: '0.96rem' }}>
                        {item.title}
                      </h3>
                      <p className="small mb-2" style={{ color: 'var(--dc-muted)', fontSize: '0.84rem' }}>
                        {item.description}
                      </p>
                      <span className="mt-auto" style={{ fontSize: '0.68rem', color: 'var(--dc-gold-dark)' }}>
                        {item.note}
                      </span>
                    </div>
                  </article>
                </RevealBlock>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Capabilities */}
      <section className="dc-section dc-surface-beige dc-jali-pattern" id="capabilities">
        <div className="container-xl">
          <RevealBlock className="mb-5">
            <span className="dc-eyebrow">Manufacturing Capabilities</span>
            <h2 className="dc-section-title mb-2">Built for Reliable Wholesale Supply</h2>
            <p className="dc-lead mb-0" style={{ maxWidth: '64ch' }}>
              Practical textile production capabilities aligned with international buyers,
              garment factories, and regional wholesalers. Exact machine specs, MOQ, and lead
              times are confirmed directly on enquiry.
            </p>
          </RevealBlock>

          <div className="row g-4">
            {CAPABILITIES.map((cap, idx) => (
              <div className="col-md-6" key={cap.title}>
                <RevealBlock delay={idx * 0.06} className="h-100">
                  <div className="dc-feature-card">
                    <h3 className="h5 dc-heading mb-3" style={{ fontSize: '1.08rem' }}>
                      {cap.title}
                    </h3>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small">
                      {cap.items.map((point) => (
                        <li key={point} className="d-flex align-items-start gap-2">
                          <CheckCircle2
                            size={16}
                            className="mt-1 flex-shrink-0"
                            style={{ color: 'var(--dc-burgundy)' }}
                          />
                          <span style={{ color: 'var(--dc-charcoal-soft)' }}>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealBlock>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Workflow Stages */}
      <section className="dc-section dc-surface-ivory">
        <div className="container-xl">
          <RevealBlock className="mb-5">
            <span className="dc-eyebrow">Workflow Overview</span>
            <h2 className="dc-section-title">How Orders Move Through Production</h2>
          </RevealBlock>

          <div className="d-flex flex-column gap-5">
            {MANUFACTURING_STAGES.map((stage, idx) => (
              <RevealBlock key={stage.step}>
                <div className="row g-4 g-lg-5 align-items-center">
                  <div className={`col-lg-6 ${idx % 2 === 1 ? 'order-lg-2' : ''}`}>
                    <div className="border p-2" style={{ borderColor: 'var(--dc-border-gold)', background: 'var(--dc-ivory-soft)' }}>
                      <img
                        src={stage.image}
                        alt={stage.title}
                        loading="lazy"
                        className="w-100"
                        style={{ aspectRatio: '16 / 10', objectFit: 'cover' }}
                      />
                    </div>
                  </div>
                  <div className={`col-lg-6 ${idx % 2 === 1 ? 'order-lg-1' : ''}`}>
                    <span className="dc-eyebrow">Stage {stage.step}</span>
                    <h3 className="dc-section-title">{stage.title}</h3>
                    <p className="dc-lead mb-3">{stage.description}</p>
                    <p className="small mb-0" style={{ color: 'var(--dc-gold-dark)' }}>
                      {stage.caption}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>

          <div className="text-center mt-5 pt-4 border-top" style={{ borderColor: 'var(--dc-border-gold)' }}>
            <h2 className="h4 dc-display mb-3">Want to Discuss Your Fabric Requirements?</h2>
            <Link to="/contact#enquiry-form" className="dc-btn dc-btn-primary">
              Connect With Our Surat Team
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Native <dialog> Gallery Lightbox */}
      <dialog
        ref={lightboxRef}
        className="dc-dialog"
        style={{ width: 'min(920px, calc(100vw - 2rem))' }}
        aria-labelledby="dc-lightbox-title"
        onClick={(e) => {
          if (e.target === lightboxRef.current) lightboxRef.current?.close();
        }}
      >
        <div
          className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
          style={{ borderColor: 'var(--dc-border-gold)' }}
        >
          <div>
            <span className="small text-uppercase d-block" style={{ fontSize: '0.68rem', letterSpacing: '0.16em', color: 'var(--dc-gold-dark)' }}>
              {selectedPhoto?.tag}
            </span>
            <h2 id="dc-lightbox-title" className="h5 mb-0 dc-display">
              {selectedPhoto?.title}
            </h2>
          </div>
          <button
            type="button"
            className="dc-icon-btn"
            style={{ color: 'var(--dc-charcoal)' }}
            aria-label="Close gallery preview"
            onClick={() => lightboxRef.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        {selectedPhoto && (
          <div className="p-3 p-md-4 overflow-auto">
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="w-100 mb-3"
              style={{ maxHeight: '65dvh', objectFit: 'contain', background: '#171513' }}
            />
            <p className="small mb-1" style={{ color: 'var(--dc-charcoal-soft)' }}>
              {selectedPhoto.description}
            </p>
            <p className="small mb-0" style={{ color: 'var(--dc-gold-dark)', fontSize: '0.74rem' }}>
              {selectedPhoto.note}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
