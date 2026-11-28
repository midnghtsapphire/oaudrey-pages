// Peekabyss pages Worker. Serves only oaudrey.com/peekabyss and oaudrey.com/peekabyss/*.
// Routes: oaudrey.com/peekabyss, oaudrey.com/peekabyss/*. Every other path stays on its existing handler.
// Public pages: no cookies, no tracking, no scripts. Members area: one sign-in cookie, see MEMBERS.md.
// Source: index.html, privacy.html, terms.html, and worker-logic.js in this folder.
globalThis.INDEX_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<link rel=\"icon\" href=\"/favicon.ico\">\n<title>Peekabyss: a curiosity channel for kids and grown-ups</title>\n<meta name=\"description\" content=\"Peekabyss is an energetic curiosity channel on YouTube. Meet Luci the sea spider and her friend Tavi the dolphin, and Count Like a Minoan.\">\n<link rel=\"canonical\" href=\"https://oaudrey.com/peekabyss\">\n<style>\n  :root{--bg:#0b1220;--panel:#131c2e;--text:#f4f7fb;--muted:#93a1b8;--amber:#e8b04b;--red:#e2483d;--line:#22304a}\n  *{box-sizing:border-box}\n  body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}\n  a{color:var(--amber);text-underline-offset:3px}\n  a:focus-visible{outline:3px solid var(--amber);outline-offset:3px;border-radius:3px}\n  .skip{position:absolute;left:-9999px;top:0;background:var(--amber);color:#111;padding:10px 16px;font-weight:700;z-index:10}\n  .skip:focus{left:16px;top:16px}\n  .wrap{max-width:980px;margin:0 auto;padding:0 24px}\n  header{padding:28px 0;border-bottom:1px solid var(--line)}\n  header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}\n  .brand{font-weight:700;letter-spacing:.02em}\n  .brand span{color:var(--amber)}\n  .brand a{color:inherit;text-decoration:none}\n  .nav a{color:var(--text);text-decoration:none;margin-right:18px;font-weight:600;font-size:14px}\n  .nav a:last-child{margin-right:0}\n  .nav a:hover,.nav a[aria-current=\"page\"]{color:var(--amber)}\n  section{padding:64px 0;border-bottom:1px solid var(--line)}\n  h1{font-size:clamp(30px,5vw,52px);line-height:1.1;margin:0 0 18px}\n  h2{font-size:clamp(24px,3.5vw,34px);margin:0 0 16px}\n  h3{margin:0 0 8px}\n  p{margin:0 0 14px;color:var(--muted)}\n  .eyebrow{color:var(--amber);text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:700}\n  .lead{font-size:19px;color:#cdd7e6;max-width:720px}\n  .cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}\n  .btn{display:inline-block;padding:13px 20px;border-radius:10px;text-decoration:none;font-weight:700;border:1px solid var(--line)}\n  .btn.primary{background:var(--amber);color:#111;border-color:var(--amber)}\n  .btn.ghost{color:var(--text)}\n  .grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:24px}\n  .card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px}\n  .card p{margin:0}\n  .card p+p{margin-top:10px}\n  .tag{display:inline-block;margin-bottom:10px;padding:2px 10px;border-radius:999px;border:1px solid var(--amber);color:var(--amber);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}\n  .know{border-left:4px solid var(--amber)}\n  ul.plain{margin:14px 0 0;padding-left:20px;color:var(--muted)}\n  ul.plain li{margin:6px 0}\n  ul.plain strong{color:var(--text)}\n  .note{font-size:14px;color:var(--muted)}\n  .btn.disabled{background:transparent;color:var(--muted);border:1px dashed var(--muted);cursor:not-allowed}\n  .price{font-size:30px;font-weight:700;color:var(--text)}\n  .price span{font-size:15px;font-weight:400;color:var(--muted)}\n  ol.lessons{margin:14px 0 0;padding-left:22px;color:var(--muted)}\n  ol.lessons li{margin:4px 0}\n  footer{padding:40px 0;color:var(--muted);font-size:14px}\n  footer nav a{margin-right:18px}\n  @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><div class=\"wrap\"><div class=\"brand\"><a href=\"/peekabyss\">PEEK<span>ABYSS</span></a></div><nav class=\"nav\" aria-label=\"Site\"><a href=\"/\">Home</a><a href=\"/apps\">Apps</a><a href=\"/peekabyss\" aria-current=\"page\">Peekabyss</a><a href=\"#membership\">Membership &amp; School</a><a href=\"/peekabyss/members\">Members</a></nav></div></header>\n\n<main id=\"main\">\n<section class=\"wrap\">\n  <p class=\"eyebrow\">Peekabyss</p>\n  <h1>Peek into the abyss!</h1>\n  <p class=\"lead\">Peekabyss is an energetic curiosity channel on YouTube. Quick, kind, careful videos about the strange and wonderful corners of our world: glowing deep-sea animals, writing nobody can read yet, and how things work. Come ask big questions with us.</p>\n  <div class=\"cta\">\n    <a class=\"btn primary\" href=\"https://www.youtube.com/@peekabyss\">Watch on YouTube</a>\n    <a class=\"btn ghost\" href=\"#minoan\">Count Like a Minoan</a>\n  </div>\n  <p class=\"note\" style=\"margin-top:18px\">The button goes to YouTube. This website does not embed videos or collect anything about you.</p>\n</section>\n\n<section class=\"wrap\" aria-labelledby=\"meet\">\n  <h2 id=\"meet\">Meet the crew</h2>\n  <div class=\"grid\">\n    <article class=\"card\">\n      <span class=\"tag\">Host</span>\n      <h3>Luci the sea spider</h3>\n      <p>Luci is a friendly cartoon sea spider with a tiny body, eight very long legs, big curious eyes and a little headset. She talks fast, gets excited about everything and always asks, \"How do we know that?\"</p>\n      <p>Real sea spiders are called pycnogonids. They are not true spiders, but they really do have a small body and very long legs.</p>\n    </article>\n    <article class=\"card\">\n      <span class=\"tag\">Guest friend</span>\n      <h3>Tavi the dolphin navigator</h3>\n      <p>Tavi (say TAH-vee) is a young cartoon dolphin from an imagined sea bay on an island inspired by Bronze Age Crete. She counts on her knuckles, steers by the stars, and always tells you whether something is \"what we know\" or \"let's imagine.\"</p>\n      <p>Tavi makes special appearances. More friends will join Luci over time.</p>\n    </article>\n  </div>\n</section>\n\n<section class=\"wrap\" id=\"minoan\" aria-labelledby=\"minoan-h\">\n  <p class=\"eyebrow\">Series</p>\n  <h2 id=\"minoan-h\">Count Like a Minoan</h2>\n  <p class=\"lead\">A counting and star-watching series for kids, about 6 to 11 years old, with Luci and Tavi. Learn to count on your fingers and knuckles, and find your way by the night sky.</p>\n  <div class=\"grid\">\n    <article class=\"card\">\n      <h3>Knuckles and Stars</h3>\n      <p>Our first long episode, about 20 minutes, is in the works. It teaches counting on your finger joints, then shows how to measure the sky with your own hand.</p>\n    </article>\n    <article class=\"card\">\n      <h3>Short \"peeks\"</h3>\n      <p>Lots of quick Shorts, 30 to 60 seconds each: one idea, one try-it-at-home moment.</p>\n    </article>\n    <article class=\"card know\">\n      <h3>What we know vs. let's imagine</h3>\n      <p>Nobody can read Minoan writing yet, and we have no proof that Minoans counted on their knuckles. Every part of the series says clearly which bits are real history and which are a fun \"let's imagine.\" Saying \"we don't know yet\" is a good ending.</p>\n    </article>\n  </div>\n  <ul class=\"plain\">\n    <li><strong>Stay safe:</strong> counting is a sit-down, hands-only game. Never look at the sun, and stargaze at night with a grown-up nearby.</li>\n    <li><strong>Captions:</strong> every video has captions and large, easy-to-read words.</li>\n  </ul>\n</section>\n\n<section class=\"wrap\" id=\"membership\" aria-labelledby=\"membership-h\">\n  <p class=\"eyebrow\">Join</p>\n  <h2 id=\"membership-h\">Membership &amp; School</h2>\n  <p class=\"lead\">Bonus videos and a step-by-step school for curious kids, to enjoy with a grown-up. Our Shorts stay free on YouTube.</p>\n  <div class=\"grid\">\n    <article class=\"card\">\n      <h3>Bonus videos</h3>\n      <p>Extra and extended videos, and early looks at new Count Like a Minoan episodes.</p>\n    </article>\n    <article class=\"card\">\n      <h3>Peekabyss School</h3>\n      <p>Short lessons, about 15 minutes each: watch, try it, talk about it. Each lesson keeps &ldquo;what we know&rdquo; and &ldquo;let&rsquo;s imagine&rdquo; apart. We start with Count Like a Minoan.</p>\n    </article>\n    <article class=\"card know\">\n      <h3>For grown-ups</h3>\n      <p>A grown-up joins and pays through PayPal. Kids do not make accounts or type anything.</p>\n    </article>\n  </div>\n  <div class=\"grid plans\">\n    <article class=\"card\">\n      <h3>Explorer, monthly</h3>\n      <p class=\"price\">$4.99 <span>/ month</span></p>\n      <p><a class=\"btn primary\" href=\"https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-2TH35669CK6734527NMFTCRI\" target=\"_blank\" rel=\"noopener noreferrer\">Join monthly</a></p>\n    </article>\n    <article class=\"card\">\n      <h3>Explorer, yearly</h3>\n      <p class=\"price\">$39 <span>/ year</span></p>\n      <p><a class=\"btn primary\" href=\"https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-96707443VB313064SNMFTEHI\" target=\"_blank\" rel=\"noopener noreferrer\">Join yearly</a></p>\n    </article>\n    <article class=\"card know\">\n      <span class=\"tag\">First 50 families</span>\n      <h3>Founding Family, yearly</h3>\n      <p class=\"price\">$29 <span>/ year</span></p>\n      <p><a class=\"btn primary\" href=\"https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-5YG14863349301709NMFTEOY\" target=\"_blank\" rel=\"noopener noreferrer\">Join as a founding family</a></p>\n    </article>\n  </div>\n  <p class=\"note\" style=\"margin-top:14px\">A parent or other grown-up must subscribe. The membership renews automatically, and you can cancel any time in PayPal. All plans include every lesson and bonus video. The buttons open PayPal in a new tab.</p>\n  <h3 style=\"margin-top:28px\">The first lessons</h3>\n  <ol class=\"lessons\">\n    <li>Why is a snowflake six-sided?</li>\n    <li>Why you should be careful around turkeys</li>\n    <li>Meet Tavi and the two stamps</li>\n    <li>Count to 12 on one hand</li>\n    <li>Two hands can count to 60</li>\n    <li>Where do you see twelve?</li>\n    <li>How the Minoans wrote numbers</li>\n    <li>Write your age like a Minoan</li>\n    <li>ku-ro: the Minoan word for total?</li>\n    <li>Did Minoans count on their knuckles?</li>\n    <li>Did Minoan sailors steer by the stars?</li>\n    <li>The Bear in the sky, and why Polaris was not the North Star</li>\n    <li>Your fist is a sky ruler</li>\n    <li>Star clusters, star clocks and sailing winds</li>\n    <li>Capstone: Tavi&rsquo;s imagined night voyage</li>\n  </ol>\n  <p class=\"note\" style=\"margin-top:14px\">Lessons are being added over time. Member video links are sent by email after you join.</p>\n</section>\n\n<section class=\"wrap\" id=\"thanks\" aria-labelledby=\"thanks-h\">\n  <p class=\"eyebrow\">Thank you</p>\n  <h2 id=\"thanks-h\">Welcome to the Peekabyss crew!</h2>\n  <p class=\"lead\">Thank you for joining. Luci and Tavi are so glad you are here.</p>\n  <ul class=\"plain\">\n    <li><strong>For kids:</strong> get ready to count on your knuckles, watch the night sky with a grown-up, and say what you know and what you only imagine.</li>\n    <li><strong>For grown-ups:</strong> log in at <a href=\"/peekabyss/members\">oaudrey.com/peekabyss/members</a> with the email you used in PayPal. You can cancel any time in your PayPal account under automatic payments.</li>\n  </ul>\n  <p class=\"note\">Kids do not need to type anything or make an account. Questions? Look for the Peekabyss channel on YouTube.</p>\n</section>\n\n<section class=\"wrap\" aria-labelledby=\"explore\">\n  <h2 id=\"explore\">What we explore</h2>\n  <div class=\"grid\">\n    <article class=\"card\"><h3>Deep-sea glowing life</h3><p>Glowing fish, jellies and squid, and the chemistry that lets them make light in the dark.</p></article>\n    <article class=\"card\"><h3>Undeciphered scripts</h3><p>Writing systems no one can read yet, and what trying to crack them has taught us.</p></article>\n    <article class=\"card\"><h3>How things work</h3><p>Everyday and extraordinary machines and natural systems, explained plainly.</p></article>\n  </div>\n</section>\n\n<section class=\"wrap\" aria-labelledby=\"find\">\n  <h2 id=\"find\">Find Peekabyss</h2>\n  <ul class=\"plain\">\n    <li><strong>YouTube:</strong> <a href=\"https://www.youtube.com/@peekabyss\">youtube.com/@peekabyss</a></li>\n    <!-- Placeholder, uncomment when the account exists and is verified. TikTok:\n    <li><strong>TikTok:</strong> <a href=\"https://www.tiktok.com/@peekabyss\">tiktok.com/@peekabyss</a></li>\n    -->\n    <!-- Placeholder, uncomment when the account exists and is verified. Instagram:\n    <li><strong>Instagram:</strong> <a href=\"https://www.instagram.com/peekabyss\">instagram.com/peekabyss</a></li>\n    -->\n    <!-- Placeholder, uncomment when the Page exists and is verified. Facebook:\n    <li><strong>Facebook:</strong> <a href=\"https://www.facebook.com/peekabyss\">facebook.com/peekabyss</a></li>\n    -->\n  </ul>\n</section>\n\n<section class=\"wrap\" aria-labelledby=\"how\">\n  <h2 id=\"how\">How it is made</h2>\n  <p>Peekabyss is a bot-run channel. Our uploader app uses the YouTube Data API only to upload the channel's own videos. It does not collect any data about viewers, and this site adds no tracking of its own. Read the <a href=\"/peekabyss/privacy\">Peekabyss privacy policy</a>.</p>\n  <p>Peekabyss is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n</section>\n</main>\n\n<footer><div class=\"wrap\">\n<nav aria-label=\"Peekabyss pages\"><a href=\"/peekabyss\">Home</a><a href=\"/peekabyss/members\">Members</a><a href=\"/peekabyss/privacy\">Privacy policy</a><a href=\"/peekabyss/terms\">Terms of service</a></nav>\n<p>Peekabyss is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n</div></footer>\n</body>\n</html>\n";
globalThis.PRIVACY_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Privacy policy | Peekabyss</title>\n<meta name=\"description\" content=\"Privacy policy for the Peekabyss YouTube uploader app. It uses the YouTube Data API only to upload the channel's own videos and collects no viewer data.\">\n<link rel=\"canonical\" href=\"https://oaudrey.com/peekabyss/privacy\">\n<meta name=\"theme-color\" content=\"#061224\">\n<style>\n:root{color-scheme:dark}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0}\nbody{background:#061224;background-image:radial-gradient(ellipse at 50% -10%,#0d2a4a 0%,#061224 55%,#030a16 100%);background-attachment:fixed;color:#d7e6f2;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;font-size:1.0625rem;line-height:1.65;min-height:100vh}\na{color:#5ff2d8;text-underline-offset:3px}\na:hover{color:#9ffbea}\na:focus-visible{outline:3px solid #5ff2d8;outline-offset:3px;border-radius:3px}\n.skip{position:absolute;left:-9999px;top:0;background:#5ff2d8;color:#031018;padding:.5rem 1rem;font-weight:600}\n.skip:focus{left:1rem;top:1rem}\nheader,main,footer{max-width:46rem;margin:0 auto;padding:0 1.25rem}\nheader{padding-top:3rem}\n.brand{font-size:.85rem;letter-spacing:.3em;text-transform:uppercase;color:#5ff2d8;text-decoration:none;font-weight:600}\nh1{font-size:clamp(2.2rem,6vw,3.4rem);line-height:1.1;margin:.6rem 0 1rem;color:#f2fbff;text-shadow:0 0 24px rgba(95,242,216,.35)}\nh2{font-size:1.35rem;margin:2.2rem 0 .6rem;color:#bff7ec}\n.lede{font-size:1.2rem;color:#c3d6e6}\n.glow{display:inline-block;width:.6rem;height:.6rem;border-radius:50%;background:#5ff2d8;box-shadow:0 0 12px 4px rgba(95,242,216,.55);margin-right:.6rem;vertical-align:middle}\nul{padding-left:1.25rem}\nli{margin:.35rem 0}\n.card{background:rgba(10,34,60,.6);border:1px solid rgba(95,242,216,.25);border-radius:14px;padding:1.1rem 1.3rem;margin:1.2rem 0}\n.mission{font-style:italic;color:#9fe9dc;border-left:3px solid #5ff2d8;padding:.3rem 0 .3rem 1rem;margin:1.6rem 0}\ncode{background:rgba(95,242,216,.1);color:#bff7ec;padding:.1rem .35rem;border-radius:4px;font-size:.92em;word-break:break-all}\nfooter{margin-top:3rem;padding-bottom:3rem;border-top:1px solid rgba(95,242,216,.2);padding-top:1.2rem;font-size:.92rem;color:#9db3c6}\nfooter nav a{margin-right:1.2rem}\n@media (prefers-reduced-motion:no-preference){.glow{animation:pulse 4s ease-in-out infinite}@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}}\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header>\n<a class=\"brand\" href=\"/peekabyss\">Peekabyss</a>\n</header>\n<main id=\"main\">\n<h1>Privacy policy</h1>\n<p class=\"lede\">Effective date: November 28, 2026</p>\n<p>This policy covers the Peekabyss YouTube uploader app (the \"app\") and these Peekabyss web pages. Peekabyss is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n\n<h2>Summary</h2>\n<div class=\"card\">\n<ul>\n<li>The app uses the YouTube Data API only to upload videos to the Peekabyss channel's own YouTube account.</li>\n<li>We collect no data about viewers or other YouTube users.</li>\n<li>No tracking, no analytics and no advertising, in the app or on these pages. Public pages set no cookies. The members area sets one sign-in cookie, described below.</li>\n<li>We never sell, rent or share Google user data.</li>\n</ul>\n</div>\n\n<h2>Google API user data we access</h2>\n<p>The app signs in only to the Peekabyss channel's own Google account and requests a single permission, the YouTube upload scope (<code>https://www.googleapis.com/auth/youtube.upload</code>). It uses that permission for one purpose: to upload the channel's own videos, with their titles, descriptions and thumbnails, to the Peekabyss channel.</p>\n<p>The app does not read, collect or store viewer data, comments, subscriber lists, watch history, contacts, email or any other Google user data, and it does not access any account other than the Peekabyss channel's own account.</p>\n\n<h2>How we use and share it</h2>\n<p>Data received from Google APIs is used only to upload Peekabyss videos. It is not sold, rented, shared with third parties, used for advertising, or used to train AI or machine-learning models. Peekabyss's use and transfer of information received from Google APIs adheres to the <a href=\"https://developers.google.com/terms/api-services-user-data-policy\">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>\n\n<h2>Storage and security</h2>\n<p>The only Google data the app keeps is the OAuth access and refresh tokens for the Peekabyss channel's account. They are stored as encrypted secrets, are available only to the uploader, and are never shared or sold. Tokens are kept only as long as the app needs to upload videos and are deleted when access is revoked or the app is retired.</p>\n\n<h2>How to revoke access</h2>\n<p>The account holder can remove the app's access at any time on the Google account permissions page at <a href=\"https://myaccount.google.com/permissions\">myaccount.google.com/permissions</a>. Once access is revoked, the app can no longer upload videos and its stored tokens stop working.</p>\n\n<h2>YouTube</h2>\n<p>The app uses YouTube API Services. By watching or interacting with Peekabyss videos on YouTube, you are subject to the <a href=\"https://www.youtube.com/t/terms\">YouTube Terms of Service</a> and the <a href=\"https://policies.google.com/privacy\">Google Privacy Policy</a>. Peekabyss itself receives no data about you from those views.</p>\n\n<h2>These web pages</h2>\n<p>The public Peekabyss pages set no cookies, run no scripts, and load no outside fonts, trackers or analytics.</p>\n\n<h2>Members area</h2>\n<p>The members area at <a href=\"/peekabyss/members\">/peekabyss/members</a> is for grown-ups who have a Peekabyss membership. A grown-up signs in with the email used to pay. We store a one-way hash of that email, not the address itself, on a members list, plus a short-lived sign-in token. After a successful sign-in we set one cookie, <code>peekabyss_session</code>, which is HttpOnly, Secure, and used only to keep the grown-up signed in. It is not a tracking cookie, and we do not use it for ads or analytics. PayPal keeps its own payment records; we do not see card numbers.</p>\n<p>Sign-in links are meant to be sent to the grown-up's email. Email sending is being set up; until it is on, a person may send a sign-in link by hand. We do not collect information from children, and kids do not make accounts or type anything here.</p>\n\n<h2>Children</h2>\n<p>The app and these pages do not knowingly collect information from children. A parent or other grown-up buys the membership and signs in.</p>\n\n<h2>Changes to this policy</h2>\n<p>If this policy changes, we will update this page and its effective date.</p>\n\n<h2>Contact</h2>\n<p>Questions about this policy: <a href=\"mailto:peekabyss@gmail.com\">peekabyss@gmail.com</a>.</p>\n<p class=\"mission\">rescue, reskill, refreedom ... any living thing in mortal danger of extinction.</p>\n</main>\n<footer>\n<nav aria-label=\"Peekabyss pages\"><a href=\"/peekabyss\">Home</a><a href=\"/peekabyss/privacy\">Privacy policy</a><a href=\"/peekabyss/terms\">Terms of service</a></nav>\n<p>Peekabyss is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n</footer>\n</body>\n</html>\n";
globalThis.TERMS_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Terms of service | Peekabyss</title>\n<meta name=\"description\" content=\"Terms of service for Peekabyss, an owner-run tool that uploads the Peekabyss channel's own videos to YouTube.\">\n<link rel=\"canonical\" href=\"https://oaudrey.com/peekabyss/terms\">\n<meta name=\"theme-color\" content=\"#061224\">\n<style>\n:root{color-scheme:dark}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0}\nbody{background:#061224;background-image:radial-gradient(ellipse at 50% -10%,#0d2a4a 0%,#061224 55%,#030a16 100%);background-attachment:fixed;color:#d7e6f2;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;font-size:1.0625rem;line-height:1.65;min-height:100vh}\na{color:#5ff2d8;text-underline-offset:3px}\na:hover{color:#9ffbea}\na:focus-visible{outline:3px solid #5ff2d8;outline-offset:3px;border-radius:3px}\n.skip{position:absolute;left:-9999px;top:0;background:#5ff2d8;color:#031018;padding:.5rem 1rem;font-weight:600}\n.skip:focus{left:1rem;top:1rem}\nheader,main,footer{max-width:46rem;margin:0 auto;padding:0 1.25rem}\nheader{padding-top:3rem}\n.brand{font-size:.85rem;letter-spacing:.3em;text-transform:uppercase;color:#5ff2d8;text-decoration:none;font-weight:600}\nh1{font-size:clamp(2.2rem,6vw,3.4rem);line-height:1.1;margin:.6rem 0 1rem;color:#f2fbff;text-shadow:0 0 24px rgba(95,242,216,.35)}\nh2{font-size:1.35rem;margin:2.2rem 0 .6rem;color:#bff7ec}\n.lede{font-size:1.2rem;color:#c3d6e6}\n.glow{display:inline-block;width:.6rem;height:.6rem;border-radius:50%;background:#5ff2d8;box-shadow:0 0 12px 4px rgba(95,242,216,.55);margin-right:.6rem;vertical-align:middle}\nul{padding-left:1.25rem}\nli{margin:.35rem 0}\n.card{background:rgba(10,34,60,.6);border:1px solid rgba(95,242,216,.25);border-radius:14px;padding:1.1rem 1.3rem;margin:1.2rem 0}\n.mission{font-style:italic;color:#9fe9dc;border-left:3px solid #5ff2d8;padding:.3rem 0 .3rem 1rem;margin:1.6rem 0}\ncode{background:rgba(95,242,216,.1);color:#bff7ec;padding:.1rem .35rem;border-radius:4px;font-size:.92em;word-break:break-all}\nfooter{margin-top:3rem;padding-bottom:3rem;border-top:1px solid rgba(95,242,216,.2);padding-top:1.2rem;font-size:.92rem;color:#9db3c6}\nfooter nav a{margin-right:1.2rem}\n@media (prefers-reduced-motion:no-preference){.glow{animation:pulse 4s ease-in-out infinite}@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}}\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header>\n<a class=\"brand\" href=\"/peekabyss\">Peekabyss</a>\n</header>\n<main id=\"main\">\n<h1>Terms of service</h1>\n<p class=\"lede\">Effective date: November 26, 2026</p>\n<p>These terms cover Peekabyss, its YouTube uploader app (the \"app\") and these Peekabyss web pages. Peekabyss is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n\n<h2>What Peekabyss is</h2>\n<p>Peekabyss is an owner-run tool. The app uploads the Peekabyss channel's own videos to YouTube using the YouTube Data API. It has no end users, no sign-ups and no accounts. Nobody else signs in to it or gives it access to their data.</p>\n\n<h2>Watching Peekabyss on YouTube</h2>\n<p>Peekabyss videos are published on YouTube. Anyone who views or interacts with Peekabyss content on YouTube is bound by the <a href=\"https://www.youtube.com/t/terms\">YouTube Terms of Service</a>. Google's handling of your data on YouTube is described in the <a href=\"https://policies.google.com/privacy\">Google Privacy Policy</a>.</p>\n\n<h2>Privacy</h2>\n<p>Peekabyss collects no viewer data and uses no tracking or analytics. Public pages set no cookies. The members area sets one sign-in cookie for grown-up members, described in the privacy policy. Read the <a href=\"/peekabyss/privacy\">Peekabyss privacy policy</a>.</p>\n\n<h2>No warranty</h2>\n<p>Peekabyss videos and these pages are provided \"as is\", for general curiosity and learning, without warranties of any kind.</p>\n\n<h2>Changes to these terms</h2>\n<p>These terms may be updated from time to time. When they change, we will update this page and its effective date.</p>\n\n<h2>Contact</h2>\n<p>Questions about these terms: <a href=\"mailto:peekabyss@gmail.com\">peekabyss@gmail.com</a>.</p>\n<p class=\"mission\">rescue, reskill, refreedom ... any living thing in mortal danger of extinction.</p>\n</main>\n<footer>\n<nav aria-label=\"Peekabyss pages\"><a href=\"/peekabyss\">Home</a><a href=\"/peekabyss/privacy\">Privacy policy</a><a href=\"/peekabyss/terms\">Terms of service</a></nav>\n<p>Peekabyss is a project of Freedom Angel Corp, a Colorado nonprofit corporation.</p>\n</footer>\n</body>\n</html>\n";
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
