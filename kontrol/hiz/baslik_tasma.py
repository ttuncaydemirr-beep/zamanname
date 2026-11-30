# Kullanım: python3 kontrol/hiz/baslik_tasma.py <port>   (başlık çubuğu 300–1920 px, 4 dil, ana sayfa + hikâye; çakışma/taşma sayar)
import sys
from playwright.sync_api import sync_playwright
B=f"http://localhost:{sys.argv[1]}"
JS="""()=>{const r=e=>e.getBoundingClientRect();const brand=document.querySelector('.brand b');
 const els=[brand,...document.querySelectorAll('.tools > *')].filter(e=>e&&r(e).width>0);
 const bx=els.map(e=>{const b=r(e);return [Math.round(b.left),Math.round(b.right),Math.round(b.top),Math.round(b.bottom)]});
 let min=1e9;for(let i=0;i<bx.length;i++)for(let j=i+1;j<bx.length;j++){const a=bx[i],b=bx[j];const vo=Math.min(a[3],b[3])-Math.max(a[2],b[2]);if(vo<=0)continue;min=Math.min(min,Math.max(b[0]-a[1],a[0]-b[1]))}
 return {minGap:min,left:Math.min(...bx.map(b=>b[0])),right:Math.max(...bx.map(b=>b[1])),sw:document.documentElement.scrollWidth,clip:brand.scrollWidth>brand.clientWidth+1}}"""
W=list(range(300,1921,20))+[360,375,390,412,414,768,1024,1366,1440,1536]
W=sorted(set(W)); sorun=0; n=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for yol in ["/","/en/","/de/","/ar/","/h/istanbulun-fethi-1453/","/en/h/istanbulun-fethi-1453/","/de/h/istanbulun-fethi-1453/","/ar/h/istanbulun-fethi-1453/"]:
        pg=b.new_page(viewport={"width":300,"height":800}); pg.route("**/*googlesyndication*", lambda r: r.abort())
        pg.goto(B+yol); pg.wait_for_timeout(400)
        for w in W:
            pg.set_viewport_size({"width":w,"height":800}); pg.wait_for_timeout(40)
            r=pg.evaluate(JS); n+=1
            bad=r["minGap"]<4 or r["left"]<0 or r["right"]>w or r["sw"]>w or r["clip"]
            if bad: sorun+=1; print("SORUN",yol,w,r)
        pg.close()
    b.close()
print(f"{n} ölçüm (8 sayfa × {len(W)} genişlik, 300–1920 px), {sorun} sorun")
