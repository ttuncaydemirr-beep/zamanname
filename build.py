#!/usr/bin/env python3
"""Zamanname: bölüm JSON dosyalarını, testleri ve çevirileri birleştirip index.html üretir; içerik denetimi yapar.
Tek dosyalık önizleme içindir (hash adresleri: #h-<id>). Çok sayfalı site için: python3 build_site.py
Kullanım: python3 build.py"""
from zn_ortak import ROOT, veriyi_yukle, veri_json

veri, sorunlar, eksik_test, _ = veriyi_yukle(ROOT)
hikayeler, testler, ceviri = veri["hikayeler"], veri["testler"], veri["ceviri"]
data = veri_json(veri)
src = (ROOT / "site.src.html").read_text(encoding="utf-8")
assert "/*DATA*/null" in src, "site.src.html içinde /*DATA*/null yer tutucusu yok"
(ROOT / "index.html").write_text(src.replace("/*DATA*/null", data), encoding="utf-8")
print(f"{len(hikayeler)} hikâye derlendi → index.html ({len(data)//1024} KB veri)")
print(f"{len(testler)} hikâyenin testi var; testi olmayan: {len(eksik_test)}")
print("Çevrilmiş hikâye sayısı → " + (", ".join(f"{l}: {len(v)}" for l, v in ceviri.items()) or "yok"))
for s in sorunlar: print("  ⚠", s)
