import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { usePageSeo } from '../lib/seo';

export function PrivacyPolicyPage() {
  usePageSeo({
    title: 'Privacy Policy | Divine Creation',
    description: 'Privacy policy governing B2B enquiry data collected by Divine Creation.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <h1 className="dc-hero-title mb-0" style={{ fontSize: 'clamp(1.9rem, 1.4rem + 1.8vw, 2.9rem)' }}>
            Privacy Policy
          </h1>
        </div>
      </section>
      <section className="dc-section dc-surface-ivory">
        <div className="container-xl" style={{ maxWidth: '820px' }}>
          <p className="dc-lead">
            {SITE_CONFIG.brandName} ({SITE_CONFIG.address.full}) collects business contact and fabric
            requirement information strictly to respond to wholesale enquiries, sample requests, and
            export quotation discussions.
          </p>
          <h2 className="h5 dc-display mt-4">Information We Collect</h2>
          <p className="small" style={{ color: 'var(--dc-muted)' }}>
            Name, company name, business email, WhatsApp/phone number, destination country, buyer
            type, and technical fabric specifications voluntarily submitted through our enquiry forms.
          </p>
          <h2 className="h5 dc-display mt-4">How Information Is Used</h2>
          <p className="small" style={{ color: 'var(--dc-muted)' }}>
            Submitted details are stored securely for quotation follow-up, sampling coordination, and
            internal sales tracking. We do not sell or rent buyer contact data to third parties.
          </p>
          <h2 className="h5 dc-display mt-4">Contact for Data Requests</h2>
          <p className="small mb-0" style={{ color: 'var(--dc-muted)' }}>
            To request correction or removal of submitted enquiry records, contact{' '}
            {SITE_CONFIG.email ? (
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-decoration-underline">
                {SITE_CONFIG.email}
              </a>
            ) : (
              <a
                href={buildWhatsAppUrl('Hello Divine Creation, I have a privacy or data request.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-underline"
              >
                WhatsApp {SITE_CONFIG.whatsappDisplay}
              </a>
            )}.
          </p>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  usePageSeo({
    title: 'Terms & Conditions | Divine Creation',
    description: 'Wholesale enquiry and catalogue terms for Divine Creation, Surat, India.',
    canonicalPath: '/terms',
  });

  return (
    <>
      <section className="dc-page-banner">
        <div className="container-xl">
          <h1 className="dc-hero-title mb-0" style={{ fontSize: 'clamp(1.9rem, 1.4rem + 1.8vw, 2.9rem)' }}>
            Terms &amp; Conditions
          </h1>
        </div>
      </section>
      <section className="dc-section dc-surface-ivory">
        <div className="container-xl" style={{ maxWidth: '820px' }}>
          <h2 className="h5 dc-display">Catalogue &amp; Specification Notice</h2>
          <p className="small" style={{ color: 'var(--dc-muted)' }}>
            Product listings marked as &ldquo;Sample Spec&rdquo; or &ldquo;Configurable&rdquo;
            represent illustrative textile specifications. Final fibre composition, GSM tolerance,
            width, shade card, MOQ, pricing, packaging, and delivery terms are confirmed in writing
            via formal quotation or proforma invoice.
          </p>
          <h2 className="h5 dc-display mt-4">Visual Representation</h2>
          <p className="small" style={{ color: 'var(--dc-muted)' }}>
            Displayed photographs may include representative editorial visuals until replaced with
            actual lot photography. Digital screens vary in colour rendering; buyers are encouraged
            to confirm physical swatches before approving bulk dye lots.
          </p>
          <h2 className="h5 dc-display mt-4">Wholesale Enquiries</h2>
          <p className="small mb-0" style={{ color: 'var(--dc-muted)' }}>
            Submitting an enquiry form or sample request does not constitute a binding purchase
            contract. All export and domestic orders are governed by mutually agreed commercial terms.
          </p>
        </div>
      </section>
    </>
  );
}
