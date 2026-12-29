// Central site configuration — update verified company details in ONE place.
// Values marked as placeholder should be replaced with verified Divine Creation details before launch.

export const SITE_CONFIG = {
  brandName: 'DIVINE CREATION',
  shortTagline: 'Premium Textile Manufacturer & Exporter',
  promise: 'Premium Quality Without Premium Prices.',
  heroSubheading: 'Engineered by Craft. Delivered Worldwide.',
  address: {
    line1: 'F-217 RRTM-2, Saroli',
    cityState: 'Surat, Gujarat, India',
    full: 'F-217 RRTM-2, Saroli, Surat, Gujarat, India',
  },
  // Replace with verified WhatsApp number (international format, digits only, no + or spaces)
  whatsappNumber: '910000000000',
  whatsappDisplay: 'Configure in siteConfig.js',
  // Replace with verified business email
  email: 'enquiries@divinecreation.example',
  // Replace with live production domain
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://divinecreation.example',
  // Replace with actual social profile URLs when available (leave empty to hide icons)
  socialLinks: {
    instagram: '',
    linkedin: '',
    facebook: '',
  },
  // Optional Google Analytics 4 Measurement ID
  gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  buyerTypes: [
    'Importer',
    'Wholesaler',
    'Distributor',
    'Garment Manufacturer',
    'Fashion Brand',
    'Retailer',
    'Other',
  ],
  quantityOptions: [
    'Sample Requirement',
    '100–500 metres',
    '500–1,000 metres',
    '1,000–5,000 metres',
    '5,000–10,000 metres',
    'Above 10,000 metres',
  ],
  enquiryStatuses: [
    'New',
    'Contacted',
    'Sample Requested',
    'Quotation Sent',
    'Negotiation',
    'Order Confirmed',
    'Closed',
  ],
  isContactPlaceholder: true,
};

export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(
    message ||
      'Hello Divine Creation, I am interested in wholesale fabric sourcing and would like to request pricing and sample details.'
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
