# Regenerates deploy-cf.js (Cloudflare connector `execute` code) from worker.js.
# Uploads Worker peekabyss-pages and ensures its two routes exist (skips existing routes).
import json
w = open('worker.js').read()
code = """async () => {
  const a = '00f0d890c16aa8022f9d02d7e6123c35';
  const zid = 'e47de865ea298979b3aa0e407de15a7a';
  const code = %s;
  const metadata = { main_module: 'worker.js', compatibility_date: '2026-11-01', bindings: [] };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('worker.js', new Blob([code], { type: 'application/javascript+module' }), 'worker.js');
  const up = await cloudflare.request({ method: 'PUT', path: `/accounts/${a}/workers/scripts/peekabyss-pages`, body: form });
  const existing = (await cloudflare.request({ method: 'GET', path: `/zones/${zid}/workers/routes` })).result;
  const made = [];
  for (const pattern of ['oaudrey.com/peekabyss', 'oaudrey.com/peekabyss/*']) {
    if (existing.some(r => r.pattern === pattern)) { made.push({ pattern, skipped: 'exists' }); continue; }
    const r = await cloudflare.request({ method: 'POST', path: `/zones/${zid}/workers/routes`, body: { pattern, script: 'peekabyss-pages' } });
    made.push({ pattern, id: r.result.id });
  }
  return { uploaded: up.success, id: up.result?.id, made };
}""" % json.dumps(w)
open('deploy-cf.js', 'w').write(code)
