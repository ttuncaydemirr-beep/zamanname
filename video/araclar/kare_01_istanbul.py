"""Zamanname ilk YouTube Shorts: İstanbul Depremi 1509 — katman PNG'leri üretir."""
import asyncio, random
from playwright.async_api import async_playwright

W, H = 1080, 1920
FONTS = open('/tmp/yt/fonts.css').read()
KREM, ALTIN, KOR = '#efe6d6', '#d9b26a', '#e8894a'


def skyline(yikik: bool) -> str:
    random.seed(7)
    g = []
    base = 1260  # kıyı çizgisi
    # surlar
    wall = f'<rect x="0" y="{base-70}" width="{W}" height="70" fill="#120f0d"/>'
    towers = []
    for i, x in enumerate(range(20, W, 120)):
        h = 110
        if yikik and i in (2, 5, 7):
            towers.append(f'<path d="M{x} {base} L{x} {base-60} L{x+18} {base-78} L{x+34} {base-52} L{x+56} {base-66} L{x+56} {base} Z" fill="#120f0d"/>')
        else:
            towers.append(f'<rect x="{x}" y="{base-h}" width="56" height="{h}" fill="#120f0d"/>' +
                          ''.join(f'<rect x="{x+k*14}" y="{base-h-14}" width="9" height="14" fill="#120f0d"/>' for k in range(4)))
    if yikik:
        wall = (f'<path d="M0 {base-70} L300 {base-70} L330 {base-30} L360 {base-55} L395 {base-20} L420 {base-70} '
                f'L700 {base-70} L725 {base-25} L760 {base-48} L790 {base-70} L{W} {base-70} L{W} {base} L0 {base} Z" fill="#120f0d"/>')
    # camiler: (x merkez, kubbe yarıçapı, minare sayısı, minare boyu)
    camiler = [(250, 120, 2, 330), (620, 150, 4, 380), (900, 95, 2, 280)]
    for ci, (cx, r, nm, mh) in enumerate(camiler):
        top = base - 230
        body = f'<rect x="{cx-r-40}" y="{top}" width="{2*r+80}" height="170" fill="#0e0b09"/>'
        if yikik and ci == 0:
            dome = f'<path d="M{cx-r} {top} A{r} {r} 0 0 1 {cx-10} {top-r+8} L{cx+15} {top-r*0.55} L{cx-5} {top-r*0.35} L{cx+30} {top-r*0.2} L{cx+r} {top} Z" fill="#0e0b09"/>'
        else:
            dome = (f'<path d="M{cx-r} {top} A{r} {r} 0 0 1 {cx+r} {top} Z" fill="#0e0b09"/>'
                    f'<rect x="{cx-3}" y="{top-r-34}" width="6" height="36" fill="#0e0b09"/>')
            for s in (-1, 1):
                sx = cx + s * (r + 10)
                dome += f'<path d="M{sx-38} {top+12} A38 38 0 0 1 {sx+38} {top+12} Z" fill="#0e0b09"/>'
        mins = ''
        offs = [-(r + 60), r + 60] if nm == 2 else [-(r + 60), -(r + 25), r + 25, r + 60]
        for mi, ox in enumerate(offs):
            mx = cx + ox
            h = mh
            kirik = yikik and ((ci == 1 and mi in (0, 3)) or (ci == 2 and mi == 1))
            if kirik:
                h = int(mh * 0.45)
                mins += (f'<path d="M{mx-9} {base-60} L{mx-9} {base-60-h} L{mx-2} {base-60-h-18} L{mx+4} {base-60-h+6} L{mx+9} {base-60-h-8} L{mx+9} {base-60} Z" fill="#0e0b09"/>')
            else:
                y0 = base - 60 - h
                mins += (f'<rect x="{mx-9}" y="{y0}" width="18" height="{h}" fill="#0e0b09"/>'
                         f'<rect x="{mx-14}" y="{y0+h*0.35}" width="28" height="7" fill="#0e0b09"/>'
                         f'<path d="M{mx-10} {y0} L{mx} {y0-60} L{mx+10} {y0} Z" fill="#0e0b09"/>')
        g.append(mins + body + dome)
    # evler
    evler = ''
    for x in range(0, W, 46):
        h = random.randint(40, 90)
        if yikik and random.random() < 0.45:
            h = random.randint(10, 35)
        evler += f'<rect x="{x}" y="{base-60-h}" width="40" height="{h}" fill="#17120f"/>'
        if not yikik and random.random() < 0.35:
            evler += f'<rect x="{x+14}" y="{base-60-h+14}" width="8" height="10" fill="{KOR}" opacity=".75"/>'
    toz = ''
    if yikik:
        for i in range(26):
            x, y, rr = random.randint(0, W), random.randint(base - 380, base - 40), random.randint(60, 160)
            toz += f'<circle cx="{x}" cy="{y}" r="{rr}" fill="#8a6a52" opacity=".10" filter="url(#bul)"/>'
    deniz = (f'<rect x="0" y="{base}" width="{W}" height="{H-base}" fill="url(#deniz)"/>'
             + ''.join(f'<rect x="{random.randint(0, W-200)}" y="{base+30+i*38}" width="{random.randint(60, 220)}" height="3" fill="{KOR}" opacity="{0.25-i*0.012:.3f}"/>' for i in range(18)))
    ay = '<circle cx="850" cy="700" r="80" fill="#e8894a"/>' if not yikik else '<circle cx="850" cy="700" r="80" fill="#c4643a" opacity=".85"/>'
    yildiz = ''.join(f'<circle cx="{random.randint(0, W)}" cy="{random.randint(60, 1000)}" r="{random.choice([1.5, 2, 2.5])}" fill="#efe6d6" opacity=".5"/>' for _ in range(60))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
<linearGradient id="gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15110f"/><stop offset=".55" stop-color="#3a2a20"/><stop offset="1" stop-color="#5a3a26"/></linearGradient>
<radialGradient id="hale" cx="850" cy="700" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8894a" stop-opacity=".45"/><stop offset="1" stop-color="#e8894a" stop-opacity="0"/></radialGradient>
<filter id="bul" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter><linearGradient id="deniz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1f19"/><stop offset="1" stop-color="#0d0a08"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#gok)"/>{yildiz}<rect width="{W}" height="{H}" fill="url(#hale)"/>{ay}
{evler}{''.join(g)}{''.join(towers)}{wall}{toz}{deniz}

</svg>'''


def sayfa(govde: str, arka: str = 'transparent') -> str:
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}
html,body{{margin:0;width:{W}px;height:{H}px;background:{arka};overflow:hidden}}
.k{{position:absolute;left:90px;right:90px;font-family:'Literata',serif;color:{KREM};text-shadow:0 3px 18px rgba(0,0,0,.85),0 1px 3px rgba(0,0,0,.9)}}
.etk{{font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:{ALTIN};font-size:44px}}
.b{{font-size:84px;font-weight:700;line-height:1.08}}
.m{{font-size:60px;line-height:1.25;font-weight:500}}
.s{{font-size:40px;line-height:1.35;opacity:.92}}
.kaynak{{font-size:30px;opacity:.75;margin-top:26px}}
</style></head><body>{govde}</body></html>'''


METINLER = {
    't1': '<div class="k" style="top:300px"><div class="etk">10 Eylül 1509 · İstanbul</div><div class="b" style="margin-top:28px">Şehir her zamanki gibi uyuyordu…</div></div>',
    't2': '<div class="k" style="top:330px"><div class="b" style="font-size:120px">Sonra<br>yer sarsıldı.</div></div>',
    't3': '<div class="k" style="top:200px"><div class="m"><b style="color:#d9b26a">109 cami</b>, binden fazla ev ve surların onlarca kulesi yıkıldı ya da ağır hasar gördü.</div><div class="s" style="margin-top:34px">Kaç kişinin öldüğü bilinmiyor: kaynaklar 1.000 ile 13.000 arasında rakamlar veriyor.</div></div>',
    't4': '<div class="k" style="top:330px;text-align:center"><div class="s">Halk bu felakete bir ad verdi:</div><div class="b" style="font-size:132px;color:#d9b26a;margin-top:30px">Küçük<br>Kıyamet</div><div class="s" style="margin-top:22px;font-style:italic">Kıyâmet-i Suğrâ</div></div>',
    't5': '<div class="k" style="top:300px"><div class="m">Artçılar haftalarca sürdü. İnsanlar evlerine giremedi, çadırlarda yaşadı.</div><div class="m" style="margin-top:40px;color:#d9b26a">Ama asıl hikâye, şehrin yeniden nasıl kurulduğuydu…</div></div>',
    't6': '',
}


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H})
        for ad, yk in (('bg_saglam', False), ('bg_yikik', True)):
            await pg.set_content(sayfa(skyline(yk), '#000'))
            await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'/tmp/yt/{ad}.png')
        for ad, gv in METINLER.items():
            if not gv:
                continue
            await pg.set_content(sayfa(gv))
            await pg.evaluate('document.fonts.ready')
            await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'/tmp/yt/{ad}.png', omit_background=True)
        # kapanış kartı
        import base64
        amb = base64.b64encode(open('/home/claude/zamanname/statik/amblem.png', 'rb').read()).decode()
        son = f'''<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#3a2a20,#120e0c 70%)"></div>
<img src="data:image/png;base64,{amb}" style="position:absolute;left:290px;top:430px;width:500px;height:500px;border-radius:50%;box-shadow:0 0 80px rgba(217,178,106,.25)">
<div class="k" style="top:1020px;text-align:center"><div class="s">Hikâyenin devamı, kaynakları ve küçük bir test:</div>
<div class="b" style="font-size:96px;color:#d9b26a;margin-top:26px">zamanname.com</div>
<div class="s" style="margin-top:40px">Yeni hikâyeler için abone ol</div></div>'''
        await pg.set_content(sayfa(son, '#120e0c'))
        await pg.evaluate('document.fonts.ready')
        await pg.wait_for_timeout(300)
        await pg.screenshot(path='/tmp/yt/son.png')
        await b.close()

asyncio.run(main())
