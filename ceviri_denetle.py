#!/usr/bin/env python3
"""Çeviri denetçisi.
Kullanım: python3 ceviri_denetle.py <dil> [bölüm]
  <dil>   en | de | ar
  [bölüm] isteğe bağlı: ataturk, savaslar, liderler ... (data/<bölüm>.json). Verilmezse tüm bölümler.
Yapıyı (öğe sayıları) ve sayıları (kaynaktaki 2+ basamaklı sayılar çeviride var mı) denetler.
Çeviriler data/ceviri/<dil>/ altındaki bütün .json dosyalarından okunur (anahtar = hikâye id)."""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).parent
lang = sys.argv[1]
bolum = sys.argv[2].removesuffix(".json") if len(sys.argv) > 2 else None

src = []
for p in sorted((ROOT / "data").glob("*.json")):
    if p.name.startswith("_"): continue
    if bolum and not (p.stem == bolum or p.stem.startswith(bolum + "-")): continue
    src += json.loads(p.read_text(encoding="utf-8"))["hikayeler"]
tests = {}
for tp in (ROOT / "data" / "test").glob("*.json"):
    tests.update(json.loads(tp.read_text(encoding="utf-8")))
cev = {}
for cp in sorted((ROOT / "data" / "ceviri" / lang).glob("*.json")):
    cev.update(json.loads(cp.read_text(encoding="utf-8")))

AR_DIG = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")
CARPAN = re.compile(r"(\d+(?:[.,]\d+)?)\s*(bin|milyon)\b", re.I)

def _carp(m):
    return int(round(float(m.group(1).replace(",", ".")) * (1000 if m.group(2).lower().startswith("bin") else 1000000)))

# Çeviride "1 million / 1,25 Millionen / 1.7 مليون" gibi yazılar da sayıya açılır (yanlış alarm olmasın)
CARPAN_HEDEF = re.compile(r"(\d+(?:[.,]\d+)?)\s*(million|millionen|mio\.|مليون|ملايين)", re.I)

def nums(t, kaynak=False):
    t = str(t or "").translate(AR_DIG)
    if kaynak: t = CARPAN.sub(lambda m: f"{m.group(0)} {_carp(m)}", t)
    else: t = CARPAN_HEDEF.sub(lambda m: f"{m.group(0)} {int(round(float(m.group(1).replace(',', '.')) * 1000000))}", t)
    t = re.sub(r"(?<=\d)[.,٬   ](?=\d{3}\b)", "", t)  # binlik ayırıcı
    return set(re.findall(r"\d{2,}", t))

problems, done = [], 0
for h in src:
    hid = h["id"]; c = cev.get(hid)
    if c is None: continue
    done += 1
    def chk(name, a, b):
        if len(a or []) != len(b or []): problems.append(f"{hid}: {name} sayısı {len(a or [])} ≠ {len(b or [])}")
    chk("bolumler", h.get("bolumler"), c.get("bolumler"))
    chk("kronoloji", h.get("kronoloji"), c.get("kronoloji"))
    chk("biliyorMuydun", h.get("biliyorMuydun"), c.get("biliyorMuydun"))
    if hid in tests:
        chk("test", tests[hid], c.get("test"))
        for i, (q, cq) in enumerate(zip(tests[hid], c.get("test") or [])):
            if len(q["secenekler"]) != len(cq.get("secenekler") or []): problems.append(f"{hid}: test {i+1} seçenek sayısı farklı")
    for f in ["baslik", "ozet", "yer"]:
        if not c.get(f): problems.append(f"{hid}: '{f}' boş")
    cb, ck = c.get("bolumler") or [], c.get("kronoloji") or []
    pairs = [("ozet", h.get("ozet"), c.get("ozet")), ("yilEtiketi", h.get("yilEtiketi"), c.get("yilEtiketi"))]
    pairs += [(f"bolum {i+1}", b.get("metin"), cb[i].get("metin") if i < len(cb) else "") for i, b in enumerate(h.get("bolumler", []))]
    pairs += [(f"kronoloji {i+1}", k.get("tarih", "") + " " + k.get("olay", ""),
               (ck[i].get("tarih", "") + " " + ck[i].get("olay", "")) if i < len(ck) else "") for i, k in enumerate(h.get("kronoloji", []))]
    hk, ckz = h.get("kesinlik"), c.get("kesinlik")
    if hk and not ckz: problems.append(f"{hid}: kesinlik kutusu çevrilmemiş")
    if h.get("editorNotu") and not c.get("editorNotu"): problems.append(f"{hid}: Zamanname notu (editorNotu) çevrilmemiş")
    pairs += [("editorNotu", h.get("editorNotu"), c.get("editorNotu"))] if h.get("editorNotu") and c.get("editorNotu") else []
    if hk and ckz:
        for a in ("kesin", "tartismali"):
            chk(f"kesinlik.{a}", hk.get(a), ckz.get(a))
            pairs += [(f"kesinlik.{a} {i+1}", x, (ckz.get(a) or [""] * 9)[i] if i < len(ckz.get(a) or []) else "") for i, x in enumerate(hk.get(a) or [])]
    for name, a, b in pairs:
        na, nb = nums(a, True), nums(b)
        alt = {str(_carp(m)): m.group(1).replace(",", ".").split(".")[0] for m in CARPAN.finditer(str(a or ""))}
        miss = sorted(x for x in na - nb if not any(y.startswith(x) for y in nb if len(y) > len(x)) and not (x in alt and alt[x] in nb))
        if miss: problems.append(f"{hid}: {name} içinde çeviride bulunmayan sayılar: {', '.join(miss)}")
    if "\n\n" in "".join(b["metin"] for b in h.get("bolumler", [])) and "\n\n" not in "".join(x.get("metin", "") for x in cb):
        problems.append(f"{hid}: paragraf ayrımları (\\n\\n) kaybolmuş")
print(f"{lang}/{bolum or 'tümü'}: {done}/{len(src)} hikâye çevrilmiş; {len(problems)} uyarı")
for p in problems: print("  ⚠", p)
