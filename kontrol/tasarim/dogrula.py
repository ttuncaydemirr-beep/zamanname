#!/usr/bin/env python3
"""Tasarım değişikliği doğrulaması (Playwright). Sunucu: python3 kontrol/adim3/sunucu.py <port>
Kullanım: python3 kontrol/tasarim/dogrula.py [port]   → sonuç: kontrol/tasarim/dogrulama-sonuc.txt"""
import re, json, re, sys, pathlib, urllib.request, datetime
from playwright.sync_api import sync_playwright

PORT = sys.argv[1] if len(sys.argv) > 1 else "8731"
B = f"http://localhost:{PORT}"
OUT = pathlib.Path(__file__).parent
ROOT = OUT.parents[1]
sys.path.insert(0, str(ROOT))
from zn_ortak import veriyi_yukle
VERI = veriyi_yukle(ROOT)[0]
HIK = {h["id"]: h for h in VERI["hikayeler"]}
NORMAL, ATA, AR_STORY = "gutenberg-matbaa-1455", "nutuk-1927", "istanbulun-fethi-1453"

satirlar, hatali = [], 0
def kontrol(ad, ok, ayrinti=""):
    global hatali
    if not ok: hatali += 1
    s = f"{'GEÇTİ ' if ok else 'KALDI '} {ad}" + (f"  ({ayrinti})" if ayrinti else "")
    print(s); satirlar.append(s)

def sayfa(b, w, tema="light", ls=None):
    ctx = b.new_context(viewport={"width": w, "height": 900 if w > 900 else 820}, color_scheme=tema)
    if ls is not None:
        ctx.add_init_script("(()=>{try{localStorage.clear();const o=%s;for(const k in o)localStorage.setItem(k,JSON.stringify(o[k]))}catch(e){}})()" % json.dumps(ls))
    pg = ctx.new_page(); pg._hatalar = []
    pg.on("pageerror", lambda e: pg._hatalar.append(str(e)))
    pg.on("console", lambda m: pg._hatalar.append(m.text) if m.type == "error" and "googlesyndication" not in m.text and "ERR_" not in m.text else None)
    return ctx, pg

def git(pg, yol, bekle=450):
    pg.goto(B + yol); pg.wait_for_timeout(bekle)

with sync_playwright() as p:
    b = p.chromium.launch()

    # 1) Taşma, yatay kaydırma, konsol hatası: 4 genişlik × 2 tema × (tr, ar) × (ana, hikâye)
    for tema in ["light", "dark"]:
        for w in [360, 390, 412, 1440]:
            for yol in ["/", "/ar/", f"/h/{NORMAL}/", f"/ar/h/{AR_STORY}/"]:
                ctx, pg = sayfa(b, w, tema, ls={})
                git(pg, yol)
                r = pg.evaluate("""()=>{const d=document.documentElement;const hb=[document.querySelector('.brand b'),...document.querySelectorAll('.tools > *')].map(e=>e.getBoundingClientRect()).filter(x=>x.width);
                  let gap=1e9;for(let i=0;i<hb.length;i++)for(let j=i+1;j<hb.length;j++)gap=Math.min(gap,Math.max(hb[j].left-hb[i].right,hb[i].left-hb[j].right));
                  return {sw:d.scrollWidth,vw:innerWidth,gap:Math.round(gap),minL:Math.round(Math.min(...hb.map(x=>x.left))),maxR:Math.round(Math.max(...hb.map(x=>x.right)))}}""")
                ok = r["sw"] <= r["vw"] and r["gap"] >= 4 and r["minL"] >= 0 and r["maxR"] <= w and not pg._hatalar
                kontrol(f"taşma/konsol {tema:5} {w:4} {yol}", ok, "" if ok else f"{r} {pg._hatalar[:2]}")
                ctx.close()

    # 2) Bölümler menüsü: açılır, dolu bölümler + alt bölüm + Tümü, sayı ve renk noktası; filtre uygular
    for w, yol, dil in [(390, "/", "tr"), (1440, "/", "tr"), (390, "/ar/", "ar")]:
        ctx, pg = sayfa(b, w, ls={})
        git(pg, yol)
        pg.click("#secBtn"); pg.wait_for_timeout(150)
        m = pg.evaluate("""()=>{const m=document.querySelector('#secMenu');const its=[...m.querySelectorAll('a[data-k]')];
          return {acik:!m.hidden,exp:document.querySelector('#secBtn').getAttribute('aria-expanded'),keys:its.map(a=>a.dataset.k),
            say:its.every(a=>/\\d/.test(a.querySelector('small').textContent)),nokta:its.slice(1).every(a=>getComputedStyle(a.querySelector('i')).backgroundColor!=='rgba(0, 0, 0, 0)'||getComputedStyle(a.querySelector('i')).borderTopWidth!=='0px'),
            sag:Math.round(m.getBoundingClientRect().right),sol:Math.round(m.getBoundingClientRect().left)}}""")
        bekl = ["hepsi"] + [c["key"] for c in VERI["kategoriler"] if any(h["kategori"] == c["key"] for h in HIK.values())]  # boş bölüm menüde yok
        ok = m["acik"] and m["exp"] == "true" and all(k in m["keys"] for k in bekl) and "savaslar/dunya-savaslari" in m["keys"] and m["say"] and m["nokta"] and m["sol"] >= 0 and m["sag"] <= w
        kontrol(f"menü açılıyor {w} {dil}", ok, f"{len(m['keys'])} seçenek: {', '.join(m['keys'])}")
        if w == 390: pg.screenshot(path=str(OUT / f"sonra-menu-acik-{dil}-390.png"))
        if w == 1440: pg.screenshot(path=str(OUT / f"sonra-menu-acik-{dil}-1440.png"))
        pg.click('#secMenu a[data-k="liderler"]'); pg.wait_for_timeout(250)
        f = pg.evaluate("""()=>({kapali:document.querySelector('#secMenu').hidden,chip:(document.querySelector('#chips [aria-pressed="true"]')||{}).dataset?.k,
            flat:!!document.querySelector('#shelves .flat'),kart:document.querySelectorAll('#shelves .card').length,
            ctlTop:Math.round(document.querySelector('.controls').getBoundingClientRect().top)})""")
        ok = f["kapali"] and f["chip"] == "liderler" and f["flat"] and f["kart"] == sum(1 for h in HIK.values() if h["kategori"] == "liderler") and f["ctlTop"] <= 2
        kontrol(f"menü filtre uyguluyor {w} {dil}", ok, str(f))
        ctx.close()

    # 2b) Menü hikâye sayfasından: ana sayfaya geçip filtreyi uygular (alt bölüm dahil)
    for yol in [f"/h/{NORMAL}/", f"/ar/h/{AR_STORY}/"]:
        ctx, pg = sayfa(b, 390, ls={})
        git(pg, yol)
        pg.click("#secBtn"); pg.wait_for_timeout(120)
        pg.click('#secMenu a[data-k="savaslar/dunya-savaslari"]'); pg.wait_for_timeout(300)
        f = pg.evaluate("""()=>({path:location.pathname,reader:document.querySelector('#reader').hidden,home:!document.querySelector('#home').hidden,
          chip:(document.querySelector('#chips [aria-pressed="true"]')||{}).dataset?.k,kart:document.querySelectorAll('#shelves .card').length})""")
        n = sum(1 for h in HIK.values() if h.get("altBolum") == "dunya-savaslari")
        ok = f["path"] in ("/", "/ar/") and f["reader"] and f["home"] and f["chip"] == "savaslar/dunya-savaslari" and f["kart"] == n and not pg._hatalar
        kontrol(f"menü hikâye sayfasından filtre {yol}", ok, str(f))
        ctx.close()

    # 2c) Klavye: ↓ açar ve ilk seçeneğe odaklar, ↓/↑ gezer, Esc kapatır ve odak düğmeye döner, odak görünür
    ctx, pg = sayfa(b, 1440, ls={})
    git(pg, f"/h/{NORMAL}/")
    pg.focus("#secBtn"); pg.keyboard.press("ArrowDown"); pg.wait_for_timeout(100)
    a1 = pg.evaluate("document.activeElement.dataset.k")
    pg.keyboard.press("ArrowDown"); a2 = pg.evaluate("document.activeElement.dataset.k")
    pg.keyboard.press("End"); a3 = pg.evaluate("document.activeElement.dataset.k")
    ring = pg.evaluate("getComputedStyle(document.activeElement).outlineStyle+' '+getComputedStyle(document.activeElement).outlineWidth")
    pg.keyboard.press("Escape"); pg.wait_for_timeout(80)
    s = pg.evaluate("({kapali:document.querySelector('#secMenu').hidden,odak:document.activeElement.id,reader:!document.querySelector('#reader').hidden})")
    ok = (a1 == "hepsi" and a2 and a2 != "hepsi" and a3 and s["kapali"] and s["odak"] == "secBtn" and s["reader"] and ring.startswith("solid"))
    kontrol("menü klavye (↓, End, Esc, görünür odak; Esc hikâyeden çıkarmaz)", ok, f"{a1}→{a2}→{a3}, outline={ring}, {s}")
    # Enter ile seçim
    pg.focus("#secBtn"); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    acik = pg.evaluate("!document.querySelector('#secMenu').hidden")
    pg.keyboard.press("ArrowDown"); pg.keyboard.press("Enter"); pg.wait_for_timeout(300)
    k = pg.evaluate("(document.querySelector('#chips [aria-pressed=\"true\"]')||{}).dataset?.k")
    kontrol("menü klavye Enter ile açılır ve seçer", acik and k not in (None, "hepsi"), f"seçilen: {k}")
    ctx.close()

    # 2d) Telefonda dokunma: aç, dışarı dokun, kapanır
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    pg = ctx.new_page(); git(pg, "/")
    pg.tap("#secBtn"); pg.wait_for_timeout(120); ac = pg.evaluate("!document.querySelector('#secMenu').hidden")
    pg.touchscreen.tap(8, 300); pg.wait_for_timeout(120); kp = pg.evaluate("document.querySelector('#secMenu').hidden")
    pg.tap("#secBtn"); pg.wait_for_timeout(80); pg.tap("#secBtn"); pg.wait_for_timeout(80); kp2 = pg.evaluate("document.querySelector('#secMenu').hidden")
    kontrol("menü dokunmayla açılır/kapanır (dışarı dokunma, düğmeye ikinci dokunma)", ac and kp and kp2)
    ctx.close()

    # 3) Arama hikâye sayfasından (üst çubuk simgesi) — tam metin (ara-<dil>.json)
    for yol, terim in [(f"/h/{NORMAL}/", "Mainz"), (f"/ar/h/{AR_STORY}/", "1453")]:
        for w in [390, 1440]:
            ctx, pg = sayfa(b, w, ls={})
            git(pg, yol)
            pg.click("#srch"); pg.wait_for_timeout(250)
            s = pg.evaluate("({path:location.pathname,odak:document.activeElement.id,acik:document.querySelector('.controls').classList.contains('srch-open'),gorunur:document.querySelector('#q').offsetWidth>0})")
            pg.keyboard.type(terim); pg.wait_for_timeout(700)
            r = pg.evaluate("({baslik:(document.querySelector('.res-head h2')||{}).textContent,kart:document.querySelectorAll('#shelves .card').length})")
            ok = s["odak"] == "q" and s["gorunur"] and s["path"] in ("/", "/ar/") and r["kart"] > 0 and not pg._hatalar
            kontrol(f"arama hikâye sayfasından {w} {yol} '{terim}'", ok, f"{s} → {r}")
            ctx.close()
    # tam metin: yalnızca gövdede geçen kelime
    ctx, pg = sayfa(b, 390, ls={})
    git(pg, f"/h/{NORMAL}/"); pg.click("#srch"); pg.wait_for_timeout(200); pg.keyboard.type("avlunun"); pg.wait_for_timeout(900)
    ids = pg.evaluate("[...document.querySelectorAll('#shelves .card')].map(a=>a.getAttribute('href'))")
    kontrol("tam metin arama (gövdedeki kelime 'avlunun')", any(NORMAL in i for i in ids), str(ids[:4]))
    pg.click("#qclose"); pg.wait_for_timeout(150)
    kontrol("arama kapat düğmesi bölüm düğmelerini geri getirir", pg.evaluate("!document.querySelector('.controls').classList.contains('srch-open')&&document.querySelector('#chips').offsetWidth>0"))
    ctx.close()

    # 4) "Önce bunu oku" kartı: doğru hikâye (yıl dönümü tarihi hikâyede geçiyor), tıklayınca o hikâye açılıyor; dil önceliği
    AY = ["ocak","şubat","mart","nisan","mayıs","haziran","temmuz","ağustos","eylül","ekim","kasım","aralık"]
    def tarihleri(h):
        t = [h.get("yilEtiketi", "")] + [k["tarih"] for k in h.get("kronoloji", [])]
        out = set()
        for x in t:
            for m in re.finditer(r"(\d{1,2})\s+(" + "|".join(AY) + r")", x, re.I): out.add((int(m.group(1)), AY.index(m.group(2).lower())))
        return out
    for yol, dil in [("/", "tr"), ("/ar/", "ar"), ("/en/", "en")]:
        ctx, pg = sayfa(b, 390, ls={})
        git(pg, yol)
        k = pg.evaluate("(()=>{const a=document.querySelector('#gun a.bin');return a?{href:a.getAttribute('href'),lab:document.querySelector('#gun .durum').textContent.toLocaleLowerCase(document.documentElement.lang),top:Math.round(document.querySelector('#gun').getBoundingClientRect().top),btn:a.textContent}:null})()")
        hid = re.search(r"/h/([a-z0-9-]+)/", k["href"]).group(1) if k else None
        bugun = datetime.date.today()
        ileri = {((bugun + datetime.timedelta(days=i)).day, (bugun + datetime.timedelta(days=i)).month - 1): i for i in range(0, 11)}
        en_yakin = None
        for h in HIK.values():
            if dil != "tr" and h["id"] not in VERI["ceviri"].get(dil, {}): continue
            for d in tarihleri(h):
                if d in ileri and (en_yakin is None or ileri[d] < en_yakin): en_yakin = ileri[d]
        tarih_ok = hid and any(d in ileri and ileri[d] == en_yakin for d in tarihleri(HIK[hid])) if en_yakin is not None else True
        dil_ok = dil == "tr" or k["href"].startswith(f"/{dil}/")
        ilk_ekran = k and k["top"] < 820
        ok = bool(k) and tarih_ok and dil_ok and ilk_ekran
        kontrol(f"'Önce bunu oku' doğru hikâye ({dil})", ok, f"{k} | en yakın yıl dönümü {en_yakin} gün sonra")
        pg.click("#gun a.bin"); pg.wait_for_timeout(500)
        kontrol(f"'Önce bunu oku' tıklayınca hikâye açılıyor ({dil})", hid and hid in pg.evaluate("location.pathname") and not pg.evaluate("document.querySelector('#reader').hidden"))
        ctx.close()
    # Yıl dönümü yokken editör seçimi: her günün 10 gün içinde bir yıl dönümü olduğu için bu yol doğal olarak çalışmıyor;
    # sınamak için uygulama dosyasında PICK_DAYS=-1 yapılarak (yalnızca bu testte) yıl dönümü penceresi kapatılır.
    for yol, dil, bek in [("/", "tr", "Editörün seçimi"), ("/ar/", "ar", "اختيار المحرر")]:
        ctx, pg = sayfa(b, 390, ls={})
        def degistir(route):
            r = route.fetch(); route.fulfill(response=r, body=r.text().replace("const PICK_DAYS=10;", "const PICK_DAYS=-1;"))
        pg.route("**/assets/app.*.js", degistir)
        git(pg, yol)
        k = pg.evaluate("(()=>{const a=document.querySelector('#gun a.bin');return {href:a.getAttribute('href'),lab:document.querySelector('#gun .durum').textContent.toLocaleLowerCase(document.documentElement.lang)}})()")
        hid = re.search(r"/h/([a-z0-9-]+)/", k["href"]).group(1)
        editor = re.search(r"const EDITOR=(\[[^\]]*\])", (ROOT / "site.src.html").read_text(encoding="utf-8")).group(1)
        ok = bek.lower() in k["lab"] and hid in json.loads(editor) and (dil == "tr" or k["href"].startswith(f"/{dil}/"))
        kontrol(f"yıl dönümü yokken editör seçimi ({dil})", ok, str(k))
        ctx.close()

    # 5) Okuma durumu: yeni ziyaretçide okuma kartı yok; yarım hikâyede "Kaldığın yerden" en üstte
    ctx, pg = sayfa(b, 390, ls={})
    git(pg, "/")
    s = pg.evaluate("({n:document.querySelectorAll('#bands .band').length,txt:document.querySelector('#bands').textContent+document.querySelector('#kart').textContent})")
    kontrol("yeni ziyaretçide okuma yolculuğu kartı yok", "hikâye okundu" not in s["txt"], str(s["n"]))
    ctx.close()
    ctx, pg = sayfa(b, 390, ls={"zi-son": {"id": "apollo-11-aya-inis-1969", "p": 0.4}, "zi-okunan": ["gutenberg-matbaa-1455"]})
    git(pg, "/")
    s = pg.evaluate("""()=>{const c=[...document.querySelector('#bands').children];const g=document.querySelector('#gun');return {sira:c.map(e=>e.className),ilk:c[0]&&c[0].textContent.slice(0,60),sonra:document.querySelector('#bands').nextElementSibling.className,gun:!!g.querySelector('a.bin'),yeni:document.querySelectorAll('#yeni .yk').length,yol:/hikâye okundu/.test(document.querySelector('#kart').textContent),top:Math.round(c[0].getBoundingClientRect().top)}}""")
    # Gar düzeni: yarım hikâye kartı kalkış panosunun (günün seferi) hemen üstünde; okunan varsa sefer kartında yolculuk satırı; yeni hatlar dolu
    ok = s["sira"] == ["band resume"] and "Kaldığın yerden" in s["ilk"] and s["sonra"] == "pano" and s["gun"] and s["yeni"] > 0 and s["yol"] and s["top"] < 820
    kontrol("yarım hikâye: 'Kaldığın yerden devam et' panonun üstünde, günün seferi hemen altında; okunan varsa sefer kartında yolculuk satırı", ok, str(s))
    pg.screenshot(path=str(OUT / "sonra-devam-karti-tr-390.png"))
    ctx.close()

    # 6) Hikâye sonu: "Sıradaki hikâye" kartı hikâye açılınca hemen görünür, testin ÖNÜNDE durur (v14.18); reklamın yanında değil, "Bunu da okuyun"da tekrar etmez
    for yol, dil in [(f"/h/{NORMAL}/?reklam=onizle", "tr"), (f"/ar/h/{AR_STORY}/", "ar"), (f"/h/{ATA}/", "tr-ata")]:
        for w in [390, 1440]:
            ctx, pg = sayfa(b, w, ls={})
            git(pg, yol)
            once = pg.evaluate("document.querySelector('#nextup').hidden")
            pg.evaluate("document.querySelectorAll('#quiz .q').forEach(q=>q.querySelector('.opt').click())"); pg.wait_for_timeout(200)
            s = pg.evaluate("""()=>{const n=document.querySelector('#nextup');const a=n.querySelector('a.pick');const prev=n.previousElementSibling,next=n.nextElementSibling;
              const ads=[...document.querySelectorAll('.ad-slot')].filter(x=>x.offsetParent).map(x=>x.getBoundingClientRect());const r=n.getBoundingClientRect();
              const yakin=ads.some(x=>Math.abs(x.top-r.bottom)<120||Math.abs(r.top-x.bottom)<120);
              const rel=[...document.querySelectorAll('#reader .rel')].filter(x=>!x.hidden).map(x=>x.getAttribute('href'));
              return {gorunur:!n.hidden&&n.offsetHeight>100,href:a&&a.getAttribute('href'),prev:prev&&prev.id,next:next&&next.className,yakin,tekrar:rel.includes(a&&a.getAttribute('href'))}}""")
            ok = (not once) and s["gorunur"] and s["next"] == "quiz" and not s["yakin"] and not s["tekrar"] and not pg._hatalar
            kontrol(f"'Sıradaki hikâye' kartı {w} {dil}", ok, str(s))
            if w == 390 and dil in ("tr", "ar"):
                pg.evaluate("document.querySelector('#score').scrollIntoView({block:'start'});scrollBy(0,-120)"); pg.wait_for_timeout(200)
                pg.screenshot(path=str(OUT / f"sonra-hikaye-sonu-{dil}-390.png"))
            if w == 1440 and dil == "tr":
                pg.evaluate("document.querySelector('#score').scrollIntoView({block:'start'});scrollBy(0,-160)"); pg.wait_for_timeout(200)
                pg.screenshot(path=str(OUT / "sonra-hikaye-sonu-tr-1440.png"))
            if s["href"]:
                pg.click("#nextup a.pick"); pg.wait_for_timeout(500)
                kontrol(f"'Sıradaki hikâye' tıklayınca açılıyor {w} {dil}", s["href"].split("?")[0] == pg.evaluate("location.pathname"))
            ctx.close()

    # 7) Raflar: telefonda yana kayıyor (scroll-snap), klavyeyle geziliyor; masaüstünde ızgara
    for yol in ["/", "/ar/"]:
        ctx, pg = sayfa(b, 390, ls={})
        git(pg, yol)
        r = pg.evaluate("""()=>{const gs=[...document.querySelectorAll('.rails .grid')];const g=gs[0];const st=getComputedStyle(g);
          const s0=g.scrollLeft;g.scrollBy({left:(document.dir==='rtl'?-1:1)*300,behavior:'instant'});return {raf:gs.length,kayar:g.scrollWidth>g.clientWidth,snap:st.scrollSnapType,ox:st.overflowX,s0,s1:g.scrollLeft,
          heads:[...document.querySelectorAll('.rails .shelf-all')].length,sira:[...document.querySelectorAll('.rails > section')].map(x=>x.id||x.querySelector('h2').textContent).slice(0,3)}}""")
        ok = r["raf"] >= 11 and r["raf"] == r["heads"] and r["kayar"] and "x" in r["snap"] and r["ox"] == "auto" and r["s1"] != r["s0"]
        kontrol(f"raflar kayıyor {yol}", ok, str(r))
        # klavye
        pg.evaluate("document.querySelectorAll('.rails .grid')[0].scrollLeft=0")
        pg.focus(".rails .grid .card"); pg.keyboard.press("ArrowRight" if yol == "/" else "ArrowLeft"); pg.wait_for_timeout(400)
        k = pg.evaluate("({i:[...document.activeElement.parentElement.children].indexOf(document.activeElement),sl:document.activeElement.parentElement.scrollLeft})")
        kontrol(f"raflar klavyeyle geziliyor {yol}", k["i"] == 1 and k["sl"] != 0, str(k))
        # Tümü → filtre
        pg.click(".rails section:nth-of-type(3) .shelf-all"); pg.wait_for_timeout(250)
        f = pg.evaluate("({chip:(document.querySelector('#chips [aria-pressed=\"true\"]')||{}).dataset?.k,flat:!!document.querySelector('#shelves .flat'),grid:getComputedStyle(document.querySelector('#shelves .grid')).display})")
        kontrol(f"raf 'Tümü →' bölüm filtresini açar (ızgara) {yol}", f["flat"] and f["grid"] == "grid" and f["chip"] not in (None, "hepsi"), str(f))
        ctx.close()
    ctx, pg = sayfa(b, 1440, ls={}); git(pg, "/")
    kontrol("masaüstünde ızgara korunuyor", pg.evaluate("getComputedStyle(document.querySelector('.rails .grid')).display") == "grid")
    ctx.close()

    # 8) Reklam kuralları (?reklam=onizle)
    for yol, bek, ad in [("/?reklam=onizle", 0, "ana sayfa"), (f"/h/{ATA}/?reklam=onizle", 0, "Atatürk hikâyesi"), ("/h/sivas-kongresi-1919/?reklam=onizle", 0, "Atatürk hikâyesi 2"),
                         (f"/h/{NORMAL}/?reklam=onizle", 1, "normal hikâye"), (f"/ar/?reklam=onizle", 0, "Arapça ana sayfa")]:
        for w in [390, 1440]:
            ctx, pg = sayfa(b, w, ls={})
            git(pg, yol)
            n = pg.evaluate("[...document.querySelectorAll('.ad-slot')].filter(x=>x.offsetParent).length")
            nq = pg.evaluate("document.querySelectorAll('#quiz .ad-slot, #home .ad-slot, #nextup .ad-slot').length")
            ok = (n == 0) if bek == 0 else (n >= 1 and nq == 0)
            kontrol(f"reklam {ad} {w}", ok, f"görünen reklam alanı: {n}")
            ctx.close()
    # Bölüm menüsünden ana sayfaya dönünce reklam yok
    ctx, pg = sayfa(b, 390, ls={}); git(pg, f"/h/{NORMAL}/?reklam=onizle"); pg.click("#secBtn"); pg.click('#secMenu a[data-k="antik"]'); pg.wait_for_timeout(300)
    kontrol("reklam: hikâyeden menüyle ana sayfaya geçince reklam alanı yok", pg.evaluate("[...document.querySelectorAll('.ad-slot')].filter(x=>x.offsetParent).length") == 0)
    ctx.close()

    # 9) Ölçümler
    for w in [360, 390, 412]:
        ctx, pg = sayfa(b, w, ls={}); git(pg, "/")
        r = pg.evaluate("({h:document.documentElement.scrollHeight,c:Math.round(document.querySelector('.controls').getBoundingClientRect().height)})")
        # Zaman Garı (Aralık 2026): ana sayfa 9 bölümlü gar akışı + arşiv; sınır 8000 → 11800 px (arşiv rafları ~5850 px, gar bölümleri ~5400 px); 6 Aralık v14.11: 138 hikâyede 360 px'te ~11825 px ölçüldü (yeni eklenenler/gar satırlarındaki başlık uzunlukları), sınır 12000 px
        kontrol(f"telefon sayfa yüksekliği < 12000 px ({w})", r["h"] < 12000 and 50 <= r["c"] <= 62, f"yükseklik {r['h']} px, yapışkan çubuk {r['c']} px")
        ctx.close()
    # 9b) Yeni diller (C3): ana sayfa taşmasız ve hatasız, dil/yön doğru, "henüz Türkçe" notu, Rusçada Kiril yazı tipi ve çoğul biçimler
    import build_site as BS
    for dil in [d for d in BS.DILLER if d not in ("tr", "en", "de", "ar")]:
        for w in [320, 390, 1440]:
            ctx, pg = sayfa(b, w, ls={})
            git(pg, f"/{dil}/", 700)
            r = pg.evaluate("""()=>{const d=document.documentElement;return {sw:d.scrollWidth,vw:innerWidth,lang:d.lang,dir:d.dir,
              lcode:document.querySelector('#lcode').textContent,not:(document.querySelector('#trnote')||{}).textContent||'',
              opt:document.querySelector('#lang').value,noindex:!!document.querySelector('meta[name=robots][content=noindex]'),
              kart:document.querySelectorAll('#shelves .card').length,
              kiril:performance.getEntriesByType('resource').some(e=>/literata-cyrillic/.test(e.name)),
              secici:[...document.querySelectorAll('#lang option')].map(o=>o.value)}}""")
            acik = len(VERI["ceviri"].get(dil, {})) >= BS.DIL_ESIK
            ok = (r["sw"] <= r["vw"] and r["lang"] == dil and r["dir"] == "ltr" and r["lcode"] == dil.upper() and r["opt"] == dil
                  and r["kart"] > 20 and r["noindex"] == (not acik) and (acik or r["not"].strip()) and not pg._hatalar
                  and (r["kiril"] if dil == "ru" else (not r["kiril"] or "ru" in r["secici"])) and r["secici"] == [d for d in BS.DILLER if d == dil or len(VERI["ceviri"].get(d, {})) >= BS.DIL_ESIK or d == "tr"])
            kontrol(f"yeni dil ana sayfası {w} /{dil}/", ok, f"{ {k: v for k, v in r.items() if k != 'not'} } {pg._hatalar[:2]}")
            if dil == "ru" and w == 390:
                # Ana sayfa alt yazısı sayıya göre çoğul alır (1 → …1, 2–4 → …2, 11–14 hariç). Sayı = ru'ya çevrilmiş
                # hikâye sayısı; hiç çeviri yoksa toplam hikâye sayısı (site.src.html heroShort ile aynı kural).
                n = len(VERI["ceviri"].get("ru", {})) or len(HIK); son2 = n % 100; son1 = n % 10
                bek = "heroShort" + ("1" if son1 == 1 and son2 != 11 else "2" if 2 <= son1 <= 4 and not 12 <= son2 <= 14 else "")
                hs = pg.evaluate("document.querySelector('#heroShort').textContent")
                kalip = BS.Ceviri((ROOT / "site.src.html").read_text(encoding="utf-8")).I18N["ru"][bek]
                ok = hs.replace("\u00a0", "").replace(" ", "") == kalip.replace("{n}", str(n)).replace(" ", "")
                kontrol(f"Rusça çoğul biçimi ({n} → {bek})", ok, hs[:60])
                pg.screenshot(path=str(OUT / "sonra-ru-390.png"))
            ctx.close()
        ctx, pg = sayfa(b, 390, ls={})
        git(pg, f"/{dil}/yok-boyle-bir-sayfa/", 500)
        r = pg.evaluate("({lang:document.documentElement.lang,t:document.querySelector('#t').textContent,a:document.querySelector('#a').getAttribute('href')})")
        kontrol(f"404 sayfası {dil} dilinde", r["lang"] == dil and r["t"] == BS.NOT_FOUND[dil][0] and r["a"] == f"/{dil}/", str(r))
        ctx.close()
    b.close()

# 10) JS'siz HTML (curl yerine urllib): tam metin hâlâ var
for yol, metin in [(f"/h/{NORMAL}/", HIK[NORMAL]["bolumler"][0]["metin"][:60]), (f"/h/{NORMAL}/", HIK[NORMAL]["bolumler"][-1]["metin"][-60:]),
                   (f"/ar/h/{AR_STORY}/", VERI["ceviri"]["ar"][AR_STORY]["bolumler"][0]["metin"][:50])]:
    html = urllib.request.urlopen(B + yol).read().decode("utf-8")
    import html as H
    kontrol(f"JS'siz HTML'de tam metin {yol}", H.escape(metin, quote=True) in html or metin in html, metin[:30] + "…")
html = urllib.request.urlopen(B + "/").read().decode("utf-8")
kontrol("ana sayfa HTML'inde raflar ve kısa alt yazı önceden üretilmiş", 'class="rails"' in html and re.search(r"Kaynaklara dayanan \d+", html) is not None and 'id="go-ata"' not in html)

(OUT / "dogrulama-sonuc.txt").write_text("\n".join(satirlar) + f"\n\nToplam {len(satirlar)} kontrol, {hatali} kaldı.\n", encoding="utf-8")
print(f"\nToplam {len(satirlar)} kontrol, {hatali} kaldı.")
sys.exit(1 if hatali else 0)
