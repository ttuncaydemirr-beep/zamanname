"""Zamanname Shorts 4: Marconi ve okyanusu aşan sinyal 1901 — sahne ve alt yazı katmanları (Playwright).
Alt yazı zamanları /tmp/yt/s4/kelimeler.json'dan (ElevenLabs Scribe) parçalara bölünerek gelir."""
import asyncio, random, base64, json, math, sys
from playwright.async_api import async_playwright

W, H = 1080, 1920
FONTS = open('/tmp/yt/fonts.css').read()
KREM, ALTIN, MUR = '#efe6d6', '#d9b26a', '#0f0d0c'
D = '/tmp/yt/s4'

DEFS = '''<defs>
<linearGradient id="firtina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1714"/><stop offset=".55" stop-color="#3b322b"/><stop offset="1" stop-color="#5b4c3f"/></linearGradient>
<linearGradient id="deniz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2620"/><stop offset="1" stop-color="#0e0b09"/></linearGradient>
<radialGradient id="lamba" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6dfa8" stop-opacity=".55"/><stop offset=".5" stop-color="#c98f4a" stop-opacity=".16"/><stop offset="1" stop-color="#c98f4a" stop-opacity="0"/></radialGradient>
<filter id="bul" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
<filter id="gren"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="8"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  0 0 0 .09 0"/></filter>
</defs>'''


def svg(ic):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}{ic}<rect width="{W}" height="{H}" filter="url(#gren)"/></svg>'


def bulutlar(n, y0, y1, op=.1):
    return ''.join(f'<ellipse cx="{random.randint(-100, W+100)}" cy="{random.randint(y0, y1)}" rx="{random.randint(180, 380)}" ry="{random.randint(50, 110)}" fill="#cdbfa8" opacity="{op}" filter="url(#bul)"/>' for _ in range(n))


def tepe():
    """Signal Hill: rüzgârlı tepe, küçük bina, gökyüzünde uçurtma ve ona bağlı anten teli."""
    random.seed(21)
    p = [f'<rect width="{W}" height="{H}" fill="url(#firtina)"/>', bulutlar(18, 80, 1000, .11)]
    # deniz (sağ alt) ve kayalık tepe (sol)
    p.append(f'<rect x="0" y="1380" width="{W}" height="{H-1380}" fill="url(#deniz)"/>')
    for i in range(22):
        y = 1400 + i*24
        p.append(f'<path d="M{random.randint(300, W)} {y} q50 -9 100 0 t100 0" stroke="#8a7766" stroke-width="2" fill="none" opacity="{max(.04, .2-i*.008):.2f}"/>')
    p.append(f'<path d="M-20 1500 C120 1330 260 1240 420 1230 C560 1222 640 1300 760 1420 L820 {H} L-20 {H} Z" fill="#17120f"/>')
    # bina (ışıklı pencere)
    p.append('<rect x="250" y="1120" width="230" height="130" fill="#0f0c0a"/><path d="M235 1122 L365 1050 L495 1122 Z" fill="#0f0c0a"/>')
    p.append('<rect x="300" y="1160" width="44" height="50" fill="#f1cf86" opacity=".85"/><circle cx="322" cy="1185" r="90" fill="url(#lamba)"/>')
    # uçurtma ve tel
    kx, ky = 760, 360
    p.append(f'<path d="M420 1120 Q600 700 {kx} {ky+70}" stroke="#d9ccb2" stroke-width="2.5" fill="none" opacity=".85"/>')
    p.append(f'<path d="M{kx} {ky} L{kx+70} {ky+60} L{kx} {ky+170} L{kx-70} {ky+60} Z" fill="#cdbfa8" opacity=".9"/>')
    p.append(f'<path d="M{kx} {ky} V{ky+170} M{kx-70} {ky+60} H{kx+70}" stroke="#5a4a3c" stroke-width="3"/>')
    p.append(f'<path d="M{kx} {ky+170} q-30 40 0 80 t0 80 t-10 70" stroke="#cdbfa8" stroke-width="2" fill="none" opacity=".7"/>')
    # rüzgâr çizgileri
    for _ in range(14):
        x = random.randint(-100, W); y = random.randint(200, 1300); w = random.randint(80, 200)
        p.append(f'<path d="M{x} {y} q{w/2} -14 {w} 0" stroke="{KREM}" stroke-width="2" fill="none" opacity=".18"/>')
    return svg(''.join(p))


def oda():
    """İçeride: lamba ışığında masa, telefon ahizesi ve alıcı düzeneği."""
    random.seed(4)
    p = [f'<rect width="{W}" height="{H}" fill="#120d0a"/>', '<circle cx="300" cy="820" r="460" fill="url(#lamba)"/>']
    # gaz lambası
    p.append('<path d="M270 980 h60 l10 40 h-80 Z" fill="#3a2a1d"/><ellipse cx="300" cy="900" rx="48" ry="80" fill="#e9dcc2" opacity=".35"/><path d="M300 860 c-12 24 -10 40 0 48 c10 -8 12 -24 0 -48 Z" fill="#f6dfa8"/>')
    # masa
    p.append(f'<rect x="0" y="1020" width="{W}" height="{H-1020}" fill="#3b2a1e"/>')
    for i in range(26):
        y = 1040 + i*34
        p.append(f'<path d="M0 {y} Q{W/2} {y+random.randint(-10, 10)} {W} {y}" stroke="#2a1d14" stroke-width="3" fill="none" opacity=".7"/>')
    # alıcı kutusu (ahşap, pirinç düğmeler, bobin)
    p.append('<rect x="420" y="1080" width="480" height="300" fill="#5a3f2b" stroke="#2a1d14" stroke-width="6"/>')
    for i, x in enumerate((480, 560, 640)):
        p.append(f'<circle cx="{x}" cy="1150" r="24" fill="#a88a5a"/><circle cx="{x}" cy="1150" r="9" fill="#5a4220"/>')
    p.append('<rect x="720" y="1120" width="140" height="60" rx="30" fill="#7a5f32"/>')
    for k in range(9):
        p.append(f'<line x1="{732+k*14}" y1="1122" x2="{732+k*14}" y2="1178" stroke="#4a361c" stroke-width="3"/>')
    p.append('<rect x="460" y="1230" width="400" height="20" fill="#2a1d14"/>')
    # anten teli kutuya giriyor
    p.append('<path d="M900 1100 Q1000 900 1080 700" stroke="#d9ccb2" stroke-width="3" fill="none"/>')
    # ahize (kulaklık) ve kablosu
    p.append('<path d="M640 1380 C640 1500 420 1480 360 1560" stroke="#1a130f" stroke-width="8" fill="none"/>')
    p.append('<g transform="rotate(-20 330 1600)"><rect x="300" y="1540" width="60" height="150" rx="20" fill="#1a130f"/><ellipse cx="330" cy="1540" rx="70" ry="30" fill="#1a130f"/><ellipse cx="330" cy="1535" rx="54" ry="20" fill="#3a2a20"/></g>')
    # defter
    p.append('<g transform="rotate(5 760 1600)"><rect x="620" y="1500" width="300" height="220" fill="#e9dcc2"/>')
    for i in range(6):
        p.append(f'<line x1="645" y1="{1540+i*28}" x2="{880-random.randint(0, 80)}" y2="{1540+i*28}" stroke="#3a2a20" stroke-width="3" opacity=".7"/>')
    p.append('<text x="770" y="1700" text-anchor="middle" font-family="Literata" font-style="italic" font-size="34" fill="#3a2a20">12.30 · 1.10 · 2.20</text></g>')
    return svg(''.join(p))


def okyanus():
    """Atlantik haritası: Poldhu'dan St. John's'a kavisli yol ve üç nokta."""
    random.seed(12)
    p = [f'<rect width="{W}" height="{H}" fill="#e3d4b6"/>']
    # eski kâğıt lekeleri
    for _ in range(10):
        p.append(f'<ellipse cx="{random.randint(0, W)}" cy="{random.randint(0, H)}" rx="{random.randint(120, 300)}" ry="{random.randint(80, 200)}" fill="#c9b48e" opacity=".25" filter="url(#bul)"/>')
    # enlem-boylam çizgileri
    for y in range(500, 1700, 120):
        p.append(f'<path d="M0 {y} Q540 {y-40} {W} {y}" stroke="#8a7458" stroke-width="1.5" fill="none" opacity=".35"/>')
    for x in range(60, W, 140):
        p.append(f'<line x1="{x}" y1="420" x2="{x+40}" y2="1720" stroke="#8a7458" stroke-width="1.5" opacity=".3"/>')
    # kıyılar (basitleştirilmiş, mürekkep çizimi)
    p.append('<path d="M-10 820 C60 800 120 840 140 900 C150 960 110 1010 160 1060 C200 1100 150 1180 90 1200 C40 1215 10 1260 -10 1290" stroke="#3a2a20" stroke-width="4" fill="#cdb894"/>')
    p.append('<path d="M1090 980 C1030 990 990 1040 1000 1090 C1010 1130 970 1160 990 1210 C1010 1250 1060 1260 1090 1300" stroke="#3a2a20" stroke-width="4" fill="#cdb894"/>')
    # yol ve noktalar
    p.append('<path d="M120 1060 Q540 760 1010 1170" stroke="#5a3f2b" stroke-width="5" fill="none" stroke-dasharray="14 16"/>')
    for x, y in ((120, 1060), (1010, 1170)):
        p.append(f'<circle cx="{x}" cy="{y}" r="16" fill="#8b2e1e"/><circle cx="{x}" cy="{y}" r="30" fill="none" stroke="#8b2e1e" stroke-width="3"/>')
    p.append(f'<text x="160" y="1150" font-family="Barlow Condensed" font-weight="700" font-size="40" fill="{MUR}" letter-spacing="2">ST. JOHN\'S</text>')
    p.append(f'<text x="880" y="1270" font-family="Barlow Condensed" font-weight="700" font-size="40" fill="{MUR}" letter-spacing="2">POLDHU</text>')
    p.append('<text x="540" y="1380" text-anchor="middle" font-family="Literata" font-style="italic" font-size="44" fill="#3a2a20">Atlantik · ~3.500 km</text>')
    for k in range(3):
        p.append(f'<circle cx="{470+k*70}" cy="870" r="18" fill="#8b2e1e"/>')
    return svg(''.join(p))


def suphe():
    """Şüphe: gece denizi, uzakta şimşek, havada cızırtı çizgileri ve soru işareti."""
    random.seed(33)
    p = [f'<rect width="{W}" height="{H}" fill="#14100d"/>', bulutlar(14, 100, 900, .08)]
    p.append(f'<rect x="0" y="1250" width="{W}" height="{H-1250}" fill="url(#deniz)"/>')
    p.append('<path d="M800 520 L740 760 L800 760 L720 1000 L860 720 L800 720 L870 520 Z" fill="#efe2c4" opacity=".75"/>')
    p.append('<ellipse cx="780" cy="760" rx="300" ry="380" fill="#efe2c4" opacity=".06" filter="url(#bul)"/>')
    # cızırtı dalgası (gürültülü sinyal)
    pts = []
    for i in range(0, W+1, 12):
        pts.append(f'{i},{1060 + random.randint(-50, 50) * (0.4 + 0.6*random.random()):.0f}')
    p.append(f'<polyline points="{" ".join(pts)}" stroke="#d9ccb2" stroke-width="3" fill="none" opacity=".6"/>')
    p.append(f'<text x="540" y="860" text-anchor="middle" font-family="Literata" font-weight="700" font-size="420" fill="{KREM}" opacity=".12">?</text>')
    return svg(''.join(p))


def gemi():
    """SS Philadelphia, Şubat 1902: gece güvertede Mors yazıcısının kâğıt şeridi."""
    random.seed(44)
    p = [f'<rect width="{W}" height="{H}" fill="#120e0b"/>', bulutlar(10, 100, 600, .07)]
    for _ in range(80):
        p.append(f'<circle cx="{random.randint(0, W)}" cy="{random.randint(0, 700)}" r="{random.choice((1, 2, 2))}" fill="{KREM}" opacity="{random.uniform(.3, .8):.2f}"/>')
    # buharlı gemi silueti
    c = '#0b0907'
    p.append(f'<rect x="0" y="880" width="{W}" height="200" fill="url(#deniz)"/>')
    p.append(f'<path d="M-20 820 H1000 L940 900 H40 Z" fill="{c}"/>')
    for x in (300, 520):
        p.append(f'<rect x="{x}" y="600" width="90" height="220" fill="{c}"/><rect x="{x}" y="590" width="90" height="26" fill="#3a2a20"/>')
    for x in range(80, 960, 70):
        p.append(f'<circle cx="{x}" cy="850" r="9" fill="#f1cf86" opacity=".7"/>')
    p.append(f'<line x1="160" y1="820" x2="160" y2="480" stroke="{c}" stroke-width="10"/><line x1="800" y1="820" x2="800" y2="460" stroke="{c}" stroke-width="10"/>')
    p.append('<path d="M160 490 L800 470" stroke="#d9ccb2" stroke-width="2" opacity=".6"/>')
    # masa üstünde kâğıt şerit (Mors noktaları)
    p.append(f'<rect x="0" y="1080" width="{W}" height="{H-1080}" fill="#2f2118"/>')
    p.append('<g transform="rotate(-8 540 1450)"><rect x="-40" y="1400" width="1160" height="110" fill="#e9dcc2"/>')
    x = 30
    for grup in ('...', '...', '...', '...', '...', '...'):
        for ch in grup:
            p.append(f'<circle cx="{x}" cy="1455" r="11" fill="#3a2a20"/>'); x += 34
        x += 70
    p.append('</g>')
    p.append('<text x="680" y="1700" font-family="Literata" font-style="italic" font-size="40" fill="#cdbfa8" transform="rotate(-8 680 1700)">A. R. Mills — kaptan</text>')
    return svg(''.join(p))


def sayfa(govde, arka='transparent'):
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}
html,body{{margin:0;width:{W}px;height:{H}px;background:{arka};overflow:hidden}}
.k{{position:absolute;left:80px;right:80px;font-family:'Literata',serif;color:{KREM};text-shadow:0 3px 18px rgba(0,0,0,.9),0 1px 3px rgba(0,0,0,.95)}}
.etk{{font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:{ALTIN};font-size:44px}}
.b{{font-size:84px;font-weight:700;line-height:1.08}}
.s{{font-size:40px;line-height:1.35;opacity:.92}}
.alt{{position:absolute;left:70px;right:70px;top:1440px;text-align:center;font-family:'Literata',serif;font-weight:700;font-size:66px;line-height:1.18;color:{KREM};
 text-shadow:0 0 6px #000,0 3px 14px rgba(0,0,0,.95),0 0 30px rgba(0,0,0,.8)}}
.alt span{{background:rgba(18,13,10,.72);padding:6px 22px;border-radius:14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}}
.alt b{{color:{ALTIN}}}
</style></head><body>{govde}</body></html>'''


BASLIK = {
    'h1': '<div class="k" style="top:200px"><div class="etk">12 Aralık 1901 · Newfoundland</div><div class="b" style="margin-top:24px">125 yıl önce bugün…</div></div>',
    'h2': '<div class="k" style="top:200px"><div class="etk">Signal Hill</div><div class="b" style="margin-top:24px">Kulakta bir ahize</div></div>',
    'h3': '<div class="k" style="top:200px;text-shadow:none"><div class="etk" style="color:#7a3a1e">Mors alfabesinde “S”</div><div class="b" style="margin-top:24px;color:#2a1d14">Üç kısa nokta</div></div>',
    'h4': '<div class="k" style="top:200px"><div class="etk">Kanıt yok</div><div class="b" style="margin-top:24px">Gerçekten duydu mu?</div></div>',
    'h5': '<div class="k" style="top:200px"><div class="etk">Şubat 1902 · SS Philadelphia</div><div class="b" style="margin-top:24px">Bu kez kâğıtta</div></div>',
}


async def main():
    alt = json.load(open(f'{D}/altyazi.json'))
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H})
        for ad, f in (('bg_tepe', tepe()), ('bg_oda', oda()), ('bg_okyanus', okyanus()), ('bg_suphe', suphe()), ('bg_gemi', gemi())):
            await pg.set_content(sayfa(f, '#000')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(250)
            await pg.screenshot(path=f'{D}/{ad}.png')
        for ad, gv in BASLIK.items():
            await pg.set_content(sayfa(gv)); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'{D}/{ad}.png', omit_background=True)
        for i, (t, a, z) in enumerate(alt):
            await pg.set_content(sayfa(f'<div class="alt"><span>{t}</span></div>')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(120)
            await pg.screenshot(path=f'{D}/a{i:02d}.png', omit_background=True)
        amb = base64.b64encode(open('/home/claude/zamanname/statik/amblem.png', 'rb').read()).decode()
        son = f'''<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#3a2a20,#120e0c 70%)"></div>
<img src="data:image/png;base64,{amb}" style="position:absolute;left:290px;top:430px;width:500px;height:500px;border-radius:50%;box-shadow:0 0 80px rgba(217,178,106,.25)">
<div class="k" style="top:1020px;text-align:center"><div class="s">Kesin olanlar ve tartışılanlar:</div>
<div class="b" style="font-size:96px;color:{ALTIN};margin-top:26px">zamanname.com</div>
<div class="s" style="margin-top:40px">Yeni hikâyeler için abone ol</div></div>'''
        await pg.set_content(sayfa(son, '#120e0c')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{D}/son.png')
        await b.close()

asyncio.run(main())
