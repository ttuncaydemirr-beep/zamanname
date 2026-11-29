#!/usr/bin/env python3
"""Zamanname çok sayfalı statik site derlemesi → dist/

Kullanım: python3 build_site.py            (her şeyi üretir)
          python3 build_site.py --og-yok   (paylaşım görsellerini atla; hızlı deneme için)

Üretilenler:
  dist/index.html, dist/<dil>/index.html            ana sayfalar (tr, en, de, ar)
  dist/h/<id>/index.html, dist/<dil>/h/<id>/index.html   hikâye sayfaları (tam metin HTML'de)
  dist/assets/  site.<özet>.css, app.<özet>.js, fonts/*.woff2 (+ lisanslar), data/*.json
  dist/og/      1200×630 PNG paylaşım görselleri
  dist/404.html, sitemap.xml, robots.txt, CNAME, .nojekyll, favicon.svg
  statik/ klasöründeki her şey dist/ köküne olduğu gibi kopyalanır (yoksa atlanır).

Sayfa HTML'i, uygulamanın kendi JS fonksiyonlarıyla (Chromium/Playwright içinde) üretilir; böylece
JS'in çizdiğiyle derlemede yazılan birebir aynıdır. Gereksinim: python3 + playwright (chromium)."""
import base64, datetime, gzip, hashlib, html, json, os, re, shutil, subprocess, sys, tempfile, pathlib
from zn_ortak import ROOT, veriyi_yukle, veri_json

KOK = "https://zamanname.com"
ADSENSE_PUB = "pub-3269207938446570"   # Demir Games Studio AdSense yayıncı kimliği
DILLER = ["tr", "en", "de", "ar"]
OG_LOCALE = {"tr": "tr_TR", "en": "en_GB", "de": "de_DE", "ar": "ar_AR"}
YAYINCI = {"@type": "Organization", "name": "Demir Games Studio", "url": "https://ttuncaydemirr-beep.github.io/", "sameAs": ["https://www.instagram.com/zamanname.com.tr/"]}
YASAL = {  # anahtar: [gizlilik, hakkımızda, iletişim]
    "tr": ["/gizlilik/", "/hakkimizda/", "/iletisim/"],
    "en": ["/en/privacy/", "/en/about/", "/en/contact/"],
    "de": ["/de/datenschutz/", "/de/ueber-uns/", "/de/kontakt/"],
    "ar": ["/ar/privacy/", "/ar/about/", "/ar/contact/"],
}
GOVDE = ["bolumler", "alinti", "biliyorMuydun", "kaynaklar"]
LISTE = ["baslik", "altBaslik", "ozet", "yer", "yilEtiketi", "kronoloji"]
OG_SURUM = "og-v2"
DIST = ROOT / "dist"
ONBELLEK = ROOT / ".onbellek" / "og"


def ozet_hash(b, n=10):
    if isinstance(b, str): b = b.encode("utf-8")
    return hashlib.sha256(b).hexdigest()[:n]


def jdump(o):
    return json.dumps(o, ensure_ascii=False, separators=(",", ":"))


def esc(s):
    return html.escape(str(s if s is not None else ""), quote=True)


def yaz(yol, icerik):
    yol = DIST / yol
    yol.parent.mkdir(parents=True, exist_ok=True)
    if isinstance(icerik, bytes): yol.write_bytes(icerik)
    else: yol.write_text(icerik, encoding="utf-8")
    return yol


def tek(s, eski, yeni, say=1):
    n = s.count(eski)
    assert n == say, f"beklenen {say}, bulunan {n}: {eski[:80]!r}"
    return s.replace(eski, yeni)


# ---------------------------------------------------------------- kaynak şablonu
def kaynagi_bol(src):
    i_st, i_st2 = src.index("<style>"), src.index("</style>")
    css = src[i_st + 7:i_st2]
    i_data = src.index("<script>\nwindow.__DATA__")
    shell = src[i_st2 + 8:i_data].strip("\n")
    i_js = src.rindex("<script>"); i_js2 = src.rindex("</script>")
    js = src[i_js + 8:i_js2]
    return css, shell, js


def fontlari_cikar(css):
    """base64 yazı tiplerini gerçek woff2 dosyalarına çevirir; CSS'teki adresleri değiştirir."""
    fontlar = []
    def ad_bul(blok):
        aile = "literata" if "Literata" in blok else "noto-naskh-arabic"
        stil = "-italic" if "font-style:italic" in blok else ""
        agirlik = re.search(r"font-weight:([0-9 ]+);", blok).group(1).strip()
        ur = re.search(r"unicode-range:U\+([0-9A-F]+)", blok).group(1)
        alt = {"0000": "latin", "0100": "latin-ext", "0600": "arabic"}.get(ur, ur.lower())
        agirlik = "" if " " in agirlik else "-" + agirlik
        return f"{aile}{stil}{agirlik}-{alt}"
    def degistir(m):
        blok = m.group(0)
        b64 = re.search(r"base64,([A-Za-z0-9+/=]+)", blok).group(1)
        veri = base64.b64decode(b64)
        assert veri[:4] == b"wOF2", "woff2 değil"
        ad = f"{ad_bul(blok)}.{ozet_hash(veri)}.woff2"
        yaz(f"assets/fonts/{ad}", veri)
        fontlar.append((ad, len(veri)))
        return re.sub(r"url\(data:font/woff2;base64,[A-Za-z0-9+/=]+\)", f"url(fonts/{ad})", blok)
    yeni = re.sub(r"@font-face\{[^}]*\}", degistir, css)
    assert "base64," not in yeni
    yeni = yeni.replace("Yazı tipleri sayfaya gömülü (dış bağlantı yok)", "Yazı tipleri assets/fonts/ altında (dış bağlantı yok)")
    return yeni, fontlar


# ---------------------------------------------------------------- git tarihleri
def git(*args):
    try:
        return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, timeout=30).stdout.strip()
    except Exception:
        return ""


def tarihler(veri, bilgi):
    bugun = datetime.date.today().isoformat()
    son_dosya = {}
    def son(p):
        if p not in son_dosya:
            son_dosya[p] = (git("log", "-1", "--format=%cs", "--", p) or bugun)
        return son_dosya[p]
    yayin, degisim = {}, {}
    for h in veri["hikayeler"]:
        p = bilgi["dosya"][h["id"]]
        ilk = git("log", "--reverse", "--format=%cs", "-S", f'"{h["id"]}"', "--", "data/")
        yayin[h["id"]] = (ilk.splitlines()[0] if ilk else bugun)
        degisim[("tr", h["id"])] = max(son(p), yayin[h["id"]])
        for l in DILLER[1:]:
            cp = bilgi["ceviri_dosya"].get((l, h["id"]))
            if cp: degisim[(l, h["id"])] = max(son(p), son(cp))
    return yayin, degisim


# ---------------------------------------------------------------- Chromium: sayfa parçaları
def on_uret(shell, js, veri, dist_fonts_css):
    from playwright.sync_api import sync_playwright
    tmp = pathlib.Path(tempfile.mkdtemp(prefix="zn-on-"))
    sayfa = (f"<!DOCTYPE html><html lang=\"tr\"><meta charset=\"utf-8\"><body>{shell}"
             f"<script>window.__ZN_PRERENDER=1;window.__DATA__={veri_json(veri)};</script><script>{js}</script></body></html>")
    (tmp / "on.html").write_text(sayfa, encoding="utf-8")
    cev = veri["ceviri"]
    sonuc = {"home": {}, "story": {}, "dk": {}, "words": {}}
    hatalar = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.on("pageerror", lambda e: hatalar.append(str(e)))
        pg.on("console", lambda m: hatalar.append(m.text) if m.type == "error" else None)
        pg.goto((tmp / "on.html").as_uri())
        pg.wait_for_function("window.__ZN_API")
        ids = pg.evaluate("__ZN_API.ids()")
        for l in DILLER:
            pg.evaluate("l=>__ZN_API.lang(l)", l)
            sonuc["home"][l] = pg.evaluate("__ZN_API.home()")
            liste = ids if l == "tr" else [i for i in ids if i in cev.get(l, {})]
            sonuc["story"][l] = pg.evaluate("ids=>Object.fromEntries(ids.map(i=>[i,__ZN_API.story(i)]))", liste)
            sonuc["dk"][l] = pg.evaluate("__ZN_API.dk()")
            sonuc["words"][l] = pg.evaluate("__ZN_API.words()")
        pg.evaluate("__ZN_API.lang('tr')")
        sonuc["scene"] = pg.evaluate("ids=>Object.fromEntries(ids.map(i=>[i,__ZN_API.scene(i)]))", ids)
        sonuc["scene_ana"] = pg.evaluate("__ZN_API.scene({id:'zamanname-ana-sayfa',kategori:'antik',sahne:'kitap',baslik:'Zamanname'})")
        sonuc["I18N_ok"] = True
        b.close()
    shutil.rmtree(tmp, ignore_errors=True)
    if hatalar: raise SystemExit("Ön üretimde JS hatası: " + "; ".join(hatalar[:5]))
    sonuc["ids"] = ids
    return sonuc


# ---------------------------------------------------------------- paylaşım görselleri
KAT_RENK = {}  # koyu tema kategori renkleri (CSS'ten okunur)

OG_CSS = """
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#1D1914}
#og{position:relative;width:1200px;height:630px;overflow:hidden;font-family:"Literata","Noto Naskh Arabic",Georgia,serif;color:#fff8e8}
#og .sc,#og .sc svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#og .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,13,9,.30) 0%,rgba(18,13,9,.10) 28%,rgba(18,13,9,.55) 58%,rgba(18,13,9,.93) 100%)}
#og .brand{position:absolute;top:44px;inset-inline-start:60px;font-size:30px;font-weight:700;letter-spacing:.02em;text-shadow:0 2px 14px rgba(0,0,0,.45)}
#og .yr{position:absolute;top:22px;inset-inline-end:56px;font-size:132px;font-weight:500;line-height:1;opacity:.92;font-variant-numeric:tabular-nums;text-shadow:0 4px 30px rgba(0,0,0,.5);unicode-bidi:isolate}
#og .txt{position:absolute;inset-inline:60px;bottom:52px}
#og .cat{font-size:21px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;margin-bottom:14px;display:flex;align-items:center;gap:14px}
#og .cat i{display:inline-block;width:46px;height:3px;background:currentColor}
#og .ttl{font-size:60px;font-weight:600;line-height:1.1;text-wrap:balance;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 18px rgba(0,0,0,.45)}
#og .ttl.uzun{font-size:50px}
#og .sub{font-size:30px;font-style:italic;opacity:.88;margin-top:16px;max-width:900px}
#og.ana .ttl{font-size:104px;font-weight:700;letter-spacing:.01em}
#og[dir=rtl] .cat{letter-spacing:0;text-transform:none;font-size:25px}
#og[dir=rtl] .ttl{line-height:1.45}
#og[dir=rtl] .sub{font-style:normal}
"""


def og_html(svg, baslik, yil, kat, renk, dil, ana=False, alt=""):
    uzun = " uzun" if len(baslik) > 62 else ""
    yil_html = f'<div class="yr">{esc(yil)}</div>' if yil else ""
    kat_html = f'<div class="cat" style="color:{renk}"><i></i>{esc(kat)}</div>' if kat else ""
    alt_html = f'<div class="sub">{esc(alt)}</div>' if alt else ""
    marka = "" if ana else '<div class="brand">Zamanname</div>'
    return (f'<div id="og" class="{"ana" if ana else ""}" lang="{dil}" dir="{"rtl" if dil == "ar" else "ltr"}">'
            f'<div class="sc">{svg}</div><div class="shade"></div>'
            f'{marka}{yil_html}'
            f'<div class="txt">{kat_html}<div class="ttl{uzun}">{esc(baslik)}</div>{alt_html}</div></div>')


def og_uret(isler, font_css):
    """isler: [(cikti_yolu, html)] → PNG. Önbellek: .onbellek/og/<özet>.png"""
    ONBELLEK.mkdir(parents=True, exist_ok=True)
    yapilacak = []
    for yol, h in isler:
        anahtar = ozet_hash(OG_SURUM + font_css + OG_CSS + h, 20)
        onb = ONBELLEK / f"{anahtar}.png"
        if onb.exists(): yaz(yol, onb.read_bytes())
        else: yapilacak.append((yol, h, onb))
    if yapilacak:
        from playwright.sync_api import sync_playwright
        tmp = pathlib.Path(tempfile.mkdtemp(prefix="zn-og-"))
        (tmp / "og.html").write_text(f"<!DOCTYPE html><html><meta charset=\"utf-8\"><style>{font_css}{OG_CSS}</style><body><div id=\"k\"></div></body></html>", encoding="utf-8")
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
            pg.goto((tmp / "og.html").as_uri())
            for yol, h, onb in yapilacak:
                pg.evaluate("h=>{document.getElementById('k').innerHTML=h;return document.fonts.ready.then(()=>1)}", h)
                png = pg.screenshot(clip={"x": 0, "y": 0, "width": 1200, "height": 630}, type="png")
                png = png_kucult(png)
                onb.write_bytes(png); yaz(yol, png)
            b.close()
        shutil.rmtree(tmp, ignore_errors=True)
    return len(isler), len(yapilacak)


def png_kucult(png):
    """Renk sayısını 64'e indirip (titreşimli) yeniden sıkıştırır; paylaşım önizlemesinde fark seçilmez, boyut belirgin düşer."""
    try:
        from PIL import Image
        import io
        im = Image.open(io.BytesIO(png)).convert("RGB")
        q = im.quantize(colors=64, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)
        out = io.BytesIO(); q.save(out, format="PNG", optimize=True)
        return out.getvalue() if out.tell() < len(png) else png
    except Exception:
        return png


# ---------------------------------------------------------------- sayfa kabuğu
class Ceviri:
    def __init__(self, js):
        self.I18N = json.loads(re.search(r"const I18N=(\{.*?\});\n", js).group(1))
        self.CAT_T = json.loads(re.search(r"const CAT_T=(\{.*?\});\n", js).group(1))

    def t(self, l, k):
        v = self.I18N.get(l, {}).get(k)
        return v if v is not None else self.I18N["tr"].get(k, k)


def kabuk(shell, C, l, ev):
    """Gövde HTML'ini l diline çevirir (applyLang'in derleme karşılığı)."""
    s = shell
    t = lambda k: C.t(l, k)
    s = re.sub(r'(<([a-z0-9]+)\b[^>]*?\sdata-i18n="([^"]+)"[^>]*>)(.*?)(</\2>)',
               lambda m: m.group(1) + esc(t(m.group(3))) + m.group(5), s, flags=re.S)
    s = re.sub(r'(<([a-z0-9]+)\b[^>]*?\sdata-i18n-html="([^"]+)"[^>]*>)(.*?)(</\2>)',
               lambda m: m.group(1) + t(m.group(3)) + m.group(5), s, flags=re.S)
    s = tek(s, 'placeholder="Hikâye, kişi, yer ya da yıl ara" autocomplete="off" aria-label="Hikâyelerde ara"',
            f'placeholder="{esc(t("searchPh"))}" autocomplete="off" aria-label="{esc(t("searchAria"))}"')
    s = tek(s, 'id="chips" role="group" aria-label="Bölüm seç"', f'id="chips" role="group" aria-label="{esc(t("chipsAria"))}"')
    s = tek(s, 'class="modes" role="group" aria-label="Sıralama"', f'class="modes" role="group" aria-label="{esc(t("sortAria"))}"')
    s = tek(s, 'id="toTop" type="button" aria-label="Sayfanın başına dön"', f'id="toTop" type="button" aria-label="{esc(t("toTop"))}"')
    s = tek(s, 'id="rnd" type="button" aria-label="Rastgele hikâye" title="Rastgele hikâye"',
            f'id="rnd" type="button" aria-label="{esc(t("rnd"))}" title="{esc(t("rnd"))}"')
    s = tek(s, 'class="legal" aria-label="Site bilgileri"', f'class="legal" aria-label="{esc(t("legalAria"))}"')
    secenek = "".join(f'<option value="{k}"{" selected" if k == l else ""}>{v}</option>'
                      for k, v in [("tr", "Türkçe"), ("en", "English"), ("de", "Deutsch"), ("ar", "العربية")])
    s = tek(s, '<select id="lang" aria-label="Dil"></select>', f'<select id="lang" aria-label="{esc(t("langAria"))}">{secenek}</select>')
    ana = "/" if l == "tr" else f"/{l}/"
    s = tek(s, '<a class="brand" href="#">', f'<a class="brand" href="{ana}">')
    s = tek(s, 'id="srch" type="button" aria-label="Ara" title="Ara"', f'id="srch" type="button" aria-label="{esc(t("searchOpen"))}" title="{esc(t("searchOpen"))}"')
    s = tek(s, 'id="qbtn" type="button" aria-label="Ara"', f'id="qbtn" type="button" aria-label="{esc(t("searchOpen"))}"')
    s = tek(s, 'id="qclose" type="button" aria-label="Aramayı kapat"', f'id="qclose" type="button" aria-label="{esc(t("searchClose"))}"')
    s = tek(s, 'id="secMenu" role="menu" aria-label="Bölümler"', f'id="secMenu" role="menu" aria-label="{esc(t("sections"))}"')
    s = tek(s, '<span class="lcode" id="lcode" aria-hidden="true">TR</span>', f'<span class="lcode" id="lcode" aria-hidden="true">{l.upper()}</span>')
    for i, (eski) in enumerate(YASAL["tr"]):
        s = tek(s, f'data-legal="{i}" href="{eski}"', f'data-legal="{i}" href="{YASAL[l][i]}"')
    for k, v in ev.items():
        s = v(s)
    return s


# ---------------------------------------------------------------- ana akış
def main():
    og_yok = "--og-yok" in sys.argv
    src = (ROOT / "site.src.html").read_text(encoding="utf-8")
    veri, sorunlar, eksik_test, bilgi = veriyi_yukle(ROOT)
    for s in sorunlar: print("  ⚠", s)
    hik = {h["id"]: h for h in veri["hikayeler"]}
    cev = veri["ceviri"]

    if DIST.exists(): shutil.rmtree(DIST)
    DIST.mkdir()

    # 1) Ortak dosyalar: yazı tipleri, CSS, JS
    css, shell, js = kaynagi_bol(src)
    css, fontlar = fontlari_cikar(css)
    for lis in sorted((ROOT / "fontlar-lisans").glob("*")):
        yaz(f"assets/fonts/{lis.name}", lis.read_bytes())
    css_ad = f"assets/site.{ozet_hash(css)}.css"; yaz(css_ad, css)
    js_ad = f"assets/app.{ozet_hash(js)}.js"; yaz(js_ad, js)
    for m in re.finditer(r"--c-([a-z]+):(#[0-9A-Fa-f]{6})", css.split("@media")[0]):
        KAT_RENK.setdefault(m.group(1), m.group(2))
    font = {re.sub(r"\.[0-9a-f]{10}\.woff2$", "", ad): ad for ad, _ in fontlar}
    C = Ceviri(js)

    # 2) Uygulamanın kendi fonksiyonlarıyla HTML parçaları
    print("Sayfa parçaları üretiliyor (Chromium)…")
    on = on_uret(shell, js, veri, "")
    ids = on["ids"]
    yayin, degisim = tarihler(veri, bilgi)

    # 3) Veri dosyaları
    tests = veri["testler"]
    files = {l: {} for l in DILLER}
    def govde_yaz(l, hid, govde):
        metin = jdump(govde); hs = ozet_hash(metin, 8)
        yaz(f"assets/data/{l}/{hid}.{hs}.json", metin); files[l][hid] = hs
    for h in veri["hikayeler"]:
        g = {f: h.get(f) for f in GOVDE}
        if h["id"] in tests: g["test"] = tests[h["id"]]
        govde_yaz("tr", h["id"], g)
        for l in DILLER[1:]:
            c = cev.get(l, {}).get(h["id"])
            if not c: continue
            g = {f: (c[f] if (f in c and c[f] != "") else h.get(f)) for f in GOVDE}
            base = tests.get(h["id"])
            if base:
                ct = c.get("test")
                g["test"] = [{**q, **ct[i], "dogru": q["dogru"]} for i, q in enumerate(base)] if ct else base
            govde_yaz(l, h["id"], g)
    dizin = {"kategoriler": veri["kategoriler"], "ataturkIlgili": veri["ataturkIlgili"], "files": files, "hikayeler": []}
    for h in veri["hikayeler"]:
        o = {k: h[k] for k in ["id", "kategori", "altBolum", "yil", "donem", "sahne"] if k in h}
        o.update({k: h.get(k) for k in LISTE})
        o["dk"] = on["dk"]["tr"][h["id"]]
        o["diller"] = [l for l in DILLER[1:] if h["id"] in cev.get(l, {})]
        dizin["hikayeler"].append(o)
    metin = jdump(dizin); idx_ad = f"/assets/data/index.{ozet_hash(metin)}.json"; yaz(idx_ad[1:], metin)
    ov_ad, ara_ad = {}, {}
    for l in DILLER[1:]:
        ov = {}
        for hid, c in cev.get(l, {}).items():
            o = {k: c[k] for k in LISTE if k in c}; o["dk"] = on["dk"][l][hid]; ov[hid] = o
        metin = jdump(ov); ov_ad[l] = f"/assets/data/index-{l}.{ozet_hash(metin)}.json"; yaz(ov_ad[l][1:], metin)
    for l in DILLER:
        metin = jdump(on["words"][l]); ara_ad[l] = f"/assets/data/ara-{l}.{ozet_hash(metin)}.json"; yaz(ara_ad[l][1:], metin)

    # 4) Sayfalar
    def url(l, hid=None):
        return KOK + ("/" if l == "tr" else f"/{l}/") + (f"h/{hid}/" if hid else "")

    def head(l, baslik, aciklama, kanonik, alternatif, og_resim, og_tip, ld, ek=""):
        alt = "".join(f'\n<link rel="alternate" hreflang="{a}" href="{u}">' for a, u in alternatif)
        loc_alt = "".join(f'\n<meta property="og:locale:alternate" content="{OG_LOCALE[a]}">' for a, _ in alternatif if a not in ("x-default", l))
        on_yukle = [font["noto-naskh-arabic-400-arabic"]] if l == "ar" else [font["literata-latin"]] + ([font["literata-latin-ext"]] if l == "tr" else [])
        pre = "".join(f'\n<link rel="preload" href="/assets/fonts/{f}" as="font" type="font/woff2" crossorigin>' for f in on_yukle)
        if l == "tr":   # Türkçe adreste: eski #h- bağlantısı ya da dil seçiciyle seçilmiş dil varsa o dildeki adrese geç
            yon = ("(function(){var m=location.hash.match(/^#h-([a-z0-9-]+)$/);if(m){location.replace('/h/'+m[1]+'/');return}"
                   "var L=null;try{L=JSON.parse(localStorage.getItem('zi-dil'))}catch(e){}"
                   "if(L&&L!=='tr'){var a=document.querySelector('link[rel=alternate][hreflang=\"'+L+'\"]');"
                   "if(a)location.replace(new URL(a.href).pathname+location.search+location.hash)}})();")
        else:
            yon = ("(function(){var m=location.hash.match(/^#h-([a-z0-9-]+)$/);if(m){location.replace('/h/'+m[1]+'/');return}"
                   f"try{{sessionStorage.setItem('zi-dil-s','{l}')}}catch(e){{}}}})();")
        return f"""<!DOCTYPE html>
<html lang="{l}" dir="{"rtl" if l == "ar" else "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(baslik)}</title>
<meta name="description" content="{esc(aciklama)}">
<link rel="canonical" href="{kanonik}">{alt}
<meta property="og:site_name" content="Zamanname">
<meta property="og:type" content="{og_tip}">
<meta property="og:title" content="{esc(baslik)}">
<meta property="og:description" content="{esc(aciklama)}">
<meta property="og:url" content="{kanonik}">
<meta property="og:image" content="{og_resim}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{esc(baslik)}">
<meta property="og:locale" content="{OG_LOCALE[l]}">{loc_alt}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(baslik)}">
<meta name="twitter:description" content="{esc(aciklama)}">
<meta name="twitter:image" content="{og_resim}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">{pre}
<link rel="stylesheet" href="/{css_ad}">
<script>{yon}</script>
<script type="application/ld+json">{jdump(ld).replace("</", "<\\/")}</script>{ek}
</head>
<body>
"""

    def ayar(l):
        return jdump({"dil": l, "idx": idx_ad, "ov": ov_ad, "ara": ara_ad})

    def son(l, govde):
        return f"{govde}\n<script>window.__ZN={ayar(l)};</script>\n<script src=\"/{js_ad}\"></script>\n</body>\n</html>\n"

    def kisalt(s, n=160):
        s = re.sub(r"\s+", " ", str(s or "")).strip()
        if len(s) <= n: return s
        k = s[:n - 1].rsplit(" ", 1)[0].rstrip(",;:–-")
        return k + "…"

    sayfa_listesi = []   # (yol, [(dil, url)], lastmod)
    bugun = datetime.date.today().isoformat()
    og_isler = []
    # Ana sayfalar
    ana_alt = [(l, url(l)) for l in DILLER] + [("x-default", url("tr"))]
    for l in DILLER:
        hp = on["home"][l]
        baslik = f"Zamanname · {C.t(l, 'brandTag')}"
        aciklama = C.t(l, "heroP")
        og = f"{KOK}/og/{'' if l == 'tr' else l + '/'}zamanname.png"
        ld = {"@context": "https://schema.org", "@graph": [
            {"@type": "WebSite", "@id": url(l) + "#site", "name": "Zamanname", "url": url(l), "inLanguage": l,
             "description": aciklama, "publisher": YAYINCI}]}
        def doldur(s, hp=hp):
            for k in ["stats", "ribbon", "chips"]:
                kal = {"stats": '<div class="stats" id="stats"></div>', "ribbon": '<div class="ribbon" id="ribbon"></div>',
                       "chips": '<div class="chips" id="chips" role="group"'}[k]
                if k == "chips":
                    s = re.sub(r'(<div class="chips" id="chips" role="group" aria-label="[^"]*")></div>',
                               lambda m: f'{m.group(1)} data-ssr="{hp["chips"]["h"]}">{hp["chips"]["html"]}</div>', s, count=1)
                else:
                    s = tek(s, kal, kal.replace("></div>", f' data-ssr="{hp[k]["h"]}">{hp[k]["html"]}</div>'))
            s = tek(s, '<div id="shelves"></div>', f'<div id="shelves">{hp["shelves"]["html"]}</div>')
            s = tek(s, '<p class="hero-short" id="heroShort"></p>', f'<p class="hero-short" id="heroShort">{esc(hp["heroShort"])}</p>')
            if hp["trnote"]:
                s = tek(s, '<p class="trnote" id="trnote" hidden></p>', f'<p class="trnote" id="trnote">{esc(hp["trnote"])}</p>')
            return s
        govde = kabuk(shell, C, l, {"doldur": doldur})
        assert 'data-ssr="' in govde and "<option" in govde
        yol = "index.html" if l == "tr" else f"{l}/index.html"
        yaz(yol, head(l, baslik, aciklama, url(l), ana_alt, og, "website", ld) + son(l, govde))
        sayfa_listesi.append((yol, ana_alt, bugun))
        og_isler.append((f"og/{'' if l == 'tr' else l + '/'}zamanname.png",
                         og_html(on["scene_ana"], "Zamanname", "", C.t(l, "brandTag"), "#fff8e8", l, ana=True,
                                 alt=re.sub(r"<[^>]+>", "", C.t(l, "heroH")))))
    # Hikâye sayfaları
    for l in DILLER:
        for hid, st in on["story"][l].items():
            h = hik[hid]
            diller = ["tr"] + [x for x in DILLER[1:] if hid in cev.get(x, {})]
            alt = [(x, url(x, hid)) for x in diller] + [("x-default", url("tr", hid))]
            kanonik = url(l, hid)
            baslik = f"{st['baslik']} | Zamanname"
            aciklama = kisalt(st["ozet"])
            og = f"{KOK}/og/{'' if l == 'tr' else l + '/'}{hid}.png"
            tarih_d = degisim.get((l, hid), bugun)
            ld = {"@context": "https://schema.org", "@graph": [
                {"@type": "Article", "@id": kanonik + "#makale", "headline": st["baslik"][:110], "description": st["ozet"],
                 "image": [og], "inLanguage": l, "url": kanonik, "mainEntityOfPage": kanonik,
                 "articleSection": st["cat"], "datePublished": yayin.get(hid, bugun), "dateModified": tarih_d,
                 "author": {"@type": "Organization", "name": "Zamanname", "url": url(l)},
                 "publisher": YAYINCI, "isAccessibleForFree": True},
                {"@type": "BreadcrumbList", "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Zamanname", "item": url(l)},
                    {"@type": "ListItem", "position": 2, "name": st["baslik"], "item": kanonik}]}]}
            def doldur(s, st=st):
                s = tek(s, '<div id="home">', '<div id="home" hidden>')
                s = tek(s, '<div id="reader" hidden></div>', f'<div id="reader" data-ssr="{st["h"]}">{st["html"]}</div>')
                s = tek(s, '<div class="progress" id="progress" hidden></div>', '<div class="progress" id="progress"></div>')
                return s
            govde = kabuk(shell, C, l, {"doldur": doldur})
            yol = (f"h/{hid}/index.html" if l == "tr" else f"{l}/h/{hid}/index.html")
            yaz(yol, head(l, baslik, aciklama, kanonik, alt, og, "article", ld,
                          ek=f'\n<meta property="article:section" content="{esc(st["cat"])}">\n<meta property="article:published_time" content="{yayin.get(hid, bugun)}">\n<meta property="article:modified_time" content="{tarih_d}">') + son(l, govde))
            sayfa_listesi.append((yol, alt, tarih_d))
            renk = KAT_RENK.get(h["kategori"], "#fff8e8")
            og_isler.append((f"og/{'' if l == 'tr' else l + '/'}{hid}.png",
                             og_html(on["scene"][hid], st["baslik"], st["year"], f"{st['cat']} · {st['era']}", renk, l)))

    # 5) 404
    harita = {h["id"]: "".join(x[0] for x in DILLER[1:] if h["id"] in cev.get(x, {})) for h in veri["hikayeler"]}
    yaz("404.html", sayfa_404(css_ad, font, harita, C))

    # 6) Diğer dosyalar
    yaz("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {KOK}/sitemap.xml\n")
    yaz("CNAME", "zamanname.com\n")
    yaz(".nojekyll", "")
    yaz("favicon.svg", FAVICON)

    # 7) statik/ → dist/ (olduğu gibi)
    statik = ROOT / "statik"
    cakisma = []
    if statik.is_dir():
        for p in statik.rglob("*"):
            if p.is_file():
                hedef = DIST / p.relative_to(statik)
                if hedef.exists(): cakisma.append(str(p.relative_to(statik)))
        shutil.copytree(statik, DIST, dirs_exist_ok=True)
        print(f"statik/ kopyalandı ({sum(1 for p in statik.rglob('*') if p.is_file())} dosya)")
    else:
        print("statik/ klasörü yok; yasal sayfalar atlandı")
    for c in cakisma: print("  ⚠ statik/ şu üretilmiş dosyanın üstüne yazdı:", c)
    for i in range(3):
        var = [(l, KOK + YASAL[l][i]) for l in DILLER if (DIST / YASAL[l][i].strip("/") / "index.html").is_file()]
        if not var: continue
        alt = var + ([("x-default", KOK + YASAL["tr"][i])] if any(l == "tr" for l, _ in var) else [])
        for l, u in var:
            yol = YASAL[l][i].strip("/") + "/index.html"
            mt = datetime.date.fromtimestamp((DIST / yol).stat().st_mtime).isoformat()
            sayfa_listesi.append((yol, alt, mt))

    # 8) sitemap.xml
    satir = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for yol, alt, mt in sayfa_listesi:
        loc = KOK + "/" + yol[:-len("index.html")]
        satir.append(f"<url><loc>{esc(loc)}</loc><lastmod>{mt}</lastmod>" +
                     "".join(f'<xhtml:link rel="alternate" hreflang="{a}" href="{esc(u)}"/>' for a, u in alt) + "</url>")
    satir.append("</urlset>")
    yaz("sitemap.xml", "\n".join(satir) + "\n")

    # 8b) AdSense: site doğrulama kodu + ads.txt
    #     Kod, Atatürk hikâyeleri dışındaki her sayfanın <head>'ine eklenir. Bu kod tek başına reklam göstermez;
    #     AdSense panelinde "Otomatik reklamlar" KAPALI tutulmalıdır (reklamlar yalnızca sitedeki iki ayrılmış alanda çıkar).
    if ADSENSE_PUB:
        ata = {h["id"] for h in veri["hikayeler"] if h.get("kategori") == "ataturk"} | set(veri.get("ataturkIlgili", []))
        etiket = (f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-{ADSENSE_PUB}" '
                  'crossorigin="anonymous"></script>')
        eklenen = atlanan = 0
        for p in DIST.rglob("*.html"):
            parca = p.relative_to(DIST).parts
            if "h" in parca and parca[parca.index("h") + 1:parca.index("h") + 2] and parca[parca.index("h") + 1] in ata:
                atlanan += 1; continue
            s = p.read_text(encoding="utf-8")
            if "adsbygoogle.js" in s or "</head>" not in s: continue
            p.write_text(s.replace("</head>", etiket + "</head>", 1), encoding="utf-8"); eklenen += 1
        yaz("ads.txt", f"google.com, {ADSENSE_PUB}, DIRECT, f08c47fec0942fa0\n")
        print(f"AdSense kodu: {eklenen} sayfaya eklendi, {atlanan} Atatürk sayfası atlandı; ads.txt yazıldı")

    # 9) Paylaşım görselleri
    if og_yok:
        print("Paylaşım görselleri atlandı (--og-yok)")
    else:
        font_css = "\n".join(re.findall(r"@font-face\{[^}]*\}", css)).replace("url(fonts/", "url(" + (DIST / "assets" / "fonts").as_uri() + "/")
        n, yeni = og_uret(og_isler, font_css)
        og_boyut = sum(p.stat().st_size for p in (DIST / "og").rglob("*.png"))
        print(f"Paylaşım görseli: {n} PNG ({yeni} yeni çizildi), toplam {og_boyut/1024/1024:.1f} MB")

    # Özet
    dosyalar = [p for p in DIST.rglob("*") if p.is_file()]
    toplam = sum(p.stat().st_size for p in dosyalar)
    print(f"{len(veri['hikayeler'])} hikâye; sayfa: " + ", ".join(f"{l} {len(on['story'][l])}" for l in DILLER) + " (+4 ana sayfa, 404)")
    print(f"sitemap: {len(sayfa_listesi)} adres")
    print(f"dist/: {len(dosyalar)} dosya, {toplam/1024/1024:.1f} MB")


FAVICON = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1D1914"/><text x="32" y="46" text-anchor="middle" font-family="Georgia,serif" font-size="42" font-weight="700" fill="#E8864A">Z</text></svg>
"""


def sayfa_404(css_ad, font, harita, C):
    metin = {l: {"t": {"tr": "Sayfa bulunamadı", "en": "Page not found", "de": "Seite nicht gefunden", "ar": "الصفحة غير موجودة"}[l],
                 "p": {"tr": "Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.",
                       "en": "The page you are looking for may have moved or may never have existed.",
                       "de": "Die gesuchte Seite wurde vielleicht verschoben oder hat nie existiert.",
                       "ar": "ربما نُقلت الصفحة التي تبحث عنها أو لم تكن موجودة أصلًا."}[l],
                 "a": {"tr": "Ana sayfaya dön", "en": "Back to the home page", "de": "Zur Startseite", "ar": "العودة إلى الصفحة الرئيسية"}[l],
                 "g": {"tr": "Yönlendiriliyorsun…", "en": "Redirecting…", "de": "Weiterleitung …", "ar": "جارٍ التحويل…"}[l],
                 "b": C.t(l, "brandTag")} for l in DILLER}
    js = """(function(){var IDS=__IDS__,T=__T__;
var tr="çğıöşüâîûÇĞİÖŞÜÂÎÛ",en="cgiosuaiuCGIOSUAIU";
function slug(s){s=String(s||"");var o="";for(var i=0;i<s.length;i++){var k=tr.indexOf(s[i]);o+=k<0?s[i]:en[k]}return o.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
var p;try{p=decodeURIComponent(location.pathname)}catch(e){p=location.pathname}
var lm=p.match(/^\\/(en|de|ar|tr)(\\/|$)/),L=lm&&lm[1]!=="tr"?lm[1]:"tr";
function url(id){var a=IDS[id];return (L!=="tr"&&a.indexOf(L[0])>=0?"/"+L+"/":"/")+"h/"+id+"/"}
function find(seg){seg=slug(String(seg).replace(/\\.html?$/,"").replace(/^h-/,""));if(!seg||seg.length<4)return null;if(IDS[seg]!=null)return seg;if(seg.length<8)return null;
  var c=Object.keys(IDS).filter(function(i){return i.indexOf(seg)===0||seg.indexOf(i)===0});return c.length===1?c[0]:null}
var cand=[],hm=location.hash.match(/#h-([^&]+)/);if(hm)cand.push(hm[1]);
p.split("/").filter(Boolean).reverse().forEach(function(s){cand.push(s)});
for(var i=0;i<cand.length;i++){var id=find(cand[i]);if(id){document.getElementById("yon").hidden=false;location.replace(url(id));return}}
var x=T[L];document.documentElement.lang=L;document.documentElement.dir=L==="ar"?"rtl":"ltr";
document.getElementById("t").textContent=x.t;document.getElementById("p").textContent=x.p;var a=document.getElementById("a");a.textContent=x.a;a.href=L==="tr"?"/":"/"+L+"/";
document.getElementById("b").textContent=x.b;document.getElementById("yon").textContent=x.g;document.title=x.t+" · Zamanname"})();"""
    js = js.replace("__IDS__", jdump(harita)).replace("__T__", jdump(metin))
    m = metin["tr"]
    return f"""<!DOCTYPE html>
<html lang="tr" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>{m["t"]} · Zamanname</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/{css_ad}">
</head>
<body>
<div class="wrap">
  <header class="top"><a class="brand" href="/"><b>Zamanname</b><span class="label" id="b">{esc(m["b"])}</span></a></header>
  <section class="hero" style="grid-template-columns:minmax(0,1fr)">
    <h1 id="t">{m["t"]}</h1>
    <div><p id="p" style="max-width:52ch">{m["p"]}</p>
    <p class="label" id="yon" style="color:var(--muted);margin-top:14px" hidden>{m["g"]}</p>
    <p style="margin-top:26px"><a class="tbtn" id="a" href="/">{m["a"]}</a></p></div>
  </section>
  <footer><span>Zamanname</span><span><a href="/">Türkçe</a> · <a href="/en/">English</a> · <a href="/de/">Deutsch</a> · <a href="/ar/">العربية</a></span></footer>
</div>
<script>{js}</script>
</body>
</html>
"""


if __name__ == "__main__":
    main()
