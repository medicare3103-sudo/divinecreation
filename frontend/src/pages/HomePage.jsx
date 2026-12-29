import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgePercent,
  Boxes,
  Globe2,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import HeroFabricCanvas from '../components/HeroFabricCanvas';
import { RevealBlock, TiltCard } from '../components/MotionPrimitives';
import WorldExportMap from '../components/WorldExportMap';
import EnquiryForm from '../components/EnquiryForm';
import CategoryEnquiryDialog from '../components/CategoryEnquiryDialog';
import { getCategories } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  MANUFACTURING_STAGES,
  TRUST_PILLARS,
  WHY_CHOOSE_ITEMS,
} from '../data/brandData';

const ICON_MAP = {
  Award,
  BadgePercent,
  Boxes,
  SlidersHorizontal,
  ShieldCheck,
  Globe2,
};

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const [categories, setCategories] = useState([]);
  const [selectedCatSlug, setSelectedCatSlug] = useState('');
  const [loading, setLoading] = useState(true);
  const [enquiryTarget, setEnquiryTarget] = useState(null);
  const enquiryDialogRef = useRef(null);

  usePageSeo({
    title: 'Divine Creation | Premium Textile Manufacturer & Exporter — Surat, India',
    description:
      'Premium fabrics. Factory-direct prices. Worldwide supply. Divine Creation manufactures and supplies shirting, abaya, Nida, crepe, polyester and blended fabrics from Surat, Gujarat, India.',
    canonicalPath: '/',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.address.line1,
        addressLocality: 'Surat',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      description:
        'Textile manufacturer, wholesaler and exporter supplying shirting, abaya, burqa, Nida, crepe, polyester and blended fabrics directly from Surat, India.',
    },
  });

  useEffect(() => {
    let alive = true;
    getCategories()
      .then((cats) => {
        if (!alive) return;
        setCategories(cats);
        if (cats.length > 0) setSelectedCatSlug(cats[0].slug);
      })
      .catch((err) => console.error('Failed to load fabric categories:', err))
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const openEnquiry = (categoryName, requirement = '', enquiryType = 'Wholesale Quote') => {
    setEnquiryTarget({ categoryName, requirement, enquiryType });
    enquiryDialogRef.current?.showModal();
  };

  const closeEnquiry = () => {
    enquiryDialogRef.current?.close();
  };

  const activeCategory =
    categories.find((c) => c.slug === selectedCatSlug) || categories[0] || null;

  return (
    <>
      {/* SECTION 2: CINEMATIC 3D HERO */}
      <section className="dc-hero" aria-label="Divine Creation introduction">
        <img
          src="/images/hero-fabric.jpg"
          alt="Sweeping folds of warm ivory, champagne gold and deep burgundy luxury woven fabrics"
          className="dc-hero-bg"
          {...{ fetchpriority: 'high' }}
          width={1920}
          height={1080}
        />
        <div className="dc-hero-scrim" aria-hidden="true" />
        <HeroFabricCanvas />

        <div className="container-xl dc-hero-content">
          <div className="row">
            <div className="col-lg-9 col-xl-8">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="dc-eyebrow dc-eyebrow-light">
                  Surat, Gujarat, India · Factory-Direct B2B Textiles
                </span>
              </motion.div>

              <motion.h1
                className="dc-hero-title mb-3"
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                The Art of Premium Fabrics.
              </motion.h1>

              <motion.p
                className="dc-editorial mb-4"
                style={{
                  fontSize: 'clamp(1.1rem, 0.95rem + 0.7vw, 1.55rem)',
                  color: 'var(--dc-gold-light)',
                  letterSpacing: '0.04em',
                }}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                Engineered by Craft. Delivered Worldwide.
              </motion.p>

              <motion.p
                className="mb-4 pb-2"
                style={{
                  color: 'rgba(247, 244, 237, 0.86)',
                  maxWidth: '58ch',
                  fontSize: 'clamp(0.95rem, 0.9rem + 0.2vw, 1.05rem)',
                }}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                Discover premium-quality textiles manufactured in Surat, India. From sophisticated
                shirting to luxurious abaya fabrics, we bring quality, craftsmanship and competitive
                factory-direct pricing to global markets.
              </motion.p>

              <motion.div
                className="d-flex flex-wrap gap-3"
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to="/collections" className="dc-btn dc-btn-gold">
                  Explore Fabric Types
                  <ArrowRight size={16} />
                </Link>
                <a href="#enquiry-form" className="dc-btn dc-btn-outline-light">
                  Request Wholesale Quote
                </a>
              </motion.div>

              <motion.div
                className="dc-hero-badges"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.45 }}
              >
                {[
                  'Indian Textile Manufacturer',
                  'Factory-Direct Wholesale',
                  'International B2B Supply',
                ].map((label) => (
                  <span key={label} className="dc-hero-badge">
                    <span className="dc-hero-badge-dot" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BRAND INTRODUCTION */}
      <section className="dc-section dc-surface-ivory dc-jali-pattern">
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <RevealBlock>
                <div className="dc-arch-frame" style={{ aspectRatio: '3 / 4' }}>
                  <img
                    src="/images/brand-heritage.jpg"
                    alt="Minimal sandstone Mughal-inspired arch draped with warm ivory and champagne gold fabric"
                    loading="lazy"
                    width={900}
                    height={1200}
                  />
                </div>
                <p className="small text-center mt-2 mb-0" style={{ color: 'var(--dc-muted)', fontSize: '0.72rem' }}>
                  Representative editorial visual — Indian architectural heritage inspiration
                </p>
              </RevealBlock>
            </div>

            <div className="col-lg-7">
              <RevealBlock delay={0.1}>
                <span className="dc-eyebrow">Our Brand Philosophy</span>
                <h2 className="dc-section-title">
                  Indian Craftsmanship. Global Textile Excellence.
                </h2>
                <p className="dc-editorial fs-5 mb-3" style={{ color: 'var(--dc-burgundy)' }}>
                  &ldquo;Premium Quality Without Premium Prices.&rdquo;
                </p>
                <p className="dc-lead mb-3">
                  At Divine Creation, we believe premium fabric should combine exceptional quality
                  with competitive value. Based in Surat, India&apos;s renowned textile manufacturing
                  hub, we focus on manufacturing and supplying fabrics for international wholesalers,
                  garment manufacturers, distributors and fashion businesses.
                </p>
                <p className="mb-4" style={{ color: 'var(--dc-muted)' }}>
                  Choose your fabric category or specific fabric type below and send an enquiry
                  with your target GSM, width, colours, and quantity — our team responds directly
                  with options, samples, and factory-direct pricing.
                </p>

                <div className="row g-3 mb-4">
                  {[
                    { label: 'Headquarters', val: 'Saroli, Surat, Gujarat, India' },
                    { label: 'Business Model', val: 'Manufacturer, Wholesaler & Exporter' },
                    { label: 'Enquiry Flow', val: 'Category & Type-Based Quotations' },
                  ].map((item) => (
                    <div className="col-sm-4" key={item.label}>
                      <div
                        className="p-3 border-start h-100"
                        style={{
                          borderColor: 'var(--dc-gold)',
                          background: 'rgba(234,227,215,0.45)',
                        }}
                      >
                        <div
                          className="text-uppercase mb-1"
                          style={{ fontSize: '0.66rem', letterSpacing: '0.16em', color: 'var(--dc-gold-dark)' }}
                        >
                          {item.label}
                        </div>
                        <div className="small fw-medium">{item.val}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <Link to="/about" className="dc-btn dc-btn-outline">
                  Discover Divine Creation
                  <ArrowRight size={15} />
                </Link>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FABRIC CATEGORIES & TYPES */}
      <section className="dc-section dc-surface-beige" id="collections">
        <div className="container-xl">
          <RevealBlock className="text-center mx-auto mb-5" style={{ maxWidth: '700px' }}>
            <span className="dc-eyebrow">Fabric Portfolio</span>
            <h2 className="dc-section-title">Our Fabric Categories &amp; Types</h2>
            <p className="dc-lead mb-0">
              Select any category or click a fabric type chip to enquire directly about current
              qualities, available shades, GSM options, and bulk wholesale pricing.
            </p>
          </RevealBlock>

          {loading ? (
            <div className="text-center py-5 text-muted">Loading fabric categories...</div>
          ) : (
            <div className="row g-4">
              {categories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className={idx < 2 ? 'col-md-6' : 'col-md-6 col-lg-4'}
                >
                  <RevealBlock delay={idx * 0.06} className="h-100">
                    <TiltCard maxTilt={3.2} className="h-100">
                      <article className="dc-collection-card">
                        <div className="dc-card-media" style={{ aspectRatio: idx < 2 ? '16 / 10' : '4 / 3' }}>
                          <img
                            src={cat.image_url}
                            alt={`${cat.name} category`}
                            loading="lazy"
                            width={800}
                            height={600}
                          />
                          <span className="dc-card-badge">
                            {cat.availability_status}
                          </span>
                        </div>
                        <div className="p-4 d-flex flex-column flex-grow-1">
                          <h3 className="h4 dc-heading mb-2" style={{ fontSize: '1.22rem' }}>
                            {cat.name}
                          </h3>
                          <p className="small mb-3" style={{ color: 'var(--dc-muted)' }}>
                            {cat.description}
                          </p>
                          <div className="d-flex flex-wrap gap-1 mb-4">
                            {(cat.subcategories || []).map((sub) => (
                              <button
                                key={sub}
                                type="button"
                                onClick={() => openEnquiry(cat.name, sub)}
                                className="dc-spec-chip dc-type-chip-btn"
                                title={`Enquire about ${sub}`}
                              >
                                {sub}
                              </button>
                            ))}
                          </div>
                          <div className="mt-auto dc-card-actions pt-3 border-top" style={{ borderColor: 'var(--dc-border)' }}>
                            <button
                              type="button"
                              className="dc-btn dc-btn-primary dc-card-action-btn"
                              onClick={() => openEnquiry(cat.name, cat.name)}
                            >
                              Enquire Now
                            </button>
                            <Link
                              to={`/collections?category=${encodeURIComponent(cat.slug)}`}
                              className="dc-btn dc-btn-outline dc-card-action-btn"
                            >
                              View Types
                              <ArrowRight size={13} />
                            </Link>
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </RevealBlock>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE ENQUIRE-BY-TYPE SELECTOR */}
      {activeCategory && (
        <section className="dc-section dc-surface-ivory">
          <div className="container-xl">
            <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
              <RevealBlock>
                <span className="dc-eyebrow">Direct Sourcing Directory</span>
                <h2 className="dc-section-title mb-2">Choose a Fabric Type &amp; Enquire</h2>
                <p className="dc-lead mb-0" style={{ maxWidth: '60ch' }}>
                  No need to browse rigid SKU lists — pick the category and specific fabric type
                  you need, then share your target GSM, width, and volume directly with our Surat desk.
                </p>
              </RevealBlock>
              <Link to="/collections" className="dc-btn dc-btn-outline align-self-lg-end">
                Open Full Directory
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Select fabric category">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory.slug === cat.slug}
                  onClick={() => setSelectedCatSlug(cat.slug)}
                  className={`dc-btn dc-btn-sm ${
                    activeCategory.slug === cat.slug ? 'dc-btn-primary' : 'dc-btn-outline'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div
              className="p-4 p-md-5 border"
              style={{
                background: 'var(--dc-ivory-soft)',
                borderColor: 'var(--dc-border-gold)',
              }}
            >
              <div className="row g-4 align-items-center">
                <div className="col-lg-4">
                  <div className="border p-2" style={{ borderColor: 'var(--dc-border-gold)', background: 'var(--dc-ivory)' }}>
                    <img
                      src={activeCategory.image_url}
                      alt={activeCategory.name}
                      loading="lazy"
                      className="w-100"
                      style={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
                    />
                  </div>
                </div>
                <div className="col-lg-8">
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                    <span className="dc-spec-chip">{activeCategory.availability_status}</span>
                    <span className="small text-uppercase" style={{ letterSpacing: '0.14em', color: 'var(--dc-gold-dark)' }}>
                      {(activeCategory.subcategories || []).length} Fabric Types Available to Enquire
                    </span>
                  </div>
                  <h3 className="h3 dc-heading mb-2">{activeCategory.name}</h3>
                  <p className="mb-4" style={{ color: 'var(--dc-muted)' }}>
                    {activeCategory.description}
                  </p>

                  <div className="dc-type-grid mb-4">
                    {(activeCategory.subcategories || []).map((typeName) => (
                      <button
                        key={typeName}
                        type="button"
                        onClick={() => openEnquiry(activeCategory.name, typeName)}
                        className="dc-type-tile"
                      >
                        <span className="small fw-medium">{typeName}</span>
                        <ArrowRight size={14} className="flex-shrink-0" style={{ color: 'var(--dc-burgundy)' }} />
                      </button>
                    ))}
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="dc-btn dc-btn-primary dc-btn-sm"
                      onClick={() => openEnquiry(activeCategory.name, activeCategory.name)}
                    >
                      Request Wholesale Quote
                    </button>
                    <button
                      type="button"
                      className="dc-btn dc-btn-outline dc-btn-sm"
                      onClick={() => openEnquiry(activeCategory.name, activeCategory.name, 'Sample Request')}
                    >
                      Request Samples
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6: WHY CHOOSE DIVINE CREATION */}
      <section className="dc-section dc-surface-beige">
        <div className="container-xl">
          <RevealBlock className="text-center mx-auto mb-5" style={{ maxWidth: '720px' }}>
            <span className="dc-eyebrow">The Factory-Direct Advantage</span>
            <h2 className="dc-section-title">Why Global Buyers Choose Divine Creation</h2>
            <p className="dc-lead mb-0">
              Positioned as a reliable Indian manufacturing and wholesale partner — focused on
              product integrity, fair pricing, and responsive export communication.
            </p>
          </RevealBlock>

          <div className="row g-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Award;
              return (
                <div className="col-md-6 col-lg-4" key={item.id}>
                  <RevealBlock delay={idx * 0.05} className="h-100">
                    <div className="dc-feature-card">
                      <div className="dc-feature-icon" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.6} />
                      </div>
                      <h3 className="h6 dc-heading mb-2" style={{ fontSize: '0.98rem', letterSpacing: '0.07em' }}>
                        {item.title}
                      </h3>
                      <p className="small mb-0" style={{ color: 'var(--dc-muted)' }}>
                        {item.description}
                      </p>
                    </div>
                  </RevealBlock>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: MANUFACTURING EXCELLENCE */}
      <section className="dc-section dc-surface-ivory dc-jali-pattern">
        <div className="container-xl">
          <div className="row g-4 align-items-end mb-5">
            <div className="col-lg-7">
              <RevealBlock>
                <span className="dc-eyebrow">Manufacturing Ecosystem</span>
                <h2 className="dc-section-title mb-2">From Surat to the World.</h2>
                <p className="dc-lead mb-0">
                  Rooted in Surat&apos;s textile manufacturing ecosystem, Divine Creation brings
                  together textile production, product knowledge and wholesale supply to serve
                  businesses across international markets.
                </p>
              </RevealBlock>
            </div>
            <div className="col-lg-5 text-lg-end">
              <Link to="/manufacturing" className="dc-btn dc-btn-primary">
                Explore Our Manufacturing
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="row g-4">
            {MANUFACTURING_STAGES.map((stage, idx) => (
              <div className="col-md-6 col-lg-3" key={stage.step}>
                <RevealBlock delay={idx * 0.06} className="h-100">
                  <div
                    className="h-100 border d-flex flex-column"
                    style={{
                      background: 'var(--dc-ivory-soft)',
                      borderColor: 'var(--dc-border)',
                    }}
                  >
                    <div className="dc-card-media" style={{ aspectRatio: '4 / 3' }}>
                      <img
                        src={stage.image}
                        alt={stage.title}
                        loading="lazy"
                        width={600}
                        height={450}
                      />
                      <span className="dc-card-badge">Stage {stage.step}</span>
                    </div>
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h3 className="h6 dc-heading mb-2" style={{ fontSize: '0.92rem' }}>
                        {stage.title}
                      </h3>
                      <p className="small mb-2" style={{ color: 'var(--dc-muted)', fontSize: '0.84rem' }}>
                        {stage.description}
                      </p>
                      <span className="mt-auto" style={{ fontSize: '0.68rem', color: 'var(--dc-gold-dark)' }}>
                        {stage.caption}
                      </span>
                    </div>
                  </div>
                </RevealBlock>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: GLOBAL WHOLESALE & EXPORT */}
      <section className="dc-section dc-surface-charcoal">
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <RevealBlock>
                <span className="dc-eyebrow dc-eyebrow-light">Global B2B Reach</span>
                <h2 className="dc-section-title" style={{ color: 'var(--dc-ivory)' }}>
                  Your Global Textile Sourcing Partner.
                </h2>
                <p className="mb-4" style={{ color: 'rgba(247,244,237,0.78)' }}>
                  Whether you are an importer, wholesaler, garment manufacturer or fashion business,
                  Divine Creation aims to make international fabric sourcing more accessible through
                  competitive pricing and wholesale-focused supply.
                </p>

                <div className="row g-2 mb-4">
                  {[
                    'Middle East',
                    'Africa',
                    'Europe',
                    'North America',
                    'South Asia',
                    'Southeast Asia',
                    'Worldwide',
                  ].map((region) => (
                    <div className="col-6 col-sm-4" key={region}>
                      <div
                        className="px-2 py-2 text-center small border"
                        style={{
                          borderColor: 'rgba(184,155,98,0.34)',
                          color: 'var(--dc-gold-light)',
                          fontSize: '0.76rem',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {region}
                      </div>
                    </div>
                  ))}
                </div>

                <Link to="/wholesale-export" className="dc-btn dc-btn-gold">
                  Discuss Your Wholesale Requirements
                  <ArrowRight size={15} />
                </Link>
              </RevealBlock>
            </div>

            <div className="col-lg-7">
              <RevealBlock delay={0.1}>
                <WorldExportMap />
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: TRUST & CREDIBILITY + SAMPLE REQUEST */}
      <section className="dc-section dc-surface-beige">
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <RevealBlock>
                <span className="dc-eyebrow">Trust &amp; Transparency</span>
                <h2 className="dc-section-title">
                  Built on Quality. Connected to Global Markets.
                </h2>
                <p className="dc-lead mb-4">
                  International B2B buyers deserve clarity before placing a bulk order. We prioritise
                  transparent enquiry handling, sample verification, and direct Surat-based communication.
                </p>
                <div className="row g-3">
                  {TRUST_PILLARS.map((tp) => (
                    <div className="col-sm-6" key={tp.title}>
                      <div
                        className="p-3 h-100 border"
                        style={{
                          background: 'var(--dc-ivory-soft)',
                          borderColor: 'var(--dc-border)',
                        }}
                      >
                        <h3 className="h6 dc-heading mb-1" style={{ fontSize: '0.88rem' }}>
                          {tp.title}
                        </h3>
                        <p className="small mb-0" style={{ color: 'var(--dc-muted)', fontSize: '0.82rem' }}>
                          {tp.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            </div>

            <div className="col-lg-6">
              <RevealBlock delay={0.1}>
                <div
                  className="p-4 p-md-5 border text-center"
                  style={{
                    background: 'linear-gradient(155deg, var(--dc-burgundy) 0%, var(--dc-burgundy-dark) 100%)',
                    color: 'var(--dc-ivory)',
                    borderColor: 'var(--dc-gold)',
                  }}
                >
                  <span className="dc-eyebrow dc-eyebrow-light justify-content-center">
                    Sample Swatch Program
                  </span>
                  <h2
                    className="dc-display mb-3"
                    style={{
                      fontSize: 'clamp(1.6rem, 1.2rem + 1.4vw, 2.3rem)',
                      color: 'var(--dc-ivory)',
                    }}
                  >
                    Feel the Quality Before You Order.
                  </h2>
                  <p className="mb-4 mx-auto" style={{ color: 'rgba(247,244,237,0.86)', maxWidth: '46ch' }}>
                    Explore our fabric categories through sample enquiries. Contact our team to
                    discuss available samples and international delivery arrangements.
                  </p>
                  <Link
                    to="/contact?type=Sample%20Request&qty=Sample%20Requirement#enquiry-form"
                    className="dc-btn dc-btn-gold"
                  >
                    Request Fabric Samples
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: INTERNATIONAL B2B ENQUIRY FORM */}
      <section className="dc-section dc-surface-ivory dc-jali-pattern" id="enquiry-form">
        <div className="container-xl">
          <div className="row g-5">
            <div className="col-lg-4">
              <RevealBlock>
                <span className="dc-eyebrow">Direct Export Desk</span>
                <h2 id="home-enquiry-heading" className="dc-section-title">
                  Let&apos;s Discuss Your Next Fabric Order.
                </h2>
                <p className="dc-lead mb-4">
                  Share your basic contact details below. Our Surat export team will reach out
                  directly to discuss your fabric requirements, specifications, samples, and
                  factory-direct wholesale pricing.
                </p>
                <div className="p-4 border" style={{ background: 'var(--dc-beige)', borderColor: 'var(--dc-border-gold)' }}>
                  <p className="small text-uppercase mb-1" style={{ letterSpacing: '0.16em', color: 'var(--dc-gold-dark)' }}>
                    What Happens Next
                  </p>
                  <ol className="small ps-3 mb-0 d-flex flex-column gap-2" style={{ color: 'var(--dc-charcoal-soft)' }}>
                    <li>Your enquiry is logged securely in our B2B desk.</li>
                    <li>Our team contacts you on WhatsApp or email.</li>
                    <li>We align on GSM, width, colours, samples &amp; pricing together.</li>
                  </ol>
                </div>
              </RevealBlock>
            </div>
            <div className="col-lg-8">
              <RevealBlock delay={0.08}>
                <EnquiryForm headingId="home-enquiry-heading" />
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section
        className="py-5 text-center"
        style={{
          background: 'var(--dc-beige)',
          borderTop: '1px solid var(--dc-border-gold)',
        }}
      >
        <div className="container-xl py-4">
          <span className="dc-eyebrow justify-content-center">Divine Creation · Surat, India</span>
          <h2 className="dc-section-title mx-auto mb-3" style={{ maxWidth: '22ch' }}>
            Ready to Source Premium Fabrics Directly from India?
          </h2>
          <p className="dc-lead mx-auto mb-4" style={{ maxWidth: '58ch' }}>
            Connect with Divine Creation for wholesale fabric requirements, product samples and
            international sourcing enquiries.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <a href="#enquiry-form" className="dc-btn dc-btn-primary">
              Request a Quote
            </a>
            <Link to="/contact" className="dc-btn dc-btn-outline">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      <CategoryEnquiryDialog
        ref={enquiryDialogRef}
        target={enquiryTarget}
        onClose={closeEnquiry}
      />
    </>
  );
}
