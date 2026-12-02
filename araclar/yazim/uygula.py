import json,glob,re,sys
sys.path.insert(0,'/home/claude/tarih-yeni/arac')
from seo import S
import os
os.chdir('/home/claude/tarih')
def ekle(d,i,v):
    o=d[i]; yeni={}
    for k,x in o.items():
        if k=='seoBaslik': continue
        yeni[k]=x
        if k=='baslik': yeni['seoBaslik']=v
    assert 'seoBaslik' in yeni
    d[i]=yeni
def isle(f,lang,idx):
    raw=open(f,encoding='utf-8').read()
    ind=len(re.search(r'\n( +)"',raw).group(1))
    d=json.loads(raw); n=0
    if 'hikayeler' in d:
        for k,s in enumerate(d['hikayeler']):
            if s['id'] in S:
                ekle({s['id']:s},s['id'],S[s['id']][idx]); 
                o=s; yeni={}
                for kk,x in o.items():
                    yeni[kk]=x
                    if kk=='baslik': yeni['seoBaslik']=S[s['id']][idx]
                d['hikayeler'][k]=yeni; n+=1
    else:
        for i in list(d):
            if i in S: ekle(d,i,S[i][idx]); n+=1
    if n: open(f,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=ind))
    return n
tot=0
for f in glob.glob('data/*.json'):
    if not f.endswith('_meta.json'): tot+=isle(f,'tr',0)
for idx,l in [(1,'en'),(2,'de'),(3,'ar')]:
    for f in glob.glob(f'data/ceviri/{l}/*.json'): tot+=isle(f,l,idx)
print(tot)
