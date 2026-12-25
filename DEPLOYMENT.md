# Deployment & Operations Guide — Sahoo Interior Solution

This guide walks through deploying the website to production with **Vercel** (or **Render**), **MongoDB Atlas**, **Cloudinary**, custom domain HTTPS, Google Search Console, Google Business Profile, and regular backups.

---

## 1. MongoDB Atlas Setup

1. Create a free M0 cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Database Access**, create a dedicated database user with a strong password (`readWriteAnyDatabase` or scoped strictly to `sahoo_interior`).
3. Under **Network Access**, allow your hosting platform IP range (or `0.0.0.0/0` only if your host uses dynamic egress IPs like Vercel, combined with strong credentials and TLS).
4. Copy the connection string into `MONGODB_URI`:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/sahoo_interior?retryWrites=true&w=majority
   ```
5. Run the seed script once from your machine against the Atlas URI:
   ```bash
   npm run seed
   ```

---

## 2. Cloudinary Image Storage (Recommended for Serverless Hosts)

Vercel's filesystem is ephemeral, so configure **Cloudinary** for permanent admin-uploaded images:
1. Create a free account at [Cloudinary](https://cloudinary.com/).
2. Set in environment variables:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `CLOUDINARY_FOLDER=sahoo-interior-solution`

---

## 3. SMTP Email Setup (Nodemailer)

1. Choose a transactional email provider (Gmail App Password, Brevo, Zoho Mail, or Resend SMTP).
2. Set server-only environment variables:
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`
   - `SMTP_USER`, `SMTP_PASS`
   - `EMAIL_FROM`, `EMAIL_TO`
3. Never commit SMTP passwords to GitHub.

---

## 4. Deploy to Vercel (Recommended)

1. Push the repository to GitHub (confirm `.env.local` is ignored by `.gitignore`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework preset: **Next.js**.
4. Add all environment variables from `.env.example` (generate a strong `JWT_SECRET` using `node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"`).
5. Deploy. Vercel automatically enables HTTPS and Brotli compression.
6. Verify `/api/health` returns `{ "status": "ok", "database": { "configured": true, "connected": true } }`.

### Alternative: Render
- Create a **Web Service** linked to your GitHub repo.
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Add the same environment variables.

---

## 5. Custom Domain & HTTPS

1. Register your custom domain (e.g., `sahoointeriorsolution.in`).
2. Add the domain inside Vercel **Settings → Domains** (or Render Domains).
3. Point DNS `A` and `CNAME` records as instructed by your host.
4. Update `NEXT_PUBLIC_SITE_URL=https://your-domain.com` and redeploy so canonical URLs, `sitemap.xml`, `robots.txt`, and JSON-LD point to your real domain.

---

## 6. Google Search Console & Analytics

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add your domain property and choose the **HTML tag** verification method.
3. Copy the verification token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploy.
4. Submit your sitemap URL: `https://your-domain.com/sitemap.xml`.
5. Optional: add your GA4 Measurement ID to `NEXT_PUBLIC_GA_MEASUREMENT_ID`.

---

## 7. Google Business Profile (Local SEO)

1. Visit [Google Business Profile](https://www.google.com/business/).
2. Create or claim **Sahoo Interior Solution** using your **exact verified address** (`Plot No-2355, Jalasarapur, Po-Kuanpal, P/S-Tahasil, Mahanga, Cuttack, Odisha - 754204`) and phone numbers.
3. Keep NAP (Name, Address, Phone) consistent between your website footer, structured data, and Google Business Profile.
4. Upload real showroom photos, products, and exterior signage — never fake reviews or misleading locations.
5. Link your custom domain and paste your Google Maps embed link into **Admin Dashboard → Owners & Settings**.

---

## 8. Security & Backups Checklist

- Change the seeded admin password after initial setup (and remove `SEED_ADMIN_PASSWORD` from hosting environment variables).
- Run `npm audit` periodically and apply security patches to dependencies.
- **Database Backups**: Enable automated Atlas snapshots or schedule periodic `mongodump` exports:
  ```bash
  mongodump --uri="$MONGODB_URI" --out="./backups/$(date +%Y-%m-%d)"
  ```
- Keep exported backups encrypted and stored off-site.
- Note: No web application can be guaranteed completely immune to attack; keep secrets rotated, dependencies patched, and admin accounts limited to trusted personnel.
