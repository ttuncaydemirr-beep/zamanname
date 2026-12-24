"""Zamanname Instagram Story kartları (1080x1920). Üst ~250 px ve alt ~260 px Instagram arayüzüne bırakılır."""
import asyncio, json, sys, html, base64, pathlib
AMBLEM = "data:image/png;base64," + base64.b64encode((pathlib.Path(__file__).parent / "amblem.png").read_bytes()).decode()
from playwright.async_api import async_playwright
SITE = "file:///home/claude/zamanname/index.html"
W, H = 1080, 1920
CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden;background:#F7F3EA}
#k{position:fixed;inset:0;width:1080px;height:1920px;background:#F7F3EA;color:#2B2218;font-family:"Literata",Georgia,serif;display:flex;flex-direction:column}
#k .sahne{position:relative;height:820px;overflow:hidden;flex:none}
#k .sahne svg{position:absolute;inset:0;width:100%;height:100%}
#k .sahne:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.28) 0,rgba(0,0,0,0) 28%)}
#k .yil{position:absolute;right:60px;bottom:28px;font-size:170px;line-height:1;font-weight:500;color:#F3ECDF;letter-spacing:-4px;text-shadow:0 4px 30px rgba(0,0,0,.35);z-index:2}
#k .govde{flex:1;padding:60px 72px 0;display:flex;flex-direction:column}
#k .etiket{font-size:30px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--cc,#745510)}
#k .soz{font-size:52px;line-height:1.3;font-weight:500;margin-top:30px;font-style:italic}
#k .soz:before{content:"\\201C";display:block;font-size:120px;line-height:.6;color:var(--cc,#745510);font-style:normal;margin-bottom:10px}
#k .bilgi{font-size:54px;line-height:1.28;font-weight:500;margin-top:30px}
#k h1{font-size:78px;line-height:1.08;font-weight:500;margin-top:28px;letter-spacing:-1px}
#k .kaynak{font-size:30px;line-height:1.35;color:#6A5E4E;margin-top:28px;padding-bottom:30px}
#k .hik{font-size:32px;line-height:1.35;color:#4A4034;margin-top:auto;padding-bottom:28px}
#k .hik b{color:#745510;font-weight:600}
#k .cta{font-size:40px;line-height:1.3;color:#4A4034;margin-top:34px}
#k .alt{flex:none;margin:0 72px;padding:28px 0 290px;display:flex;justify-content:space-between;align-items:center;border-top:2px solid #D8CFBB}
#k .marka img{width:92px;height:92px;border-radius:50%;box-shadow:0 2px 10px rgba(43,34,24,.25)}
#k .marka{display:flex;align-items:center;gap:20px;font-size:42px;font-weight:600}
#k .adres{font-size:32px;color:#745510;font-weight:600}
"""
async def kart(pg, k):
    await pg.goto(f"{SITE}#h-{k['id']}")
    await pg.wait_for_selector(".r-hero svg")
    svg = await pg.eval_on_selector(".r-hero svg", "e=>e.outerHTML")
    cc = await pg.eval_on_selector("#reader > div", "e=>getComputedStyle(e).getPropertyValue('--cc')")
    e = html.escape
    if k["tur"] == "soz":
        g = f'<span class="etiket">Günün sözü</span><div class="soz">{e(k["metin"])}</div><div class="kaynak">— {e(k["kaynak"])}</div><div class="hik">Hikâyesi: <b>{e(k["baslik"])}</b><br>Profildeki bağlantıda</div>'
    elif k["tur"] == "bilgi":
        g = f'<span class="etiket">Biliyor muydun?</span><div class="bilgi">{e(k["metin"])}</div><div class="hik">“{e(k["baslik"])}” hikâyesinden<br><b>Tamamı profildeki bağlantıda</b></div>'
    elif k["tur"] == "bugun":
        g = f'<span class="etiket">Tarihte bugün · {e(k["gun"])}</span><h1>{e(k["baslik"])}</h1><div class="cta">{e(k["metin"])}</div><div class="hik"><b>Devamı: zamanname.com · profildeki bağlantı</b></div>'
    elif k["tur"] == "ozet":
        g = f'<span class="etiket">Bugün ne okusan?</span><h1>{e(k["baslik"])}</h1><div class="cta">{e(k["metin"])}</div><div class="hik"><b>Devamı: zamanname.com · profildeki bağlantı</b></div>'
    else:
        if k.get("soru"):
            g = f'<span class="etiket">Bugünün sorusu akışta</span><h1>{e(k["baslik"])}</h1><div class="cta">Cevabını gönderinin altına yaz. Doğru cevap ilk yorumda.</div><div class="hik"><b>Profile dokun, gönderiyi gör</b></div>'
        else:
            g = f'<span class="etiket">Akışta yeni gönderi</span><h1>{e(k["baslik"])}</h1><div class="cta">Bu akşamki hikâye profilde seni bekliyor.</div><div class="hik"><b>Profile dokun, gönderiyi gör</b></div>'
    yil = f'<span class="yil">{e(k["yil"])}</span>' if k.get("yil") else ""
    doc = f'<div id="k" lang="tr" style="--cc:{cc.strip() or "#745510"}"><div class="sahne">{svg}{yil}</div><div class="govde">{g}</div><div class="alt"><span class="marka"><img src="{AMBLEM}" alt="">Zamanname</span><span class="adres">zamanname.com</span></div></div>'
    await pg.evaluate("""([css,doc])=>{document.body.innerHTML=doc;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);document.documentElement.removeAttribute('data-theme');window.scrollTo(0,0)}""", [CSS, doc])
    await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(250)
    # taşma denetimi: gövde içeriği alt çizgiye taşmamalı
    tas = await pg.evaluate("(()=>{const g=document.querySelector('#k .govde');return g.scrollHeight>g.clientHeight+2})()")
    cak = await pg.evaluate("""()=>{const root=document.querySelector('#kart,#k');const K=root.getBoundingClientRect();
      const sel='h1,p,li,.soru,.cta,.etiket,.marka,.adres,.yil,.soz,.bilgi,.kaynak,.hik,.marka img';
      const E=[...root.querySelectorAll(sel)].filter(e=>e.offsetWidth&&!e.closest('svg'));const out=[];
      const R=E.map(e=>e.getBoundingClientRect());
      for(let i=0;i<E.length;i++){const a=R[i];if(a.left<K.left-1||a.right>K.right+1||a.bottom>K.bottom+1)out.push('kenar:'+E[i].className+E[i].tagName);
        for(let j=i+1;j<E.length;j++){if(E[i].contains(E[j])||E[j].contains(E[i]))continue;const c=R[j];
          if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)out.push((E[i].className||E[i].tagName)+'~'+(E[j].className||E[j].tagName))}}
      const g=root.querySelector('.govde');if(g&&g.scrollHeight>g.clientHeight+2)out.push('govde-tasma');return out}""")
    if cak: print("ÇAKIŞMA", k.get("cikti"), cak)
    await pg.screenshot(path=k["cikti"], clip={"x":0,"y":0,"width":W,"height":H})
    return tas
async def main(spec):
    ks = json.load(open(spec))
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width":W,"height":H}, color_scheme="light")
        await ctx.add_init_script("try{localStorage.setItem('zi-dil','tr')}catch(e){}")
        for k in ks:
            pg = await ctx.new_page(); t = await kart(pg, k); await pg.close()
            print("TAŞMA" if t else "ok", k["cikti"])
        await b.close()
asyncio.run(main(sys.argv[1]))
