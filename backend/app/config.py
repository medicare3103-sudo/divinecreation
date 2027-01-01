import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


class Settings:
    APP_NAME: str = os.getenv("SITE_NAME", "Divine Creation")
    MONGODB_URI: str = os.getenv("MONGODB_URI", "").strip()
    MONGODB_DB_NAME: str = os.getenv("MONGODB_DB_NAME", "divine_creation").strip()

    JWT_SECRET: str = os.getenv(
        "JWT_SECRET", "divine-creation-dev-secret-change-in-production-2026"
    )
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_HOURS: int = int(os.getenv("JWT_EXPIRE_HOURS", "24"))

    ADMIN_EMAIL: str = os.getenv("ADMIN_EMAIL", "admin@divinecreation.example").strip().lower()
    ADMIN_PASSWORD: str = os.getenv("ADMIN_PASSWORD", "DivineAdmin@2026")

    CORS_ORIGINS: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,https://www.divinecreation.co.in,https://divinecreation.co.in",
        ).split(",")
        if origin.strip()
    ]

    COMPANY_EMAIL: str = os.getenv("COMPANY_EMAIL", "inquiry@divinecreation.co.in")
    COMPANY_WHATSAPP: str = os.getenv("COMPANY_WHATSAPP", "919737250868")
    COMPANY_ADDRESS: str = os.getenv(
        "COMPANY_ADDRESS", "F-217 RRTM-2, Saroli, Surat, Gujarat, India"
    )
    SITE_URL: str = os.getenv("SITE_URL", "https://www.divinecreation.co.in").rstrip("/")

    DATA_FILE: Path = BASE_DIR / "app" / "data" / "store.json"
    UPLOAD_DIR: Path = BASE_DIR / "uploads"
    MAX_UPLOAD_MB: int = 5


settings = Settings()
settings.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
settings.DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
