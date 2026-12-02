#!/usr/bin/env python3
"""Checks the shared oaudrey.com theme: site/theme.css matches docs/theme/theme-inverted.css,
and the text/background pairs meet WCAG AA (4.5:1). Exit 1 on any failure."""
import pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "docs/theme/theme-inverted.css").read_text()
ok = (root / "site/theme.css").read_text() == src
print("site/theme.css identical to docs/theme/theme-inverted.css:", ok)
def lum(h):
    h = h.lstrip("#"); r, g, b = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
def cr(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)
bg, panel, beige = "#f4f7fb", "#e4eaf4", "#efe4d2"
pairs = [("text/bg", "#0b1220", bg), ("text/panel", "#0b1220", panel), ("muted/bg", "#3f4e66", bg),
         ("muted/panel", "#3f4e66", panel), ("accent/bg", "#1d4ed8", bg), ("accent/panel", "#1d4ed8", panel),
         ("lead/bg", "#243248", bg), ("red/bg", "#b3261e", bg), ("button text/accent", "#ffffff", "#1d4ed8"),
         ("header ink/beige", "#1a140f", beige), ("header accent/beige", "#1a3fb0", beige),
         ("muted/beige", "#3f4e66", beige)]
for name, a, b in pairs:
    if a not in src and a != "#ffffff":
        print("WARNING: colour", a, "not found in theme file")
    ratio = cr(a, b); good = ratio >= 4.5; ok = ok and good
    print(f"{name:22} {ratio:5.2f}  {'OK' if good else 'FAIL'}")
dbg, dpanel = "#0b1220", "#131c2e"
dark = [("dark text/bg", "#f4f7fb", dbg), ("dark text/panel", "#f4f7fb", dpanel), ("dark muted/bg", "#a7b3c7", dbg),
        ("dark muted/panel", "#a7b3c7", dpanel), ("dark accent/bg", "#e8b04b", dbg), ("dark accent/panel", "#e8b04b", dpanel),
        ("dark lead/bg", "#cdd7e6", dbg), ("dark red/bg", "#e2483d", dbg), ("dark button text/accent", "#111111", "#e8b04b")]
dsrc = (root / "site/theme-dark.css").read_text()
for name, a, b in dark:
    if a not in dsrc and a != "#111111" and a != "#f4f7fb":
        print("WARNING: colour", a, "not found in theme-dark.css")
    ratio = cr(a, b); good = ratio >= 4.5; ok = ok and good
    print(f"{name:22} {ratio:5.2f}  {'OK' if good else 'FAIL'}")
sys.exit(0 if ok else 1)
