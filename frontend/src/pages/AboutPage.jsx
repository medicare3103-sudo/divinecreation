import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RevealBlock } from '../components/MotionPrimitives';
import { TRUST_PILLARS } from '../data/brandData';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageSeo } from '../lib/seo';

export default function AboutPage() {
  usePageSeo({
    title: 'About Divine Creation | Surat Textile Manufacturer & Wholesaler',
    description:
      'Learn about Divine Creation, a textile manufacturer, wholesaler and exporter based in Saroli, Surat, Gujarat, India.',
    canonicalPath: '/about',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_CONFIG.siteUrl}/about` },
      ],
    },
  });

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">About Us</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.3rem)' }}>
            Indian Craftsmanship. Global Textile Excellence.
          </h1>
          <p className="mb-0" style={{ color: 'rgba(247,244,237,0.82)', maxWidth: '62ch' }}>
            {SITE_CONFIG.brandName} operates from Surat, Gujarat, India — combining textile
            manufacturing expertise, disciplined wholesale supply, and competitive factory-direct pricing.
          </p>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory">
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <div className="dc-arch-frame" style={{ aspectRatio: '3 / 4' }}>
                <img
                  src="/images/brand-heritage.jpg"
                  alt="Indian sandstone arch inspired luxury textile display"
                  width={900}
                  height={1200}
                />
              </div>
            </div>
            <div className="col-lg-7">
              <RevealBlock>
                <span className="dc-eyebrow">Who We Are</span>
                <h2 className="dc-section-title">Premium Quality Without Premium Prices.</h2>
                <p className="dc-lead mb-3">
                  We supply wholesale shirting, suiting, velvet, jacquard (including Velvet Brasso),
                  digital printed, BSY × BSY, cotton, silk, and embellished fabrics directly from
                  India, offering competitive wholesale pricing and dependable B2B communication.
                </p>
                <p className="mb-4" style={{ color: 'var(--dc-muted)' }}>
                  Rather than positioning ourselves as a discount broker, Divine Creation is built
                  to serve discerning importers, regional wholesalers, garment manufacturers, and
                  emerging or established fashion brands seeking direct Surat manufacturing access
                  with transparent specifications and clear B2B communication.
                </p>
                <div className="p-4 border mb-4" style={{ background: 'var(--dc-beige)', borderColor: 'var(--dc-border-gold)' }}>
                  <p className="small text-uppercase mb-1" style={{ letterSpacing: '0.16em', color: 'var(--dc-gold-dark)' }}>
                    Verified Location
                  </p>
                  <p className="mb-0 fw-medium">{SITE_CONFIG.address.full}</p>
                </div>
                <Link to="/collections" className="dc-btn dc-btn-primary">
                  Explore Fabric Collections
                  <ArrowRight size={15} />
                </Link>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      <section className="dc-section dc-surface-beige">
        <div className="container-xl">
          <span className="dc-eyebrow">Built on Quality. Connected to Global Markets.</span>
          <h2 className="dc-section-title mb-5">Our Principles of B2B Trust</h2>
          <div className="row g-4">
            {TRUST_PILLARS.map((item) => (
              <div className="col-md-6 col-lg-3" key={item.title}>
                <div className="dc-feature-card">
                  <h3 className="h6 dc-heading mb-2">{item.title}</h3>
                  <p className="small mb-0" style={{ color: 'var(--dc-muted)' }}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
