import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import CategoryEnquiryDialog from '../components/CategoryEnquiryDialog';
import { RevealBlock } from '../components/MotionPrimitives';
import { getCategories, getProducts } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { SITE_CONFIG } from '../config/siteConfig';

const CATEGORY_SEO = {
  'shirting-fabrics': {
    title: 'Shirting Fabrics Wholesale — Shirt, Shirting & Linen Shirting | Divine Creation',
    description:
      'Wholesale Shirt Fabric, Shirting Fabric and Linen Shirting supplied directly from Divine Creation in Surat, Gujarat, India. Request quotes and samples.',
  },
  'suiting-fabrics': {
    title: 'Suiting Fabrics Wholesale Supplier | Divine Creation Surat, India',
    description:
      'Wholesale Suiting Fabric supplied from Surat, Gujarat, India for tailoring houses, uniform makers, apparel brands, and global distributors.',
  },
  'velvet-fabrics': {
    title: 'Velvet Fabrics Wholesale — Plain Velvet & Sparkling Velvet | Divine Creation',
    description:
      'Source Plain Velvet and Sparkling Velvet fabrics wholesale from Divine Creation in Surat, Gujarat, India. Enquire for shades, swatches and bulk pricing.',
  },
  'jacquard-fabrics': {
    title: 'Jacquard & Velvet Brasso Fabrics Wholesale | Divine Creation Surat',
    description:
      'Wholesale Jacquard and Velvet Brasso fabrics listed under Divine Creation’s Jacquard Fabrics division in Surat, Gujarat, India.',
  },
  'digital-printed-fabrics': {
    title: 'Digital Printed Fabrics Wholesale Supplier | Divine Creation Surat',
    description:
      'Wholesale Digital Print fabrics supplied from Surat, Gujarat, India for fashion labels, garment exporters, and international buyers.',
  },
  'bsy-x-bsy-fabrics': {
    title: 'BSY × BSY Fabrics Wholesale Supplier | Divine Creation Surat, India',
    description:
      'Wholesale BSY × BSY fabrics supplied directly from Divine Creation in Surat, Gujarat, India. Request specifications, samples and quotations.',
  },
  'cotton-fabrics': {
    title: 'Cotton Fabrics Wholesale Manufacturer | Divine Creation Surat, India',
    description:
      'Wholesale Cotton fabric supplied directly from Surat, Gujarat, India for apparel manufacturers, fashion brands, and textile importers.',
  },
  'silk-fabrics': {
    title: 'Silk Fabrics Wholesale Supplier | Divine Creation Surat, India',
    description:
      'Wholesale Silk fabrics supplied from Surat, Gujarat, India for luxury apparel, occasion wear makers, and international wholesalers.',
  },
  'embellished-fabrics': {
    title: 'Embellished Fabrics — Embroidered & Beaded Wholesale | Divine Creation',
    description:
      'Wholesale Embroidered Fabric and Beaded Fabric supplied from Divine Creation in Surat, Gujarat, India for festive, bridal and occasion fashion.',
  },
};

export default function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enquiryTarget, setEnquiryTarget] = useState(null);
  const enquiryDialogRef = useRef(null);

  const selectedSlug = searchParams.get('category') || '';
  const searchQuery = searchParams.get('q') || '';

  const activeCategoryObj = categories.find((c) => c.slug === selectedSlug) || null;
  const catSeo = selectedSlug ? CATEGORY_SEO[selectedSlug] : null;

  usePageSeo({
    title:
      catSeo?.title ||
      'Product Catalogue — 9 Fabric Categories | Divine Creation Surat',
    description:
      catSeo?.description ||
      'Browse Divine Creation’s 9 main fabric categories: Shirting, Suiting, Velvet, Jacquard (including Velvet Brasso), Digital Printed, BSY × BSY, Cotton, Silk and Embellished fabrics.',
    canonicalPath: selectedSlug
      ? `/collections?category=${encodeURIComponent(selectedSlug)}`
      : '/collections',
    ogImage: activeCategoryObj?.image_url || '/images/col-shirting.jpg',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Collections', item: `${SITE_CONFIG.siteUrl}/collections` },
        ...(activeCategoryObj
          ? [
              {
                '@type': 'ListItem',
                position: 3,
                name: activeCategoryObj.name,
                item: `${SITE_CONFIG.siteUrl}/collections?category=${activeCategoryObj.slug}`,
              },
            ]
          : []),
      ],
    },
  });

  useEffect(() => {
    let alive = true;
    Promise.all([getCategories(), getProducts()])
      .then(([cats, prods]) => {
        if (!alive) return;
        setCategories(cats);
        setProducts(prods);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const setParam = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (val) next.set(key, val);
    else next.delete(key);
    setSearchParams(next);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedSlug && p.category_slug !== selectedSlug) return false;
      if (!q) return true;
      return [p.name, p.category_name, p.description, ...(p.applications || [])]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [products, selectedSlug, searchQuery]);

  const openEnquiry = (categoryName, requirement = '', enquiryType = 'Wholesale Quote') => {
    setEnquiryTarget({ categoryName, requirement, enquiryType });
    enquiryDialogRef.current?.showModal();
  };

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">Wholesale Product Catalogue</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.3rem)' }}>
            {activeCategoryObj ? activeCategoryObj.name : 'Nine Core Fabric Categories'}
          </h1>
          <p className="mb-0" style={{ color: 'rgba(247,244,237,0.82)', maxWidth: '66ch' }}>
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Explore our final product catalogue across Shirting, Suiting, Velvet, Jacquard (including Velvet Brasso), Digital Printed, BSY × BSY, Cotton, Silk, and Embellished fabrics.'}
          </p>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory py-5">
        <div className="container-xl">
          {/* Category Filters + Search */}
          <div
            className="d-flex flex-column gap-3 mb-5 pb-4 border-bottom"
            style={{ borderColor: 'var(--dc-border-gold)' }}
          >
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
              <div className="position-relative flex-grow-1" style={{ maxWidth: '420px' }}>
                <label htmlFor="cat-search-input" className="visually-hidden">
                  Search categories and products
                </label>
                <Search
                  size={16}
                  className="position-absolute"
                  style={{ left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--dc-muted)' }}
                  aria-hidden="true"
                />
                <input
                  id="cat-search-input"
                  type="search"
                  className="dc-form-control"
                  style={{ paddingLeft: 40, minHeight: 44, fontSize: '0.9rem' }}
                  placeholder="Search (e.g. Velvet Brasso, Jacquard, Silk, Linen...)"
                  value={searchQuery}
                  onChange={(e) => setParam('q', e.target.value)}
                />
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="small" style={{ color: 'var(--dc-muted)' }} aria-live="polite">
                  {loading
                    ? 'Loading catalogue...'
                    : `${filteredProducts.length} product${filteredProducts.length === 1 ? '' : 's'} shown`}
                </span>
                {(selectedSlug || searchQuery) && (
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-decoration-none d-inline-flex align-items-center gap-1"
                    style={{ color: 'var(--dc-burgundy)' }}
                    onClick={() => setSearchParams({})}
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                )}
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`dc-btn dc-btn-sm ${!selectedSlug ? 'dc-btn-primary' : 'dc-btn-outline'}`}
                onClick={() => setParam('category', '')}
              >
                All ({products.length})
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.category_slug === cat.slug).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`dc-btn dc-btn-sm ${
                      selectedSlug === cat.slug ? 'dc-btn-primary' : 'dc-btn-outline'
                    }`}
                    onClick={() => setParam('category', cat.slug)}
                  >
                    {cat.name}
                    <span className="opacity-75 ms-1">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="py-5 text-center text-muted">Loading fabric catalogue...</div>
          ) : filteredProducts.length === 0 ? (
            <div
              className="p-5 text-center border"
              style={{ background: 'var(--dc-ivory-soft)', borderColor: 'var(--dc-border)' }}
            >
              <p className="mb-3">No products match your search or selected category.</p>
              <button
                type="button"
                className="dc-btn dc-btn-outline dc-btn-sm"
                onClick={() => setSearchParams({})}
              >
                Show All Categories
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map((product, idx) => (
                <div className="col-md-6 col-lg-4" key={product.id}>
                  <RevealBlock delay={Math.min(idx * 0.03, 0.2)} className="h-100">
                    <ProductCard
                      product={product}
                      onRequestPrice={(p) => openEnquiry(p.category_name, p.name)}
                    />
                  </RevealBlock>
                </div>
              ))}
            </div>
          )}

          {/* Request Sample Callout */}
          <div
            className="mt-5 p-4 p-md-5 border d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3"
            style={{
              background: 'var(--dc-beige)',
              borderColor: 'var(--dc-border-gold)',
            }}
          >
            <div>
              <h2 className="h4 dc-display mb-1">Need Fabric Swatches or Bulk Pricing?</h2>
              <p className="small mb-0" style={{ color: 'var(--dc-muted)' }}>
                Request wholesale quotations or fabric samples directly from our Surat team.
                Verified specifications, MOQ, and pricing are confirmed on enquiry.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-2 flex-shrink-0">
              <button
                type="button"
                className="dc-btn dc-btn-primary"
                onClick={() =>
                  openEnquiry(
                    activeCategoryObj?.name || 'General Enquiry',
                    activeCategoryObj?.name || 'Wholesale Quote'
                  )
                }
              >
                Request Wholesale Quote
              </button>
              <button
                type="button"
                className="dc-btn dc-btn-outline"
                onClick={() =>
                  openEnquiry(
                    activeCategoryObj?.name || 'General Enquiry',
                    activeCategoryObj?.name || 'Fabric Samples',
                    'Sample Request'
                  )
                }
              >
                Request Fabric Samples
              </button>
            </div>
          </div>
        </div>
      </section>

      <CategoryEnquiryDialog
        ref={enquiryDialogRef}
        target={enquiryTarget}
        onClose={() => enquiryDialogRef.current?.close()}
      />
    </>
  );
}
