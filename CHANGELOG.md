- 2026-12-16 — Added a Meet Audrey Evans page at /meetaudreyevans/ and a "Meet Audrey Evans" tab in the site menu, right after Papers, on Home, Apps, Music Tools, Song Cleaner, Sites, Books, Security and Bots. The page uses the same look as the other tabs. Its bio leads with AI enterprise architect for autonomous systems, full-stack senior developer and GIS mapping scientist, and says she is also a data scientist who loves to cook. The business contact is audrey@freedomangelcorps.com. The page loads its styles, theme script and icon from full https://oaudrey.com addresses, and its menu links point to oaudrey.com, so it still displays correctly if it is later served on its own at the root of meetaudreyevans.com. The Papers page menu is unchanged, because /papers is generated from site/papers/papers.json and checked against it. No pages removed, no Worker or DNS changes; the edge reads site/ from main.

- 2026-12-11 — Proofy: Added `tests/check-audit-assets.py`, a regression check that `/audit/` loads the checklist PDF and `assistant.js` from root-relative paths that exist under `site/`. It fails on the old relative paths. — Proofy · Assistant PROOF

- 2026-12-10 — Proofy: Fixed `/audit/` so the two checklist PDF links and the help-chat script load from the site root (`/exposure-audit-checklist.pdf`, `/assistant.js`). They were relative paths, which resolved under `/audit/` and returned 404, so the checklist downloads and the help chat did not load on the audit page. Call buttons unchanged. — Proofy · Assistant PROOF

- 2026-12-02 — WebForge: `/papers` now includes the SSRN preprints tied to Audrey's confirmed ORCID records. The page still shows only ORCID 0009-0004-9108-3995. Records with no ORCID tie stay off the page.

- 2026-12-02 — WebForge: Added `/papers`, a static list of public papers by Audrey Walter-Evans (ORCID 0009-0004-9108-3995 only). Titles, years, Zenodo, and DOIs. Concept DOI shown, latest version linked. No browser calls to ORCID or Zenodo. Papers link added on the site menu the same way Books is linked. `/papers` is served like `/books` and `/bots`: the Worker reads `site/papers/index.html` from main.

- 2026-12-02 — WebForge: Added a decorative crew scene to the home page. Auky and Lil Audrey move with the public-bot logos when the GitHub lines already on the page arrive. A still picture stays for reduced motion and for browsers that do not run scripts. No new network calls, no CDN, no tracking.

- 2026-12-01 — WebForge: The home page is now the oAudrey A Engine introduction (kiln, public GitHub crew, links to the Aloha product tabs). The exposure audit moved to /audit/ and was not deleted. Aloha, apps, books, bots, and sites were left in place. No Worker or DNS change; the edge reads site/ from main.

- 2026-12-02 — Proofy: Added an opt-in dark theme toggle ("Dark theme" button in the site menu). The inverted light theme stays the default. Files: `site/theme-dark.css` (the pre-2026-11-28 palette, header stays beige), `site/theme.js` (stores one value in this browser only; no tracking, no network calls). `tests/check-theme.py` now also checks WCAG AA for the dark palette. — Proofy · Assistant PROOF
- 2026-12-02 — Proofy: Fixed the /bots 404s. The board now loads `/bots/oaudrey-mascot.svg` and `/bots/team-connections.json` by absolute path (they 404ed at /bots without a trailing slash), and no longer asks for the missing `/audio/candyland-song.mp3` (the "Listen to the theme" link stays; set `data-src` on the audio element when a local file exists). — Proofy · Assistant PROOF
- 2026-12-02 — Proofy: Added Auky and Lil Audrey mascot art (`site/assets/mascots/`) and a "Meet Auky and Lil Audrey" section to the home page. The site menu now also links Corpus (corpus.oaudrey.com), MindMappr (mind-mapper.oaudrey.com), Minoan Midnight (`/minoan-midnight`) and Security (`/audit/`) on every page that has the site menu. Art only, no Linear A data. No tracking or analytics. — Proofy · Assistant PROOF
- 2026-12-02 — Proofy: Restored the card, button and heading styling on the home page that the 1 Dec A Engine rewrite had dropped (the page looked flat). CSS only, uses the theme variables. — Proofy · Assistant PROOF

- 2026-11-28 — WebForge: Also rewrite the visible Deck-to-Video footer label so it no longer shows meetaudreyevans.com after the href was pointed at OpenAudrey.

- 2026-11-28 — WebForge: Site tidy and a Books tab. Removed the internal “upload the PDF” note from the home page. Rewrote the Deck-to-Video footer (and structured-data author URL) from meetaudreyevans.com to https://oaudrey.com/openaudrey/. Hid Pretty Portions’ “Join 0 others” waitlist count until it is non-zero (oaudrey-app-paths Worker). Removed bot names from public pages, including the Sites blurb for the Aloha hub, and moved `site/README.md` out of the published tree. Confirmed /aloha product links were already marked Coming soon (no dead hrefs). Added `/books` with plain Amazon links for eight live titles (no affiliate tags, no prices). The soul2bowl README issue is on that site’s own origin and was left alone. The Pretty Portions and Deck-to-Video rewrites go live after Worker `oaudrey-app-paths` is redeployed.

- 2026-11-28 — WebForge: Sort the `/bots` live feed by most recently updated public pull requests so the board shows current work, not the oldest PRs.

- 2026-11-28 — WebForge: Replaced the Bots tab recovery notice with MarketShipper's "Agents that show their work" board at `/bots`. Added `/api/team` and `/api/hub` on Worker `oaudrey-pages` (public GitHub fields only; no private repo names). The board works unauthenticated against public data and shows a "Feed connecting…" state until a feed is available. `GITHUB_READ_TOKEN` is a Worker secret, set separately, and is not in this repo. The API routes go live after the Worker is redeployed. Removed the red recovery banner from Home and Bots.

# Changelog

- 2026-11-28 — WebForge: Wired working Gumroad checkout links on `/apps` and `/sites` for every published Angel Reporter product (Deck-to-Video Playbook $19 and Full Kit $49, GitHub Free Toolkit Pro Pack $9+, Revvel AI Skills Vault $99, the $29 skill packs, and the $1 SEO skill). Labeled Music Tools, OpenAudrey, Freedom Angel Corps, Sakura and Meet Audrey as Free. Labeled EcoAnchor, Project Face, soul2bowl, Pretty Portions and the Aloha hub ventures as Coming soon, with no dead buy buttons. Exposure audit stays a book-a-call path (no Gumroad listing). Deck-to-video.oaudrey.com checkout was already correct and was left unchanged. No Worker or DNS changes.

- 2026-11-28 — WebForge: Homepage nav now lists Home, Apps, Music Tools, Sites, Aloha, Peekabyss, OpenAudrey, Wiki and Bots, and wraps so the tabs stay visible. Added `/sites` and `/bots`. The home and Bots pages carry a red recovery banner because Kimi’s realtime GitHub bots page was not found. Published Kimi’s Nov 12 Hawaiian hub draft as-is at `/aloha/` (only the web app start URL was pointed at that path). Exposure-audit homepage copy is unchanged. No Worker or DNS changes.

- 2026-11-28 — CorpusBot: Added a Peekabyss tab to the site nav (`/peekabyss`) on the home, Apps and Music Tools pages. Added source for a refreshed Peekabyss home page in `docs/peekabyss-pages/` (Luci, Tavi, Count Like a Minoan, YouTube link; TikTok, Instagram and Facebook links commented out). The new page goes live only when Worker `peekabyss-pages` is re-uploaded. No DNS, route or Worker changes in this PR.

- 2026-11-28 — WebForge: Restyled the Song Cleaner page at `/apps/music/song-cleaner/` to match the site’s dark navy look, fonts, header and footer. CSS and page wrapper only; audio logic in `js/` unchanged. No Worker or DNS changes.

- 2026-11-28 — WebForge: Folded the AI-artifact song scrubber into the Song Cleaner on `/apps/music/` (its auto artifact cuts also cover AI artifacts) and removed the separate coming-soon card. Updated the Music Tools blurb on `/apps`. No Worker or DNS changes.

- 2026-11-28 — WebForge: Song Cleaner follow-up: moved `README.md` and `PROVENANCE.md` out of `site/` (now `docs/song-cleaner/`) so they are not published; renamed the page title and heading to Song Cleaner; added a simple site favicon at `/favicon.ico`. No Worker or DNS changes.

- 2026-11-28 — IndexRunner: Added a wiki-style documentation folder `docs/wiki/` (Home, Index, one page per oaudrey.com surface and subdomain). Docs only; no site files changed.

- 2026-11-28 — WebForge: Added Music Tools sub-tab at `/apps/music/` with coming-soon cards for the AI-artifact song scrubber and Song Cleaner. No Worker, DNS, or live-tool-link changes in this PR.
- 2026-11-28 — WebForge: Added the free in-browser Song Cleaner at `/apps/music/song-cleaner/`, copied as-is from emmyliette PR #3 (feat/browser-cleaner @ 1e14ffd, web/cleaner/) with one fix (a `<base href>` so assets load without a trailing slash). Linked it from the Music Tools card. No Worker or DNS changes.

## 2026-12-11 — auto-heal — auto-heal: actions_billing_lock (1 file(s))

- `.github/workflows/smoke.yml`
- Generated by `revvel-standards/scripts/auto-heal/detect_and_heal.py`. Add-only; nothing deleted.
