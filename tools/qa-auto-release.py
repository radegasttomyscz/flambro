#!/usr/bin/env python3
"""Check the exact generated public HTML in isolation; no remote scripts/assets."""
from pathlib import Path
import functools, http.server, threading, sys
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve()
slug=sys.argv[2]
assert root.joinpath(slug,"index.html").is_file()
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
prefix=f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True)
        for width,height in ((1440,900),(390,844),(320,700)):
            page=browser.new_page(viewport={"width":width,"height":height})
            page.route("**/*",lambda route: route.continue_() if route.request.url.startswith(prefix) else route.abort())
            errors=[]
            page.on("pageerror",lambda e: errors.append(str(e)))
            response=page.goto(prefix+slug+"/",wait_until="load",timeout=30000)
            assert response and response.status==200
            d=page.evaluate("""() => ({
              title:document.querySelectorAll('h1').length,
              body:!!document.querySelector('article'),
              toc:!!document.querySelector('.toc'),
              width:document.documentElement.scrollWidth,
              bodyWidth:document.body.scrollWidth,
              css:[...document.styleSheets].some(s=>s.href?.endsWith('/assets/article-system.css')),
              anchors:[...document.querySelectorAll('a[href^="#"]')].every(a=>a.hash&&!!document.getElementById(decodeURIComponent(a.hash.slice(1)))),
              draft:!!document.querySelector('meta[name=robots][content*="noindex"],.editorial-footnote'),
              script:[...document.querySelectorAll('script')].some(s=>s.type!=='application/ld+json'),
              legal:!!document.querySelector('footer a[href="/ochrana-soukromi/"]'),
              legacy:!!document.querySelector('a[href*="#prislusenstvi"],a[href*="/bedynky/"],img[src*="/bedynky/"]'),
              ai:document.querySelector('.meta')?.textContent.includes('Text připraven s využitím AI'),
              footer:!!document.querySelector('footer a[href="https://sytealehce.cz/"][rel~="sponsored"][rel~="noopener"][rel~="noreferrer"]')
            })""")
            assert d["title"]==1 and d["body"] and d["toc"] and d["css"] and d["anchors"] and not d["draft"] and not d["script"] and d["ai"] and d["legal"] and not d["legacy"] and d["footer"] and d["width"]<=width+2 and d["bodyWidth"]<=width+2 and not errors,(slug,width,d,errors)
            page.close()
            print("PASS exact public preview",slug,width)
        browser.close()
finally:
    server.shutdown()
