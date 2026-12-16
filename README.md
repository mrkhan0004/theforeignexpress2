# The Foreign Express — Security and Production Readiness

## Current status

This repository is a **static HTML/CSS/JavaScript website**. It currently uses browser `localStorage` as a demo data store for accounts, sessions, settings, leads, and permissions. GitHub Pages can host static files, but it cannot securely run authentication, role checks, payment verification, or private database operations.

The changes in this package improve layout and make the payment flow fail closed rather than showing a fake successful payment. **This is not yet an enterprise-secure production application.** Do not use it to collect real payments or sensitive student information until the backend work below is completed.

## Changes in this update

- Reduced and standardised left/right page gutters and added overflow protection for responsive layouts.
- Removed the visible demo credential panel from the login page.
- Added a temporary starter admin login for local preview only; see the separately supplied credentials note. This is NOT secure for production because frontend credentials can be inspected.
- Disabled the simulated payment-success path. A simulated checkout can no longer unlock IELTS access.
- Changed the browser-side Razorpay callback so it does not grant access merely because the checkout callback ran.
- Made the public payment-unlock helper fail closed because a static browser cannot verify Razorpay payment signatures.
- Added an IELTS page re-check when the browser restores the page from its back/forward cache.
- Kept user-facing messaging in plain English.

## Important security limitation

Client-side checks are not an authorization boundary. A visitor can inspect or modify JavaScript, use browser developer tools, or change `localStorage`. Because this project has no trusted server, it cannot securely guarantee that:
- only an administrator can grant IELTS access;
- a student has paid before using IELTS;
- administrator permissions are enforced;
- session expiry and logout invalidate all access;
- passwords or student records are safely stored;
- lead and application data remain private between users.

Do not put production passwords, Razorpay secrets, API keys, or personal data in HTML, JavaScript, Git history, or `localStorage`. Any secret previously committed must be rotated; deleting it from the latest file does not remove it from Git history.

## Required production architecture

Before launch, migrate authentication, payments, and authorization to a trusted backend. A recommended architecture is:

1. **Frontend:** this site, served over HTTPS.
2. **Backend API:** a maintained server application (for example, FastAPI or Node.js) deployed on a server platform. Every protected endpoint must authenticate the request and enforce permissions on the server.
3. **Database:** PostgreSQL or another managed database. Store password hashes using Argon2id or an equivalent established password-hashing implementation; never store plain-text passwords.
4. **Sessions:** secure server-managed sessions using `HttpOnly`, `Secure`, and appropriate `SameSite` cookies, CSRF protection, session expiry, and server-side revocation. Rotate session identifiers after login and privilege changes.
5. **Role-based access control:** define least-privilege roles such as `student`, `staff`, and `admin`. Check permissions on every protected API request, not only by hiding buttons or pages. Log administrative changes.
6. **Razorpay:** create orders on the backend; use the official checkout on the frontend; verify the payment signature on the backend using a secret stored only in server environment variables; verify payment status with Razorpay where appropriate; process webhooks with signature verification and idempotency. Grant IELTS entitlement only after trusted verification. Never trust a payment ID or a browser callback by itself.
7. **IELTS authorization:** the backend must return content and test data only after checking the authenticated user's active entitlement. A frontend redirect is helpful UX, not security.
8. **Admin security:** the starter credentials in this preview are hard-coded in frontend JavaScript and are public to anyone who can load the site. They are for local preview only. Before public deployment, remove them and use a server-side first-admin bootstrap, password hashing, optional MFA, rate limiting, login throttling, audit logs, re-authentication for sensitive actions, and tested account recovery.
9. **Privacy:** collect only required data, document retention/deletion, restrict staff access, encrypt traffic, protect backups, redact secrets and personal data from logs, and publish accurate privacy and retention policies.
10. **Operational controls:** validate inputs server-side, apply security headers and a restrictive Content Security Policy, dependency scanning, backups and restore tests, monitoring/alerting, error handling, and a documented incident-response process.

## Razorpay setup checklist

- Create a Razorpay account and configure test mode first.
- Store the **Key ID** and **Key Secret** in the backend's environment/secret manager; never expose the Key Secret in the website.
- Implement a backend order-creation endpoint and signature-verification endpoint.
- Configure and verify webhooks on the backend.
- Test success, failure, cancellation, duplicate webhook, delayed payment, refund, and forged-callback cases.
- Move to live mode only after reconciliation and end-to-end security tests pass.

The current static project does not include a backend payment endpoint, so the real payment flow is intentionally not represented as complete. Do not deploy this version as a paid-access system.

## Layout and accessibility checks

Test at 320px, 375px, 768px, 1024px, 1366px, and 1920px widths. Check all pages for horizontal scrolling, keyboard focus, readable contrast, labels on form controls, mobile navigation, and errors announced accessibly. A CSS change cannot guarantee that every page is perfectly aligned at every browser zoom; verify with real-browser testing.

## Run locally

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080/>.

## Deployment note

GitHub Pages is suitable for a public static frontend only. Keep the frontend on GitHub Pages if desired, but deploy the authentication/payment/data API separately and connect it using HTTPS. Do not store privileged data in a public repository or treat frontend-only access checks as enterprise security.

## Python Backend & Database Setup (`backend/`)

A Python **FastAPI + SQLAlchemy** backend has been added in `backend/` so accounts, `bcrypt` password hashes, leads, granular IELTS permissions, Razorpay HMAC-SHA256 payment verification, and test results live in a real SQL database rather than browser `localStorage`.

- `backend/main.py` — Production FastAPI server (`DATABASE_URL` supports **PostgreSQL**, **MySQL**, or **SQLite**)
- `backend/dev_server.py` — Zero-dependency Python 3 + `sqlite3` + `bcrypt` local dev server
- `backend/schema.sql` — Relational SQL schema (`users`, `ielts_access`, `leads`, `payments`, `test_results`, `student_stories`)
- `backend/.env.example` — Environment template (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `PERMISSION_PASSWORD`, `JWT_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `DATABASE_URL`)
- `backend/backup_db.sh` — Daily automated database backup script (`pg_dump` / `mysqldump` / `sqlite3`, 14-day retention)

> **Security note:** Never commit `.env` or hardcode admin/permission/Razorpay secrets in HTML, JavaScript, or `README.md`. Any previously committed starter passwords must be treated as exposed and rotated in `backend/.env`.

---

## The Foreign Express: tech stack and hosting requirements

### Summary
The Foreign Express frontend is a static HTML, CSS and JavaScript site (~385 MB total, mostly 11 Cambridge IELTS PDFs ~381 MB), paired with the `backend/` Python API for real student logins, payments, and database records.

### Tech stack found in the repo

| Part | What the repo uses |
|---|---|
| Pages | 25 plain HTML files (`index.html`, `ielts.html`, `tests.html`, `test.html`, `blog.html`, `admin.html`, `dashboard.html`, `pricing.html`, `login.html` and others) |
| Styling | 5 CSS files, Google Fonts (`DM Sans`, `Manrope`) |
| Logic | 15 JavaScript files: `app.js`, `ielts-player.js`, `roveia-motion.js` and test data files `tests-data-c11` to `c21` |
| Framework and build | None. No React, no package manager, no build step |
| Data store | Python backend + SQL (`users`, `ielts_access`, `leads`, `payments`, `test_results`, `student_stories`), with `localStorage` cache for static preview |
| Backend | Python **FastAPI** (`backend/main.py`) + local `backend/dev_server.py` |
| Test content | Cambridge IELTS 11 to 21 questions in JS files, plus 11 PDFs in the `pdf` folder |
| Speaking practice | Browser recording (`MediaRecorder`) and speech synthesis (no AI examiner) |
| Writing checker | Links out to `lexibot.me`; band predictor is an inline page script |
| Contact form | `formsubmit.co` + `POST /api/leads` backend endpoint |
| Payments | Razorpay checkout in browser + server-side HMAC-SHA256 verification (`POST /api/payments/verify`) |
| Images | Local JPG and PNG files, plus remote Unsplash images |

### Hosting requirements

| Item | Static launch (as is) | With students and payments |
|---|---|---|
| Hosting | cPanel shared hosting / GitHub Pages | cPanel plan with **"Setup Python App"**, or a VPS |
| Backend | None | Python: **FastAPI** (`uvicorn`) or Django |
| Database | None | **PostgreSQL** (VPS/managed), or **MySQL** (cPanel shared hosting) |
| Storage | 5 GB (site is ~385 MB now) | 10 to 20 GB SSD for PDFs, database and backups |
| RAM | Shared default | 2 GB or more |
| Bandwidth | 100 GB / month | 100 GB+ / month (one 85 MB PDF downloaded 100 times ≈ 8.5 GB) |
| HTTPS | Free AutoSSL | Same |
| Also needed | Domain name | SSH access, cron jobs (`backend/backup_db.sh`), daily DB backup, Razorpay & DB secrets in server env vars |

> Verify with your cPanel provider whether Python Apps and PostgreSQL are supported before purchasing a plan.

### Risks and tradeoffs

- **Public passwords:** Never put admin, permission, or Razorpay secrets in frontend JS or `README.md`. Rotate any previously committed starter passwords and configure `backend/.env` on the server.
- **Payments:** IELTS access must only unlock after server-side Razorpay signature verification (`POST /api/payments/verify`).
- **Accounts & privacy:** Do not rely on browser `localStorage` alone for real student logins, leads, or permissions; run the Python backend with `DATABASE_URL` pointing to PostgreSQL or MySQL.
- **PDF rights & repo weight:** Verify distribution rights for the 11 Cambridge IELTS PDFs (~381 MB) before public hosting; consider moving large PDFs to object/file storage to keep the Git repository lightweight.
- **Contact form:** `formsubmit.co` exposes the destination email in frontend code; route enquiries through `POST /api/leads` with rate limiting in production.
- **Host choice:** Shared cPanel is simplest/cheapest but may limit Python/PostgreSQL; a VPS gives full control with self-managed updates, security, and backups.
