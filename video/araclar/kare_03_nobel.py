"""Zamanname Shorts 3: İlk Nobel Töreni 1901 — sahne ve alt yazı katmanları (Playwright)."""
import asyncio, random, base64, json
from playwright.async_api import async_playwright

W, H = 1080, 1920
FONTS = open('/tmp/yt/fonts.css').read()
KREM, ALTIN, MUR = '#efe6d6', '#d9b26a', '#0f0d0c'
D = '/tmp/yt/s3'

DEFS = '''<defs>
<linearGradient id="gece" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14100d"/><stop offset=".7" stop-color="#3a2c22"/><stop offset="1" stop-color="#5a4434"/></linearGradient>
<radialGradient id="isik" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f3d9a0" stop-opacity=".55"/><stop offset="1" stop-color="#f3d9a0" stop-opacity="0"/></radialGradient>
<radialGradient id="mum" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6dfa8" stop-opacity=".6"/><stop offset=".5" stop-color="#c98f4a" stop-opacity=".18"/><stop offset="1" stop-color="#c98f4a" stop-opacity="0"/></radialGradient>
<filter id="bul" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>
<filter id="gren"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  0 0 0 .09 0"/></filter>
</defs>'''


def svg(ic):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}{ic}<rect width="{W}" height="{H}" filter="url(#gren)"/></svg>'


def liman():
    """Stockholm, Nybroviken: kar yağan gece, ışıklı akademi binası, koyda yansıma."""
    random.seed(7)
    su = 1250
    p = [f'<rect width="{W}" height="{H}" fill="url(#gece)"/>']
    # uzak siluet şehir
    x = -20
    while x < W:
        w = random.randint(50, 110); h = random.randint(120, 260)
        p.append(f'<rect x="{x}" y="{su-h}" width="{w}" height="{h}" fill="#1d1612"/>')
        x += w - 6
    # akademi binası (ortada, ışıklı pencereler, üçgen alınlık)
    bx, bw, bh = 250, 580, 430
    p.append(f'<rect x="{bx}" y="{su-bh}" width="{bw}" height="{bh}" fill="#2a1f19"/>')
    p.append(f'<path d="M{bx-20} {su-bh} L{bx+bw/2} {su-bh-120} L{bx+bw+20} {su-bh} Z" fill="#2a1f19"/>')
    p.append(f'<ellipse cx="{bx+bw/2}" cy="{su-bh/2}" rx="460" ry="300" fill="url(#isik)"/>')
    for r in range(3):
        for c in range(7):
            wx = bx + 40 + c*76; wy = su - bh + 60 + r*120
            p.append(f'<rect x="{wx}" y="{wy}" width="34" height="74" rx="17" fill="#f1cf86" opacity="{.75 + .2*random.random():.2f}"/>')
    # rıhtım
    p.append(f'<rect x="0" y="{su}" width="{W}" height="14" fill="#120e0b"/>')
    # su ve yansıma
    p.append(f'<rect x="0" y="{su+14}" width="{W}" height="{H-su}" fill="#16110e"/>')
    for i in range(40):
        yy = su + 30 + i*16
        ww = random.randint(40, 200)
        p.append(f'<rect x="{bx+random.randint(0, bw)-ww/2}" y="{yy}" width="{ww}" height="3" fill="#f1cf86" opacity="{max(.03, .35-i*.008):.2f}"/>')
    # sokak lambaları
    for lx in (90, 990):
        p.append(f'<rect x="{lx-3}" y="{su-170}" width="6" height="170" fill="#0c0a08"/><circle cx="{lx}" cy="{su-176}" r="12" fill="#f6dfa8"/><circle cx="{lx}" cy="{su-176}" r="70" fill="url(#mum)"/>')
    # kar
    for _ in range(170):
        r = random.choice((2, 2, 3, 4))
        p.append(f'<circle cx="{random.randint(0, W)}" cy="{random.randint(0, su+300)}" r="{r}" fill="{KREM}" opacity="{random.uniform(.25, .8):.2f}"/>')
    return svg(''.join(p))


def masa(yakin=False):
    """Paris, 1895: mum ışığında masa, vasiyet kâğıdı, divit ve mürekkep hokkası."""
    random.seed(3)
    p = [f'<rect width="{W}" height="{H}" fill="#120d0a"/>']
    # masa yüzeyi (ahşap)
    p.append(f'<rect x="0" y="900" width="{W}" height="{H-900}" fill="#3b2a1e"/>')
    for i in range(30):
        y = 920 + i*34
        p.append(f'<path d="M0 {y} Q{W/2} {y+random.randint(-12, 12)} {W} {y}" stroke="#2a1d14" stroke-width="3" fill="none" opacity=".7"/>')
    # mum
    p.append('<circle cx="840" cy="760" r="420" fill="url(#mum)"/>')
    p.append('<rect x="815" y="800" width="50" height="230" fill="#e8dcc4"/><ellipse cx="840" cy="800" rx="25" ry="7" fill="#d9ccb2"/>')
    p.append('<path d="M840 740 C825 770 828 790 840 798 C852 790 855 770 840 740 Z" fill="#f6dfa8"/>')
    p.append('<ellipse cx="840" cy="1030" rx="80" ry="16" fill="#2a1d14"/>')
    # kâğıt (eğik)
    kag = ['<g transform="rotate(-6 470 1300)">',
           '<rect x="170" y="980" width="600" height="760" fill="#e9dcc2"/>',
           '<rect x="170" y="980" width="600" height="760" fill="none" stroke="#b9a582" stroke-width="3"/>',
           f'<text x="470" y="1075" text-anchor="middle" font-family="Literata" font-style="italic" font-size="46" fill="{MUR}">Testamente</text>']
    for i in range(17):
        ln = random.randint(380, 500) if i % 6 != 5 else random.randint(180, 300)
        kag.append(f'<path d="M220 {1130+i*34} q{ln/4} -5 {ln/2} 0 t{ln/2} 0" stroke="#3a2a20" stroke-width="3" fill="none" opacity=".75"/>')
    kag.append('<path d="M520 1700 c30 -40 60 10 90 -20 s40 30 80 -10" stroke="#3a2a20" stroke-width="4" fill="none"/>')
    kag.append('</g>')
    p += kag
    # hokka ve divit
    p.append('<path d="M840 1500 h120 l-15 90 h-90 Z" fill="#1a130f"/><ellipse cx="900" cy="1500" rx="60" ry="14" fill="#2b1f17"/>')
    p.append('<path d="M905 1495 L1010 1220 L1022 1226 L918 1500 Z" fill="#cdbfa8"/><path d="M1010 1220 q40 -90 20 -170 q-40 60 -32 165 Z" fill="#e8dcc4" opacity=".9"/>')
    if yakin:
        p.append(f'<rect width="{W}" height="{H}" fill="#000" opacity=".2"/>')
    return svg(''.join(p))


def gar():
    """Paris Gare du Nord, 1896–97: buharlı lokomotif, kayıtlı bagaj sandıkları."""
    random.seed(9)
    p = [f'<rect width="{W}" height="{H}" fill="#1a1410"/>']
    # gar çatısı kemerleri (demir)
    for i in range(5):
        p.append(f'<path d="M-200 {760-i*10} Q540 {80+i*60} 1280 {760-i*10}" stroke="#3a2c22" stroke-width="{10-i}" fill="none"/>')
    for x in range(-40, W+80, 110):
        p.append(f'<line x1="{x}" y1="300" x2="{x+30}" y2="760" stroke="#2f241c" stroke-width="5"/>')
    p.append('<ellipse cx="540" cy="420" rx="520" ry="240" fill="url(#isik)" opacity=".5"/>')
    # peron
    p.append(f'<rect x="0" y="1250" width="{W}" height="{H-1250}" fill="#241b15"/>')
    p.append(f'<rect x="0" y="1240" width="{W}" height="12" fill="#3d2e23"/>')
    # lokomotif (sol)
    c = '#0d0b09'
    p.append(f'<rect x="-60" y="900" width="560" height="260" rx="20" fill="{c}"/>')
    p.append(f'<rect x="380" y="780" width="200" height="380" fill="{c}"/>')
    p.append(f'<rect x="420" y="820" width="110" height="90" fill="#f1cf86" opacity=".7"/>')
    p.append(f'<rect x="60" y="760" width="70" height="150" fill="{c}"/><rect x="45" y="740" width="100" height="30" fill="{c}"/>')
    p.append(f'<rect x="250" y="840" width="80" height="70" rx="35" fill="{c}"/>')
    for wx, r in ((40, 70), (210, 95), (420, 95)):
        p.append(f'<circle cx="{wx}" cy="1170" r="{r}" fill="#16110d" stroke="{c}" stroke-width="14"/>')
        for a in range(0, 180, 45):
            p.append(f'<line x1="{wx}" y1="1170" x2="{wx}" y2="{1170-r+10}" stroke="{c}" stroke-width="6" transform="rotate({a} {wx} 1170)"/>')
    p.append(f'<rect x="20" y="1155" width="420" height="16" fill="{c}"/>')
    # buhar
    for _ in range(16):
        p.append(f'<ellipse cx="{random.randint(40, 420)}" cy="{random.randint(380, 760)}" rx="{random.randint(90, 200)}" ry="{random.randint(60, 120)}" fill="#cdbfa8" opacity=".12" filter="url(#bul)"/>')
    # sandıklar (sağ, üst üste)
    for sx, sy, sw, sh in ((640, 1420, 380, 230), (680, 1220, 300, 200), (600, 1650, 440, 230)):
        p.append(f'<rect x="{sx}" y="{sy}" width="{sw}" height="{sh}" fill="#5a3f2b" stroke="#2a1d14" stroke-width="6"/>')
        p.append(f'<rect x="{sx}" y="{sy+sh*0.45}" width="{sw}" height="18" fill="#2a1d14"/>')
        for k in (0.18, 0.82):
            p.append(f'<rect x="{sx+sw*k-12}" y="{sy}" width="24" height="{sh}" fill="#3a281b"/>')
        p.append(f'<rect x="{sx+sw/2-26}" y="{sy+sh*0.45-14}" width="52" height="44" fill="#a88a5a"/>')
    # bagaj etiketi
    p.append(f'<g transform="rotate(8 830 1500)"><rect x="760" y="1470" width="150" height="80" fill="#e9dcc2"/><text x="835" y="1522" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="34" fill="{MUR}">STOCKHOLM</text></g>')
    return svg(''.join(p))


def salon():
    """Tören salonu: avize, kürsü, defne çelenkli madalya (yüzsüz)."""
    random.seed(5)
    p = [f'<rect width="{W}" height="{H}" fill="#1a120d"/>']
    p.append('<ellipse cx="540" cy="520" rx="620" ry="520" fill="url(#isik)" opacity=".8"/>')
    # sütunlar
    for x in (70, 900):
        p.append(f'<rect x="{x}" y="200" width="110" height="1300" fill="#2c1f17"/><rect x="{x-14}" y="190" width="138" height="40" fill="#3a2a1f"/>')
        for k in range(4):
            p.append(f'<line x1="{x+18+k*25}" y1="240" x2="{x+18+k*25}" y2="1490" stroke="#22180f" stroke-width="5"/>')
    # avize
    p.append('<line x1="540" y1="0" x2="540" y2="240" stroke="#a88a5a" stroke-width="4"/>')
    p.append('<path d="M380 300 Q540 380 700 300" stroke="#a88a5a" stroke-width="6" fill="none"/><path d="M430 250 Q540 310 650 250" stroke="#a88a5a" stroke-width="5" fill="none"/>')
    for i in range(9):
        cx = 380 + i*40
        cy = 300 + 80*(1-((cx-540)/160)**2)*0.5
        p.append(f'<circle cx="{cx}" cy="{cy-18:.0f}" r="7" fill="#f6dfa8"/><circle cx="{cx}" cy="{cy-18:.0f}" r="34" fill="url(#mum)"/>')
    # sahne ve kürsü
    p.append(f'<rect x="0" y="1500" width="{W}" height="{H-1500}" fill="#2a1c13"/><rect x="0" y="1490" width="{W}" height="14" fill="#4a3424"/>')
    p.append('<path d="M450 1500 L470 1270 L610 1270 L630 1500 Z" fill="#3b2819"/><rect x="440" y="1250" width="200" height="30" fill="#4a3424"/>')
    # madalya: defne çelengi içinde boş disk
    mx, my = 540, 900
    p.append(f'<circle cx="{mx}" cy="{my}" r="190" fill="none" stroke="{ALTIN}" stroke-width="3" opacity=".5"/>')
    p.append(f'<circle cx="{mx}" cy="{my}" r="150" fill="#b08c4e"/><circle cx="{mx}" cy="{my}" r="132" fill="none" stroke="#7a5f32" stroke-width="4"/>')
    import math
    for a in list(range(258, 112, -13)) + [180 - x for x in range(258, 112, -13)]:
        r = math.radians(a)
        lx = mx + 178*math.cos(r); ly = my - 178*math.sin(r)
        p.append(f'<ellipse cx="{lx:.0f}" cy="{ly:.0f}" rx="11" ry="27" fill="#c9a35e" transform="rotate({-a} {lx:.0f} {ly:.0f})"/>')
    p.append(f'<text x="{mx}" y="{my+22}" text-anchor="middle" font-family="Literata" font-weight="700" font-size="64" fill="#5a4220">MCMI</text>')
    # konfeti gibi ışık tozları
    for _ in range(60):
        p.append(f'<circle cx="{random.randint(0, W)}" cy="{random.randint(0, 1450)}" r="{random.choice((2, 3))}" fill="#f1cf86" opacity="{random.uniform(.2, .6):.2f}"/>')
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


# Üst başlık katmanları (sahne başına)
BASLIK = {
    'h1': '<div class="k" style="top:200px"><div class="etk">10 Aralık 1901 · Stockholm</div><div class="b" style="margin-top:24px">125 yıl önce bugün…</div></div>',
    'h2': '<div class="k" style="top:200px"><div class="etk">Paris · 27 Kasım 1895</div><div class="b" style="margin-top:24px">Gizli bir vasiyet</div></div>',
    'h3': '<div class="k" style="top:200px"><div class="etk">Beş ödül</div><div class="b" style="margin-top:24px;font-size:66px;line-height:1.3">Fizik · Kimya · Tıp<br>Edebiyat · Barış</div></div>',
    'h4': '<div class="k" style="top:200px"><div class="etk">1896–1900</div><div class="b" style="margin-top:24px">Dört yıl süren itirazlar</div></div>',
    'h5': '<div class="k" style="top:200px"><div class="etk">Gare du Nord · Paris</div><div class="b" style="margin-top:24px">Sandıklar trene…</div></div>',
    'h6': '<div class="k" style="top:200px"><div class="etk">İlk Nobel Ödülleri</div><div class="b" style="margin-top:24px">10 Aralık 1901</div></div>',
}

# Alt yazı parçaları (metin, başlangıç, bitiş — ElevenLabs Scribe zamanları, hızlandırmadan önce)
ALTYAZI = [
    ('Tam 125 yıl önce bugün,', 0.0, 2.75),
    ("Stockholm'de bir salon doldu.", 2.75, 5.1),
    ('Dinamitin mucidi <b>Alfred Nobel</b>,', 5.1, 7.75),
    ('kimseye açmadığı bir vasiyet bırakmıştı:', 7.75, 10.9),
    ('Servetinin getirisi, her yıl', 10.9, 13.25),
    ('insanlığa en büyük yararı sağlayanlara', 13.25, 16.12),
    ('ödül olacaktı.', 16.12, 17.45),
    ('Aile şaşırdı,', 17.45, 18.8),
    ('akrabalar itiraz etti.', 18.8, 21.0),
    ('Yürütücüler senetleri sandıklara doldurup', 21.0, 24.2),
    ("trenle İsveç'e gönderdi.", 24.2, 26.5),
    ('Ve <b>10 Aralık 1901</b>’de,', 26.5, 29.33),
    ('ilk Nobel Ödülleri verildi.', 29.33, 31.5),
    ('İlk altı ödül sahibi arasında', 31.5, 34.02),
    ('tek bir İskandinav yoktu.', 34.02, 36.1),
]


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H})
        for ad, f in (('bg_liman', liman()), ('bg_masa', masa()), ('bg_masa2', masa(True)), ('bg_gar', gar()), ('bg_salon', salon())):
            await pg.set_content(sayfa(f, '#000')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(250)
            await pg.screenshot(path=f'{D}/{ad}.png')
        for ad, gv in BASLIK.items():
            await pg.set_content(sayfa(gv)); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'{D}/{ad}.png', omit_background=True)
        for i, (t, a, z) in enumerate(ALTYAZI):
            await pg.set_content(sayfa(f'<div class="alt"><span>{t}</span></div>')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(120)
            await pg.screenshot(path=f'{D}/a{i:02d}.png', omit_background=True)
        json.dump(ALTYAZI, open(f'{D}/altyazi.json', 'w'), ensure_ascii=False)
        amb = base64.b64encode(open('/home/claude/zamanname/statik/amblem.png', 'rb').read()).decode()
        son = f'''<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#3a2a20,#120e0c 70%)"></div>
<img src="data:image/png;base64,{amb}" style="position:absolute;left:290px;top:430px;width:500px;height:500px;border-radius:50%;box-shadow:0 0 80px rgba(217,178,106,.25)">
<div class="k" style="top:1020px;text-align:center"><div class="s">Vasiyetin ve ilk törenin tüm hikâyesi:</div>
<div class="b" style="font-size:96px;color:{ALTIN};margin-top:26px">zamanname.com</div>
<div class="s" style="margin-top:40px">Yeni hikâyeler için abone ol</div></div>'''
        await pg.set_content(sayfa(son, '#120e0c')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{D}/son.png')
        await b.close()

asyncio.run(main())
