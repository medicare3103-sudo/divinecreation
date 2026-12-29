import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import CategoryEnquiryDialog from '../components/CategoryEnquiryDialog';
import { RevealBlock } from '../components/MotionPrimitives';
import { getCategories } from '../lib/api';
import { usePageSeo } from '../lib/seo';

export default function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enquiryTarget, setEnquiryTarget] = useState(null);
  const enquiryDialogRef = useRef(null);

  const selectedSlug = searchParams.get('category') || '';
  const searchQuery = searchParams.get('q') || '';

  usePageSeo({
    title: 'Fabric Categories & Types | Divine Creation Surat, India',
    description:
      'Browse fabric categories and types from Divine Creation — shirting, abaya & burqa, Nida, crepe, polyester, blended and custom fabrics. Enquire directly for wholesale pricing and samples.',
    canonicalPath: '/collections',
  });

  useEffect(() => {
    getCategories()
      .then((cats) => setCategories(cats))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const setParam = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (val) next.set(key, val);
    else next.delete(key);
    setSearchParams(next);
  };

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories.filter((cat) => {
      if (selectedSlug && cat.slug !== selectedSlug) return false;
      if (!q) return true;
      const inName = cat.name.toLowerCase().includes(q);
      const inDesc = (cat.description || '').toLowerCase().includes(q);
      const inTypes = (cat.subcategories || []).some((s) => s.toLowerCase().includes(q));
      return inName || inDesc || inTypes;
    });
  }, [categories, selectedSlug, searchQuery]);

  const openEnquiry = (categoryName, requirement = '', enquiryType = 'Wholesale Quote') => {
    setEnquiryTarget({ categoryName, requirement, enquiryType });
    enquiryDialogRef.current?.showModal();
  };

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">Wholesale Fabric Directory</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.3rem)' }}>
            Fabric Categories &amp; Types
          </h1>
          <p className="mb-0" style={{ color: 'rgba(247,244,237,0.82)', maxWidth: '64ch' }}>
            We keep sourcing simple: browse our fabric categories, choose the exact fabric type
            you require, and send a direct enquiry for samples, custom specifications, and
            factory-direct wholesale pricing.
          </p>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory py-5">
        <div className="container-xl">
          {/* Category Tabs + Search */}
          <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--dc-border-gold)' }}>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className={`dc-btn dc-btn-sm ${!selectedSlug ? 'dc-btn-primary' : 'dc-btn-outline'}`}
                onClick={() => setParam('category', '')}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`dc-btn dc-btn-sm ${
                    selectedSlug === cat.slug ? 'dc-btn-primary' : 'dc-btn-outline'
                  }`}
                  onClick={() => setParam('category', cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="position-relative" style={{ minWidth: 'min(100%, 280px)' }}>
              <label htmlFor="cat-search-input" className="visually-hidden">
                Search fabric types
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
                style={{ paddingLeft: 40, minHeight: 42, fontSize: '0.88rem' }}
                placeholder="Search type (Nida, Poplin, Twill...)"
                value={searchQuery}
                onChange={(e) => setParam('q', e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="py-5 text-center text-muted">Loading fabric categories...</div>
          ) : filteredCategories.length === 0 ? (
            <div className="p-5 text-center border" style={{ background: 'var(--dc-ivory-soft)', borderColor: 'var(--dc-border)' }}>
              <p className="mb-3">No fabric categories or types match &ldquo;{searchQuery}&rdquo;.</p>
              <button type="button" className="dc-btn dc-btn-outline dc-btn-sm" onClick={() => setSearchParams({})}>
                Show All Categories
              </button>
            </div>
          ) : (
            <div className="d-flex flex-column gap-5">
              {filteredCategories.map((cat, idx) => (
                <RevealBlock key={cat.id}>
                  <article
                    className="p-4 p-lg-5 border"
                    style={{
                      background: idx % 2 === 0 ? 'var(--dc-ivory-soft)' : 'var(--dc-beige)',
                      borderColor: 'var(--dc-border-gold)',
                    }}
                  >
                    <div className="row g-4 g-lg-5 align-items-center">
                      <div className={`col-lg-5 ${idx % 2 === 1 ? 'order-lg-2' : ''}`}>
                        <div className="position-relative border p-2" style={{ borderColor: 'var(--dc-border-gold)', background: 'var(--dc-ivory)' }}>
                          <img
                            src={cat.image_url}
                            alt={cat.name}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            className="w-100"
                            style={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
                          />
                          <span
                            className="dc-card-badge"
                            style={{ position: 'absolute', top: 18, right: 18 }}
                          >
                            {cat.availability_status}
                          </span>
                        </div>
                      </div>

                      <div className={`col-lg-7 ${idx % 2 === 1 ? 'order-lg-1' : ''}`}>
                        <span className="dc-eyebrow">Category 0{idx + 1}</span>
                        <h2 className="dc-section-title mb-2">{cat.name}</h2>
                        {cat.tagline && (
                          <p className="dc-editorial mb-3" style={{ color: 'var(--dc-burgundy)', fontSize: '1.08rem' }}>
                            {cat.tagline}
                          </p>
                        )}
                        <p className="mb-4" style={{ color: 'var(--dc-muted)' }}>
                          {cat.description}
                        </p>

                        <div className="dc-form-label mb-2" style={{ fontSize: '0.7rem' }}>
                          Available Fabric Types — Click Any Type to Enquire
                        </div>
                        <div className="dc-type-grid mb-4">
                          {(cat.subcategories || []).map((typeName) => (
                            <button
                              key={typeName}
                              type="button"
                              onClick={() => openEnquiry(cat.name, typeName)}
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
                            className="dc-btn dc-btn-primary"
                            onClick={() => openEnquiry(cat.name, cat.name)}
                          >
                            Request Wholesale Quote
                          </button>
                          <button
                            type="button"
                            className="dc-btn dc-btn-outline"
                            onClick={() => openEnquiry(cat.name, cat.name, 'Sample Request')}
                          >
                            Request Samples
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          )}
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
