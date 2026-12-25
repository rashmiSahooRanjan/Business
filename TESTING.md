# Testing & QA Checklist — Sahoo Interior Solution

## Automated Tests

Run all unit, validation, WhatsApp, and security tests:
```bash
npm test
```

Run static TypeScript checks and production build:
```bash
npm run typecheck
npm run lint
npm run build
```

Covered by `tests/core.test.ts`:
- HTML escaping for email templates (XSS protection).
- Recursive MongoDB operator stripping (`$ne`, `$gt`, dotted keys).
- Safe image and external URL validation (blocks `javascript:` and `//` protocol-relative URLs).
- URL slug generation.
- Magic-byte file upload verification (PNG/JPEG accepted; spoofed PHP/text rejected).
- Rate limiting and brute-force login lockout lifecycle.
- Official `wa.me` WhatsApp URL normalization & encoding.
- Zod validation schemas (enquiries, honeypot spam field, quotations, login, products).

---

## Manual Verification Checklist

### Frontend & Responsiveness
Verify at **320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, and 1920px**:
- [ ] No horizontal overflow on any viewport.
- [ ] Navbar links work; mobile drawer opens, closes on route change, and traps cleanly.
- [ ] Logo renders clearly on both light header and dark footer.
- [ ] All 11 category pages (`/products/[slug]`) load with unique metadata & WhatsApp buttons.
- [ ] Gallery category filter tabs and lightbox keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`) work.
- [ ] Enquiry form and Quotation form show validation errors, loading state, success notice, and WhatsApp follow-up button.
- [ ] Floating WhatsApp button is visible and generates the correct `https://wa.me/...` link.
- [ ] Owner 1 and Owner 2 cards display cleanly without fake generated portraits.

### Backend & Security
- [ ] Visiting `/admin` without login redirects to `/admin/login`.
- [ ] Calling `/api/admin/products` without cookie returns HTTP `401`.
- [ ] Uploading a non-image file renamed to `.jpg` fails magic-byte check with HTTP `400`.
- [ ] Repeated invalid logins trigger HTTP `429` lockout.
- [ ] No secrets or SMTP credentials appear in client bundles or `.env.example`.

### SEO Checks
- [ ] `/sitemap.xml` lists homepage, static pages, and all category URLs.
- [ ] `/robots.txt` allows public pages and disallows `/admin` and `/api/`.
- [ ] Homepage includes `HomeAndConstructionBusiness` JSON-LD script.
- [ ] Category detail pages include `BreadcrumbList` JSON-LD script.
- [ ] Each page has a unique `<title>`, meta description, and canonical link.
