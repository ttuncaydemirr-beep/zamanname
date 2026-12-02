import json
p="site.src.html"; s=open(p).read()
def one(a,c):
    global s
    assert s.count(a)==1,("say",s.count(a),a[:80]); s=s.replace(a,c)

# --- I18N
line=[l for l in s.split("\n") if l.startswith("const I18N=")][0]
I=json.loads(line[len("const I18N="):-1])
yeni={
"tr":{"dq":"Günün sorusu","dqRead":"Hikâyesini oku","streak":"{n} gündür üst üste","save":"Kaydet","saved":"Kaydedildi","saveAria":"Okuma listeme ekle","savedAria":"Okuma listemden çıkar","myList":"Okuma listen","more":"+{n} hikâye daha","newest":"Yeni eklenenler","shareOn":"Paylaş","toc":"İçindekiler","listAdd":"Okuma listene eklendi","listDel":"Okuma listenden çıkarıldı"},
"en":{"dq":"Question of the day","dqRead":"Read the story","streak":"{n} days in a row","save":"Save","saved":"Saved","saveAria":"Add to my reading list","savedAria":"Remove from my reading list","myList":"Your reading list","more":"+{n} more","newest":"Recently added","shareOn":"Share","toc":"Contents","listAdd":"Added to your reading list","listDel":"Removed from your reading list"},
"de":{"dq":"Frage des Tages","dqRead":"Zur Geschichte","streak":"{n} Tage in Folge","save":"Merken","saved":"Gemerkt","saveAria":"Zur Leseliste hinzufügen","savedAria":"Von der Leseliste entfernen","myList":"Deine Leseliste","more":"+{n} weitere","newest":"Neu hinzugefügt","shareOn":"Teilen","toc":"Inhalt","listAdd":"Zur Leseliste hinzugefügt","listDel":"Von der Leseliste entfernt"},
"ar":{"dq":"سؤال اليوم","dqRead":"اقرأ القصة","streak":"{n} أيام متتالية","save":"احفظ","saved":"محفوظة","saveAria":"أضف إلى قائمة قراءتي","savedAria":"احذف من قائمة قراءتي","myList":"قائمة قراءتك","more":"+{n} أخرى","newest":"أُضيفت حديثًا","shareOn":"شارك","toc":"المحتويات","listAdd":"أُضيفت إلى قائمة قراءتك","listDel":"حُذفت من قائمة قراءتك"},
}
for l in yeni: I[l].update(yeni[l])
one(line,"const I18N="+json.dumps(I,ensure_ascii=False)+";")

css='''
/* ===== Günün sorusu, okuma listesi, yeni eklenenler, paylaşım, içindekiler ===== */
.band.gs{min-height:300px}
.band.gs h3{font-family:var(--f-body);font-weight:600;font-size:18px;line-height:1.4}
.band.gs .opt{font-size:15px;padding:8px 12px;background:var(--bg)}
.band.gs .why{margin:4px 0 0;font-size:15px;line-height:1.5}
.band.gs .why strong{font-family:var(--f-label);letter-spacing:.04em}
.gs-foot{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:space-between;font-size:14px;color:var(--muted);margin:0}
.gs-foot a{color:var(--accent);font-family:var(--f-label);font-weight:600;text-decoration:none}
.band.mylist button{align-self:flex-start;border:1px solid var(--line);background:transparent;color:var(--fg);border-radius:999px;padding:4px 12px;font:inherit;font-size:14px;cursor:pointer}
.band.newest{grid-column:1/-1}
.band.newest ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:12px 18px}
.band.newest li a{display:flex;flex-direction:column;gap:4px;color:var(--fg);border-inline-start:3px solid var(--cc);padding-inline-start:10px}
.band.newest li small{font-family:var(--f-label);font-size:12px;letter-spacing:.06em;color:var(--muted)}
.band.newest li span{font-family:var(--f-display);font-size:19px;line-height:1.2}
.band.newest li p{margin:0;font-size:14px;line-height:1.45;color:var(--muted)}
@media(max-width:860px){.band.newest ol{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.band.newest li{flex:0 0 78%;scroll-snap-align:start}}
#save svg{fill:none;stroke:currentColor;stroke-width:1.5}#save.on svg{fill:currentColor}
@media(max-width:560px){.rtools #save .tx{display:none}.rtools #save{padding:0 11px}}
.toc{margin-top:16px;border:1px solid var(--line);border-radius:4px;padding:10px 14px;background:var(--surface);max-width:640px}
.toc summary{cursor:pointer;color:var(--accent)}
.toc ol{margin:10px 0 2px;padding-inline-start:22px;display:flex;flex-direction:column;gap:6px}
.toc a{color:var(--fg);text-decoration:none}.toc a:hover{text-decoration:underline}
#reader article section{scroll-margin-top:84px}
.sharebar{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin:8px 0 26px}
.sharebar .label{color:var(--muted);margin-inline-end:4px}
.sharebar a{display:inline-flex;align-items:center;gap:6px;min-height:40px;border:1px solid var(--line);border-radius:999px;padding:0 14px;color:var(--fg);text-decoration:none;font-family:var(--f-label);font-weight:600;font-size:14px}
.sharebar a:hover{border-color:var(--cc,var(--fg));color:var(--cc,var(--fg))}
.sharebar svg{width:15px;height:15px;fill:currentColor}
'''
one("/* ===== Hikâye sonu: Sıradaki hikâye ===== */",css+"/* ===== Hikâye sonu: Sıradaki hikâye ===== */")

js=open("/home/claude/tarih-yeni/paket_js1.txt").read()
one("// Büyük, çizimli hikâye kartı (ilk ekran ve hikâye sonu)\n",js+"// Büyük, çizimli hikâye kartı (ilk ekran ve hikâye sonu)\n")

one('''  // Okuma yolculuğu yalnızca en az bir hikâye okunduysa
  const n=SEEN.size;''','''  if(SITE&&SITE.soru&&SITE.soru[LANG])html+=`<div class="band gs" id="gs">${GS?gsHtml():""}</div>`;
  html+=listHtml();
  // Okuma yolculuğu yalnızca en az bir hikâye okunduysa
  const n=SEEN.size;''')
one('''  $("#bands").innerHTML=html;
}''','''  html+=newestHtml();
  $("#bands").innerHTML=html;
  const lm=$("#listMore");if(lm)lm.onclick=()=>{LIST_ALL=true;renderBands()};
  if($("#gs")){if(GS)gsBind();else loadGs().then(()=>{if(!CUR)gsFill()})}
}''')

one('''<button type="button" id="share" class="tts"''','''<button type="button" id="save" class="tts" aria-pressed="false" aria-label="${t("saveAria")}"><svg viewBox="0 0 16 16"><path d="M4.5 2h7a1 1 0 0 1 1 1v11l-4.5-3-4.5 3V3a1 1 0 0 1 1-1z"/></svg><span class="tx">${t("save")}</span></button><button type="button" id="share" class="tts"''')
one('''let s=`<section class="fade${ssr?"":" pre"}"><h2>''','''let s=`<section class="fade${ssr?"":" pre"}" id="b${k+1}"><h2>''')
one('''<span class="label">${t("readMin",{n:mins(h)})}</span></div></div>''','''<span class="label">${t("readMin",{n:mins(h)})}</span></div>${(h.bolumler||[]).length>=4?`<details class="toc"><summary class="label">${t("toc")}</summary><ol ${LA(h)}>${h.bolumler.map((b,k)=>`<li><a href="#b${k+1}">${esc(b.baslik)}</a></li>`).join("")}</ol></details>`:""}</div>''')
one('''   </aside></div>
   ${quizHtml(h)}''','''   </aside></div>
   ${shareHtml(h)}
   ${quizHtml(h)}''')
js2=open("/home/claude/tarih-yeni/paket_js2.txt").read()
one("function readerHtml(h,prev,next,ssr){",js2+"function readerHtml(h,prev,next,ssr){")
one('''  bindQuiz(h);
  ttsBind(h);''','''  $("#save").onclick=()=>{toggleList(h.id);saveUi()};saveUi();
  document.querySelectorAll("#reader [data-sh]").forEach(a=>a.addEventListener("click",()=>iz("paylas")));
  bindQuiz(h);
  ttsBind(h);''')
open(p,"w").write(s)

b=open("build_site.py").read()
def oneb(a,c):
    global b
    assert b.count(a)==1,a; b=b.replace(a,c)
oneb('''        o["dk"] = on["dk"]["tr"][h["id"]]\n''','''        o["dk"] = on["dk"]["tr"][h["id"]]\n        o["t"] = yayin.get(h["id"])\n''')
oneb('''    for l in DILLER:
        metin = jdump(on["words"][l]);''','''    # Günün sorusu: her hikâyeden bir test sorusu, sabit karışık sırada (istemci güne göre birini seçer)
    soru_ad = {}
    for l in DILLER:
        liste = []
        for h in sorted(veri["hikayeler"], key=lambda x: ozet_hash(x["id"], 8)):
            base = tests.get(h["id"])
            if not base: continue
            if l != "tr" and h["id"] not in cev.get(l, {}): continue
            k = int(ozet_hash(h["id"] + "/s", 8), 16) % len(base)
            q = dict(base[k])
            ct = cev.get(l, {}).get(h["id"], {}).get("test") if l != "tr" else None
            if ct and len(ct) == len(base): q.update({kk: vv for kk, vv in ct[k].items() if kk != "dogru"})
            liste.append({"i": h["id"], "s": q["soru"], "o": q["secenekler"], "d": q["dogru"], "a": q.get("aciklama", "")})
        metin = jdump(liste); soru_ad[l] = f"/assets/data/soru-{l}.{ozet_hash(metin)}.json"; yaz(soru_ad[l][1:], metin)
    for l in DILLER:
        metin = jdump(on["words"][l]);''')
oneb('''return jdump({"dil": l, "idx": idx_ad, "ov": ov_ad, "ara": ara_ad})''','''return jdump({"dil": l, "idx": idx_ad, "ov": ov_ad, "ara": ara_ad, "soru": soru_ad})''')
open("build_site.py","w").write(b)
print("tamam")
