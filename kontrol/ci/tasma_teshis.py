#!/usr/bin/env python3
"""Taşma teşhisi: dar ekranda sayfayı yatay taşıran öğeleri ve kullanılan yazı tiplerini listeler.
Kullanım: python3 kontrol/ci/tasma_teshis.py <port> <yol> [genişlik ...]
Taşma bulunursa GitHub uyarısı (::warning) yazar ve çıkış kodu 1 olur."""
import sys
from playwright.sync_api import sync_playwright
PORT, YOL = sys.argv[1], sys.argv[2]
GEN = [int(x) for x in sys.argv[3:]] or [360, 390]
JS = """()=>{const vw=innerWidth,out=[];for(const e of document.querySelectorAll('body *')){if(e.closest('svg'))continue;const b=e.getBoundingClientRect();
 if(b.width&&(b.right>vw+0.5||b.left<-0.5))out.push([e.tagName+'.'+e.className+(e.id?'#'+e.id:''),Math.round(b.left),Math.round(b.right),(e.textContent||'').trim().slice(0,50)])}
 return {sw:document.documentElement.scrollWidth,vw,out:out.slice(-25)}}"""
with sync_playwright() as p:
    b = p.chromium.launch(); tasan = []
    for w in GEN:
        pg = b.new_page(viewport={"width": w, "height": 820})
        pg.goto(f"http://localhost:{PORT}{YOL}"); pg.wait_for_timeout(500)
        r = pg.evaluate(JS)
        print(f"--- {YOL} @ {w}px: scrollWidth={r['sw']}")
        for x in r["out"]: print("   ", x)
        if r["sw"] > w:
            tasan.append(w); kim = ", ".join(sorted({x[0] for x in r["out"]}))[:200]
            print(f"::warning title=Yatay taşma {YOL} @ {w}px::Sayfa {r['sw'] - w} px taşıyor; taşan öğeler: {kim}")
        cdp = pg.context.new_cdp_session(pg); cdp.send("DOM.enable"); cdp.send("CSS.enable")
        doc = cdp.send("DOM.getDocument", {"depth": -1})
        for sel in ["a.back", ".r-head", ".facts", ".tts, [class*=tts], [class*=sesli]", "nav", ".pn a, .prevnext a"]:
            try:
                q = cdp.send("DOM.querySelectorAll", {"nodeId": doc["root"]["nodeId"], "selector": sel})
                for nid in q["nodeIds"][:3]:
                    f = cdp.send("CSS.getPlatformFontsForNode", {"nodeId": nid})["fonts"]
                    print(f"    yazı tipi {sel}: " + ", ".join(f"{x['familyName']}({x['glyphCount']})" for x in f))
            except Exception as e: pass
        pg.close()
    b.close()
sys.exit(1 if tasan else 0)
