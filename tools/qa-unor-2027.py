#!/usr/bin/env python3
"""FLAMBRO 2027: browser checks for an isolated monthly draft checkout."""
from pathlib import Path
import contextlib
import functools
import http.server
import json
import threading
import sys
import subprocess
from playwright.sync_api import sync_playwright

ROOT = Path(sys.argv[1]).resolve()
COMMIT = subprocess.check_output(["git","-C",str(ROOT),"rev-parse","HEAD"],text=True).strip()
print("Exact draft commit:", COMMIT)
OUT = ROOT / "qa-vystupy"
OUT.mkdir(exist_ok=True)
SLUGS = tuple(sorted(p.parent.name for p in (ROOT / "redakcni-zasoba/2027").glob("*/index.html")))
assert len(SLUGS) == 3, SLUGS

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        return

server = http.server.ThreadingHTTPServer(
    ("127.0.0.1", 8765),
    functools.partial(QuietHandler, directory=str(ROOT))
)
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()
results = []
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        for slug in SLUGS:
            for label, width, height in (("desktop", 1440, 900), ("mobile", 390, 844), ("small-mobile", 320, 700)):
                page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
                errors = []
                page.on("pageerror", lambda exc: errors.append(str(exc)))
                response = page.goto(
                    f"http://127.0.0.1:8765/redakcni-zasoba/2027/{slug}/index.html",
                    wait_until="load",
                    timeout=30000
                )
                page.locator("article h2").first.wait_for()
                page.screenshot(path=str(OUT / f"{slug}-{label}.png"), full_page=True)
                diagnostics = page.evaluate("""() => {
                  const toc = document.querySelector('.toc');
                  const article = document.querySelector('article');
                  const nav = document.querySelector('header');
                  const style = document.querySelector('link[href="/assets/article-system.css"]');
                  return {
                    viewport:innerWidth, scrollWidth: document.documentElement.scrollWidth,
                    bodyWidth: document.body.scrollWidth,
                    articleWidth: article?.getBoundingClientRect().width || 0,
                    tocWidth: toc?.getBoundingClientRect().width || 0,
                    headerWidth: nav?.getBoundingClientRect().width || 0,
                    stylesheetLoaded: Array.from(document.styleSheets).some(sheet => sheet.href?.endsWith('/assets/article-system.css')),
                    h1Count: document.querySelectorAll('h1').length,
                    imageOverflow: Array.from(document.querySelectorAll("svg, img, table")).some(el => { const r=el.getBoundingClientRect(); const box=el.closest(".tablebox"); if(box && getComputedStyle(box).overflowX==="auto"){ const b=box.getBoundingClientRect(); return b.right>innerWidth+2 || b.left< -2; } return r.right>innerWidth+2 || r.left< -2; }),
                    footerSafe: !!document.querySelector('footer a[href="https://sytealehce.cz/"][target="_blank"][rel~="noopener"][rel~="noreferrer"]'),
                    anchorsValid: Array.from(document.querySelectorAll('a[href^="#"]')).every(a => a.hash && !!document.getElementById(decodeURIComponent(a.hash.slice(1)))) ,
                    keyElementsVisible: !!(toc && article && nav),
                    draftNoindex: document.querySelector('meta[name=robots]')?.content === 'noindex,nofollow',
                    stylesheetTagPresent: !!style,
                  };
                }""")
                item = dict(commit=COMMIT, slug=slug, width=width, label=label, httpStatus=response.status if response else None, **diagnostics, pageErrors=errors)
                item["passed"] = (
                    item["httpStatus"] == 200 and
                    item["scrollWidth"] <= width + 2 and
                    item["bodyWidth"] <= width + 2 and
                    item["stylesheetLoaded"] and item["h1Count"] == 1 and
                    not item["imageOverflow"] and item["keyElementsVisible"] and
                    item["draftNoindex"] and item["footerSafe"] and item["anchorsValid"] and not errors
                )
                results.append(item)
                page.close()
        browser.close()
finally:
    server.shutdown()
(OUT / "qa-report.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
for row in results:
    print(("PASS" if row["passed"] else "FAIL"), row["slug"], row["label"], "scroll:", row["scrollWidth"], "viewport:", row["width"])
if not all(row["passed"] for row in results):
    raise SystemExit("Vizuální QA hlásí chyby; viz qa-vystupy/qa-report.json")
print("Visual QA checks complete. Screenshots require separate human review.")
