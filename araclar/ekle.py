import json,sys,os
K='/home/claude/tarih'; P=sys.argv[1]
def rd(p): return json.load(open(p,encoding='utf-8'))
def wr(p,d):
    ind=2
    if os.path.exists(p):
        l=open(p,encoding='utf-8').read().split('\n')
        if len(l)>1: ind=len(l[1])-len(l[1].lstrip(' ')) or 2
    open(p,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=ind))
for klas in sorted(os.listdir(P)):
    d=os.path.join(P,klas)
    if not os.path.isfile(os.path.join(d,'hikaye.json')): continue
    h=rd(os.path.join(d,'hikaye.json'))
    if 'hikayeler' in h: kat0=h.get('kategori'); h=h['hikayeler'][0]; h.setdefault('kategori',kat0)
    h.setdefault('kategori',{'agatha-christie':'gizemler'}.get(klas))
    hid=h['id']; kat=h['kategori']
    f=f'{K}/data/{kat}.json'; D=rd(f)
    D['hikayeler']=[x for x in D['hikayeler'] if x['id']!=hid]+[h]; wr(f,D)
    t=rd(os.path.join(d,'test.json')); T=rd(f'{K}/data/test/testler.json')
    T[hid]=t[hid] if hid in t else t; wr(f'{K}/data/test/testler.json',T)
    for l in ('en','de','ar'):
        c=rd(os.path.join(d,f'{l}.json')); cf=f'{K}/data/ceviri/{l}/{kat}.json'
        C=rd(cf) if os.path.exists(cf) else {}
        C[hid]=c[hid]; wr(cf,C)
    print('eklendi',hid,kat)
