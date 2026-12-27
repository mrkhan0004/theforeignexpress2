"""The Foreign Express — Production FastAPI Backend (PostgreSQL / MySQL / SQLite).

Run locally or on VPS/cPanel:
  uvicorn backend.main:app --host 0.0.0.0 --port 8000
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import time
from typing import Any, List, Optional

import bcrypt
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from sqlalchemy import BigInteger, Column, ForeignKey, Integer, String, Text, create_engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./theforeignexpress.db")
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "admin@theforeignexpress.com").strip().lower()
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "")
PERMISSION_PASSWORD = os.getenv("PERMISSION_PASSWORD", "")
JWT_SECRET = os.getenv("JWT_SECRET", "dev-only-change-in-production")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "")
ALLOWED_ORIGINS = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "*").split(",") if o.strip()]

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=connect_args, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(160), nullable=False)
    email = Column(String(190), unique=True, nullable=False, index=True)
    phone = Column(String(40), default="")
    password_hash = Column(String(255), nullable=False)
    country = Column(String(80), default="")
    band = Column(String(32), default="")
    target_band = Column(String(32), default="")
    plan = Column(String(64), default="free")
    created_at = Column(BigInteger, nullable=False)


class IeltsAccess(Base):
    __tablename__ = "ielts_access"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    unlocked = Column(Integer, default=0, nullable=False)
    collections_json = Column(Text, default="[]", nullable=False)
    skills_json = Column(Text, default="[]", nullable=False)
    tests_json = Column(Text, default="[]", nullable=False)
    unlocked_by = Column(String(120), nullable=True)
    updated_at = Column(BigInteger, nullable=False)


class Lead(Base):
    __tablename__ = "leads"
    id = Column(Integer, primary_key=True, index=True)
    source = Column(String(120), nullable=False)
    name = Column(String(160), nullable=False)
    email = Column(String(190), nullable=False)
    phone = Column(String(40), default="")
    country = Column(String(80), default="")
    band = Column(String(32), default="")
    message = Column(Text, default="")
    status = Column(String(40), default="New", nullable=False)
    owner = Column(String(80), default="Unassigned", nullable=False)
    created_at = Column(BigInteger, nullable=False)


class Payment(Base):
    __tablename__ = "payments"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    razorpay_order_id = Column(String(120), nullable=False)
    razorpay_payment_id = Column(String(120), unique=True, nullable=False)
    razorpay_signature = Column(String(255), nullable=False)
    amount_paise = Column(Integer, nullable=False)
    currency = Column(String(12), default="INR", nullable=False)
    status = Column(String(32), default="verified", nullable=False)
    verified_at = Column(BigInteger, nullable=False)


class TestResult(Base):
    __tablename__ = "test_results"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True)
    user_email = Column(String(190), nullable=False)
    test_id = Column(String(64), nullable=False)
    test_name = Column(String(200), nullable=False)
    band = Column(String(24), nullable=False)
    detail = Column(Text, default="")
    created_at = Column(BigInteger, nullable=False)


class StudentStory(Base):
    __tablename__ = "student_stories"
    id = Column(Integer, primary_key=True, index=True)
    initials = Column(String(8), nullable=False)
    name = Column(String(160), nullable=False)
    result_summary = Column(String(220), nullable=False)
    quote = Column(Text, nullable=False)
    updated_at = Column(BigInteger, nullable=False)


Base.metadata.create_all(bind=engine)

app = FastAPI(title="The Foreign Express API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def now_ms() -> int:
    return int(time.time() * 1000)


def hash_password(raw: str) -> str:
    return bcrypt.hashpw(raw.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(raw: str, hashed: str) -> bool:
    return bcrypt.checkpw(raw.encode("utf-8"), hashed.encode("utf-8"))


def sign_token(payload: dict[str, Any], ttl_sec: int = 86400 * 7) -> str:
    body = dict(payload, exp=int(time.time()) + ttl_sec)
    raw = base64.urlsafe_b64encode(json.dumps(body).encode("utf-8")).decode("ascii").rstrip("=")
    sig = hmac.new(JWT_SECRET.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{raw}.{sig}"


def verify_token(token: str) -> dict[str, Any]:
    if "." not in token:
        raise HTTPException(status_code=401, detail="Invalid token")
    raw, sig = token.split(".", 1)
    expected = hmac.new(JWT_SECRET.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, expected):
        raise HTTPException(status_code=401, detail="Invalid signature")
    pad = "=" * (-len(raw) % 4)
    data = json.loads(base64.urlsafe_b64decode(raw + pad).decode("utf-8"))
    if int(data.get("exp", 0)) < int(time.time()):
        raise HTTPException(status_code=401, detail="Token expired")
    return data


def current_actor(authorization: Optional[str] = Header(default=None)) -> dict[str, Any]:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    return verify_token(authorization.split(" ", 1)[1].strip())


def require_admin(actor: dict[str, Any] = Depends(current_actor)) -> dict[str, Any]:
    if actor.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin role required")
    return actor


def serialize_user(u: User, acc: Optional[IeltsAccess]) -> dict[str, Any]:
    return {
        "id": u.id,
        "name": u.name,
        "email": u.email,
        "phone": u.phone,
        "country": u.country,
        "band": u.band,
        "target": u.target_band,
        "plan": u.plan,
        "ieltsUnlocked": bool(acc and acc.unlocked),
        "ieltsPermissions": {
            "collections": json.loads(acc.collections_json) if acc else [],
            "skills": json.loads(acc.skills_json) if acc else [],
            "tests": json.loads(acc.tests_json) if acc else [],
        },
        "ieltsUnlockedBy": acc.unlocked_by if acc else None,
        "ieltsUnlockedAt": acc.updated_at if (acc and acc.unlocked) else None,
        "created": u.created_at,
    }


class RegisterIn(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: str = ""
    country: str = ""
    band: str = ""
    target: str = ""


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class AccessUpdateIn(BaseModel):
    email: EmailStr
    permission_password: str
    collections: List[str] = []
    skills: List[str] = []
    tests: List[str] = []


class LeadIn(BaseModel):
    source: str = "Homepage Enquiry"
    name: str
    email: EmailStr
    phone: str = ""
    country: str = ""
    band: str = ""
    message: str = ""


class RazorpayVerifyIn(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    amount_paise: int = 149900


class ResultIn(BaseModel):
    test_id: str
    test_name: str
    band: str
    detail: str = ""


class StoryIn(BaseModel):
    initials: str = ""
    name: str
    result_summary: str
    quote: str


@app.get("/")
@app.get("/health")
@app.get("/api/health")
def health():
    return {"ok": True, "service": "theforeignexpress-api"}


@app.post("/api/auth/register")
def register(body: RegisterIn, db: Session = Depends(get_db)):
    email = body.email.strip().lower()
    if db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=409, detail="Email already registered")
    ts = now_ms()
    u = User(
        name=body.name.strip(),
        email=email,
        phone=body.phone.strip(),
        password_hash=hash_password(body.password),
        country=body.country.strip(),
        band=body.band.strip(),
        target_band=body.target.strip(),
        plan="free",
        created_at=ts,
    )
    db.add(u)
    db.flush()
    acc = IeltsAccess(user_id=u.id, unlocked=0, collections_json="[]", skills_json="[]", tests_json="[]", updated_at=ts)
    db.add(acc)
    db.commit()
    db.refresh(u)
    db.refresh(acc)
    token = sign_token({"role": "student", "sub": u.email, "uid": u.id})
    return {"ok": True, "token": token, "user": serialize_user(u, acc)}


@app.post("/api/auth/login")
def login(body: LoginIn, db: Session = Depends(get_db)):
    email = body.email.strip().lower()
    u = db.query(User).filter(User.email == email).first()
    if not u or not verify_password(body.password, u.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    acc = db.query(IeltsAccess).filter(IeltsAccess.user_id == u.id).first()
    token = sign_token({"role": "student", "sub": u.email, "uid": u.id})
    return {"ok": True, "token": token, "user": serialize_user(u, acc)}


@app.get("/api/auth/me")
def get_me(actor: dict[str, Any] = Depends(current_actor), db: Session = Depends(get_db)):
    if actor.get("role") == "admin":
        return {"ok": True, "role": "admin", "email": actor.get("sub")}
    u = db.query(User).filter(User.id == actor.get("uid")).first()
    if not u:
        raise HTTPException(status_code=404, detail="User not found")
    acc = db.query(IeltsAccess).filter(IeltsAccess.user_id == u.id).first()
    return {"ok": True, "role": "student", "user": serialize_user(u, acc)}


@app.post("/api/admin/login")
def admin_login(body: LoginIn):
    if not ADMIN_PASSWORD:
        raise HTTPException(status_code=503, detail="ADMIN_PASSWORD is not configured in environment")
    if body.email.strip().lower() != ADMIN_EMAIL or not hmac.compare_digest(body.password, ADMIN_PASSWORD):
        raise HTTPException(status_code=401, detail="Invalid admin credentials")
    return {"ok": True, "token": sign_token({"role": "admin", "sub": ADMIN_EMAIL})}


@app.get("/api/admin/users")
def admin_users(_: dict[str, Any] = Depends(require_admin), db: Session = Depends(get_db)):
    rows = db.query(User).order_by(User.created_at.desc()).all()
    out = []
    for u in rows:
        acc = db.query(IeltsAccess).filter(IeltsAccess.user_id == u.id).first()
        out.append(serialize_user(u, acc))
    return {"ok": True, "users": out}


@app.post("/api/admin/access")
def admin_set_access(body: AccessUpdateIn, _: dict[str, Any] = Depends(require_admin), db: Session = Depends(get_db)):
    if not PERMISSION_PASSWORD or not hmac.compare_digest(body.permission_password.strip(), PERMISSION_PASSWORD):
        raise HTTPException(status_code=403, detail="Invalid permission password")
    u = db.query(User).filter(User.email == body.email.strip().lower()).first()
    if not u:
        raise HTTPException(status_code=404, detail="Student not found")
    active = int((len(body.collections) > 0 and len(body.skills) > 0) or len(body.tests) > 0)
    ts = now_ms()
    acc = db.query(IeltsAccess).filter(IeltsAccess.user_id == u.id).first()
    if not acc:
        acc = IeltsAccess(user_id=u.id, updated_at=ts)
        db.add(acc)
    acc.unlocked = active
    acc.collections_json = json.dumps(body.collections)
    acc.skills_json = json.dumps(body.skills)
    acc.tests_json = json.dumps([t.strip() for t in body.tests if t.strip()])
    acc.unlocked_by = "Admin (Granular)" if active else None
    acc.updated_at = ts
    u.plan = "IELTS Enrolled (Custom)" if active else "free"
    db.commit()
    db.refresh(acc)
    return {"ok": True, "user": serialize_user(u, acc)}


@app.post("/api/leads")
def create_lead(body: LeadIn, db: Session = Depends(get_db)):
    lead = Lead(
        source=body.source,
        name=body.name.strip(),
        email=body.email.strip().lower(),
        phone=body.phone.strip(),
        country=body.country.strip(),
        band=body.band.strip(),
        message=body.message.strip(),
        status="New",
        owner="Unassigned",
        created_at=now_ms(),
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return {"ok": True, "id": lead.id}


@app.get("/api/admin/leads")
def admin_leads(_: dict[str, Any] = Depends(require_admin), db: Session = Depends(get_db)):
    rows = db.query(Lead).order_by(Lead.created_at.desc()).all()
    return {"ok": True, "leads": [
        {"id": l.id, "source": l.source, "name": l.name, "email": l.email, "phone": l.phone,
         "country": l.country, "band": l.band, "message": l.message, "status": l.status, "owner": l.owner, "created": l.created_at}
        for l in rows
    ]}


@app.post("/api/payments/verify")
def verify_razorpay_payment(body: RazorpayVerifyIn, actor: dict[str, Any] = Depends(current_actor), db: Session = Depends(get_db)):
    if not RAZORPAY_KEY_SECRET:
        raise HTTPException(status_code=503, detail="RAZORPAY_KEY_SECRET is not configured on backend")
    if actor.get("role") != "student":
        raise HTTPException(status_code=403, detail="Student session required")
    msg = f"{body.razorpay_order_id}|{body.razorpay_payment_id}".encode("utf-8")
    expected_sig = hmac.new(RAZORPAY_KEY_SECRET.encode("utf-8"), msg, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected_sig, body.razorpay_signature):
        raise HTTPException(status_code=400, detail="Invalid Razorpay payment signature")

    u = db.query(User).filter(User.id == actor["uid"]).first()
    if not u:
        raise HTTPException(status_code=404, detail="User not found")
    ts = now_ms()
    pay = Payment(
        user_id=u.id,
        razorpay_order_id=body.razorpay_order_id,
        razorpay_payment_id=body.razorpay_payment_id,
        razorpay_signature=body.razorpay_signature,
        amount_paise=body.amount_paise,
        currency="INR",
        status="verified",
        verified_at=ts,
    )
    db.add(pay)
    acc = db.query(IeltsAccess).filter(IeltsAccess.user_id == u.id).first()
    if not acc:
        acc = IeltsAccess(user_id=u.id, updated_at=ts)
        db.add(acc)
    acc.unlocked = 1
    acc.collections_json = json.dumps(["express", "cambridge", "actual"])
    acc.skills_json = json.dumps(["li", "rd", "wr", "sp", "full"])
    acc.tests_json = "[]"
    acc.unlocked_by = "Razorpay Verified"
    acc.updated_at = ts
    u.plan = "IELTS Pro (Verified)"
    db.commit()
    return {"ok": True, "user": serialize_user(u, acc)}


@app.post("/api/results")
def save_result(body: ResultIn, actor: dict[str, Any] = Depends(current_actor), db: Session = Depends(get_db)):
    r = TestResult(
        user_id=actor.get("uid"),
        user_email=actor.get("sub", "guest"),
        test_id=body.test_id,
        test_name=body.test_name,
        band=body.band,
        detail=body.detail,
        created_at=now_ms(),
    )
    db.add(r)
    db.commit()
    db.refresh(r)
    return {"ok": True, "id": r.id}


@app.get("/api/results")
def list_results(actor: dict[str, Any] = Depends(current_actor), db: Session = Depends(get_db)):
    q = db.query(TestResult)
    if actor.get("role") != "admin":
        q = q.filter(TestResult.user_email == actor.get("sub"))
    rows = q.order_by(TestResult.created_at.desc()).all()
    return {"ok": True, "results": [
        {"id": r.id, "user": r.user_email, "test": r.test_id, "name": r.test_name, "band": r.band, "detail": r.detail, "created": r.created_at}
        for r in rows
    ]}


@app.get("/api/stories")
def get_stories(db: Session = Depends(get_db)):
    rows = db.query(StudentStory).order_by(StudentStory.updated_at.desc()).all()
    return {"ok": True, "stories": [
        {"id": s.id, "i": s.initials, "n": s.name, "r": s.result_summary, "t": s.quote}
        for s in rows
    ]}


@app.post("/api/admin/stories")
def add_story(body: StoryIn, _: dict[str, Any] = Depends(require_admin), db: Session = Depends(get_db)):
    initials = body.initials.strip() or "".join(w[0] for w in body.name.split()[:2]).upper()
    s = StudentStory(initials=initials, name=body.name.strip(), result_summary=body.result_summary.strip(), quote=body.quote.strip(), updated_at=now_ms())
    db.add(s)
    db.commit()
    db.refresh(s)
    return {"ok": True, "id": s.id}
