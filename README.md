# Plant Physics — Herbal Wellness, Therapy & E-commerce Website

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · MongoDB/Mongoose · Stripe Checkout · Nodemailer · Motion · Zustand · React Hook Form + Zod.

Includes a session-protected admin panel at `/admin` for products, services, packages, gallery, page content, appointments, orders, inquiries and subscribers. Images are uploaded into MongoDB (no disk writes), so it works on Vercel.

## 1. Local setup

```bash
npm install
cp .env.example .env.local      # fill in values
npm run dev                      # http://localhost:3000
```

Without `MONGODB_URI`, the site still runs: development shows labelled demo products; forms return a friendly "temporarily unavailable" message.

### Seed the catalog
```bash
npm run seed                     # demo products (dev only, isDemo=true, blocked from purchase in production)
npm run seed -- --prod           # approved products from scripts/products.approved.json
npm run seed -- --remove-demo    # delete demo products
```
Copy `scripts/products.approved.example.json` → `scripts/products.approved.json` (git-ignored). Prices are integers in cents. Catalog pages cache for 1 hour; a redeploy refreshes immediately. Paid orders automatically refresh the catalog (stock).

### Images
Client images live in `client-assets/` (git-ignored) and are converted to WebP by `npm run images` (`scripts/process-images.mjs`). Edit the mapping there to swap images. Watermarked client images (image1, image18) were intentionally not used.

## 2. Admin panel
```bash
npm run seed                                            # imports page content, services, packages (+ demo products in dev)
npm run admin:create -- you@example.com "strong-password-12+" "Name"   # create admin / reset password
```
Sign in at `/admin/login`. Re-running `admin:create` with the same email resets the password and signs out all sessions.

| Section | What it does |
|---|---|
| Page Content | Hero, About, Expert (incl. portrait), CTA banner, opening days, hours, timezone |
| Products | Full CRUD, up to 6 images, stock, featured, visibility |
| Services / Packages | Full CRUD; feed homepage, Services page and booking form |
| Gallery | Homepage gallery section + `/gallery` (hidden until images exist) |
| Appointments / Orders | Status updates (orders' payment status is set only by Stripe) |
| Inquiries / Subscribers | Read and delete |

**Security:** scrypt password hashes; random session token in an httpOnly cookie, only its SHA-256 stored in MongoDB (7-day TTL); every admin page, server action and `/api/upload` re-validates the session; login is rate-limited.

**Images:** `POST /api/upload` (admin only, fields `file`, `folder` = products|gallery|pages|misc, max 8MB, MIME + magic-byte check) stores the file in the `storeduploads` collection and returns `{ success, url, filename, size, folder }`. Files are served from `GET /api/uploads/[folder]/[filename]` with immutable caching. Replacing or removing an image deletes the old stored file on save. Unknown legacy paths fall back to a placeholder.

Admin saves call `updateTag`, so changes appear on the website immediately.

## 3. Stripe
1. Create test keys in the Stripe Dashboard → set `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
2. Local webhooks: `stripe listen --forward-to localhost:3000/api/webhooks/stripe` → copy the `whsec_…` into `STRIPE_WEBHOOK_SECRET`.
3. Production: add endpoint `https://YOUR-DOMAIN/api/webhooks/stripe` with events
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`.
4. Test card: `4242 4242 4242 4242`, any future date / CVC.
5. Set `SHIPPING_FLAT_RATE_MINOR` (cents) and `SHIPPING_COUNTRIES` — live checkout stays disabled in production until shipping is configured. Enable Stripe Tax if required.

Security: prices/stock are re-read from MongoDB at checkout, signatures are verified, events are processed idempotently (`WebhookEvent` + atomic order status transition), orders are only marked paid from the webhook.

## 4. SMTP (email)
Set `SMTP_HOST`, `SMTP_PORT` (587 STARTTLS / 465 SSL), `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`, `BUSINESS_EMAIL`. For Gmail use an App Password; for production prefer Resend/SendGrid/Postmark SMTP with a verified domain. If SMTP is missing, submissions are still saved — emails are skipped.

## 5. Deploy to Vercel
1. Push to GitHub → Import in Vercel.
2. Add all env vars from `.env.example` (Production + Preview). Set `NEXT_PUBLIC_SITE_URL=https://plantphysics.com`.
3. MongoDB Atlas → Network Access: allow Vercel (0.0.0.0/0 or Vercel IP integration).
4. Add domain `plantphysics.com` (optionally redirect `bodyistea.com`).
5. Register the Stripe production webhook, run `npm run seed -- --no-demo` and `npm run admin:create` against the production DB.
6. Rotate the MongoDB database user password before launch (the current one has been shared in chat) and restrict Atlas network access.

## 6. Scripts
`npm run dev` · `npm run build` · `npm run lint` · `npm run typecheck` · `npm run seed` · `npm run admin:create` · `npm run images` (overwrites the designer images, avoid)

## 7. Project structure
```
src/app/            routes (5 primary pages, product detail, cart, checkout, legal, API)
src/components/     layout, home, services, booking, products, cart, forms, ui, animations
src/config/         site/business info, services & packages, store, demo products
src/lib/            db, env, products (cached catalog), validation, mail, stripe, api, rate limit, seo
src/models/         Product, Appointment, Order, ContactInquiry, NewsletterSubscriber, WebhookEvent
src/store/          cart (Zustand + localStorage), toasts
scripts/            seed.ts, process-images.mjs
```

## 8. Outstanding client information before launch
- [ ] **Business hours** — submitted "9 PM – 6 PM" is unclear. Set in Admin > Page Content once confirmed.
- [ ] **Timezone** — Admin > Page Content.
- [ ] **Approved products** — names, descriptions, prices, stock, photos, ingredients, directions, safety info.
- [ ] **Portrait of Uscla Desarmes** — upload in Admin > Page Content (placeholder shown now).
- [ ] **Shipping** — regions, rates, delivery times; **refund/returns policy**.
- [ ] **Privacy Policy & Terms** — current pages are drafts; legal review required.
- [ ] **Currency confirmation** (USD provisional), tax handling (Stripe Tax?).
- [ ] **Stripe account** (live keys), **SMTP / sending domain**, **MongoDB Atlas** production cluster.
- [ ] **Domain** decision: plantphysics.com vs bodyistea.com.
- [ ] **Image licensing** — confirm client owns/licensed supplied stock images (several look like stock thumbnails).
- [ ] **Health claims** — any claims (arthritis, cataracts, blood pressure, etc.) must be substantiated before publishing. The site currently uses wellness-only wording plus a disclaimer.
- [ ] Physical address (only if a map/location should be shown) and verified social links.
- [ ] Whether appointments should ever be prepaid (currently request-only, no payment).
