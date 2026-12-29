import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import CategoryEnquiryDialog from '../components/CategoryEnquiryDialog';
import { getCategories, getSeoPage } from '../lib/api';
import { usePageSeo } from '../lib/seo';

export default function SeoLandingPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [enquiryTarget, setEnquiryTarget] = useState(null);
  const enquiryDialogRef = useRef(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    setError('');
    Promise.all([getSeoPage(slug), getCategories()])
      .then(([res, cats]) => {
        if (!alive) return;
        setData(res);
        setCategories(cats);
      })
      .catch(() => {
        if (alive) setError('Page not found.');
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  const page = data?.page;
  const matchedCategory = page?.category_slug
    ? categories.find((c) => c.slug === page.category_slug)
    : null;

  usePageSeo({
    title: page?.seo_title || 'Divine Creation Fabric Guide',
    description: page?.seo_description || '',
    canonicalPath: `/fabrics/${slug}`,
    structuredData: page
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
            { '@type': 'ListItem', position: 2, name: 'Collections', item: '/collections' },
            { '@type': 'ListItem', position: 3, name: page.h1 },
          ],
        }
      : null,
  });

  const openEnquiry = (categoryName, requirement) => {
    setEnquiryTarget({ categoryName, requirement, enquiryType: 'Wholesale Quote' });
    enquiryDialogRef.current?.showModal();
  };

  if (error) {
    return (
      <section className="dc-page-banner text-center">
        <div className="container-xl py-5">
          <h1 className="dc-hero-title h2 mb-3">{error}</h1>
          <Link to="/collections" className="dc-btn dc-btn-gold">Explore Categories</Link>
        </div>
      </section>
    );
  }

  if (!page) {
    return (
      <section className="dc-page-banner">
        <div className="container-xl py-5 text-center" style={{ color: 'rgba(247,244,237,0.75)' }}>
          Loading sourcing guide...
        </div>
      </section>
    );
  }

  const displayCategories = matchedCategory ? [matchedCategory] : categories.slice(0, 4);

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">{page.eyebrow}</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(1.9rem, 1.3rem + 2.2vw, 3.2rem)' }}>
            {page.h1}
          </h1>
          <p className="mb-4" style={{ color: 'rgba(247,244,237,0.84)', maxWidth: '66ch' }}>
            {page.intro}
          </p>
          <a href="#guide-enquiry" className="dc-btn dc-btn-gold">
            Request Wholesale Quotation
            <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory py-5">
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="border p-2" style={{ borderColor: 'var(--dc-border-gold)', background: 'var(--dc-ivory-soft)' }}>
                <img
                  src={page.hero_image}
                  alt={page.h1}
                  className="w-100"
                  style={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <span className="dc-eyebrow">Key Wholesale Highlights</span>
              <h2 className="dc-section-title mb-4">Tailored for B2B Apparel Buyers</h2>
              <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
                {page.highlights.map((hl) => (
                  <li key={hl} className="d-flex align-items-start gap-2">
                    <CheckCircle2 size={18} className="mt-1 flex-shrink-0" style={{ color: 'var(--dc-burgundy)' }} />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-2">
                {page.applications.map((app) => (
                  <span key={app} className="dc-spec-chip">{app}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {displayCategories.length > 0 && (
        <section className="dc-section dc-surface-beige">
          <div className="container-xl">
            <span className="dc-eyebrow">Available Types</span>
            <h2 className="dc-section-title mb-4">Select a Fabric Type to Enquire</h2>
            <div className="row g-4">
              {displayCategories.map((cat) => (
                <div className={displayCategories.length === 1 ? 'col-12' : 'col-md-6'} key={cat.id}>
                  <div className="p-4 border h-100" style={{ background: 'var(--dc-ivory-soft)', borderColor: 'var(--dc-border-gold)' }}>
                    <h3 className="h5 dc-heading mb-2">{cat.name}</h3>
                    <p className="small mb-3" style={{ color: 'var(--dc-muted)' }}>{cat.description}</p>
                    <div className="dc-type-grid">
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
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="dc-section dc-surface-ivory" id="guide-enquiry">
        <div className="container-xl" style={{ maxWidth: '880px' }}>
          <div className="text-center mb-4">
            <span className="dc-eyebrow justify-content-center">Direct B2B Desk</span>
            <h2 id="seo-guide-enq-heading" className="dc-section-title">
              Request Pricing &amp; Samples
            </h2>
          </div>
          <EnquiryForm
            headingId="seo-guide-enq-heading"
            defaultCategory={matchedCategory?.name || ''}
            defaultRequirement={page.h1}
          />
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
