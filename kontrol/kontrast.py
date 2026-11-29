#!/usr/bin/env python3
"""WCAG kontrast ölçümü + kategori renklerinin birbirinden ayırt edilebilirliği (CIE Lab ΔE)."""
import itertools, math, sys

def lin(c):
    c/=255
    return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
def rgb(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def lum(h):
    r,g,b=rgb(h); return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b)
def cr(a,b):
    la,lb=lum(a),lum(b); 
    if la<lb: la,lb=lb,la
    return (la+0.05)/(lb+0.05)
def lab(h):
    r,g,b=[lin(x) for x in rgb(h)]
    X=(0.4124*r+0.3576*g+0.1805*b)/0.95047; Y=(0.2126*r+0.7152*g+0.0722*b); Z=(0.0193*r+0.1192*g+0.9505*b)/1.08883
    f=lambda t: t**(1/3) if t>0.008856 else 7.787*t+16/116
    return (116*f(Y)-16, 500*(f(X)-f(Y)), 200*(f(Y)-f(Z)))
def de(a,b):
    return math.dist(lab(a),lab(b))
def hue(h):
    import colorsys
    r,g,b=[x/255 for x in rgb(h)]; return round(colorsys.rgb_to_hls(r,g,b)[0]*360)

def _oku():
    import re, pathlib
    src=pathlib.Path(__file__).resolve().parent.parent.joinpath('site.src.html').read_text(encoding='utf-8')
    def blok(bas):
        i=src.index(bas); j=src.index('}',i); return dict(re.findall(r'--([a-z-]+):\s*(#[0-9a-fA-F]{6})',src[i:j]))
    dark=blok(':root{\n  --bg'); light=blok('@media (prefers-color-scheme: light)')
    def pack(d): return dict(bg=d['bg'],surface=d['surface'],line=d['line'],fg=d['fg'],muted=d['muted'],accent=d['accent'],
        cat={k[2:]:v for k,v in d.items() if k.startswith('c-')})
    pal=dict(re.findall(r'(\w+):\["(#\w+)","(#\w+)","(#\w+)","(#\w+)","(#\w+)","(#\w+)"\]',src) and [(m[0],m[1:]) for m in re.findall(r'(\w+):\["(#\w+)","(#\w+)","(#\w+)","(#\w+)","(#\w+)","(#\w+)"\]',src)])
    return {"acik":pack(light),"koyu":pack(dark)}, pal
THEMES,PAL=_oku()

def sinif(h):
    """renk kovası: lacivert/koyu mavi, altın/sarı"""
    import colorsys
    r,g,b=[x/255 for x in rgb(h)]; H,L,S=colorsys.rgb_to_hls(r,g,b); H*=360
    navy = 205<=H<=255 and L<0.42 and S>0.25
    gold = 38<=H<=62 and S>0.45 and L>0.45
    return navy,gold
if __name__=="__main__":
    low=1e9
    for tn,T in THEMES.items():
        print(f"\n=== {tn.upper()} TEMA ===")
        rows=[]
        for name,fg,bg,need in [("gövde metni (fg/bg)",T['fg'],T['bg'],4.5),("gövde metni (fg/surface)",T['fg'],T['surface'],4.5),
            ("soluk metin (muted/bg)",T['muted'],T['bg'],4.5),("soluk metin (muted/surface)",T['muted'],T['surface'],4.5),
            ("vurgu (accent/bg)",T['accent'],T['bg'],4.5),("vurgu (accent/surface)",T['accent'],T['surface'],4.5),
            ("etkin düğme (bg yazı / accent zemin)",T['bg'],T['accent'],4.5),("etkin chip (bg yazı / fg zemin)",T['bg'],T['fg'],4.5),
            ("çizgi (line/bg) - dekoratif",T['line'],T['bg'],1.0)]:
            rows.append((name,cr(fg,bg),need))
        for k,v in T['cat'].items():
            rows.append((f"kategori {k} /bg",cr(v,T['bg']),3.0)); rows.append((f"kategori {k} /surface",cr(v,T['surface']),3.0))
        for n,r,need in rows:
            flag="" if r>=need else "  <-- DÜŞÜK"
            print(f"{n:42s} {r:5.2f}  (eşik {need}){flag}")
            if need>1: low=min(low,r)
        print("\nkategori ayırt edilebilirlik (ΔE, en yakın 6 çift):")
        ps=sorted(((de(T['cat'][a],T['cat'][b]),a,b) for a,b in itertools.combinations(T['cat'],2)))
        for d,a,b in ps[:6]: print(f"  {a:10s}-{b:10s} ΔE={d:5.1f}")
        print("  tonlar:",{k:hue(v) for k,v in T['cat'].items()})
        print("  accent'a en yakın kategori:",sorted(((de(T['accent'],v),k) for k,v in T['cat'].items()))[:2])
    print("\n=== SAHNE PALETLERİ: lacivert / altın kontrolü ===")
    ok=True
    for k,cols in PAL.items():
        navy=[c for c in cols if sinif(c)[0]]; gold=[c for c in cols if sinif(c)[1]]
        durum="SORUN: lacivert+altın yan yana" if navy and gold else ("lacivert var" if navy else "temiz")
        if navy and gold: ok=False
        print(f"  {k:10s} {durum}  navy={navy} gold={gold}")
    print("\n  sahne üstü yazı (#fff8e8) / palet: ink (alt şerit) ve f2 (tepe) oranı")
    for k,c in PAL.items():
        print(f"   {k:10s} ink {cr('#fff8e8',c[4]):5.2f}   f2 {cr('#fff8e8',c[3]):5.2f}   f1 {cr('#fff8e8',c[2]):5.2f}")
        low=min(low,cr('#fff8e8',c[4]))
    print("  tema renkleri:")
    for tn,T in THEMES.items():
        allc=[T['bg'],T['surface'],T['line'],T['accent'],T['fg'],T['muted']]+list(T['cat'].values())
        print("   ",tn,"lacivert:",[c for c in allc if sinif(c)[0]] or "yok","| altın/sarı:",[c for c in allc if sinif(c)[1]] or "yok")
    print("\nEN DÜŞÜK metin/zemin oranı:",round(low,2))
