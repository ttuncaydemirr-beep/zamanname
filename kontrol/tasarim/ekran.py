#!/usr/bin/env python3
"""Tasarım değişikliği için ekran görüntüleri + ölçümler.
Kullanım: python3 kontrol/tasarim/ekran.py <önek: once|sonra> [port]
Sunucu: python3 kontrol/adim3/sunucu.py <port> çalışıyor olmalı."""
import json, sys, pathlib
from playwright.sync_api import sync_playwright

ON = sys.argv[1] if len(sys.argv) > 1 else "sonra"
PORT = sys.argv[2] if len(sys.argv) > 2 else "8731"
B = f"http://localhost:{PORT}"
OUT = pathlib.Path(__file__).parent
HIKAYE = "/h/kunuri-1950/"  # aşağıda ilk normal hikâye ile değişir

def olc(pg):
    return pg.evaluate("""()=>{const d=document.documentElement;const c=document.querySelector('.controls');
      return {yukseklik:d.scrollHeight, genislik:d.scrollWidth, ekran:innerWidth,
              yapiskan:c?Math.round(c.getBoundingClientRect().height):null}}""")

sonuc = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for tema in ["light", "dark"]:
        for dil, yol in [("tr", "/"), ("ar", "/ar/")]:
            for w in [360, 390, 412, 1440]:
                h = 900 if w == 1440 else 800
                ctx = b.new_context(viewport={"width": w, "height": h}, color_scheme=tema, device_scale_factor=1)
                pg = ctx.new_page()
                pg.goto(B + yol); pg.wait_for_timeout(500)
                k = f"{dil}-{tema}-{w}"
                sonuc[k] = olc(pg)
                if tema == "light" or w in (390, 1440):
                    pg.screenshot(path=str(OUT / f"{ON}-ana-{k}.png"))
                ctx.close()
    # telefonda biraz aşağısı (raflar / bölümler)
    ctx = b.new_context(viewport={"width": 390, "height": 844}, color_scheme="light")
    pg = ctx.new_page(); pg.goto(B + "/"); pg.wait_for_timeout(400)
    pg.evaluate("scrollTo(0, (document.querySelector('#shelves')||document.body).getBoundingClientRect().top+scrollY-140)")
    pg.wait_for_timeout(200); pg.screenshot(path=str(OUT / f"{ON}-raflar-tr-light-390.png"))
    ctx.close()
    b.close()
(OUT / f"{ON}-olcum.json").write_text(json.dumps(sonuc, indent=1, ensure_ascii=False))
for k, v in sonuc.items(): print(k, v)
