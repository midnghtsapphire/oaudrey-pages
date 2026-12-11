#!/usr/bin/env python3
"""Regression check for /audit/: the checklist PDF links and the help-chat
script must be root-relative and point at files that exist under site/.
Relative paths resolved under /audit/ and returned 404 (fixed 2026-12-10).
Exit 1 on any failure."""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "site/audit/index.html").read_text()

ok = True


def need(cond, msg):
    global ok
    print(("OK: " if cond else "FAIL: ") + msg)
    ok = ok and cond


refs = re.findall(r'(?:href|src)="([^"]*(?:exposure-audit-checklist\.pdf|assistant\.js))"', html)
pdf_refs = [r for r in refs if r.endswith("exposure-audit-checklist.pdf")]
js_refs = [r for r in refs if r.endswith("assistant.js")]

need(len(pdf_refs) >= 2, "audit page links the checklist PDF at least twice (found %d)" % len(pdf_refs))
need(len(js_refs) == 1, "audit page loads assistant.js once (found %d)" % len(js_refs))
for ref in refs:
    need(ref.startswith("/") and not ref.startswith("//"), "%s is root-relative" % ref)
    need((root / "site" / ref.lstrip("/")).is_file(), "%s exists under site/" % ref)

sys.exit(0 if ok else 1)
