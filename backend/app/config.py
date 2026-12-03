import os
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="allow")
    app_name: str = "MedAI"
    app_version: str = "1.0.0"
    base_dir: Path = Path(__file__).resolve().parent.parent.parent
    storage_dir: Path = base_dir / "data"
    model_dir: Path = base_dir / "models"
    database_url: str = f"sqlite:///{base_dir / 'data' / 'medai.db'}"
    session_hours: int = 24
    cookie_secure: bool = False
    max_upload_mb: int = 500
    max_volume_voxels: int = 134217728  # 512x512x512 max
    torch_threads: int = 4
    force_cpu: bool = True

def get_settings() -> Settings:
    settings = Settings()
    settings.storage_dir.mkdir(parents=True, exist_ok=True)
    (settings.storage_dir / "uploads").mkdir(parents=True, exist_ok=True)
    (settings.storage_dir / "processed").mkdir(parents=True, exist_ok=True)
    (settings.storage_dir / "reports").mkdir(parents=True, exist_ok=True)
    settings.model_dir.mkdir(parents=True, exist_ok=True)
    return settings
