#!/usr/bin/env python3
"""dist/ boyutu ve ilk yükte indirilen toplam (ham + gzip tahmini; GitHub Pages metin dosyalarını gzip'le sunar)."""
import gzip, pathlib, sys
from playwright.sync_api import sync_playwright
DIST = pathlib.Path(__file__).resolve().parents[2] / "dist"; B = "http://localhost:8765"
dos = [p for p in DIST.rglob("*") if p.is_file()]
def mb(n): return f"{n/1024/1024:.2f} MB"
def kb(n): return f"{n/1024:.0f} KB"
print(f"dist/: {len(dos)} dosya, {mb(sum(p.stat().st_size for p in dos))}")
for alt in ["og", "assets/data", "assets/fonts", "h", "en", "de", "ar"]:
    d = [p for p in (DIST / alt).rglob("*") if p.is_file()]; print(f"  {alt+'/':14} {len(d):4} dosya {mb(sum(p.stat().st_size for p in d))}")
METIN = (".html", ".css", ".js", ".json", ".svg", ".xml", ".txt")
with sync_playwright() as p:
    b = p.chromium.launch()
    for u in sys.argv[1:] or ["/", "/h/malazgirt-meydan-muharebesi-1071/", "/en/h/termopylae-gecidi-mo-480/", "/ar/"]:
        ctx = b.new_context(); pg = ctx.new_page(); kay = []
        pg.on("response", lambda r: kay.append(r.url))
        pg.goto(B + u); pg.wait_for_load_state("networkidle"); pg.wait_for_timeout(500)
        ham = gz = 0; satir = []
        for url in dict.fromkeys(kay):
            yol = url.replace(B, "").split("?")[0].split("#")[0]
            f = DIST / (yol[1:] + "index.html" if yol.endswith("/") else yol[1:])
            if not f.is_file(): continue
            veri = f.read_bytes(); g = len(gzip.compress(veri, 6)) if f.suffix in METIN else len(veri)
            ham += len(veri); gz += g; satir.append(f"      {yol[:70]:72} {kb(len(veri)):>7} → {kb(g):>6}")
        print(f"\n{u}: {len(satir)} istek, ham {kb(ham)}, gzip'li ≈ {kb(gz)}"); print("\n".join(satir))
        ctx.close()
    b.close()
