#!/usr/bin/env python3
"""Zamanname: build.py ve build_site.py'nin ortak yardımcıları.
Hikâyeleri, testleri ve çevirileri okur, denetler ve tek bir veri sözlüğü döndürür."""
import json, re, pathlib

ROOT = pathlib.Path(__file__).parent
SAHNELER = {"savas","kale","deniz","tac","kitap","bilim","gokyuzu","stadyum","kosu","dag","sehir","harita","piramit","sutun","siper","meclis","devre","roket"}
DONEMLER = {"Antik Çağ","Orta Çağ","Yeni Çağ","Yakın Çağ","Çağdaş Dönem"}
ALANLAR = ["baslik","altBaslik","ozet","yer","yilEtiketi","bolumler","alinti","kronoloji","biliyorMuydun","kaynaklar","test","seoBaslik","kesinlik","editorNotu"]
TR = str.maketrans("çğıöşüÇĞİÖŞÜâîû", "cgiosuCGIOSUaiu")


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.translate(TR).lower()).strip("-")


# Kaynak bağlantıları: data/_kaynak_url.json = {kaynak metni: doğrulanmış adres}.
# Adresi olmayan kitaplara WorldCat (dünya kütüphaneleri kataloğu) araması bağlanır.
KITAP_DEGIL = re.compile(r"maddesi|maddeleri|ansiklopedi|encyclop|arşiv|archive|\.(gov|org|com|edu|net)\b|web sitesi|website", re.I)
SITE_GIBI = re.compile(r"^[^,“\"]{2,45}:\s")   # "Britannica: …", "NASA: …" gibi çevrimiçi kaynaklar


def worldcat(metin):
    from urllib.parse import quote
    m = re.split(r"\s\(|;", metin)[0]
    m = re.sub(r"[“”\"«»]", "", m).strip(" .,")
    return "https://search.worldcat.org/search?q=" + quote(m[:150])


def kaynak_linkleri(kaynaklar, urller):
    out = []
    for k in kaynaklar:
        u = (urller.get(k) or {}).get("url") if isinstance(urller.get(k), dict) else urller.get(k)
        if u: out.append({"u": u, "t": "d"})
        elif ("(ed.)" in k or not KITAP_DEGIL.search(k)) and not SITE_GIBI.match(k): out.append({"u": worldcat(k), "t": "k"})
        else: out.append(None)
    return out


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
    up = root / "data" / "_kaynak_url.json"
    urller = oku(up) if up.exists() else {}
    for h in hikayeler:
        if any(u for u in (urller.get(k) for k in h.get("kaynaklar", [])) if u and not str((u.get("url") if isinstance(u, dict) else u) or "").startswith("https://")):
            sorunlar.append(f"{h['id']}: kaynak adresi https değil")
        h["kaynakLink"] = kaynak_linkleri(h.get("kaynaklar", []), urller)
        kz = h.get("kesinlik")
        if kz is not None and not (isinstance(kz, dict) and all(isinstance(kz.get(a), list) and 1 <= len(kz[a]) <= 4 for a in ("kesin", "tartismali"))):
            sorunlar.append(f"{h['id']}: kesinlik biçimi hatalı, atlandı"); h.pop("kesinlik")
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
                kz, hk = c.get("kesinlik"), h.get("kesinlik")
                if kz is not None and not (hk and isinstance(kz, dict) and all(len(kz.get(a) or []) == len(hk[a]) for a in ("kesin", "tartismali"))):
                    sorunlar.append(f"çeviri {lang}/{cp.name}: {sk} kesinlik yapısı uyuşmuyor, atlandı"); c.pop("kesinlik")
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
