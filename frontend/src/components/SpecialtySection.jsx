import { ArrowRight } from 'lucide-react';
import { RevealBlock, TiltCard } from './MotionPrimitives';
import { SPECIALTY_FABRICS } from '../data/specialtyData';

export default function SpecialtySection({ onEnquire }) {
  return (
    <section
      className="dc-section dc-surface-beige dc-jali-pattern"
      id="specialty-fabrics"
      aria-labelledby="specialty-heading"
    >
      <div className="container-xl">
        <RevealBlock className="text-center mx-auto mb-5" style={{ maxWidth: '720px' }}>
          <span className="dc-eyebrow">Curated Shade Cards</span>
          <h2 id="specialty-heading" className="dc-section-title">
            Specialty Fabrics
          </h2>
          <p className="dc-lead mb-0">
            Explore our dedicated specialty fabric shade cards — photographed for reference and
            available for bulk wholesale quotations and sample swatch enquiries directly from Surat.
          </p>
        </RevealBlock>

        <div className="row g-4">
          {SPECIALTY_FABRICS.map((item, idx) => (
            <div
              key={item.id}
              className={idx < 3 ? 'col-md-6 col-lg-4' : 'col-md-6 col-lg-3'}
            >
              <RevealBlock delay={Math.min(idx * 0.04, 0.24)} className="h-100">
                <TiltCard maxTilt={3} className="h-100">
                  <article className="dc-product-card">
                    <div className="dc-card-media" style={{ aspectRatio: '4 / 3' }}>
                      <img
                        src={item.image}
                        alt={`${item.name} specialty fabric`}
                        loading="lazy"
                        decoding="async"
                        width={640}
                        height={480}
                      />
                      <div className="dc-card-badges">
                        <span className="dc-card-badge dc-card-badge--sample">
                          Specialty
                        </span>
                        {item.verifiedSpecs?.gsm && (
                          <span className="dc-card-badge">
                            {item.verifiedSpecs.gsm}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-3 p-xxl-4 d-flex flex-column flex-grow-1" style={{ minWidth: 0 }}>
                      <h3
                        className="h5 dc-heading mb-1"
                        style={{ fontSize: idx < 3 ? '1.08rem' : '0.96rem', lineHeight: 1.3 }}
                      >
                        {item.name}
                      </h3>
                      <p
                        className="mb-2"
                        style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'var(--dc-gold-dark)',
                        }}
                      >
                        {item.shadeNote}
                      </p>

                      {/* Verified Spec Chips (only shown when printed on the shade card) */}
                      {(item.verifiedSpecs?.width || item.verifiedSpecs?.gsm) && (
                        <div className="d-flex flex-wrap gap-1 mb-2">
                          {item.verifiedSpecs.width && (
                            <span className="dc-spec-chip">Width: {item.verifiedSpecs.width}</span>
                          )}
                          {item.verifiedSpecs.gsm && (
                            <span className="dc-spec-chip">{item.verifiedSpecs.gsm}</span>
                          )}
                        </div>
                      )}

                      <p
                        className="small mb-3"
                        style={{ color: 'var(--dc-muted)', fontSize: '0.82rem', lineHeight: 1.55 }}
                      >
                        {item.description}
                      </p>

                      {/* Real colour swatch preview dots */}
                      <div
                        className="d-flex flex-wrap align-items-center gap-1 mb-3"
                        aria-label="Sample shade tones"
                      >
                        {item.colors.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: '50%',
                              backgroundColor: hex,
                              border: '1px solid rgba(32,32,32,0.22)',
                              display: 'inline-block',
                            }}
                          />
                        ))}
                      </div>

                      <div
                        className="mt-auto pt-3 border-top dc-card-actions"
                        style={{ borderColor: 'var(--dc-border)' }}
                      >
                        <button
                          type="button"
                          className="dc-btn dc-btn-primary dc-card-action-btn"
                          onClick={() => onEnquire('Specialty Fabrics', item.name, 'Wholesale Quote')}
                        >
                          Enquire Now
                        </button>
                        <button
                          type="button"
                          className="dc-btn dc-btn-outline dc-card-action-btn"
                          onClick={() => onEnquire('Specialty Fabrics', item.name, 'Sample Request')}
                        >
                          Swatch
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </RevealBlock>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
