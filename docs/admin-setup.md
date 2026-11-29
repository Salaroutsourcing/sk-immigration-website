# SK Admin inbox setup

Secure staff desk for new inquiries: `https://immigration.salaroutsourcing.com/admin/`

## Security model

- Password login via `POST /api/admin/login`
- Session cookie `sk_admin`: **HttpOnly**, **Secure**, **SameSite=Strict**, 12-hour TTL
- Login rate limit / lockout after repeated failures
- Page is `noindex` + `Cache-Control: no-store`
- Leads API requires a valid session — HTML alone cannot read D1

## Cloudflare Worker secrets (required)

Set these on the `sk-immigration-website` Worker:

1. **`ADMIN_PASSWORD_HASH`** — SHA-256 hex of your admin password (lowercase hex)
2. **`SESSION_SECRET`** — long random string used to sign the session cookie

Generate hash (example):

```bash
echo -n 'YOUR_STRONG_PASSWORD' | sha256sum
```

Generate session secret:

```bash
openssl rand -hex 32
```

Wrangler:

```bash
npx wrangler secret put ADMIN_PASSWORD_HASH
npx wrangler secret put SESSION_SECRET
```

Optional: **`LEAD_WEBHOOK_URL`** — mirrors each new lead to Sheets / Zapier / Make.

## How to use

1. Open `/admin/`
2. Sign in with the password that matches `ADMIN_PASSWORD_HASH`
3. Default view: **New only** inquiries
4. Open a row → WhatsApp, mark contacted, add notes, change status
5. Log out when finished

## Data store

Cloudflare D1 database `sk-immigration-leads`, table `leads` (`type = eligibility` for Start inquiries).
