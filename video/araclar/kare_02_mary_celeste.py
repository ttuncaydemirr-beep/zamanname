"""Zamanname Shorts 2: Mary Celeste 1872 — katman PNG'leri."""
import asyncio, random, base64
from playwright.async_api import async_playwright

W, H = 1080, 1920
FONTS = open('/tmp/yt/fonts.css').read()
KREM, ALTIN = '#efe6d6', '#d9b26a'
D = '/tmp/yt/s2'


def gemi(x, y, s, yirtik=True):
    """İki direkli brigantin silueti; (x,y) su hattı ortası, s ölçek."""
    c = '#0f0d0c'
    p = []
    # gövde
    p.append(f'<path d="M{x-150*s} {y-28*s} L{x+170*s} {y-28*s} L{x+205*s} {y-52*s} L{x+130*s} {y+8*s} L{x-120*s} {y+8*s} Z" fill="{c}"/>')
    # cıvadra
    p.append(f'<line x1="{x+190*s}" y1="{y-45*s}" x2="{x+300*s}" y2="{y-95*s}" stroke="{c}" stroke-width="{5*s}"/>')
    for mx, mh in ((x-50*s, 330*s), (x+80*s, 370*s)):
        p.append(f'<rect x="{mx-4*s}" y="{y-28*s-mh}" width="{8*s}" height="{mh}" fill="{c}"/>')
    # ön direk kare yelkenler (yırtık)
    fx = x + 80*s
    for i, (w, top) in enumerate(((120, 340), (100, 260), (80, 190))):
        t = y - 28*s - top*s
        h = 62*s
        if yirtik and i == 1:
            p.append(f'<path d="M{fx-w*s/2} {t} L{fx+w*s/2} {t} L{fx+w*s/2-10*s} {t+h*0.55} L{fx+10*s} {t+h*0.35} L{fx-8*s} {t+h} L{fx-w*s/2+6*s} {t+h*0.8} Z" fill="#cdbfa8" opacity=".55"/>')
        else:
            p.append(f'<path d="M{fx-w*s/2} {t} Q{fx} {t+12*s} {fx+w*s/2} {t} L{fx+w*s/2-6*s} {t+h} Q{fx} {t+h+10*s} {fx-w*s/2+6*s} {t+h} Z" fill="#cdbfa8" opacity=".55"/>')
    # arka direk yan yelken (yırtık, sarkık)
    ax = x - 50*s
    p.append(f'<path d="M{ax+4*s} {y-340*s} L{ax+4*s} {y-60*s} L{ax-150*s} {y-55*s} L{ax-110*s} {y-150*s} L{ax-60*s} {y-140*s} L{ax-40*s} {y-260*s} Z" fill="#cdbfa8" opacity="{.35 if yirtik else .55}"/>')
    # halatlar
    for a, b in ((x-50*s, x-150*s), (x+80*s, x+190*s), (x+80*s, x-50*s)):
        p.append(f'<line x1="{a}" y1="{y-28*s-330*s}" x2="{b}" y2="{y-34*s}" stroke="{c}" stroke-width="{1.6*s}" opacity=".8"/>')
    return ''.join(p)


def sahne(yakin: bool) -> str:
    random.seed(11 if yakin else 5)
    ufuk = 1180
    dalgalar = ''.join(
        f'<path d="M{random.randint(-200, W)} {ufuk+20+i*30} q60 -10 120 0 t120 0" stroke="#8a7766" stroke-width="2" fill="none" opacity="{max(0.04, 0.22-i*0.008):.3f}"/>'
        for i in range(26))
    sis = ''.join(f'<ellipse cx="{random.randint(0, W)}" cy="{random.randint(ufuk-260, ufuk+60)}" rx="{random.randint(200, 420)}" ry="{random.randint(40, 90)}" fill="#bfb2a2" opacity=".07" filter="url(#bul)"/>' for _ in range(14))
    g = gemi(470, ufuk + 140, 1.9, True) if yakin else gemi(620, ufuk + 6, 0.55, True)
    yansima = f'<g transform="translate(0 {2*(ufuk+140)}) scale(1 -1)" opacity=".18">{g}</g>' if yakin else ''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
<linearGradient id="gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1714"/><stop offset=".6" stop-color="#4a3e34"/><stop offset="1" stop-color="#7a6655"/></linearGradient>
<linearGradient id="deniz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a312a"/><stop offset="1" stop-color="#0e0c0b"/></linearGradient>
<radialGradient id="ay" cx="300" cy="760" r="380" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e6d6b8" stop-opacity=".35"/><stop offset="1" stop-color="#e6d6b8" stop-opacity="0"/></radialGradient>
<filter id="bul" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#gok)"/><rect width="{W}" height="{H}" fill="url(#ay)"/>
<circle cx="300" cy="760" r="62" fill="#e9dcc2" opacity=".9"/>
<rect x="0" y="{ufuk}" width="{W}" height="{H-ufuk}" fill="url(#deniz)"/>{dalgalar}{yansima}{g}{sis}
</svg>'''


def sayfa(govde, arka='transparent'):
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}
html,body{{margin:0;width:{W}px;height:{H}px;background:{arka};overflow:hidden}}
.k{{position:absolute;left:90px;right:90px;font-family:'Literata',serif;color:{KREM};text-shadow:0 3px 18px rgba(0,0,0,.85),0 1px 3px rgba(0,0,0,.9)}}
.etk{{font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:{ALTIN};font-size:44px}}
.b{{font-size:84px;font-weight:700;line-height:1.08}}
.m{{font-size:60px;line-height:1.25;font-weight:500}}
.s{{font-size:40px;line-height:1.35;opacity:.92}}
</style></head><body>{govde}</body></html>'''


METIN = {
    't1': '<div class="k" style="top:260px"><div class="etk">Aralık 1872 · Atlantik</div><div class="b" style="margin-top:28px">Ufukta bir gemi sürükleniyordu…</div></div>',
    't2': '<div class="k" style="top:260px"><div class="b" style="font-size:104px">Güvertede tek bir insan yoktu.</div></div>',
    't3': '<div class="k" style="top:220px"><div class="m">Yük yerindeydi. Altı ay yetecek yiyecek ve su da.</div><div class="m" style="margin-top:36px;color:#d9b26a">Eksik olan: filika, seyir aletleri…<br>ve on kişi.</div></div>',
    't4': '<div class="k" style="top:240px"><div class="m">Kaptan, eşi, iki yaşındaki kızları ve yedi denizci.</div><div class="s" style="margin-top:34px">Hiçbirinden bir daha haber alınamadı.</div></div>',
    't5': '<div class="k" style="top:240px"><div class="m">Masadaki sıcak çay hikâyesi mi? Bir yazarın kurgusuydu.</div><div class="m" style="margin-top:40px;color:#d9b26a">Peki gerçekte ne oldu?</div></div>',
}


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H})
        for ad, yk in (('bg_uzak', False), ('bg_yakin', True)):
            await pg.set_content(sayfa(sahne(yk), '#000')); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'{D}/{ad}.png')
        for ad, gv in METIN.items():
            await pg.set_content(sayfa(gv)); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'{D}/{ad}.png', omit_background=True)
        amb = base64.b64encode(open('/home/claude/zamanname/statik/amblem.png', 'rb').read()).decode()
        son = f'''<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#3a2a20,#120e0c 70%)"></div>
<img src="data:image/png;base64,{amb}" style="position:absolute;left:290px;top:430px;width:500px;height:500px;border-radius:50%;box-shadow:0 0 80px rgba(217,178,106,.25)">
<div class="k" style="top:1020px;text-align:center"><div class="s">Bilinenler, teoriler ve uydurmalar:</div>
<div class="b" style="font-size:96px;color:#d9b26a;margin-top:26px">zamanname.com</div>
<div class="s" style="margin-top:40px">Yeni hikâyeler için abone ol</div></div>'''
        await pg.set_content(sayfa(son, '#120e0c')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{D}/son.png')
        await b.close()

asyncio.run(main())
