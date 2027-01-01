import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  FolderTree,
  Inbox,
  LayoutDashboard,
  LogOut,
  Package,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import BrandMark from '../components/BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  adminCreateCategory,
  adminCreateProduct,
  adminDashboard,
  adminDeleteCategory,
  adminDeleteEnquiry,
  adminDeleteProduct,
  adminExportEnquiriesCsv,
  adminGetCategories,
  adminGetEnquiries,
  adminGetProducts,
  adminLogin,
  adminReorderCategories,
  adminReorderProducts,
  adminUpdateCategory,
  adminUpdateEnquiry,
  adminUpdateProduct,
  adminUploadImage,
} from '../lib/api';
import { usePageSeo } from '../lib/seo';

const EMPTY_CATEGORY = {
  name: '',
  slug: '',
  tagline: '',
  description: '',
  availability_status: 'Live',
  image_url: '/images/col-shirting.jpg',
  subcategories: '',
  is_published: true,
};

const EMPTY_PRODUCT = {
  name: '',
  slug: '',
  category_slug: 'shirting-fabrics',
  category_name: 'Shirting Fabrics',
  fabric_type: '',
  composition: '',
  gsm: '',
  width: '',
  colors: '',
  weave: '',
  finish: '',
  moq: '',
  sample_available: true,
  applications: '',
  description: '',
  image_url: '/images/col-shirting.jpg',
  is_published: true,
};

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/×/g, 'x')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function AdminPage() {
  usePageSeo({
    title: 'Admin Dashboard | Divine Creation',
    description: 'Private B2B management dashboard for Divine Creation.',
  });

  const [token, setToken] = useState(() => localStorage.getItem('dc_admin_token') || '');
  const [adminUser, setAdminUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('dc_admin_user') || 'null');
    } catch {
      return null;
    }
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState('overview');
  const [dashboard, setDashboard] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [enqCountry, setEnqCountry] = useState('');
  const [enqProduct, setEnqProduct] = useState('');
  const [enqStatus, setEnqStatus] = useState('');

  const [editingCatId, setEditingCatId] = useState(null);
  const [catForm, setCatForm] = useState(EMPTY_CATEGORY);
  const [editingProdId, setEditingProdId] = useState(null);
  const [prodForm, setProdForm] = useState(EMPTY_PRODUCT);
  const [uploading, setUploading] = useState(false);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('dc_admin_token');
    localStorage.removeItem('dc_admin_user');
    setToken('');
    setAdminUser(null);
  }, []);

  const loadAll = useCallback(async () => {
    if (!token) return;
    setErrorMsg('');
    try {
      const [dash, cats, prods, enqs] = await Promise.all([
        adminDashboard(),
        adminGetCategories(),
        adminGetProducts(),
        adminGetEnquiries({ country: enqCountry, product: enqProduct, status: enqStatus }),
      ]);
      setDashboard(dash);
      setCategories(cats);
      setProducts(prods);
      setEnquiries(enqs);
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
      } else {
        setErrorMsg(err.message || 'Failed to load dashboard data.');
      }
    }
  }, [token, enqCountry, enqProduct, enqStatus, handleLogout]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const flashNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3200);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await adminLogin(email, password);
      localStorage.setItem('dc_admin_token', res.access_token);
      localStorage.setItem('dc_admin_user', JSON.stringify(res.admin));
      setToken(res.access_token);
      setAdminUser(res.admin);
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUpload = async (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg('');
    try {
      const res = await adminUploadImage(file);
      if (target === 'category') setCatForm((p) => ({ ...p, image_url: res.url }));
      else setProdForm((p) => ({ ...p, image_url: res.url }));
      flashNotice('Image uploaded.');
    } catch (err) {
      setErrorMsg(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  // --- Categories CRUD, Publish, Reorder ---
  const handleCategorySave = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const payload = {
      name: catForm.name,
      slug: catForm.slug || slugify(catForm.name),
      tagline: catForm.tagline || '',
      description: catForm.description || '',
      availability_status: catForm.availability_status || 'Live',
      image_url: catForm.image_url || '/images/col-shirting.jpg',
      subcategories: String(catForm.subcategories || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      is_published: Boolean(catForm.is_published),
    };
    try {
      if (editingCatId) {
        await adminUpdateCategory(editingCatId, payload);
        flashNotice('Category updated.');
      } else {
        await adminCreateCategory({ ...payload, display_order: categories.length + 1 });
        flashNotice('Category added.');
      }
      setEditingCatId(null);
      setCatForm(EMPTY_CATEGORY);
      await loadAll();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save category.');
    }
  };

  const moveCategory = async (idx, dir) => {
    const next = [...categories];
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= next.length) return;
    [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
    setCategories(next);
    try {
      await adminReorderCategories(next.map((c) => c.id));
      flashNotice('Category order saved.');
      await loadAll();
    } catch (err) {
      setErrorMsg(err.message || 'Could not reorder categories.');
    }
  };

  const toggleCategoryPublish = async (cat) => {
    try {
      await adminUpdateCategory(cat.id, { is_published: !cat.is_published });
      flashNotice(cat.is_published ? 'Category unpublished.' : 'Category published.');
      await loadAll();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update publish state.');
    }
  };

  // --- Products CRUD, Publish, Reorder ---
  const handleProductSave = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const cat = categories.find((c) => c.slug === prodForm.category_slug);
    const gsmNum = prodForm.gsm ? Number(prodForm.gsm) : null;
    const payload = {
      name: prodForm.name,
      slug: prodForm.slug || slugify(prodForm.name),
      category_slug: prodForm.category_slug,
      category_name: cat ? cat.name : prodForm.category_name,
      fabric_type: prodForm.fabric_type || prodForm.name,
      composition: prodForm.composition || '',
      gsm: gsmNum && !Number.isNaN(gsmNum) ? gsmNum : null,
      gsm_label: gsmNum ? `${gsmNum} GSM` : '',
      width: prodForm.width || '',
      colors: String(prodForm.colors || '').split(',').map((s) => s.trim()).filter(Boolean),
      weave: prodForm.weave || '',
      finish: prodForm.finish || '',
      moq: prodForm.moq || '',
      sample_available: Boolean(prodForm.sample_available),
      applications: String(prodForm.applications || '').split(',').map((s) => s.trim()).filter(Boolean),
      description: prodForm.description,
      image_url: prodForm.image_url || '/images/col-shirting.jpg',
      gallery_urls: [prodForm.image_url || '/images/col-shirting.jpg'],
      is_published: Boolean(prodForm.is_published),
      is_live: Boolean(prodForm.is_published),
      is_sample_data: false,
    };
    try {
      if (editingProdId) {
        await adminUpdateProduct(editingProdId, payload);
        flashNotice('Product updated.');
      } else {
        await adminCreateProduct({ ...payload, display_order: products.length + 1 });
        flashNotice('Product added.');
      }
      setEditingProdId(null);
      setProdForm(EMPTY_PRODUCT);
      await loadAll();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save product.');
    }
  };

  const moveProduct = async (idx, dir) => {
    const next = [...products];
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= next.length) return;
    [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
    setProducts(next);
    try {
      await adminReorderProducts(next.map((p) => p.id));
      flashNotice('Product order saved.');
      await loadAll();
    } catch (err) {
      setErrorMsg(err.message || 'Could not reorder products.');
    }
  };

  const toggleProductPublish = async (prod) => {
    try {
      await adminUpdateProduct(prod.id, {
        is_published: !prod.is_published,
        is_live: !prod.is_published,
      });
      flashNotice(prod.is_published ? 'Product unpublished.' : 'Product published.');
      await loadAll();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update publish state.');
    }
  };

  const handleEnquiryStatus = async (enqId, statusValue) => {
    try {
      await adminUpdateEnquiry(enqId, { status: statusValue });
      flashNotice(`Status updated to ${statusValue}.`);
      await loadAll();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update status.');
    }
  };

  const handleExportCsv = async () => {
    try {
      await adminExportEnquiriesCsv({ country: enqCountry, product: enqProduct, status: enqStatus });
      flashNotice('Enquiries exported to CSV.');
    } catch (err) {
      setErrorMsg(err.message || 'CSV export failed.');
    }
  };

  // ---------------- LOGIN ----------------
  if (!token) {
    return (
      <div
        className="d-flex align-items-center justify-content-center p-4"
        style={{ minHeight: '100dvh', background: 'var(--dc-charcoal)' }}
      >
        <div
          className="w-100 p-4 p-md-5 border"
          style={{ maxWidth: 440, background: 'var(--dc-ivory)', borderColor: 'var(--dc-gold)' }}
        >
          <div className="d-flex align-items-center gap-3 mb-4">
            <BrandMark size={38} />
            <div>
              <h1 className="h5 mb-0 dc-display">Divine Creation</h1>
              <p className="small mb-0" style={{ color: 'var(--dc-gold-dark)', letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '0.68rem' }}>
                Secure Admin Portal
              </p>
            </div>
          </div>

          {authError && (
            <div role="alert" className="alert alert-danger small rounded-1 py-2">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="admin-email" className="dc-form-label">Admin Email</label>
              <input id="admin-email" type="email" required autoComplete="username" className="dc-form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mb-4">
              <label htmlFor="admin-password" className="dc-form-label">Password</label>
              <input id="admin-password" type="password" required autoComplete="current-password" className="dc-form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit" disabled={authLoading} className="dc-btn dc-btn-primary w-100">
              {authLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-4 pt-3 border-top text-center" style={{ borderColor: 'var(--dc-border)' }}>
            <Link to="/" className="small text-decoration-underline" style={{ color: 'var(--dc-muted)' }}>
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- DASHBOARD ----------------
  return (
    <div className="dc-admin-shell d-flex flex-column flex-lg-row">
      <aside className="dc-admin-sidebar p-3 p-lg-4 d-flex flex-column" style={{ minWidth: 250 }}>
        <div className="d-flex align-items-center gap-2 mb-4 pb-3 border-bottom" style={{ borderColor: 'rgba(184,155,98,0.22)' }}>
          <BrandMark light size={34} />
          <div>
            <div className="dc-display small" style={{ color: 'var(--dc-ivory)', letterSpacing: '0.14em' }}>
              DIVINE CREATION
            </div>
            <div style={{ fontSize: '0.62rem', color: 'var(--dc-gold-light)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              B2B Admin Console
            </div>
          </div>
        </div>

        <nav className="d-flex flex-row flex-lg-column gap-2 overflow-auto mb-4" aria-label="Admin sections">
          {[
            { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
            { id: 'categories', label: 'Categories', Icon: FolderTree },
            { id: 'products', label: 'Products', Icon: Package },
            { id: 'enquiries', label: 'Enquiries', Icon: Inbox },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`dc-admin-nav-btn ${tab === id ? 'active' : ''}`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-3 border-top d-none d-lg-block" style={{ borderColor: 'rgba(184,155,98,0.22)' }}>
          <div className="small mb-2" style={{ color: 'rgba(247,244,237,0.72)' }}>
            Signed in as <strong className="d-block text-truncate">{adminUser?.email}</strong>
          </div>
          {dashboard?.storage_mode && (
            <div className="badge rounded-1 mb-3" style={{ background: 'rgba(184,155,98,0.22)', color: 'var(--dc-gold-light)' }}>
              DB: {dashboard.storage_mode.toUpperCase()}
            </div>
          )}
          <div className="d-flex flex-column gap-2">
            <Link to="/" className="dc-admin-nav-btn">View Live Site</Link>
            <button type="button" onClick={handleLogout} className="dc-admin-nav-btn">
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-grow-1 p-4 p-lg-5" style={{ minWidth: 0 }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <h1 className="h3 mb-0 dc-display">
            {tab === 'overview' && 'Dashboard Overview'}
            {tab === 'categories' && 'Manage Categories (Reorder & Publish)'}
            {tab === 'products' && 'Manage Products (Reorder & Publish)'}
            {tab === 'enquiries' && 'Buyer Enquiries & Quotations'}
          </h1>
          <button type="button" onClick={handleLogout} className="dc-btn dc-btn-outline dc-btn-sm d-lg-none">
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {notice && <div role="status" className="alert alert-success small rounded-1 py-2">{notice}</div>}
        {errorMsg && <div role="alert" className="alert alert-danger small rounded-1 py-2">{errorMsg}</div>}

        {/* OVERVIEW */}
        {tab === 'overview' && dashboard && (
          <>
            <div className="row g-3 mb-4">
              {[
                { label: 'Main Categories', value: dashboard.counts.categories },
                { label: 'Published Products', value: dashboard.counts.published_products ?? dashboard.counts.live_products },
                { label: 'Total Enquiries', value: dashboard.counts.enquiries },
                { label: 'New Enquiries', value: dashboard.counts.new_enquiries },
              ].map((stat) => (
                <div className="col-6 col-xl-3" key={stat.label}>
                  <div className="dc-stat-card">
                    <div className="small text-uppercase" style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: 'var(--dc-muted)' }}>
                      {stat.label}
                    </div>
                    <div className="display-6 fw-normal dc-display mt-1">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border)' }}>
              <h2 className="h6 dc-display mb-3">Recent Enquiries</h2>
              {dashboard.recent_enquiries.length === 0 ? (
                <p className="small text-muted mb-0">No enquiries submitted yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-sm align-middle small mb-0">
                    <thead>
                      <tr>
                        <th scope="col">Ref</th>
                        <th scope="col">Company</th>
                        <th scope="col">Country</th>
                        <th scope="col">Interest</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.recent_enquiries.map((e) => (
                        <tr key={e.id}>
                          <td className="font-monospace">{e.reference_id}</td>
                          <td>{e.company_name}</td>
                          <td>{e.country}</td>
                          <td>{e.fabric_requirement}</td>
                          <td>
                            <span className={`dc-status-pill dc-status-${e.status.replace(/\s+/g, '-')}`}>
                              {e.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {/* CATEGORIES */}
        {tab === 'categories' && (
          <div className="row g-4">
            <div className="col-lg-5">
              <form onSubmit={handleCategorySave} className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border-gold)' }}>
                <h2 className="h6 dc-display mb-3">{editingCatId ? 'Edit Category' : 'Add Category'}</h2>
                <div className="d-flex flex-column gap-3 small">
                  <div>
                    <label htmlFor="c-name" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Name *</label>
                    <input id="c-name" required className="dc-form-control" style={{ minHeight: 40 }} value={catForm.name} onChange={(e) => setCatForm((c) => ({ ...c, name: e.target.value }))} />
                  </div>
                  <div>
                    <label htmlFor="c-subs" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Product Labels (comma-separated)</label>
                    <input id="c-subs" className="dc-form-control" style={{ minHeight: 40 }} placeholder="Jacquard, Velvet Brasso" value={catForm.subcategories} onChange={(e) => setCatForm((c) => ({ ...c, subcategories: e.target.value }))} />
                  </div>
                  <div>
                    <label htmlFor="c-desc" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Description</label>
                    <textarea id="c-desc" rows={3} className="dc-form-control" value={catForm.description} onChange={(e) => setCatForm((c) => ({ ...c, description: e.target.value }))} />
                  </div>
                  <div>
                    <label htmlFor="c-upload" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Upload Category Image</label>
                    <div className="d-flex gap-2 align-items-center">
                      <input id="c-upload" type="file" accept="image/*" className="form-control form-control-sm" onChange={(e) => handleUpload(e, 'category')} />
                      {uploading && <Upload size={15} />}
                    </div>
                  </div>
                  <div className="form-check">
                    <input id="c-pub" type="checkbox" className="form-check-input" checked={catForm.is_published} onChange={(e) => setCatForm((c) => ({ ...c, is_published: e.target.checked }))} />
                    <label htmlFor="c-pub" className="form-check-label">Published (visible on website)</label>
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="dc-btn dc-btn-primary dc-btn-sm flex-grow-1">
                      <Plus size={14} /> {editingCatId ? 'Save Changes' : 'Add Category'}
                    </button>
                    {editingCatId && (
                      <button type="button" className="dc-btn dc-btn-outline dc-btn-sm" onClick={() => { setEditingCatId(null); setCatForm(EMPTY_CATEGORY); }}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-7">
              <div className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border)' }}>
                <h2 className="h6 dc-display mb-3">Categories ({categories.length})</h2>
                <div className="d-flex flex-column gap-2">
                  {categories.map((c, idx) => (
                    <div key={c.id} className="p-3 border d-flex flex-wrap align-items-center justify-content-between gap-2 small">
                      <div className="d-flex align-items-center gap-3">
                        <img src={c.image_url} alt="" width={48} height={36} style={{ width: 48, height: 36, objectFit: 'cover' }} />
                        <div>
                          <div className="fw-medium">
                            {idx + 1}. {c.name}{' '}
                            {!c.is_published && <span className="badge bg-secondary ms-1">Unpublished</span>}
                          </div>
                          <div className="text-muted">{(c.subcategories || []).join(', ')}</div>
                        </div>
                      </div>
                      <div className="d-flex gap-1">
                        <button type="button" className="btn btn-sm btn-outline-secondary" disabled={idx === 0} aria-label="Move up" onClick={() => moveCategory(idx, -1)}><ArrowUp size={13} /></button>
                        <button type="button" className="btn btn-sm btn-outline-secondary" disabled={idx === categories.length - 1} aria-label="Move down" onClick={() => moveCategory(idx, 1)}><ArrowDown size={13} /></button>
                        <button type="button" className="btn btn-sm btn-outline-secondary" aria-label={c.is_published ? 'Unpublish' : 'Publish'} onClick={() => toggleCategoryPublish(c)}>
                          {c.is_published ? <EyeOff size={13} /> : <Eye size={13} />}
                        </button>
                        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => { setEditingCatId(c.id); setCatForm({ ...EMPTY_CATEGORY, ...c, subcategories: (c.subcategories || []).join(', ') }); }}>Edit</button>
                        <button type="button" className="btn btn-sm btn-outline-danger" aria-label={`Delete ${c.name}`} onClick={async () => { await adminDeleteCategory(c.id); flashNotice('Category deleted.'); await loadAll(); }}><Trash2 size={13} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div className="row g-4">
            <div className="col-lg-5">
              <form onSubmit={handleProductSave} className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border-gold)' }}>
                <h2 className="h6 dc-display mb-3">{editingProdId ? 'Edit Product' : 'Add Product'}</h2>
                <div className="d-flex flex-column gap-3 small">
                  <div>
                    <label htmlFor="p-name" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Product Name *</label>
                    <input id="p-name" required className="dc-form-control" style={{ minHeight: 40 }} value={prodForm.name} onChange={(e) => setProdForm((p) => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div>
                    <label htmlFor="p-cat" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Category *</label>
                    <select id="p-cat" className="dc-form-control" style={{ minHeight: 40 }} value={prodForm.category_slug} onChange={(e) => setProdForm((p) => ({ ...p, category_slug: e.target.value }))}>
                      {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="p-desc" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Description *</label>
                    <textarea id="p-desc" rows={3} required className="dc-form-control" value={prodForm.description} onChange={(e) => setProdForm((p) => ({ ...p, description: e.target.value }))} />
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label htmlFor="p-gsm" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Verified GSM (optional)</label>
                      <input id="p-gsm" type="number" className="dc-form-control" style={{ minHeight: 40 }} value={prodForm.gsm} onChange={(e) => setProdForm((p) => ({ ...p, gsm: e.target.value }))} />
                    </div>
                    <div className="col-6">
                      <label htmlFor="p-width" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Verified Width (optional)</label>
                      <input id="p-width" className="dc-form-control" style={{ minHeight: 40 }} value={prodForm.width} onChange={(e) => setProdForm((p) => ({ ...p, width: e.target.value }))} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="p-comp" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Verified Composition (optional)</label>
                    <input id="p-comp" className="dc-form-control" style={{ minHeight: 40 }} value={prodForm.composition} onChange={(e) => setProdForm((p) => ({ ...p, composition: e.target.value }))} />
                  </div>
                  <div>
                    <label htmlFor="p-upload" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Upload Product Image</label>
                    <input id="p-upload" type="file" accept="image/*" className="form-control form-control-sm" onChange={(e) => handleUpload(e, 'product')} />
                  </div>
                  <div className="form-check">
                    <input id="p-pub" type="checkbox" className="form-check-input" checked={prodForm.is_published} onChange={(e) => setProdForm((p) => ({ ...p, is_published: e.target.checked }))} />
                    <label htmlFor="p-pub" className="form-check-label">Published (visible on website)</label>
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="dc-btn dc-btn-primary dc-btn-sm flex-grow-1">
                      <Plus size={14} /> {editingProdId ? 'Save Changes' : 'Add Product'}
                    </button>
                    {editingProdId && (
                      <button type="button" className="dc-btn dc-btn-outline dc-btn-sm" onClick={() => { setEditingProdId(null); setProdForm(EMPTY_PRODUCT); }}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-7">
              <div className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border)' }}>
                <h2 className="h6 dc-display mb-3">Products ({products.length})</h2>
                <div className="d-flex flex-column gap-2">
                  {products.map((p, idx) => (
                    <div key={p.id} className="p-2 border d-flex flex-wrap align-items-center justify-content-between gap-2 small">
                      <div className="d-flex align-items-center gap-2">
                        <img src={p.image_url} alt="" width={44} height={33} style={{ width: 44, height: 33, objectFit: 'cover' }} />
                        <div>
                          <div className="fw-medium">
                            {idx + 1}. {p.name}{' '}
                            {!p.is_published && <span className="badge bg-secondary ms-1">Unpublished</span>}
                          </div>
                          <div className="text-muted">{p.category_name}</div>
                        </div>
                      </div>
                      <div className="d-flex gap-1">
                        <button type="button" className="btn btn-sm btn-outline-secondary" disabled={idx === 0} aria-label="Move up" onClick={() => moveProduct(idx, -1)}><ArrowUp size={13} /></button>
                        <button type="button" className="btn btn-sm btn-outline-secondary" disabled={idx === products.length - 1} aria-label="Move down" onClick={() => moveProduct(idx, 1)}><ArrowDown size={13} /></button>
                        <button type="button" className="btn btn-sm btn-outline-secondary" aria-label={p.is_published ? 'Unpublish' : 'Publish'} onClick={() => toggleProductPublish(p)}>
                          {p.is_published ? <EyeOff size={13} /> : <Eye size={13} />}
                        </button>
                        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => { setEditingProdId(p.id); setProdForm({ ...EMPTY_PRODUCT, ...p, gsm: p.gsm || '', colors: (p.colors || []).join(', '), applications: (p.applications || []).join(', ') }); }}>Edit</button>
                        <button type="button" className="btn btn-sm btn-outline-danger" aria-label={`Delete ${p.name}`} onClick={async () => { await adminDeleteProduct(p.id); flashNotice('Product deleted.'); await loadAll(); }}><Trash2 size={13} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border)' }}>
            <div className="row g-2 mb-4 align-items-end">
              <div className="col-md-3">
                <label htmlFor="adm-enq-country" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Country</label>
                <input id="adm-enq-country" className="dc-form-control" style={{ minHeight: 40 }} placeholder="UAE, UK..." value={enqCountry} onChange={(e) => setEnqCountry(e.target.value)} />
              </div>
              <div className="col-md-3">
                <label htmlFor="adm-enq-product" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Category / Product</label>
                <input id="adm-enq-product" className="dc-form-control" style={{ minHeight: 40 }} placeholder="Jacquard, Velvet..." value={enqProduct} onChange={(e) => setEnqProduct(e.target.value)} />
              </div>
              <div className="col-md-3">
                <label htmlFor="adm-enq-status" className="dc-form-label" style={{ fontSize: '0.68rem' }}>Status</label>
                <select id="adm-enq-status" className="dc-form-control" style={{ minHeight: 40 }} value={enqStatus} onChange={(e) => setEnqStatus(e.target.value)}>
                  <option value="">All Statuses</option>
                  {SITE_CONFIG.enquiryStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="col-md-3">
                <button type="button" onClick={handleExportCsv} className="dc-btn dc-btn-primary dc-btn-sm w-100">
                  <Download size={14} /> Export CSV
                </button>
              </div>
            </div>

            {enquiries.length === 0 ? (
              <p className="small text-muted mb-0">No enquiries match your filters.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle small mb-0">
                  <thead>
                    <tr>
                      <th scope="col">Reference</th>
                      <th scope="col">Buyer / Company</th>
                      <th scope="col">Country</th>
                      <th scope="col">Interest</th>
                      <th scope="col">Status</th>
                      <th scope="col">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((e) => (
                      <tr key={e.id}>
                        <td className="font-monospace">{e.reference_id}</td>
                        <td>
                          <div className="fw-medium">{e.full_name}</div>
                          <div className="text-muted">{e.company_name} · {e.buyer_type}</div>
                          <div className="text-muted">{e.business_email} · {e.whatsapp_phone}</div>
                        </td>
                        <td>{e.country}</td>
                        <td>
                          <div className="fw-medium">{e.fabric_requirement}</div>
                          <div className="text-muted">{e.fabric_category}</div>
                        </td>
                        <td>
                          <select aria-label={`Update status for ${e.reference_id}`} className="form-select form-select-sm" value={e.status} onChange={(ev) => handleEnquiryStatus(e.id, ev.target.value)}>
                            {SITE_CONFIG.enquiryStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                        <td>
                          <button type="button" className="btn btn-sm btn-outline-danger" aria-label={`Delete ${e.reference_id}`} onClick={async () => { await adminDeleteEnquiry(e.id); flashNotice('Enquiry deleted.'); await loadAll(); }}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
