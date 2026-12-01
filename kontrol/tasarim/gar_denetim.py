import json,sys
from playwright.sync_api import sync_playwright
JS=r"""()=>{
const vw=innerWidth,out={sw:document.documentElement.scrollWidth,ov:[],small:[],con:[],clip:[]};
const home=document.querySelector('#home');
const vis=e=>{const r=e.getBoundingClientRect();return e.offsetParent&&r.width>0&&r.height>0};
const inScroll=e=>{for(let p=e.parentElement;p&&p!==home;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll')return p}return null};
// text boxes
const els=[...home.querySelectorAll('*')].filter(e=>vis(e)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));
const boxes=[];
for(const e of els){const sc=inScroll(e);const rg=document.createRange();rg.selectNodeContents(e);
  const clipR=(()=>{let c={l:-1e9,r:1e9,t:-1e9,b:1e9};for(let p=e;p&&p!==document.body;p=p.parentElement){const st=getComputedStyle(p);if(st.overflowX!=='visible'||st.overflowY!=='visible'){const q=p.getBoundingClientRect();c={l:Math.max(c.l,q.left),r:Math.min(c.r,q.right),t:Math.max(c.t,q.top),b:Math.min(c.b,q.bottom)}}}return c})();
  for(const r0 of rg.getClientRects()){const r={left:Math.max(r0.left,clipR.l),right:Math.min(r0.right,clipR.r),top:Math.max(r0.top,clipR.t),bottom:Math.min(r0.bottom,clipR.b)};r.width=r.right-r.left;r.height=r.bottom-r.top;if(r.width<1||r.height<1)continue;
   if(sc){const s=sc.getBoundingClientRect();if(r.right<=s.left+1||r.left>=s.right-1)continue}
   if(r.right>vw+1||r.left<-1){if(!sc)out.clip.push(e.className+':'+e.textContent.trim().slice(0,20))}
   boxes.push({e,r})}}
for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];if(a.e===b.e||a.e.contains(b.e)||b.e.contains(a.e))continue;
  const x=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left),y=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);
  if(x>2&&y>2)out.ov.push(a.e.tagName+'.'+a.e.className+'«'+a.e.textContent.trim().slice(0,18)+'» × '+b.e.tagName+'.'+b.e.className+'«'+b.e.textContent.trim().slice(0,18)+'»')}
// touch
for(const e of home.querySelectorAll('a,button,select,input,[tabindex="0"]')){if(!vis(e))continue;const sc=inScroll(e);const r=e.getBoundingClientRect();
  if(sc){const s=sc.getBoundingClientRect();if(r.right<=s.left||r.left>=s.right)continue}
  const ex=e.matches('#qbtn')?12:e.matches('.chip')?8:0;if(r.width+ex<44-0.5||r.height+ex<44-0.5)out.small.push(e.tagName+'.'+e.className+'#'+e.id+' '+Math.round(r.width)+'x'+Math.round(r.height)+' «'+e.textContent.trim().slice(0,15)+'»')}
// contrast
const P=c=>{const m=c.match(/[\d.]+/g);return m?m.map(Number):null};
const L=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
const bgOf=e=>{for(let p=e;p;p=p.parentElement){const s=getComputedStyle(p);if(s.backgroundImage!=='none'&&!p.matches('.k'))return null;const c=P(s.backgroundColor);if(c&&(c.length<4||c[3]>0.9))return c;if(p.matches('.k'))return [38,33,28]}return [255,255,255]};
for(const e of els){if(e.closest('svg,.pic,.cerceve'))continue;const s=getComputedStyle(e);const fg=P(s.color);const bg=bgOf(e);if(!bg||!fg)continue;
  const a=L(fg),b=L(bg),cr=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);const big=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&+s.fontWeight>=700);
  if(cr<(big?3:4.5))out.con.push(e.className+' «'+e.textContent.trim().slice(0,18)+'» '+cr.toFixed(2))}
out.ov=[...new Set(out.ov)].slice(0,12);out.small=[...new Set(out.small)].slice(0,12);out.con=[...new Set(out.con)].slice(0,12);out.clip=[...new Set(out.clip)].slice(0,8);return out}"""
LS={"zi-liste":["apollo-11-aya-inis-1969","istanbulun-fethi-1453"],"zi-okunan":["gutenberg-matbaa-1455"]}
tot={"ov":0,"small":0,"con":0,"clip":0,"sw":0};n=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for tema in ["dark","light"]:
        for yol in ["/","/ar/"]:
            for w in [320,360,390,768,1024,1440]:
                c=b.new_context(viewport={"width":w,"height":900},color_scheme=tema)
                c.add_init_script("(()=>{try{localStorage.clear();const o=%s;for(const k in o)localStorage.setItem(k,JSON.stringify(o[k]))}catch(e){}})()"%json.dumps(LS))
                pg=c.new_page();pg.route("https://pagead2.googlesyndication.com/**",lambda r:r.abort());pg.route("https://cloud.umami.is/**",lambda r:r.abort())
                pg.goto("http://localhost:8731"+yol);pg.wait_for_timeout(2200)
                if "cevap" in sys.argv:
                    pg.evaluate("document.querySelector('#gs .opt')&&document.querySelector('#gs .opt').click()");pg.wait_for_timeout(200)
                r=pg.evaluate(JS);n+=1
                bad=r["sw"]>w
                for k in ["ov","small","con","clip"]: tot[k]+=len(r[k])
                tot["sw"]+=bad
                if bad or r["ov"] or r["small"] or r["con"] or r["clip"]: print(tema,yol,w,"sw",r["sw"],{k:r[k][:3] for k in ["ov","small","con","clip"] if r[k]})
                c.close()
    b.close()
print("durum",n,"toplam",tot)
