# Minoan Midnight pages (oaudrey.com/minoan-midnight)

Source for a **new, separate** Cloudflare Worker `minoan-midnight-pages`, serving only `oaudrey.com/minoan-midnight` (and `/minoan-midnight/*`). It shares nothing with `peekabyss-pages`.

- `index.html`: landing page, "two stamps" explainer, Membership & School with **disabled "Coming soon"** buttons (no PayPal links yet; the PayPal product does not exist).
- `worker.js`: generated with `python3 build-worker.py`.
- Same safety as Peekabyss pages: no scripts, cookies, embeds, tracking or affiliate code; strict CSP.

## Not live until deployed
Merging only stores the source. To go live, upload `worker.js` as Worker `minoan-midnight-pages` and add routes `oaudrey.com/minoan-midnight` and `oaudrey.com/minoan-midnight/*` (owner-approved production step). Rollback: remove the two routes.

When Secret creates the PayPal plans (spec: `midnghtsapphire/minoan-midnight` `membership/PAYPAL-DRAFT-SPECS.md`), replace the three disabled spans with plain `<a>` subscribe links and add a `#thanks` section, as was done for Peekabyss.
