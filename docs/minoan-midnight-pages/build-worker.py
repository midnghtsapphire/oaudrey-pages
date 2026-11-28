# Regenerates worker.js by replacing the inlined INDEX_HTML constant with index.html.
import json, re
w = open('worker.js').read()
h = json.dumps(open('index.html').read())
w, n = re.subn(r'^const INDEX_HTML = .*;$', lambda m: 'const INDEX_HTML = %s;' % h, w, flags=re.M)
assert n == 1
open('worker.js', 'w').write(w)
