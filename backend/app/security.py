import hashlib
import hmac
import secrets
from datetime import timedelta
from fastapi import Depends, HTTPException, Request, Response
from sqlalchemy import select
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from .database import get_db
from .models import User, UserSession, now

hasher = PasswordHasher()
_dummy_hash = hasher.hash("dummy_for_constant_time_comparison")

def hash_password(password: str) -> str:
    return hasher.hash(password)

def verify_password(plain: str, hashed: str) -> bool:
    try:
        return hasher.verify(hashed, plain)
    except (VerifyMismatchError, Exception):
        return False

def token_hash(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()

def new_session(db, user: User, settings):
    token = secrets.token_urlsafe(32)
    csrf = secrets.token_urlsafe(24)
    session = UserSession(
        token_hash=token_hash(token),
        user_id=user.id,
        csrf_token=csrf,
        expires_at=now() + timedelta(hours=settings.session_hours)
    )
    db.add(session)
    return token, session

def public_user(user: User):
    return {
        "id": user.id,
        "username": user.username,
        "display_name": user.display_name,
        "role": user.role,
        "active": user.active,
        "created_at": user.created_at.isoformat() + "Z" if user.created_at else None
    }

def get_token_from_request(request: Request) -> str | None:
    # Check Bearer token first
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        return auth_header[7:].strip()
    # Check cookie
    return request.cookies.get("medai_session")

def principal(request: Request, db=Depends(get_db)):
    token = get_token_from_request(request)
    if not token:
        raise HTTPException(status_code=401, detail="Authentication required")
    hashed = token_hash(token)
    session = db.get(UserSession, hashed)
    if not session or session.expires_at < now():
        if session:
            db.delete(session)
            db.commit()
        raise HTTPException(status_code=401, detail="Session expired or invalid. Please log in.")
    if request.method not in {'GET', 'HEAD', 'OPTIONS'} and not request.headers.get('Authorization', '').startswith('Bearer '):
        if not hmac.compare_digest(request.headers.get('X-CSRF-Token', ''), session.csrf_token):
            raise HTTPException(403, 'CSRF token required for cookie-authenticated changes')
    user = db.get(User, session.user_id)
    if not user or not user.active:
        raise HTTPException(status_code=401, detail="User account is inactive or disabled")
    return user, session

def reader(identity=Depends(principal)):
    return identity[0]

def writer(identity=Depends(principal)):
    user = identity[0]
    if user.role not in {"ADMIN", "CLINICIAN"}:
        raise HTTPException(status_code=403, detail="Permission denied")
    return user

def admin(identity=Depends(principal)):
    user = identity[0]
    if user.role != "ADMIN":
        raise HTTPException(status_code=403, detail="Administrator privileges required")
    return user
