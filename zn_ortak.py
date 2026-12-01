#!/usr/bin/env python3
"""Zamanname: build.py ve build_site.py'nin ortak yardımcıları.
Hikâyeleri, testleri ve çevirileri okur, denetler ve tek bir veri sözlüğü döndürür."""
import json, re, pathlib

ROOT = pathlib.Path(__file__).parent
SAHNELER = {"savas","kale","deniz","tac","kitap","bilim","gokyuzu","stadyum","kosu","dag","sehir","harita","piramit","sutun","siper","meclis","devre","roket"}
DONEMLER = {"Antik Çağ","Orta Çağ","Yeni Çağ","Yakın Çağ","Çağdaş Dönem"}
ALANLAR = ["baslik","altBaslik","ozet","yer","yilEtiketi","bolumler","alinti","kronoloji","biliyorMuydun","kaynaklar","test","seoBaslik"]
TR = str.maketrans("çğıöşüÇĞİÖŞÜâîû", "cgiosuCGIOSUaiu")


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.translate(TR).lower()).strip("-")


def oku(p):
    return json.loads(p.read_text(encoding="utf-8"))


def veriyi_yukle(root=ROOT):
    """Döner: (veri, sorunlar, eksik_test). veri = {kategoriler, hikayeler, testler, ataturkIlgili, ceviri}"""
    root = pathlib.Path(root)
    meta = oku(root / "data" / "_meta.json")
    kategoriler = meta["kategoriler"]
    ataturk_ilgili = meta.get("ataturkIlgili", [])
    hikayeler, sorunlar, gorulen = [], [], set()
    for k in kategoriler:
        dosyalar = sorted(root.glob(f"data/{k['key']}.json")) + sorted(root.glob(f"data/{k['key']}-*.json"))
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
                h["_dosya"] = str(p.relative_to(root))
                hikayeler.append(h)
    ids = {h["id"] for h in hikayeler}
    byid = {h["id"]: h for h in hikayeler}

    # Kendini sına testleri
    testler = {}
    for tp in sorted(root.glob("data/test/*.json")):
        for k, v in oku(tp).items():
            sk = slug(k)
            ok = isinstance(v, list) and all(isinstance(q.get("secenekler"), list) and len(q["secenekler"]) >= 2
                                             and isinstance(q.get("dogru"), int) and 0 <= q["dogru"] < len(q["secenekler"]) for q in v)
            if sk not in ids: sorunlar.append(f"test: bilinmeyen hikâye {k!r} ({tp.name})")
            elif not ok: sorunlar.append(f"test: biçim hatası {k!r} ({tp.name})")
            else: testler[sk] = v
    eksik_test = [i for i in ids if i not in testler]

    # Çeviriler: data/ceviri/<dil>/*.json, anahtar = hikâye id
    ceviri, ceviri_dosya = {}, {}
    for ld in sorted((root / "data" / "ceviri").glob("*")):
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
                ceviri_dosya[(lang, sk)] = str(cp.relative_to(root))

    dosya = {h["id"]: h.pop("_dosya") for h in hikayeler}
    veri = {"kategoriler": kategoriler, "hikayeler": hikayeler, "testler": testler,
            "ataturkIlgili": [i for i in ataturk_ilgili if i in ids], "ceviri": ceviri}
    # Derleme bilgisi (sayfaya gömülmez): hangi hikâye hangi dosyadan geldi
    veri_bilgi = {"dosya": dosya, "ceviri_dosya": ceviri_dosya}
    return veri, sorunlar, eksik_test, veri_bilgi


def veri_json(veri):
    """Sayfaya gömülecek JSON metni (</script> kaçışlı)."""
    return json.dumps(veri, ensure_ascii=False).replace("</", "<\\/")
