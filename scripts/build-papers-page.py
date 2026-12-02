#!/usr/bin/env python3
"""Write site/papers/index.html from site/papers/papers.json.

The page is static. Nothing in the browser calls ORCID, Zenodo, or any other host.
"""
import datetime
import html
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "site/papers/papers.json"
OUT = ROOT / "site/papers/index.html"

NAV = (
    '<a href="/">Home</a><a href="/apps">Apps</a><a href="/apps/music/">Music Tools</a>'
    '<a href="/sites">Sites</a><a href="/books">Books</a>'
    '<a href="/papers" aria-current="page">Papers</a><a href="/aloha/">Aloha</a>'
    '<a href="/peekabyss">Peekabyss</a><a href="/openaudrey/">OpenAudrey</a>'
    '<a href="https://corpus.oaudrey.com">Corpus</a>'
    '<a href="https://mind-mapper.oaudrey.com">MindMappr</a>'
    '<a href="/minoan-midnight">Minoan Midnight</a><a href="/audit/">Security</a>'
    '<a href="https://wiki.oaudrey.com">Wiki</a><a href="/bots">Bots</a>'
)
FOOT = (
    'Audrey Walter-Evans · Global Fusion Digest · '
    '<a href="mailto:hello@oaudrey.com">hello@oaudrey.com</a> · '
    '<a href="/">Home</a> · <a href="/apps">Apps</a> · '
    '<a href="/apps/music/">Music Tools</a> · <a href="/sites">Sites</a> · '
    '<a href="/books">Books</a> · <a href="/papers">Papers</a> · '
    '<a href="/aloha/">Aloha</a> · <a href="/peekabyss">Peekabyss</a> · '
    '<a href="/openaudrey/">OpenAudrey</a> · '
    '<a href="https://corpus.oaudrey.com">Corpus</a>'
    '<a href="https://mind-mapper.oaudrey.com">MindMappr</a>'
    '<a href="/minoan-midnight">Minoan Midnight</a>'
    '<a href="/audit/">Security</a>'
    '<a href="https://wiki.oaudrey.com">Wiki</a> · <a href="/bots">Bots</a>'
)


def esc(value):
    return html.escape(str(value), quote=True)


def retrieved_label(value):
    """English day-month-year from the ISO date stored in papers.json."""
    months = (
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
    )
    retrieved = datetime.date.fromisoformat(value)
    return "%d %s %d" % (retrieved.day, months[retrieved.month - 1], retrieved.year)


def render(data):
    papers = data["papers"]
    orcid = data["orcid"]
    if orcid != "0009-0004-9108-3995":
        raise SystemExit("papers.json ORCID must stay 0009-0004-9108-3995")
    years = []
    for paper in papers:
        if paper["year"] not in years:
            years.append(paper["year"])
    articles_by_year = {year: [] for year in years}
    graph = [{
        "@type": "CollectionPage",
        "@id": "https://oaudrey.com/papers",
        "url": "https://oaudrey.com/papers",
        "name": "Papers by Audrey Walter-Evans",
        "isPartOf": {
            "@type": "WebSite",
            "name": "Global Fusion Digest",
            "url": "https://oaudrey.com/",
        },
    }]
    for paper in papers:
        also = paper.get("also") or []
        if paper.get("conceptDoi"):
            primary = paper["conceptDoi"]
            primary_url = "https://doi.org/" + primary
            schema_url = "https://doi.org/" + paper["versionDoi"]
            link_html = (
                "      <p>Concept DOI <a href=\"{concept_url}\">{concept}</a></p>\n"
                "      <p class=\"links\"><a href=\"{version_url}\">Latest version</a></p>"
            ).format(
                concept_url=esc(primary_url),
                concept=esc(primary),
                version_url=esc(paper["versionUrl"]),
            )
        else:
            primary = paper["doi"]
            primary_url = "https://doi.org/" + primary
            schema_url = primary_url
            link_html = "      <p>DOI <a href=\"{url}\">{doi}</a></p>".format(
                url=esc(primary_url), doi=esc(primary))
        for extra in also:
            link_html += (
                "\n      <p>{label} <a href=\"{href}\">{text}</a></p>"
            ).format(label=esc(extra["label"]), href=esc(extra["href"]), text=esc(extra["text"]))
        identifier = {"@type": "PropertyValue", "propertyID": "doi", "value": primary}
        if also:
            identifier = [identifier] + [
                {"@type": "PropertyValue", "propertyID": "doi", "value": extra["text"]}
                for extra in also
            ]
        graph.append({
            "@type": "ScholarlyArticle",
            "headline": paper["title"],
            "name": paper["title"],
            "datePublished": paper["date"],
            "author": {
                "@type": "Person",
                "name": data["name"],
                "sameAs": data["orcidUrl"],
            },
            "identifier": identifier,
            "url": schema_url,
            "publisher": {"@type": "Organization", "name": paper["venue"]},
            "isPartOf": "https://oaudrey.com/papers",
        })
        articles_by_year[paper["year"]].append(
            "    <article class=\"paper card\" data-year=\"{year}\" data-topic=\"{topic}\">\n"
            "      <h3>{title}</h3>\n"
            "      <p class=\"meta\">{year} · {venue} · {kind} · {topic_label}</p>\n"
            "{links}\n"
            "      <p class=\"note\">{source}</p>\n"
            "    </article>".format(
                year=esc(paper["year"]),
                topic=esc(paper["topic"]),
                title=esc(paper["title"]),
                venue=esc(paper["venue"]),
                kind=esc(paper["kind"]),
                topic_label=esc(paper["topicLabel"]),
                links=link_html,
                source=esc(paper["source"]),
            )
        )
    filter_buttons = [
        '<button type="button" class="btn primary" data-filter="all" aria-pressed="true">All</button>'
    ]
    for year in years:
        filter_buttons.append(
            '<button type="button" class="btn" data-filter="{year}" aria-pressed="false">{year}</button>'.format(
                year=esc(year))
        )
    seen_topics = []
    for paper in papers:
        key = (paper["topic"], paper["topicLabel"])
        if key not in seen_topics:
            seen_topics.append(key)
    for topic, label in seen_topics:
        filter_buttons.append(
            '<button type="button" class="btn" data-filter="{topic}" aria-pressed="false">{label}</button>'.format(
                topic=esc(topic), label=esc(label))
        )
    filters_html = "\n    ".join(filter_buttons)
    year_html = []
    for year in years:
        year_html.append(
            "<section class=\"year wrap\" data-year=\"{year}\">\n"
            "  <h2>{year}</h2>\n"
            "  <div class=\"grid\">\n{articles}\n  </div>\n"
            "</section>".format(year=esc(year), articles="\n".join(articles_by_year[year]))
        )
    count = len(papers)
    noun = "paper" if count == 1 else "papers"
    copied = esc(retrieved_label(data["retrieved"]))
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=2)
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.ico">
<title>Papers | Global Fusion Digest</title>
<meta name="description" content="Public papers by Audrey Walter-Evans, each with its DOI. Newest first.">
<link rel="canonical" href="https://oaudrey.com/papers">
<style>
  :root{--bg:#0b1220;--panel:#131c2e;--text:#f4f7fb;--muted:#93a1b8;--amber:#e8b04b;--accent:#e8b04b;--line:#22304a}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  a{color:var(--amber)}
  .wrap{max-width:980px;margin:0 auto;padding:0 24px}
  header{padding:28px 0;border-bottom:1px solid var(--line)}
  .brand{font-weight:700;letter-spacing:.02em}
  .brand span{color:var(--amber)}
  section{padding:48px 0;border-bottom:1px solid var(--line)}
  h1{font-size:clamp(30px,5vw,52px);line-height:1.1;margin:0 0 18px}
  h2{font-size:28px;margin:0 0 12px}
  h3{margin:0 0 8px;font-size:20px;color:var(--text)}
  p{margin:0 0 14px;color:var(--muted)}
  .eyebrow{color:var(--amber);text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:700}
  .lead{font-size:19px;color:#cdd7e6;max-width:720px}
  footer{padding:40px 0;color:var(--muted);font-size:14px}
  header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
  .brand a{color:inherit;text-decoration:none}
  .nav{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;max-width:100%%}
  .nav a{color:var(--text);text-decoration:none;margin:0;font-weight:600;font-size:13px;padding:4px 0;border-bottom:2px solid transparent}
  .nav a:hover,.nav a[aria-current="page"]{color:var(--amber);border-bottom-color:var(--amber)}
  .grid{display:grid;gap:20px}
  article{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:22px 24px}
  .note{font-size:14px}
  .filters{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
  .filters button{font:inherit;cursor:pointer}
  .meta{font-size:14px}
  .links a{font-weight:700}
  .skip{position:absolute;left:-9999px;top:0;background:var(--accent);color:#fff;padding:10px 16px;font-weight:700;z-index:10}
  .skip:focus{left:16px;top:16px}
  a:focus-visible,button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
  html[data-theme="dark"] .skip:focus{color:#111}
</style>
<link rel="stylesheet" href="/theme.css">
<link rel="stylesheet" href="/theme-dark.css">
<script src="/theme.js"></script>
<script type="application/ld+json">
%s
</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap"><div class="brand"><a href="/">GLOBAL <span>FUSION</span> DIGEST</a></div><nav class="nav" aria-label="Site">%s</nav></div></header>
<main id="main">
<section class="wrap">
  <p class="eyebrow">Papers</p>
  <h1>Papers by Audrey Walter-Evans.</h1>
  <p class="lead">%d public %s, newest first. Each entry shows the title, the year, the repository, and a DOI. The list is a static copy from %s. This page does not call out to another site.</p>
  <p>ORCID <a href="%s">%s</a></p>
  <div class="filters" role="group" aria-label="Filter papers">
    %s
  </div>
</section>
%s
<p id="filter-empty" class="wrap note" hidden>No papers in this filter.</p>
</main>
<footer><div class="wrap">%s</div></footer>
<script>
(function () {
  var buttons = document.querySelectorAll(".filters button");
  var articles = document.querySelectorAll("article.paper");
  var years = document.querySelectorAll("section.year");
  var empty = document.getElementById("filter-empty");
  function apply(key) {
    var shown = 0;
    articles.forEach(function (el) {
      var ok = key === "all" || el.getAttribute("data-topic") === key || el.getAttribute("data-year") === key;
      el.hidden = !ok;
      if (ok) shown += 1;
    });
    years.forEach(function (sec) {
      sec.hidden = !sec.querySelector("article.paper:not([hidden])");
    });
    empty.hidden = shown !== 0;
    buttons.forEach(function (b) {
      var on = b.getAttribute("data-filter") === key;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.className = on ? "btn primary" : "btn";
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-filter")); });
  });
})();
</script>
</body>
</html>
""" % (ld, NAV, count, noun, copied, esc(data["orcidUrl"]), esc(orcid), filters_html, "\n".join(year_html), FOOT)


def main():
    data = json.loads(DATA.read_text())
    OUT.write_text(render(data))
    print("wrote", OUT, "papers", len(data["papers"]))


if __name__ == "__main__":
    main()
