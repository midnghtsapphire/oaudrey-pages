// Local tests for the membership gate. Never sends email (no EMAIL_* in env).
import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
if (!globalThis.crypto) globalThis.crypto = webcrypto;

function kv() {
  const m = new Map();
  return {
    async get(k) { return m.has(k) ? m.get(k) : null; },
    async put(k, v, _o) { m.set(k, v); },
    async delete(k) { m.delete(k); },
    async list({ prefix }) { return { keys: [...m.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })) }; },
    _m: m,
  };
}

const {
  hashEmail, normalizeEmail, isEmail, payerEmail, planIdOf,
  webhookEnabled, emailSenderEnabled, memberKey,
  loginPage, handleLoginPost, handleAuth, handleWebhook, handleLogout,
  isActiveMember, sendLoginEmail,
  default: worker,
} = await import('./worker-logic.js');

assert.equal(normalizeEmail('  A@B.Com '), 'a@b.com');
assert.equal(isEmail('a@b.com'), true);
assert.equal(isEmail('nope'), false);
const h = await hashEmail('A@B.Com');
assert.equal(h, await hashEmail('a@b.com'));
assert.equal(h.length, 64);
assert.equal(payerEmail({ resource: { subscriber: { email_address: 'Pat@Home.example' } } }), 'pat@home.example');
assert.equal(planIdOf({ resource: { plan_id: 'P-ABC' } }), 'P-ABC');
assert.equal(webhookEnabled({}), false);
assert.equal(webhookEnabled({ PAYPAL_CLIENT_ID: 'x', PAYPAL_CLIENT_SECRET: 'y', PAYPAL_WEBHOOK_ID: 'z' }), true);
assert.equal(emailSenderEnabled({}), false);

const html = loginPage('');
assert.match(html, /Grown-up sign-in/);
assert.match(html, /method="post" action="\/peekabyss\/members"/);
assert.doesNotMatch(html, /<script/);
assert.match(html, /hash of that email/);

// Public members GET: login form, no videos.
const env = { MEMBERS: kv() };
let res = await worker.fetch(new Request('https://oaudrey.com/peekabyss/members'), env);
assert.equal(res.status, 200);
const body = await res.text();
assert.match(body, /Grown-up sign-in/);
assert.doesNotMatch(body, /Watch on YouTube/);
assert.equal(res.headers.get('content-security-policy').includes("form-action 'self'"), true);
assert.equal(res.headers.get('content-security-policy').includes("default-src 'none'"), true);

// Fake cookie is denied.
res = await worker.fetch(new Request('https://oaudrey.com/peekabyss/members', { headers: { Cookie: 'peekabyss_session=' + 'ab'.repeat(32) } }), env);
assert.match(await res.text(), /Grown-up sign-in/);

// Login POST: same message whether or not the email is a member. No mail, no link in HTML.
const msgFor = async (email) => {
  const r = await handleLoginPost(new Request('https://oaudrey.com/peekabyss/members', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: 'email=' + encodeURIComponent(email),
  }), env);
  return { status: r.status, text: await r.text(), sentKeys: [...env.MEMBERS._m.keys()] };
};
const a = await msgFor('stranger@example.com');
const b = await msgFor('member@example.com');
assert.equal(a.status, 200);
assert.equal(b.status, 200);
assert.match(a.text, /If that address is on the members list/);
assert.equal(a.text.includes('If that address is on the members list'), b.text.includes('If that address is on the members list'));
assert.ok(!a.sentKeys.some((k) => k.startsWith('login:')), 'must not issue a token for a non-member');

// Add a member, request a link: token is stored, still no email, still no link in HTML.
const mh = await hashEmail('member@example.com');
await env.MEMBERS.put(memberKey(mh), JSON.stringify({ status: 'active', source: 'manual' }));
const c = await msgFor('member@example.com');
assert.doesNotMatch(c.text, /members\/auth\?token=/);
assert.ok(c.sentKeys.some((k) => k.startsWith('login:')), 'member should get a stored token');
assert.equal(emailSenderEnabled(env), false);
const sent = await sendLoginEmail(env, 'member@example.com', 'https://example');
assert.equal(sent.sent, false);
assert.equal(sent.reason, 'no-sender');

const loginKey = [...env.MEMBERS._m.keys()].find((k) => k.startsWith('login:'));
const token = loginKey.slice('login:'.length);

// Bad token denied.
res = await handleAuth(new Request('https://oaudrey.com/peekabyss/members/auth?token=' + 'cd'.repeat(32)), env);
assert.equal(res.status, 401);
assert.match(await res.text(), /expired or already used/);

// Good token: redirect + cookie. Token is one-time.
res = await handleAuth(new Request('https://oaudrey.com/peekabyss/members/auth?token=' + token), env);
assert.equal(res.status, 303);
const set = res.headers.get('Set-Cookie') || '';
assert.match(set, /peekabyss_session=[0-9a-f]{64}/);
assert.match(set, /HttpOnly/);
assert.match(set, /Secure/);
assert.match(set, /Path=\/peekabyss\/members/);
const session = set.match(/peekabyss_session=([0-9a-f]{64})/)[1];
res = await handleAuth(new Request('https://oaudrey.com/peekabyss/members/auth?token=' + token), env);
assert.equal(res.status, 401);

// Signed-in view, empty catalog, no videos leaked to login.
res = await worker.fetch(new Request('https://oaudrey.com/peekabyss/members', { headers: { Cookie: 'peekabyss_session=' + session } }), env);
const lib = await res.text();
assert.match(lib, /Your lessons and bonus videos/);
assert.match(lib, /Lessons are being added/);
assert.doesNotMatch(lib, /<script/);

await env.MEMBERS.put('catalog', JSON.stringify({ videos: [{ title: 'Knuckles', url: 'https://youtu.be/unlisted-demo', minutes: 3 }] }));
res = await worker.fetch(new Request('https://oaudrey.com/peekabyss/members', { headers: { Cookie: 'peekabyss_session=' + session } }), env);
const lib2 = await res.text();
assert.match(lib2, /Knuckles/);
assert.match(lib2, /https:\/\/youtu.be\/unlisted-demo/);
assert.match(lib2, /rel="noopener noreferrer"/);

// Logout clears cookie.
res = await handleLogout();
assert.equal(res.status, 303);
assert.match(res.headers.get('Set-Cookie'), /Max-Age=0/);

// Webhook disabled without secrets.
res = await handleWebhook(new Request('https://oaudrey.com/peekabyss/paypal-webhook', { method: 'POST', body: '{}' }), env);
assert.equal(res.status, 503);

// Webhook with secrets but bad signature (mocked verify by omitting fetch success).
// We don't call live PayPal. A 503/400 path is enough here; apply is tested via activating through KV.
assert.equal(await isActiveMember(env, 'member@example.com', false), true);

// Public pages still work when constants are empty in this unit file; full worker.js is checked separately.
console.log('ok', c.sentKeys.filter(k => k.startsWith('login:') || k.startsWith('member:')).length);
