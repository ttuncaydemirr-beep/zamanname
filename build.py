#!/usr/bin/env python3
"""Zamanın İzinde: bölüm JSON dosyalarını, testleri ve çevirileri birleştirip index.html üretir; içerik denetimi yapar.
Kullanım: python3 build.py"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).parent
META = json.loads((ROOT / "data" / "_meta.json").read_text(encoding="utf-8"))
KATEGORILER = META["kategoriler"]
ATATURK_ILGILI = META.get("ataturkIlgili", [])
SAHNELER = {"savas","kale","deniz","tac","kitap","bilim","gokyuzu","stadyum","kosu","dag","sehir","harita","piramit","sutun","siper","meclis"}
DONEMLER = {"Antik Çağ","Orta Çağ","Yeni Çağ","Yakın Çağ","Çağdaş Dönem"}
ALANLAR = ["baslik","altBaslik","ozet","yer","yilEtiketi","bolumler","alinti","kronoloji","biliyorMuydun","kaynaklar","test"]
TR = str.maketrans("çğıöşüÇĞİÖŞÜâîû", "cgiosuCGIOSUaiu")

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.translate(TR).lower()).strip("-")

def oku(p):
    return json.loads(p.read_text(encoding="utf-8"))

hikayeler, sorunlar, gorulen = [], [], set()
for k in KATEGORILER:
    dosyalar = sorted(ROOT.glob(f"data/{k['key']}.json")) + sorted(ROOT.glob(f"data/{k['key']}-*.json"))
    if not dosyalar:
        sorunlar.append(f"EKSİK: {k['key']}.json"); continue
    altlar = {a["key"] for a in k.get("altBolumler", [])}
    for p in dosyalar:
        for h in oku(p)["hikayeler"]:
            h["kategori"] = k["key"]
            if h.get("altBolum") and h["altBolum"] not in altlar:
                sorunlar.append(f"{h.get('id')}: bilinmeyen alt bölüm {h['altBolum']!r}"); h.pop("altBolum")
            h["id"] = slug(h.get("id") or h["baslik"])
            if h["id"] in gorulen: h["id"] += "-" + k["key"]
            gorulen.add(h["id"])
            if h.get("sahne") not in SAHNELER:
                sorunlar.append(f"{h['id']}: bilinmeyen sahne {h.get('sahne')!r} → harita"); h["sahne"] = "harita"
            if h.get("donem") not in DONEMLER:
                sorunlar.append(f"{h['id']}: dönem {h.get('donem')!r} standart değil")
            if not isinstance(h.get("yil"), int):
                sorunlar.append(f"{h['id']}: yil sayı değil")
            a = h.get("alinti")
            if a is not None and not (isinstance(a, dict) and a.get("metin")): h["alinti"] = None
            kelime = sum(len(b["metin"].split()) for b in h.get("bolumler", []))
            if kelime < 500: sorunlar.append(f"{h['id']}: kısa ({kelime} kelime)")
            hikayeler.append(h)
ids = {h["id"] for h in hikayeler}
byid = {h["id"]: h for h in hikayeler}

# Kendini sına testleri
testler = {}
for tp in sorted(ROOT.glob("data/test/*.json")):
    for k, v in oku(tp).items():
        sk = slug(k)
        ok = isinstance(v, list) and all(isinstance(q.get("secenekler"), list) and len(q["secenekler"]) >= 2
                                         and isinstance(q.get("dogru"), int) and 0 <= q["dogru"] < len(q["secenekler"]) for q in v)
        if sk not in ids: sorunlar.append(f"test: bilinmeyen hikâye {k!r} ({tp.name})")
        elif not ok: sorunlar.append(f"test: biçim hatası {k!r} ({tp.name})")
        else: testler[sk] = v
eksik_test = [i for i in ids if i not in testler]

# Çeviriler: data/ceviri/<dil>/*.json, anahtar = hikâye id
ceviri = {}
for ld in sorted((ROOT / "data" / "ceviri").glob("*")):
    if not ld.is_dir(): continue
    lang = ld.name; ceviri[lang] = {}
    for cp in sorted(ld.glob("*.json")):
        try: veri = oku(cp)
        except Exception as e: sorunlar.append(f"çeviri {lang}/{cp.name}: okunamadı ({e})"); continue
        for k, c in veri.items():
            sk = slug(k); h = byid.get(sk)
            if not h: sorunlar.append(f"çeviri {lang}/{cp.name}: bilinmeyen id {k!r}"); continue
            if len(c.get("bolumler") or []) != len(h.get("bolumler") or []) or not c.get("baslik"):
                sorunlar.append(f"çeviri {lang}/{cp.name}: {sk} yapı uyuşmuyor, atlandı"); continue
            if c.get("test") and len(c["test"]) != len(testler.get(sk) or []): c.pop("test")
            ceviri[lang][sk] = {f: c[f] for f in ALANLAR if f in c}

data = json.dumps({"kategoriler": KATEGORILER, "hikayeler": hikayeler, "testler": testler,
                   "ataturkIlgili": [i for i in ATATURK_ILGILI if i in ids], "ceviri": ceviri},
                  ensure_ascii=False).replace("</", "<\\/")
src = (ROOT / "site.src.html").read_text(encoding="utf-8")
assert "/*DATA*/null" in src, "site.src.html içinde /*DATA*/null yer tutucusu yok"
(ROOT / "index.html").write_text(src.replace("/*DATA*/null", data), encoding="utf-8")
print(f"{len(hikayeler)} hikâye derlendi → index.html ({len(data)//1024} KB veri)")
print(f"{len(testler)} hikâyenin testi var; testi olmayan: {len(eksik_test)}")
print("Çevrilmiş hikâye sayısı → " + (", ".join(f"{l}: {len(v)}" for l, v in ceviri.items()) or "yok"))
for s in sorunlar: print("  ⚠", s)
