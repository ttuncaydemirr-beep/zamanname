"""Hikâyeye özgü sahneleri tarayıcıda görüntüler (derlenmiş dist/ üzerinden).
Kullanım: python3 araclar/sahne_onizle.py <cikti_klasoru> <hikaye-id> [<hikaye-id> ...]
Her hikâye için: <id>-hero.png (sitedeki kırpılmış başlık görseli) ve <id>-tam.png (800x450 tam sahne).
Önce: python3 build.py && python3 build_site.py --og-yok"""
import asyncio, subprocess, sys, time, pathlib
from playwright.async_api import async_playwright

PORT = 8737
KOK = pathlib.Path(__file__).resolve().parents[1]


async def main(cikti, idler):
    cikti = pathlib.Path(cikti); cikti.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1280, 'height': 900}, device_scale_factor=1)
        for hid in idler:
            await pg.goto(f'http://localhost:{PORT}/h/{hid}/', wait_until='networkidle')
            await pg.wait_for_timeout(500)
            hero = await pg.query_selector('.r-hero')
            if hero:
                await hero.screenshot(path=str(cikti / f'{hid}-hero.png'))
            svg = await pg.evaluate("(()=>{const s=document.querySelector('.r-hero svg');return s?s.outerHTML:''})()")
            if svg:
                tam = await b.new_page(viewport={'width': 800, 'height': 450})
                buyuk = svg.replace('<svg ', '<svg width="800" height="450" ', 1)
                await tam.set_content('<html><body style="margin:0">' + buyuk + '</body></html>')
                await tam.wait_for_timeout(200)
                await tam.screenshot(path=str(cikti / f'{hid}-tam.png'))
                await tam.close()
            print(hid, 'tamam' if svg else 'SAHNE BULUNAMADI')
        await b.close()


if __name__ == '__main__':
    sunucu = subprocess.Popen([sys.executable, str(KOK / 'kontrol/adim3/sunucu.py'), str(PORT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        asyncio.run(main(sys.argv[1], sys.argv[2:]))
    finally:
        sunucu.terminate()
