import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WorldExportMap from '../components/WorldExportMap';
import EnquiryForm from '../components/EnquiryForm';
import { usePageSeo } from '../lib/seo';
import { SEO_GUIDE_LINKS } from '../data/brandData';

export default function WholesaleExportPage() {
  usePageSeo({
    title: 'Global Wholesale & Export Fabric Supply | Divine Creation India',
    description:
      'Partner with Divine Creation for international B2B textile sourcing, sample enquiries, and factory-direct wholesale fabric supply from Surat, India.',
    canonicalPath: '/wholesale-export',
  });

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">Wholesale &amp; Export</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.3rem)' }}>
            Your Global Textile Sourcing Partner.
          </h1>
          <p className="mb-0" style={{ color: 'rgba(247,244,237,0.82)', maxWidth: '62ch' }}>
            Direct wholesale fabric enquiries for importers, distributors, garment manufacturers,
            and fashion brands across global target markets.
          </p>
        </div>
      </section>

      <section className="dc-section dc-surface-charcoal">
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <span className="dc-eyebrow dc-eyebrow-light">Target Markets</span>
              <h2 className="dc-section-title" style={{ color: 'var(--dc-ivory)' }}>
                Designed for International B2B Buyers.
              </h2>
              <p className="mb-4" style={{ color: 'rgba(247,244,237,0.78)' }}>
                We support enquiries from the Middle East, Africa, Europe, North America, South Asia,
                Southeast Asia, and worldwide. Specific export documentation, packing lists, and
                freight coordination terms are confirmed per order on enquiry.
              </p>
              <a href="#wholesale-enquiry" className="dc-btn dc-btn-gold">
                Request Wholesale Quotation
                <ArrowRight size={15} />
              </a>
            </div>
            <div className="col-lg-7">
              <WorldExportMap />
            </div>
          </div>
        </div>
      </section>

      <section className="dc-section dc-surface-beige">
        <div className="container-xl">
          <span className="dc-eyebrow">Global Sourcing Guides</span>
          <h2 className="dc-section-title mb-4">Explore Category-Specific Export Pages</h2>
          <div className="row g-3">
            {SEO_GUIDE_LINKS.map((item) => (
              <div className="col-md-6 col-lg-3" key={item.slug}>
                <Link
                  to={`/fabrics/${item.slug}`}
                  className="d-flex align-items-center justify-content-between p-3 border h-100"
                  style={{
                    background: 'var(--dc-ivory-soft)',
                    borderColor: 'var(--dc-border)',
                  }}
                >
                  <span className="small fw-medium">{item.label}</span>
                  <ArrowRight size={14} className="flex-shrink-0 ms-2" style={{ color: 'var(--dc-gold-dark)' }} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory" id="wholesale-enquiry">
        <div className="container-xl">
          <div className="mx-auto" style={{ maxWidth: '880px' }}>
            <div className="text-center mb-4">
              <span className="dc-eyebrow justify-content-center">Direct Quotation</span>
              <h2 id="wx-form-heading" className="dc-section-title">
                Discuss Your Wholesale Requirements
              </h2>
            </div>
            <EnquiryForm headingId="wx-form-heading" />
          </div>
        </div>
      </section>
    </>
  );
}
