#!/usr/bin/env python3
"""Yeni hikâyeyi (ya da yalnız çevirilerini) depoya tek komutla ekler.

Kullanım (depo kökünden):
  python3 araclar/hikaye_ekle.py <klasör ya da dosyalar> [--dene] [--guncelle] [--zorla]

Girdi: sohbetin yazım hattının ürettiği dosyalar, olduğu gibi (dönüştürme gerekmez).
Bir klasör verilirse içinden şu adlar alınır; dosyalar tek tek de verilebilir:
  hikaye.json          düz hikâye nesnesi ("kategori" alanıyla) ya da {"kategori":…, "hikayeler":[…]}
  test.json            {"<id>": [sorular]} ya da doğrudan [sorular]; yoksa hikaye.json içindeki "test" alanı
  ceviri_<dil>.json    {"<id>": {…}} (araclar/yazim/CEVIRI_GOREV.md biçimi); eski ad <dil>.json da olur
  kaynak_url.json      isteğe bağlı: {"kaynak metni": "doğrulanmış adres"}
hikaye.json yoksa yalnız çeviriler eklenir (hikâye depoda olmalı). Böylece hat şöyle yürür:
  1) hikâye + test eklenir  →  2) çevirmenler araclar/yazim/ceviri_kontrol.py ile denetler
  →  3) çeviriler bu araçla eklenir (aynı komut, klasörde yalnız ceviri_<dil>.json).

Yazdığı dosyalar (girinti ve sıra korunur):
  data/<kategori>.json · data/test/testler.json · data/_kaynak_url.json · data/ceviri/<dil>/hepsi.json

Seçenekler:
  --dene      hiçbir şey yazmaz; yalnız denetler ve ne yapacağını söyler
  --guncelle  depoda aynı id varsa yerine koyar (yoksa durur)
  --zorla     uyarılara rağmen yazar (seoBaslik eksikliği gibi); biçim hataları yine durdurur
Yazdıktan sonra kontrol/ci/ceviri_ci.py çalıştırılır."""
import json, pathlib, re, subprocess, sys

DEPO = pathlib.Path(__file__).resolve().parents[1]
DATA = DEPO / "data"
HIKAYE_ALAN = ["id", "baslik", "seoBaslik", "altBaslik", "yil", "yilEtiketi", "donem", "yer", "ozet",
               "kategori", "bolumler", "kronoloji", "kaynaklar", "kesinlik"]
CEVIRI_ALAN = ["baslik", "seoBaslik", "altBaslik", "ozet", "bolumler", "test", "kesinlik"]

hatalar, uyarilar = [], []
def hata(m): hatalar.append(m)
def uyari(m): uyarilar.append(m)


def oku(p):
    return json.loads(pathlib.Path(p).read_text(encoding="utf-8"))


def bicim(p, varsayilan=2):
    """Dosyanın girintisi ve sonda satır sonu olup olmadığı (yazarken aynısı korunur)."""
    if not p.exists(): return varsayilan, False
    t = p.read_text(encoding="utf-8"); satirlar = t.split("\n")
    ind = len(satirlar[1]) - len(satirlar[1].lstrip(" ")) if len(satirlar) > 1 else varsayilan
    return ind or varsayilan, t.endswith("\n")


def yaz(p, veri, varsayilan=2):
    ind, son = bicim(p, varsayilan)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(veri, ensure_ascii=False, indent=ind) + ("\n" if son else ""), encoding="utf-8")


def girdileri_topla(argumanlar):
    dosyalar = {}
    for a in argumanlar:
        p = pathlib.Path(a)
        adaylar = sorted(p.glob("*.json")) if p.is_dir() else [p]
        if not p.exists(): hata(f"bulunamadı: {a}"); continue
        for f in adaylar:
            ad = f.stem
            if ad in ("hikaye", "test", "kaynak_url"): dosyalar[ad] = f
            elif m := re.fullmatch(r"(?:ceviri_)?([a-z]{2})", ad): dosyalar.setdefault("ceviri", {})[m.group(1)] = f
            elif p.is_file(): hata(f"dosya adı tanınmadı: {f.name} (hikaye/test/kaynak_url/ceviri_<dil>.json olmalı)")
    return dosyalar


def tum_hikayeler():
    sonuc = {}
    for p in sorted(DATA.glob("*.json")):
        if p.name.startswith("_"): continue
        for h in oku(p)["hikayeler"]: sonuc[h["id"]] = (p.stem, h)
    return sonuc


def test_dogrula(sorular, nerede):
    if not isinstance(sorular, list) or not sorular: hata(f"{nerede}: test boş ya da liste değil"); return
    for i, s in enumerate(sorular, 1):
        if not isinstance(s, dict) or not s.get("soru") or not isinstance(s.get("secenekler"), list):
            hata(f"{nerede}: {i}. soru biçimi bozuk (soru, secenekler, dogru olmalı)"); continue
        d = s.get("dogru")
        if not isinstance(d, int) or not 0 <= d < len(s["secenekler"]):
            hata(f"{nerede}: {i}. sorunun 'dogru' alanı geçersiz")


def ceviri_dogrula(dil, c, h, sorular):
    nerede = f"ceviri_{dil}"
    for a in CEVIRI_ALAN:
        if not c.get(a):
            (uyari if a in ("seoBaslik", "kesinlik", "test") else hata)(f"{nerede}: '{a}' alanı eksik")
    for a in ("bolumler", "kronoloji", "biliyorMuydun", "kaynaklar"):
        if a in c and len(c[a] or []) != len(h.get(a) or []):
            hata(f"{nerede}: '{a}' sayısı Türkçeyle aynı değil ({len(c[a] or [])} / {len(h.get(a) or [])})")
    k, hk = c.get("kesinlik"), h.get("kesinlik")
    if k and hk and any(len(k.get(a) or []) != len(hk.get(a) or []) for a in ("kesin", "tartismali")):
        hata(f"{nerede}: kesinlik madde sayısı Türkçeyle aynı değil")
    if c.get("test") and sorular and len(c["test"]) != len(sorular):
        hata(f"{nerede}: test soru sayısı Türkçeyle aynı değil")
    if c.get("seoBaslik") and len(c["seoBaslik"]) > 70:
        uyari(f"{nerede}: seoBaslik {len(c['seoBaslik'])} karakter (~60 önerilir)")


def main():
    argv = sys.argv[1:]
    dene, guncelle, zorla = "--dene" in argv, "--guncelle" in argv, "--zorla" in argv
    argumanlar = [a for a in argv if not a.startswith("--")]
    if not argumanlar: print(__doc__); sys.exit(2)
    g = girdileri_topla(argumanlar)
    mevcut = tum_hikayeler()

    # 1) Hikâye
    h = kat = None
    if "hikaye" in g:
        h = oku(g["hikaye"])
        if "hikayeler" in h:
            k0 = h.get("kategori"); h = h["hikayeler"][0]; h.setdefault("kategori", k0)
        h.pop("test", None) if isinstance(h.get("test"), list) and "test" in g else None
        for a in HIKAYE_ALAN:
            if not h.get(a): (uyari if a in ("seoBaslik", "kesinlik") else hata)(f"hikaye.json: '{a}' alanı eksik")
        hid, kat = h.get("id", ""), h.get("kategori", "")
        if hid and not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", hid): hata(f"id biçimi geçersiz: {hid!r}")
        if kat and not (DATA / f"{kat}.json").exists(): hata(f"kategori dosyası yok: data/{kat}.json")
        if hid in mevcut and not guncelle: hata(f"{hid} depoda zaten var (data/{mevcut[hid][0]}.json); yerine koymak için --guncelle")
        if hid in mevcut and mevcut[hid][0] != kat: hata(f"{hid} başka kategoride duruyor ({mevcut[hid][0]}); önce elle taşıyın")
    else:
        ids = {next(iter(oku(f)), None) for f in g.get("ceviri", {}).values()}
        if len(ids) != 1 or None in ids: hata("hikaye.json yok ve çeviri dosyalarındaki id'ler tek bir hikâyeyi göstermiyor")
        hid = next(iter(ids)) if len(ids) == 1 else None
        if hid and hid not in mevcut: hata(f"{hid} depoda yok; önce hikaye.json ile hikâyeyi ekleyin")
        elif hid: kat, h = mevcut[hid]

    # 2) Test
    sorular = None
    if "test" in g:
        t = oku(g["test"]); sorular = t if isinstance(t, list) else t.get(hid, next(iter(t.values()), None) if len(t) == 1 else None)
    elif h is not None and "hikaye" in g and isinstance(h.get("test"), list):
        sorular = h.pop("test")
    testler = oku(DATA / "test" / "testler.json")
    if sorular is not None: test_dogrula(sorular, "test")
    elif "hikaye" in g and hid not in testler: hata("test yok (test.json ya da hikaye.json içinde 'test')")
    sorular_ref = sorular if sorular is not None else testler.get(hid)

    # 3) Çeviriler
    ceviriler = {}
    for dil, f in sorted(g.get("ceviri", {}).items()):
        veri = oku(f)
        if hid not in veri: hata(f"{f.name}: '{hid}' anahtarı yok (biçim: {{\"<id>\": {{…}}}})"); continue
        if len(veri) > 1: uyari(f"{f.name}: birden çok hikâye var, yalnız {hid} alındı")
        if not (DATA / "ceviri" / dil).is_dir(): hata(f"{f.name}: data/ceviri/{dil}/ klasörü yok (bu dil sitede açık değil)")
        if h: ceviri_dogrula(dil, veri[hid], h, sorular_ref)
        ceviriler[dil] = veri[hid]
    if "hikaye" in g:
        eksik = [d.name for d in sorted((DATA / "ceviri").iterdir()) if d.is_dir() and d.name not in ceviriler]
        if eksik: uyari(f"çevirisi verilmeyen diller: {', '.join(eksik)} (bu dillerde 'yalnız Türkçe' notuyla çıkar)")

    # 4) Kaynak bağlantıları
    url_dosya = DATA / "_kaynak_url.json"; urller = oku(url_dosya)
    yeni_url = oku(g["kaynak_url"]) if "kaynak_url" in g else {}
    for u in yeni_url.values():
        if not str(u).startswith("https://"): hata(f"kaynak_url.json: https ile başlamayan adres: {u}")
    if h and "hikaye" in g:
        bagsiz = [k for k in h.get("kaynaklar") or [] if k not in urller and k not in yeni_url]
        if bagsiz: uyari(f"{len(bagsiz)} kaynağın bağlantısı yok (kitaplara WorldCat otomatik): " + "; ".join(b[:50] for b in bagsiz))

    # Rapor
    print(f"Hikâye: {hid}  kategori: {kat}  " + ("(yalnız çeviri)" if "hikaye" not in g else (("(güncelleme)" if guncelle else "(depoda var)") if hid in mevcut else "(yeni)")))
    for m in hatalar: print("HATA   ", m)
    for m in uyarilar: print("UYARI  ", m)
    if hatalar: print("Hiçbir şey yazılmadı."); sys.exit(1)
    if uyarilar and not zorla and not dene:
        if any("alanı eksik" in m for m in uyarilar):
            print("Zorunlu sayılan alan eksik (seoBaslik/kesinlik/test). Bilerek yazmak için --zorla. Hiçbir şey yazılmadı."); sys.exit(1)
    plan = []
    if "hikaye" in g: plan += [f"data/{kat}.json", "data/test/testler.json"] if sorular is not None else [f"data/{kat}.json"]
    if yeni_url: plan.append("data/_kaynak_url.json")
    plan += [f"data/ceviri/{d}/hepsi.json" for d in ceviriler]
    if dene: print("Deneme: yazılacak dosyalar →", ", ".join(plan) or "(yok)"); return

    # Yaz
    if "hikaye" in g:
        p = DATA / f"{kat}.json"; D = oku(p); liste = D["hikayeler"]
        sira = next((i for i, x in enumerate(liste) if x["id"] == hid), None)
        if sira is None: liste.append(h)
        else: liste[sira] = h
        yaz(p, D)
        if sorular is not None:
            testler[hid] = sorular; yaz(DATA / "test" / "testler.json", testler)
    if yeni_url:
        sirali = list(urller) == sorted(urller)
        urller.update(yeni_url)
        if sirali: urller = dict(sorted(urller.items()))
        yaz(url_dosya, urller, 1)
    for dil, c in ceviriler.items():
        klasor = DATA / "ceviri" / dil
        for diger in sorted(klasor.glob("*.json")):          # aynı id başka dosyada kalmasın (çift kayıt)
            if diger.name == "hepsi.json": continue
            v = oku(diger)
            if hid in v: del v[hid]; yaz(diger, v); print(f"  {diger.relative_to(DEPO)} içindeki eski {hid} kaldırıldı")
        p = klasor / "hepsi.json"; C = oku(p) if p.exists() else {}
        C[hid] = c; yaz(p, C)
    print("Yazıldı:", ", ".join(plan))
    r = subprocess.run([sys.executable, str(DEPO / "kontrol/ci/ceviri_ci.py")], cwd=DEPO, capture_output=True, text=True)
    print((r.stdout + r.stderr).strip().splitlines()[-1] if (r.stdout + r.stderr).strip() else "ceviri_ci: çıktı yok")
    print("Sıradaki: python3 build.py && python3 build_site.py --og-yok, sonra kontrol/tasarim/dogrula.py")


if __name__ == "__main__":
    main()
