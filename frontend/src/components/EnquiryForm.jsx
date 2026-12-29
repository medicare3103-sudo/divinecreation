import { useEffect, useId, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { submitEnquiry } from '../lib/api';

const INITIAL_STATE = {
  full_name: '',
  company_name: '',
  business_email: '',
  whatsapp_phone: '',
  country: '',
  buyer_type: 'Importer',
  fabric_category: 'General Enquiry',
  fabric_requirement: 'General Wholesale Enquiry',
  estimated_quantity: 'To Be Discussed',
  additional_requirements: '',
  enquiry_type: 'Wholesale Quote',
  product_slug: '',
  website: '', // honeypot
};

export default function EnquiryForm({
  defaultCategory = '',
  defaultRequirement = '',
  defaultProductSlug = '',
  defaultQuantity = '',
  defaultType = 'Wholesale Quote',
  headingId = 'enquiry-form-heading',
  compact = false,
}) {
  const uid = useId();
  const [form, setForm] = useState({
    ...INITIAL_STATE,
    fabric_category: defaultCategory || INITIAL_STATE.fabric_category,
    fabric_requirement: defaultRequirement || defaultCategory || INITIAL_STATE.fabric_requirement,
    product_slug: defaultProductSlug || '',
    estimated_quantity: defaultQuantity || INITIAL_STATE.estimated_quantity,
    enquiry_type: defaultType || 'Wholesale Quote',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      fabric_category: defaultCategory || prev.fabric_category,
      fabric_requirement: defaultRequirement || defaultCategory || prev.fabric_requirement,
      product_slug: defaultProductSlug || prev.product_slug,
      estimated_quantity: defaultQuantity || prev.estimated_quantity,
      enquiry_type: defaultType || prev.enquiry_type,
    }));
  }, [defaultCategory, defaultRequirement, defaultProductSlug, defaultQuantity, defaultType]);

  const validateField = (name, value) => {
    const v = String(value || '').trim();
    if (name === 'full_name' && v.length < 2) return 'Please enter your full name.';
    if (name === 'company_name' && v.length < 2) return 'Please enter your company or business name.';
    if (name === 'business_email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      return 'Please enter a valid business email address.';
    }
    if (name === 'whatsapp_phone' && v.length < 6) {
      return 'Please include country code and phone/WhatsApp number.';
    }
    if (name === 'country' && v.length < 2) return 'Please enter your country.';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const msg = validateField(name, value);
    if (msg) setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const requiredFields = [
      'full_name',
      'company_name',
      'business_email',
      'whatsapp_phone',
      'country',
    ];
    const nextErrors = {};
    requiredFields.forEach((key) => {
      const msg = validateField(key, form[key]);
      if (msg) nextErrors[key] = msg;
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = requiredFields.find((k) => nextErrors[k]);
      document.getElementById(`${uid}-${firstKey}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry(form);
      setConfirmation({
        referenceId: res.reference_id,
        message: res.message,
        summary: `${form.company_name} (${form.country}) — ${
          form.fabric_requirement && form.fabric_requirement !== 'General Wholesale Enquiry'
            ? form.fabric_requirement
            : 'General Wholesale Enquiry'
        }`,
      });
      setForm({ ...INITIAL_STATE });
      setErrors({});
    } catch (err) {
      setSubmitError(
        err.message ||
          'We could not submit your enquiry right now. Please try again or reach us via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-4 p-md-5 border"
        style={{
          background: 'var(--dc-ivory-soft)',
          borderColor: 'var(--dc-gold)',
        }}
      >
        <div className="d-flex align-items-center gap-3 mb-3">
          <CheckCircle2 size={32} style={{ color: 'var(--dc-burgundy)' }} />
          <div>
            <p className="mb-0 small text-uppercase" style={{ letterSpacing: '0.16em', color: 'var(--dc-gold-dark)' }}>
              Enquiry Received
            </p>
            <h3 className="h4 mb-0 dc-display">Reference: {confirmation.referenceId}</h3>
          </div>
        </div>
        <p className="mb-3" style={{ color: 'var(--dc-muted)' }}>
          {confirmation.message}
        </p>
        <p className="small p-3 border mb-4" style={{ background: 'var(--dc-beige)', borderColor: 'var(--dc-border)' }}>
          <strong>Recorded enquiry:</strong> {confirmation.summary}
        </p>
        <div className="d-flex flex-wrap gap-2">
          <a
            href={buildWhatsAppUrl(
              `Hello Divine Creation, I submitted enquiry ${confirmation.referenceId} (${confirmation.summary}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="dc-btn dc-btn-primary"
          >
            <MessageCircle size={16} />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            className="dc-btn dc-btn-outline"
            onClick={() => setConfirmation(null)}
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const showInterestBadge =
    (defaultRequirement || defaultCategory) &&
    (defaultRequirement || defaultCategory) !== 'General Enquiry';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
      className={compact ? '' : 'p-4 p-md-5 border'}
      style={
        compact
          ? undefined
          : {
              backgroundColor: 'var(--dc-ivory-soft)',
              borderColor: 'var(--dc-border-gold)',
              boxShadow: 'var(--dc-shadow-sm)',
            }
      }
    >
      {/* Honeypot */}
      <div className="dc-honeypot" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {showInterestBadge && (
        <div
          className="mb-4 px-3 py-2 border d-inline-flex flex-wrap align-items-center gap-2 small"
          style={{
            background: 'var(--dc-beige)',
            borderColor: 'var(--dc-border-gold)',
          }}
        >
          <span className="text-uppercase" style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--dc-gold-dark)' }}>
            Selected Interest:
          </span>
          <strong className="fw-medium">{defaultRequirement || defaultCategory}</strong>
        </div>
      )}

      {submitError && (
        <div role="alert" className="alert alert-danger rounded-1 mb-4 small">
          {submitError}
        </div>
      )}

      <div className="row g-3 g-md-4">
        <div className="col-md-6">
          <label htmlFor={`${uid}-full_name`} className="dc-form-label">
            Full Name <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id={`${uid}-full_name`}
            name="full_name"
            type="text"
            autoComplete="name"
            required
            className="dc-form-control"
            value={form.full_name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.full_name)}
            aria-describedby={errors.full_name ? `${uid}-full_name-err` : undefined}
          />
          {errors.full_name && (
            <span id={`${uid}-full_name-err`} className="dc-form-error">
              {errors.full_name}
            </span>
          )}
        </div>

        <div className="col-md-6">
          <label htmlFor={`${uid}-company_name`} className="dc-form-label">
            Company Name <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id={`${uid}-company_name`}
            name="company_name"
            type="text"
            autoComplete="organization"
            required
            className="dc-form-control"
            value={form.company_name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.company_name)}
            aria-describedby={errors.company_name ? `${uid}-company_name-err` : undefined}
          />
          {errors.company_name && (
            <span id={`${uid}-company_name-err`} className="dc-form-error">
              {errors.company_name}
            </span>
          )}
        </div>

        <div className="col-md-6">
          <label htmlFor={`${uid}-business_email`} className="dc-form-label">
            Business Email <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id={`${uid}-business_email`}
            name="business_email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            className="dc-form-control"
            value={form.business_email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.business_email)}
            aria-describedby={errors.business_email ? `${uid}-business_email-err` : undefined}
          />
          {errors.business_email && (
            <span id={`${uid}-business_email-err`} className="dc-form-error">
              {errors.business_email}
            </span>
          )}
        </div>

        <div className="col-md-6">
          <label htmlFor={`${uid}-whatsapp_phone`} className="dc-form-label">
            WhatsApp / Phone Number <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id={`${uid}-whatsapp_phone`}
            name="whatsapp_phone"
            type="tel"
            autoComplete="tel"
            placeholder="+971 / +44 / +1 ..."
            required
            className="dc-form-control"
            value={form.whatsapp_phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.whatsapp_phone)}
            aria-describedby={errors.whatsapp_phone ? `${uid}-whatsapp_phone-err` : undefined}
          />
          {errors.whatsapp_phone && (
            <span id={`${uid}-whatsapp_phone-err`} className="dc-form-error">
              {errors.whatsapp_phone}
            </span>
          )}
        </div>

        <div className="col-md-6">
          <label htmlFor={`${uid}-country`} className="dc-form-label">
            Country <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id={`${uid}-country`}
            name="country"
            type="text"
            autoComplete="country-name"
            required
            placeholder="e.g. UAE, UK, Nigeria, USA"
            className="dc-form-control"
            value={form.country}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? `${uid}-country-err` : undefined}
          />
          {errors.country && (
            <span id={`${uid}-country-err`} className="dc-form-error">
              {errors.country}
            </span>
          )}
        </div>

        <div className="col-md-6">
          <label htmlFor={`${uid}-buyer_type`} className="dc-form-label">
            Buyer Type <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <select
            id={`${uid}-buyer_type`}
            name="buyer_type"
            className="dc-form-control"
            value={form.buyer_type}
            onChange={handleChange}
            required
          >
            {SITE_CONFIG.buyerTypes.map((bt) => (
              <option key={bt} value={bt}>
                {bt}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12">
          <label htmlFor={`${uid}-additional_requirements`} className="dc-form-label">
            Message (Optional)
          </label>
          <textarea
            id={`${uid}-additional_requirements`}
            name="additional_requirements"
            rows={4}
            placeholder="Briefly share your enquiry or preferred time to connect — we will discuss fabric specs, colours, samples and pricing directly with you."
            className="dc-form-control"
            value={form.additional_requirements}
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <p className="small mb-3" style={{ color: 'var(--dc-muted)' }}>
            Once you reach out, our Surat team will discuss fabric specifications, GSM, width,
            available colours, samples, and bulk pricing directly with you.
          </p>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="dc-btn dc-btn-primary"
            >
              <Send size={15} />
              {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
            </button>

            <a
              href={buildWhatsAppUrl(
                `Hello Divine Creation, I would like to connect regarding wholesale fabrics${
                  showInterestBadge ? ` (${defaultRequirement || defaultCategory})` : ''
                }.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="dc-btn dc-btn-outline"
            >
              <MessageCircle size={16} />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </form>
  );
}
