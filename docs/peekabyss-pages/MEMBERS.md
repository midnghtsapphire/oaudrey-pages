# Peekabyss members gate

Built 28 November 2026. A grown-up signs in at `https://oaudrey.com/peekabyss/members` with a magic link. The page is gated on a Cloudflare KV allowlist of **hashed** subscriber emails. No Cloudflare Access, no card, no tracking, no scripts, no pixels.

Worker: `peekabyss-pages`. KV namespace: `peekabyss-members` (`f922f5954db0405ebcef72a6943dd8fa`), bound as `MEMBERS`.

Rollback: re-upload `worker.js.superseded-2026-11-28-pre-gate` as Worker `peekabyss-pages` (that build has no members routes; restore the previous bindings if needed). Public HTML copies: `index.html`, `privacy.html` and `terms.html` with the same `.superseded-2026-11-28-pre-gate` suffix.

## What is live now
- `GET /peekabyss/members` shows the grown-up login form and **denies** anyone who is not signed in. The catalog of unlisted YouTube links is shown only after a valid magic link.
- `POST /peekabyss/members` always returns the same "if that address is on the list" message. It never puts a link in the HTML. It only stores a one-time token when the hashed email is an **active** member.
- `GET /peekabyss/members/auth?token=` sets one `peekabyss_session` cookie (`HttpOnly; Secure; SameSite=Lax; Path=/peekabyss/members`) and then expires the token.
- `POST /peekabyss/paypal-webhook` is **disabled** (HTTP 503) until the three PayPal secrets below exist. Do not point PayPal at it until then, or PayPal will retry a disabled endpoint.
- Email sending is **not on**. Cloudflare Email Routing is enabled on the zone, but it only receives mail; it cannot send a login link to a parent. MailChannels is not set up, and its old free Workers sending path is gone. The login code will send through [Resend](https://resend.com) when `EMAIL_API_KEY` and `EMAIL_FROM` are set. Until then, Secret runs `scripts/issue-magic-link.sh` and emails the link by hand. **No mail was sent while building or testing this.**
- The video catalog starts empty (`catalog` missing or `{ "videos": [] }`). Put unlisted YouTube URLs in KV with `scripts/catalog-put.sh` when Secret has uploaded them. The page uses plain links, not embeds, so the Content-Security-Policy stays tight.
- The 50-family founding cap is still manual. The webhook increments `meta:founding-count` and sets `meta:founding-cap-alert` at 50. Turn the Founding Family plan OFF in PayPal when that happens, and remove its card from `index.html`.

## KV shape (no plaintext emails)
| Key | Value |
| --- | --- |
| `member:<sha256(lowercase email)>` | `{"status":"active\|cancelled\|suspended\|expired","source":"paypal\|manual","plan":"P-...","updated":"..."}` |
| `login:<64-hex>` | `{ "h": "<hash>", "exp": <ms> }` (15 minutes, one-time) |
| `session:<64-hex>` | `{ "h": "<hash>", "status":"active", "exp": <ms> }` (14 days) |
| `catalog` | `{ "videos": [ { "title", "url", "minutes", "description" } ] }` |
| `founder:<hash>` | `1` while that household is on the Founding Family plan (idempotent cap count) |
| `meta:founding-count` | integer as a string, recounted from `founder:*` keys |
| `webhook:<paypal-transmission-id>` | `1` (idempotency) |

## Manual allowlist (until the webhook is live)
Run only by Audrey or Secret, with a Cloudflare API token that can write this KV namespace. Do not put the token or the email in git or in a public chat.

```bash
cd docs/peekabyss-pages/scripts
CF_API_TOKEN=... ./allowlist-add.sh parent@example.com manual
CF_API_TOKEN=... ./issue-magic-link.sh parent@example.com   # prints a 15-minute link; email it by hand
CF_API_TOKEN=... ./catalog-put.sh catalog.json
```

## Exact steps for Secret (do not use the "Digital Arbitrage Academy" app)

### 1. New PayPal REST app, named Peekabyss
In the Freedom Angel Corp PayPal Business developer dashboard (developer.paypal.com), create a **new Live** REST app named exactly `Peekabyss`. Do **not** reuse the existing app named "Digital Arbitrage Academy", and do not attach that app's webhook credential to these plans.

Copy the Live **Client ID** and **Secret**.

### 2. Webhook on that app
Add a webhook to the Peekabyss app:

- URL: `https://oaudrey.com/peekabyss/paypal-webhook`
- Events (and only these):
  - `BILLING.SUBSCRIPTION.ACTIVATED`
  - `BILLING.SUBSCRIPTION.CANCELLED`
  - `BILLING.SUBSCRIPTION.SUSPENDED`
  - `BILLING.SUBSCRIPTION.EXPIRED`

Copy the **Webhook ID**. Leave the webhook **disabled** or uncreated until the Worker secrets in step 3 are saved, then enable it. After it is on, also point the three Peekabyss subscription plans' webhook credential at this Peekabyss app (not Digital Arbitrage Academy).

### 3. Worker secrets on `peekabyss-pages`
Set these on the Cloudflare Worker `peekabyss-pages` (dashboard → Workers → peekabyss-pages → Settings → Variables and Secrets, or `wrangler secret put`). Never put values in git, in a PR, or in chat.

| Secret name | What it is |
| --- | --- |
| `PAYPAL_CLIENT_ID` | Live Client ID of the **Peekabyss** app |
| `PAYPAL_CLIENT_SECRET` | Live Secret of the **Peekabyss** app |
| `PAYPAL_WEBHOOK_ID` | Webhook ID from step 2 |

The Worker starts verifying signatures (`POST https://api-m.paypal.com/v1/notifications/verify-webhook-signature`) and updating the allowlist as soon as all three are present. No redeploy is required for secrets.

### 4. Optional, to turn on magic-link email later
Pick a From address on a domain we control (for example after adding `oaudrey.com` to Resend on the free plan). Then set:

| Secret name | What it is |
| --- | --- |
| `EMAIL_API_KEY` | Resend API key |
| `EMAIL_FROM` | A verified From address, such as `Peekabyss Members <members@oaudrey.com>` |

Until those exist, login tokens are stored but not emailed. Use `issue-magic-link.sh`.

## Privacy
A parent signs in. Kids do not make accounts. We store a SHA-256 hash of the grown-up's email, a short-lived login token, and one sign-in cookie. PayPal keeps payment records; we never see card numbers. No tracking or ads. Details: `/peekabyss/privacy`.
