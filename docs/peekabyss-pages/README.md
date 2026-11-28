# Peekabyss pages (oaudrey.com/peekabyss)

Source for the Cloudflare Worker `peekabyss-pages`, which serves only `oaudrey.com/peekabyss` and `oaudrey.com/peekabyss/*` (routes already exist; more specific than the `oaudrey-pages` routes). The HTML is inlined in `worker.js`, same convention as `docs/oaudrey-pages/` and `docs/oaudrey-app-paths/`.

- `index.html`: the Peekabyss home page (channel, Luci, Tavi, Count Like a Minoan, YouTube link). Content-only change on 2026-11-28; the old page is kept as `index.html.superseded-2026-11-28`.
- `privacy.html`, `terms.html`: unchanged (Google OAuth / YouTube API audit pages).
- `worker.js`: regenerated with `python3 build-worker.py`. Only `INDEX_HTML` differs from `worker.js.superseded-2026-11-28`.
- `build-deploy.py`: writes `deploy-cf.js` for the Cloudflare connector upload.

## Not live until the Worker is re-uploaded
Merging this PR puts the **Peekabyss nav tab** live on the main site immediately (the `oaudrey-pages` Worker reads `site/` from `main`). The new `/peekabyss` page only appears after `peekabyss-pages` is re-uploaded from `worker.js` (an owner-approved production step). Until then the tab opens the current minimal Peekabyss page.

Rollback: re-upload `worker.js.superseded-2026-11-28` under the same Worker name.

No scripts, no embeds, no cookies, no tracking or affiliate code; CSP stays `default-src 'none'; style-src 'unsafe-inline'`. Social links for TikTok, Instagram and Facebook are commented out in `index.html` until those accounts exist.

## 2026-11-28 (later): Membership & School section
- `index.html` gains a **Membership & School** section (`#membership`) and a header link. Both join buttons are disabled "coming soon" spans (no links, no scripts, no PayPal code). No prices are shown until Audrey approves them.
- Previous versions kept as `index.html.superseded-2026-11-28-pre-membership` and `worker.js.superseded-2026-11-28-pre-membership`.
- Rollback: re-upload `worker.js.superseded-2026-11-28-pre-membership` under Worker name `peekabyss-pages`.
- Plan and draft PayPal specs live in `midnghtsapphire/peekabyss` under `membership/` and `school/`.

## 2026-11-28 (PayPal): join buttons on
- Membership section now has three plain `<a>` links to PayPal subscription plans (Explorer Monthly $4.99, Explorer Yearly $39, Founding Family Yearly $29, labeled "First 50 families"), plus a `#thanks` section. No scripts, no pixels, CSP unchanged.
- **The 50-family cap is manual.** PayPal cannot cap subscribers. When 50 founding families have joined, turn the Founding Family plan OFF in the PayPal dashboard and remove its card from `index.html`.
- Rollback: re-upload `worker.js.superseded-2026-11-28-pre-paypal` as Worker `peekabyss-pages` (restores the "coming soon" buttons).

## 2026-11-28 (member gate)
- `/peekabyss/members` is a grown-up magic-link login, gated on KV `peekabyss-members` (hashed emails). `/peekabyss/paypal-webhook` exists but returns 503 until Secret sets `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET` and `PAYPAL_WEBHOOK_ID` from a **new** PayPal app named Peekabyss (not Digital Arbitrage Academy).
- Email sending is not on yet (Email Routing is inbound only). See `MEMBERS.md` for Secret's steps and the manual `scripts/allowlist-add.sh` / `issue-magic-link.sh`.
- Public pages stay cookie-free and script-free. The members area sets one `peekabyss_session` cookie after sign-in. Privacy and terms were updated to say so.
- Rollback: re-upload `worker.js.superseded-2026-11-28-pre-gate`.
- Source of the Worker logic is `worker-logic.js`. Run `python3 build-worker.py` then `python3 build-deploy.py` after HTML or logic changes. `node test-gate.mjs` is the local test (it does not send mail).
