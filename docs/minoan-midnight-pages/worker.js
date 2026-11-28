// Minoan Midnight pages Worker. Serves only oaudrey.com/minoan-midnight and oaudrey.com/minoan-midnight/*.
// Routes: oaudrey.com/minoan-midnight, oaudrey.com/minoan-midnight/*. Every other path stays on its existing handler.
// Public pages: no cookies, no tracking, no scripts. Members area: one sign-in cookie, see MEMBERS.md.
// Source: index.html, privacy.html, terms.html, and worker-logic.js in this folder.
globalThis.INDEX_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<link rel=\"icon\" href=\"/favicon.ico\">\n<title>Minoan Midnight: coming-of-age stories and the Linear A mystery</title>\n<meta name=\"description\" content=\"Minoan Midnight is a YouTube Shorts channel for teens and young adults: moody coming-of-age stories in the shadow of Linear A, the undeciphered script of Minoan Crete. Every reading is a hypothesis.\">\n<link rel=\"canonical\" href=\"https://oaudrey.com/minoan-midnight\">\n<style>\n  :root{--bg:#07031a;--panel:#140a2b;--text:#f2e9ff;--muted:#a99cc4;--violet:#c9a8ff;--line:#2a1a4a}\n  *{box-sizing:border-box}\n  body{margin:0;background:radial-gradient(circle at 30% 0,#1b0b3a 0,var(--bg) 60%);color:var(--text);font:16px/1.6 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}\n  a{color:var(--violet);text-underline-offset:3px}\n  a:focus-visible{outline:3px solid var(--violet);outline-offset:3px;border-radius:3px}\n  .skip{position:absolute;left:-9999px;top:0;background:var(--violet);color:#111;padding:10px 16px;font-weight:700;z-index:10}\n  .skip:focus{left:16px;top:16px}\n  .wrap{max-width:980px;margin:0 auto;padding:0 24px}\n  header{padding:28px 0;border-bottom:1px solid var(--line)}\n  header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}\n  .brand{font-family:Georgia,serif;font-style:italic;letter-spacing:.12em}\n  .brand a{color:inherit;text-decoration:none}\n  .nav a{color:var(--text);text-decoration:none;margin-right:18px;font-weight:600;font-size:14px}\n  .nav a:last-child{margin-right:0}\n  .nav a:hover,.nav a[aria-current=\"page\"]{color:var(--violet)}\n  section{padding:64px 0;border-bottom:1px solid var(--line)}\n  h1,h2{font-family:Georgia,serif}\n  h1{font-size:clamp(32px,5vw,54px);line-height:1.1;margin:0 0 18px}\n  h2{font-size:clamp(24px,3.5vw,34px);margin:0 0 16px}\n  h3{margin:0 0 8px}\n  p{margin:0 0 14px;color:var(--muted)}\n  .eyebrow{color:var(--violet);text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:700}\n  .lead{font-size:19px;color:#ddd0f5;max-width:720px}\n  .grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:24px}\n  .card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px}\n  .card p{margin:0}\n  .card p+p{margin-top:10px}\n  .tag{display:inline-block;margin-bottom:10px;padding:2px 10px;border-radius:999px;border:1px solid var(--violet);color:var(--violet);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}\n  .btn{display:inline-block;padding:13px 20px;border-radius:10px;text-decoration:none;font-weight:700;border:1px solid var(--line)}\n  .btn.primary{background:var(--violet);color:#12081f;border-color:var(--violet)}\n  .btn.disabled{background:transparent;color:var(--muted);border:1px dashed var(--muted);cursor:not-allowed}\n  .price{font-size:30px;font-weight:700;color:var(--text)}\n  .price span{font-size:15px;font-weight:400;color:var(--muted)}\n  .note{font-size:14px;color:var(--muted)}\n  ul.plain{margin:14px 0 0;padding-left:20px;color:var(--muted)}\n  ul.plain li{margin:6px 0}\n  ul.plain strong{color:var(--text)}\n  footer{padding:40px 0;color:var(--muted);font-size:14px}\n  footer nav a{margin-right:18px}\n  @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><div class=\"wrap\"><div class=\"brand\"><a href=\"/minoan-midnight\">MINOAN MIDNIGHT</a></div><nav class=\"nav\" aria-label=\"Site\"><a href=\"/\">Home</a><a href=\"/minoan-midnight\" aria-current=\"page\">Minoan Midnight</a><a href=\"#membership\">Membership &amp; School</a><a href=\"/minoan-midnight/members\">Members</a></nav></div></header>\n<main id=\"main\">\n<section class=\"wrap\">\n  <p class=\"eyebrow\">YouTube Shorts &middot; ages 13+</p>\n  <h1>Some things aren&rsquo;t meant to be read yet.</h1>\n  <p class=\"lead\">Minoan Midnight tells coming-of-age stories in the shadow of Linear A, the script of Bronze Age Crete that nobody has deciphered. Moody, honest, and always clear about what we know and what we&rsquo;re only imagining.</p>\n  <p class=\"note\">Channel launching soon on YouTube as @MinoanMidnight.</p>\n</section>\n<section class=\"wrap\" id=\"about\" aria-labelledby=\"about-h\">\n  <h2 id=\"about-h\">Two stamps, every time</h2>\n  <div class=\"grid\">\n    <div class=\"card\"><span class=\"tag\">What we know</span><p>Facts with sources: where the tablets were found, how Linear B was deciphered in 1952, who did the work.</p></div>\n    <div class=\"card\"><span class=\"tag\">Let&rsquo;s imagine</span><p>Ideas and proposed readings. Linear A is still undeciphered, so every reading is a hypothesis, and we say so.</p></div>\n    <div class=\"card\"><span class=\"tag\">Meet Wren</span><p>Our narrator is an original cartoon teen who finds comfort in mysteries that don&rsquo;t have answers yet.</p></div>\n  </div>\n</section>\n<section class=\"wrap\" id=\"membership\" aria-labelledby=\"membership-h\">\n  <p class=\"eyebrow\">Join</p>\n  <h2 id=\"membership-h\">Membership &amp; School</h2>\n  <p>Extra Shorts and short lessons on how scripts get deciphered, how to tell a hypothesis from a finding, and how the Minoans lived. After you join, sign in at <a href=\"/minoan-midnight/members\">oaudrey.com/minoan-midnight/members</a> with the email you used in PayPal.</p>\n  <div class=\"grid\">\n    <article class=\"card\">\n      <h3>Night Owl Monthly</h3>\n      <p class=\"price\">$4.99 <span>/ month</span></p>\n      <p><a class=\"btn primary\" href=\"https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-7F413231MK0638040NMFVP5Q\" target=\"_blank\" rel=\"noopener noreferrer\">Join monthly</a></p>\n    </article>\n    <article class=\"card\">\n      <h3>Night Owl Yearly</h3>\n      <p class=\"price\">$39 <span>/ year</span></p>\n      <p><a class=\"btn primary\" href=\"https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-6FU97097JA439290RNMFVP5Y\" target=\"_blank\" rel=\"noopener noreferrer\">Join yearly</a></p>\n    </article>\n    <article class=\"card\" id=\"founding-card\" data-founding-card>\n      <h3>Founding Night Owl</h3>\n      <p class=\"price\">$29 <span>/ year</span></p>\n      <p class=\"note\">First 50 members.</p>\n      <p><a class=\"btn primary\" href=\"https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-36L08357H5960312MNMFVP6A\" target=\"_blank\" rel=\"noopener noreferrer\">Join as a founding night owl</a></p>\n    </article>\n  </div>\n  <p class=\"note\" style=\"margin-top:14px\">Membership renews automatically, and you can cancel any time in PayPal. Members must be 18 or older, or have a parent or guardian subscribe. All plans include every lesson and bonus video. The buttons open PayPal in a new tab.</p>\n</section>\n<section class=\"wrap\" id=\"thanks\" aria-labelledby=\"thanks-h\">\n  <p class=\"eyebrow\">Thank you</p>\n  <h2 id=\"thanks-h\">Welcome to Minoan Midnight</h2>\n  <p class=\"lead\">Thank you for joining. Wren will meet you in the members area.</p>\n  <ul class=\"plain\">\n    <li>Sign in at <a href=\"/minoan-midnight/members\">oaudrey.com/minoan-midnight/members</a> with the email you used in PayPal.</li>\n    <li>You can cancel any time in your PayPal account under automatic payments.</li>\n    <li>Linear A is still unread. Every reading on this channel is a hypothesis.</li>\n  </ul>\n</section>\n</main>\n<footer><div class=\"wrap\"><nav aria-label=\"Minoan Midnight pages\"><a href=\"/minoan-midnight\">Home</a><a href=\"/minoan-midnight/members\">Members</a><a href=\"/minoan-midnight/privacy\">Privacy policy</a><a href=\"/minoan-midnight/terms\">Terms of service</a></nav><p>Minoan Midnight is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p></div></footer>\n</body>\n</html>\n";
globalThis.PRIVACY_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<link rel=\"icon\" href=\"/favicon.ico\">\n<title>Privacy policy | Minoan Midnight</title>\n<meta name=\"description\" content=\"Privacy policy for the Minoan Midnight YouTube uploader app and these pages. The app uses YouTube API Services only to upload the channel's own videos.\">\n<link rel=\"canonical\" href=\"https://oaudrey.com/minoan-midnight/privacy\">\n<meta name=\"theme-color\" content=\"#07031a\">\n<style>\n:root{color-scheme:dark}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0}\nbody{background:#07031a;background-image:radial-gradient(circle at 30% 0,#1b0b3a 0,#07031a 60%);background-attachment:fixed;color:#f2e9ff;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;font-size:1.0625rem;line-height:1.65;min-height:100vh}\na{color:#c9a8ff;text-underline-offset:3px}\na:hover{color:#e4d4ff}\na:focus-visible{outline:3px solid #c9a8ff;outline-offset:3px;border-radius:3px}\n.skip{position:absolute;left:-9999px;top:0;background:#c9a8ff;color:#12081f;padding:.5rem 1rem;font-weight:600}\n.skip:focus{left:1rem;top:1rem}\nheader,main,footer{max-width:46rem;margin:0 auto;padding:0 1.25rem}\nheader{padding-top:3rem}\n.brand{font-family:Georgia,serif;font-style:italic;letter-spacing:.18em;text-transform:uppercase;color:#c9a8ff;text-decoration:none}\nh1{font-family:Georgia,serif;font-size:clamp(2.2rem,6vw,3.4rem);line-height:1.1;margin:.6rem 0 1rem;color:#f8f1ff}\nh2{font-family:Georgia,serif;font-size:1.35rem;margin:2.2rem 0 .6rem;color:#e4d4ff}\n.lede{font-size:1.2rem;color:#ddd0f5}\nul{padding-left:1.25rem}\nli{margin:.35rem 0;color:#a99cc4}\np{color:#a99cc4}\n.card{background:rgba(20,10,43,.7);border:1px solid rgba(201,168,255,.25);border-radius:14px;padding:1.1rem 1.3rem;margin:1.2rem 0}\n.card li{color:#ddd0f5}\ncode{background:rgba(201,168,255,.12);color:#e4d4ff;padding:.1rem .35rem;border-radius:4px;font-size:.92em;word-break:break-all}\nfooter{margin-top:3rem;padding-bottom:3rem;border-top:1px solid rgba(201,168,255,.2);padding-top:1.2rem;font-size:.92rem;color:#a99cc4}\nfooter nav a{margin-right:1.2rem}\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header>\n<a class=\"brand\" href=\"/minoan-midnight\">Minoan Midnight</a>\n</header>\n<main id=\"main\">\n<h1>Privacy policy</h1>\n<p class=\"lede\">Effective date: November 28, 2026</p>\n<p>This policy covers the Minoan Midnight YouTube uploader app (the \"app\") and these Minoan Midnight web pages. Minoan Midnight is a project of Freedom Angel Corp, a Colorado nonprofit corporation. The channel is for ages 13 and up, and is not made for kids.</p>\n\n<h2>Summary</h2>\n<div class=\"card\">\n<ul>\n<li>The app uses YouTube API Services only to upload videos to the Minoan Midnight channel's own YouTube account.</li>\n<li>We collect no data about viewers or other YouTube users.</li>\n<li>There are no ads, and no tracking beyond cookie-free Cloudflare Web Analytics, which does not set cookies or identify visitors. Public pages set no cookies. The members area sets one sign-in cookie, described below.</li>\n<li>We never sell, rent or share Google user data.</li>\n</ul>\n</div>\n\n<h2>Google API user data we access</h2>\n<p>The app signs in only to the Minoan Midnight channel's own Google account and requests a single permission, the YouTube upload scope (<code>https://www.googleapis.com/auth/youtube.upload</code>). It uses that permission for one purpose: to upload the channel's own videos, with their titles, descriptions and thumbnails, to the Minoan Midnight channel.</p>\n<p>The app does not read, collect or store viewer data, comments, subscriber lists, watch history, contacts, email or any other Google user data, and it does not access any account other than the Minoan Midnight channel's own account.</p>\n\n<h2>How we use and share it</h2>\n<p>Data received from Google APIs is used only to upload Minoan Midnight videos. It is not sold, rented, shared with third parties, used for advertising, or used to train AI or machine-learning models. Minoan Midnight's use and transfer of information received from Google APIs adheres to the <a href=\"https://developers.google.com/terms/api-services-user-data-policy\">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>\n\n<h2>Storage and security</h2>\n<p>The only Google data the app keeps is the OAuth access and refresh tokens for the Minoan Midnight channel's account. They are stored as encrypted secrets, are available only to the uploader, and are never shared or sold. Tokens are kept only as long as the app needs to upload videos and are deleted when access is revoked or the app is retired.</p>\n\n<h2>How to revoke access</h2>\n<p>The account holder can remove the app's access at any time on the Google account permissions page at <a href=\"https://security.google.com/settings/security/permissions\">security.google.com/settings/security/permissions</a>. Once access is revoked, the app can no longer upload videos and its stored tokens stop working.</p>\n\n<h2>YouTube API Services</h2>\n<p>The app uses YouTube API Services. By watching or interacting with Minoan Midnight videos on YouTube, you are subject to the <a href=\"https://www.youtube.com/t/terms\">YouTube Terms of Service</a> and the <a href=\"https://policies.google.com/privacy\">Google Privacy Policy</a>. Minoan Midnight itself receives no data about you from those views.</p>\n\n<h2>These web pages</h2>\n<p>The public Minoan Midnight pages set no cookies and load no advertising or third-party trackers. The only analytics, if any, is cookie-free Cloudflare Web Analytics, which does not set cookies or identify visitors. There are no ads.</p>\n\n<h2>Members area</h2>\n<p>The members area at <a href=\"/minoan-midnight/members\">/minoan-midnight/members</a> is for the person who paid for a Minoan Midnight membership, or a parent or guardian who subscribed for a teen. A membership must be paid by someone 18 or older. Sign-in uses the email used in PayPal. We store a one-way hash of that email, not the address itself, on a members list, plus a short-lived sign-in token. After a successful sign-in we set one cookie, <code>minoan_midnight_session</code>, which is HttpOnly, Secure, and used only to keep that person signed in. It is not a tracking cookie, and we do not use it for ads or analytics. PayPal keeps its own payment records; we do not see card numbers.</p>\n<p>Sign-in links are meant to be sent to that email from Minoan Midnight &lt;night@oaudrey.com&gt;. Until email sending is on, a person may send a sign-in link by hand.</p>\n\n<h2>Children</h2>\n<p>Minoan Midnight is not made for kids. The app and these pages do not knowingly collect information from children under 13. A parent or guardian buys the membership and signs in.</p>\n\n<h2>Changes to this policy</h2>\n<p>If this policy changes, we will update this page and its effective date.</p>\n\n<h2>Contact</h2>\n<p>Questions about this policy: <a href=\"mailto:night@oaudrey.com\">night@oaudrey.com</a>.</p>\n</main>\n<footer>\n<nav aria-label=\"Minoan Midnight pages\"><a href=\"/minoan-midnight\">Home</a><a href=\"/minoan-midnight/members\">Members</a><a href=\"/minoan-midnight/privacy\">Privacy policy</a><a href=\"/minoan-midnight/terms\">Terms of service</a></nav>\n<p>Minoan Midnight is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n</footer>\n</body>\n</html>\n";
globalThis.TERMS_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<link rel=\"icon\" href=\"/favicon.ico\">\n<title>Terms of service | Minoan Midnight</title>\n<meta name=\"description\" content=\"Terms of service for Minoan Midnight, an owner-run tool that uploads the Minoan Midnight channel's own videos to YouTube using YouTube API Services.\">\n<link rel=\"canonical\" href=\"https://oaudrey.com/minoan-midnight/terms\">\n<meta name=\"theme-color\" content=\"#07031a\">\n<style>\n:root{color-scheme:dark}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0}\nbody{background:#07031a;background-image:radial-gradient(circle at 30% 0,#1b0b3a 0,#07031a 60%);background-attachment:fixed;color:#f2e9ff;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;font-size:1.0625rem;line-height:1.65;min-height:100vh}\na{color:#c9a8ff;text-underline-offset:3px}\na:hover{color:#e4d4ff}\na:focus-visible{outline:3px solid #c9a8ff;outline-offset:3px;border-radius:3px}\n.skip{position:absolute;left:-9999px;top:0;background:#c9a8ff;color:#12081f;padding:.5rem 1rem;font-weight:600}\n.skip:focus{left:1rem;top:1rem}\nheader,main,footer{max-width:46rem;margin:0 auto;padding:0 1.25rem}\nheader{padding-top:3rem}\n.brand{font-family:Georgia,serif;font-style:italic;letter-spacing:.18em;text-transform:uppercase;color:#c9a8ff;text-decoration:none}\nh1{font-family:Georgia,serif;font-size:clamp(2.2rem,6vw,3.4rem);line-height:1.1;margin:.6rem 0 1rem;color:#f8f1ff}\nh2{font-family:Georgia,serif;font-size:1.35rem;margin:2.2rem 0 .6rem;color:#e4d4ff}\n.lede{font-size:1.2rem;color:#ddd0f5}\np{color:#a99cc4}\nfooter{margin-top:3rem;padding-bottom:3rem;border-top:1px solid rgba(201,168,255,.2);padding-top:1.2rem;font-size:.92rem;color:#a99cc4}\nfooter nav a{margin-right:1.2rem}\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header>\n<a class=\"brand\" href=\"/minoan-midnight\">Minoan Midnight</a>\n</header>\n<main id=\"main\">\n<h1>Terms of service</h1>\n<p class=\"lede\">Effective date: November 28, 2026</p>\n<p>These terms cover Minoan Midnight, its YouTube uploader app (the \"app\") and these Minoan Midnight web pages. Minoan Midnight is a project of Freedom Angel Corp, a Colorado nonprofit corporation. The channel is for ages 13 and up, and is not made for kids.</p>\n\n<h2>What Minoan Midnight is</h2>\n<p>Minoan Midnight is an owner-run tool and a YouTube Shorts channel about Linear A and coming-of-age stories. The app uses YouTube API Services to upload the Minoan Midnight channel's own videos to YouTube. The uploader has no public sign-ups: only the channel's own Google account is used. Linear A is still undeciphered; any reading presented on this site or in the videos is a hypothesis, not a finding.</p>\n\n<h2>Watching Minoan Midnight on YouTube</h2>\n<p>Minoan Midnight videos are published on YouTube. Anyone who views or interacts with Minoan Midnight content on YouTube is bound by the <a href=\"https://www.youtube.com/t/terms\">YouTube Terms of Service</a>. Google's handling of your data on YouTube is described in the <a href=\"https://policies.google.com/privacy\">Google Privacy Policy</a>.</p>\n<p>The account holder can revoke the app's access to the channel's Google account at any time at <a href=\"https://security.google.com/settings/security/permissions\">security.google.com/settings/security/permissions</a>.</p>\n\n<h2>Membership</h2>\n<p>Membership is billed by PayPal and renews automatically until you cancel in your PayPal account. Members must be 18 or older, or have a parent or guardian subscribe. Member video links are for the household that paid and should not be shared publicly.</p>\n\n<h2>Privacy</h2>\n<p>Minoan Midnight collects no viewer data. There are no ads, and no tracking beyond cookie-free Cloudflare Web Analytics. Public pages set no cookies. The members area sets one sign-in cookie for the person who paid, described in the privacy policy. Read the <a href=\"/minoan-midnight/privacy\">Minoan Midnight privacy policy</a>.</p>\n\n<h2>No warranty</h2>\n<p>Minoan Midnight videos and these pages are provided \"as is\", for general curiosity and learning, without warranties of any kind.</p>\n\n<h2>Changes to these terms</h2>\n<p>These terms may be updated from time to time. When they change, we will update this page and its effective date.</p>\n\n<h2>Contact</h2>\n<p>Questions about these terms: <a href=\"mailto:night@oaudrey.com\">night@oaudrey.com</a>.</p>\n</main>\n<footer>\n<nav aria-label=\"Minoan Midnight pages\"><a href=\"/minoan-midnight\">Home</a><a href=\"/minoan-midnight/members\">Members</a><a href=\"/minoan-midnight/privacy\">Privacy policy</a><a href=\"/minoan-midnight/terms\">Terms of service</a></nav>\n<p>Minoan Midnight is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n</footer>\n</body>\n</html>\n";
// Membership gate, PayPal webhook, and public-page router.
// Public HTML constants (INDEX_HTML, PRIVACY_HTML, TERMS_HTML) are prepended by build-worker.py.
const INDEX_HTML = globalThis.INDEX_HTML || "";
const PRIVACY_HTML = globalThis.PRIVACY_HTML || "";
const TERMS_HTML = globalThis.TERMS_HTML || "";
const FOUNDING_PLAN_ID = 'P-36L08357H5960312MNMFVP6A';
const COOKIE_NAME = 'minoan_midnight_session';
const SESSION_TTL = 60 * 60 * 24 * 14;
const LOGIN_TTL = 60 * 15;
const LOGIN_RATE_LIMIT = 5;
const LOGIN_RATE_WINDOW = 60 * 60;
const ENTITY = 'Minoan Midnight is a project of Freedom Angel Corp, a Colorado nonprofit corporation.';
const PUBLIC_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const MEMBERS_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
const STYLE = ':root{--bg:#07031a;--panel:#140a2b;--text:#f2e9ff;--muted:#a99cc4;--violet:#c9a8ff;--line:#2a1a4a}*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 30% 0,#1b0b3a 0,var(--bg) 60%);color:var(--text);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}a{color:var(--violet);text-underline-offset:3px}a:focus-visible{outline:3px solid var(--violet);outline-offset:3px;border-radius:3px}.skip{position:absolute;left:-9999px;top:0;background:var(--violet);color:#111;padding:10px 16px;font-weight:700;z-index:10}.skip:focus{left:16px;top:16px}.wrap{max-width:980px;margin:0 auto;padding:0 24px}header{padding:28px 0;border-bottom:1px solid var(--line)}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.brand{font-family:Georgia,serif;font-style:italic;letter-spacing:.12em}.brand a{color:inherit;text-decoration:none}.nav a{color:var(--text);text-decoration:none;margin-right:18px;font-weight:600;font-size:14px}.nav a:last-child{margin-right:0}.nav a:hover,.nav a[aria-current=page]{color:var(--violet)}section{padding:64px 0;border-bottom:1px solid var(--line)}h1,h2{font-family:Georgia,serif}h1{font-size:clamp(30px,5vw,52px);line-height:1.1;margin:0 0 18px}h2{font-size:clamp(24px,3.5vw,34px);margin:0 0 16px}h3{margin:0 0 8px}p{margin:0 0 14px;color:var(--muted)}.eyebrow{color:var(--violet);text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:700}.lead{font-size:19px;color:#ddd0f5;max-width:720px}.cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}.btn{display:inline-block;padding:13px 20px;border-radius:10px;text-decoration:none;font-weight:700;border:1px solid var(--line);background:transparent;color:var(--text);font:inherit;cursor:pointer}.btn.primary{background:var(--violet);color:#12081f;border-color:var(--violet)}.grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:24px}.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px}.card p{margin:0}.card p+p{margin-top:10px}.note{font-size:14px;color:var(--muted)}label{display:block;font-weight:700;margin:0 0 8px}input[type=email]{width:100%;max-width:420px;padding:12px 14px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit}footer{padding:40px 0;color:var(--muted);font-size:14px}footer nav a{margin-right:18px}.flash{background:var(--panel);border:1px solid var(--violet);border-radius:10px;padding:12px 16px;margin:0 0 18px;color:var(--text)}';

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
    escapeHtml(title) + '</title>\n<meta name="description" content="Minoan Midnight membership sign-in for the person who paid.">\n<link rel="canonical" href="https://oaudrey.com/minoan-midnight/members">\n<style>\n' +
    STYLE + '\n</style>\n</head>\n<body>\n<a class="skip" href="#main">Skip to content</a>\n<header><div class="wrap"><div class="brand"><a href="/minoan-midnight">MINOAN MIDNIGHT</a></div><nav class="nav" aria-label="Site">' +
    nav('/', 'Home', 'home') + nav('/minoan-midnight', 'Minoan Midnight', 'home2') +
    nav('/minoan-midnight#membership', 'Membership &amp; School', 'memship') + nav('/minoan-midnight/members', 'Members', 'members') +
    '</nav></div></header>\n<main id="main">\n' + body +
    '\n</main>\n<footer><div class="wrap">\n<nav aria-label="Minoan Midnight pages"><a href="/minoan-midnight">Home</a><a href="/minoan-midnight/members">Members</a><a href="/minoan-midnight/privacy">Privacy policy</a><a href="/minoan-midnight/terms">Terms of service</a></nav>\n<p>' +
    ENTITY + '</p>\n</div></footer>\n</body>\n</html>\n';
}

const PRIVACY_LINE = '<p class="note">The person who paid signs in with email. We store a hash of that email, not the address itself, and one sign-in cookie. The channel is for ages 13 and up, and is not made for kids. We do not use tracking or ads. Read the <a href="/minoan-midnight/privacy">privacy policy</a>.</p>';

export function loginPage(message) {
  const flash = message ? '<p class="flash" role="status">' + escapeHtml(message) + '</p>\n' : '';
  const body = '<section class="wrap">\n<p class="eyebrow">Members</p>\n<h1>Member sign-in</h1>\n<p class="lead">This page is for the person who paid for Minoan Midnight Membership, or a parent or guardian who subscribed for a teen. The channel is for ages 13 and up, and is not made for kids.</p>\n' +
    flash +
    '<form method="post" action="/minoan-midnight/members" accept-charset="utf-8">\n<label for="email">Your email (the one used in PayPal)</label>\n<p><input id="email" name="email" type="email" autocomplete="email" maxlength="200" required></p>\n<p><button class="btn primary" type="submit">Send a sign-in link</button></p>\n</form>\n' +
    '<p class="note">If that address is on the members list, a sign-in link will be sent once email sending is turned on. The link expires in 15 minutes. You can also <a href="/minoan-midnight#membership">join from the membership page</a>.</p>\n' +
    PRIVACY_LINE + '\n</section>\n';
  return membersShell('Members sign-in | Minoan Midnight', body, 'members');
}

function libraryPage(videos) {
  let cards;
  if (!videos.length) {
    cards = '<article class="card"><h3>Lessons are being added</h3><p>Member videos will appear here as unlisted YouTube links, for signed-in members only. Nothing is ready to watch just yet.</p></article>';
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
  const body = '<section class="wrap">\n<p class="eyebrow">Members</p>\n<h1>Your lessons and bonus videos</h1>\n<p class="lead">Welcome back. These links are for your household.</p>\n<div class="grid">\n' +
    cards + '\n</div>\n<form method="post" action="/minoan-midnight/members/logout" style="margin-top:28px"><button class="btn" type="submit">Sign out</button></form>\n' +
    PRIVACY_LINE + '\n</section>\n';
  return membersShell('Members | Minoan Midnight', body, 'members');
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
  return COOKIE_NAME + '=' + token + '; Path=/minoan-midnight/members; HttpOnly; Secure; SameSite=Lax; Max-Age=' + maxAge;
}

function clearCookie() {
  return COOKIE_NAME + '=; Path=/minoan-midnight/members; HttpOnly; Secure; SameSite=Lax; Max-Age=0';
}

function randomToken() {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function kv(env) { return env && env.MM_MEMBERS; }

function hasKv(env) {
  return Boolean(kv(env) && typeof kv(env).get === 'function');
}

export async function isActiveMember(env, emailOrHash, alreadyHash) {
  if (!hasKv(env)) return false;
  const h = alreadyHash ? emailOrHash : await hashEmail(emailOrHash);
  const raw = await env.MM_MEMBERS.get(memberKey(h));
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
  const raw = await env.MM_MEMBERS.get('catalog');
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
  const raw = await env.MM_MEMBERS.get('session:' + token);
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
  const n = parseInt(await env.MM_MEMBERS.get(key) || '0', 10);
  if (n >= LOGIN_RATE_LIMIT) return true;
  await env.MM_MEMBERS.put(key, String(n + 1), { expirationTtl: LOGIN_RATE_WINDOW });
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
      subject: 'Your Minoan Midnight sign-in link',
      text: 'Someone asked to sign in to Minoan Midnight Membership.\n\nOpen this link to sign in (it expires in 15 minutes):\n' + link + '\n\nIf you did not ask for this, you can ignore this email.\n\n' + ENTITY + '\n',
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
    await env.MM_MEMBERS.put('login:' + token, JSON.stringify(rec), { expirationTtl: LOGIN_TTL });
    if (emailSenderEnabled(env)) {
      const url = new URL(request.url);
      const link = url.origin + '/minoan-midnight/members/auth?token=' + token;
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
  const raw = await env.MM_MEMBERS.get('login:' + token);
  if (!raw) return fail();
  await env.MM_MEMBERS.delete('login:' + token);
  let rec;
  try { rec = JSON.parse(raw); } catch { return fail(); }
  if (!rec || rec.exp < Date.now() || !(await isActiveMember(env, rec.h, true))) return fail();
  const session = randomToken();
  await env.MM_MEMBERS.put('session:' + session, JSON.stringify({ h: rec.h, status: 'active', exp: Date.now() + SESSION_TTL * 1000 }), { expirationTtl: SESSION_TTL });
  return new Response(null, {
    status: 303,
    headers: membersHeaders({ Location: 'https://oaudrey.com/minoan-midnight/members', 'Set-Cookie': sessionCookie(session, SESSION_TTL) }),
  });
}

export async function handleLogout() {
  return new Response(null, {
    status: 303,
    headers: membersHeaders({ Location: 'https://oaudrey.com/minoan-midnight/members', 'Set-Cookie': clearCookie() }),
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
    await env.MM_MEMBERS.put(key, JSON.stringify({ status: 'active', source: 'paypal', plan, updated: now }));
    if (plan === FOUNDING_PLAN_ID) await refreshFoundingCount(env, h, true);
    return { ok: true, action: 'activate' };
  }
  if (eventType === 'BILLING.SUBSCRIPTION.CANCELLED' || eventType === 'BILLING.SUBSCRIPTION.SUSPENDED' || eventType === 'BILLING.SUBSCRIPTION.EXPIRED') {
    const status = eventType.endsWith('CANCELLED') ? 'cancelled' : eventType.endsWith('SUSPENDED') ? 'suspended' : 'expired';
    const prevRaw = await env.MM_MEMBERS.get(key);
    let prevPlan = plan;
    try { if (prevRaw) prevPlan = JSON.parse(prevRaw).plan || plan; } catch {}
    await env.MM_MEMBERS.put(key, JSON.stringify({ status, source: 'paypal', plan: prevPlan, updated: now }));
    if ((prevPlan || plan) === FOUNDING_PLAN_ID) await refreshFoundingCount(env, h, false);
    return { ok: true, action: status };
  }
  return { ok: true, action: 'ignored' };
}


async function refreshFoundingCount(env, hash, active) {
  const key = 'founder:' + hash;
  if (active) await env.MM_MEMBERS.put(key, '1');
  else await env.MM_MEMBERS.delete(key);
  const list = await env.MM_MEMBERS.list({ prefix: 'founder:' });
  const n = (list && list.keys) ? list.keys.length : 0;
  await env.MM_MEMBERS.put('meta:founding-count', String(n));
  if (n >= 50) await env.MM_MEMBERS.put('meta:founding-cap-alert', String(n));
  else await env.MM_MEMBERS.delete('meta:founding-cap-alert');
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
    const seen = await env.MM_MEMBERS.get('webhook:' + tx);
    if (seen) return new Response('ok', { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  await applySubscriptionEvent(env, event);
  if (tx) await env.MM_MEMBERS.put('webhook:' + tx, '1', { expirationTtl: 60 * 60 * 24 * 30 });
  return new Response('ok', { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

async function handleMembersGet(request, env) {
  const session = await getSession(env, request);
  if (!session) return new Response(loginPage(''), { status: 200, headers: membersHeaders() });
  const videos = await loadCatalog(env);
  return new Response(libraryPage(videos), { status: 200, headers: membersHeaders() });
}


export function thanksPage() {
  const body = '<section class="wrap">\n<p class="eyebrow">Thank you</p>\n<h1>Welcome to Minoan Midnight</h1>\n<p class="lead">Thank you for joining. Wren will meet you in the members area.</p>\n<ul class="plain" style="margin:14px 0 0;padding-left:20px;color:var(--muted)">\n<li>Sign in at <a href="/minoan-midnight/members">oaudrey.com/minoan-midnight/members</a> with the email you used in PayPal.</li>\n<li>You can cancel any time in your PayPal account under automatic payments.</li>\n<li>Linear A is still unread. Every reading on this channel is a hypothesis.</li>\n</ul>\n' + PRIVACY_LINE + '\n</section>\n';
  return membersShell('Thank you | Minoan Midnight', body, 'memship');
}

const FOUNDING_FULL_NOTE = '<p class="note">This founding offer is full. The monthly and yearly plans are still open.</p>';

export function hideFoundingJoin(html) {
  if (!html || html.indexOf('data-founding-card') === -1) return html;
  return html.replace(
    /(<article class="card" id="founding-card"[^>]*>)([\s\S]*?)<\/article>/,
    (whole, open, inner) => {
      const noLink = inner.replace(/<p>\s*<a class="btn primary"[^>]*>[\s\S]*?<\/a>\s*<\/p>/, FOUNDING_FULL_NOTE);
      return open + noLink + '</article>';
    }
  );
}

export async function foundingCapReached(env) {
  if (!hasKv(env)) return false;
  const raw = await env.MM_MEMBERS.get('meta:founding-count');
  const n = parseInt(raw || '0', 10);
  return n >= 50;
}

async function publicIndex(env) {
  let html = INDEX_HTML;
  if (await foundingCapReached(env)) html = hideFoundingJoin(html);
  return html;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const method = request.method;

    if (path === '/minoan-midnight/paypal-webhook') {
      if (method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST', 'content-type': 'text/plain; charset=utf-8' } });
      return handleWebhook(request, env);
    }

    if (path === '/minoan-midnight/members/auth') {
      if (method !== 'GET' && method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' } });
      return handleAuth(request, env);
    }

    if (path === '/minoan-midnight/members/logout') {
      if (method !== 'POST' && method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, POST', 'content-type': 'text/plain; charset=utf-8' } });
      return handleLogout();
    }

    if (path === '/minoan-midnight/members') {
      if (method === 'POST') return handleLoginPost(request, env);
      if (method === 'GET' || method === 'HEAD') {
        const res = await handleMembersGet(request, env);
        if (method === 'HEAD') return new Response(null, { status: res.status, headers: res.headers });
        return res;
      }
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD, POST', 'content-type': 'text/plain; charset=utf-8' } });
    }

    if (path === '/minoan-midnight/thanks') {
      if (method !== 'GET' && method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' } });
      const html = thanksPage();
      return new Response(method === 'HEAD' ? null : html, { status: 200, headers: publicHeaders() });
    }

    if (method !== 'GET' && method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' } });
    }
    let body = null;
    if (path === '/minoan-midnight') body = await publicIndex(env);
    else if (path === '/minoan-midnight/privacy') body = PRIVACY_HTML;
    else if (path === '/minoan-midnight/terms') body = TERMS_HTML;
    if (body === null) {
      return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'x-content-type-options': 'nosniff' } });
    }
    return new Response(method === 'HEAD' ? null : body, { status: 200, headers: publicHeaders() });
  },
};
