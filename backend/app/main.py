import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from .config import get_settings
from .database import engine, Base, SessionLocal
from .models import User, Patient, AppSetting, now
from .security import hash_password
from .ai.registry import ModelRegistry
from .services.jobs import JobQueue
from .api.routes import router

settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize DB schema
    Base.metadata.create_all(bind=engine)
    
    # Initialize Registry & Jobs
    registry = ModelRegistry(settings)
    jobs = JobQueue(settings, registry)
    app.state.settings = settings
    app.state.registry = registry
    app.state.jobs = jobs
    # Load only explicitly configured, checksum-verified checkpoints.
    for kind in ["chest_xray", "fracture", "mri"]:
        if (settings.model_dir / kind / "manifest.json").is_file():
            registry.verify(kind)

    # Seed the local administrator on a fresh database.
    with SessionLocal() as db:
        admin_user = db.scalar(select(User).where(User.username == "drsmith"))
        if not admin_user:
            admin_user = User(
                username="drsmith",
                display_name="Dr. Smith (Radiologist)",
                password_hash=hash_password("radiologist123"),
                role="ADMIN",
                active=True
            )
            db.add(admin_user)
            db.flush()

        # Ensure general settings record
        setting_rec = db.get(AppSetting, "general")
        if not setting_rec:
            db.add(AppSetting(
                key="general",
                value={
                    "institution_name": "MedAI Academic & Research Workstation",
                    "report_footer": "For academic and research demonstration only. Not for autonomous clinical diagnosis."
                }
            ))
        db.commit()

    # Keep new source references portable; retain imported records with missing assets.
    from pathlib import Path
    import json
    from .models import Examination
    from .services.files import owned_path
    with SessionLocal() as db:
        for exam in db.scalars(select(Examination)):
            records, missing = [], False
            for original in exam.files:
                record = dict(original)
                try:
                    path = owned_path(settings.storage_dir, record.get('path', ''))
                    if not path.is_file():
                        raise ValueError('Source missing')
                    record['path'] = path.relative_to(settings.storage_dir.resolve()).as_posix()
                except ValueError:
                    # A relocated project retains sources under the same study directory.
                    path = owned_path(settings.storage_dir, f"uploads/{exam.id}/{Path(record.get('name', '')).name}")
                    if path.is_file():
                        record['path'] = path.relative_to(settings.storage_dir.resolve()).as_posix()
                    else:
                        missing = True
                records.append(record)
            exam.files = records
            if missing:
                exam.options = {**exam.options, 'legacy_import': True}
            inventory_path = settings.storage_dir / 'processed' / exam.id / 'inventory.json'
            if inventory_path.is_file():
                try:
                    inventory = json.loads(inventory_path.read_text(encoding='utf-8'))
                    for series in inventory['series']:
                        normalized = []
                        for value in series['files']:
                            value = value.replace('\\', '/')
                            for part in ['uploads', 'processed']:
                                marker = '/' + part + '/' + exam.id + '/'
                                if marker in value:
                                    value = part + '/' + exam.id + '/' + value.split(marker, 1)[1]
                                    break
                            owned_path(settings.storage_dir, value)
                            normalized.append(value)
                        series['files'] = normalized
                    inventory_path.write_text(json.dumps(inventory), encoding='utf-8')
                except (ValueError, KeyError):
                    pass  # Source re-upload is required for incompatible historical inventories.
        db.commit()
    # Recover jobs interrupted by a previous local process shutdown.
    from .models import Examination
    with SessionLocal() as db:
        for exam in db.scalars(select(Examination).where(Examination.status.in_(['PROCESSING', 'QUEUED']))):
            exam.status, exam.stage, exam.error = 'FAILED', 'Interrupted', 'Server restarted during processing; retry this study.'
        # Keep past study references intact while retiring the two shipped identities.
        legacy_demo_patients = {"P-00123": "Sarah Miller", "P-00124": "John Doe"}
        for patient in db.scalars(select(Patient).where(Patient.patient_id.in_(legacy_demo_patients))):
            original_name = legacy_demo_patients[patient.patient_id]
            if patient.name in (original_name, f"DEMO - {original_name}"):
                patient.archived = True
        db.commit()
    yield

    # Shutdown
    if hasattr(app.state, "jobs"):
        app.state.jobs.queue.put(None)
        app.state.jobs.worker_thread.join(timeout=10)

app = FastAPI(
    title="MedAI API",
    description="Full-Stack Medical AI Imaging Platform Backend",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173", "http://127.0.0.1:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

# Mount Frontend static files if built
dist_dir = settings.base_dir / "frontend" / "dist"
if dist_dir.is_dir():
    from fastapi.staticfiles import StaticFiles
    from fastapi.responses import FileResponse

    app.mount("/assets", StaticFiles(directory=str(dist_dir / "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        if full_path.startswith("api/"):
            from fastapi import HTTPException
            raise HTTPException(404, "API route not found")
        file_path = (dist_dir / full_path).resolve()
        if file_path.is_relative_to(dist_dir.resolve()) and file_path.is_file() and not full_path.startswith("api"):
            return FileResponse(file_path)
        return FileResponse(dist_dir / "index.html")
else:
    @app.get("/")
    def root():
        return {
            "service": "MedAI Medical AI Imaging Platform",
            "version": "1.0.0",
            "modules": ["fracture", "chest_xray", "mri"],
            "docs": "/docs"
        }
