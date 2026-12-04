#!/usr/bin/env python3
"""Check public pages and privacy-related browser requests, not legal compliance."""
from pathlib import Path
import functools, http.server, threading, sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve()
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
prefix=f"http://127.0.0.1:{server.server_port}/"
pages=["","magazin/","grilovani-na-drevenem-uhli/","ochrana-soukromi/"]
assert not root.joinpath("bedynky").exists() and not root.joinpath("photos.json").exists()
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True)
        for path in pages:
            for width in (1440,390,320):
                ctx=browser.new_context(viewport={"width":width,"height":900})
                page=ctx.new_page()
                external=[]; errors=[]; failed=[]
                def route_request(route):
                    if route.request.url.startswith(prefix): route.continue_()
                    else: 
                        external.append(route.request.url)
                        route.abort()
                page.route("**/*",route_request)
                page.on("pageerror",lambda e: errors.append(str(e)))
                page.on("response",lambda r: failed.append((r.status,r.url)) if r.status>=400 else None)
                response=page.goto(prefix+path,wait_until="networkidle",timeout=30000)
                assert response and response.status==200
                d=page.evaluate("""() => ({
                  h1:document.querySelectorAll('h1').length,
                  width:document.documentElement.scrollWidth,
                  bodyWidth:document.body.scrollWidth,
                  overflow:[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left< -2)}).slice(0,15).map(e=>[e.tagName,e.className?.baseVal??e.className,e.getBoundingClientRect().right]),
                  legal:!!document.querySelector('footer a[href="/ochrana-soukromi/"]'),
                  storage:[localStorage.length,sessionStorage.length],
                  cookies:document.cookie,
                  anchors:[...document.querySelectorAll('a[href^="#"]')].every(a=>a.hash&&!!document.getElementById(decodeURIComponent(a.hash.slice(1))))
                })""")
                assert not external and not errors and not failed and d["h1"]==1 and d["legal"] and d["storage"]==[0,0] and not d["cookies"] and d["anchors"] and d["width"]<=width+2 and d["bodyWidth"]<=width+2,(path,width,d,external,errors,failed)
                assert not ctx.cookies(),(path,width,ctx.cookies())
                assert page.locator('a[href*="#prislusenstvi"],a[href*="/bedynky/"],img[src*="/bedynky/"]').count()==0
                links=page.locator('a[href^="/"]').evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
                for link in links:
                    from urllib.parse import urlsplit
                    parts=urlsplit(link)
                    target=root.joinpath(parts.path.lstrip("/"))
                    if target.is_dir(): target=target/"index.html"
                    assert target.is_file(),(path,link)
                    if parts.fragment:
                        import re
                        assert re.search(r'\bid=["\']'+re.escape(parts.fragment)+r'["\']',target.read_text(encoding="utf-8")),(path,link)
                if path=="":
                    assert page.locator("#prislusenstvi").count()==0
                    assert "nepřijímáme objednávky" in page.locator("#o-nas").inner_text()
                    assert page.locator(".price-block,.product-card").count()==0
                    assert "14090759" in page.locator("footer").inner_text()
                if path=="ochrana-soukromi/":
                    assert "GitHub Pages" in page.locator("main").inner_text()
                    assert page.locator('a[href="https://coi.gov.cz/informace-o-adr/"]').count()==1
                ctx.close()
                print("PASS legal page browser",path or "/",width,"external=0 cookies=0")
        browser.close()
finally:
    server.shutdown()
