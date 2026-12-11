# KRE8ECH Certificate Management & Verification — Cloudflare Pages + D1 Setup Guide

This system uses **Cloudflare Pages** (`output: 'export'` static site in `./out`), **Cloudflare Pages Functions** (`/functions/api/*`), and **Cloudflare D1** (SQLite-compatible serverless SQL database bound as `DB`).

---

## 1. Why `/api/*` Must Be Served Through Cloudflare Pages Functions

Because `next.config.mjs` keeps `output: 'export'` for static frontend generation:
- Plain static hosting (such as GitHub Pages, `via: 1.1 varnish` / `x-fastly-request-id`) only serves files inside `./out` and returns `404` / `405` on `/api/*`.
- **Cloudflare Pages** serves `./out` **and** automatically mounts every file in `/functions/api/*` on the same domain (`kre8ech.online/api/*`).
- For **local development**, `npm run dev` runs `scripts/dev-with-cert-api.mjs`, which launches `scripts/local-d1-dev-server.mjs` on `127.0.0.1:8788` (local SQLite D1 adapter) alongside `next dev` (`localhost:3000`) with a dev-only rewrite (`/api/*` → `127.0.0.1:8788`).

---

## 2. Cloudflare D1 Database Creation & Migrations

Using Wrangler CLI (or Cloudflare Dashboard → **Storage & Databases** → **D1 SQL Database** → **Create**):

```bash
# 1. Create the D1 database
npx wrangler d1 create kre8ech_certificates

# 2. Apply all SQL migrations in order (0001_certificates.sql through 0005_d1_chunked_zero_cost_storage.sql)
npx wrangler d1 migrations apply kre8ech_certificates --remote
```

Or in the **Cloudflare Dashboard**:
1. Go to **Storage & Databases** → **D1 SQL Database** → select `kre8ech_certificates`.
2. Open the database → **Console** tab and execute migrations `0001` through `0005` in order.

---

## 3. Cloudflare Pages D1 Binding (100% Free Tier — Zero R2 Needed)

1. Open **Workers & Pages** → select your `kre8ech` Pages project → **Settings** → **Bindings** (or **Functions** → **D1 database bindings**).
2. Add the required D1 binding:
   - **Variable name (exact binding name):** `DB`
   - **D1 database:** `kre8ech_certificates`
   - Configure for both **Production** and **Preview** environments.
3. **Zero-Cost Template & PDF Storage:** Designer templates (`PDF`/`PNG`/`JPG`) and one-off uploaded PDFs are split into `<= 750 KB` SHA-256-verified BLOB chunks inside `d1_binary_objects` / `d1_binary_chunks` (safely below D1's `2,000,000`-byte row ceiling), and issued certificates store compact ~1 KB immutable version + overlay snapshots for byte-for-byte deterministic regeneration without R2 or a payment method.
4. Click **Save**.

---

## 4. Required Server-Side Secrets (Variables and Secrets)

In **Cloudflare Dashboard** → **Workers & Pages** → `kre8ech` → **Settings** → **Environment variables** (configure for **Production** and **Preview**, mark as **Encrypted / Secret**):

| Variable Name | Purpose | How to Generate |
| :--- | :--- | :--- |
| `ADMIN_PASSCODE_HASH` | Server-side SHA-256 hex digest of your Admin passcode (never exposed to browser) | `node -e "console.log(require('crypto').createHash('sha256').update('YOUR_STRONG_PASSCODE').digest('hex'))"` |
| `CERT_SIGNING_SECRET` | Secret HMAC-SHA256 key (min 32 random chars) used to sign admin/student `HttpOnly` sessions & authorized certificate PDF URLs | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL encoded inside certificate QR codes (`https://kre8ech.online`) | `https://kre8ech.online` |
| `GOOGLE_USERINFO_ENDPOINT` | *(Optional override, leave unset in production)* Defaults cleanly to `https://www.googleapis.com/oauth2/v3/userinfo` for server-side Google OAuth verification | *(omit in production)* |

> **Security Note:** Never prefix `ADMIN_PASSCODE_HASH` or `CERT_SIGNING_SECRET` with `NEXT_PUBLIC_`, and do not store secrets in frontend code or `wrangler.toml`. Admin and student sessions are enforced via server-side `HttpOnly; SameSite=Strict` cookies and D1-backed login rate limiting (`auth_rate_limits` in `0003_security_hardening.sql`). Adding a Cloudflare WAF rate-limiting rule on `/api/admin/auth` and `/api/students` is also recommended as defense-in-depth.

---

## 5. Build, Domain Routing & Deployment Settings

- **Framework preset:** Next.js (Static HTML Export)
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Functions directory:** `functions` (automatically detected by Cloudflare Pages)
- **Custom domain (`kre8ech.online`):** Connect `kre8ech.online` directly in **Cloudflare Pages → Custom domains** (do not point `kre8ech.online` DNS CNAME/A records to GitHub Pages, or requests to `/api/*` will bypass Cloudflare Pages Functions and hit GitHub Pages Fastly `404`/`405`).

> **Important:** Production runs exclusively on **Cloudflare D1** via `env.DB`. The local `node:sqlite` adapter (`scripts/local-d1-dev-server.mjs`) is strictly for local development and testing.
