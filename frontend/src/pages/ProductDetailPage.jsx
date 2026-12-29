import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import ProductCard from '../components/ProductCard';
import { getProductBySlug } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [activeImage, setActiveImage] = useState('');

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
        if (alive) setError('Fabric specification not found.');
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  const product = data?.product;

  usePageSeo({
    title: product
      ? product.seo_title || `${product.name} | Divine Creation Surat`
      : 'Fabric Specification | Divine Creation',
    description: product?.seo_description || product?.description,
    canonicalPath: `/products/${slug}`,
    structuredData: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          category: product.category_name,
          description: product.description,
          brand: { '@type': 'Brand', name: SITE_CONFIG.brandName },
          manufacturer: {
            '@type': 'Organization',
            name: SITE_CONFIG.brandName,
            address: SITE_CONFIG.address.full,
          },
        }
      : null,
  });

  if (error) {
    return (
      <section className="dc-page-banner text-center">
        <div className="container-xl py-5">
          <h1 className="dc-hero-title h2 mb-3">{error}</h1>
          <Link to="/collections" className="dc-btn dc-btn-gold">
            Back to Collections
          </Link>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="dc-page-banner">
        <div className="container-xl py-5 text-center" style={{ color: 'rgba(247,244,237,0.75)' }}>
          Loading fabric specifications...
        </div>
      </section>
    );
  }

  const gallery = [...new Set([product.image_url, ...(product.gallery_urls || [])])];

  return (
    <>
      <section className="dc-page-banner pb-4">
        <div className="container-xl">
          <nav aria-label="Breadcrumb" className="small mb-3" style={{ color: 'rgba(247,244,237,0.7)' }}>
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
          <Link to="/collections" className="small d-inline-flex align-items-center gap-1" style={{ color: 'var(--dc-gold-light)' }}>
            <ArrowLeft size={14} /> Back to Catalogue
          </Link>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory py-5">
        <div className="container-xl">
          <div className="row g-5">
            {/* Gallery */}
            <div className="col-lg-6">
              <div className="border p-2 mb-3" style={{ borderColor: 'var(--dc-border-gold)', background: 'var(--dc-ivory-soft)' }}>
                <img
                  src={activeImage || product.image_url}
                  alt={product.name}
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
            </div>

            {/* Specs */}
            <div className="col-lg-6">
              <div className="d-flex flex-wrap gap-2 mb-2">
                <span className="dc-spec-chip">{product.category_name}</span>
                {product.is_sample_data && (
                  <span className="dc-spec-chip" style={{ background: '#f5efe0', color: '#7a5f26' }}>
                    Representative Sample Spec
                  </span>
                )}
                <span className="dc-spec-chip">
                  {product.is_live ? 'Available on Enquiry' : 'Configurable Development'}
                </span>
              </div>

              <h1 className="dc-section-title mb-3">{product.name}</h1>
              <p className="dc-lead mb-4">{product.description}</p>

              <table className="table table-bordered mb-4 small" style={{ borderColor: 'var(--dc-border)' }}>
                <caption className="visually-hidden">Technical fabric specifications for {product.name}</caption>
                <tbody>
                  <tr><th scope="row" style={{ width: '38%', background: 'var(--dc-beige)' }}>Fibre Composition</th><td>{product.composition}</td></tr>
                  <tr><th scope="row" style={{ background: 'var(--dc-beige)' }}>GSM</th><td>{product.gsm_label || `${product.gsm} GSM`}</td></tr>
                  <tr><th scope="row" style={{ background: 'var(--dc-beige)' }}>Width</th><td>{product.width}</td></tr>
                  <tr><th scope="row" style={{ background: 'var(--dc-beige)' }}>Weave / Construction</th><td>{product.weave || 'On Enquiry'}</td></tr>
                  <tr><th scope="row" style={{ background: 'var(--dc-beige)' }}>Finish</th><td>{product.finish || 'Configurable'}</td></tr>
                  <tr><th scope="row" style={{ background: 'var(--dc-beige)' }}>MOQ</th><td>{product.moq}</td></tr>
                  <tr>
                    <th scope="row" style={{ background: 'var(--dc-beige)' }}>Sample Availability</th>
                    <td>
                      {product.sample_available ? (
                        <span className="d-inline-flex align-items-center gap-1 text-success">
                          <CheckCircle2 size={14} /> Available on enquiry
                        </span>
                      ) : (
                        'Confirm on enquiry'
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>

              {product.colors?.length > 0 && (
                <div className="mb-3">
                  <div className="dc-form-label" style={{ fontSize: '0.72rem' }}>Indicative Colour Options</div>
                  <div className="d-flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <span key={c} className="dc-spec-chip">{c}</span>
                    ))}
                  </div>
                </div>
              )}

              {product.applications?.length > 0 && (
                <div className="mb-4">
                  <div className="dc-form-label" style={{ fontSize: '0.72rem' }}>Recommended Applications</div>
                  <div className="d-flex flex-wrap gap-2">
                    {product.applications.map((a) => (
                      <span key={a} className="dc-spec-chip" style={{ background: 'var(--dc-ivory-soft)' }}>
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="d-flex flex-wrap gap-3">
                <a href="#product-enquiry" className="dc-btn dc-btn-primary">
                  Request Wholesale Price
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Divine Creation, please share pricing and sample details for ${product.name} (${product.gsm_label || `${product.gsm} GSM`}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dc-btn dc-btn-outline"
                >
                  <MessageCircle size={16} />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Enquiry Form */}
      <section className="dc-section dc-surface-beige" id="product-enquiry">
        <div className="container-xl" style={{ maxWidth: '880px' }}>
          <div className="text-center mb-4">
            <span className="dc-eyebrow justify-content-center">Direct Quotation</span>
            <h2 id="prod-enq-heading" className="dc-section-title">
              Request Price or Samples for {product.name}
            </h2>
          </div>
          <EnquiryForm
            headingId="prod-enq-heading"
            defaultCategory={product.category_name}
            defaultRequirement={product.name}
            defaultProductSlug={product.slug}
          />
        </div>
      </section>

      {/* Related Products */}
      {data.related?.length > 0 && (
        <section className="dc-section dc-surface-ivory">
          <div className="container-xl">
            <span className="dc-eyebrow">Related Fabrics</span>
            <h2 className="dc-section-title mb-4">You May Also Source</h2>
            <div className="row g-4">
              {data.related.map((rp) => (
                <div className="col-md-6 col-lg-4" key={rp.id}>
                  <ProductCard product={rp} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
