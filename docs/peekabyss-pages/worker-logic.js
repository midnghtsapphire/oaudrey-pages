// Membership gate, PayPal webhook, and public-page router.
// Public HTML constants (INDEX_HTML, PRIVACY_HTML, TERMS_HTML) are prepended by build-worker.py.
const INDEX_HTML = globalThis.INDEX_HTML || "";
const PRIVACY_HTML = globalThis.PRIVACY_HTML || "";
const TERMS_HTML = globalThis.TERMS_HTML || "";
const FOUNDING_PLAN_ID = 'P-5YG14863349301709NMFTEOY';
const COOKIE_NAME = 'peekabyss_session';
const SESSION_TTL = 60 * 60 * 24 * 14;
const LOGIN_TTL = 60 * 15;
const LOGIN_RATE_LIMIT = 5;
const LOGIN_RATE_WINDOW = 60 * 60;
const ENTITY = 'Peekabyss is a project of Freedom Angel Corp, a Colorado nonprofit corporation.';
const PUBLIC_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const MEMBERS_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
const STYLE = ':root{--bg:#0b1220;--panel:#131c2e;--text:#f4f7fb;--muted:#93a1b8;--amber:#e8b04b;--line:#22304a}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}a{color:var(--amber);text-underline-offset:3px}a:focus-visible{outline:3px solid var(--amber);outline-offset:3px;border-radius:3px}.skip{position:absolute;left:-9999px;top:0;background:var(--amber);color:#111;padding:10px 16px;font-weight:700;z-index:10}.skip:focus{left:16px;top:16px}.wrap{max-width:980px;margin:0 auto;padding:0 24px}header{padding:28px 0;border-bottom:1px solid var(--line)}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.brand{font-weight:700;letter-spacing:.02em}.brand span{color:var(--amber)}.brand a{color:inherit;text-decoration:none}.nav a{color:var(--text);text-decoration:none;margin-right:18px;font-weight:600;font-size:14px}.nav a:last-child{margin-right:0}.nav a:hover,.nav a[aria-current="page"]{color:var(--amber)}section{padding:64px 0;border-bottom:1px solid var(--line)}h1{font-size:clamp(30px,5vw,52px);line-height:1.1;margin:0 0 18px}h2{font-size:clamp(24px,3.5vw,34px);margin:0 0 16px}h3{margin:0 0 8px}p{margin:0 0 14px;color:var(--muted)}.eyebrow{color:var(--amber);text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:700}.lead{font-size:19px;color:#cdd7e6;max-width:720px}.cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}.btn{display:inline-block;padding:13px 20px;border-radius:10px;text-decoration:none;font-weight:700;border:1px solid var(--line);background:transparent;color:var(--text);font:inherit;cursor:pointer}.btn.primary{background:var(--amber);color:#111;border-color:var(--amber)}.grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:24px}.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px}.card p{margin:0}.card p+p{margin-top:10px}.note{font-size:14px;color:var(--muted)}label{display:block;font-weight:700;margin:0 0 8px}input[type=email]{width:100%;max-width:420px;padding:12px 14px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit}footer{padding:40px 0;color:var(--muted);font-size:14px}footer nav a{margin-right:18px}.flash{background:var(--panel);border:1px solid var(--amber);border-radius:10px;padding:12px 16px;margin:0 0 18px;color:var(--text)}';

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function isEmail(email) {
  const e = normalizeEmail(email);
  return e.length >= 5 && e.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

export async function hashEmail(email) {
  const data = new TextEncoder().encode(normalizeEmail(email));
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function memberKey(hash) {
  return 'member:' + hash;
}

export function payerEmail(event) {
  const r = (event && event.resource) || {};
  const sub = r.subscriber || {};
  const payer = r.payer || {};
  return normalizeEmail(sub.email_address || sub.email || payer.email_address || payer.email_address_info || '');
}

export function planIdOf(event) {
  const r = (event && event.resource) || {};
  return String(r.plan_id || r.planId || '');
}

export function webhookEnabled(env) {
  return Boolean(env && env.PAYPAL_CLIENT_ID && env.PAYPAL_CLIENT_SECRET && env.PAYPAL_WEBHOOK_ID);
}

export function emailSenderEnabled(env) {
  return Boolean(env && env.EMAIL_API_KEY && env.EMAIL_FROM);
}

function publicHeaders() {
  return {
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'public, max-age=300',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    'content-security-policy': PUBLIC_CSP,
  };
}

function membersHeaders(extra) {
  return Object.assign({
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'private, no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    'content-security-policy': MEMBERS_CSP,
  }, extra || {});
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function membersShell(title, body, current) {
  const nav = (href, label, key) =>
    '<a href="' + href + '"' + (current === key ? ' aria-current="page"' : '') + '>' + label + '</a>';
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<link rel="icon" href="/favicon.ico">\n<title>' +
    escapeHtml(title) + '</title>\n<meta name="description" content="Peekabyss membership sign-in for grown-ups.">\n<link rel="canonical" href="https://oaudrey.com/peekabyss/members">\n<style>\n' +
    STYLE + '\n</style>\n</head>\n<body>\n<a class="skip" href="#main">Skip to content</a>\n<header><div class="wrap"><div class="brand"><a href="/peekabyss">PEEK<span>ABYSS</span></a></div><nav class="nav" aria-label="Site">' +
    nav('/', 'Home', 'home') + nav('/apps', 'Apps', 'apps') + nav('/peekabyss', 'Peekabyss', 'peek') +
    nav('/peekabyss#membership', 'Membership &amp; School', 'memship') + nav('/peekabyss/members', 'Members', 'members') +
    '</nav></div></header>\n<main id="main">\n' + body +
    '\n</main>\n<footer><div class="wrap">\n<nav aria-label="Peekabyss pages"><a href="/peekabyss">Home</a><a href="/peekabyss/members">Members</a><a href="/peekabyss/privacy">Privacy policy</a><a href="/peekabyss/terms">Terms of service</a></nav>\n<p>' +
    ENTITY + '</p>\n</div></footer>\n</body>\n</html>\n';
}

const PRIVACY_LINE = '<p class="note">A grown-up signs in with email. We store a hash of that email, not the address itself, and one sign-in cookie. We do not collect information from children, and we do not use tracking or ads. Read the <a href="/peekabyss/privacy">privacy policy</a>.</p>';

export function loginPage(message) {
  const flash = message ? '<p class="flash" role="status">' + escapeHtml(message) + '</p>\n' : '';
  const body = '<section class="wrap">\n<p class="eyebrow">Members</p>\n<h1>Grown-up sign-in</h1>\n<p class="lead">This page is for the parent or grown-up who paid for Peekabyss Membership. Kids do not need an account and should not type anything here.</p>\n' +
    flash +
    '<form method="post" action="/peekabyss/members" accept-charset="utf-8">\n<label for="email">Your email (the one used in PayPal)</label>\n<p><input id="email" name="email" type="email" autocomplete="email" maxlength="200" required></p>\n<p><button class="btn primary" type="submit">Send a sign-in link</button></p>\n</form>\n' +
    '<p class="note">If that address is on the members list, a sign-in link will be sent once email sending is turned on. The link expires in 15 minutes. You can also <a href="/peekabyss#membership">join from the membership page</a>.</p>\n' +
    PRIVACY_LINE + '\n</section>\n';
  return membersShell('Members sign-in | Peekabyss', body, 'members');
}

function libraryPage(videos) {
  let cards;
  if (!videos.length) {
    cards = '<article class="card"><h3>Lessons are being added</h3><p>Member videos will appear here as unlisted YouTube links, for signed-in grown-ups only. Nothing is ready to watch just yet.</p></article>';
  } else {
    cards = videos.map((v) => {
      const title = escapeHtml(v.title || 'Untitled');
      const desc = escapeHtml(v.description || '');
      const href = escapeHtml(v.url || '');
      const mins = v.minutes ? escapeHtml(String(v.minutes)) + ' min' : '';
      const link = href
        ? '<p><a class="btn primary" href="' + href + '" target="_blank" rel="noopener noreferrer">Watch on YouTube</a></p>'
        : '';
      return '<article class="card"><h3>' + title + '</h3>' + (mins ? '<p class="note">' + mins + '</p>' : '') + (desc ? '<p>' + desc + '</p>' : '') + link + '</article>';
    }).join('\n');
  }
  const body = '<section class="wrap">\n<p class="eyebrow">Members</p>\n<h1>Your lessons and bonus videos</h1>\n<p class="lead">Welcome back. These links are for your household. Watch with a grown-up nearby.</p>\n<div class="grid">\n' +
    cards + '\n</div>\n<form method="post" action="/peekabyss/members/logout" style="margin-top:28px"><button class="btn" type="submit">Sign out</button></form>\n' +
    PRIVACY_LINE + '\n</section>\n';
  return membersShell('Members | Peekabyss', body, 'members');
}

function cookieValue(request, name) {
  const raw = request.headers.get('Cookie') || '';
  const parts = raw.split(';');
  for (const p of parts) {
    const i = p.indexOf('=');
    if (i === -1) continue;
    if (p.slice(0, i).trim() === name) return p.slice(i + 1).trim();
  }
  return '';
}

function sessionCookie(token, maxAge) {
  return COOKIE_NAME + '=' + token + '; Path=/peekabyss/members; HttpOnly; Secure; SameSite=Lax; Max-Age=' + maxAge;
}

function clearCookie() {
  return COOKIE_NAME + '=; Path=/peekabyss/members; HttpOnly; Secure; SameSite=Lax; Max-Age=0';
}

function randomToken() {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function hasKv(env) {
  return Boolean(env && env.MEMBERS && typeof env.MEMBERS.get === 'function');
}

export async function isActiveMember(env, emailOrHash, alreadyHash) {
  if (!hasKv(env)) return false;
  const h = alreadyHash ? emailOrHash : await hashEmail(emailOrHash);
  const raw = await env.MEMBERS.get(memberKey(h));
  if (!raw) return false;
  try {
    const rec = JSON.parse(raw);
    return rec && rec.status === 'active';
  } catch {
    return false;
  }
}

async function loadCatalog(env) {
  if (!hasKv(env)) return [];
  const raw = await env.MEMBERS.get('catalog');
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    const list = Array.isArray(data) ? data : data.videos;
    if (!Array.isArray(list)) return [];
    return list.filter((v) => v && typeof v === 'object' && (v.url || v.title)).slice(0, 100);
  } catch {
    return [];
  }
}

async function getSession(env, request) {
  const token = cookieValue(request, COOKIE_NAME);
  if (!token || !/^[0-9a-f]{64}$/.test(token) || !hasKv(env)) return null;
  const raw = await env.MEMBERS.get('session:' + token);
  if (!raw) return null;
  try {
    const rec = JSON.parse(raw);
    if (!rec || rec.exp < Date.now() || rec.status !== 'active') return null;
    const ok = await isActiveMember(env, rec.h, true);
    if (!ok) return null;
    return rec;
  } catch {
    return null;
  }
}

async function rateLimited(env, ip) {
  if (!hasKv(env)) return false;
  const bucket = Math.floor(Date.now() / (LOGIN_RATE_WINDOW * 1000));
  const key = 'rate:' + (ip || 'unknown') + ':' + bucket;
  const n = parseInt(await env.MEMBERS.get(key) || '0', 10);
  if (n >= LOGIN_RATE_LIMIT) return true;
  await env.MEMBERS.put(key, String(n + 1), { expirationTtl: LOGIN_RATE_WINDOW });
  return false;
}

export async function sendLoginEmail(env, to, link) {
  if (!emailSenderEnabled(env)) return { sent: false, reason: 'no-sender' };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + env.EMAIL_API_KEY,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: [to],
      subject: 'Your Peekabyss sign-in link',
      text: 'A grown-up asked to sign in to Peekabyss Membership.\n\nOpen this link to sign in (it expires in 15 minutes):\n' + link + '\n\nIf you did not ask for this, you can ignore this email.\n\n' + ENTITY + '\n',
    }),
  });
  return { sent: res.ok, status: res.status };
}

const GENERIC_LOGIN_MSG = 'If that address is on the members list, a sign-in link will be sent once email sending is turned on. Until then, a person may send you a link by hand.';

export async function handleLoginPost(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For') || '';
  if (await rateLimited(env, ip.split(',')[0].trim())) {
    return new Response(loginPage('Please wait a bit and try again.'), { status: 429, headers: membersHeaders() });
  }
  const ct = request.headers.get('content-type') || '';
  let email = '';
  if (ct.includes('application/x-www-form-urlencoded') || ct.includes('multipart/form-data') || !ct) {
    const form = await request.formData();
    email = String(form.get('email') || '');
  }
  // Always the same outward message. Never include the link in the page. Never send mail in tests (no EMAIL_*).
  if (isEmail(email) && hasKv(env) && await isActiveMember(env, email, false)) {
    const token = randomToken();
    const rec = { h: await hashEmail(email), exp: Date.now() + LOGIN_TTL * 1000 };
    await env.MEMBERS.put('login:' + token, JSON.stringify(rec), { expirationTtl: LOGIN_TTL });
    if (emailSenderEnabled(env)) {
      const url = new URL(request.url);
      const link = url.origin + '/peekabyss/members/auth?token=' + token;
      await sendLoginEmail(env, normalizeEmail(email), link);
    }
  }
  return new Response(loginPage(GENERIC_LOGIN_MSG), { status: 200, headers: membersHeaders() });
}

export async function handleAuth(request, env) {
  const url = new URL(request.url);
  const token = String(url.searchParams.get('token') || '');
  const fail = () => new Response(loginPage('That sign-in link is expired or already used. Request a new one.'), { status: 401, headers: membersHeaders() });
  if (!/^[0-9a-f]{64}$/.test(token) || !hasKv(env)) return fail();
  const raw = await env.MEMBERS.get('login:' + token);
  if (!raw) return fail();
  await env.MEMBERS.delete('login:' + token);
  let rec;
  try { rec = JSON.parse(raw); } catch { return fail(); }
  if (!rec || rec.exp < Date.now() || !(await isActiveMember(env, rec.h, true))) return fail();
  const session = randomToken();
  await env.MEMBERS.put('session:' + session, JSON.stringify({ h: rec.h, status: 'active', exp: Date.now() + SESSION_TTL * 1000 }), { expirationTtl: SESSION_TTL });
  return new Response(null, {
    status: 303,
    headers: membersHeaders({ Location: 'https://oaudrey.com/peekabyss/members', 'Set-Cookie': sessionCookie(session, SESSION_TTL) }),
  });
}

export async function handleLogout() {
  return new Response(null, {
    status: 303,
    headers: membersHeaders({ Location: 'https://oaudrey.com/peekabyss/members', 'Set-Cookie': clearCookie() }),
  });
}

async function paypalToken(env) {
  const basic = btoa(env.PAYPAL_CLIENT_ID + ':' + env.PAYPAL_CLIENT_SECRET);
  const res = await fetch('https://api-m.paypal.com/v1/oauth2/token', {
    method: 'POST',
    headers: { Authorization: 'Basic ' + basic, 'content-type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token || null;
}

export async function verifyPaypalSignature(env, headers, event) {
  const access = await paypalToken(env);
  if (!access) return false;
  const body = {
    auth_algo: headers.get('paypal-auth-algo') || '',
    cert_url: headers.get('paypal-cert-url') || '',
    transmission_id: headers.get('paypal-transmission-id') || '',
    transmission_sig: headers.get('paypal-transmission-sig') || '',
    transmission_time: headers.get('paypal-transmission-time') || '',
    webhook_id: env.PAYPAL_WEBHOOK_ID,
    webhook_event: event,
  };
  const res = await fetch('https://api-m.paypal.com/v1/notifications/verify-webhook-signature', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + access, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) return false;
  const data = await res.json();
  return data.verification_status === 'SUCCESS';
}

async function applySubscriptionEvent(env, event) {
  const email = payerEmail(event);
  if (!isEmail(email) || !hasKv(env)) return { ok: false, reason: 'no-email' };
  const h = await hashEmail(email);
  const key = memberKey(h);
  const eventType = event.event_type || '';
  const plan = planIdOf(event);
  const now = new Date().toISOString();
  if (eventType === 'BILLING.SUBSCRIPTION.ACTIVATED') {
    await env.MEMBERS.put(key, JSON.stringify({ status: 'active', source: 'paypal', plan, updated: now }));
    if (plan === FOUNDING_PLAN_ID) await refreshFoundingCount(env, h, true);
    return { ok: true, action: 'activate' };
  }
  if (eventType === 'BILLING.SUBSCRIPTION.CANCELLED' || eventType === 'BILLING.SUBSCRIPTION.SUSPENDED' || eventType === 'BILLING.SUBSCRIPTION.EXPIRED') {
    const status = eventType.endsWith('CANCELLED') ? 'cancelled' : eventType.endsWith('SUSPENDED') ? 'suspended' : 'expired';
    const prevRaw = await env.MEMBERS.get(key);
    let prevPlan = plan;
    try { if (prevRaw) prevPlan = JSON.parse(prevRaw).plan || plan; } catch {}
    await env.MEMBERS.put(key, JSON.stringify({ status, source: 'paypal', plan: prevPlan, updated: now }));
    if ((prevPlan || plan) === FOUNDING_PLAN_ID) await refreshFoundingCount(env, h, false);
    return { ok: true, action: status };
  }
  return { ok: true, action: 'ignored' };
}


async function refreshFoundingCount(env, hash, active) {
  const key = 'founder:' + hash;
  if (active) await env.MEMBERS.put(key, '1');
  else await env.MEMBERS.delete(key);
  const list = await env.MEMBERS.list({ prefix: 'founder:' });
  const n = (list && list.keys) ? list.keys.length : 0;
  await env.MEMBERS.put('meta:founding-count', String(n));
  if (n >= 50) await env.MEMBERS.put('meta:founding-cap-alert', String(n));
  else await env.MEMBERS.delete('meta:founding-cap-alert');
}

export async function handleWebhook(request, env) {
  if (!webhookEnabled(env) || !hasKv(env)) {
    return new Response('Webhook disabled until PayPal secrets are set.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  }
  const raw = await request.text();
  let event;
  try { event = JSON.parse(raw); } catch {
    return new Response('Bad request', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  const ok = await verifyPaypalSignature(env, request.headers, event);
  if (!ok) return new Response('Invalid signature', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  const tx = request.headers.get('paypal-transmission-id') || '';
  if (tx) {
    const seen = await env.MEMBERS.get('webhook:' + tx);
    if (seen) return new Response('ok', { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  await applySubscriptionEvent(env, event);
  if (tx) await env.MEMBERS.put('webhook:' + tx, '1', { expirationTtl: 60 * 60 * 24 * 30 });
  return new Response('ok', { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

async function handleMembersGet(request, env) {
  const session = await getSession(env, request);
  if (!session) return new Response(loginPage(''), { status: 200, headers: membersHeaders() });
  const videos = await loadCatalog(env);
  return new Response(libraryPage(videos), { status: 200, headers: membersHeaders() });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const method = request.method;

    if (path === '/peekabyss/paypal-webhook') {
      if (method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST', 'content-type': 'text/plain; charset=utf-8' } });
      return handleWebhook(request, env);
    }

    if (path === '/peekabyss/members/auth') {
      if (method !== 'GET' && method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' } });
      return handleAuth(request, env);
    }

    if (path === '/peekabyss/members/logout') {
      if (method !== 'POST' && method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, POST', 'content-type': 'text/plain; charset=utf-8' } });
      return handleLogout();
    }

    if (path === '/peekabyss/members') {
      if (method === 'POST') return handleLoginPost(request, env);
      if (method === 'GET' || method === 'HEAD') {
        const res = await handleMembersGet(request, env);
        if (method === 'HEAD') return new Response(null, { status: res.status, headers: res.headers });
        return res;
      }
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD, POST', 'content-type': 'text/plain; charset=utf-8' } });
    }

    if (method !== 'GET' && method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' } });
    }
    let body = null;
    if (path === '/peekabyss') body = INDEX_HTML;
    else if (path === '/peekabyss/privacy') body = PRIVACY_HTML;
    else if (path === '/peekabyss/terms') body = TERMS_HTML;
    if (body === null) {
      return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'x-content-type-options': 'nosniff' } });
    }
    return new Response(method === 'HEAD' ? null : body, { status: 200, headers: publicHeaders() });
  },
};
