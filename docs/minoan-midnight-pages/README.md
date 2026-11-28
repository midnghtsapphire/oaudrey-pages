# Minoan Midnight pages (oaudrey.com/minoan-midnight)

Source for the Cloudflare Worker `minoan-midnight-pages`, serving only `oaudrey.com/minoan-midnight` and `oaudrey.com/minoan-midnight/*`. It shares nothing with `peekabyss-pages`.

- `index.html`: landing page, "two stamps" explainer, Membership & School with three PayPal join links, a `#thanks` section, and a Members nav link.
- `privacy.html`, `terms.html`: served at `/minoan-midnight/privacy` and `/minoan-midnight/terms` (HTTP 200). Modeled for Google OAuth Branding (13+): YouTube API Services, YouTube Terms of Service, Google Privacy Policy, how to revoke access, no ads or tracking beyond cookie-free Cloudflare Web Analytics, contact night@oaudrey.com, and the Freedom Angel Corp credit line.
- `worker-logic.js`: membership gate, PayPal webhook, founding-cap hide, `/thanks` route.
- `worker.js`: generated with `python3 build-worker.py`.
- `build-deploy.py`: writes `deploy-cf.js` for the Cloudflare connector upload.
- `MEMBERS.md`: KV shape and the secrets Secret still has to bind.
- Same safety as Peekabyss pages: no scripts, ads, embeds or affiliate code on public pages; no tracking beyond cookie-free Cloudflare Web Analytics; strict CSP. Public pages set no cookies. The members area sets one `minoan_midnight_session` cookie after sign-in.

## 2026-11-28 (member gate)
- Join buttons use the live Night Owl plans. `/minoan-midnight/thanks` and `/minoan-midnight/paypal-webhook` are real routes. The webhook returns 503 until the three `PAYPAL_*` secrets are set on this Worker.
- Rollback: re-upload `worker.js.superseded-2026-11-28-pre-gate` as Worker `minoan-midnight-pages`.
- After HTML or logic changes, run `python3 build-worker.py` then `python3 build-deploy.py`. `node test-gate.mjs` is the local test (it does not send mail).
