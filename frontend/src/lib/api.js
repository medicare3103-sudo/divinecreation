import { SITE_CONFIG } from '../config/siteConfig';
import {
  FALLBACK_CATEGORIES,
  FALLBACK_PRODUCTS,
  FALLBACK_SEO_PAGES,
} from '../data/fallbackCatalog';

const BASE = SITE_CONFIG.apiBaseUrl;

export async function apiRequest(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  const isFormData = options.body instanceof FormData;
  if (!isFormData && options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const token = localStorage.getItem('dc_admin_token');
  if (token && path.startsWith('/api/admin') && path !== '/api/admin/login') {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
  });

  if (options.rawResponse) {
    if (!res.ok) {
      throw new Error(`Request failed (${res.status})`);
    }
    return res;
  }

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    const detail = data?.detail || data?.message || `Request failed (${res.status})`;
    const err = new Error(typeof detail === 'string' ? detail : 'Validation error');
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

function filterFallbackProducts(params = {}) {
  const cat = (params.category || '').toLowerCase();
  const q = (params.q || '').toLowerCase().trim();
  return FALLBACK_PRODUCTS.filter((p) => {
    if (!p.is_published) return false;
    if (cat && p.category_slug.toLowerCase() !== cat) return false;
    if (params.featured && !p.featured) return false;
    if (q) {
      const hay = [
        p.name,
        p.category_name,
        p.fabric_type,
        p.description,
        ...(p.applications || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export async function getProducts(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      qs.set(key, String(val));
    }
  });
  const query = qs.toString();
  try {
    return await apiRequest(`/api/products${query ? `?${query}` : ''}`);
  } catch {
    return filterFallbackProducts(params);
  }
}

export async function getProductBySlug(slug) {
  try {
    return await apiRequest(`/api/products/${encodeURIComponent(slug)}`);
  } catch {
    const product = FALLBACK_PRODUCTS.find((p) => p.slug === slug && p.is_published);
    if (!product) throw new Error('Product not found.');
    const sameCat = FALLBACK_PRODUCTS.filter(
      (p) => p.category_slug === product.category_slug && p.slug !== slug
    );
    const others = FALLBACK_PRODUCTS.filter(
      (p) => p.slug !== slug && !sameCat.some((s) => s.slug === p.slug)
    );
    return { product, related: [...sameCat, ...others].slice(0, 3) };
  }
}

export async function getCategories() {
  try {
    return await apiRequest('/api/categories');
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export async function getSeoPages() {
  try {
    return await apiRequest('/api/seo-pages');
  } catch {
    return FALLBACK_SEO_PAGES;
  }
}

export async function getSeoPage(slug) {
  try {
    return await apiRequest(`/api/seo-pages/${encodeURIComponent(slug)}`);
  } catch {
    const page = FALLBACK_SEO_PAGES.find((p) => p.slug === slug);
    if (!page) throw new Error('Page not found.');
    const products = page.category_slug
      ? FALLBACK_PRODUCTS.filter((p) => p.category_slug === page.category_slug)
      : FALLBACK_PRODUCTS.slice(0, 6);
    return { page, products: products.slice(0, 6) };
  }
}

export function submitEnquiry(payload) {
  return apiRequest('/api/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// Admin helpers
export function adminLogin(email, password) {
  return apiRequest('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function adminDashboard() {
  return apiRequest('/api/admin/dashboard');
}

export function adminGetProducts() {
  return apiRequest('/api/admin/products');
}

export function adminCreateProduct(payload) {
  return apiRequest('/api/admin/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function adminUpdateProduct(id, payload) {
  return apiRequest(`/api/admin/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function adminReorderProducts(orderedIds) {
  return apiRequest('/api/admin/products/reorder', {
    method: 'POST',
    body: JSON.stringify({ ordered_ids: orderedIds }),
  });
}

export function adminDeleteProduct(id) {
  return apiRequest(`/api/admin/products/${id}`, { method: 'DELETE' });
}

export function adminGetCategories() {
  return apiRequest('/api/admin/categories');
}

export function adminCreateCategory(payload) {
  return apiRequest('/api/admin/categories', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function adminUpdateCategory(id, payload) {
  return apiRequest(`/api/admin/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function adminReorderCategories(orderedIds) {
  return apiRequest('/api/admin/categories/reorder', {
    method: 'POST',
    body: JSON.stringify({ ordered_ids: orderedIds }),
  });
}

export function adminDeleteCategory(id) {
  return apiRequest(`/api/admin/categories/${id}`, { method: 'DELETE' });
}

export function adminUploadImage(file) {
  const form = new FormData();
  form.append('file', file);
  return apiRequest('/api/admin/upload', { method: 'POST', body: form });
}

export function adminGetEnquiries(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) qs.set(k, v);
  });
  const query = qs.toString();
  return apiRequest(`/api/admin/enquiries${query ? `?${query}` : ''}`);
}

export function adminUpdateEnquiry(id, payload) {
  return apiRequest(`/api/admin/enquiries/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function adminDeleteEnquiry(id) {
  return apiRequest(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
}

export async function adminExportEnquiriesCsv(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) qs.set(k, v);
  });
  const query = qs.toString();
  const res = await apiRequest(`/api/admin/enquiries/export${query ? `?${query}` : ''}`, {
    rawResponse: true,
  });
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'divine-creation-enquiries.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
