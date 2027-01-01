import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ProductDetailPage from './pages/ProductDetailPage';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CollectionsPage from './pages/CollectionsPage';
import ManufacturingPage from './pages/ManufacturingPage';
import WholesaleExportPage from './pages/WholesaleExportPage';
import ContactPage from './pages/ContactPage';
import SeoLandingPage from './pages/SeoLandingPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import AdminPage from './pages/AdminPage';

function HashScrollWatcher() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 320);
    return () => clearTimeout(timer);
  }, [hash]);
  return null;
}

function GoldRoutePulse({ routeKey }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <motion.div
      key={`bar-${routeKey}`}
      aria-hidden="true"
      className="dc-route-progress"
      initial={{ scaleX: 0, opacity: 0.9 }}
      animate={{ scaleX: 1, opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

export default function App() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const isAdmin = location.pathname.startsWith('/admin');
  const routeKey = isAdmin ? '/admin' : location.pathname;

  const handleExitComplete = () => {
    if (location.hash) {
      setTimeout(() => {
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <HashScrollWatcher />
      {!isAdmin && <GoldRoutePulse routeKey={routeKey} />}
      {!isAdmin && (
        <a href="#main-content" className="dc-skip-link visually-hidden">
          Skip to main content
        </a>
      )}
      {!isAdmin && <Navbar />}
      <main id="main-content" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
          <motion.div
            key={routeKey}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{
              duration: prefersReduced ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ width: '100%' }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/manufacturing" element={<ManufacturingPage />} />
              <Route path="/wholesale-export" element={<WholesaleExportPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/fabrics/:slug" element={<SeoLandingPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/admin/*" element={<AdminPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      {!isAdmin && <Footer />}
    </MotionConfig>
  );
}
