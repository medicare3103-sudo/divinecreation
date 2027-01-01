import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Menu, MessageCircle, Phone, Search, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { getCategories, getProducts } from '../lib/api';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/collections', label: 'Collections' },
  { to: '/manufacturing', label: 'Manufacturing' },
  { to: '/wholesale-export', label: 'Wholesale & Export' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const searchDialogRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    Promise.all([getCategories(), getProducts()])
      .then(([cats, prods]) => {
        setCategories(cats);
        setProducts(prods);
      })
      .catch(() => {
        setCategories([]);
        setProducts([]);
      });
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits = [];
    categories.forEach((cat) => {
      if (cat.name.toLowerCase().includes(q)) {
        hits.push({
          key: `cat-${cat.slug}`,
          label: cat.name,
          subtitle: `Category · ${cat.subcategories?.length || 0} products`,
          image: cat.image_url,
          to: `/collections?category=${encodeURIComponent(cat.slug)}`,
        });
      }
    });
    products.forEach((prod) => {
      if (
        prod.name.toLowerCase().includes(q) ||
        prod.category_name.toLowerCase().includes(q)
      ) {
        hits.push({
          key: `prod-${prod.slug}`,
          label: prod.name,
          subtitle: `Inside ${prod.category_name}`,
          image: prod.image_url,
          to: `/products/${prod.slug}`,
        });
      }
    });
    return hits.slice(0, 8);
  }, [searchQuery, categories, products]);

  const solid = true; // Crisp light ivory editorial header across all pages

  const openSearch = () => {
    if (searchDialogRef.current) {
      searchDialogRef.current.showModal();
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  };

  const closeSearch = () => {
    searchDialogRef.current?.close();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    closeSearch();
    navigate(q ? `/collections?q=${encodeURIComponent(q)}` : '/collections');
  };

  return (
    <>
      <header
        className={`dc-navbar dc-navbar--solid ${scrolled || !isHome ? 'dc-navbar--scrolled' : ''}`}
      >
        <div className="container-xl d-flex align-items-center justify-content-between gap-3">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            className="d-inline-flex align-items-center gap-2 text-decoration-none"
            aria-label="Divine Creation — Home"
          >
            <BrandMark light={!solid} size={36} />
            <span className="d-flex flex-column lh-1">
              <span
                className="dc-display"
                style={{
                  fontSize: 'clamp(0.95rem, 0.85rem + 0.35vw, 1.18rem)',
                  letterSpacing: '0.16em',
                  color: solid ? 'var(--dc-charcoal)' : 'var(--dc-ivory)',
                }}
              >
                {SITE_CONFIG.brandName}
              </span>
              <span
                style={{
                  fontSize: '0.58rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                  color: solid ? 'var(--dc-gold-dark)' : 'var(--dc-gold-light)',
                }}
              >
                Surat · India
              </span>
            </span>
          </Link>

          {/* Center: Primary Navigation */}
          <nav aria-label="Primary" className="d-none d-xl-flex align-items-center gap-3 gap-xxl-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `dc-nav-link ${isActive ? 'active' : ''}`
                }
                style={{
                  color: solid ? 'var(--dc-charcoal)' : 'var(--dc-ivory)',
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              className="dc-icon-btn"
              aria-label="Search fabric types and categories"
            >
              <Search size={17} strokeWidth={1.7} />
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="dc-icon-btn d-none d-sm-inline-flex"
              aria-label="WhatsApp wholesale enquiry"
            >
              <MessageCircle size={17} strokeWidth={1.7} />
            </a>

            <a
              href={`tel:+${SITE_CONFIG.whatsappNumber}`}
              className="dc-icon-btn d-none d-sm-inline-flex"
              aria-label={`Call ${SITE_CONFIG.whatsappDisplay}`}
            >
              <Phone size={16} strokeWidth={1.7} />
            </a>

            {SITE_CONFIG.email && (
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="dc-icon-btn d-none d-md-inline-flex"
                aria-label={`Email ${SITE_CONFIG.email}`}
              >
                <Mail size={16} strokeWidth={1.7} />
              </a>
            )}

            <Link
              to="/contact#enquiry-form"
              className="dc-btn dc-btn-sm dc-btn-primary d-none d-md-inline-flex"
            >
              Request a Quote
            </Link>

            <button
              type="button"
              className="dc-icon-btn d-xl-none"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="d-xl-none border-top mt-3"
            style={{
              backgroundColor: 'var(--dc-ivory)',
              borderColor: 'var(--dc-border-gold)',
              color: 'var(--dc-charcoal)',
            }}
          >
            <nav aria-label="Mobile" className="container-xl py-4">
              <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className="d-block py-2 border-bottom"
                      style={{
                        borderColor: 'var(--dc-border)',
                        fontSize: '0.88rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-2">
                <Link
                  to="/contact#enquiry-form"
                  className="dc-btn dc-btn-primary flex-grow-1"
                >
                  Request a Quote
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dc-btn dc-btn-outline flex-grow-1"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Native <dialog> Search Modal */}
      <dialog
        ref={searchDialogRef}
        className="dc-dialog"
        aria-labelledby="dc-search-title"
        onClick={(e) => {
          if (e.target === searchDialogRef.current) closeSearch();
        }}
      >
        <div
          className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
          style={{ borderColor: 'var(--dc-border-gold)' }}
        >
          <h2 id="dc-search-title" className="h6 mb-0 dc-display">
            Search Fabric Categories &amp; Types
          </h2>
          <button
            type="button"
            className="dc-icon-btn"
            style={{ color: 'var(--dc-charcoal)' }}
            aria-label="Close search"
            onClick={closeSearch}
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4">
          <search>
            <form onSubmit={handleSearchSubmit}>
              <label htmlFor="dc-global-search" className="dc-form-label">
                Search by category or fabric type
              </label>
              <div className="d-flex gap-2">
                <input
                  ref={searchInputRef}
                  id="dc-global-search"
                  type="search"
                  className="dc-form-control"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Shirting, Velvet Brasso, Jacquard, Silk, Beaded..."
                />
                <button type="submit" className="dc-btn dc-btn-primary">
                  Search
                </button>
              </div>
            </form>
          </search>

          <div className="mt-4" aria-live="polite">
            {searchQuery.trim().length >= 2 && searchResults.length === 0 && (
              <p className="small text-muted mb-0">
                No matching categories or products found. Try &ldquo;Shirting&rdquo;, &ldquo;Suiting&rdquo;, &ldquo;Velvet&rdquo;, &ldquo;Jacquard&rdquo;, &ldquo;Velvet Brasso&rdquo;, &ldquo;BSY&rdquo;, &ldquo;Cotton&rdquo;, or &ldquo;Silk&rdquo;.
              </p>
            )}
            {searchResults.length > 0 && (
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                {searchResults.map((hit) => (
                  <li key={hit.key}>
                    <Link
                      to={hit.to}
                      onClick={closeSearch}
                      className="d-flex align-items-center gap-3 p-2 border"
                      style={{
                        borderColor: 'var(--dc-border)',
                        background: 'var(--dc-ivory-soft)',
                      }}
                    >
                      <img
                        src={hit.image}
                        alt={hit.label}
                        width={56}
                        height={42}
                        style={{ width: 56, height: 42, objectFit: 'cover', flexShrink: 0 }}
                      />
                      <div className="min-w-0">
                        <div className="fw-medium small text-truncate">{hit.label}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--dc-muted)' }}>
                          {hit.subtitle}
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
