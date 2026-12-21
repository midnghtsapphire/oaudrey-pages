#!/usr/bin/env python3
"""Checks the Apps Forest & Wildlife section and the Slack wrapper page.

Looks for the four canopy trees, four wildlife cards, glassmorphic styling,
container queries, reduced-motion support, local assets only, and a
privacy-first Slack launchpad with no secrets. Exit 1 on any failure.
"""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
apps = (root / "site/apps/index.html").read_text()
slack_path = root / "site/apps/slack/index.html"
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


def asset_refs(html):
    refs = []
    refs += re.findall(r"<script[^>]*\ssrc=\"([^\"]+)\"", html)
    refs += re.findall(r"<img[^>]*\ssrc=\"([^\"]+)\"", html)
    for tag in re.findall(r"<link[^>]*>", html):
        rel = re.search(r'\srel="([^"]+)"', tag)
        href = re.search(r'\shref="([^"]+)"', tag)
        if not href:
            continue
        kind = (rel.group(1) if rel else "").lower()
        if kind in {"stylesheet", "icon", "apple-touch-icon", "preload", "preconnect", "modulepreload", "manifest"}:
            refs.append(href.group(1))
    refs += re.findall(r"<iframe[^>]*\ssrc=\"([^\"]+)\"", html)
    refs += re.findall(r"url\((['\"]?)(https?:[^)'\"]+)\1\)", html)
    return refs


TRACKERS = [
    "gtag",
    "google-analytics",
    "googletagmanager",
    "plausible",
    "facebook.net",
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "cdnjs",
    "jsdelivr",
    "unpkg.com",
    "cloudflareinsights",
]

compact_apps = apps.replace(" ", "")

# --- Apps forest ---
need('id="apps-forest"' in apps, "apps page has the forest section")
need("Apps Forest" in apps and "Wildlife" in apps, "forest heading names Apps Forest and Wildlife")
need("backdrop-filter" in apps, "forest uses glassmorphic backdrop-filter")
need("blur(18px)" in compact_apps and "saturate(150%)" in compact_apps, "forest glass uses blur(18px) saturate(150%)")
need("inset 0 1px 0 rgba(255,255,255,.35)" in apps, "forest glass has a crisp top-edge specular highlight")
need("prefers-reduced-motion" in apps, "forest respects prefers-reduced-motion")
need("animation:none" in compact_apps or "animation: none" in apps, "reduced motion turns animation off")
need("html:not(.board) .forest-wrap" in apps, "forest glass and color rules are scoped to beat theme.css")
need("container:forest" in compact_apps, "forest-scene is a named inline-size container")
need("container:tree" in compact_apps, "forest-tree is a named inline-size container")
need("@container forest" in apps, "canopy and wildlife grids adapt with @container forest")
need("@container tree" in apps, "tree card interiors adapt with @container tree")
need("forest-svg-portals" not in apps, "floating duplicate forest-svg-portals overlay is removed")

need("Notion" in apps, "Notion tree is named")
need('href="https://www.notion.so/"' in apps, "Notion tree links to notion.so")
need("Asana" in apps, "Asana tree is named")
need('href="https://app.asana.com/"' in apps, "Asana tree links to app.asana.com")
need("GitHub" in apps, "GitHub tree is named")
need('href="https://github.com/midnghtsapphire"' in apps, "GitHub tree links to midnghtsapphire")
need("Slack" in apps, "Slack tree is named")
need('href="/apps/slack/"' in apps, "Slack tree links to /apps/slack/")
need("Enter kingdom" in apps, "each tree shows an Enter kingdom pill")
need(":focus-visible" in apps and ".forest-tree:focus-visible" in compact_apps, "tree cards have a visible focus ring")

trees = re.findall(r'<a class="forest-tree"[^>]*>', apps)
need(len(trees) == 4, "four clickable forest-tree anchors exist (found %d)" % len(trees))
for tag in trees:
    need('href="' in tag, "forest-tree is an anchor with href: " + tag[:90])
    need("aria-label=" in tag, "forest-tree has an accessible label: " + tag[:90])
    need("tabindex=\"-1\"" not in tag, "forest-tree stays keyboard-focusable")

need(apps.count('class="tree-hole"') >= 4, "each tree includes a glowing tree-hole portal visual")

kingdoms = [
    ("Notion", "https://www.notion.so/", "Enter the Notion kingdom"),
    ("Asana", "https://app.asana.com/", "Enter the Asana kingdom"),
    ("GitHub", "https://github.com/midnghtsapphire", "Enter the GitHub kingdom"),
    ("Slack", "/apps/slack/", "Enter the Slack kingdom"),
]
for name, href, label in kingdoms:
    matching = [tag for tag in trees if 'href="%s"' % href in tag and label in tag]
    need(len(matching) >= 1, name + " kingdom tree uses " + href + " and an accessible label")
    if name != "Slack":
        need(any('target="_blank"' in tag and 'rel="noopener noreferrer"' in tag for tag in matching),
             name + " kingdom tree opens with noopener noreferrer")

need(apps.count('aria-label="Enter the Notion kingdom (Knowledge and Docs)"') >= 1, "Notion portal label is present")
need(apps.count('aria-label="Enter the Asana kingdom (Tasks and Projects)"') >= 1, "Asana portal label is present")
need(apps.count('aria-label="Enter the GitHub kingdom (Code and Repos)"') >= 1, "GitHub portal label is present")
need(apps.count('aria-label="Enter the Slack kingdom (Workspace Wrapper)"') >= 1, "Slack portal label is present")

for animal in ["Sapphire Fox", "Hula Bird Auky", "Wise Owl", "Playful Puppy"]:
    need(animal in apps, "wildlife card present: " + animal)

need(apps.count('class="forest-critter" href="/bots"') == 4, "all four wildlife cards link to /bots")
need("Deck-to-Video Kit" in apps, "existing Products cards are preserved")
need("Song Cleaner" in apps or "Music Tools" in apps, "Music Tools links stay on the apps page")
need('href="/apps/music/"' in apps, "Music Tools href is preserved")
need("/theme.css" in apps and "/theme-dark.css" in apps and "/theme.js" in apps, "apps page still loads the shared theme")

for banned in TRACKERS:
    need(banned not in apps, "apps page does not contain " + banned)

for ref in asset_refs(apps):
    need(not re.match(r"https?://", ref), "apps asset is local: " + ref)

need("WebForge" not in apps, "apps page has no WebForge branding")

# Existing directory content that must stay.
for keep in [
    "GitHub Free Toolkit",
    "Exposure audit",
    "Peekabyss",
    "OpenAudrey",
    "Coming soon",
    "Affiliate Hub",
]:
    need(keep in apps, "preserved apps content: " + keep)

# --- Slack wrapper ---
need(slack_path.is_file(), "site/apps/slack/index.html exists")
if slack_path.is_file():
    slack = slack_path.read_text()
    compact_slack = slack.replace(" ", "")
    need("/theme.css" in slack, "slack page loads theme.css")
    need("/theme-dark.css" in slack, "slack page loads theme-dark.css")
    need("/theme.js" in slack, "slack page loads theme.js")
    need('href="/apps"' in slack, "slack page links back to /apps")
    need('href="/bots"' in slack, "slack page links to /bots")
    need("https://app.slack.com/client" in slack, "slack page launches Slack in the browser")
    need("Open Slack in Browser" in slack, "slack page uses Open Slack in Browser as the primary CTA")
    need('href="https://app.slack.com/client" target="_blank" rel="noopener noreferrer"' in slack,
         "browser Slack CTA opens with noopener noreferrer")
    need("slack://open" in slack, "slack page offers the desktop app protocol")
    need("Already have the Slack desktop app installed?" in slack, "desktop Slack launch is a secondary note")
    need("Signing in happens directly on Slack" in slack, "slack page says sign-in happens on Slack")
    need("backdrop-filter" in slack, "slack page uses glassmorphic cards")
    need("blur(18px)" in compact_slack and "saturate(150%)" in compact_slack, "slack glass uses blur(18px) saturate(150%)")
    need("html:not(.board) .slack-wrap" in slack, "slack glass and color rules are scoped to beat theme.css")
    need("slack-hero" in slack, "slack page has a matching enchanted hero banner")
    need("<iframe" not in slack.lower(), "slack page does not embed a cross-origin iframe")
    need("Auky" in slack, "slack page mentions Auky")
    need("prefers-reduced-motion" in slack, "slack page respects prefers-reduced-motion")

    launch = re.search(r'<div class="launch-row">(.*?)</div>', slack, re.S)
    need(launch is not None, "slack page has a launch-row")
    if launch:
        need("slack://open" not in launch.group(1), "slack://open is not in the main button row")
        need("Open Slack in Browser" in launch.group(1), "primary browser CTA stays in the launch row")

    for banned in TRACKERS:
        need(banned not in slack, "slack page does not contain " + banned)

    for ref in asset_refs(slack):
        need(not re.match(r"https?://", ref), "slack asset is local: " + ref)

    secret_patterns = [
        r"xox[baprs]-",
        r"hooks\.slack\.com",
        r"slack\.com/join",
        r"slack\.com/archives",
        r"Bearer\s+[A-Za-z0-9]",
        r"SLACK_[A-Z0-9_]*TOKEN",
        r"workspace[_-]?id\s*[:=]",
        r"channel[_-]?id\s*[:=]",
    ]
    for pat in secret_patterns:
        need(re.search(pat, slack, re.I) is None, "slack page has no secret pattern " + pat)

    need("WebForge" not in slack, "slack page has no WebForge branding")
    need('href="/papers"' in slack and 'href="/books"' in slack, "slack page keeps Papers and Books in the menu")

sys.exit(0 if ok else 1)
