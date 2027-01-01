import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TiltCard } from './MotionPrimitives';

export default function ProductCard({ product, onRequestPrice }) {
  const verifiedChips = [
    product.gsm_label || (product.gsm ? `${product.gsm} GSM` : ''),
    product.width || '',
    product.composition || '',
  ].filter(Boolean);

  return (
    <TiltCard maxTilt={3.2} className="h-100">
      <article className="dc-product-card">
        <Link to={`/products/${product.slug}`} className="dc-card-media d-block">
          <img
            src={product.image_url}
            alt={`${product.name} — ${product.category_name}`}
            loading="lazy"
            decoding="async"
            width={640}
            height={480}
          />
          <div className="dc-card-badges">
            <span className="dc-card-badge dc-card-badge--sample">
              {product.category_name}
            </span>
            {product.sample_available && (
              <span className="dc-card-badge">Samples</span>
            )}
          </div>
        </Link>

        <div className="p-3 p-xxl-4 d-flex flex-column flex-grow-1" style={{ minWidth: 0 }}>
          <h3 className="h5 mb-2 dc-heading" style={{ fontSize: '1.05rem', lineHeight: 1.35 }}>
            <Link to={`/products/${product.slug}`} className="text-decoration-none">
              {product.name}
            </Link>
          </h3>
          <p className="small mb-3" style={{ color: 'var(--dc-muted)' }}>
            {product.description}
          </p>

          {verifiedChips.length > 0 ? (
            <div className="d-flex flex-wrap gap-1 mb-3">
              {verifiedChips.map((chip) => (
                <span key={chip} className="dc-spec-chip">
                  {chip}
                </span>
              ))}
            </div>
          ) : (
            <p className="mb-3" style={{ fontSize: '0.72rem', color: 'var(--dc-gold-dark)' }}>
              Specs &amp; pricing confirmed on enquiry
            </p>
          )}

          <div
            className="mt-auto pt-3 border-top dc-card-actions"
            style={{ borderColor: 'var(--dc-border)' }}
          >
            {onRequestPrice ? (
              <button
                type="button"
                className="dc-btn dc-btn-primary dc-card-action-btn"
                onClick={() => onRequestPrice(product)}
              >
                Request Quote
              </button>
            ) : (
              <Link
                to={`/contact?category=${encodeURIComponent(product.category_name)}&product=${encodeURIComponent(product.name)}&slug=${encodeURIComponent(product.slug)}#enquiry-form`}
                className="dc-btn dc-btn-primary dc-card-action-btn"
              >
                Request Quote
              </Link>
            )}
            <Link
              to={`/products/${product.slug}`}
              className="dc-btn dc-btn-outline dc-card-action-btn"
              aria-label={`View details for ${product.name}`}
            >
              Details
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
