#!/usr/bin/env python3
"""Adım 3 doğrulaması (Playwright/Chromium). Önce sunucuyu açın: python3 kontrol/adim3/sunucu.py 8765
Kullanım: python3 kontrol/adim3/dogrula.py [--hepsi]   (--hepsi: 193 hikâye sayfasının hepsini tek tek dener)"""
import json, re, sys, pathlib, urllib.request
from playwright.sync_api import sync_playwright

B = "http://localhost:8765"
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = pathlib.Path(__file__).resolve().parent
DIST = ROOT / "dist"
idx = json.loads(next((DIST / "assets/data").glob("index.*.json")).read_text(encoding="utf-8"))
H = {h["id"]: h for h in idx["hikayeler"]}
ATA = [h["id"] for h in idx["hikayeler"] if h["kategori"] == "ataturk"]
ATA_EXTRA = [i for i in idx["ataturkIlgili"] if H[i]["kategori"] != "ataturk"]
NORMAL = "malazgirt-meydan-muharebesi-1071"
EN_ID = next(h["id"] for h in idx["hikayeler"] if "en" in h["diller"] and h["kategori"] != "ataturk")
AR_ID = next(h["id"] for h in idx["hikayeler"] if "ar" in h["diller"] and h["kategori"] != "ataturk")
TR_ONLY = next(h["id"] for h in idx["hikayeler"] if not h["diller"])
sonuc = []
def kayit(ad, ok, ayr=""):
    sonuc.append((ad, ok, ayr)); print(("✓" if ok else "✗"), ad, ("— " + str(ayr) if ayr else ""))

def http(u):
    try:
        r = urllib.request.urlopen(B + u); return r.status, r.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8")

def govde(l, hid):
    f = idx["files"][l][hid]
    return json.loads((DIST / f"assets/data/{l}/{hid}.{f}.json").read_text(encoding="utf-8"))

# ---------- 1) JS kapalıyken tam metin HTML'de (curl karşılığı: düz HTTP isteği) ----------
for l, hid in [("tr", NORMAL), ("en", EN_ID), ("ar", AR_ID), ("tr", TR_ONLY)]:
    u = ("/" if l == "tr" else f"/{l}/") + f"h/{hid}/"
    st, ht = http(u)
    g = govde(l, hid)
    paras = [p.strip() for b in g["bolumler"] for p in b["metin"].split("\n\n") if p.strip()]
    import html as _h
    jsesc = lambda x: x.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")
    bulunan = sum(1 for p in paras if jsesc(p) in ht)
    kayit(f"JS'siz tam metin {u}", st == 200 and bulunan == len(paras), f"{bulunan}/{len(paras)} paragraf, HTTP {st}")

errors = []
beklenen404 = []   # yalnızca 404 sayfasının kendi belgesi (beklenen)
def bagla(pg, etiket):
    pg.on("console", lambda m: (beklenen404 if (m.type == "error" and "status of 404" in m.text and m.location.get("url", "") == pg.url) else errors).append((etiket, m.type, m.text, m.location.get("url", ""))) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errors.append((etiket, "pageerror", str(e))))

with sync_playwright() as p:
    b = p.chromium.launch()
    def yeni(w=1280, h=900, **kw):
        ctx = b.new_context(viewport={"width": w, "height": h}, **kw); pg = ctx.new_page(); return ctx, pg

    # ---------- 2) Ana sayfa ----------
    ctx, pg = yeni(); bagla(pg, "ana")
    pg.goto(B + "/"); pg.wait_for_function("document.querySelectorAll('#shelves .card svg').length>0")
    kayit("Ana sayfa açılıyor", pg.locator("#shelves .card").count() == len(H) and pg.title().startswith("Zamanname"),
          f"{pg.locator('#shelves .card').count()} kart, başlık: {pg.title()}")
    pg.wait_for_timeout(700)
    pg.screenshot(path=str(OUT / "ana-sayfa.png"))
    # Arama (gövde kelimesi: yalnızca hikâye metninde geçen bir kelimeyle)
    g = govde("tr", NORMAL); kelime = None
    for w in re.findall(r"[A-Za-zÇĞİÖŞÜçğıöşü]{9,}", " ".join(b2["metin"] for b2 in g["bolumler"])):
        if sum(1 for hh in idx["hikayeler"] if w.lower() in json.dumps(hh, ensure_ascii=False).lower()) == 0:
            kelime = w; break
    pg.fill("#q", kelime); pg.wait_for_timeout(900)
    ilk = pg.locator("#shelves .card h3").first.inner_text() if pg.locator("#shelves .card").count() else ""
    kayit("Arama hikâye metnini de tarıyor (ara-tr.json)", pg.locator("#shelves .card").count() >= 1, f"'{kelime}' → {pg.locator('#shelves .card').count()} sonuç, ilk: {ilk[:40]}")
    pg.fill("#q", ""); pg.wait_for_timeout(300)
    # Rastgele hikâye
    pg.click("#rnd"); pg.wait_for_function("location.pathname.startsWith('/h/')")
    pg.wait_for_selector("#reader h1")
    kayit("Rastgele hikâye", "/h/" in pg.url, pg.url.replace(B, ""))
    # Bölümler menüsü (eski Atatürk düğmesinin yerine): hikâye sayfasından Atatürk seçilince ana sayfa Atatürk filtresiyle açılır
    pg.click("#secBtn"); pg.click('#secMenu a[data-k="ataturk"]'); pg.wait_for_timeout(800)
    kayit("Bölümler menüsü: Atatürk seçilince ana sayfaya dönüp filtreyi uyguluyor", pg.url.rstrip("/") == B and pg.evaluate("document.getElementById('ataturk').getBoundingClientRect().top<200&&document.querySelector('#chips [aria-pressed=\"true\"]').dataset.k==='ataturk'"), pg.url.replace(B, ""))
    ctx.close()

    # ---------- 3) Hikâye: test, ilgili hikâyeler, dil değiştirme, klavye ----------
    ctx, pg = yeni(); bagla(pg, "hikaye")
    pg.goto(B + f"/h/{NORMAL}/"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
    pg.evaluate("window.__ayniSayfa=1")
    pg.screenshot(path=str(OUT / "hikaye.png"))
    qs = pg.locator("#quiz .q").count()
    for k in range(qs): pg.locator(f"#quiz .q >> nth={k}").locator(".opt").first.click()
    skor = pg.inner_text("#score")
    kayit("Test çalışıyor", qs > 0 and bool(skor) and pg.locator("#quiz .why:not([hidden])").count() == qs, f"{qs} soru, sonuç: {skor}")
    kayit("Okundu işareti (test bitince)", NORMAL in pg.evaluate("localStorage.getItem('zi-okunan')||''"))
    pg.click("#fsUp"); fs = pg.evaluate("getComputedStyle(document.querySelector('#reader article')).getPropertyValue('--rs')")
    kayit("Yazı boyutu düğmesi", fs.strip() == "1.1", f"--rs={fs}")
    rel = pg.locator(".rel").count(); hedef = pg.locator(".rel:visible").first.get_attribute("href")
    pg.locator(".rel:visible").first.click(); pg.wait_for_function(f"location.pathname=='{hedef}'"); pg.wait_for_timeout(500)
    kayit("İlgili hikâyeler + sayfa içi geçiş (pushState, yeniden yükleme yok)", rel == 3 and pg.evaluate("window.__ayniSayfa===1") and pg.locator("#reader h1").is_visible(),
          f"{rel} öneri → {hedef}")
    pg.go_back(); pg.wait_for_function(f"location.pathname=='/h/{NORMAL}/'"); pg.wait_for_timeout(500)
    kayit("Geri tuşu önceki hikâyeyi açıyor", H[NORMAL]["baslik"] == pg.inner_text("#reader h1"), pg.inner_text("#reader h1"))
    i = [h["id"] for h in sorted(idx["hikayeler"], key=lambda x: x["yil"])].index(NORMAL)
    sirali = [h["id"] for h in sorted(idx["hikayeler"], key=lambda x: x["yil"])]
    pg.keyboard.press("ArrowRight"); pg.wait_for_function(f"location.pathname=='/h/{sirali[i+1]}/'")
    kayit("Klavye → sonraki hikâye", True, pg.url.replace(B, ""))
    pg.keyboard.press("ArrowLeft"); pg.wait_for_function(f"location.pathname=='/h/{NORMAL}/'")
    pg.keyboard.press("Escape"); pg.wait_for_function("location.pathname=='/'")
    kayit("Klavye Esc → ana sayfa", pg.locator("#home").is_visible())
    pg.keyboard.press("/"); kayit("Klavye / → arama kutusu", pg.evaluate("document.activeElement.id") == "q")
    # Dil değiştirme
    pg.goto(B + f"/h/{EN_ID}/"); pg.wait_for_selector("#reader h1")
    pg.select_option("#lang", "en"); pg.wait_for_function(f"location.pathname=='/en/h/{EN_ID}/'"); pg.wait_for_selector("#reader h1")
    kayit("Dil seçici → /en/ adresi", pg.evaluate("document.documentElement.lang") == "en", f"{pg.url.replace(B,'')} | {pg.inner_text('#reader h1')[:50]}")
    pg.select_option("#lang", "tr"); pg.wait_for_function(f"location.pathname=='/h/{EN_ID}/'")
    kayit("Dil seçici → Türkçeye dönüş", pg.evaluate("document.documentElement.lang") == "tr")
    ctx.close()

    # ---------- 4) /en/h/<id>/ İngilizce açılıyor; çevirisiz hikâyeye geçince Türkçe adres + not ----------
    ctx, pg = yeni(); bagla(pg, "en")
    pg.goto(B + f"/en/h/{EN_ID}/"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
    en_baslik = json.loads(next((DIST / "assets/data").glob("index-en.*.json")).read_text(encoding="utf-8"))[EN_ID]["baslik"]
    kayit("/en/h/<id>/ İngilizce", pg.inner_text("#reader h1") == en_baslik and pg.evaluate("document.documentElement.lang") == "en" and pg.text_content("#back").startswith("←"),
          f"{EN_ID}: {pg.inner_text('#reader h1')[:50]}")
    pg.goto(B + "/en/"); pg.wait_for_selector("#shelves .card svg")
    pg.locator(f'#shelves a.card[href="/h/{TR_ONLY}/"]').first.click(); pg.wait_for_function(f"location.pathname=='/h/{TR_ONLY}/'"); pg.wait_for_selector("#reader h1")
    note = pg.locator("#reader .trnote").inner_text() if pg.locator("#reader .trnote").count() else ""
    kayit("Çevirisi olmayan hikâye: Türkçe adres + İngilizce not", "Turkish only" in note and pg.text_content("#back").startswith("← All"), f"{pg.url.replace(B,'')} | not: {note}")
    pg.reload(); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
    kayit("…sayfa yenilenince de not kalıyor (oturum dili)", pg.locator("#reader .trnote").count() == 1)
    pg.goto(B + f"/h/{EN_ID}/"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
    kayit("İngilizce gezildikten sonra çevirisi olan Türkçe adres Türkçe kalıyor (yalnızca açık seçim yönlendirir)",
          pg.url == B + f"/h/{EN_ID}/" and pg.evaluate("document.documentElement.lang") == "tr" and pg.locator("#reader .trnote").count() == 0, pg.url.replace(B, ""))
    ctx.close()

    # ---------- 5) Arapça RTL ----------
    ctx, pg = yeni(); bagla(pg, "ar")
    pg.goto(B + f"/ar/h/{AR_ID}/"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr"); pg.wait_for_timeout(500)
    d = pg.evaluate("""()=>{const a=document.querySelector('#reader article');const h=document.querySelector('#reader h1').getBoundingClientRect();
      return {dir:document.documentElement.dir,lang:document.documentElement.lang,adir:getComputedStyle(a).direction,align:getComputedStyle(a.querySelector('p')).textAlign,
      font:document.fonts.check('16px "Noto Naskh Arabic"','ب'),h1right:Math.round(innerWidth-h.right),h1left:Math.round(h.left),sw:document.documentElement.scrollWidth,cw:innerWidth}}""")
    kayit("Arapça sayfa sağdan sola", d["dir"] == "rtl" and d["adir"] == "rtl" and d["h1right"] < d["h1left"] and d["sw"] <= d["cw"], d)
    pg.screenshot(path=str(OUT / "arapca-hikaye.png"))
    pg.goto(B + "/ar/"); pg.wait_for_selector("#shelves .card svg"); pg.wait_for_timeout(500)
    pg.screenshot(path=str(OUT / "arapca-ana.png"))
    ctx.close()

    # ---------- 6) Eski #h- adresleri ----------
    ctx, pg = yeni(); bagla(pg, "eski")
    pg.goto(B + f"/#h-{NORMAL}"); pg.wait_for_function(f"location.pathname=='/h/{NORMAL}/'"); pg.wait_for_selector("#reader h1")
    kayit("Eski /#h-<id> → /h/<id>/", True, pg.url.replace(B, ""))
    pg.evaluate("localStorage.setItem('zi-dil',JSON.stringify('en'))")
    pg.goto(B + f"/#h-{EN_ID}"); pg.wait_for_function(f"location.pathname=='/en/h/{EN_ID}/'")
    kayit("Eski adres + kayıtlı dil İngilizce → /en/h/<id>/", True, pg.url.replace(B, ""))
    pg.goto(B + "/"); pg.wait_for_function("location.pathname=='/en/'")
    kayit("Kayıtlı dil İngilizce: / → /en/", True)
    ctx.close()

    # ---------- 7) 404 ----------
    ctx, pg = yeni(); bagla(pg, "404")
    r = pg.goto(B + "/boyle-bir-sayfa-yok/"); pg.wait_for_timeout(300)
    kayit("404 sayfası", r.status == 404 and pg.locator('a#a[href="/"]').count() == 1, f"HTTP {r.status}, metin: {pg.inner_text('#t')}")
    r = pg.goto(B + "/en/nothing-here/"); pg.wait_for_timeout(300)
    kayit("404 (İngilizce yol)", pg.inner_text("#t") == "Page not found" and pg.get_attribute("#a", "href") == "/en/")
    for eski, beklenen in [(f"/{NORMAL[:-5]}/", f"/h/{NORMAL}/"), (f"/h-{NORMAL}", f"/h/{NORMAL}/"),
                           (f"/en/h/{TR_ONLY}/", f"/h/{TR_ONLY}/"), (f"/hikaye/{EN_ID}/", f"/h/{EN_ID}/"),
                           (f"/en/hikaye/{EN_ID}", f"/en/h/{EN_ID}/")]:
        pg.goto(B + eski)
        try: pg.wait_for_function(f"location.pathname=='{beklenen}'", timeout=4000); ok = True
        except Exception: ok = False
        kayit(f"404 yönlendirme {eski}", ok, pg.url.replace(B, ""))
    ctx.close()

    # ---------- 8) 390 px: yatay kaydırma yok + mobil görüntüler ----------
    ctx, pg = yeni(390, 844, device_scale_factor=2, is_mobile=True, has_touch=True); bagla(pg, "mobil")
    tasan = {}
    for u in ["/", "/en/", "/ar/", f"/h/{NORMAL}/", f"/ar/h/{AR_ID}/", f"/de/h/{next(h['id'] for h in idx['hikayeler'] if 'de' in h['diller'])}/", "/boyle-bir-sayfa-yok/"]:
        pg.goto(B + u); pg.wait_for_timeout(900)
        sw = pg.evaluate("Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)")
        tasan[u] = sw
        if u == "/": pg.screenshot(path=str(OUT / "mobil-ana.png"))
        if u == f"/h/{NORMAL}/": pg.screenshot(path=str(OUT / "mobil-hikaye.png"))
        if u.startswith("/ar/h/"): pg.screenshot(path=str(OUT / "mobil-arapca-hikaye.png"))
    kayit("390 px'te yatay kaydırma yok", all(v <= 390 for v in tasan.values()), tasan)
    ctx.close()

    # ---------- 9) Reklam önizlemesi: Atatürk, test, ana sayfa ----------
    ctx, pg = yeni(); bagla(pg, "reklam")
    pg.goto(B + f"/h/{NORMAL}/?reklam=onizle"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
    n_normal = pg.locator(".ad-slot").count(); n_quiz = pg.locator("#quiz .ad-slot").count()
    pg.goto(B + f"/h/{ATA[0]}/?reklam=onizle"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
    n_ata = pg.locator(".ad-slot").count()
    n_ata_ext = 0
    for x in ATA_EXTRA:
        pg.goto(B + f"/h/{x}/?reklam=onizle"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr"); n_ata_ext += pg.locator(".ad-slot").count()
    pg.goto(B + f"/en/h/{ATA[0]}/?reklam=onizle"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr"); n_ata_en = pg.locator(".ad-slot").count()
    pg.goto(B + "/?reklam=onizle"); pg.wait_for_selector("#shelves .card svg"); n_home = pg.locator(".ad-slot").count()
    pg.goto(B + f"/h/{NORMAL}/"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr"); n_off = pg.locator(".ad-slot").count()
    kayit("Reklam önizlemesi açıkken normal hikâyede reklam yeri var", n_normal == 2, f"{n_normal} yer")
    kayit("Testin içinde reklam yok", n_quiz == 0)
    kayit("Atatürk hikâyesinde reklam yok (tr+en)", n_ata == 0 and n_ata_en == 0, ATA[0])
    kayit("Atatürk'le ilgili diğer hikâyelerde reklam yok", n_ata_ext == 0, f"{len(ATA_EXTRA)} hikâye")
    kayit("Ana sayfada reklam yok", n_home == 0)
    kayit("client boşken (önizleme kapalı) reklam yok", n_off == 0)
    ctx.close()

    # ---------- 10) Bütün hikâye sayfaları: hata yok, sunucu HTML'i JS çıktısıyla aynı ----------
    if "--hepsi" in sys.argv:
        ctx, pg = yeni(); bagla(pg, "tum")
        pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{window.__m=0;new MutationObserver(m=>window.__m+=m.length).observe(document.getElementById('reader'),{childList:true})})")
        uyumsuz, sayi = [], 0
        for l in ["tr", "en", "de", "ar"]:
            for hid in idx["files"][l]:
                pg.goto(B + ("/" if l == "tr" else f"/{l}/") + f"h/{hid}/")
                pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
                sayi += 1
                if pg.evaluate("window.__m"): uyumsuz.append(f"{l}/{hid}")
        kayit("Bütün hikâye sayfaları: JS sunucu HTML'ini yeniden çizmeden devralıyor", not uyumsuz, f"{sayi} sayfa, uyumsuz: {uyumsuz[:5]}")
        ctx.close()
        ctx, pg = yeni(390, 844, device_scale_factor=1, is_mobile=True); bagla(pg, "tum-mobil")
        tasan = []
        for l in ["tr", "en", "de", "ar"]:
            for hid in idx["files"][l]:
                pg.goto(B + ("/" if l == "tr" else f"/{l}/") + f"h/{hid}/"); pg.wait_for_function("!document.querySelector('#reader').dataset.ssr")
                sw = pg.evaluate("Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)")
                if sw > 390: tasan.append(f"{l}/{hid}:{sw}")
        kayit("Bütün hikâye sayfaları 390 px'te yatay kaydırmasız", not tasan, tasan[:8])
        ctx.close()

    # ---------- 11) Tek dosyalık önizleme (build.py → index.html) hâlâ çalışıyor ----------
    ctx, pg = yeni(); bagla(pg, "tekdosya")
    pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_selector("#shelves .card svg")
    pg.locator("#shelves .card").nth(3).click(); pg.wait_for_timeout(500)
    kayit("Tek dosyalık önizleme (index.html, #h- adresleri)", "#h-" in pg.url and pg.locator("#reader h1").is_visible(), pg.url.split("/")[-1][:60])
    pg.select_option("#lang", "de"); pg.wait_for_timeout(300)
    kayit("Tek dosya: dil değiştirme sayfa içinde", pg.evaluate("document.documentElement.lang") == "de")
    ctx.close()
    b.close()

kayit("Konsolda hata yok", not errors, (errors[:6] or "") + (f" (404 sayfalarının kendi belge durumu: {len(beklenen404)} kez, beklenen)" if beklenen404 else ""))
print(f"\n{sum(1 for s in sonuc if s[1])}/{len(sonuc)} denetim geçti")
(OUT / "dogrulama-sonuc.txt").write_text("\n".join(("GEÇTİ " if ok else "KALDI ") + ad + (" — " + str(a) if a else "") for ad, ok, a in sonuc) + "\n", encoding="utf-8")
