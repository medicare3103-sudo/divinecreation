# Divine Creation — Global B2B Textile Manufacturer & Exporter Website

Full-stack web application for **Divine Creation** (F-217 RRTM-2, Saroli, Surat, Gujarat, India).

## Stack

- **Frontend:** React 18, Vite, Bootstrap 5, Custom Luxury CSS, Framer Motion, Three.js (lightweight dynamic silk-wave hero)
- **Backend:** Python, FastAPI, Pydantic v2, JWT + bcrypt auth, CSV export, image upload
- **Database:** MongoDB (`motor` async driver) with automatic local JSON fallback (`backend/app/data/store.json`) when `MONGODB_URI` is unset so the project runs immediately out of the box

## Local Development

### 1. Start the Backend (FastAPI)

```bash
cd backend
cp .env.example .env   # optional — works out of the box with local JSON fallback
.venv/bin/uvicorn app.main:app --reload --port 8000
```

- Health check: `http://127.0.0.1:8000/api/health`
- API docs: `http://127.0.0.1:8000/docs`
- Default local admin credentials (from `.env.example` / `config.py`):
  - Email: `admin@divinecreation.example`
  - Password: `DivineAdmin@2026` *(change immediately in production via env vars)*

### 2. Start the Frontend (React + Vite)

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` and `/uploads` to `http://127.0.0.1:8000`.

## Updating Placeholder Information & Images

1. **Company Contact Details:** Edit `frontend/src/config/siteConfig.js` and `backend/.env` (`COMPANY_EMAIL`, `COMPANY_WHATSAPP`, `SITE_URL`).
2. **Product & Factory Photography:** Replace files inside `frontend/public/images/`:
   - `hero-fabric.jpg`
   - `brand-heritage.jpg`
   - `col-shirting.jpg`
   - `col-abaya.jpg`
   - `col-polyester.jpg`
   - `col-blended.jpg`
   - `col-other.jpg`
   - `manufacturing-weave.jpg`
3. **Sample Catalogue:** Sample specifications are marked `is_sample_data: true` and can be edited/replaced from `/admin`.

## Deployment

- **Frontend (Vercel):** Set root directory to `frontend`, build command `npm run build`, output `dist`, and env `VITE_API_BASE_URL=https://<your-render-backend>.onrender.com`, `VITE_SITE_URL=https://<your-domain>`.
- **Backend (Render):** Set root directory to `backend`, build command `pip install -r requirements.txt`, start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Configure `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `CORS_ORIGINS`.
# divine
