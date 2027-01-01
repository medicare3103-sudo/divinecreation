import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FALLBACK_CATEGORIES,
  FALLBACK_PRODUCTS,
  FALLBACK_SEO_PAGES,
} from '../src/data/fallbackCatalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const SITE_URL = (
  process.env.VITE_SITE_URL || 'https://www.divinecreation.co.in'
).replace(/\/+$/, '');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function makeBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function replaceMeta(html, { title, description, canonicalPath, imagePath, jsonLd, noscriptHtml }) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const ogImage = imagePath.startsWith('http') ? imagePath : `${SITE_URL}${imagePath}`;

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${ogImage}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${ogImage}" />`
  );

  if (jsonLd) {
    out = out.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    );
  }
  if (noscriptHtml) {
    out = out.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>${noscriptHtml}</noscript>`);
  }
  return out;
}

function writeRouteHtml(baseHtml, routePath, meta) {
  const rel = routePath.replace(/^\/+/, '');
  const targetDir = rel ? path.join(DIST_DIR, rel) : DIST_DIR;
  fs.mkdirSync(targetDir, { recursive: true });
  const html = replaceMeta(baseHtml, { ...meta, canonicalPath: routePath });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
}

const baseHtmlPath = path.join(DIST_DIR, 'index.html');
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

const ORG_NODE = {
  '@type': 'Organization',
  name: 'Divine Creation',
  url: `${SITE_URL}/`,
  email: 'inquiry@divinecreation.co.in',
  telephone: '+919737250868',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'F-217 RRTM-2, Saroli',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
};

const staticRoutes = [
  {
    path: '/about',
    title: 'About Divine Creation | Surat Textile Manufacturer & Exporter',
    description:
      'Learn about Divine Creation in Saroli, Surat, Gujarat, India — supplying Shirting, Suiting, Velvet, Jacquard, Digital Printed, BSY × BSY, Cotton, Silk and Embellished fabrics.',
    image: '/images/brand-heritage.jpg',
    crumb: [{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }],
    heading: 'About Divine Creation — Surat, Gujarat, India',
    body: 'Based at F-217 RRTM-2, Saroli, Surat, Gujarat, India, Divine Creation serves international wholesalers, garment manufacturers, importers, and fashion brands with factory-direct textile supply.',
  },
  {
    path: '/collections',
    title: 'Product Catalogue — 9 Fabric Categories | Divine Creation Surat',
    description:
      'Explore all 9 fabric categories from Divine Creation: Shirting, Suiting, Velvet, Jacquard (including Velvet Brasso), Digital Printed, BSY × BSY, Cotton, Silk and Embellished fabrics.',
    image: '/images/col-shirting.jpg',
    crumb: [{ name: 'Home', path: '/' }, { name: 'Collections', path: '/collections' }],
    heading: 'Divine Creation — 9 Core Fabric Categories & 14 Products',
    body: FALLBACK_CATEGORIES.map((c) => `${c.name}: ${c.subcategories.join(', ')}`).join(' · '),
  },
  {
    path: '/manufacturing',
    title: 'Airjet & Powerloom Manufacturing Gallery | Divine Creation Surat',
    description:
      'Explore Divine Creation’s Airjet & Powerloom weaving gallery, manufacturing capabilities, quality inspection workflow, and wholesale dispatch from Surat, India.',
    image: '/images/gallery-airjet.jpg',
    crumb: [{ name: 'Home', path: '/' }, { name: 'Manufacturing', path: '/manufacturing' }],
    heading: 'Manufacturing Capabilities & Airjet / Powerloom Gallery',
    body: 'Weaving, dyeing, shade control, finishing, visual quality inspection, and wholesale dispatch prep rooted in Surat’s textile ecosystem.',
  },
  {
    path: '/wholesale-export',
    title: 'Global Wholesale & Export Fabric Supply | Divine Creation India',
    description:
      'Partner with Divine Creation in Surat, India for international B2B wholesale fabric enquiries targeting Middle East, Africa, Europe, North America and Asia.',
    image: '/images/hero-silk-light.jpg',
    crumb: [{ name: 'Home', path: '/' }, { name: 'Wholesale & Export', path: '/wholesale-export' }],
    heading: 'Global Wholesale & Export Textile Supply',
    body: 'Direct B2B wholesale enquiries for importers, distributors, garment manufacturers, and fashion brands worldwide.',
  },
  {
    path: '/contact',
    title: 'Contact Divine Creation | Wholesale Fabric Enquiry & WhatsApp',
    description:
      'Contact Divine Creation at F-217 RRTM-2, Saroli, Surat, Gujarat, India or WhatsApp +91 97372 50868 for wholesale quotes and fabric sample requests.',
    image: '/images/hero-silk-light.jpg',
    crumb: [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }],
    heading: 'Contact Divine Creation — Surat, Gujarat, India',
    body: 'Address: F-217 RRTM-2, Saroli, Surat, Gujarat, India. Email: inquiry@divinecreation.co.in. WhatsApp: +91 97372 50868.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Divine Creation',
    description: 'Privacy policy governing B2B enquiry data collected by Divine Creation.',
    image: '/images/hero-silk-light.jpg',
    crumb: [{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }],
    heading: 'Privacy Policy — Divine Creation',
    body: 'Business contact details submitted via enquiry forms are used strictly to respond to wholesale enquiries and sample requests.',
  },
  {
    path: '/terms',
    title: 'Terms & Conditions | Divine Creation',
    description: 'Wholesale enquiry and catalogue terms for Divine Creation, Surat, India.',
    image: '/images/hero-silk-light.jpg',
    crumb: [{ name: 'Home', path: '/' }, { name: 'Terms & Conditions', path: '/terms' }],
    heading: 'Terms & Conditions — Divine Creation',
    body: 'Verified technical specifications, MOQ, pricing, and delivery terms are confirmed directly in writing per wholesale enquiry.',
  },
];

// Generate static SEO HTML for core routes
for (const r of staticRoutes) {
  writeRouteHtml(baseHtml, r.path, {
    title: r.title,
    description: r.description,
    imagePath: r.image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [ORG_NODE, makeBreadcrumb(r.crumb)],
    },
    noscriptHtml: `<main><h1>${escapeHtml(r.heading)}</h1><p>${escapeHtml(r.body)}</p><p><a href="${SITE_URL}/">Home</a> · <a href="${SITE_URL}/collections">Collections</a> · <a href="${SITE_URL}/contact">Contact</a></p></main>`,
  });
}

// Generate static SEO HTML for all 8 sourcing guide pages
for (const page of FALLBACK_SEO_PAGES) {
  writeRouteHtml(baseHtml, `/fabrics/${page.slug}`, {
    title: page.seo_title,
    description: page.seo_description,
    imagePath: page.hero_image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_NODE,
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Collections', path: '/collections' },
          { name: page.h1, path: `/fabrics/${page.slug}` },
        ]),
      ],
    },
    noscriptHtml: `<main><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.intro)}</p><ul>${page.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul><p>Contact Divine Creation, Surat, Gujarat, India · Email: inquiry@divinecreation.co.in · WhatsApp: +91 97372 50868.</p></main>`,
  });
}

// Generate static SEO HTML for all 14 product pages
for (const prod of FALLBACK_PRODUCTS) {
  writeRouteHtml(baseHtml, `/products/${prod.slug}`, {
    title: prod.seo_title || `${prod.name} | ${prod.category_name} — Divine Creation`,
    description: prod.seo_description || prod.description,
    imagePath: prod.image_url,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_NODE,
        {
          '@type': 'Product',
          name: prod.name,
          category: prod.category_name,
          description: prod.description,
          image: `${SITE_URL}${prod.image_url}`,
          brand: { '@type': 'Brand', name: 'Divine Creation' },
          manufacturer: { '@type': 'Organization', name: 'Divine Creation' },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Collections', path: '/collections' },
          { name: prod.category_name, path: `/collections?category=${prod.category_slug}` },
          { name: prod.name, path: `/products/${prod.slug}` },
        ]),
      ],
    },
    noscriptHtml: `<main><h1>${escapeHtml(prod.name)} — ${escapeHtml(prod.category_name)}</h1><p>${escapeHtml(prod.description)}</p><p>Verified specifications, shades, MOQ, and factory-direct pricing are confirmed directly on enquiry. Email: inquiry@divinecreation.co.in · WhatsApp: +91 97372 50868.</p></main>`,
  });
}

// Generate fresh sitemap.xml & robots.txt using configurable SITE_URL
const sitemapEntries = [
  { loc: '/', priority: '1.0' },
  ...staticRoutes.map((r) => ({
    loc: r.path,
    priority: r.path === '/collections' ? '0.9' : ['/privacy-policy', '/terms'].includes(r.path) ? '0.3' : '0.8',
  })),
  ...FALLBACK_SEO_PAGES.map((p) => ({ loc: `/fabrics/${p.slug}`, priority: '0.8' })),
  ...FALLBACK_PRODUCTS.map((p) => ({ loc: `/products/${p.slug}`, priority: '0.7' })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map((e) => `  <url><loc>${SITE_URL}${e.loc}</loc><priority>${e.priority}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

console.log(
  `[SEO Generator] Built ${staticRoutes.length + FALLBACK_SEO_PAGES.length + FALLBACK_PRODUCTS.length} static route HTML files + sitemap.xml (${sitemapEntries.length} URLs) + robots.txt for ${SITE_URL}`
);
