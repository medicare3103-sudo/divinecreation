import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export function usePageSeo({ title, description, canonicalPath = '', ogImage = '', structuredData = null }) {
  useEffect(() => {
    const fullTitle =
      title || 'Divine Creation | Premium Textile Manufacturer & Exporter — Surat, India';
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

    const canonicalUrl = canonicalPath ? `${SITE_CONFIG.siteUrl}${canonicalPath}` : '';

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (canonicalUrl) {
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonicalUrl);
    }

    if (ogImage) {
      const absImg = ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.siteUrl}${ogImage}`;
      setMeta('meta[property="og:image"]', 'property', 'og:image', absImg);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absImg);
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
  }, [title, description, canonicalPath, ogImage, structuredData]);
}
