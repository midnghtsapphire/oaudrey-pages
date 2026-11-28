# Regenerates deploy-cf.js (Cloudflare connector `execute` code) from worker.js.
# Uploads Worker minoan-midnight-pages, binds KV minoan-midnight-members as MM_MEMBERS,
# keeps any existing secrets, and leaves existing routes in place.
import json
from pathlib import Path
root = Path(__file__).resolve().parent
w = (root / 'worker.js').read_text()
# Namespace id is not a secret (it only identifies the minoan-midnight-members KV).
NS = '52def913dcdb4162adf5f415b08a36c6'
code = """async () => {
  const a = '00f0d890c16aa8022f9d02d7e6123c35';
  const zid = 'e47de865ea298979b3aa0e407de15a7a';
  const kvId = %s;
  const code = %s;
  let keep = [];
  try {
    const settings = await cloudflare.request({ method: 'GET', path: `/accounts/${a}/workers/scripts/minoan-midnight-pages/settings` });
    keep = (settings.result?.bindings || []).filter(b => b.type === 'secret_text');
  } catch (e) { keep = []; }
  const bindings = [{ type: 'kv_namespace', name: 'MM_MEMBERS', namespace_id: kvId }, ...keep];
  const metadata = { main_module: 'worker.js', compatibility_date: '2026-11-01', bindings };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('worker.js', new Blob([code], { type: 'application/javascript+module' }), 'worker.js');
  const up = await cloudflare.request({ method: 'PUT', path: `/accounts/${a}/workers/scripts/minoan-midnight-pages`, body: form });
  const existing = (await cloudflare.request({ method: 'GET', path: `/zones/${zid}/workers/routes` })).result;
  const made = [];
  for (const pattern of ['oaudrey.com/minoan-midnight', 'oaudrey.com/minoan-midnight/*']) {
    if (existing.some(r => r.pattern === pattern)) { made.push({ pattern, skipped: 'exists' }); continue; }
    const r = await cloudflare.request({ method: 'POST', path: `/zones/${zid}/workers/routes`, body: { pattern, script: 'minoan-midnight-pages' } });
    made.push({ pattern, id: r.result.id });
  }
  return { uploaded: up.success, id: up.result?.id, bindings: bindings.map(b => ({ type: b.type, name: b.name })), made };
}""" % (json.dumps(NS), json.dumps(w))
(root / 'deploy-cf.js').write_text(code)
print('wrote', root / 'deploy-cf.js', 'bytes', (root / 'deploy-cf.js').stat().st_size)
