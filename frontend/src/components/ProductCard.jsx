import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TiltCard } from './MotionPrimitives';

export default function ProductCard({ product, onRequestPrice }) {
  return (
    <TiltCard maxTilt={3.5} className="h-100">
      <article className="dc-product-card">
        <Link to={`/products/${product.slug}`} className="dc-card-media d-block">
          <img
            src={product.image_url}
            alt={`${product.name} — ${product.category_name}`}
            loading="lazy"
            width={640}
            height={480}
          />
          <div className="dc-card-badges">
            {product.is_sample_data ? (
              <span className="dc-card-badge dc-card-badge--sample">Sample Spec</span>
            ) : (
              <span />
            )}
            <span className="dc-card-badge">
              {product.is_live ? (product.sample_available ? 'Sample Ready' : 'Bulk Supply') : 'Configurable'}
            </span>
          </div>
        </Link>

        <div className="p-3 p-xxl-4 d-flex flex-column flex-grow-1" style={{ minWidth: 0 }}>
          <div
            className="text-uppercase mb-1"
            style={{ fontSize: '0.68rem', letterSpacing: '0.16em', color: 'var(--dc-gold-dark)' }}
          >
            {product.category_name}
          </div>
          <h3 className="h5 mb-2 dc-heading" style={{ fontSize: '1.02rem', lineHeight: 1.35 }}>
            <Link to={`/products/${product.slug}`} className="text-decoration-none">
              {product.name}
            </Link>
          </h3>
          <p className="small mb-3" style={{ color: 'var(--dc-muted)' }}>
            {product.composition}
          </p>

          <div className="d-flex flex-wrap gap-1 mb-3">
            <span className="dc-spec-chip">{product.gsm_label || `${product.gsm} GSM`}</span>
            <span className="dc-spec-chip">{product.width}</span>
            {product.fabric_type && <span className="dc-spec-chip">{product.fabric_type}</span>}
          </div>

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
                Request Price
              </button>
            ) : (
              <Link
                to={`/contact?category=${encodeURIComponent(product.category_name)}&product=${encodeURIComponent(product.name)}&slug=${encodeURIComponent(product.slug)}#enquiry-form`}
                className="dc-btn dc-btn-primary dc-card-action-btn"
              >
                Request Price
              </Link>
            )}
            <Link
              to={`/products/${product.slug}`}
              className="dc-btn dc-btn-outline dc-card-action-btn"
              aria-label={`View specifications for ${product.name}`}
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
