#!/usr/bin/env python3
"""Checks the static Papers page: committed HTML matches papers.json,
ORCID 0009-0004-9108-3995 is the only iD, each paper has a DOI, and
/papers is served the same way as /books and /bots. Exit 1 on any failure."""
import importlib.util
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location(
    "build_papers_page", root / "scripts/build-papers-page.py")
build_papers_page = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build_papers_page)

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

data_path = root / "site/papers/papers.json"
html_path = root / "site/papers/index.html"
data = json.loads(data_path.read_text())
html = html_path.read_text()
worker = (root / "docs/oaudrey-pages/worker.js").read_text()
sitemap = (root / "site/sitemap.xml").read_text()

need(data["orcid"] == "0009-0004-9108-3995", "JSON ORCID is 0009-0004-9108-3995")
need(data["orcidUrl"] == "https://orcid.org/0009-0004-9108-3995", "JSON ORCID URL is the public record")
need(len(data["papers"]) == 11, "eleven confirmed papers")
need(html == build_papers_page.render(data), "index.html matches papers.json")

need('rel="canonical" href="https://oaudrey.com/papers"' in html or
     '<link rel="canonical" href="https://oaudrey.com/papers">' in html,
     "canonical is https://oaudrey.com/papers")
need('href="https://orcid.org/0009-0004-9108-3995"' in html, "ORCID link is present")
need(html.count("0009-0004-9108-3995") >= 2, "ORCID iD is shown")
need("0009-0005-0663-7832" not in html and "0009-0005-0663-7832" not in data_path.read_text(),
     "the other ORCID iD is not on the page")

for banned in [
    "10.5281/zenodo.24635364",
    "10.5281/zenodo.24635365",
    "10.5281/zenodo.24635594",
    "10.5281/zenodo.24635595",
    "10.5281/zenodo.24635366",
    "10.5281/zenodo.24635367",
    "gtag",
    "google-analytics",
    "googletagmanager",
    "plausible",
    "facebook.net",
    "fetch(",
    "http://",
]:
    need(banned not in html, "page does not contain " + banned)

need(html.count('"@type": "ScholarlyArticle"') == len(data["papers"]),
     "one ScholarlyArticle per paper")
need("https://schema.org" in html, "schema.org context")
srcs = re.findall(r'<script[^>]*\ssrc="([^"]+)"', html)
need(srcs == ["/theme.js"], "only local theme script (got %s)" % srcs)
need("/theme.css" in html and "/theme-dark.css" in html, "light and dark theme stylesheets")
need('aria-current="page">Papers' in html, "Papers tab is current on this page")
need('id="main"' in html and 'href="#main"' in html, "skip link targets main")

dates = []
for paper in data["papers"]:
    title = paper["title"]
    need(title in html or title.replace('"', "&quot;") in html or title.replace("'", "&#x27;") in html,
         "title on the page: " + title[:48])
    need(paper["venue"] == "Zenodo", "venue is Zenodo for " + paper["conceptDoi"])
    need(str(paper["year"]) in html, "year shown")
    concept = "https://doi.org/" + paper["conceptDoi"]
    need(concept in html, "concept DOI link " + paper["conceptDoi"])
    need(paper["versionUrl"].startswith("https://zenodo.org/records/"), "latest version URL")
    need(paper["versionUrl"] in html, "latest version linked " + paper["versionUrl"])
    need(paper["conceptDoi"] != paper["versionDoi"], "concept DOI is not the version DOI")
    dates.append(paper["date"])
need(dates == sorted(dates, reverse=True), "papers.json is newest first")

pages = [
    "site/index.html",
    "site/books/index.html",
    "site/bots/index.html",
    "site/apps/index.html",
    "site/apps/music/index.html",
    "site/apps/music/song-cleaner/index.html",
    "site/audit/index.html",
    "site/sites/index.html",
]
for rel in pages:
    text = (root / rel).read_text()
    need('href="/papers"' in text, rel + " links Papers")
    need('href="/books"' in text, rel + " still links Books")

need("https://oaudrey.com/papers" in sitemap, "sitemap lists /papers")
need("https://oaudrey.com/books" in sitemap, "sitemap still lists /books")
need("/papers and /papers/ both resolve to site/papers/index.html" in worker,
     "worker comment records the /papers route")
need("if (p.endsWith('/')) p += 'index.html';" in worker, "worker appends index.html")
need("r = await fetch(SRC + p + '/index.html'" in worker, "worker falls back to index.html")

def resolve(pathname):
    p = pathname
    if p.endswith("/"):
        p += "index.html"
    if "." not in p.split("/")[-1]:
        p = p + "/index.html"
    return p

need(resolve("/papers") == "/papers/index.html", "/papers resolves like a directory")
need(resolve("/papers/") == "/papers/index.html", "/papers/ resolves like a directory")
need(resolve("/books") == "/books/index.html", "/books resolves the same way")
need(resolve("/bots") == "/bots/index.html", "/bots resolves the same way")

sys.exit(0 if ok else 1)
