import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export function usePageSeo({ title, description, canonicalPath = '', structuredData = null }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title}`
      : 'Divine Creation | Premium Textile Manufacturer & Exporter — Surat, India';
    document.title = fullTitle;

    const setMeta = (selector, attrName, attrVal, content) => {
      if (!content) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);

    if (canonicalPath) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', `${SITE_CONFIG.siteUrl}${canonicalPath}`);
    }

    const existingJsonLd = document.getElementById('dc-jsonld');
    if (existingJsonLd) existingJsonLd.remove();
    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'dc-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const el = document.getElementById('dc-jsonld');
      if (el) el.remove();
    };
  }, [title, description, canonicalPath, structuredData]);
}
