#!/usr/bin/env python3
"""Günün Tarihi oyunu: zamanname.com ön duyuru / deneme sayfalarını üretir (statik/ altına yazar).

Kullanım:
    python3 araclar/gunun_tarihi.py [oyun_deposu]      (varsayılan: ../zamanname-gunun-tarihi)

Üretilenler (hepsi depoya girer; build_site.py statik/'i olduğu gibi kopyalar):
    statik/gunun-tarihi/oyun/index.html    oyunun web önizlemesi (web-onizleme/index.html), siteye uyarlanmış:
                                           yazı tipleri sitenin kendi sunucusundan, "Önizleme: bugün hangi gün?"
                                           seçicisi, "web önizlemesi" notu ve reklam yer tutucuları gizli, noindex
    statik/gunun-tarihi/index.html          tanıtım + oynanabilir deneme (TR); en/de/ar karşılıkları
    statik/{en,de,ar}/gunun-tarihi/index.html

Uygulama Google Play'e çıkınca: aşağıdaki PLAY_URL'yi doldurup betiği yeniden çalıştırın; tanıtım
"artık telefonunuzda" metnine ve Play bağlantısına döner.
"""
import html, pathlib, re, sys

PLAY_URL = ""   # örn. "https://play.google.com/store/apps/details?id=..." — doluysa sayfa "artık telefonunuzda" der

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATIK = ROOT / "statik"
KOK = "https://zamanname.com"
DILLER = ["tr", "en", "de", "ar"]
YOL = {l: "/gunun-tarihi/" if l == "tr" else f"/{l}/gunun-tarihi/" for l in DILLER}
YASAL = {  # build_site.py ile aynı: [gizlilik, hakkımızda, iletişim, nasıl hazırlıyoruz]
    "tr": ["/gizlilik/", "/hakkimizda/", "/iletisim/", "/nasil-hazirliyoruz/"],
    "en": ["/en/privacy/", "/en/about/", "/en/contact/", "/en/how-we-work/"],
    "de": ["/de/datenschutz/", "/de/ueber-uns/", "/de/kontakt/", "/de/so-arbeiten-wir/"],
    "ar": ["/ar/privacy/", "/ar/about/", "/ar/contact/", "/ar/how-we-work/"],
}
DIL_AD = {"tr": "Türkçe", "en": "English", "de": "Deutsch", "ar": "العربية"}

M = {
    "tr": {"ad": "Zamanname: Günün Tarihi",
           "yakinda": "Her gün bir tarih sahnesi: yılı tahmin et — yakında telefonlarınızda.",
           "yayinda": "Her gün bir tarih sahnesi: yılı tahmin et — artık telefonunuzda.",
           "nasil": "Sahneye bak, gerekirse ipucunu aç, yılı seç. Ne kadar yaklaşırsan o kadar puan alırsın; ardından olayın kısa hikâyesini okursun.",
           "dene": "Deneme sürümünü aşağıda hemen oynayabilirsin.",
           "play": "Google Play'den indir",
           "not": "Deneme sürümüdür; ilerlemen yalnızca bu tarayıcıda saklanır. Sahneler ve metinler yapay zekâ desteğiyle hazırlanır.",
           "cerceve": "Günün Tarihi oyunu (deneme)",
           "aciklama": "Zamanname: Günün Tarihi — her gün bir tarih sahnesi, yılı tahmin et. Yakında telefonlarınızda; deneme sürümünü şimdi oyna.",
           "diger": "Diğer sayfalar", "diller": "Diller", "geri": "← Hikâyelere dön",
           "sayfalar": ["Gizlilik Politikası", "Hakkımızda", "İletişim", "Nasıl hazırlıyoruz?"]},
    "en": {"ad": "Zamanname: Daily History",
           "yakinda": "One history scene a day: guess the year — coming soon to your phone.",
           "yayinda": "One history scene a day: guess the year — now on your phone.",
           "nasil": "Look at the scene, open the hint if you need it, and pick the year. The closer you get, the more points you score; then read the short story of the event.",
           "dene": "You can play the trial version right here.",
           "play": "Get it on Google Play",
           "not": "This is a trial version; your progress is saved only in this browser. Scenes and texts are prepared with AI assistance.",
           "cerceve": "Daily History game (trial)",
           "aciklama": "Zamanname: Daily History — one history scene a day, guess the year. Coming soon to your phone; play the trial version now.",
           "diger": "Other pages", "diller": "Languages", "geri": "← Back to the stories",
           "sayfalar": ["Privacy Policy", "About", "Contact", "How we work"]},
    "de": {"ad": "Zamanname: Geschichte des Tages",
           "yakinda": "Jeden Tag eine Szene aus der Geschichte: Errate das Jahr – bald auf deinem Handy.",
           "yayinda": "Jeden Tag eine Szene aus der Geschichte: Errate das Jahr – jetzt auf deinem Handy.",
           "nasil": "Sieh dir die Szene an, öffne bei Bedarf den Hinweis und wähle das Jahr. Je näher du liegst, desto mehr Punkte bekommst du; danach liest du die kurze Geschichte des Ereignisses.",
           "dene": "Die Testversion kannst du gleich hier spielen.",
           "play": "Bei Google Play herunterladen",
           "not": "Dies ist eine Testversion; dein Fortschritt wird nur in diesem Browser gespeichert. Szenen und Texte entstehen mit KI-Unterstützung.",
           "cerceve": "Spiel „Geschichte des Tages“ (Testversion)",
           "aciklama": "Zamanname: Geschichte des Tages – jeden Tag eine historische Szene, errate das Jahr. Bald als App; spiele jetzt die Testversion.",
           "diger": "Weitere Seiten", "diller": "Sprachen", "geri": "← Zurück zu den Geschichten",
           "sayfalar": ["Datenschutz", "Über uns", "Kontakt", "So arbeiten wir"]},
    "ar": {"ad": "Zamanname: تاريخ اليوم",
           "yakinda": "مشهد تاريخي كل يوم: خمّن السنة — قريبًا على هاتفك.",
           "yayinda": "مشهد تاريخي كل يوم: خمّن السنة — متاح الآن على هاتفك.",
           "nasil": "انظر إلى المشهد، وافتح التلميح إن احتجت إليه، ثم اختر السنة. كلما اقتربت حصلت على نقاط أكثر، ثم تقرأ الحكاية القصيرة للحدث.",
           "dene": "يمكنك تجربة النسخة التجريبية هنا مباشرة.",
           "play": "حمّلها من Google Play",
           "not": "هذه نسخة تجريبية؛ يُحفظ تقدّمك في هذا المتصفح فقط. تُعدّ المشاهد والنصوص بمساعدة الذكاء الاصطناعي.",
           "cerceve": "لعبة تاريخ اليوم (نسخة تجريبية)",
           "aciklama": "Zamanname: تاريخ اليوم — مشهد تاريخي كل يوم، خمّن السنة. قريبًا على هاتفك؛ جرّب النسخة التجريبية الآن.",
           "diger": "صفحات أخرى", "diller": "اللغات", "geri": "→ العودة إلى الحكايات",
           "sayfalar": ["سياسة الخصوصية", "من نحن", "اتصل بنا", "كيف نعمل"]},
}

e = lambda s: html.escape(str(s), quote=True)


def tek(s, eski, yeni):
    assert s.count(eski) == 1, f"bulunamadı ya da birden çok: {eski[:70]!r}"
    return s.replace(eski, yeni)


def oyun(kaynak):
    """web-onizleme/index.html → statik/gunun-tarihi/oyun/index.html"""
    s = kaynak.read_text(encoding="utf-8")
    hedef = STATIK / "gunun-tarihi" / "oyun"
    fontcss = (hedef / "fonts" / "yazitipi.css").read_text(encoding="utf-8")
    # Dış yazı tipi bağlantıları (jsDelivr) çıkar; aynı yazı tipleri sitenin kendi sunucusundan
    s, n = re.subn(r'<link rel="stylesheet" href="https://cdn\.jsdelivr\.net/[^"]+">\n?', "", s)
    assert n == 5, f"beklenen 5 yazı tipi bağlantısı, bulunan {n}"
    s = re.sub(r'<meta name="claude:search"[^>]*>\n?', "", s)
    s = re.sub(r"<title>[^<]*</title>", "<title>Zamanname: Günün Tarihi</title>", s, count=1)
    gizle = ("#daySel,[data-t=\"previewNote\"],.banner,#ekCan,#reklamKutu{display:none!important}"
             "html,body{background:#F2E8D5}.telefon{box-shadow:none}"
             "@media (max-width:360px){#lang{max-width:112px}}")
    s = tek(s, "<style>", '<meta name="robots" content="noindex">\n<style>' + fontcss + "\n" + gizle + "\n")
    # Dil: tanıtım sayfasının dili (?lang=xx) oyuna geçer
    dil = ("<script>try{var q=new URLSearchParams(location.search).get('lang');"
           "if(q&&/^[a-z]{2}$/.test(q))localStorage.setItem('zgt:lang',JSON.stringify(q))}catch(e){}</script>\n")
    s = tek(s, "<script>window.ZN_EPISODES=", dil + "<script>window.ZN_EPISODES=")
    # "Hikâyenin tamamı" bağlantısı sitede aynı pencerede (çerçevenin dışında) açılsın
    son = ("<script>(function(){var d=document.getElementById('devam');if(d){d.target='_top';d.removeAttribute('rel')}})();</script>\n")
    s = s[: s.rindex("</body>")] + son + s[s.rindex("</body>"):]
    for yasak in ["cdn.jsdelivr.net", "googlesyndication", "adsbygoogle"]:
        assert yasak not in s, yasak
    (hedef / "index.html").write_text(s, encoding="utf-8")
    return len(s)


def tanitim(l):
    m = M[l]
    hakkinda = (STATIK / YASAL[l][1].strip("/") / "index.html").read_text(encoding="utf-8")
    stil = re.search(r"<style>.*?</style>", hakkinda, re.S).group(0)
    ust = re.search(r'<header class="top">.*?</header>', hakkinda, re.S).group(0)
    ek_stil = ("<style>.oyun-cerceve{display:block;width:100%;max-width:430px;height:min(88svh,880px);min-height:560px;margin:1.2rem auto 0;"
               "border:1px solid var(--line);border-radius:14px;background:#F2E8D5}"
               "@media (max-width:480px){.oyun-cerceve{width:100vw;max-width:none;margin-inline:calc(50% - 50vw);border-radius:0;border-inline:0;height:min(92svh,880px)}}"
               ".play{display:inline-block;margin:.6rem 0;padding:.7rem 1.2rem;border-radius:10px;background:var(--accent);color:var(--card);"
               "font-weight:700;text-decoration:none}.play:hover{text-decoration:underline}"
               ".kucuk{color:var(--muted);font-size:.92rem;text-align:center;margin:.8rem 0 0}.geri{margin:0 0 .6rem}</style>")
    alt = "".join(f'<link rel="alternate" hreflang="{x}" href="{KOK}{YOL[x]}">\n' for x in DILLER) + \
        f'<link rel="alternate" hreflang="x-default" href="{KOK}{YOL["tr"]}">\n'
    ana = "/" if l == "tr" else f"/{l}/"
    lead = m["yayinda"] if PLAY_URL else m["yakinda"]
    play = f'<p><a class="play" href="{e(PLAY_URL)}" rel="noopener">{e(m["play"])}</a></p>\n' if PLAY_URL else ""
    diger = "".join(f'<li><a href="{YASAL[l][i]}">{e(ad)}</a></li>' for i, ad in [(1, m["sayfalar"][1]), (0, m["sayfalar"][0]), (2, m["sayfalar"][2]), (3, m["sayfalar"][3])])
    diller = "".join(f'<li><a href="{YOL[x]}" hreflang="{x}" lang="{x}">{DIL_AD[x]}</a></li>' for x in DILLER if x != l)
    yon = ' dir="rtl"' if l == "ar" else ""
    return f"""<!DOCTYPE html>
<html lang="{l}"{yon}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(m["ad"])}</title>
<meta name="description" content="{e(m["aciklama"])}">
<meta name="color-scheme" content="light dark">
<link rel="canonical" href="{KOK}{YOL[l]}">
{alt}<meta property="og:type" content="website">
<meta property="og:title" content="{e(m["ad"])}">
<meta property="og:description" content="{e(m["aciklama"])}">
<meta property="og:url" content="{KOK}{YOL[l]}">
<meta property="og:image" content="{KOK}/og/{'' if l == 'tr' else l + '/'}zamanname.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
{stil}
{ek_stil}
</head>
<body>
{ust}
<main><div class="wrap"><article class="card">
<p class="geri"><a href="{ana}">{e(m["geri"])}</a></p>
<h1>{e(m["ad"])}</h1>
<p class="lead">{e(lead)}</p>
{play}<p>{e(m["nasil"])} {e(m["dene"])}</p>
</article>
<iframe class="oyun-cerceve" src="/gunun-tarihi/oyun/?lang={l}" title="{e(m["cerceve"])}"></iframe>
<p class="kucuk">{e(m["not"])}</p>
</div></main>
<footer class="foot"><div class="wrap">
<nav aria-label="{e(m["diger"])}"><strong>{e(m["diger"])}</strong><ul>{diger}</ul></nav>
<nav aria-label="{e(m["diller"])}"><strong>{e(m["diller"])}</strong><ul>{diller}</ul></nav>
<p>&copy; 2026 <a href="https://ttuncaydemirr-beep.github.io/" rel="noopener">Demir Games Studio</a></p>
</div></footer>
</body>
</html>
"""


def main():
    depo = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ROOT.parent / "zamanname-gunun-tarihi")
    kaynak = depo / "web-onizleme" / "index.html"
    assert kaynak.is_file(), f"oyun dosyası yok: {kaynak}"
    n = oyun(kaynak)
    print(f"oyun: statik/gunun-tarihi/oyun/index.html ({n // 1024} KB)")
    for l in DILLER:
        p = STATIK / YOL[l].strip("/") / "index.html"
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(tanitim(l), encoding="utf-8")
        print(f"tanıtım: {p.relative_to(ROOT)}")
    print("Play bağlantısı:", PLAY_URL or "(yok — 'yakında' metni)")


if __name__ == "__main__":
    main()
