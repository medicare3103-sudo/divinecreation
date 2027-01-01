import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import CategoryEnquiryDialog from '../components/CategoryEnquiryDialog';
import ProductCard from '../components/ProductCard';
import { getProductBySlug } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [enquiryTarget, setEnquiryTarget] = useState(null);
  const enquiryDialogRef = useRef(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    setError('');
    getProductBySlug(slug)
      .then((res) => {
        if (!alive) return;
        setData(res);
        setActiveImage(res.product.image_url);
      })
      .catch(() => {
        if (alive) setError('Fabric product not found.');
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  const product = data?.product;

  usePageSeo({
    title: product
      ? product.seo_title || `${product.name} | ${product.category_name} — Divine Creation`
      : 'Fabric Product | Divine Creation',
    description: product?.seo_description || product?.description,
    canonicalPath: `/products/${slug}`,
    ogImage: product?.image_url || '',
    structuredData: product
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Product',
              name: product.name,
              category: product.category_name,
              description: product.description,
              image: `${SITE_CONFIG.siteUrl}${product.image_url}`,
              brand: { '@type': 'Brand', name: SITE_CONFIG.brandName },
              manufacturer: {
                '@type': 'Organization',
                name: SITE_CONFIG.brandName,
                address: SITE_CONFIG.address.full,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.siteUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Collections', item: `${SITE_CONFIG.siteUrl}/collections` },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: product.category_name,
                  item: `${SITE_CONFIG.siteUrl}/collections?category=${product.category_slug}`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: product.name,
                  item: `${SITE_CONFIG.siteUrl}/products/${product.slug}`,
                },
              ],
            },
          ],
        }
      : null,
  });

  const openEnquiry = (enquiryType = 'Wholesale Quote') => {
    if (!product) return;
    setEnquiryTarget({
      categoryName: product.category_name,
      requirement: product.name,
      enquiryType,
    });
    enquiryDialogRef.current?.showModal();
  };

  if (error) {
    return (
      <section className="dc-page-banner text-center">
        <div className="container-xl py-5">
          <h1 className="dc-hero-title h2 mb-3">{error}</h1>
          <Link to="/collections" className="dc-btn dc-btn-primary">
            Back to Catalogue
          </Link>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="dc-page-banner">
        <div className="container-xl py-5 text-center" style={{ color: 'rgba(247,244,237,0.75)' }}>
          Loading fabric details...
        </div>
      </section>
    );
  }

  const gallery = [...new Set([product.image_url, ...(product.gallery_urls || [])])];

  // Show ONLY verified / admin-populated technical specifications
  const verifiedSpecs = [
    { label: 'Main Category', value: product.category_name },
    { label: 'Fibre Composition', value: product.composition },
    { label: 'GSM', value: product.gsm_label || (product.gsm ? `${product.gsm} GSM` : '') },
    { label: 'Width', value: product.width },
    { label: 'Weave / Construction', value: product.weave },
    { label: 'Finish', value: product.finish },
    { label: 'MOQ', value: product.moq },
  ].filter((row) => Boolean(row.value));

  return (
    <>
      <section className="dc-page-banner pb-4">
        <div className="container-xl">
          <nav aria-label="Breadcrumb" className="small mb-3" style={{ color: 'rgba(247,244,237,0.72)' }}>
            <Link to="/" className="text-decoration-none">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/collections" className="text-decoration-none">Collections</Link>
            <span className="mx-2">/</span>
            <Link
              to={`/collections?category=${encodeURIComponent(product.category_slug)}`}
              className="text-decoration-none"
            >
              {product.category_name}
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: 'var(--dc-gold-light)' }}>{product.name}</span>
          </nav>
          <Link
            to={`/collections?category=${encodeURIComponent(product.category_slug)}`}
            className="small d-inline-flex align-items-center gap-1"
            style={{ color: 'var(--dc-gold-light)' }}
          >
            <ArrowLeft size={14} /> Back to {product.category_name}
          </Link>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory py-5">
        <div className="container-xl">
          <div className="row g-5 align-items-start">
            {/* Image Gallery */}
            <div className="col-lg-6">
              <div
                className="border p-2 mb-3"
                style={{ borderColor: 'var(--dc-border-gold)', background: 'var(--dc-ivory-soft)' }}
              >
                <img
                  src={activeImage || product.image_url}
                  alt={`${product.name} — ${product.category_name}`}
                  className="w-100"
                  style={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
                />
              </div>
              {gallery.length > 1 && (
                <div className="d-flex gap-2">
                  {gallery.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setActiveImage(url)}
                      className="p-0 border"
                      style={{
                        borderColor: activeImage === url ? 'var(--dc-burgundy)' : 'var(--dc-border)',
                        width: 88,
                        height: 66,
                        overflow: 'hidden',
                        cursor: 'pointer',
                      }}
                      aria-label="Switch product image"
                    >
                      <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
              <p className="small mt-2 mb-0" style={{ fontSize: '0.72rem', color: 'var(--dc-gold-dark)' }}>
                Representative fabric image — contact our team for current lot swatches.
              </p>
            </div>

            {/* Product Info */}
            <div className="col-lg-6">
              <span className="dc-eyebrow">{product.category_name}</span>
              <h1 className="dc-section-title mb-3">{product.name}</h1>
              <p className="dc-lead mb-4">{product.description}</p>

              <table className="table table-bordered mb-3 small" style={{ borderColor: 'var(--dc-border)' }}>
                <caption className="visually-hidden">Verified specifications for {product.name}</caption>
                <tbody>
                  {verifiedSpecs.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" style={{ width: '40%', background: 'var(--dc-beige)' }}>
                        {row.label}
                      </th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" style={{ background: 'var(--dc-beige)' }}>
                      Sample Availability
                    </th>
                    <td>
                      {product.sample_available ? (
                        <span className="d-inline-flex align-items-center gap-1 text-success">
                          <CheckCircle2 size={14} /> Sample enquiries welcomed
                        </span>
                      ) : (
                        'Confirm on enquiry'
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>

              <p className="small mb-4" style={{ color: 'var(--dc-muted)' }}>
                Only verified specifications are listed above. Exact GSM, width, shades, MOQ, and
                factory-direct pricing are confirmed directly with our Surat desk after you enquire.
              </p>

              {product.colors?.length > 0 && (
                <div className="mb-3">
                  <div className="dc-form-label" style={{ fontSize: '0.72rem' }}>Available Colours</div>
                  <div className="d-flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <span key={c} className="dc-spec-chip">{c}</span>
                    ))}
                  </div>
                </div>
              )}

              {product.applications?.length > 0 && (
                <div className="mb-4">
                  <div className="dc-form-label" style={{ fontSize: '0.72rem' }}>Typical Applications</div>
                  <div className="d-flex flex-wrap gap-2">
                    {product.applications.map((a) => (
                      <span key={a} className="dc-spec-chip">{a}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="dc-btn dc-btn-primary"
                  onClick={() => openEnquiry('Wholesale Quote')}
                >
                  Request Wholesale Quote
                </button>
                <button
                  type="button"
                  className="dc-btn dc-btn-outline"
                  onClick={() => openEnquiry('Sample Request')}
                >
                  Request Fabric Samples
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Divine Creation, I would like to enquire about ${product.name} (${product.category_name}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dc-btn dc-btn-outline"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {data.related?.length > 0 && (
        <section className="dc-section dc-surface-beige">
          <div className="container-xl">
            <span className="dc-eyebrow">Related Fabrics</span>
            <h2 className="dc-section-title mb-4">Explore More from Our Catalogue</h2>
            <div className="row g-4">
              {data.related.map((rp) => (
                <div className="col-md-6 col-lg-4" key={rp.id}>
                  <ProductCard
                    product={rp}
                    onRequestPrice={(p) => {
                      setEnquiryTarget({
                        categoryName: p.category_name,
                        requirement: p.name,
                        enquiryType: 'Wholesale Quote',
                      });
                      enquiryDialogRef.current?.showModal();
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CategoryEnquiryDialog
        ref={enquiryDialogRef}
        target={enquiryTarget}
        onClose={() => enquiryDialogRef.current?.close()}
      />
    </>
  );
}
