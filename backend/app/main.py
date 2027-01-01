from __future__ import annotations

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import PlainTextResponse, Response
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.db import db
from app.routes import admin, public
from app.seed_data import SEO_LANDING_PAGES


@asynccontextmanager
async def lifespan(_: FastAPI):
    await db.init()
    print(f"[Divine Creation API] Ready using storage mode: {db.mode}")
    yield
    await db.close()


app = FastAPI(
    title="Divine Creation API",
    description="Backend API for Divine Creation B2B Textile Manufacturer & Exporter",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=str(settings.UPLOAD_DIR)), name="uploads")

app.include_router(public.router)
app.include_router(admin.router)


@app.get("/robots.txt", response_class=PlainTextResponse)
async def robots_txt():
    return (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /admin\n"
        f"Sitemap: {settings.SITE_URL}/sitemap.xml\n"
    )


@app.get("/sitemap.xml")
async def sitemap_xml():
    static_paths = [
        "/",
        "/about",
        "/collections",
        "/manufacturing",
        "/wholesale-export",
        "/contact",
        "/privacy-policy",
        "/terms",
    ]
    products = await db.list_products(published_only=True)
    urls = list(static_paths)
    urls.extend([f"/fabrics/{p['slug']}" for p in SEO_LANDING_PAGES])
    urls.extend([f"/products/{p['slug']}" for p in products])

    entries = "\n".join(
        f"  <url><loc>{settings.SITE_URL}{path}</loc></url>" for path in urls
    )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{entries}\n"
        "</urlset>"
    )
    return Response(content=xml, media_type="application/xml")


@app.get("/")
async def root():
    return {
        "name": "Divine Creation API",
        "docs": "/docs",
        "health": "/api/health",
    }
