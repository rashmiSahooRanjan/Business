# Sahoo Interior Solution — Business Website

Production-ready full-stack business website for **SAHOO INTERIOR SOLUTION** (Mahanga, Cuttack, Odisha), built with **Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, MongoDB Atlas (Mongoose), Zod, Nodemailer, and secure JWT cookie authentication**.

- **Render Deployment Url**: https://sahoo-interior-solution.onrender.com
- **Netlify Deployment Url**: https://sahoointeriorsolution.netlify.app/ 
---

## Features Delivered

- **Official Brand Identity**: Crisp vector SVG logo faithfully recreated from `Sahoo Interior format.pdf`, paired with a warm-white, charcoal, natural-wood, beige, and subtle antique-gold design palette.
- **Public Pages**:
  - `/` — Homepage (hero, business intro, 12 categories, featured products, why choose us, owners intro, gallery preview, quick enquiry form, location details).
  - `/about` — About Us, mission, vision, customer commitment, GST/PAN reference, and **two owner profile sections** (with authentic photo upload support; no fake generated portraits).
  - `/products` & `/products/[slug]` — Full product & service catalog across all 12 categories with individual SEO pages, specifications, and direct WhatsApp enquiry buttons.
  - `/gallery` — Category-filterable responsive gallery with accessible full-screen lightbox clearly distinguishing illustrative visuals from actual completed projects.
  - `/contact` — Business contact details, embedded Google Map, directions link, and validated enquiry form.
  - `/quote` — Dedicated quotation request workflow saved to MongoDB with instant WhatsApp and email follow-up links.
- **Protected Admin Dashboard** (`/admin` — no public registration page):
  - Secure login with bcrypt hashing, `HttpOnly` signed JWT cookies, rate limiting, and brute-force lockout.
  - Manage products, categories, gallery uploads, customer enquiries (with status tracking & WhatsApp reply), quotation requests, business contact details, both owner profiles, and SEO metadata.
- **WhatsApp & Email Integration**:
  - Floating WhatsApp button across the entire website using official `https://wa.me/<digits>?text=...` links.
  - Nodemailer SMTP email delivery (credentials strictly server-side).
- **Google SEO & Local SEO**:
  - Server-side rendering, unique metadata, canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph/Twitter metadata, `manifest.webmanifest`, breadcrumbs, `HomeAndConstructionBusiness` JSON-LD structured data, optional Google Search Console verification, and optional GA4 integration.
- **Security Controls**:
  - Security headers & Content Security Policy (`next.config.ts`).
  - Zod input validation, NoSQL operator stripping, HTML escaping, CSRF origin verification, sliding-window rate limiting, honeypot spam protection, and magic-byte image upload validation.

---

## Quick Start (Local Development)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
   Minimum recommended for full persistence:
   - `MONGODB_URI` (MongoDB Atlas connection string)
   - `JWT_SECRET` (random 32+ character secret)
   - `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` (for creating the initial admin user)

   > **Note:** Even before `MONGODB_URI` is set, public pages render seamlessly using the verified default letterhead details and starter catalog. Saving forms and accessing the Admin Dashboard require a connected MongoDB database.

3. **Seed MongoDB & Create Initial Admin Account**
   ```bash
   npm run seed
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` (and `/admin/login` for the Admin Portal).

5. **Run verification commands**
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```

---

## Verified vs Placeholder Business Information

Verified details extracted from `Sahoo Interior format.pdf`:
- Business Name: `SAHOO INTERIOR SOLUTION`
- Address: `Plot No-2355, Jalasarapur, Po-Kuanpal, P/S-Tahasil, Mahanga, Cuttack, Odisha - 754204`
- Mobile Numbers: `8249424285` / `8847881009`
- Owner 1 Name: `Bijay Kumar Sahoo`
- GSTIN: `21DPKPS5355J1ZI` · PAN: `DPKPS5355J`

Placeholders clearly marked and editable inside **Admin Dashboard → Owners & Settings**:
- Business Email Address
- Business Opening Hours
- Owner 1 real photograph, designation, and biography
- Owner 2 name, designation, real photograph, and biography
- Completed project site photographs (sample gallery items are explicitly labelled `Illustrative Visual`)

---

## Additional Guides

- [DEPLOYMENT.md](./DEPLOYMENT.md) — Production deployment (Vercel / Render), MongoDB Atlas, Cloudinary, custom domain, Google Search Console, Google Business Profile, and backup procedures.
- [TESTING.md](./TESTING.md) — Automated tests and manual QA checklist across viewports and security checks.
