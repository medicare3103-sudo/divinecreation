import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import BrandMark from './BrandMark';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { SEO_GUIDE_LINKS } from '../data/brandData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dc-footer pt-5 pb-4">
      <div className="container-xl pt-3">
        <div className="row g-5 pb-5 border-bottom" style={{ borderColor: 'rgba(184,155,98,0.22)' }}>
          {/* Brand Column */}
          <div className="col-lg-4">
            <Link to="/" className="d-inline-flex align-items-center gap-3 mb-3">
              <BrandMark light size={42} />
              <span className="d-flex flex-column lh-1">
                <span
                  className="dc-display"
                  style={{ fontSize: '1.25rem', letterSpacing: '0.16em', color: 'var(--dc-ivory)' }}
                >
                  {SITE_CONFIG.brandName}
                </span>
                <span
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--dc-gold-light)',
                    marginTop: '6px',
                  }}
                >
                  Made in India · Connected to the World
                </span>
              </span>
            </Link>
            <p className="small mb-3" style={{ color: 'rgba(247,244,237,0.72)', maxWidth: '34ch' }}>
              Premium Textile Manufacturer &amp; Wholesaler based in Surat, Gujarat, India.
              Factory-direct B2B supply across shirting, suiting, velvet, jacquard, digital print,
              BSY × BSY, cotton, silk, and embellished fabrics.
            </p>
            <div className="d-flex flex-column gap-2 small" style={{ color: 'rgba(247,244,237,0.78)' }}>
              <div className="d-flex align-items-start gap-2">
                <MapPin size={15} className="mt-1 flex-shrink-0" style={{ color: 'var(--dc-gold-light)' }} />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              {SITE_CONFIG.email && (
                <div className="d-flex align-items-center gap-2">
                  <Mail size={15} className="flex-shrink-0" style={{ color: 'var(--dc-gold-light)' }} />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="dc-footer-link py-0">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              )}
              <div className="d-flex align-items-center gap-2">
                <MessageCircle size={15} className="flex-shrink-0" style={{ color: 'var(--dc-gold-light)' }} />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dc-footer-link py-0"
                >
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Product Categories */}
          <div className="col-6 col-md-4 col-lg-2">
            <h3
              className="dc-display mb-3"
              style={{ fontSize: '0.8rem', letterSpacing: '0.18em', color: 'var(--dc-gold-light)' }}
            >
              Collections
            </h3>
            <ul className="list-unstyled mb-0">
              <li><Link to="/collections?category=shirting-fabrics" className="dc-footer-link">Shirting Fabrics</Link></li>
              <li><Link to="/collections?category=suiting-fabrics" className="dc-footer-link">Suiting Fabrics</Link></li>
              <li><Link to="/collections?category=velvet-fabrics" className="dc-footer-link">Velvet Fabrics</Link></li>
              <li><Link to="/collections?category=jacquard-fabrics" className="dc-footer-link">Jacquard Fabrics</Link></li>
              <li><Link to="/collections?category=digital-printed-fabrics" className="dc-footer-link">Digital Printed</Link></li>
              <li><Link to="/collections?category=bsy-x-bsy-fabrics" className="dc-footer-link">BSY × BSY</Link></li>
              <li><Link to="/collections?category=cotton-fabrics" className="dc-footer-link">Cotton Fabrics</Link></li>
              <li><Link to="/collections?category=silk-fabrics" className="dc-footer-link">Silk Fabrics</Link></li>
              <li><Link to="/collections?category=embellished-fabrics" className="dc-footer-link">Embellished Fabrics</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="col-6 col-md-4 col-lg-2">
            <h3
              className="dc-display mb-3"
              style={{ fontSize: '0.8rem', letterSpacing: '0.18em', color: 'var(--dc-gold-light)' }}
            >
              Company
            </h3>
            <ul className="list-unstyled mb-0">
              <li><Link to="/about" className="dc-footer-link">About Us</Link></li>
              <li><Link to="/manufacturing" className="dc-footer-link">Manufacturing</Link></li>
              <li><Link to="/wholesale-export" className="dc-footer-link">Wholesale &amp; Export</Link></li>
              <li><Link to="/contact" className="dc-footer-link">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="dc-footer-link">Privacy Policy</Link></li>
              <li><Link to="/terms" className="dc-footer-link">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          {/* Sourcing Directory (SEO internal links) */}
          <div className="col-md-4 col-lg-4">
            <h3
              className="dc-display mb-3"
              style={{ fontSize: '0.8rem', letterSpacing: '0.18em', color: 'var(--dc-gold-light)' }}
            >
              Global Fabric Guides
            </h3>
            <ul className="list-unstyled row row-cols-1 row-cols-sm-2 g-x-3 mb-0">
              {SEO_GUIDE_LINKS.map((item) => (
                <li key={item.slug}>
                  <Link to={`/fabrics/${item.slug}`} className="dc-footer-link" style={{ fontSize: '0.8rem' }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-2 pt-4 small" style={{ color: 'rgba(247,244,237,0.58)' }}>
          <p className="mb-0">
            &copy; {year} {SITE_CONFIG.brandName}, Surat, Gujarat, India. All rights reserved.
          </p>
          <p className="mb-0">
            Sample specs &amp; visuals shown are representative until verified company assets are supplied.
          </p>
        </div>
      </div>
    </footer>
  );
}
