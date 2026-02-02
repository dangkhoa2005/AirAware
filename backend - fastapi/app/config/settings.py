import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent.parent
env_path = BASE_DIR / ".env"

load_dotenv(dotenv_path=env_path)

class Settings:
    PROJECT_NAME: str = os.getenv("PROJECT_NAME", "AirAware")
    MONGO_URL: str = os.getenv("MONGO_URL", "mongodb://localhost:27017")
    WAQI_API_TOKEN: str = os.getenv("WAQI_API_TOKEN", "")
    WAQI_BASE_URL: str = os.getenv("WAQI_BASE_URL", "https://api.waqi.info")
    JWT_SECRET_KEY: str = os.getenv("JWT_SECRET_KEY", "your-super-secret-key-change-in-production")
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")

settings = Settings()
    