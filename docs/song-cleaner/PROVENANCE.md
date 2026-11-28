# Provenance

These files are copied as-is from the private repository
midnghtsapphire/emmyliette, branch feat/browser-cleaner (PR #3),
commit 1e14ffd5ae30d6b5020358561f7d5cef689dd6a7, folder web/cleaner/.

Copied on 2026-11-28. Only change for oaudrey.com: a <base href> tag in
index.html, so the page's relative ./styles.css and ./js/ paths also load
when the page is opened without a trailing slash (/apps/music/song-cleaner).

Copyright Freedom Angel Corp / Audrey Evans. All rights reserved.


## 2026-11-28 follow-up

- `README.md` and this provenance note were moved with `git mv` from
  `site/apps/music/song-cleaner/` to `docs/song-cleaner/`, so they are no
  longer published on oaudrey.com. The private source repo is named only
  here and in the pull request, not on the live site.
- The page title and heading were changed from "Cut cleaner" to
  "Song Cleaner". No other restyle.
- A site favicon (`site/favicon.ico`) was added: a simple amber G on the
  site navy, with no Auky art, linked from the public HTML pages.

- The page was restyled to match oaudrey.com (dark navy theme, site fonts,
  the same header, nav and footer as `/apps/music/`). Only `index.html`
  (the page wrapper) and `styles.css` changed. The audio logic in `js/`
  was not changed. The `<base href>` and favicon link were kept.
  Contrast meets WCAG AA (notes use the site muted color, not the quieter
  `.note` gray from other pages; Cut/Keep use darker red/green so white
  label text passes).
