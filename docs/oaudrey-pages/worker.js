// oaudrey-pages edge server (Git-Master, 2026-11-19; IndexRunner, 2026-11-28).
// Serves site/ from midnghtsapphire/oaudrey-pages@main for oaudrey.com and www.oaudrey.com.
// /openaudrey and /openaudrey/* are proxied from the Cloudflare Pages project
// openaudrey-site (https://openaudrey-site.pages.dev), with tax-ID and server-detail
// redaction at the edge. Peekabyss stays on the peekabyss-pages Worker (more-specific
// routes). GET/HEAD only; no cookies forwarded or set. Cloudflare Web Analytics is
// allowed (zone-level, cookie-free).
// /api/team and /api/hub serve the public GitHub bots board at /bots.
// They read env.GITHUB_READ_TOKEN when set and never log or return it.
// Unauthenticated requests still load public-repo activity when GitHub allows it.
// These routes go live only after Worker oaudrey-pages is redeployed.
// Rollback: point SRC back at a earlier commit
// and/or remove the /openaudrey branch below; do not delete routes or DNS.
const SRC = 'https://raw.githubusercontent.com/midnghtsapphire/oaudrey-pages/main/site';
const OA_ORIGIN = 'https://openaudrey-site.pages.dev';
const TYPES = {
  html: 'text/html; charset=utf-8',
  js: 'application/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  pdf: 'application/pdf',
  txt: 'text/plain; charset=utf-8',
  md: 'text/plain; charset=utf-8',
  png: 'image/png',
  jpg: 'image/jpeg',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  json: 'application/json',
  xml: 'application/xml; charset=utf-8',
};

function isBlockedOpenAudreyPath(pathname) {
  const p = pathname.replace(/\/+$/, '') || '/';
  return /^\/openaudrey\/(core|deploy)(\/|$)/.test(p)
    || p === '/openaudrey/package.json'
    || p === '/openaudrey/package-lock.json'
    || p === '/openaudrey/audit-codebase.sh'
    || p === '/openaudrey/baseline_audit.txt'
    || p === '/openaudrey/docs/audit-codebase.sh';
}
function redactOpenAudrey(body) {
  body = body.replace(/(Federal\s+EIN:?\s*)\d{2}-\d{7}/gi, '$1[redacted]');
  body = body.replace(/(\bEIN:?\s*)\d{2}-\d{7}/g, '$1[redacted]');
  body = body.replace(/\b\d{2}-\d{7}\b/g, '[redacted]');
  body = body.replace(/vault\.freedomangelcorps\.com/gi, '[redacted]');
  body = body.replace(/127\.0\.0\.1:3001/g, '[redacted]');
  body = body.replace(/(?<![\d.])(?!127\.)(?!0\.)(?!255\.)(?:\d{1,3}\.){3}\d{1,3}(?![\d.])/g, '[redacted]');
  body = body.replace(/<pre[^>]*>[\s\S]*?(droplet|do-deploy|pm2 start|Caddy \(TLS\))[\s\S]*?<\/pre>/gi, () => {
    return '<pre>[Infrastructure details redacted]</pre>';
  });
  body = body.replace(/```[\s\S]*?(droplet|do-deploy|pm2 start)[\s\S]*?```/gi, () => {
    return '```\n[Infrastructure details redacted]\n```';
  });
  body = body.replace(/<h2[^>]*id="control-server-api"[^>]*>[\s\S]*?(?=<h2\b)/i, '<h2 id="control-server-api">Control Server API</h2><p>[Internal control API details redacted]</p>\n');
  body = body.replace(/Caddy \(TLS\) → Vault \(8200\)/g, '[redacted]');
  body = body.replace(/Caddy → Vault :8200/g, '[redacted]');
  body = body.replace(/Daily encrypted backups → DO\s*Spaces/gi, '[redacted]');
  body = body.replace(/node deploy\/do-deploy\.js[^\n<]*/g, '[redacted]');
  body = body.replace(/deploy\/do-deploy\.js/g, '[redacted]');
  body = body.replace(/deploy\/droplet-config\.json/g, '[redacted]');
  body = body.replace(/pm2 start[^\n<]*/g, '[redacted]');
  body = body.replace(/pm2 save/g, '[redacted]');
  body = body.replace(/pm2 startup/g, '[redacted]');
  return body;
}
function isRedactableType(ct) {
  return /text\/html|text\/plain|text\/markdown|text\/x-markdown|text\/xml|application\/json|application\/javascript|application\/xml|text\/javascript/.test(ct);
}

async function serveOpenAudrey(req, u) {
  if (u.pathname === '/openaudrey') {
    u.pathname = '/openaudrey/';
    return Response.redirect(u.toString(), 301);
  }
  if (isBlockedOpenAudreyPath(u.pathname)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } });
  }
  const target = OA_ORIGIN + u.pathname + u.search;
  const h = new Headers();
  for (const k of ['range', 'accept', 'accept-encoding', 'if-none-match', 'if-modified-since', 'accept-language']) {
    const v = req.headers.get(k); if (v) h.set(k, v);
  }
  h.set('user-agent', 'Mozilla/5.0 (compatible; oaudrey-pages)');
  const r = await fetch(target, { method: req.method, headers: h, redirect: 'manual' });
  if (r.status >= 300 && r.status < 400) {
    let to = r.headers.get('location') || '/openaudrey/';
    if (to.startsWith(OA_ORIGIN)) to = to.slice(OA_ORIGIN.length) || '/';
    if (to.startsWith('/')) {
      const dest = new URL(u.toString());
      dest.pathname = to.split('?')[0];
      return Response.redirect(dest.toString(), r.status);
    }
    return Response.redirect(to, r.status);
  }
  const out = new Headers();
  for (const k of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'etag', 'last-modified', 'cache-control']) {
    const v = r.headers.get(k); if (v) out.set(k, v);
  }
  out.set('x-content-type-options', 'nosniff');
  out.set('referrer-policy', 'strict-origin-when-cross-origin');
  const ct = (r.headers.get('content-type') || '').toLowerCase();
  if (req.method === 'GET' && r.status === 200 && isRedactableType(ct)) {
    let body = redactOpenAudrey(await r.text());
    out.delete('content-length'); out.delete('etag'); out.delete('content-range');
    out.set('cache-control', 'public, max-age=300');
    return new Response(body, { status: 200, headers: out });
  }
  return new Response(req.method === 'HEAD' ? null : r.body, { status: r.status, headers: out });
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/api/team' || u.pathname === '/api/hub') {
      return serveBotsApi(req, env, u.pathname);
    }

    if (u.hostname === 'www.oaudrey.com') {
      u.hostname = 'oaudrey.com';
      return Response.redirect(u.toString(), 301);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    if (u.pathname === '/openaudrey' || u.pathname.startsWith('/openaudrey/')) {
      return serveOpenAudrey(req, u);
    }
    // Extensionless paths such as /books, /bots and /papers are files under site/.
    // /papers and /papers/ both resolve to site/papers/index.html.
    let p = u.pathname;
    if (p.endsWith('/')) p += 'index.html';
    if (p === '/lander') return Response.redirect('https://oaudrey.com/', 301);
    const ext = (p.split('.').pop() || '').toLowerCase();
    let r = await fetch(SRC + p, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (r.status === 404 && !p.includes('.')) {
      r = await fetch(SRC + p + '/index.html', { cf: { cacheTtl: 300 } });
    }
    if (!r.ok) {
      return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } });
    }
    const h = new Headers();
    h.set('content-type', TYPES[ext] || TYPES.html);
    h.set('cache-control', 'public, max-age=300');
    h.set('x-content-type-options', 'nosniff');
    return new Response(r.body, { status: 200, headers: h });
  },
};

// --- Public bots board API (allowlisted fields only; no private repo names, secrets, or internal IDs) ---
const BOTS_TTL_MS = 5 * 60 * 1000;
const BOTS_SHORT_TTL_MS = 60 * 1000;
const BOTS_OWNER = 'midnghtsapphire';
const BOTS_SEED_REPOS = ['midnghtsapphire/oaudrey-pages'];
const BOTS_MAX_REPOS = 5;
const BOTS_MAX_PRS = 8;
const botsCache = new Map();
const botsGate = { remaining: null, resetAt: 0, until: 0, strikes: 0 };

const SERVICE_CATALOG = {
  circleci: { id: 'circleci', name: 'CircleCI', logo: '/bots/logos/circleci.svg' },
  sonarcloud: { id: 'sonarcloud', name: 'SonarCloud', logo: '/bots/logos/sonarcloud.svg' },
  cursor: { id: 'cursor', name: 'Cursor', logo: '/bots/logos/cursor.png' },
  cubic: { id: 'cubic', name: 'Cubic', logo: '/bots/logos/cubic.png' },
  gitar: { id: 'gitar', name: 'Gitar', logo: '/bots/logos/gitar.png' },
  gitguardian: { id: 'gitguardian', name: 'GitGuardian', logo: '/bots/logos/gitguardian.png' },
  'github-actions': { id: 'github-actions', name: 'GitHub Actions', logo: '/bots/logos/github-actions.svg', billing: true },
  devin: { id: 'devin', name: 'Devin', logo: '/bots/logos/devin.png' },
};

const SLUG_TO_ID = {
  circleci: 'circleci',
  sonarqubecloud: 'sonarcloud',
  sonarcloud: 'sonarcloud',
  cursor: 'cursor',
  'cubic-dev-ai': 'cubic',
  cubic: 'cubic',
  'gitar-bot': 'gitar',
  gitguardian: 'gitguardian',
  'github-actions': 'github-actions',
  devin: 'devin',
  'devin-ai-integration': 'devin',
};

const LOGIN_TO_ID = {
  'cursor[bot]': 'cursor',
  cursor: 'cursor',
  'gitar-bot[bot]': 'gitar',
  'sonarqubecloud[bot]': 'sonarcloud',
  'gitguardian[bot]': 'gitguardian',
  'cubic-dev-ai[bot]': 'cubic',
  'github-actions[bot]': 'github-actions',
};

const CONVENTIONAL = /^(feat|fix|docs|chore|refactor|test|ci|style|perf|build|revert)(\([^)]+\))?$/i;
const REVIEW_ACTORS = new Set(['cursor', 'cubic', 'gitar', 'devin']);

function redactPublic(text) {
  return String(text || '')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted]')
    .replace(/\b(?:ghp_|github_pat_|gho_|sk_live_|sk_test_|xox[baprs]-|AKIA)[A-Za-z0-9_-]{4,}/g, '[redacted]')
    .replace(/\b(?:token|key|secret|password)\s*[:=]\s*\S+/gi, '[redacted]')
    .replace(/https?:\/\/[^\s)]+\?[^\s)]+/g, (url) => url.split('?')[0]);
}

function safeUrl(url) {
  try {
    const parsed = new URL(String(url));
    parsed.search = '';
    parsed.hash = '';
    if (parsed.protocol !== 'https:') return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

function publicPrUrl(url, allow) {
  const clean = safeUrl(url);
  const match = clean.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)$/);
  if (!match) return '';
  const full = match[1] + '/' + match[2];
  if (!allow.has(full)) return '';
  return clean;
}

function firstSentences(text, count = 2) {
  const clean = redactPublic(text).replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const parts = clean.split(/(?<=[.!?])\s+/);
  return parts.slice(0, count).join(' ').slice(0, 280);
}

function authorFromTitle(title, login) {
  const match = String(title || '').match(/^\*{0,2}\s*([^:*\n]{1,60}?)\s*\*{0,2}:/);
  if (match) {
    const name = match[1].trim();
    if (name && !CONVENTIONAL.test(name)) return name;
  }
  return login || 'unknown';
}

function serviceIdFromSlug(slug) {
  if (!slug) return null;
  return SLUG_TO_ID[slug] || null;
}

function serviceIdFromContext(context) {
  const value = String(context || '').toLowerCase();
  if (value.startsWith('ci/circleci')) return 'circleci';
  if (value.includes('devin')) return 'devin';
  if (value.includes('sonar')) return 'sonarcloud';
  return null;
}

function catalogEntry(id) {
  if (!id) return null;
  if (SERVICE_CATALOG[id]) return SERVICE_CATALOG[id];
  return { id, name: id, logo: null };
}

function classifyCheck(run) {
  const id = serviceIdFromSlug(run?.app?.slug);
  const billing = id === 'github-actions';
  const at = run?.completed_at || run?.started_at || null;
  const name = typeof run?.name === 'string' ? run.name.slice(0, 120) : 'check';
  if (billing) {
    return { id, name, status: 'skipped (billing)', billing: true, at, title: '', summary: '', via: 'check_run' };
  }
  const state = run?.status;
  const conclusion = run?.conclusion;
  let status = 'none';
  if (state === 'queued' || state === 'in_progress' || state === 'pending' || state === 'waiting' || state === 'requested') {
    status = 'pending';
  } else if (conclusion === 'success') status = 'passing';
  else if (conclusion === 'failure' || conclusion === 'timed_out' || conclusion === 'startup_failure' || conclusion === 'action_required') {
    status = 'failing';
  }
  return {
    id,
    name,
    status,
    billing: false,
    at,
    via: 'check_run',
    title: typeof run?.output?.title === 'string' ? run.output.title : '',
    summary: typeof run?.output?.summary === 'string' ? run.output.summary : '',
  };
}

function commitSubject(event) {
  const message = event?.message || event?.commit?.message || '';
  const line = String(message).split('\n')[0].trim();
  return redactPublic(line).slice(0, 180);
}

function streamTime(item, stream) {
  if (stream === 'check') return item?.completed_at || item?.started_at || '';
  if (stream === 'status') return item?.updated_at || item?.created_at || '';
  return item?.updated_at || item?.created_at || item?.submitted_at || item?.author?.date || '';
}

function sortStream(items, stream) {
  return [...(items || [])].sort((a, b) => String(streamTime(a, stream)).localeCompare(String(streamTime(b, stream))));
}

function stationsFromStreams({ issues, checks, statuses } = {}) {
  const issueEvents = sortStream(issues, 'issue').filter((event) => {
    const kind = event?.event || '';
    return kind !== 'check_run' && kind !== 'status' && kind !== 'check_suite';
  });
  const checkEvents = sortStream(checks, 'check').filter((event) => event?.app?.slug !== 'github-actions');
  const statusEvents = sortStream(statuses, 'status');
  const merged = [
    ...issueEvents.map((event) => ({ stream: 'issue', at: streamTime(event, 'issue'), event })),
    ...checkEvents.map((event) => ({ stream: 'check', at: streamTime(event, 'check'), event })),
    ...statusEvents.map((event) => ({ stream: 'status', at: streamTime(event, 'status'), event })),
  ].sort((a, b) => String(a.at).localeCompare(String(b.at)) || a.stream.localeCompare(b.stream));
  const stations = [];
  let failedEarlier = false;
  let subject = '';
  let subjectAt = '';
  for (const row of merged) {
    if (row.stream === 'check') {
      const conclusion = row.event?.conclusion;
      if (conclusion === 'failure' || conclusion === 'timed_out' || conclusion === 'startup_failure') failedEarlier = true;
      if (stations[stations.length - 1] !== 'checkGrove') stations.push('checkGrove');
      continue;
    }
    if (row.stream === 'status') {
      const state = row.event?.state;
      if (state === 'failure' || state === 'error') failedEarlier = true;
      if (stations[stations.length - 1] !== 'checkGrove') stations.push('checkGrove');
      continue;
    }
    const kind = row.event?.event || '';
    let station = null;
    if (kind === 'merged') station = 'mergeLagoon';
    else if (kind === 'reviewed' || kind === 'commented') station = 'reviewHut';
    else if (kind === 'opened' || kind === 'ready_for_review' || kind === 'reopened') station = 'prGate';
    else if (kind === 'committed' || kind === 'head_ref_force_pushed') station = failedEarlier ? 'fixIt' : 'pushPier';
    if (station && stations[stations.length - 1] !== station) stations.push(station);
    if (kind === 'committed') {
      const next = commitSubject(row.event);
      if (next) {
        subject = next;
        subjectAt = streamTime(row.event, 'issue');
      }
    }
  }
  return { stations, subject, subjectAt, failedEarlier };
}

function quoteFromParts({ checks, reviews, commit }) {
  if ((checks || []).some((check) => check.status === 'pending' && !check.billing)) {
    return { text: 'thinking...', source: 'thinking' };
  }
  const candidates = [];
  for (const check of checks || []) {
    if (!check.title && !check.summary) continue;
    const summary = firstSentences(check.summary, 2);
    const text = redactPublic([check.title, summary].filter(Boolean).join(' — ')).slice(0, 320);
    if (text) candidates.push({ at: check.at || '', text, source: 'check' });
  }
  for (const review of reviews || []) {
    const text = firstSentences(review.body || '', 1);
    if (text) candidates.push({ at: review.at || '', text, source: 'review' });
  }
  if (commit?.text) candidates.push({ at: commit.at || '', text: commit.text, source: 'commit' });
  candidates.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  if (!candidates.length) return null;
  return { text: candidates[0].text, source: candidates[0].source };
}

function publicCheck(check) {
  return {
    name: check.name,
    status: check.status,
    app: check.id || null,
    at: check.at,
  };
}

function rollupStatus(checks) {
  const real = checks.filter((check) => check.id && !check.billing);
  if (real.some((check) => check.status === 'failing')) return 'failing';
  if (real.some((check) => check.status === 'pending')) return 'pending';
  if (real.some((check) => check.status === 'passing')) return 'passing';
  return 'none';
}

function activityFor(checks) {
  const real = checks.filter((check) => check.id && !check.billing);
  if (real.some((check) => check.status === 'failing')) return { activity: 'failed', handoffTo: null, from: null };
  const pending = real.filter((check) => check.status === 'pending');
  for (const done of real.filter((check) => check.status === 'passing' && check.at)) {
    const next = pending.find((item) => item.id !== done.id && String(item.at || '') >= String(done.at || ''));
    if (next) return { activity: 'handoff', handoffTo: next.id, from: done.id };
  }
  if (pending.length) return { activity: 'working', handoffTo: null, from: null };
  return { activity: 'idle', handoffTo: null, from: null };
}

function emptyTeam(reason, source) {
  return {
    connected: false,
    partial: false,
    reason,
    source: source || 'public',
    fetchedAt: null,
    passing: 0,
    failing: 0,
    pending: 0,
    prs: [],
    team: [],
    stations: {},
    spots: { circleci: 'off', sonarcloud: 'off' },
    release: { lit: false, name: null, at: null },
  };
}

function emptyHub(reason, source) {
  return { connected: false, partial: false, reason, source: source || 'public', fetchedAt: null, boards: [] };
}

function cacheGet(cache, key, now) {
  const hit = cache.get(key);
  if (!hit) return null;
  const ttl = hit.ttl ?? BOTS_TTL_MS;
  if (now - hit.at > ttl) return null;
  return hit.value;
}

function cachePut(cache, key, now, value, ttl) {
  cache.set(key, { at: now, value, ttl });
  return value;
}

function headerValue(headers, name) {
  return typeof headers?.get === 'function' ? headers.get(name) : null;
}

function githubFailureReason(status, headers, body) {
  const remaining = headerValue(headers, 'x-ratelimit-remaining');
  const retry = headerValue(headers, 'retry-after');
  const message = typeof body === 'string' ? body : String(body?.message || '');
  if (status === 429) return 'rate_limited';
  if (remaining === '0') return 'rate_limited';
  if (retry) return 'rate_limited';
  if (/secondary rate limit|abuse detection/i.test(message)) return 'rate_limited';
  if (status === 403 || status === 401) return 'permission';
  return 'github_error';
}

function backoffUntil(headers, now, attempt = 1) {
  const retry = headerValue(headers, 'retry-after');
  if (retry != null && String(retry).trim() !== '') {
    const text = String(retry).trim();
    if (/^\d+$/.test(text)) return now + Number(text) * 1000;
    const parsed = Date.parse(text);
    if (!Number.isNaN(parsed)) return parsed;
  }
  const step = Math.min(16, Math.max(0, Number(attempt) - 1));
  const delay = Math.min(15 * 60 * 1000, 60 * 1000 * (2 ** step));
  return now + delay;
}

function noteLimit(response) {
  const remaining = headerValue(response?.headers, 'x-ratelimit-remaining');
  const reset = headerValue(response?.headers, 'x-ratelimit-reset');
  if (remaining != null && remaining !== '') botsGate.remaining = Number(remaining);
  if (reset) botsGate.resetAt = Number(reset) * 1000;
}

function armBackoff(response, now, reason) {
  if (reason !== 'rate_limited') return;
  botsGate.strikes = (botsGate.strikes || 0) + 1;
  botsGate.until = backoffUntil(response?.headers, now, botsGate.strikes);
}

function backedOff(now) {
  if (botsGate.until && now < botsGate.until) return true;
  if (botsGate.until && now >= botsGate.until) botsGate.until = 0;
  if (botsGate.remaining !== 0) return false;
  if (!botsGate.resetAt || now < botsGate.resetAt) return true;
  botsGate.remaining = null;
  return false;
}

function gracefulReason(hasToken, reason) {
  if (!hasToken && reason && reason !== 'ok') return 'connecting';
  return reason;
}

async function githubGet(path, token, now) {
  if (backedOff(now)) {
    const error = new Error('rate_limited');
    error.reason = 'rate_limited';
    throw error;
  }
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'oaudrey-pages-bots-feed',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = 'Bearer ' + token;
  const response = await fetch('https://api.github.com' + path, { headers });
  noteLimit(response);
  let body = null;
  const text = await response.text();
  try { body = text ? JSON.parse(text) : null; } catch { body = null; }
  if (!response.ok) {
    const reason = githubFailureReason(response.status, response.headers, body);
    armBackoff(response, now, reason);
    const error = new Error(reason);
    error.reason = reason;
    throw error;
  }
  return body;
}

function isPublicRepoName(name) {
  return typeof name === 'string' && /^midnghtsapphire\/[A-Za-z0-9._-]+$/.test(name);
}

async function listPublicRepos(token, now, allow) {
  const names = [];
  for (const seed of BOTS_SEED_REPOS) {
    if (isPublicRepoName(seed) && !names.includes(seed)) names.push(seed);
  }
  try {
    const repos = await githubGet('/users/' + BOTS_OWNER + '/repos?type=public&sort=updated&per_page=20', token, now);
    if (Array.isArray(repos)) {
      for (const repo of repos) {
        if (!repo || repo.private !== false) continue;
        const full = repo.full_name;
        if (!isPublicRepoName(full) || names.includes(full)) continue;
        names.push(full);
      }
    }
  } catch (error) {
    if (error.reason === 'rate_limited') throw error;
    // Keep the seed list when the catalog call fails.
  }
  const sliced = names.slice(0, BOTS_MAX_REPOS);
  sliced.forEach((name) => allow.add(name));
  return sliced;
}

async function loadTeam(token, now) {
  const hasToken = Boolean(token);
  const source = hasToken ? 'token' : 'public';
  const allow = new Set();
  let repos;
  try {
    repos = await listPublicRepos(token, now, allow);
  } catch (error) {
    return emptyTeam(gracefulReason(hasToken, error.reason || 'github_error'), source);
  }
  if (!repos.length) return emptyTeam(gracefulReason(hasToken, 'connecting'), source);

  const rawPrs = [];
  let partial = false;
  for (const repo of repos) {
    try {
      const list = await githubGet('/repos/' + repo + '/pulls?state=all&sort=updated&direction=desc&per_page=20', token, now);
      if (!Array.isArray(list)) continue;
      for (const pr of list) {
        if (!pr || typeof pr.number !== 'number') continue;
        if (!publicPrUrl(pr.html_url, allow)) continue;
        rawPrs.push({ repo, pr });
      }
    } catch (error) {
      if (error.reason === 'rate_limited') {
        if (!rawPrs.length) return emptyTeam(gracefulReason(hasToken, 'rate_limited'), source);
        partial = true;
        break;
      }
      partial = true;
    }
  }

  rawPrs.sort((a, b) => String(b.pr?.updated_at || '').localeCompare(String(a.pr?.updated_at || '')));
  if (rawPrs.length > BOTS_MAX_PRS) rawPrs.length = BOTS_MAX_PRS;

  const prs = [];
  const teamMap = new Map();
  const spots = { circleci: 'off', sonarcloud: 'off' };
  const stations = {};
  let passing = 0;
  let failing = 0;
  let pending = 0;

  for (const item of rawPrs) {
    const pr = item.pr;
    const repo = item.repo;
    const sha = pr.head && typeof pr.head.sha === 'string' ? pr.head.sha : '';
    let checks = [];
    let rawChecks = [];
    let rawStatuses = [];
    let reviews = [];
    let issueEvents = [];
    try {
      if (sha) {
        const checkPayload = await githubGet('/repos/' + repo + '/commits/' + encodeURIComponent(sha) + '/check-runs?per_page=40', token, now);
        rawChecks = (checkPayload && checkPayload.check_runs) || [];
        checks = rawChecks.map(classifyCheck);
        try {
          const statusPayload = await githubGet('/repos/' + repo + '/commits/' + encodeURIComponent(sha) + '/status', token, now);
          rawStatuses = (statusPayload && statusPayload.statuses) || [];
          for (const st of rawStatuses) {
            const id = serviceIdFromContext(st.context);
            if (!id) continue;
            const status = st.state === 'success' ? 'passing' : st.state === 'failure' || st.state === 'error' ? 'failing' : st.state === 'pending' ? 'pending' : 'none';
            checks.push({
              id,
              name: String(st.context || id).slice(0, 120),
              status,
              billing: false,
              at: st.updated_at || st.created_at || null,
              via: 'commit_status',
              title: typeof st.description === 'string' ? st.description : '',
              summary: '',
            });
          }
        } catch (error) {
          if (error.reason === 'rate_limited') throw error;
        }
        if (hasToken) {
          try {
            const reviewPayload = await githubGet('/repos/' + repo + '/pulls/' + pr.number + '/reviews?per_page=20', token, now);
            reviews = (Array.isArray(reviewPayload) ? reviewPayload : []).map((review) => ({
              login: review?.user?.login || null,
              state: review?.state || null,
              at: review?.submitted_at || null,
              body: typeof review?.body === 'string' ? review.body : '',
            }));
          } catch (error) {
            if (error.reason === 'rate_limited') throw error;
          }
          try {
            const events = await githubGet('/repos/' + repo + '/issues/' + pr.number + '/timeline?per_page=100', token, now);
            issueEvents = Array.isArray(events) ? events : [];
          } catch (error) {
            if (error.reason === 'rate_limited') throw error;
          }
        }
      }
    } catch (error) {
      if (error.reason === 'rate_limited') {
        partial = true;
        break;
      }
      partial = true;
      continue;
    }

    const timeline = stationsFromStreams({ issues: issueEvents, checks: rawChecks, statuses: rawStatuses });
    if (pr.merged_at && timeline.stations[timeline.stations.length - 1] !== 'mergeLagoon') {
      timeline.stations.push('mergeLagoon');
    }
    const quote = quoteFromParts({
      checks,
      reviews,
      commit: timeline.subject ? { text: timeline.subject, at: timeline.subjectAt } : null,
    });
    const status = rollupStatus(checks);
    const station = timeline.stations[timeline.stations.length - 1] || (status === 'pending' ? 'checkGrove' : 'prGate');
    const login = pr?.user?.login || null;
    prs.push({
      number: pr.number,
      title: redactPublic(pr.title || '').slice(0, 180),
      state: pr.merged_at ? 'merged' : (pr.state === 'closed' ? 'closed' : 'open'),
      author: authorFromTitle(pr.title, login),
      authorLogin: login,
      status,
      url: publicPrUrl(pr.html_url, allow),
      station,
      stations: timeline.stations,
      quote,
      checks: checks.map(publicCheck),
    });
    for (const check of checks) {
      if (!check.billing && check.status === 'passing') passing += 1;
      if (!check.billing && check.status === 'failing') failing += 1;
      if (!check.billing && check.status === 'pending') pending += 1;
      if (check.id === 'circleci') spots.circleci = check.status === 'pending' ? 'active' : spots.circleci === 'active' ? 'active' : 'present';
      if (check.id === 'sonarcloud') spots.sonarcloud = check.status === 'pending' ? 'active' : spots.sonarcloud === 'active' ? 'active' : 'present';
      const entry = catalogEntry(check.id);
      if (!entry || !check.id) continue;
      const current = teamMap.get(check.id) || {
        id: entry.id,
        name: entry.name,
        logo: entry.logo,
        passing: 0,
        failing: 0,
        pending: 0,
        activity: 'idle',
        speech: null,
        quoteSource: null,
        handoffTo: null,
        handoffStation: null,
        prNumber: pr.number,
        station,
        via: check.via || 'check_run',
        checkName: check.name,
        checkStatus: check.status,
        checkAt: check.at,
      };
      if (!check.billing && check.status === 'passing') current.passing += 1;
      if (!check.billing && check.status === 'failing') current.failing += 1;
      if (!check.billing && check.status === 'pending') current.pending += 1;
      current.prNumber = pr.number;
      current.station = station;
      current.checkName = check.name;
      current.checkStatus = check.status;
      current.checkAt = check.at;
      teamMap.set(check.id, current);
    }
    const act = activityFor(checks);
    for (const [id, bot] of teamMap) {
      if (bot.prNumber !== pr.number) continue;
      const mine = checks.filter((check) => check.id === id);
      const local = activityFor(mine.length ? mine : checks);
      bot.activity = local.activity;
      bot.handoffTo = local.handoffTo;
      if (REVIEW_ACTORS.has(id)) bot.handoffStation = 'mergeLagoon';
      else bot.handoffStation = local.handoffTo ? 'reviewHut' : (bot.station || 'checkGrove');
      if (quote && quote.text && (bot.activity === 'working' || bot.activity === 'handoff' || bot.activity === 'failed' || quote.source === 'thinking')) {
        bot.speech = quote.text;
        bot.quoteSource = quote.source;
      }
    }
    stations[station] = (stations[station] || 0) + 1;
  }

  let release = { lit: false, name: null, at: null };
  try {
    const relRepo = allow.has('midnghtsapphire/oaudrey-pages') ? 'midnghtsapphire/oaudrey-pages' : repos[0];
    if (relRepo && !partial) {
      const releases = await githubGet('/repos/' + relRepo + '/releases?per_page=5', token, now);
      const published = (Array.isArray(releases) ? releases : []).find((item) => item && !item.draft && item.tag_name);
      if (published) release = { lit: true, name: String(published.tag_name).slice(0, 80), at: published.published_at || null };
    }
  } catch {
    // Release decoration is optional.
  }

  if (!prs.length) return emptyTeam(gracefulReason(hasToken, partial ? 'rate_limited' : 'connecting'), source);

  return {
    connected: true,
    partial,
    reason: partial ? 'partial' : null,
    source,
    fetchedAt: new Date(now).toISOString(),
    passing,
    failing,
    pending,
    prs,
    team: [...teamMap.values()],
    stations,
    spots,
    release,
  };
}

async function buildTeamReport(env, now) {
  const token = env && env.GITHUB_READ_TOKEN ? String(env.GITHUB_READ_TOKEN) : '';
  const hit = cacheGet(botsCache, 'team', now);
  if (hit) return hit;
  try {
    const report = await loadTeam(token, now);
    const ttl = !report.connected || report.partial ? BOTS_SHORT_TTL_MS : BOTS_TTL_MS;
    return cachePut(botsCache, 'team', now, report, ttl);
  } catch (error) {
    const hasToken = Boolean(token);
    const empty = emptyTeam(gracefulReason(hasToken, error.reason || 'github_error'), hasToken ? 'token' : 'public');
    return cachePut(botsCache, 'team', now, empty, BOTS_SHORT_TTL_MS);
  }
}

async function buildHubReport(env, now) {
  const token = env && env.GITHUB_READ_TOKEN ? String(env.GITHUB_READ_TOKEN) : '';
  const source = token ? 'token' : 'public';
  const hit = cacheGet(botsCache, 'hub', now);
  if (hit) return hit;
  // Hub discussion sources live in private repos, so they are not queried or named here.
  const report = {
    connected: true,
    partial: false,
    reason: null,
    source,
    fetchedAt: new Date(now).toISOString(),
    boards: [],
  };
  return cachePut(botsCache, 'hub', now, report, BOTS_TTL_MS);
}

async function serveBotsApi(req, env, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
  }
  const now = Date.now();
  let body;
  if (pathname === '/api/hub') body = await buildHubReport(env, now);
  else body = await buildTeamReport(env, now);
  const json = JSON.stringify(body);
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
  };
  if (req.method === 'HEAD') return new Response(null, { status: 200, headers });
  return new Response(json, { status: 200, headers });
}
