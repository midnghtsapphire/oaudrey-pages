# Regenerates worker.js by replacing the inlined INDEX_HTML, PRIVACY_HTML and TERMS_HTML
# constants in worker.js with the current index.html, privacy.html and terms.html.
# Usage: python3 build-worker.py   (then python3 build-deploy.py for the connector upload code)
import json, re
w = open('worker.js').read()
for name, f in (('INDEX_HTML', 'index.html'), ('PRIVACY_HTML', 'privacy.html'), ('TERMS_HTML', 'terms.html')):
    h = json.dumps(open(f).read())
    w, n = re.subn(r'^const %s = .*;$' % name, lambda m: 'const %s = %s;' % (name, h), w, flags=re.M)
    assert n == 1, name
open('worker.js', 'w').write(w)
