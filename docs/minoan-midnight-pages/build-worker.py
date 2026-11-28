# Regenerates worker.js from the HTML files plus worker-logic.js.
# Usage: python3 build-worker.py   (then python3 build-deploy.py)
import json, pathlib
root = pathlib.Path(__file__).resolve().parent
parts = [
    '// Minoan Midnight pages Worker. Serves only oaudrey.com/minoan-midnight and oaudrey.com/minoan-midnight/*.',
    '// Routes: oaudrey.com/minoan-midnight, oaudrey.com/minoan-midnight/*. Every other path stays on its existing handler.',
    '// Public pages: no cookies, no tracking, no scripts. Members area: one sign-in cookie, see MEMBERS.md.',
    '// Source: index.html, privacy.html, terms.html, and worker-logic.js in this folder.',
]
for name, f in (('INDEX_HTML', 'index.html'), ('PRIVACY_HTML', 'privacy.html'), ('TERMS_HTML', 'terms.html')):
    parts.append('globalThis.%s = %s;' % (name, json.dumps((root / f).read_text())))
parts.append((root / 'worker-logic.js').read_text())
(root / 'worker.js').write_text('\n'.join(parts))
print('wrote', root / 'worker.js', 'bytes', (root / 'worker.js').stat().st_size)
