# Minoan Midnight members gate

Built 28 November 2026, ported from the Peekabyss gate and kept fully separate. The person who paid signs in at `https://oaudrey.com/minoan-midnight/members` with a magic link. The page is gated on a Cloudflare KV allowlist of **hashed** subscriber emails. No Cloudflare Access, no card, no tracking, no scripts, no pixels.

Worker: `minoan-midnight-pages`. KV namespace: `minoan-midnight-members` (`52def913dcdb4162adf5f415b08a36c6`), bound as `MM_MEMBERS`.

Rollback: re-upload `worker.js.superseded-2026-11-28-pre-gate` as Worker `minoan-midnight-pages` (that build has no members routes). Public HTML copy: `index.html.superseded-2026-11-28-pre-gate`.

The channel is for ages 13 and up, and is not made for kids. Membership must be paid by someone 18 or older, or by a parent or guardian.

## What is live
- `GET /minoan-midnight` is the public page, with PayPal join links for the three Night Owl plans and a `#thanks` section. If `meta:founding-count` is 50 or more, the Worker hides the founding join button.
- `GET /minoan-midnight/thanks` is the PayPal return page (HTTP 200).
- `GET /minoan-midnight/members` shows the sign-in form and **denies** anyone who is not signed in. The catalog of unlisted YouTube links is shown only after a valid magic link. The catalog starts empty.
- `POST /minoan-midnight/members` always returns the same "if that address is on the list" message. It never puts a link in the HTML. It only stores a one-time token when the hashed email is an **active** member.
- `GET /minoan-midnight/members/auth?token=` sets one `minoan_midnight_session` cookie (`HttpOnly; Secure; SameSite=Lax; Path=/minoan-midnight/members`) and then expires the token.
- `POST /minoan-midnight/paypal-webhook` returns HTTP 503 until `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET` and `PAYPAL_WEBHOOK_ID` are set on this Worker. After they exist, unsigned or invalid signatures return HTTP 400. PayPal already points its webhook at this URL.
- Email sending uses [Resend](https://resend.com) when `EMAIL_API_KEY` and `EMAIL_FROM` are set. The From address should be `Minoan Midnight <night@oaudrey.com>`. Until then, Secret runs `scripts/issue-magic-link.sh` and emails the link by hand. **No mail was sent while building or testing this.**
- The 50-member founding cap is counted in KV (`meta:founding-count`, `founder:*`). The site hides the founding button at 50. The plan should also be turned OFF in PayPal; the Monday 8:50 AM laptop watch reminds Secret to do that. PayPal itself has no subscriber cap.

## KV shape (no plaintext emails)
| Key | Value |
| --- | --- |
| `member:<sha256(lowercase email)>` | `{"status":"active\|cancelled\|suspended\|expired","source":"paypal\|manual","plan":"P-...","updated":"..."}` |
| `login:<64-hex>` | `{ "h": "<hash>", "exp": <ms> }` (15 minutes, one-time) |
| `session:<64-hex>` | `{ "h": "<hash>", "status":"active", "exp": <ms> }` (14 days) |
| `catalog` | `{ "videos": [ { "title", "url", "minutes", "description" } ] }` |
| `founder:<hash>` | `1` while that household is on the Founding Night Owl plan (idempotent cap count) |
| `meta:founding-count` | integer as a string, recounted from `founder:*` keys |
| `webhook:<paypal-transmission-id>` | `1` (idempotency) |

## Manual allowlist (until the webhook secrets are bound)
Run only by Audrey or Secret, with a Cloudflare API token that can write this KV namespace. Do not put the token or the email in git or in a public chat.

```bash
cd docs/minoan-midnight-pages/scripts
CF_API_TOKEN=... ./allowlist-add.sh member@example.com manual
CF_API_TOKEN=... ./issue-magic-link.sh member@example.com   # prints a 15-minute link; email it by hand
CF_API_TOKEN=... ./catalog-put.sh catalog.json
```

## Exact steps for Secret

The Live PayPal app **Minoan Midnight**, the three plans, and the webhook already exist. Bind these secrets on Worker `minoan-midnight-pages` (dashboard → Workers → minoan-midnight-pages → Settings → Variables and Secrets, or `wrangler secret put`). Never put values in git, in a PR, or in chat.

| Secret name | What it is |
| --- | --- |
| `PAYPAL_CLIENT_ID` | Live Client ID of the **Minoan Midnight** PayPal app (not Peekabyss, not Digital Arbitrage Academy) |
| `PAYPAL_CLIENT_SECRET` | Live Secret of that same app |
| `PAYPAL_WEBHOOK_ID` | Webhook ID for `https://oaudrey.com/minoan-midnight/paypal-webhook` |
| `EMAIL_API_KEY` | Resend API key (a sending-only key, separate from Peekabyss if possible) |
| `EMAIL_FROM` | `Minoan Midnight <night@oaudrey.com>` (add and verify this From on the existing Resend account) |

The Worker starts verifying signatures (`POST https://api-m.paypal.com/v1/notifications/verify-webhook-signature`) as soon as the three PayPal secrets are present. No redeploy is required for secrets. The KV namespace and `MM_MEMBERS` binding are created with the Worker upload.

## Privacy
The person who paid signs in. We store a SHA-256 hash of that email, a short-lived login token, and one sign-in cookie. PayPal keeps payment records; we never see card numbers. There are no ads, and no tracking beyond cookie-free Cloudflare Web Analytics. `/privacy` and `/terms` also cover YouTube API Services for the OAuth app. Details: `/minoan-midnight/privacy`.

Credit line: Minoan Midnight is a project of Freedom Angel Corp, a Colorado nonprofit corporation.
