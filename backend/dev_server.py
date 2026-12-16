"""Zero-dependency local Python 3 API server (sqlite3 + bcrypt) matching backend/main.py routes.

Used for local testing when FastAPI/uvicorn is not yet installed:
  ADMIN_PASSWORD=... PERMISSION_PASSWORD=... python3 backend/dev_server.py
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import sqlite3
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Optional

import bcrypt

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.getenv("SQLITE_PATH", str(BASE_DIR / "theforeignexpress.db")))
SCHEMA_PATH = BASE_DIR / "schema.sql"
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "admin@theforeignexpress.com").strip().lower()
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "")
PERMISSION_PASSWORD = os.getenv("PERMISSION_PASSWORD", "")
JWT_SECRET = os.getenv("JWT_SECRET", "dev-only-change-in-production")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "")


def init_db() -> sqlite3.Connection:
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))
    conn.commit()
    return conn


DB = init_db()


def now_ms() -> int:
    return int(time.time() * 1000)


def sign_token(payload: dict[str, Any], ttl_sec: int = 86400 * 7) -> str:
    body = dict(payload, exp=int(time.time()) + ttl_sec)
    raw = base64.urlsafe_b64encode(json.dumps(body).encode("utf-8")).decode("ascii").rstrip("=")
    sig = hmac.new(JWT_SECRET.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{raw}.{sig}"


def verify_token(token: str) -> Optional[dict[str, Any]]:
    if "." not in token:
        return None
    raw, sig = token.split(".", 1)
    expected = hmac.new(JWT_SECRET.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, expected):
        return None
    pad = "=" * (-len(raw) % 4)
    data = json.loads(base64.urlsafe_b64decode(raw + pad).decode("utf-8"))
    if int(data.get("exp", 0)) < int(time.time()):
        return None
    return data


def serialize_user(u: sqlite3.Row, acc: Optional[sqlite3.Row]) -> dict[str, Any]:
    return {
        "id": u["id"],
        "name": u["name"],
        "email": u["email"],
        "phone": u["phone"],
        "country": u["country"],
        "band": u["band"],
        "target": u["target_band"],
        "plan": u["plan"],
        "ieltsUnlocked": bool(acc and acc["unlocked"]),
        "ieltsPermissions": {
            "collections": json.loads(acc["collections_json"]) if acc else [],
            "skills": json.loads(acc["skills_json"]) if acc else [],
            "tests": json.loads(acc["tests_json"]) if acc else [],
        },
        "ieltsUnlockedBy": acc["unlocked_by"] if acc else None,
        "ieltsUnlockedAt": acc["updated_at"] if (acc and acc["unlocked"]) else None,
        "created": u["created_at"],
    }


class ApiHandler(BaseHTTPRequestHandler):
    def _send(self, code: int, data: dict[str, Any]) -> None:
        raw = json.dumps(data).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _body(self) -> dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0"))
        return json.loads(self.rfile.read(length).decode("utf-8") or "{}") if length else {}

    def _actor(self) -> Optional[dict[str, Any]]:
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return None
        return verify_token(auth.split(" ", 1)[1].strip())

    def do_OPTIONS(self) -> None:
        self._send(200, {"ok": True})

    def do_GET(self) -> None:
        if self.path == "/api/health":
            self._send(200, {"ok": True, "service": "theforeignexpress-dev-api"})
        elif self.path == "/api/auth/me":
            actor = self._actor()
            if not actor:
                self._send(401, {"detail": "Authentication required"}); return
            if actor.get("role") == "admin":
                self._send(200, {"ok": True, "role": "admin", "email": actor.get("sub")}); return
            u = DB.execute("SELECT * FROM users WHERE id=?", (actor["uid"],)).fetchone()
            if not u:
                self._send(404, {"detail": "User not found"}); return
            acc = DB.execute("SELECT * FROM ielts_access WHERE user_id=?", (u["id"],)).fetchone()
            self._send(200, {"ok": True, "role": "student", "user": serialize_user(u, acc)})
        elif self.path == "/api/admin/users":
            actor = self._actor()
            if not actor or actor.get("role") != "admin":
                self._send(403, {"detail": "Admin role required"}); return
            rows = DB.execute("SELECT * FROM users ORDER BY created_at DESC").fetchall()
            users_out = [serialize_user(u, DB.execute("SELECT * FROM ielts_access WHERE user_id=?", (u["id"],)).fetchone()) for u in rows]
            self._send(200, {"ok": True, "users": users_out})
        elif self.path == "/api/stories":
            rows = DB.execute("SELECT * FROM student_stories ORDER BY updated_at DESC").fetchall()
            self._send(200, {"ok": True, "stories": [{"id": r["id"], "i": r["initials"], "n": r["name"], "r": r["result_summary"], "t": r["quote"]} for r in rows]})
        else:
            self._send(404, {"detail": "Not found"})

    def do_POST(self) -> None:
        body = self._body()
        if self.path == "/api/auth/register":
            email = str(body.get("email", "")).strip().lower()
            if not body.get("name") or not email or not body.get("password"):
                self._send(400, {"detail": "Missing required fields"}); return
            if DB.execute("SELECT id FROM users WHERE email=?", (email,)).fetchone():
                self._send(409, {"detail": "Email already registered"}); return
            pw_hash = bcrypt.hashpw(str(body["password"]).encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
            ts = now_ms()
            cur = DB.execute(
                "INSERT INTO users(name,email,phone,password_hash,country,band,target_band,plan,created_at) VALUES(?,?,?,?,?,?,?,'free',?)",
                (body["name"].strip(), email, body.get("phone", ""), pw_hash, body.get("country", ""), body.get("band", ""), body.get("target", ""), ts),
            )
            uid = cur.lastrowid
            DB.execute("INSERT INTO ielts_access(user_id,unlocked,collections_json,skills_json,tests_json,updated_at) VALUES(?,0,'[]','[]','[]',?)", (uid, ts))
            DB.commit()
            u = DB.execute("SELECT * FROM users WHERE id=?", (uid,)).fetchone()
            acc = DB.execute("SELECT * FROM ielts_access WHERE user_id=?", (uid,)).fetchone()
            self._send(200, {"ok": True, "token": sign_token({"role": "student", "sub": email, "uid": uid}), "user": serialize_user(u, acc)})
        elif self.path == "/api/auth/login":
            email = str(body.get("email", "")).strip().lower()
            u = DB.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
            if not u or not bcrypt.checkpw(str(body.get("password", "")).encode("utf-8"), u["password_hash"].encode("utf-8")):
                self._send(401, {"detail": "Invalid email or password"}); return
            acc = DB.execute("SELECT * FROM ielts_access WHERE user_id=?", (u["id"],)).fetchone()
            self._send(200, {"ok": True, "token": sign_token({"role": "student", "sub": email, "uid": u["id"]}), "user": serialize_user(u, acc)})
        elif self.path == "/api/admin/login":
            if not ADMIN_PASSWORD:
                self._send(503, {"detail": "ADMIN_PASSWORD not set"}); return
            if str(body.get("email", "")).strip().lower() != ADMIN_EMAIL or not hmac.compare_digest(str(body.get("password", "")), ADMIN_PASSWORD):
                self._send(401, {"detail": "Invalid admin credentials"}); return
            self._send(200, {"ok": True, "token": sign_token({"role": "admin", "sub": ADMIN_EMAIL})})
        elif self.path == "/api/admin/access":
            actor = self._actor()
            if not actor or actor.get("role") != "admin":
                self._send(403, {"detail": "Admin role required"}); return
            if not PERMISSION_PASSWORD or not hmac.compare_digest(str(body.get("permission_password", "")).strip(), PERMISSION_PASSWORD):
                self._send(403, {"detail": "Invalid permission password"}); return
            u = DB.execute("SELECT * FROM users WHERE email=?", (str(body.get("email", "")).strip().lower(),)).fetchone()
            if not u:
                self._send(404, {"detail": "Student not found"}); return
            cols = body.get("collections", [])
            skills = body.get("skills", [])
            tests = [str(t).strip() for t in body.get("tests", []) if str(t).strip()]
            active = int((len(cols) > 0 and len(skills) > 0) or len(tests) > 0)
            ts = now_ms()
            DB.execute(
                "UPDATE ielts_access SET unlocked=?, collections_json=?, skills_json=?, tests_json=?, unlocked_by=?, updated_at=? WHERE user_id=?",
                (active, json.dumps(cols), json.dumps(skills), json.dumps(tests), "Admin (Granular)" if active else None, ts, u["id"]),
            )
            DB.execute("UPDATE users SET plan=? WHERE id=?", ("IELTS Enrolled (Custom)" if active else "free", u["id"]))
            DB.commit()
            u2 = DB.execute("SELECT * FROM users WHERE id=?", (u["id"],)).fetchone()
            acc2 = DB.execute("SELECT * FROM ielts_access WHERE user_id=?", (u["id"],)).fetchone()
            self._send(200, {"ok": True, "user": serialize_user(u2, acc2)})
        elif self.path == "/api/leads":
            DB.execute(
                "INSERT INTO leads(source,name,email,phone,country,band,message,status,owner,created_at) VALUES(?,?,?,?,?,?,?,'New','Unassigned',?)",
                (body.get("source", "Homepage Enquiry"), body.get("name", ""), str(body.get("email", "")).lower(), body.get("phone", ""), body.get("country", ""), body.get("band", ""), body.get("message", ""), now_ms()),
            )
            DB.commit()
            self._send(200, {"ok": True})
        elif self.path == "/api/payments/verify":
            actor = self._actor()
            if not actor or actor.get("role") != "student":
                self._send(403, {"detail": "Student session required"}); return
            if not RAZORPAY_KEY_SECRET:
                self._send(503, {"detail": "RAZORPAY_KEY_SECRET not set"}); return
            msg = f"{body.get('razorpay_order_id','')}|{body.get('razorpay_payment_id','')}".encode("utf-8")
            expected = hmac.new(RAZORPAY_KEY_SECRET.encode("utf-8"), msg, hashlib.sha256).hexdigest()
            if not hmac.compare_digest(expected, str(body.get("razorpay_signature", ""))):
                self._send(400, {"detail": "Invalid Razorpay payment signature"}); return
            ts = now_ms()
            DB.execute(
                "INSERT INTO payments(user_id,razorpay_order_id,razorpay_payment_id,razorpay_signature,amount_paise,currency,status,verified_at) VALUES(?,?,?,?,?,'INR','verified',?)",
                (actor["uid"], body["razorpay_order_id"], body["razorpay_payment_id"], body["razorpay_signature"], int(body.get("amount_paise", 149900)), ts),
            )
            DB.execute(
                "UPDATE ielts_access SET unlocked=1, collections_json=?, skills_json=?, tests_json='[]', unlocked_by='Razorpay Verified', updated_at=? WHERE user_id=?",
                (json.dumps(["express", "cambridge", "actual"]), json.dumps(["li", "rd", "wr", "sp", "full"]), ts, actor["uid"]),
            )
            DB.execute("UPDATE users SET plan='IELTS Pro (Verified)' WHERE id=?", (actor["uid"],))
            DB.commit()
            u2 = DB.execute("SELECT * FROM users WHERE id=?", (actor["uid"],)).fetchone()
            acc2 = DB.execute("SELECT * FROM ielts_access WHERE user_id=?", (actor["uid"],)).fetchone()
            self._send(200, {"ok": True, "user": serialize_user(u2, acc2)})
        else:
            self._send(404, {"detail": "Not found"})


if __name__ == "__main__":
    port = int(os.getenv("PORT", "8000"))
    print(f"Serving The Foreign Express dev API on http://127.0.0.1:{port}")
    ThreadingHTTPServer(("127.0.0.1", port), ApiHandler).serve_forever()
