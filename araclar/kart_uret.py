"""Zamanname Instagram kartları (1080x1350). Sitenin kendi sahne çizimini ve gömülü yazı tiplerini kullanır."""
import asyncio, json, sys, html, base64, pathlib
AMBLEM = "data:image/png;base64," + base64.b64encode((pathlib.Path(__file__).parent / "amblem.png").read_bytes()).decode()
from playwright.async_api import async_playwright

SITE = "file:///home/claude/tarih/index.html"
CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden;background:#F7F3EA}
#kart{position:fixed;inset:0;width:1080px;height:1350px;background:#F7F3EA;color:#2B2218;font-family:"Literata",Georgia,serif;display:flex;flex-direction:column}
#kart .sahne{position:relative;height:640px;overflow:hidden}
#kart.soru .sahne{height:520px}
#kart.soru .yil{font-size:150px}
#kart .cta{margin-top:auto;padding-bottom:34px;font-size:32px;font-weight:600;color:#745510}
#kart .sahne svg{position:absolute;inset:0;width:100%;height:100%}
#kart .yil{position:absolute;right:56px;bottom:22px;font-size:190px;line-height:1;font-weight:500;color:#F3ECDF;letter-spacing:-4px;text-shadow:0 4px 30px rgba(0,0,0,.35)}
#kart .govde{flex:1;padding:54px 64px 0;display:flex;flex-direction:column}
#kart .etiket{font-size:27px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--cc,#745510)}
#kart h1{font-size:72px;line-height:1.06;font-weight:500;margin-top:22px;letter-spacing:-1px}
#kart p{font-size:35px;line-height:1.42;color:#4A4034;margin-top:26px}
#kart .soru{font-size:48px;line-height:1.15;font-weight:500;margin-top:22px}
#kart ol{list-style:none;margin-top:28px;display:grid;gap:14px}
#kart li{font-size:31px;line-height:1.3;border:2px solid #D8CFBB;border-radius:14px;padding:14px 20px;background:#FCFAF4;display:flex;gap:16px}
#kart li b{color:#745510}
#kart .alt{margin-top:auto;padding:30px 64px 44px;display:flex;justify-content:space-between;align-items:center;border-top:2px solid #D8CFBB}
#kart .marka img{width:84px;height:84px;border-radius:50%;box-shadow:0 2px 10px rgba(43,34,24,.25)}
#kart .marka{display:flex;align-items:center;gap:20px;font-size:40px;font-weight:600}
#kart .adres{font-size:30px;color:#745510;font-weight:600}
"""

async def kart(pg, k, cikti):
    await pg.goto(f"{SITE}#h-{k['id']}")
    await pg.wait_for_selector(".r-hero svg")
    svg = await pg.eval_on_selector(".r-hero svg", "e=>e.outerHTML")
    cc = await pg.eval_on_selector("#reader > div", "e=>getComputedStyle(e).getPropertyValue('--cc')")
    e = html.escape
    if k["tur"] == "soru":
        govde = f'<span class="etiket">Kendini sına</span><div class="soru">{e(k["soru"])}</div><ol>' + "".join(
            f'<li><b>{"ABCD"[i]}</b><span>{e(s)}</span></li>' for i, s in enumerate(k["secenekler"])) + "</ol>"
    else:
        govde = f'<span class="etiket">{e(k["etiket"])}</span><h1>{e(k["baslik"])}</h1><p>{e(k["metin"])}</p><span class="cta">Hikâyenin tamamı zamanname.com&#39;da →</span>'
    yil = f'<span class="yil">{e(k["yil"])}</span>' if k.get("yil") else ""
    doc = f'<div id="kart" lang="tr" class="{k['tur']}" style="--cc:{cc.strip() or "#745510"}"><div class="sahne">{svg}{yil}</div><div class="govde">{govde}</div><div class="alt"><span class="marka"><img src="{AMBLEM}" alt="">Zamanname</span><span class="adres">zamanname.com</span></div></div>'
    await pg.evaluate("""([css,doc])=>{document.body.innerHTML=doc;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);document.documentElement.removeAttribute('data-theme');window.scrollTo(0,0)}""", [CSS, doc])
    await pg.evaluate("document.fonts.ready")
    await pg.wait_for_timeout(300)
    cak = await pg.evaluate("""()=>{const root=document.querySelector('#kart,#k');const K=root.getBoundingClientRect();
      const sel='h1,p,li,.soru,.cta,.etiket,.marka,.adres,.yil,.soz,.bilgi,.kaynak,.hik,.marka img';
      const E=[...root.querySelectorAll(sel)].filter(e=>e.offsetWidth&&!e.closest('svg'));const out=[];
      const R=E.map(e=>e.getBoundingClientRect());
      for(let i=0;i<E.length;i++){const a=R[i];if(a.left<K.left-1||a.right>K.right+1||a.bottom>K.bottom+1)out.push('kenar:'+E[i].className+E[i].tagName);
        for(let j=i+1;j<E.length;j++){if(E[i].contains(E[j])||E[j].contains(E[i]))continue;const c=R[j];
          if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)out.push((E[i].className||E[i].tagName)+'~'+(E[j].className||E[j].tagName))}}
      const g=root.querySelector('.govde');if(g&&g.scrollHeight>g.clientHeight+2)out.push('govde-tasma');return out}""")
    if cak: print("ÇAKIŞMA", k.get("cikti"), cak)
    await pg.screenshot(path=cikti, clip={"x": 0, "y": 0, "width": 1080, "height": 1350})

async def main(spec):
    kartlar = json.load(open(spec))
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 1080, "height": 1350}, color_scheme="light")
        await ctx.add_init_script("try{localStorage.setItem('zi-dil','tr')}catch(e){}")
        for k in kartlar:
            pg = await ctx.new_page()
            await kart(pg, k, k["cikti"]); print("ok", k["cikti"])
            await pg.close()
        await b.close()

asyncio.run(main(sys.argv[1]))
