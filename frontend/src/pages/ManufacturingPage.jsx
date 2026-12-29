import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RevealBlock } from '../components/MotionPrimitives';
import { MANUFACTURING_STAGES } from '../data/brandData';
import { usePageSeo } from '../lib/seo';

export default function ManufacturingPage() {
  usePageSeo({
    title: 'Textile Manufacturing in Surat, India | Divine Creation',
    description:
      'Explore how Divine Creation approaches weaving, dyeing, finishing, quality checking, and wholesale dispatch from Surat, Gujarat, India.',
    canonicalPath: '/manufacturing',
  });

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">Manufacturing</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.3rem)' }}>
            From Surat to the World.
          </h1>
          <p className="mb-0" style={{ color: 'rgba(247,244,237,0.82)', maxWidth: '64ch' }}>
            Rooted in Surat&apos;s textile manufacturing ecosystem, Divine Creation brings together
            product knowledge, quality-focused production processes, and wholesale supply for
            international apparel buyers.
          </p>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory">
        <div className="container-xl">
          <div className="alert rounded-1 border mb-5" style={{ background: 'var(--dc-beige)', borderColor: 'var(--dc-border-gold)' }}>
            <strong className="small text-uppercase" style={{ letterSpacing: '0.1em' }}>
              Transparency Note:
            </strong>{' '}
            <span className="small">
              The imagery below is representative editorial artwork illustrating textile craft
              stages. Replace with verified Divine Creation factory photographs prior to launch.
            </span>
          </div>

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
                    <h2 className="dc-section-title">{stage.title}</h2>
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
            <h2 className="h4 dc-display mb-3">Request Custom Specification Discussion</h2>
            <Link to="/contact#enquiry-form" className="dc-btn dc-btn-primary">
              Discuss Your Fabric Specification
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
