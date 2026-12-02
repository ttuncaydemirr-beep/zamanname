#!/usr/bin/env python3
"""Kesin olan / Tartışmalı olan kutularını veriye işler.
Kullanım: python3 araclar/kesinlik_ekle.py TR.json [en=EN.json de=DE.json ar=AR.json]
TR.json: {id: {kesin:[...], tartismali:[...]}} → data/<kategori>.json içindeki hikâyeye "kesinlik" alanı.
Çeviriler → data/ceviri/<dil>/ içinde o id'nin bulunduğu dosyaya."""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]


def oku(p): return json.loads(p.read_text(encoding="utf-8"))
def yaz(p, d):   # dosyanın mevcut girinti ve son satır biçimini korur
    eski = p.read_text(encoding="utf-8"); l = eski.split("\n")
    ind = (len(l[1]) - len(l[1].lstrip(" ")) or 2) if len(l) > 1 else None
    p.write_text(json.dumps(d, ensure_ascii=False, indent=ind) + ("\n" if eski.endswith("\n") else ""), encoding="utf-8")


tr = oku(pathlib.Path(sys.argv[1]))
kalan = set(tr)
for p in sorted((ROOT / "data").glob("*.json")):
    if p.name.startswith("_"): continue
    d = oku(p); degisti = False
    for h in d.get("hikayeler", []):
        if h["id"] in tr:
            h["kesinlik"] = tr[h["id"]]; kalan.discard(h["id"]); degisti = True
    if degisti: yaz(p, d)
assert not kalan, f"bulunamayan id: {kalan}"

for arg in sys.argv[2:]:
    dil, yol = arg.split("=", 1)
    cv = oku(pathlib.Path(yol)); kalan = set(cv)
    assert set(cv) <= set(tr), "çeviride Türkçesi olmayan id var"
    for p in sorted((ROOT / "data" / "ceviri" / dil).glob("*.json")):
        d = oku(p); degisti = False
        for k in d:
            if k in cv:
                d[k]["kesinlik"] = cv[k]; kalan.discard(k); degisti = True
        if degisti: yaz(p, d)
    assert not kalan, f"{dil}: bulunamayan id: {kalan}"
print("tamam:", len(tr), "hikâye;", ", ".join(a.split("=")[0] for a in sys.argv[2:]))
