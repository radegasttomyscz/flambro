#!/usr/bin/env python3
"""FLAMBRO January 2027: verify real browser rendering without publishing drafts."""
from pathlib import Path
import contextlib
import functools
import http.server
import json
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "qa-vystupy"
OUT.mkdir(exist_ok=True)
SLUGS = (
    "prime-vs-neprime-grilovani",
    "drevene-uhli-vs-brikety",
    "jak-rozpalit-gril-podpalovaci-komin",
)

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
                    imageOverflow: Array.from(document.querySelectorAll('svg, img, table')).some(el => el.getBoundingClientRect().right > innerWidth + 2),
                    keyElementsVisible: !!(toc && article && nav),
                    draftNoindex: document.querySelector('meta[name=robots]')?.content === 'noindex,nofollow',
                    stylesheetTagPresent: !!style,
                  };
                }""")
                item = dict(slug=slug, width=width, label=label, httpStatus=response.status if response else None, **diagnostics, pageErrors=errors)
                item["passed"] = (
                    item["httpStatus"] == 200 and
                    item["scrollWidth"] <= width + 2 and
                    item["bodyWidth"] <= width + 2 and
                    item["stylesheetLoaded"] and item["h1Count"] == 1 and
                    not item["imageOverflow"] and item["keyElementsVisible"] and
                    item["draftNoindex"] and not errors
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
