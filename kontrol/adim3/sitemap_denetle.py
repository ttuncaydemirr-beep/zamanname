#!/usr/bin/env python3
"""sitemap.xml'deki her adresin (ve hreflang alternatiflerinin) dist/ içinde gerçekten var olduğunu denetler.
Ayrıca bütün HTML sayfalarındaki iç bağlantıları (href="/...") tarar."""
import re, pathlib, sys, xml.etree.ElementTree as ET
DIST = pathlib.Path(__file__).resolve().parents[2] / "dist"
KOK = "https://zamanname.com"
def dosya(u):
    assert u.startswith(KOK + "/"), u
    p = u[len(KOK) + 1:].split("#")[0]
    return DIST / (p + "index.html" if (p == "" or p.endswith("/")) else p)
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "x": "http://www.w3.org/1999/xhtml"}
kok = ET.parse(DIST / "sitemap.xml").getroot()
locs, eksik, alt_say = [], [], 0
for u in kok.findall("s:url", ns):
    loc = u.find("s:loc", ns).text; locs.append(loc)
    if not dosya(loc).is_file(): eksik.append(loc)
    for a in u.findall("x:link", ns):
        alt_say += 1
        if not dosya(a.get("href")).is_file(): eksik.append("alternatif: " + a.get("href"))
print(f"sitemap: {len(locs)} adres, {alt_say} hreflang alternatifi; tekrar eden: {len(locs)-len(set(locs))}")
print("sitemap eksik:", eksik or "yok")
# Tersi: dist'teki her index.html sitemap'te mi?
sayfalar = {KOK + "/" + str(p.relative_to(DIST).parent).replace(".", "") .strip("/") for p in DIST.rglob("index.html")}
sayfalar = {s if s.endswith("/") else s + "/" for s in sayfalar}
print("sitemap'te olmayan sayfa:", sorted(sayfalar - set(locs)) or "yok")
# İç bağlantılar
kirik = {}
for p in DIST.rglob("*.html"):
    for href in re.findall(r'href="(/[^"]*)"', p.read_text(encoding="utf-8")):
        h = href.split("#")[0].split("?")[0]
        hedef = DIST / (h[1:] + "index.html" if h.endswith("/") else h[1:])
        if not hedef.is_file(): kirik.setdefault(h, set()).add(str(p.relative_to(DIST)))
print("kırık iç bağlantı:", {k: len(v) for k, v in kirik.items()} or "yok")
sys.exit(1 if eksik else 0)
