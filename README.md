# BridgeBee — Training & Placement Services (Bengaluru)

Minimal, editorial, lead-focused website built with **Next.js (App Router, TypeScript, Tailwind CSS)**, **Node.js + Express**, and **MongoDB (Mongoose)**.

## Project Structure

- `frontend/` — Next.js public website, SEO routes (`sitemap.xml`, `robots.txt`), consent-gated GA4/Meta Pixel, UTM attribution, and `/admin` dashboard.
- `backend/` — Express REST API, Zod validation, spam protection (honeypot, min submit timing, rate limits), private PDF/DOCX resume storage, Nodemailer alerts, CSV export, and JWT cookie admin auth.

## Environment Setup

1. **Backend**: copy `backend/.env.example` to `backend/.env` and configure:
   - `MONGODB_URI` (MongoDB Atlas or local `mongod`)
   - `JWT_SECRET` (long random string, 32+ chars in production)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` (used once by `npm run seed`)
   - `SMTP_*` (optional in dev; logs safely when unset)
   - `PRIVATE_UPLOAD_DIR` (defaults to `./private_uploads`, outside public web roots)

2. **Frontend**: copy `frontend/.env.example` to `frontend/.env.local` and configure:
   - `NEXT_PUBLIC_SITE_URL` (used for canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD)
   - `BACKEND_INTERNAL_URL` (defaults to `http://localhost:5000`; Next.js proxies `/api/*` through this URL so admin `HttpOnly` cookies stay same-origin)
   - `NEXT_PUBLIC_GA4_ID` and `NEXT_PUBLIC_META_PIXEL_ID` (optional; strictly loaded **only after visitor consent**)

## Running Locally

```bash
# 1. Backend
cd backend
npm install
npm run seed    # Seeds 13 courses, 3 initial job listings, 3 blog posts, and admin user
npm run dev     # Starts API on http://localhost:5000

# 2. Frontend (separate terminal)
cd frontend
npm install
npm run dev     # Starts Next.js on http://localhost:3000
```

Visit `/admin` and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `backend/.env`.

## Security Notes

- **Private resumes**: PDF/DOCX files are checked by extension, MIME type, size limit (5 MB), and **file magic bytes**, renamed to random UUIDs, and saved outside any public directory. Downloads require an authenticated admin cookie and return `Content-Disposition: attachment` + `X-Content-Type-Options: nosniff`.
- **Spam protection**: All public POST forms include a hidden honeypot field (`website`), minimum submit timing check (`startedAt`), Zod validation, and `express-rate-limit`.
- **CSV export**: Neutralizes formula-injection prefixes (`=`, `+`, `-`, `@`).
- **Admin auth**: `bcryptjs` password hash + `HttpOnly`, `SameSite=Lax`, `Secure` (in production) JWT cookie.

## SEO & Marketing Checklist

- One `<h1>` per page, semantic landmarks, skip link, mobile-first responsive layout
- Unique title, description, canonical, and Open Graph tags per route
- Dynamic `/sitemap.xml` and `/robots.txt` (excludes `/admin` and `/api/`)
- JSON-LD: `LocalBusiness`, `Course`, `JobPosting`, `FAQPage`, `Article`, `BreadcrumbList`
- Paid/organic landing page template at `/lp/[slug]` (3 ready-to-use templates)
- First-party UTM capture attached automatically to enquiries, hiring requests, and job applications
- No invented reviews, fake statistics, client logos, or "guaranteed job" claims
