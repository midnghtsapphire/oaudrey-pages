# oaudrey-pages

Public landing page for oaudrey.com. Deployed to Cloudflare Pages by GitHub Actions.

- `site/` — the static page, assistant and checklist
- `.github/workflows/pages.yml` — deploy on push to main
- Secrets required: `CLOUDFLARE_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`

No tracking, no watermarks, no external dependencies.

- 2026-11-26 — Grok Bot (Epigraphy Pipeline): Person `sameAs` ORCID in `site/index.html` switched from 0009-0005-0663-7832 to 0009-0004-9108-3995, at Audrey Evans's request: "i would rather it point to my new one".

- 2026-11-27 — WebForge: Added an Apps directory at `site/apps/index.html` (`/apps`) and a Home / Apps nav on the landing page. Landing-page copy is unchanged. Draft PR only; not deployed.
- 2026-11-28 — WebForge: `/apps` now lists live products and sites on their own oaudrey.com subdomains (served by Worker `oaudrey-app-paths`, source in `docs/oaudrey-app-paths/`). Approved by Audrey 2026-11-28. Not merged by the author.

- 2026-11-28 — WebForge: Added a Music Tools sub-tab at `site/apps/music/index.html` (`/apps/music/`) with coming-soon cards for the AI-artifact song scrubber and Song Cleaner. No live tool links. Approved by Audrey 2026-11-28.

- 2026-11-28 — WebForge: Folded the AI-artifact song scrubber into the Song Cleaner on `/apps/music/` and removed the separate coming-soon card. The Song Cleaner card and the `/apps` Music Tools blurb now mention its auto artifact cuts, including AI artifacts.
- 2026-11-28 — WebForge: Site nav lists Home, Apps, Music Tools, Sites, Aloha, Peekabyss, OpenAudrey, Wiki and Bots. `/sites` is the subdomain directory. `/bots` is a recovery notice for the missing realtime GitHub bots page. `/aloha/` is Kimi’s Hawaiian hub draft, published as written. Landing-page audit copy is unchanged.
