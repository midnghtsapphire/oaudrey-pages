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
