"""Zamanname YouTube kanal kapağı (2560x1440; her cihazda görünen güvenli alan ortadaki 1546x423)."""
import asyncio, base64
from playwright.async_api import async_playwright

W, H = 2560, 1440
FONTS = open('/tmp/yt/fonts.css').read()
AMB = base64.b64encode(open('/home/claude/zamanname/statik/amblem.png', 'rb').read()).decode()
C = '#e8d7b4'  # siluet çizgisi (krem)


def siluetler():
    """Masaüstünde görünen kenar şeritlerinde (x<507 ve x>2053) çağ siluetleri; zemin y=900."""
    y = 900
    o = 'stroke="%s" stroke-width="4" fill="none" opacity=".55"' % C
    s = [f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="{C}" stroke-width="2" opacity=".22"/>']
    # sol: piramitler, antik sütunlar
    s.append(f'<path d="M30 {y} L150 {y-140} L270 {y} M210 {y} L280 {y-82} L350 {y}" {o}/>')
    s.append(f'<path d="M370 {y} V{y-120} M405 {y} V{y-120} M440 {y} V{y-120} M475 {y} V{y-120} M352 {y-120} H493 L422 {y-165} Z" {o}/>')
    # sağ: buharlı tren, çift kanatlı uçak, roket ve yıldızlar
    s.append(f'<path d="M2090 {y-16} h190 v-76 h-50 v-50 h-40 v50 h-100 Z M2106 {y-92} v-42 h26 v42" {o}/>')
    for cx in (2122, 2188, 2254):
        s.append(f'<circle cx="{cx}" cy="{y-12}" r="15" {o}/>')
    s.append(f'<path d="M2300 {y-250} h140 M2308 {y-216} h124 M2350 {y-250} v34 M2405 {y-250} v34 M2316 {y-233} h134 l18 -8" {o}/>')
    s.append(f'<path d="M2440 {y} l16 -32 v-140 q16 -50 32 0 v140 l16 32 Z" {o}/><circle cx="2472" cy="{y-130}" r="8" {o}/>')
    for x, yy, r in ((2150, 600, 3), (2240, 650, 2), (2380, 580, 3), (2500, 640, 2), (2330, 700, 2), (120, 610, 2), (380, 640, 3)):
        s.append(f'<circle cx="{x}" cy="{yy}" r="{r}" fill="{C}" opacity=".55"/>')
    return ''.join(s)


HTML = f'''<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}
html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden}}
body{{background:radial-gradient(ellipse at 50% 45%,#3d2c21 0%,#1e1612 55%,#110c09 100%)}}
.svg{{position:absolute;inset:0}}
.orta{{position:absolute;left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;justify-content:center;gap:56px;padding:0 40px;box-sizing:border-box}}
.orta img{{width:300px;height:300px;border-radius:50%;box-shadow:0 0 70px rgba(217,178,106,.3)}}
.ad{{font-family:'Literata',serif;font-weight:700;font-size:150px;color:#efe6d6;line-height:1;letter-spacing:.01em}}
.slogan{{font-family:'Literata',serif;font-style:italic;font-size:62px;color:#d9b26a;margin-top:18px}}
.alt{{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:40px;letter-spacing:.2em;text-transform:uppercase;color:#cdbfa8;margin-top:22px}}
</style></head><body>
<svg class="svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">
<filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .4 0 0 0 0 .3 0 0 0 .08 0"/></filter>
{siluetler()}
<rect width="{W}" height="{H}" filter="url(#g)"/>
</svg>
<div class="orta"><img src="data:image/png;base64,{AMB}"><div>
<div class="ad">Zamanname</div><div class="slogan">Tarih, hikâye gibi</div>
<div class="alt">Kısa tarih hikâyeleri · zamanname.com</div></div></div>
</body></html>'''


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H})
        await pg.set_content(HTML); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='/tmp/yt/kanal-kapagi.png')
        await b.close()

asyncio.run(main())
