#!/usr/bin/env python3
"""Checks the home-page crew scene: still fallback, reduced motion, theme contrast,
local assets only, and the motion math in site/crew.js. Exit 1 on any failure."""
import pathlib, re, shutil, subprocess, sys

root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "site/index.html").read_text()
js = (root / "site/crew.js").read_text()
light = (root / "site/theme.css").read_text()
dark = (root / "site/theme-dark.css").read_text()
ok = True

def fail(msg):
    global ok
    ok = False
    print("FAIL:", msg)

def need(cond, msg):
    if cond:
        print("OK:", msg)
    else:
        fail(msg)

def lum(h):
    h = h.lstrip("#")
    r, g, b = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    def f(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)

def cr(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)

def css_var(css, name):
    m = re.search(r"%s:\s*(#[0-9a-fA-F]{6})" % re.escape(name), css)
    return m.group(1).lower() if m else None

# Markup that has to stay on the home page (add-only).
for token in [
    'id="feed"', 'id="clay"', 'id="mascots"', "/theme.js", "/theme.css", "/theme-dark.css",
    "/assets/mascots/auky-hero.png", "/assets/mascots/lil-audrey-wave.jpg",
    "https://api.github.com/users/midnghtsapphire/events/public?per_page=8",
]:
    need(token in html, "home page still has " + token)

need(html.count("api.github.com") == 1, "the public event fetch is still the only GitHub call")
need('src="/crew.js"' in html, "crew script is local")
need(html.index('src="/crew.js"') < html.index("oaudreyCrew"), "crew.js is loaded before events are handed over")

srcs = re.findall(r"<script[^>]*\ssrc=\"([^\"]+)\"", html)
need(srcs == ["/theme.js", "/crew.js"], "script sources are only /theme.js and /crew.js (got %s)" % srcs)

need('id="crew-scene"' in html and 'data-crew-state="static"' in html, "scene starts static, before any script")
canvas_tag = re.search(r'<canvas[^>]*id="crew-canvas"[^>]*>', html)
need(canvas_tag and re.search(r'\shidden[\s>]', canvas_tag.group(0)) and 'aria-hidden="true"' in canvas_tag.group(0), "canvas is hidden and marked decorative")
need("tabindex" not in html[html.index('id="crew-scene"'):html.index('id="feed"')], "crew scene does not take a tab stop")
need("prefers-reduced-motion:reduce" in html.replace(" ", ""), "reduced motion CSS keeps a still scene")
need("#crew-canvas{display:none !important}" in html.replace(" ", "") or "#crew-canvas { display: none !important; }" in html or re.search(r"#crew-canvas\s*\{\s*display:\s*none\s*!important", html), "reduced motion hides the canvas")
need("pointer-events:none" in html.replace(" ", ""), "canvas does not catch clicks or focus")
static_tag = re.search(r'<div[^>]*id="crew-static"[^>]*>', html)
need(static_tag and 'aria-hidden="true"' in static_tag.group(0), "still picture is in the HTML and decorative")
need("Auky and Lil Audrey with the public bots" in html, "figure caption names the scene")
need("var(--muted)" in html[html.index(".crew-scene figcaption"):html.index(".crew-scene figcaption") + 120], "caption uses the theme muted color")
need("var(--bg)" in html and "var(--panel)" in html and "var(--accent)" in html, "scene colors follow the theme variables")

static = html[html.index('id="crew-static"'):html.index('id="crew-canvas"')]
imgs = re.findall(r'<img[^>]+>', static)
need(len(imgs) >= 10, "still scene includes the leads and the bot logos (%d images)" % len(imgs))
for img in imgs:
    need('alt=""' in img, "decorative image has an empty alt: " + img[:80])
    src = re.search(r'src="([^"]+)"', img)
    need(src and src.group(1).startswith("/"), "image is same-origin")
    if src:
        path = root / "site" / src.group(1).lstrip("/")
        need(path.is_file(), "image file exists: " + src.group(1))

ids = re.findall(r'data-crew="([^"]+)"', static)
need("auky" in ids and "lil" in ids, "Auky and Lil Audrey are in the scene")
for logo in ["circleci", "sonarcloud", "cursor", "cubic", "devin", "github-actions", "gitguardian", "gitar"]:
    need(logo in ids, "bot logo in the scene: " + logo)

# crew.js must not phone home or pull a library.
for banned in ["http://", "https://", "fetch(", "XMLHttpRequest", "sendBeacon", "WebSocket",
               "gtag", "google-analytics", "googletagmanager", "jsdelivr", "unpkg", "cdnjs",
               "three.js", "THREE", "eval(", "document.write"]:
    need(banned not in js, "crew.js has no " + banned)
for required in ["prefers-reduced-motion", "visibilitychange", "IntersectionObserver",
                 "data-theme", "getPropertyValue", "--bg", "--panel", "--accent", "--line",
                 "assignEvents", "reactionFor", "oaudreyCrew"]:
    need(required in js, "crew.js handles " + required)
need("keydown" not in js and "tabindex" not in js, "crew scene does not listen for keys or set a tab stop")
need("leadsGaveUp" in js and "leadsFailed" in js, "a failed lead-image wait is not started again")
need("if (tries > 24) leadsGaveUp = true;" in js, "the lead-image wait records its timeout before syncing")

def pair(name, a, b, minimum):
    if not a or not b:
        fail(name + " missing a color")
        return
    ratio = cr(a, b)
    good = ratio >= minimum
    print(f"{name:28} {a} on {b}  {ratio:5.2f}  {'OK' if good else 'FAIL'}")
    if not good:
        global ok
        ok = False

pair("disc stroke/fill", "#1a140f", "#f4f7fb", 4.5)
need("#1a140f" in html and "#f4f7fb" in html and "#1a140f" in js and "#f4f7fb" in js, "disc colors are the checked pair")

for label, css in (("light", light), ("dark", dark)):
    bg, panel = css_var(css, "--bg"), css_var(css, "--panel")
    text, muted, accent = css_var(css, "--text"), css_var(css, "--muted"), css_var(css, "--accent")
    pair(label + " caption/bg", muted, bg, 4.5)
    pair(label + " text/bg", text, bg, 4.5)
    pair(label + " accent/bg", accent, bg, 3)
    pair(label + " accent/panel", accent, panel, 3)

node = r"""
const api = require("./site/crew.js");
const fs = require("fs");
const html = fs.readFileSync("site/index.html", "utf8");
const ids = [...html.matchAll(/data-crew="([^"]+)"/g)].map((m) => m[1]);
const keys = Object.keys(api.specs);
function assert(cond, msg) { if (!cond) { console.error(msg); process.exit(1); } }
assert(ids.slice().sort().join() === keys.slice().sort().join(), "spec ids " + keys.join(",") + " vs html " + ids.join(","));
assert(api.reactionFor("") === "idle", "empty");
assert(api.reactionFor(null) === "idle", "null");
assert(api.reactionFor("WatchEvent") === "bounce", "watch");
assert(api.reactionFor("ForkEvent") === "bounce", "fork");
assert(api.reactionFor("IssueCommentEvent") === "bounce", "comment");
assert(api.reactionFor("CommitCommentEvent") === "bounce", "commit comment");
assert(api.reactionFor("PullRequestReviewEvent") === "bounce", "review");
assert(api.reactionFor("PullRequestReviewCommentEvent") === "bounce", "review comment");
assert(api.reactionFor("DeleteEvent") === "bounce", "delete");
assert(api.reactionFor("PushEvent") === "walk", "push");
assert(api.reactionFor("PullRequestEvent") === "walk", "pr");
assert(api.reactionFor("CreateEvent") === "walk", "create");
assert(api.reactionFor("CheckRunEvent") === "walk", "check");
const auky = api.makeActor(Object.assign({ id: "auky" }, api.specs.auky));
const lil = api.makeActor(Object.assign({ id: "lil" }, api.specs.lil));
const b1 = api.makeActor(Object.assign({ id: "circleci" }, api.specs.circleci));
const b2 = api.makeActor(Object.assign({ id: "cursor" }, api.specs.cursor));
api.assignEvents([b1, b2], [auky, lil], [{ type: "PushEvent" }, { type: "WatchEvent" }]);
assert(b1.mode === "walk" && b1.burst === 1, "push walks the first bot");
assert(b2.mode === "bounce" && b2.burst === 1, "watch bounces the next bot");
assert(auky.mode === "walk" && auky.dance === true && auky.burst === 1, "push stirs Auky");
assert(lil.mode === "bounce" && lil.dance === false, "watch stirs Lil Audrey");
const edge = api.makeActor({ id: "e", kind: "bot", minX: 0.1, maxX: 0.2, x: 0.2, dir: 1, baseSpeed: 1, hop: 0.01, bob: 0.01, phase: 0, feet: 1, drawH: 0.1 });
api.stepActor(edge, 0.05);
assert(edge.x === 0.2 && edge.dir === -1, "actor turns around at the edge");
const hop = api.makeActor({ id: "t", kind: "bot", minX: 0, maxX: 1, x: 0.2, dir: 1, baseSpeed: 0, hop: 0.05, bob: 0.01, phase: 0.4, feet: 0.9, drawH: 0.1 });
hop.mode = "bounce"; hop.burst = 1;
api.stepActor(hop, 0.016);
assert(hop.wobble !== 0 && hop.yLift > 0, "bounce lifts");
const bounceLift = hop.yLift;
hop.mode = "idle"; hop.burst = 0; hop.dance = false;
api.stepActor(hop, 0.016);
assert(hop.wobble === 0 && hop.yLift < bounceLift, "idle is the small motion");
const patrol = api.makeActor({ id: "d", kind: "bot", minX: 0.05, maxX: 0.9, x: 0.4, dir: 1, baseSpeed: 0.2, hop: 0.05, bob: 0.01, phase: 0.2, feet: 0.9, drawH: 0.1 });
patrol.mode = "walk"; patrol.burst = 1; patrol.dance = true;
for (let s = 0; s < 40; s++) api.stepActor(patrol, 0.5);
assert(patrol.mode === "idle" && patrol.dance === false, "a burst settles back to a patrol");
assert(patrol.x >= patrol.minX && patrol.x <= patrol.maxX, "patrol stays on stage");
let moved = false;
const gentle = api.makeActor(Object.assign({ id: "gitar" }, api.specs.gitar));
const start = gentle.x;
for (let s = 0; s < 20; s++) api.stepActor(gentle, 0.1);
assert(gentle.mode === "idle", "no event means the gentle patrol");
assert(gentle.x !== start, "the gentle patrol still moves");
console.log("motion ok");
"""
node_bin = shutil.which("node")
if not node_bin:
    fail("motion math: node is not on PATH; install Node or add a setup-node step")
else:
    try:
        proc = subprocess.run([node_bin, "-e", node], cwd=root, capture_output=True, text=True)
    except OSError as err:
        fail("motion math: could not run node: %s" % err)
    else:
        if proc.returncode != 0:
            fail("motion math\n" + proc.stdout + proc.stderr)
        else:
            print("OK: motion math")
            if proc.stdout.strip():
                print(proc.stdout.strip())

sys.exit(0 if ok else 1)
