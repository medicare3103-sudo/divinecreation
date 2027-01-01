import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { usePageSeo } from '../lib/seo';

export default function ContactPage() {
  const [params] = useSearchParams();
  const defaultCategory = params.get('category') || '';
  const defaultRequirement = params.get('product') || '';
  const defaultProductSlug = params.get('slug') || '';
  const defaultQuantity = params.get('qty') || '';
  const defaultType = params.get('type') || 'Wholesale Quote';

  usePageSeo({
    title: 'Contact Divine Creation | Wholesale Fabric Enquiry & Samples',
    description:
      'Contact Divine Creation in Surat, Gujarat, India for wholesale fabric quotes, custom specifications, and international sample enquiries.',
    canonicalPath: '/contact',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_CONFIG.siteUrl}/contact` },
      ],
    },
  });

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <span className="dc-eyebrow dc-eyebrow-light">Contact &amp; Quotations</span>
          <h1 className="dc-hero-title mb-3" style={{ fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.3rem)' }}>
            Let&apos;s Discuss Your Next Fabric Order.
          </h1>
          <p className="mb-0" style={{ color: 'rgba(247,244,237,0.82)', maxWidth: '62ch' }}>
            Reach our Surat export desk for factory-direct wholesale quotations, fabric samples,
            and long-term sourcing discussions.
          </p>
        </div>
      </section>

      <section className="dc-section dc-surface-ivory" id="enquiry-form">
        <div className="container-xl">
          <div className="row g-5">
            <div className="col-lg-4">
              <div className="d-flex flex-column gap-4">
                <div className="p-4 border" style={{ background: 'var(--dc-beige)', borderColor: 'var(--dc-border-gold)' }}>
                  <h2 className="h5 dc-display mb-3">Company Details</h2>
                  <div className="d-flex flex-column gap-3 small">
                    <div className="d-flex align-items-start gap-2">
                      <MapPin size={17} className="mt-1 flex-shrink-0" style={{ color: 'var(--dc-burgundy)' }} />
                      <div>
                        <strong className="d-block">Office / Wholesale Address</strong>
                        <span>{SITE_CONFIG.address.full}</span>
                      </div>
                    </div>
                    {SITE_CONFIG.email && (
                      <div className="d-flex align-items-start gap-2">
                        <Mail size={17} className="mt-1 flex-shrink-0" style={{ color: 'var(--dc-burgundy)' }} />
                        <div>
                          <strong className="d-block">Business Email</strong>
                          <a href={`mailto:${SITE_CONFIG.email}`} className="text-decoration-underline">
                            {SITE_CONFIG.email}
                          </a>
                        </div>
                      </div>
                    )}
                    <div className="d-flex align-items-start gap-2">
                      <MessageCircle size={17} className="mt-1 flex-shrink-0" style={{ color: 'var(--dc-burgundy)' }} />
                      <div>
                        <strong className="d-block">WhatsApp Enquiry</strong>
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-decoration-underline"
                        >
                          {SITE_CONFIG.whatsappDisplay}
                        </a>
                        <span className="d-block mt-1" style={{ fontSize: '0.75rem', color: 'var(--dc-muted)' }}>
                          Tap to start a direct WhatsApp chat with our Surat team.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border" style={{ background: 'var(--dc-ivory-soft)', borderColor: 'var(--dc-border)' }}>
                  <h3 className="h6 dc-display mb-2">Simple Enquiry Process</h3>
                  <p className="small mb-0" style={{ color: 'var(--dc-muted)' }}>
                    Leave your contact details and our team will reach out directly to discuss
                    GSM, width, shades, sample options, and bulk pricing.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-8">
              <h2 id="contact-enquiry-heading" className="visually-hidden">
                Wholesale and sample enquiry form
              </h2>
              <EnquiryForm
                headingId="contact-enquiry-heading"
                defaultCategory={defaultCategory}
                defaultRequirement={defaultRequirement}
                defaultProductSlug={defaultProductSlug}
                defaultQuantity={defaultQuantity}
                defaultType={defaultType}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
