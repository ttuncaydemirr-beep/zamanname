import sys  # kullanım: python3 kontrol/hiz/cls_olc.py <port> [yol ...]  (4x yavaş işlemci + yavaş 4G ile kayma ölçer)
from playwright.sync_api import sync_playwright
port=sys.argv[1]; yollar=sys.argv[2:] or ["/h/istanbulun-fethi-1453/","/de/h/istanbulun-fethi-1453/","/","/ar/"]
INIT="""window.__ls=[];new PerformanceObserver(l=>{for(const e of l.getEntries()){window.__ls.push({v:e.value,t:Math.round(e.startTime),src:(e.sources||[]).map(s=>{const n=s.node;return (n&&n.nodeType===1?(n.tagName+'.'+n.className):(n?n.nodeName:'?'))+' '+JSON.stringify([Math.round(s.previousRect.y),Math.round(s.currentRect.y),Math.round(s.previousRect.height),Math.round(s.currentRect.height)])})})}}).observe({type:'layout-shift',buffered:true});"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for y in yollar:
        ctx=b.new_context(viewport={"width":412,"height":823},device_scale_factor=1.75,is_mobile=True,has_touch=True)
        ctx.route("**/*googlesyndication*", lambda r: r.abort())
        pg=ctx.new_page(); cdp=ctx.new_cdp_session(pg)
        cdp.send("Network.enable"); cdp.send("Network.emulateNetworkConditions",{"offline":False,"latency":150,"downloadThroughput":1.6e6/8,"uploadThroughput":750e3/8})
        cdp.send("Emulation.setCPUThrottlingRate",{"rate":4})
        pg.add_init_script(INIT)
        pg.goto(f"http://localhost:{port}{y}",wait_until="load"); pg.wait_for_timeout(2500)
        ls=pg.evaluate("window.__ls")
        print(f"== {y} CLS={sum(x['v'] for x in ls):.3f}")
        for x in ls: print(f"   {x['v']:.4f} @{x['t']}ms", x['src'][:3])
        ctx.close()
    b.close()
