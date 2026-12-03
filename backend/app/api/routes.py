import json
import shutil
from datetime import datetime, timedelta, date
from typing import Literal
from fastapi import APIRouter, Depends, HTTPException, Request, Response, UploadFile, File, Form, Query
from fastapi.responses import FileResponse, Response
from sqlalchemy import select, func, or_, delete
from sqlalchemy.exc import IntegrityError
from ..models import (
    User, UserSession, Patient, Examination, AnalysisResult, Report,
    AuditLog, AppSetting, ModelMetadata, now, uid, audit
)
from ..schemas import LoginIn, UserCreate, UserUpdate, PatientIn, PasswordChange, RunIn, SettingsIn
from ..security import (
    get_db, reader, writer, admin, principal, public_user, hash_password,
    verify_password, new_session, token_hash, _dummy_hash
)
from ..services.files import save_uploads, owned_path, digest

router = APIRouter(prefix="/api")

def serialize(row):
    return {
        c.name: getattr(row, c.name).isoformat() + "Z" if isinstance(getattr(row, c.name), datetime)
        else getattr(row, c.name) for c in row.__table__.columns
    }

def require(db, cls, identifier):
    row = db.get(cls, identifier)
    if row is None:
        raise HTTPException(404, "Record not found")
    return row

def exam_dict(db, row, full=False):
    d = serialize(row)
    d['files'] = [{k: v for k, v in f.items() if k != 'path'} for f in d['files']]
    d['is_demo'] = bool(row.options.get('demo_mode') or row.options.get('synthetic_test') or row.options.get('legacy_import'))
    p = db.get(Patient, row.patient_id)
    d.update(patient_name=p.name if p else "", patient_code=p.patient_id if p else "")
    if full:
        result = db.get(AnalysisResult, row.id)
        d["result"] = serialize(result) if result else None
        if d['result']:
            d['result']['assets'] = {k: f'/api/examinations/{row.id}/assets/{k}' for k in result.assets}
        if (row.options.get('demo_mode') or row.options.get('legacy_import')) and d['result']:
            d['result'].update(inference_executed=False, predictions=[], measurements={}, assets={},
                              model={'status': 'LEGACY_DEMO'}, model_error='Legacy synthetic demonstration. Upload source data again to reconstruct without simulated findings.')
        d["reports"] = [
            {k: v for k, v in serialize(r).items() if k != "path"}
            for r in db.scalars(select(Report).where(Report.examination_id == row.id).order_by(Report.created_at.desc()))
        ]
    return d

@router.get("/health")
def health(request: Request, db=Depends(get_db)):
    db.execute(select(1))
    reg = request.app.state.registry.status()
    return {
        "status": "ok",
        "version": "1.0.0",
        "setup_required": db.scalar(select(func.count(User.id))) == 0,
        "models": reg
    }

@router.post("/auth/login")
def login(data: LoginIn, request: Request, response: Response, db=Depends(get_db)):
    username = data.username.lower().strip()
    key = token_hash(username + "|" + (request.client.host if request.client else "local"))
    
    user = db.scalar(select(User).where(User.username == username))
    correct = verify_password(data.password, user.password_hash if user else _dummy_hash)
    if not user or not correct or not user.active:
        audit(db, None, "login_failed", key, "Invalid username or password")
        db.commit()
        raise HTTPException(401, "Incorrect username or password")

    db.execute(delete(UserSession).where(UserSession.expires_at < now()))
    token, session = new_session(db, user, request.app.state.settings)
    audit(db, user.id, "login", user.id, f"User {user.username} signed in")
    db.commit()

    response.set_cookie(
        "medai_session", token, httponly=True,
        secure=request.app.state.settings.cookie_secure, samesite="lax",
        max_age=request.app.state.settings.session_hours * 3600, path="/"
    )
    return {"token": token, "user": public_user(user), "csrf_token": session.csrf_token}

@router.get("/auth/me")
def me(identity=Depends(principal)):
    return {"user": public_user(identity[0]), "csrf_token": identity[1].csrf_token}

@router.post("/auth/logout")
def logout(response: Response, identity=Depends(principal), db=Depends(get_db)):
    db.delete(identity[1])
    audit(db, identity[0].id, "logout", identity[0].id)
    db.commit()
    response.delete_cookie("medai_session", path="/")
    return {"ok": True}

@router.post("/auth/password")
def change_password(data: PasswordChange, response: Response, identity=Depends(principal), db=Depends(get_db)):
    user = identity[0]
    if not verify_password(data.current_password, user.password_hash):
        raise HTTPException(400, "Current password is incorrect")
    user.password_hash = hash_password(data.new_password)
    db.execute(delete(UserSession).where(UserSession.user_id == user.id))
    audit(db, user.id, "password_changed", user.id)
    db.commit()
    response.delete_cookie("medai_session", path="/")
    return {"ok": True, "message": "Password updated successfully. Please sign in again."}

@router.get("/users")
def get_users(_=Depends(admin), db=Depends(get_db)):
    return [public_user(u) for u in db.scalars(select(User).order_by(User.id))]

@router.post("/users", status_code=201)
def create_user(data: UserCreate, user=Depends(admin), db=Depends(get_db)):
    row = User(
        username=data.username.lower(),
        display_name=data.display_name,
        password_hash=hash_password(data.password),
        role=data.role
    )
    db.add(row)
    try:
        db.flush()
        audit(db, user.id, "user_created", row.id, f"Created {row.username} ({data.role})")
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Username already exists")
    return public_user(row)

@router.get("/patients")
def get_patients(q: str = Query("", max_length=150), archived: bool | None = False,
                 offset: int = Query(0, ge=0), limit: int = Query(50, ge=1, le=200),
                 _=Depends(reader), db=Depends(get_db)):
    stmt = select(Patient)
    if q:
        stmt = stmt.where(or_(Patient.name.icontains(q), Patient.patient_id.icontains(q)))
    if archived is not None:
        stmt = stmt.where(Patient.archived == archived)
    total = db.scalar(select(func.count()).select_from(stmt.subquery()))
    return {
        "items": [serialize(p) for p in db.scalars(stmt.order_by(Patient.updated_at.desc()).offset(offset).limit(limit))],
        "total": total
    }

@router.post("/patients", status_code=201)
def create_patient(data: PatientIn, user=Depends(writer), db=Depends(get_db)):
    row = Patient(**data.model_dump(), created_by=user.id)
    db.add(row)
    try:
        db.flush()
        audit(db, user.id, "patient_created", row.id, f"Patient {row.name} ({row.patient_id})")
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, f"Patient ID {data.patient_id} already exists")
    return serialize(row)

@router.get("/patients/{identifier}")
def get_patient(identifier: int, _=Depends(reader), db=Depends(get_db)):
    row = require(db, Patient, identifier)
    return {
        **serialize(row),
        "examinations": [
            exam_dict(db, e, True)
            for e in db.scalars(select(Examination).where(Examination.patient_id == identifier).order_by(Examination.created_at.desc()))
        ]
    }

@router.put("/patients/{identifier}")
def update_patient(identifier: int, data: PatientIn, user=Depends(writer), db=Depends(get_db)):
    row = require(db, Patient, identifier)
    for k, v in data.model_dump().items():
        setattr(row, k, v)
    try:
        audit(db, user.id, "patient_edited", row.id, f"Updated {row.name}")
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Patient ID already exists")
    return serialize(row)

@router.get("/dashboard")
def dashboard(user=Depends(reader), db=Depends(get_db)):
    today = now().replace(hour=0, minute=0, second=0, microsecond=0)
    real = (func.coalesce(Examination.options['demo_mode'].as_boolean(), False) == False,
            func.coalesce(Examination.options['synthetic_test'].as_boolean(), False) == False,
            func.coalesce(Examination.options['legacy_import'].as_boolean(), False) == False)
    counts = dict(db.execute(select(Examination.kind, func.count()).where(*real).group_by(Examination.kind)).all())
    return {'patients': db.scalar(select(func.count(Patient.id))), 'total_studies': sum(counts.values()),
            'counts': {k: counts.get(k, 0) for k in ['fracture', 'chest_xray', 'mri']},
            'ai_completed': db.scalar(select(func.count()).select_from(AnalysisResult).join(Examination).where(*real, AnalysisResult.inference_executed == True)),
            'today_studies': db.scalar(select(func.count()).select_from(Examination).where(*real, Examination.created_at >= today)),
            'demo_studies': db.scalar(select(func.count()).select_from(Examination)) - sum(counts.values()),
            'recent_studies': [exam_dict(db, e) for e in db.scalars(select(Examination).where(*real).order_by(Examination.created_at.desc()).limit(8))]}

@router.post("/examinations", status_code=201)
async def upload_examination(
    request: Request,
    patient_id: int = Form(...),
    kind: Literal["fracture", "chest_xray", "mri"] = Form(...),
    options: str = Form("{}", max_length=8000),
    files: list[UploadFile] = File(...),
    user=Depends(writer),
    db=Depends(get_db)
):
    patient = require(db, Patient, patient_id)
    if patient.archived:
        raise HTTPException(400, "Patient is archived; unarchive to add examinations")
    
    # Validation per module
    if kind in {"fracture", "chest_xray"} and len(files) != 1:
        raise HTTPException(400, f"{kind.replace('_', ' ').title()} accepts exactly ONE image file")
    if kind == "mri" and len(files) < 1:
        raise HTTPException(400, "Brain MRI requires at least one NIfTI volume or DICOM archive")

    try:
        opts = json.loads(options) if options else {}
    except Exception:
        raise HTTPException(400, 'Upload options must be valid JSON')
    if not isinstance(opts, dict):
        raise HTTPException(400, 'Upload options must be an object')
    if opts.get('demo_mode'):
        raise HTTPException(400, 'Synthetic medical predictions are disabled')
    opts = {k: opts[k] for k in ['run_model', 'target_class', 'synthetic_test'] if k in opts}

    if patient.name.startswith('DEMO - ') or any('synthetic' in (f.filename or '').lower() for f in files):
        opts['synthetic_test'] = True
    identifier = uid()
    directory = request.app.state.settings.storage_dir / "uploads" / identifier
    try:
        records = await save_uploads(files, directory, kind, request.app.state.settings.max_upload_mb * 1024**2)
        for record in records:
            record['path'] = owned_path(request.app.state.settings.storage_dir, record['path']).relative_to(request.app.state.settings.storage_dir.resolve()).as_posix()
    except Exception as exc:
        shutil.rmtree(directory, ignore_errors=True)
        raise HTTPException(400, str(exc) if isinstance(exc, ValueError) else 'Upload could not be saved')

    row = Examination(
        id=identifier,
        patient_id=patient.id,
        kind=kind,
        files=records,
        options=opts,
        created_by=user.id
    )
    try:
        db.add(row)
        audit(db, user.id, "study_uploaded", row.id, f"Uploaded {len(records)} file(s) for {kind}")
        db.commit()
    except Exception:
        shutil.rmtree(directory, ignore_errors=True)
        raise

    if await request.is_disconnected():
        db.delete(row)
        db.commit()
        shutil.rmtree(directory, ignore_errors=True)
        raise HTTPException(499, "Upload cancelled")

    # Auto-queue processing job
    request.app.state.jobs.submit(
        identifier,
        user.id,
        run_model=opts.get("run_model", True),
        target_class=opts.get("target_class", ""),
        demo_mode=opts.get("demo_mode", False)
    )

    return exam_dict(db, row, True)

@router.get("/examinations")
def list_examinations(
    q: str = Query("", max_length=150),
    kind: str = "",
    status: str = "",
    patient_id: int | None = None,
    order: Literal["newest", "oldest"] = "newest",
    date_from: date | None = None,
    date_to: date | None = None,
    include_demo: bool = False,
    offset: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=200),
    _=Depends(reader),
    db=Depends(get_db)
):
    stmt = select(Examination).join(Patient)
    if not include_demo:
        stmt = stmt.where(func.coalesce(Examination.options['demo_mode'].as_boolean(), False) == False,
                          func.coalesce(Examination.options['synthetic_test'].as_boolean(), False) == False,
            func.coalesce(Examination.options['legacy_import'].as_boolean(), False) == False)
    if date_from:
        stmt = stmt.where(Examination.created_at >= datetime.combine(date_from, datetime.min.time()))
    if date_to:
        stmt = stmt.where(Examination.created_at < datetime.combine(date_to + timedelta(days=1), datetime.min.time()))
    if q:
        stmt = stmt.where(or_(Patient.name.icontains(q), Patient.patient_id.icontains(q), Examination.id.icontains(q)))
    if kind:
        stmt = stmt.where(Examination.kind == kind)
    if status:
        stmt = stmt.where(Examination.status == status)
    if patient_id is not None:
        stmt = stmt.where(Examination.patient_id == patient_id)

    total = db.scalar(select(func.count()).select_from(stmt.subquery()))
    stmt = stmt.order_by(Examination.created_at.desc() if order == "newest" else Examination.created_at.asc())
    return {
        "items": [exam_dict(db, e) for e in db.scalars(stmt.offset(offset).limit(limit))],
        "total": total
    }

@router.get("/examinations/{identifier}")
def get_examination(identifier: str, _=Depends(reader), db=Depends(get_db)):
    return exam_dict(db, require(db, Examination, identifier), True)

@router.post("/examinations/{identifier}/run", status_code=202)
def run_examination(identifier: str, data: RunIn, request: Request, user=Depends(writer), db=Depends(get_db)):
    exam = require(db, Examination, identifier)
    if identifier in request.app.state.jobs.pending:
        raise HTTPException(409, 'Study is already processing')
    if exam.options.get('demo_mode') or exam.options.get('legacy_import'):
        raise HTTPException(400, 'Legacy demo studies cannot be analyzed; upload original source files')
    if exam.kind == 'mri':
        if not data.series_ids:
            raise HTTPException(400, 'Select validated MRI series before reconstruction')
        exam.options = {**exam.options, 'series_ids': data.series_ids, 'modality_map': data.modality_map,
                        'preprocessed_confirmed': data.preprocessed_confirmed}
        db.commit()
    request.app.state.jobs.submit(
        identifier,
        user.id,
        run_model=data.run_model,
        target_class=data.target_class,
        demo_mode=exam.options.get("demo_mode", False)
    )
    return {"id": identifier, "status": "QUEUED"}

@router.post('/examinations/{identifier}/cancel')
def cancel_examination(identifier: str, request: Request, user=Depends(writer), db=Depends(get_db)):
    row = require(db, Examination, identifier)
    if row.status not in {'UPLOADED', 'QUEUED', 'PROCESSING', 'AWAITING_SELECTION'}:
        raise HTTPException(409, 'Study is no longer processing')
    request.app.state.jobs.cancel(identifier)
    return {'status': 'CANCELLED'}

@router.delete("/examinations/{identifier}")
def delete_examination(identifier: str, request: Request, user=Depends(admin), db=Depends(get_db)):
    row = require(db, Examination, identifier)
    if identifier in request.app.state.jobs.pending or row.status in {"QUEUED", "PROCESSING"}:
        raise HTTPException(409, "Wait for current processing to complete before deleting study")
    
    reports = list(db.scalars(select(Report).where(Report.examination_id == identifier)))
    paths = [r.path for r in reports]
    db.delete(row)
    audit(db, user.id, "examination_deleted", identifier, f"Deleted study {identifier}")
    db.commit()

    root = request.app.state.settings.storage_dir
    for parent in ["uploads", "processed"]:
        shutil.rmtree(owned_path(root, f"{parent}/{identifier}"), ignore_errors=True)
    for path in paths:
        owned_path(root, path).unlink(missing_ok=True)
    return {"ok": True}

@router.get("/examinations/{identifier}/assets/{key}")
def get_asset(identifier: str, key: str, request: Request, _=Depends(reader), db=Depends(get_db)):
    exam = require(db, Examination, identifier)
    if exam.options.get('demo_mode') or exam.options.get('legacy_import'):
        raise HTTPException(410, 'Legacy synthetic assets are disabled; re-upload source files')
    result = require(db, AnalysisResult, identifier)
    if key not in result.assets:
        raise HTTPException(404, f"Asset '{key}' not available for this study")
    path = owned_path(request.app.state.settings.storage_dir, result.assets[key])
    if not path.is_file():
        raise HTTPException(404, "Asset file missing from disk")
    media_type = {'.json': 'application/json', '.png': 'image/png', '.npy': 'application/octet-stream', '.gz': 'application/gzip'}.get(path.suffix, 'application/octet-stream')
    return FileResponse(path, media_type=media_type, headers={"Cache-Control": "no-store"})

@router.get("/examinations/{identifier}/mri/slice")
def get_mri_slice(
    identifier: str,
    request: Request,
    plane: Literal["axial", "coronal", "sagittal"] = "axial",
    index: int = Query(0, ge=0),
    modality: str = "flair",
    overlay: bool = False,
    mode: Literal["mri", "mask"] = "mri",
    opacity: float = Query(0.45, ge=0, le=1),
    window: float = Query(1.0, ge=0.05, le=5.0),
    level: float = Query(0.5, ge=0, le=1.0),
    _=Depends(reader),
    db=Depends(get_db)
):
    row = require(db, Examination, identifier)
    result = require(db, AnalysisResult, identifier)
    if row.options.get("demo_mode") or row.options.get("legacy_import"):
        raise HTTPException(410, "Legacy synthetic assets are disabled")
    if row.kind != "mri":
        raise HTTPException(400, "Study is not an MRI examination")
    
    from ..services.mri import slice_png
    try:
        content = slice_png(
            request.app.state.settings.storage_dir,
            result.assets,
            modality,
            plane,
            index,
            overlay,
            opacity,
            window,
            level,
            mode
        )
    except Exception as exc:
        raise HTTPException(400, str(exc))
    return Response(content, media_type="image/png", headers={"Cache-Control": "no-store"})

@router.post("/examinations/{identifier}/reports", status_code=201)
def create_report(identifier: str, request: Request, user=Depends(writer), db=Depends(get_db)):
    row = require(db, Examination, identifier)
    if row.options.get("demo_mode") or row.options.get("legacy_import"):
        raise HTTPException(400, "Regenerate this legacy demonstration from source data first")
    if row.status not in {"COMPLETED", "FAILED"}:
        raise HTTPException(409, "Analysis must finish before generating report")
    
    from ..services.reports import build_report
    report_id = uid()
    relative = f"reports/{report_id}.pdf"
    path = owned_path(request.app.state.settings.storage_dir, relative)
    
    settings_obj = db.get(AppSetting, "general")
    settings_dict = settings_obj.value if settings_obj else {}

    patient = require(db, Patient, row.patient_id)
    result = db.get(AnalysisResult, identifier)
    build_report(path, patient, row, result, request.app.state.settings.storage_dir, settings_dict)

    report = Report(
        id=report_id,
        examination_id=identifier,
        path=relative,
        sha256=digest(path),
        generated_by=user.id
    )
    db.add(report)
    audit(db, user.id, "report_generated", report.id, f"Generated PDF report for {identifier}")
    db.commit()
    return {k: v for k, v in serialize(report).items() if k != "path"}

@router.get("/reports")
def list_reports(_=Depends(reader), db=Depends(get_db)):
    return [
        {
            **{k: v for k, v in serialize(r).items() if k != "path"},
            "examination": exam_dict(db, db.get(Examination, r.examination_id))
        }
        for r in db.scalars(select(Report).order_by(Report.created_at.desc()).limit(200))
    ]

@router.get("/reports/{identifier}/pdf")
def get_report_pdf(identifier: str, request: Request, download: bool = False, user=Depends(reader), db=Depends(get_db)):
    row = require(db, Report, identifier)
    exam = require(db, Examination, row.examination_id)
    if exam.options.get('demo_mode') or exam.options.get('legacy_import'):
        raise HTTPException(410, 'Legacy synthetic reports are disabled; re-upload source files')
    path = owned_path(request.app.state.settings.storage_dir, row.path)
    if not path.is_file():
        raise HTTPException(404, "Report PDF file not found. Please regenerate.")
    audit(db, user.id, "report_downloaded" if download else "report_previewed", row.id)
    db.commit()
    return FileResponse(
        path,
        media_type="application/pdf",
        filename=f"MedAI-Report-{identifier[:8]}.pdf",
        content_disposition_type="attachment" if download else "inline",
        headers={"Cache-Control": "no-store"}
    )

@router.get("/models")
def get_models(request: Request, user=Depends(reader)):
    return request.app.state.registry.status()

@router.post("/models/{kind}/verify")
def verify_model(kind: Literal["fracture", "chest_xray", "mri"], request: Request, user=Depends(admin), db=Depends(get_db)):
    result = request.app.state.registry.verify(kind)
    existing = db.get(ModelMetadata, kind)
    if existing:
        existing.details, existing.checked_at = result, now()
    else:
        db.add(ModelMetadata(kind=kind, details=result))
    audit(db, user.id, "model_verified", kind, result.get("status", "UNAVAILABLE"))
    db.commit()
    return result

@router.get("/audit")
def get_audit_logs(
    action: str = "",
    offset: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=200),
    _=Depends(admin),
    db=Depends(get_db)
):
    stmt = select(AuditLog)
    if action:
        stmt = stmt.where(AuditLog.action == action)
    total = db.scalar(select(func.count()).select_from(stmt.subquery()))
    return {
        "items": [serialize(x) for x in db.scalars(stmt.order_by(AuditLog.id.desc()).offset(offset).limit(limit))],
        "total": total
    }

@router.get("/settings")
def get_settings_api(_=Depends(reader), db=Depends(get_db)):
    row = db.get(AppSetting, "general")
    return row.value if row else {
        "institution_name": "MedAI Academic & Research Workstation",
        "report_footer": "For academic and research demonstration only. Not for autonomous clinical diagnosis."
    }

@router.put("/settings")
def update_settings(data: SettingsIn, user=Depends(admin), db=Depends(get_db)):
    row = db.get(AppSetting, "general")
    if row:
        row.value = data.model_dump()
    else:
        db.add(AppSetting(key="general", value=data.model_dump()))
    audit(db, user.id, "settings_updated", "general")
    db.commit()
    return data


# Raster preview of the actual generated PDF works in embedded browsers as well.
_pdf_lock = __import__('threading').Lock()


def report_path(identifier, request, db):
    row = require(db, Report, identifier)
    exam = require(db, Examination, row.examination_id)
    if exam.options.get('demo_mode') or exam.options.get('legacy_import'):
        raise HTTPException(410, 'Legacy demonstration reports require regeneration')
    path = owned_path(request.app.state.settings.storage_dir, row.path)
    if not path.is_file():
        raise HTTPException(404, 'Report file is missing; regenerate the report')
    return path


@router.get('/reports/{identifier}/preview')
def preview_report(identifier: str, request: Request, _=Depends(reader), db=Depends(get_db)):
    import pypdfium2 as pdfium
    from fastapi.responses import HTMLResponse
    from html import escape
    path = report_path(identifier, request, db)
    with _pdf_lock:
        with pdfium.PdfDocument(path) as pdf:
            pages = len(pdf)
    report_id = escape(identifier, quote=True)
    images = ''.join(f'<figure><img src="/api/reports/{report_id}/pages/{i}" alt="PDF report page {i+1}" loading="lazy"><figcaption>Page {i+1} / {pages}</figcaption></figure>' for i in range(min(pages, 20)))
    return HTMLResponse(f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>MedAI PDF report preview</title><style>
    body{{margin:0;background:#0a1521;color:#d6e8f4;font:13px system-ui}}header{{position:sticky;top:0;padding:17px 24px;background:#102537;border-bottom:1px solid #284359;display:flex;gap:20px;align-items:center}}header strong{{font-size:16px}}a{{color:#71c8ff;text-decoration:none}}a.download{{margin-left:auto;background:#087ef0;color:white;padding:9px 15px;border-radius:4px}}main{{max-width:880px;margin:25px auto}}figure{{margin:0 12px 26px}}img{{width:100%;display:block;box-shadow:0 2px 20px #0006}}figcaption{{text-align:center;padding:10px;color:#7898ad}}small{{color:#84a8c0}}@media(max-width:600px){{header small{{display:none}}}}
    </style></head><body><header><strong>MedAI / PDF report</strong><small>Rendered from the stored PDF Â· {pages} pages</small><a href="/reports">All reports</a><a class="download" href="/api/reports/{report_id}/pdf?download=true">Download PDF</a></header><main>{images}</main></body></html>''', headers={'Cache-Control':'no-store'})


@router.get('/reports/{identifier}/pages/{page_index}')
def preview_report_page(identifier: str, page_index: int, request: Request, _=Depends(reader), db=Depends(get_db)):
    import io
    import pypdfium2 as pdfium
    path = report_path(identifier, request, db)
    with _pdf_lock:
        with pdfium.PdfDocument(path) as pdf:
            if not 0 <= page_index < min(len(pdf), 20):
                raise HTTPException(404, 'Report page not found')
            page = pdf[page_index]
            bitmap = page.render(scale=1.7)
            image = bitmap.to_pil()
            buffer = io.BytesIO()
            image.save(buffer, 'PNG')
            image.close(); bitmap.close(); page.close()
    return Response(buffer.getvalue(), media_type='image/png', headers={'Cache-Control':'no-store'})
