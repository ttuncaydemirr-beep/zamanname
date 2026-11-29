#!/usr/bin/env python3
"""Üst çubuk öğelerinin çakışma/taşma ölçümü (360–1440 px, 4 dil, ana sayfa + hikâye)."""
import sys
from playwright.sync_api import sync_playwright
B=f"http://localhost:{sys.argv[1] if len(sys.argv)>1 else 8731}"
JS="""()=>{const r=e=>e.getBoundingClientRect();const brand=document.querySelector('.brand b');
 const els=[brand,...document.querySelectorAll('.tools > *')].filter(e=>e&&r(e).width>0);
 const bx=els.map(e=>{const b=r(e);return [e.id||e.className||e.tagName,Math.round(b.left),Math.round(b.right)]});
 let min=1e9;for(let i=0;i<bx.length;i++)for(let j=i+1;j<bx.length;j++){const a=bx[i],b=bx[j];const gap=Math.max(b[1]-a[2],a[1]-b[2]);min=Math.min(min,gap)}
 const lc=document.querySelector('#lcode'),sel=document.querySelector('#lang');
 const h=document.querySelector('header.top');
 return {minGap:min,left:Math.min(...bx.map(b=>b[1])),right:Math.max(...bx.map(b=>b[2])),vw:innerWidth,sw:document.documentElement.scrollWidth,hh:Math.round(r(h).height),
   brandClip:brand.scrollWidth>brand.clientWidth+1}}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for yol in ["/","/en/","/de/","/ar/","/h/gutenberg-matbaa-1455/","/ar/h/istanbulun-fethi-1453/"]:
        for w in [360,390,412,1440]:
            pg=b.new_page(viewport={"width":w,"height":800});pg.goto(B+yol);pg.wait_for_timeout(250)
            r=pg.evaluate(JS);bad=r["minGap"]<4 or r["left"]<0 or r["right"]>w or r["sw"]>w or r["brandClip"]
            print(("SORUN " if bad else "tamam ")+f"{yol:32} {w:5} {r}");pg.close()
    b.close()
