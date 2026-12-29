import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  FolderTree,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import BrandMark from '../components/BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  adminCreateCategory,
  adminDashboard,
  adminDeleteCategory,
  adminDeleteEnquiry,
  adminExportEnquiriesCsv,
  adminGetCategories,
  adminGetEnquiries,
  adminLogin,
  adminUpdateCategory,
  adminUpdateEnquiry,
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
};

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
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

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard state
  const [tab, setTab] = useState('overview');
  const [dashboard, setDashboard] = useState(null);
  const [categories, setCategories] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Enquiry filters
  const [enqCountry, setEnqCountry] = useState('');
  const [enqProduct, setEnqProduct] = useState('');
  const [enqStatus, setEnqStatus] = useState('');

  // Category editor
  const [editingCatId, setEditingCatId] = useState(null);
  const [catForm, setCatForm] = useState(EMPTY_CATEGORY);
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
      const [dash, cats, enqs] = await Promise.all([
        adminDashboard(),
        adminGetCategories(),
        adminGetEnquiries({ country: enqCountry, product: enqProduct, status: enqStatus }),
      ]);
      setDashboard(dash);
      setCategories(cats);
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
    setTimeout(() => setNotice(''), 3500);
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

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg('');
    try {
      const res = await adminUploadImage(file);
      setCatForm((prev) => ({ ...prev, image_url: res.url }));
      flashNotice('Category image uploaded.');
    } catch (err) {
      setErrorMsg(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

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
    };
    try {
      if (editingCatId) {
        await adminUpdateCategory(editingCatId, payload);
        flashNotice('Category & fabric types updated.');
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

  const startEditCategory = (cat) => {
    setEditingCatId(cat.id);
    setCatForm({
      name: cat.name || '',
      slug: cat.slug || '',
      tagline: cat.tagline || '',
      description: cat.description || '',
      availability_status: cat.availability_status || 'Live',
      image_url: cat.image_url || '/images/col-shirting.jpg',
      subcategories: (cat.subcategories || []).join(', '),
    });
    setTab('categories');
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

  const totalFabricTypes = categories.reduce(
    (sum, c) => sum + (c.subcategories?.length || 0),
    0
  );

  // ---------------- LOGIN SCREEN ----------------
  if (!token) {
    return (
      <div
        className="d-flex align-items-center justify-content-center p-4"
        style={{ minHeight: '100dvh', background: 'var(--dc-charcoal)' }}
      >
        <div
          className="w-100 p-4 p-md-5 border"
          style={{
            maxWidth: 440,
            background: 'var(--dc-ivory)',
            borderColor: 'var(--dc-gold)',
          }}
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
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                className="dc-form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="admin-password" className="dc-form-label">Password</label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                className="dc-form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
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
      {/* Sidebar */}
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
            { id: 'enquiries', label: 'Enquiries & Quotes', Icon: Inbox },
            { id: 'categories', label: 'Categories & Types', Icon: FolderTree },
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
              DB Mode: {dashboard.storage_mode.toUpperCase()}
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

      {/* Main Content */}
      <main className="flex-grow-1 p-4 p-lg-5" style={{ minWidth: 0 }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <h1 className="h3 mb-0 dc-display">
            {tab === 'overview' && 'Dashboard Overview'}
            {tab === 'enquiries' && 'Buyer Enquiries & Quotations'}
            {tab === 'categories' && 'Fabric Categories & Types'}
          </h1>
          <button
            type="button"
            onClick={handleLogout}
            className="dc-btn dc-btn-outline dc-btn-sm d-lg-none"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {notice && (
          <div role="status" className="alert alert-success small rounded-1 py-2">
            {notice}
          </div>
        )}
        {errorMsg && (
          <div role="alert" className="alert alert-danger small rounded-1 py-2">
            {errorMsg}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === 'overview' && dashboard && (
          <>
            <div className="row g-3 mb-4">
              {[
                { label: 'Total Enquiries', value: dashboard.counts.enquiries },
                { label: 'New Enquiries', value: dashboard.counts.new_enquiries },
                { label: 'Fabric Categories', value: categories.length },
                { label: 'Listed Fabric Types', value: totalFabricTypes },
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

            <div className="row g-4">
              <div className="col-lg-8">
                <div className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border)' }}>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="h6 mb-0 dc-display">Recent Enquiries</h2>
                    <button type="button" className="btn btn-sm btn-link p-0" onClick={() => setTab('enquiries')}>
                      View All
                    </button>
                  </div>
                  {dashboard.recent_enquiries.length === 0 ? (
                    <p className="small text-muted mb-0">No enquiries submitted yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-sm align-middle small mb-0">
                        <thead>
                          <tr>
                            <th scope="col">Ref</th>
                            <th scope="col">Buyer</th>
                            <th scope="col">Country</th>
                            <th scope="col">Fabric Type</th>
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
              </div>

              <div className="col-lg-4">
                <div className="p-4 border bg-white h-100" style={{ borderColor: 'var(--dc-border)' }}>
                  <h2 className="h6 mb-3 dc-display">Enquiries by Country</h2>
                  {dashboard.top_countries.length === 0 ? (
                    <p className="small text-muted mb-0">Country breakdown populates as enquiries arrive.</p>
                  ) : (
                    <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small">
                      {dashboard.top_countries.map((row) => (
                        <li key={row.country} className="d-flex justify-content-between border-bottom pb-1">
                          <span>{row.country}</span>
                          <strong>{row.count}</strong>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border)' }}>
            <div className="row g-2 mb-4 align-items-end">
              <div className="col-md-3">
                <label htmlFor="adm-enq-country" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                  Filter by Country
                </label>
                <input
                  id="adm-enq-country"
                  className="dc-form-control"
                  style={{ minHeight: 40, fontSize: '0.86rem' }}
                  placeholder="UAE, UK..."
                  value={enqCountry}
                  onChange={(e) => setEnqCountry(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <label htmlFor="adm-enq-product" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                  Filter by Category / Type
                </label>
                <input
                  id="adm-enq-product"
                  className="dc-form-control"
                  style={{ minHeight: 40, fontSize: '0.86rem' }}
                  placeholder="Nida, Shirting..."
                  value={enqProduct}
                  onChange={(e) => setEnqProduct(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <label htmlFor="adm-enq-status" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                  Filter by Status
                </label>
                <select
                  id="adm-enq-status"
                  className="dc-form-control"
                  style={{ minHeight: 40, fontSize: '0.86rem' }}
                  value={enqStatus}
                  onChange={(e) => setEnqStatus(e.target.value)}
                >
                  <option value="">All Statuses</option>
                  {SITE_CONFIG.enquiryStatuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-3 text-md-end">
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
                      <th scope="col">Category / Type &amp; Qty</th>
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
                          <div className="text-muted">{e.fabric_category} · {e.estimated_quantity}</div>
                          {(e.required_gsm || e.required_width || e.preferred_color) && (
                            <div className="text-muted">
                              {e.required_gsm && `GSM: ${e.required_gsm} · `}
                              {e.required_width && `Width: ${e.required_width} · `}
                              {e.preferred_color && `Colour: ${e.preferred_color}`}
                            </div>
                          )}
                        </td>
                        <td>
                          <select
                            aria-label={`Update status for ${e.reference_id}`}
                            className="form-select form-select-sm"
                            value={e.status}
                            onChange={(ev) => handleEnquiryStatus(e.id, ev.target.value)}
                          >
                            {SITE_CONFIG.enquiryStatuses.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            aria-label={`Delete enquiry ${e.reference_id}`}
                            onClick={async () => {
                              await adminDeleteEnquiry(e.id);
                              flashNotice('Enquiry deleted.');
                              await loadAll();
                            }}
                          >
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

        {/* CATEGORIES & FABRIC TYPES */}
        {tab === 'categories' && (
          <div className="row g-4">
            <div className="col-lg-5">
              <form
                onSubmit={handleCategorySave}
                className="p-4 border bg-white"
                style={{ borderColor: 'var(--dc-border-gold)' }}
              >
                <h2 className="h6 dc-display mb-3">
                  {editingCatId ? 'Edit Category & Fabric Types' : 'Add New Category'}
                </h2>
                <div className="d-flex flex-column gap-3 small">
                  <div>
                    <label htmlFor="c-name" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                      Category Name *
                    </label>
                    <input
                      id="c-name"
                      required
                      className="dc-form-control"
                      style={{ minHeight: 40 }}
                      placeholder="e.g. Shirting Fabrics"
                      value={catForm.name}
                      onChange={(e) => setCatForm((c) => ({ ...c, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-tagline" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                      Short Tagline
                    </label>
                    <input
                      id="c-tagline"
                      className="dc-form-control"
                      style={{ minHeight: 40 }}
                      placeholder="Crisp structure, breathable comfort..."
                      value={catForm.tagline}
                      onChange={(e) => setCatForm((c) => ({ ...c, tagline: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-status" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                      Availability
                    </label>
                    <select
                      id="c-status"
                      className="dc-form-control"
                      style={{ minHeight: 40 }}
                      value={catForm.availability_status}
                      onChange={(e) => setCatForm((c) => ({ ...c, availability_status: e.target.value }))}
                    >
                      <option value="Live">Live</option>
                      <option value="Configurable">Configurable</option>
                      <option value="Coming Soon">Coming Soon</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-subs" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                      Fabric Types Inside This Category (comma-separated) *
                    </label>
                    <textarea
                      id="c-subs"
                      rows={3}
                      required
                      className="dc-form-control"
                      placeholder="Cotton Shirting, Polyester Shirting, Poplin, Twill..."
                      value={catForm.subcategories}
                      onChange={(e) => setCatForm((c) => ({ ...c, subcategories: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-desc" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                      Description
                    </label>
                    <textarea
                      id="c-desc"
                      rows={3}
                      className="dc-form-control"
                      value={catForm.description}
                      onChange={(e) => setCatForm((c) => ({ ...c, description: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-upload" className="dc-form-label" style={{ fontSize: '0.68rem' }}>
                      Upload Category Image
                    </label>
                    <div className="d-flex gap-2 align-items-center">
                      <input
                        id="c-upload"
                        type="file"
                        accept="image/*"
                        className="form-control form-control-sm"
                        onChange={handleImageUpload}
                      />
                      {uploading && <Upload size={16} />}
                    </div>
                    <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                      Current: {catForm.image_url}
                    </span>
                  </div>
                  <div className="d-flex gap-2 pt-2">
                    <button type="submit" className="dc-btn dc-btn-primary dc-btn-sm flex-grow-1">
                      <Plus size={14} /> {editingCatId ? 'Save Changes' : 'Add Category'}
                    </button>
                    {editingCatId && (
                      <button
                        type="button"
                        className="dc-btn dc-btn-outline dc-btn-sm"
                        onClick={() => {
                          setEditingCatId(null);
                          setCatForm(EMPTY_CATEGORY);
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </div>

            <div className="col-lg-7">
              <div className="p-4 border bg-white" style={{ borderColor: 'var(--dc-border)' }}>
                <h2 className="h6 dc-display mb-3">
                  Active Categories ({categories.length})
                </h2>
                <div className="d-flex flex-column gap-3">
                  {categories.map((c) => (
                    <div key={c.id} className="p-3 border small">
                      <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={c.image_url}
                            alt=""
                            width={52}
                            height={40}
                            style={{ width: 52, height: 40, objectFit: 'cover', flexShrink: 0 }}
                          />
                          <div>
                            <div className="fw-medium">{c.name}</div>
                            <div className="text-muted">
                              {c.availability_status} · {(c.subcategories || []).length} fabric types
                            </div>
                          </div>
                        </div>
                        <div className="text-nowrap">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary me-1"
                            onClick={() => startEditCategory(c)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            aria-label={`Delete category ${c.name}`}
                            onClick={async () => {
                              await adminDeleteCategory(c.id);
                              flashNotice('Category deleted.');
                              await loadAll();
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <div className="d-flex flex-wrap gap-1">
                        {(c.subcategories || []).map((t) => (
                          <span key={t} className="dc-spec-chip" style={{ fontSize: '0.68rem' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
