
(function(){
/* Çalışma kipleri:
   - tek dosya (build.py → index.html): veri gömülü, adresler #h-<id>
   - çok sayfalı site (build_site.py → dist/): window.__ZN ayarı; veri JSON dosyalarından fetch edilir, adresler /h/<id>/ ve /<dil>/h/<id>/
   - derleme sırasında sayfa üretimi (window.__ZN_PRERENDER): veri gömülü, adresler gerçek; window.__ZN_API ile HTML parçaları alınır */
const SITE = window.__ZN || null;
const PRE = !!window.__ZN_PRERENDER;
const PATHS = !!(SITE||PRE);
let D = {kategoriler:[],hikayeler:[]}, CATS = [], ALL = [], byKey = {}, SUBS = {};
function initData(d){
  D=d; CATS=D.kategoriler.filter(c=>D.hikayeler.some(h=>h.kategori===c.key));               // [{key,ad,aciklama}]
  ALL=D.hikayeler.slice().sort((a,b)=>a.yil-b.yil);
  { const i=CATS.findIndex(c=>c.key==="ataturk"); if(i===0&&CATS.length>2){const a=CATS.splice(0,1)[0];CATS.splice(1,0,a)} }   // Atatürk otomatik en üstte gelmesin: 2. bölüm (Savaşlar ve alt bölümünden sonra)
  byKey=Object.fromEntries(CATS.map(c=>[c.key,c]));
  SUBS={}; CATS.forEach(c=>(c.altBolumler||[]).forEach(a=>{SUBS[c.key+"/"+a.key]=Object.assign({ust:c.key},a)}));
  CEV=D.ceviri||{}; TESTS=D.testler||{}; ATA_EXTRA=new Set(D.ataturkIlgili||[]);
  ALL.forEach(h=>{h._tr={};FIELDS.forEach(f=>h._tr[f]=h[f]);h._lang="tr"});
}
const subOf = h=> h.altBolum ? SUBS[h.kategori+"/"+h.altBolum] : null;
const catName = h=>{const k=h.altBolum?h.kategori+"/"+h.altBolum:h.kategori;const x=catT(k);return x?x[0]:(subOf(h)||byKey[h.kategori]||{ad:h.kategori}).ad};
const catAd=(c,key)=>{const x=catT(key||c.key);return x?x[0]:c.ad};const catDesc=(c,key)=>{const x=catT(key||c.key);return x?x[1]:c.aciklama};
const I18N={"tr": {"brandTag": "Tarih, hikâye gibi", "ata": "Atatürk", "rnd": "Rastgele hikâye", "heroH": "Tarihi <em>oradaymış</em> gibi oku.", "heroP": "Savaş meydanlarından laboratuvarlara, tahtlardan stadyumlara: insanlığın dönüm noktaları, yaşayanların gözünden anlatılmış hikâyeler.", "stStories": "hikâye", "stSections": "bölüm", "stYears": "yıllık yolculuk", "ribbon": "Zaman şeridi", "ribbonHint": "Bir yıla dokun, hikâyeyi aç", "searchPh": "Hikâye, kişi, yer ya da yıl ara", "searchAria": "Hikâyelerde ara", "chipsAria": "Bölüm seç", "sortAria": "Sıralama", "byCat": "Bölümlere göre", "byYear": "Yıllara göre", "all": "Tümü", "footer": "Zamanname · Hikâyeler güvenilir kaynaklara dayanır; anlatım için kurulan sahneler kurgusaldır.", "contact": "İletişim:", "copy": "Kopyala", "copied": "Kopyalandı", "toTop": "Sayfanın başına dön", "seen": "✓ Okundu", "read": "Hikâyeyi oku →", "min": "dk", "lifeAria": "Hayat çizelgesi", "also": "Sitede ayrıca", "special": "Özel bölüm", "nStories": "{n} hikâye", "sub": "Alt bölüm", "eraNote": "{n} hikâye, eskiden yeniye.", "emptySec": "Bu bölümde henüz hikâye yok.", "resTitle": "“{q}” için {n} hikâye", "clear": "Aramayı temizle", "noRes": "Bu aramayla eşleşen hikâye yok. Bir kişi adı (Barbaros), bir yer (Efes) ya da bir yıl (1453) deneyin.", "results": "{n} sonuç", "today": "Bugün tarihte", "upcoming": "Yaklaşan yıl dönümü · {d}", "resume": "Kaldığın yerden devam et", "readPct": "%{p} okundu", "journey": "Okuma yolculuğun", "nOfRead": "{n} / {N} hikâye okundu", "journeyY": "Okuduğun hikâyeler kartlarda işaretlenir.", "journeyN": "Bir hikâyeyi sonuna kadar okuduğunda burada işaretlenir.", "progressAria": "Okuma ilerlemesi", "sameSec": "Aynı bölüm", "sameEra": "Aynı dönem: {x}", "samePlace": "Aynı yer: {x}", "sameCountry": "Aynı ülke: {x}", "shared": "Ortak konu: {x}", "sameYear": "Aynı yıl", "yearsApart": "{n} yıl arayla", "similar": "Benzer konu", "related": "Bunu da okuyun", "back": "← Tüm hikâyeler", "fsDown": "Yazıyı küçült", "fsUp": "Yazıyı büyüt", "share": "Bağlantıyı kopyala", "linkCopied": "Bağlantı kopyalandı", "readMin": "{n} dk okuma", "chrono": "Kronoloji", "dyk": "Biliyor muydun?", "sources": "Kaynaklar", "prev": "← Önceki", "next": "Sonraki →", "kbd": "İpucu: ← ve → tuşlarıyla hikâyeler arasında geçebilir, Esc ile ana sayfaya dönebilirsin.", "quiz": "Kendini sına", "quizLead": "{n} soru. Cevabını seç; açıklama hemen altında çıkar.", "q": "SORU", "correct": "Doğru.", "correctIs": "Doğru cevap {x}.", "score": "{n} sorudan {r} doğru.", "bravo": "Tebrikler!", "retry": "Hikâyeye dönüp yeniden bakabilirsin.", "bc": "MÖ {y}", "trOnly": "", "trOnlyHome": "", "langAria": "Dil", "partial": "", "privacy": "Gizlilik", "about": "Hakkımızda", "contactPage": "İletişim", "legalAria": "Site bilgileri", "illus": "{x} için illüstrasyon", "sections": "Bölümler", "allStories": "Tüm hikâyeler", "searchOpen": "Ara", "searchClose": "Aramayı kapat", "heroShort": "Kaynaklara dayanan {n} kısa tarih hikâyesi; her birinin sonunda küçük bir test var.", "pickLabel": "Önce bunu oku", "pickToday": "Bugün yıl dönümü", "pickOn": "{d} yıl dönümü", "pickEditor": "Editörün seçimi", "readNow": "Hikâyeyi oku", "sameDay": "Aynı gün:", "nextUp": "Sıradaki hikâye", "readBtn": "Oku", "seeAll": "Tümü →", "moreN": "+{n} hikâye daha", "seeAllAria": "{x}: tüm hikâyeler", "dq": "Günün sorusu", "dqRead": "Hikâyesini oku", "streak": "{n} gündür üst üste", "save": "Kaydet", "saved": "Kaydedildi", "saveAria": "Okuma listeme ekle", "savedAria": "Okuma listemden çıkar", "myList": "Okuma listen", "more": "+{n} hikâye daha", "newest": "Yeni eklenenler", "shareOn": "Paylaş", "toc": "İçindekiler", "listAdd": "Okuma listene eklendi", "listDel": "Okuma listenden çıkarıldı", "kalkislar": "Kalkışlar", "gar": "Zaman Garı", "gunSeferi": "Günün seferi", "ydBugun": "Bugün {n}. yıl dönümü", "ydGun": "{d} · {n}. yıl dönümü", "peron": "Peron {n}", "dkYol": "{n} dk yol", "bin": "Bu sefere bin", "sakla": "Bileti sakla", "saklandi": "Bilet cebinde", "siradaki": "Sıradaki seferler", "sirAlt": "Yaklaşan yıl dönümleri", "kYil": "Yıl", "kVaris": "Varış", "kSefer": "Sefer", "kPeron": "Peron", "kKalkis": "Kalkış", "kDurum": "Durum", "nYil": "{n}. yıl", "kontrol": "Bilet kontrolü", "kontrolAlt": "Günde bir soru. Cevapla, sefer kartın delinsin.", "seferKarti": "Sefer kartı", "son7": "Son 7 gün", "seri": "gündür üst üste yolculuk", "seriNot": "Bugünün deliği boş. Günün sorusunu cevapla, delik atılsın.", "seriTamam": "Bugünün deliği atıldı. Yarın yeni bir sefer var.", "bugun": "Bugün", "gecmis": "Geçmiş seferler", "gecmisAlt": "Son günlerin seferleri. Kaçırdığın varsa tren hâlâ peronda.", "kacirdin": "Kaçırdın", "gunSec": "Günün seferi", "biletlerim": "Biletlerim", "biletAlt": "Sonra okumak için sakladığın seferler.", "iade": "Bileti iade et", "biletOku": "Sefere bin", "harita": "Hat haritası", "haritaAlt": "Her çağ bir hat, her hikâye bir durak. Hat yana kayar; bir durağa dokun, hikâyesi açılsın.", "haritaSol": "Sola kaydır", "haritaSag": "Sağa kaydır", "hatAd": "{x} hattı", "durakSay": "{n} durak", "vitrin": "Bekleme salonu vitrini", "vitrinAlt": "Her hafta vitrine bir hikâye konur.", "haftaEseri": "Haftanın eseri", "eserGit": "Vitrindeki hikâyeyi oku", "yeni": "Yeni açılan hatlar", "yeniAlt": "Siteye son eklenen hikâyeler.", "yeniEtiket": "Yeni hat", "acilis": "Açılış: {d}", "arsiv": "Arşiv", "arsivAlt": "Her bölüm bir peron. Bölüm seç, ara ya da yıllara göre sırala.", "gunNushasi": "Günün Nüshası", "ozelBaski": "Özel baskı", "yilMuhur": "yıl", "howWeWork": "Nasıl hazırlıyoruz?", "findLib": "Kütüphanede bul", "kzKesin": "Kesin olan", "kzTart": "Tartışmalı olan", "kzNot": "Tartışmalı noktalarda farklı görüşleri özetliyoruz; hüküm vermiyoruz.", "yayinT": "Yayın: {d}", "hataBildir": "Bir hata mı gördün? Bildir", "hataKonu": "Hata bildirimi"}, "en": {"brandTag": "History, told as stories", "ata": "Atatürk", "rnd": "Random story", "heroH": "Read history as if <em>you were there</em>.", "heroP": "From battlefields to laboratories, from thrones to stadiums: humanity's turning points, told through the eyes of the people who lived them.", "stStories": "stories", "stSections": "sections", "stYears": "years of history", "ribbon": "Timeline", "ribbonHint": "Tap a year to open its story", "searchPh": "Search stories, people, places or years", "searchAria": "Search the stories", "chipsAria": "Choose a section", "sortAria": "Sort", "byCat": "By section", "byYear": "By era", "all": "All", "footer": "Zamanname · The stories are based on reliable sources; the opening scenes are imagined for the telling.", "contact": "Contact:", "copy": "Copy", "copied": "Copied", "toTop": "Back to top", "seen": "✓ Read", "read": "Read the story →", "min": "min", "lifeAria": "Life timeline", "also": "Also on the site", "special": "Special section", "nStories": "{n} stories", "sub": "Subsection", "eraNote": "{n} stories, oldest first.", "emptySec": "No stories in this section yet.", "resTitle": "{n} stories for “{q}”", "clear": "Clear search", "noRes": "No stories match this search. Try a person (Barbaros), a place (Ephesus) or a year (1453).", "results": "{n} results", "today": "On this day", "upcoming": "Coming anniversary · {d}", "resume": "Continue where you left off", "readPct": "{p}% read", "journey": "Your reading journey", "nOfRead": "{n} / {N} stories read", "journeyY": "Stories you have read are marked on their cards.", "journeyN": "When you finish a story, it is marked here.", "progressAria": "Reading progress", "sameSec": "Same section", "sameEra": "Same era: {x}", "samePlace": "Same place: {x}", "sameCountry": "Same country: {x}", "shared": "Shared topic: {x}", "sameYear": "Same year", "yearsApart": "{n} years apart", "similar": "Similar topic", "related": "Read next", "back": "← All stories", "fsDown": "Smaller text", "fsUp": "Larger text", "share": "Copy link", "linkCopied": "Link copied", "readMin": "{n} min read", "chrono": "Timeline", "dyk": "Did you know?", "sources": "Sources", "prev": "← Previous", "next": "Next →", "kbd": "Tip: use ← and → to move between stories, and Esc to return home.", "quiz": "Test yourself", "quizLead": "{n} questions. Pick an answer; the explanation appears right below.", "q": "QUESTION", "correct": "Correct.", "correctIs": "The correct answer is {x}.", "score": "{r} of {n} correct.", "bravo": "Well done!", "retry": "You can look back at the story and try again.", "bc": "{y} BC", "trOnly": "This story is currently available in Turkish only.", "trOnlyHome": "The interface is in English; the stories themselves are currently in Turkish.", "langAria": "Language", "partial": "{n} of {N} stories are available in English so far; the rest are shown in Turkish.", "nStories1": "1 story", "resTitle1": "1 story for “{q}”", "results1": "1 result", "eraNote1": "1 story.", "privacy": "Privacy", "about": "About", "contactPage": "Contact", "legalAria": "Site information", "illus": "Illustration for {x}", "sections": "Sections", "allStories": "All stories", "searchOpen": "Search", "searchClose": "Close search", "heroShort": "{n} short history stories based on reliable sources, each ending with a short quiz.", "pickLabel": "Start here", "pickToday": "Anniversary today", "pickOn": "Anniversary on {d}", "pickEditor": "Editor's pick", "readNow": "Read the story", "sameDay": "Same day:", "nextUp": "Next story", "readBtn": "Read", "seeAll": "See all →", "moreN": "+{n} more stories", "seeAllAria": "{x}: all stories", "dq": "Question of the day", "dqRead": "Read the story", "streak": "{n} days in a row", "save": "Save", "saved": "Saved", "saveAria": "Add to my reading list", "savedAria": "Remove from my reading list", "myList": "Your reading list", "more": "+{n} more", "newest": "Recently added", "shareOn": "Share", "toc": "Contents", "listAdd": "Added to your reading list", "listDel": "Removed from your reading list", "kalkislar": "Departures", "gar": "Time Station", "gunSeferi": "Today's journey", "ydBugun": "On this day, {n} years ago", "ydGun": "{d} · {n} years ago", "peron": "Platform {n}", "dkYol": "{n} min ride", "bin": "Board this train", "sakla": "Keep the ticket", "saklandi": "Ticket kept", "siradaki": "Next departures", "sirAlt": "Upcoming anniversaries", "kYil": "Year", "kVaris": "To", "kSefer": "Journey", "kPeron": "Platform", "kKalkis": "Departs", "kDurum": "Status", "nYil": "{n} years", "kontrol": "Ticket check", "kontrolAlt": "One question a day. Answer it and your travel card gets punched.", "seferKarti": "Travel card", "son7": "Last 7 days", "seri": "days travelling in a row", "seriNot": "Today's hole is still empty. Answer the question of the day to punch it.", "seriTamam": "Today's hole is punched. A new journey leaves tomorrow.", "bugun": "Today", "gecmis": "Past departures", "gecmisAlt": "The journeys of the last few days. Missed one? The train is still at the platform.", "kacirdin": "Missed", "gunSec": "Journey of the day", "biletlerim": "My tickets", "biletAlt": "Journeys you kept to read later.", "iade": "Return ticket", "biletOku": "Board", "harita": "Line map", "haritaAlt": "Each era is a line, each story a stop. Lines scroll sideways; tap a stop to open its story.", "haritaSol": "Scroll left", "haritaSag": "Scroll right", "hatAd": "{x} line", "durakSay": "{n} stops", "vitrin": "Waiting room display", "vitrinAlt": "Each week one story goes on display.", "haftaEseri": "Exhibit of the week", "eserGit": "Read the story on display", "yeni": "Newly opened lines", "yeniAlt": "The latest stories added to the site.", "yeniEtiket": "New line", "acilis": "Opened {d}", "arsiv": "Archive", "arsivAlt": "Each section is a platform. Pick a section, search, or sort by year.", "gunNushasi": "Today's Edition", "ozelBaski": "Special edition", "yilMuhur": "years", "howWeWork": "How we work", "findLib": "Find in a library", "kzKesin": "What is certain", "kzTart": "What is debated", "kzNot": "Where historians disagree, we summarise the views rather than pick a side.", "yayinT": "Published {d}", "hataBildir": "Spotted an error? Tell us", "hataKonu": "Error report"}, "de": {"brandTag": "Geschichte, erzählt wie eine Geschichte", "ata": "Atatürk", "rnd": "Zufällige Geschichte", "heroH": "Lies Geschichte, als wärst du <em>dabei gewesen</em>.", "heroP": "Von Schlachtfeldern bis zu Laboren, von Thronen bis zu Stadien: die Wendepunkte der Menschheit, erzählt aus der Sicht derer, die sie erlebten.", "stStories": "Geschichten", "stSections": "Bereiche", "stYears": "Jahre Geschichte", "ribbon": "Zeitleiste", "ribbonHint": "Tippe auf ein Jahr, um die Geschichte zu öffnen", "searchPh": "Geschichten, Personen, Orte oder Jahre suchen", "searchAria": "In den Geschichten suchen", "chipsAria": "Bereich wählen", "sortAria": "Sortierung", "byCat": "Nach Bereichen", "byYear": "Nach Epochen", "all": "Alle", "footer": "Zamanname · Die Geschichten stützen sich auf verlässliche Quellen; die Eingangsszenen sind für die Erzählung erdacht.", "contact": "Kontakt:", "copy": "Kopieren", "copied": "Kopiert", "toTop": "Nach oben", "seen": "✓ Gelesen", "read": "Geschichte lesen →", "min": "Min.", "lifeAria": "Lebenszeitleiste", "also": "Außerdem auf der Seite", "special": "Sonderbereich", "nStories": "{n} Geschichten", "sub": "Unterbereich", "eraNote": "{n} Geschichten, die ältesten zuerst.", "emptySec": "In diesem Bereich gibt es noch keine Geschichten.", "resTitle": "{n} Geschichten zu „{q}“", "clear": "Suche löschen", "noRes": "Keine Geschichte passt zu dieser Suche. Versuche eine Person (Barbaros), einen Ort (Ephesos) oder ein Jahr (1453).", "results": "{n} Ergebnisse", "today": "Heute in der Geschichte", "upcoming": "Nächster Jahrestag · {d}", "resume": "Weiterlesen, wo du aufgehört hast", "readPct": "{p} % gelesen", "journey": "Deine Lesereise", "nOfRead": "{n} / {N} Geschichten gelesen", "journeyY": "Gelesene Geschichten werden auf ihren Karten markiert.", "journeyN": "Wenn du eine Geschichte zu Ende liest, wird sie hier markiert.", "progressAria": "Lesefortschritt", "sameSec": "Gleicher Bereich", "sameEra": "Gleiche Epoche: {x}", "samePlace": "Gleicher Ort: {x}", "sameCountry": "Gleiches Land: {x}", "shared": "Gemeinsames Thema: {x}", "sameYear": "Gleiches Jahr", "yearsApart": "{n} Jahre auseinander", "similar": "Ähnliches Thema", "related": "Lies auch", "back": "← Alle Geschichten", "fsDown": "Schrift verkleinern", "fsUp": "Schrift vergrößern", "share": "Link kopieren", "linkCopied": "Link kopiert", "readMin": "{n} Min. Lesezeit", "chrono": "Zeittafel", "dyk": "Wusstest du?", "sources": "Quellen", "prev": "← Zurück", "next": "Weiter →", "kbd": "Tipp: Mit ← und → wechselst du zwischen Geschichten, mit Esc kommst du zur Startseite.", "quiz": "Teste dich", "quizLead": "{n} Fragen. Wähle eine Antwort; die Erklärung erscheint direkt darunter.", "q": "FRAGE", "correct": "Richtig.", "correctIs": "Richtig ist {x}.", "score": "{r} von {n} richtig.", "bravo": "Glückwunsch!", "retry": "Du kannst in der Geschichte nachlesen und es noch einmal versuchen.", "bc": "{y} v. Chr.", "trOnly": "Diese Geschichte gibt es derzeit nur auf Türkisch.", "trOnlyHome": "Die Oberfläche ist auf Deutsch; die Geschichten selbst sind derzeit auf Türkisch.", "langAria": "Sprache", "partial": "{n} von {N} Geschichten gibt es bisher auf Deutsch; die übrigen werden auf Türkisch angezeigt.", "nStories1": "1 Geschichte", "resTitle1": "1 Geschichte zu „{q}“", "results1": "1 Ergebnis", "eraNote1": "1 Geschichte.", "privacy": "Datenschutz", "about": "Über uns", "contactPage": "Kontakt", "legalAria": "Informationen zur Website", "illus": "Illustration zu {x}", "sections": "Rubriken", "allStories": "Alle Geschichten", "searchOpen": "Suchen", "searchClose": "Suche schließen", "heroShort": "{n} kurze Geschichten aus der Geschichte, gestützt auf verlässliche Quellen – jede endet mit einem kleinen Quiz.", "pickLabel": "Lies das zuerst", "pickToday": "Jahrestag heute", "pickOn": "Jahrestag am {d}", "pickEditor": "Empfehlung der Redaktion", "readNow": "Geschichte lesen", "sameDay": "Am selben Tag:", "nextUp": "Nächste Geschichte", "readBtn": "Lesen", "seeAll": "Alle →", "moreN": "+{n} weitere Geschichten", "seeAllAria": "{x}: alle Geschichten", "dq": "Frage des Tages", "dqRead": "Zur Geschichte", "streak": "{n} Tage in Folge", "save": "Merken", "saved": "Gemerkt", "saveAria": "Zur Leseliste hinzufügen", "savedAria": "Von der Leseliste entfernen", "myList": "Deine Leseliste", "more": "+{n} weitere", "newest": "Neu hinzugefügt", "shareOn": "Teilen", "toc": "Inhalt", "listAdd": "Zur Leseliste hinzugefügt", "listDel": "Von der Leseliste entfernt", "kalkislar": "Abfahrten", "gar": "Zeitbahnhof", "gunSeferi": "Fahrt des Tages", "ydBugun": "Heute vor {n} Jahren", "ydGun": "{d} · vor {n} Jahren", "peron": "Gleis {n}", "dkYol": "{n} Min. Fahrt", "bin": "In diesen Zug steigen", "sakla": "Fahrkarte aufheben", "saklandi": "Fahrkarte aufgehoben", "siradaki": "Nächste Abfahrten", "sirAlt": "Kommende Jahrestage", "kYil": "Jahr", "kVaris": "Ziel", "kSefer": "Fahrt", "kPeron": "Gleis", "kKalkis": "Abfahrt", "kDurum": "Status", "nYil": "{n} Jahre", "kontrol": "Fahrkartenkontrolle", "kontrolAlt": "Eine Frage pro Tag. Antworte, und deine Streckenkarte wird gelocht.", "seferKarti": "Streckenkarte", "son7": "Letzte 7 Tage", "seri": "Tage in Folge unterwegs", "seriNot": "Das heutige Feld ist noch leer. Beantworte die Frage des Tages, dann wird es gelocht.", "seriTamam": "Das heutige Feld ist gelocht. Morgen fährt ein neuer Zug.", "bugun": "Heute", "gecmis": "Vergangene Abfahrten", "gecmisAlt": "Die Fahrten der letzten Tage. Eine verpasst? Der Zug steht noch am Gleis.", "kacirdin": "Verpasst", "gunSec": "Fahrt des Tages", "biletlerim": "Meine Fahrkarten", "biletAlt": "Fahrten, die du dir für später aufgehoben hast.", "iade": "Fahrkarte zurückgeben", "biletOku": "Einsteigen", "harita": "Liniennetz", "haritaAlt": "Jede Epoche ist eine Linie, jede Geschichte eine Station. Die Linien lassen sich seitlich schieben; tippe auf eine Station.", "haritaSol": "Nach links schieben", "haritaSag": "Nach rechts schieben", "hatAd": "Linie {x}", "durakSay": "{n} Stationen", "vitrin": "Vitrine im Wartesaal", "vitrinAlt": "Jede Woche kommt eine Geschichte in die Vitrine.", "haftaEseri": "Stück der Woche", "eserGit": "Die Geschichte in der Vitrine lesen", "yeni": "Neu eröffnete Linien", "yeniAlt": "Die zuletzt hinzugefügten Geschichten.", "yeniEtiket": "Neue Linie", "acilis": "Eröffnet am {d}", "arsiv": "Archiv", "arsivAlt": "Jede Rubrik ist ein Gleis. Wähle eine Rubrik, suche oder sortiere nach Jahren.", "gunNushasi": "Ausgabe des Tages", "ozelBaski": "Sonderausgabe", "yilMuhur": "Jahre", "howWeWork": "So arbeiten wir", "findLib": "In Bibliotheken finden", "kzKesin": "Was sicher ist", "kzTart": "Was umstritten ist", "kzNot": "Bei umstrittenen Punkten fassen wir die Sichtweisen zusammen, ohne zu urteilen.", "yayinT": "Veröffentlicht am {d}", "hataBildir": "Fehler entdeckt? Sag es uns", "hataKonu": "Fehlermeldung"}, "ar": {"brandTag": "التاريخ كما تُروى الحكايات", "ata": "أتاتورك", "rnd": "حكاية عشوائية", "heroH": "اقرأ التاريخ كأنك <em>كنت هناك</em>.", "heroP": "من ساحات المعارك إلى المختبرات، ومن العروش إلى الملاعب: منعطفات البشرية كما رآها من عاشوها.", "stStories": "حكاية", "stSections": "قسمًا", "stYears": "عامًا من التاريخ", "ribbon": "الخط الزمني", "ribbonHint": "اضغط على سنة لتفتح حكايتها", "searchPh": "ابحث عن حكاية أو شخص أو مكان أو سنة", "searchAria": "البحث في الحكايات", "chipsAria": "اختر قسمًا", "sortAria": "الترتيب", "byCat": "حسب الأقسام", "byYear": "حسب العصور", "all": "الكل", "footer": "Zamanname · تستند الحكايات إلى مصادر موثوقة؛ أما المشاهد الافتتاحية فمتخيلة لأغراض السرد.", "contact": "للتواصل:", "copy": "نسخ", "copied": "تم النسخ", "toTop": "العودة إلى الأعلى", "seen": "✓ مقروءة", "read": "← اقرأ الحكاية", "min": "د", "lifeAria": "خط الحياة الزمني", "also": "أيضًا في الموقع", "special": "قسم خاص", "nStories": "{n} حكاية", "sub": "قسم فرعي", "eraNote": "{n} حكاية، من الأقدم إلى الأحدث.", "emptySec": "لا توجد حكايات في هذا القسم بعد.", "resTitle": "{n} حكاية عن «{q}»", "clear": "مسح البحث", "noRes": "لا توجد حكاية تطابق هذا البحث. جرّب اسم شخص (Barbaros) أو مكان (Efes) أو سنة (1453).", "results": "{n} نتيجة", "today": "في مثل هذا اليوم", "upcoming": "الذكرى القادمة · {d}", "resume": "تابع من حيث توقفت", "readPct": "قُرئ {p}%", "journey": "رحلتك في القراءة", "nOfRead": "قرأت {n} من {N} حكاية", "journeyY": "تُعلَّم الحكايات التي قرأتها على بطاقاتها.", "journeyN": "عندما تُنهي قراءة حكاية، تُعلَّم هنا.", "progressAria": "تقدّم القراءة", "sameSec": "القسم نفسه", "sameEra": "العصر نفسه: {x}", "samePlace": "المكان نفسه: {x}", "sameCountry": "البلد نفسه: {x}", "shared": "موضوع مشترك: {x}", "sameYear": "السنة نفسها", "yearsApart": "بفارق {n} عامًا", "similar": "موضوع مشابه", "related": "اقرأ أيضًا", "back": "جميع الحكايات →", "fsDown": "تصغير الخط", "fsUp": "تكبير الخط", "share": "نسخ الرابط", "linkCopied": "تم نسخ الرابط", "readMin": "{n} دقائق قراءة", "chrono": "التسلسل الزمني", "dyk": "هل تعلم؟", "sources": "المصادر", "prev": "السابق →", "next": "← التالي", "kbd": "تلميح: استخدم ← و → للتنقل بين الحكايات، وEsc للعودة إلى الصفحة الرئيسية.", "quiz": "اختبر نفسك", "quizLead": "{n} أسئلة. اختر إجابة؛ يظهر الشرح أسفلها مباشرة.", "q": "السؤال", "correct": "صحيح.", "correctIs": "الإجابة الصحيحة هي {x}.", "score": "{r} من {n} صحيحة.", "bravo": "أحسنت!", "retry": "يمكنك العودة إلى الحكاية والمحاولة مرة أخرى.", "bc": "{y} ق.م", "trOnly": "هذه الحكاية متاحة حاليًا باللغة التركية فقط.", "trOnlyHome": "الواجهة بالعربية؛ أما الحكايات نفسها فهي حاليًا باللغة التركية.", "langAria": "اللغة", "partial": "تتوفر حتى الآن {n} من {N} حكاية بالعربية، وتُعرض البقية بالتركية.", "privacy": "الخصوصية", "about": "من نحن", "contactPage": "اتصل بنا", "legalAria": "معلومات الموقع", "illus": "رسم توضيحي: {x}", "sections": "الأقسام", "allStories": "كل القصص", "searchOpen": "بحث", "searchClose": "إغلاق البحث", "heroShort": "{n} قصة تاريخية قصيرة مستندة إلى مصادر موثوقة، وفي نهاية كل قصة اختبار قصير.", "pickLabel": "ابدأ بهذه القصة", "pickToday": "ذكرى اليوم", "pickOn": "ذكرى {d}", "pickEditor": "اختيار المحرر", "readNow": "اقرأ القصة", "sameDay": "في اليوم نفسه:", "nextUp": "القصة التالية", "readBtn": "اقرأ", "seeAll": "الكل ←", "moreN": "+{n} حكايات أخرى", "seeAllAria": "{x}: كل القصص", "dq": "سؤال اليوم", "dqRead": "اقرأ القصة", "streak": "{n} أيام متتالية", "save": "احفظ", "saved": "محفوظة", "saveAria": "أضف إلى قائمة قراءتي", "savedAria": "احذف من قائمة قراءتي", "myList": "قائمة قراءتك", "more": "+{n} أخرى", "newest": "أُضيفت حديثًا", "shareOn": "شارك", "toc": "المحتويات", "listAdd": "أُضيفت إلى قائمة قراءتك", "listDel": "حُذفت من قائمة قراءتك", "kalkislar": "المغادرة", "gar": "محطة الزمن", "gunSeferi": "رحلة اليوم", "ydBugun": "في مثل هذا اليوم قبل {n} عامًا", "ydGun": "{d} · قبل {n} عامًا", "peron": "الرصيف {n}", "dkYol": "{n} دقائق", "bin": "اركب هذه الرحلة", "sakla": "احتفظ بالتذكرة", "saklandi": "التذكرة محفوظة", "siradaki": "الرحلات القادمة", "sirAlt": "ذكريات تقترب", "kYil": "السنة", "kVaris": "الوجهة", "kSefer": "الرحلة", "kPeron": "الرصيف", "kKalkis": "المغادرة", "kDurum": "الحالة", "nYil": "{n} عامًا", "kontrol": "فحص التذاكر", "kontrolAlt": "سؤال واحد كل يوم. أجب عنه لتُثقب بطاقة رحلاتك.", "seferKarti": "بطاقة الرحلات", "son7": "آخر 7 أيام", "seri": "أيام متتالية من السفر", "seriNot": "خانة اليوم ما زالت فارغة. أجب عن سؤال اليوم لتُثقب.", "seriTamam": "ثُقبت خانة اليوم. غدًا رحلة جديدة.", "bugun": "اليوم", "gecmis": "الرحلات السابقة", "gecmisAlt": "رحلات الأيام الأخيرة. إن فاتتك واحدة فالقطار ما زال على الرصيف.", "kacirdin": "فاتتك", "gunSec": "رحلة اليوم", "biletlerim": "تذاكري", "biletAlt": "رحلات احتفظت بها لتقرأها لاحقًا.", "iade": "أعد التذكرة", "biletOku": "اركب", "harita": "خريطة الخطوط", "haritaAlt": "كل عصر خط، وكل قصة محطة. الخطوط تتحرك جانبًا؛ المس محطة لتفتح قصتها.", "haritaSol": "تمرير إلى اليسار", "haritaSag": "تمرير إلى اليمين", "hatAd": "خط {x}", "durakSay": "{n} محطة", "vitrin": "واجهة قاعة الانتظار", "vitrinAlt": "كل أسبوع تُعرض في الواجهة قصة واحدة.", "haftaEseri": "معروض الأسبوع", "eserGit": "اقرأ القصة المعروضة", "yeni": "خطوط افتُتحت حديثًا", "yeniAlt": "أحدث القصص المضافة إلى الموقع.", "yeniEtiket": "خط جديد", "acilis": "افتُتح في {d}", "arsiv": "الأرشيف", "arsivAlt": "كل قسم رصيف. اختر قسمًا أو ابحث أو رتّب حسب السنوات.", "gunNushasi": "عدد اليوم", "ozelBaski": "طبعة خاصة", "yilMuhur": "عامًا", "howWeWork": "كيف نعمل", "findLib": "ابحث عنه في المكتبات", "kzKesin": "ما هو مؤكد", "kzTart": "ما هو موضع خلاف", "kzNot": "في المسائل الخلافية نعرض الآراء المختلفة دون أن نحكم بينها.", "yayinT": "نُشرت في {d}", "hataBildir": "هل لاحظت خطأً؟ أخبرنا", "hataKonu": "الإبلاغ عن خطأ"}};
const CAT_T={"en": {"ataturk": ["Atatürk", "From a childhood in Salonica to the Republic: the defining moments in the life of Mustafa Kemal Atatürk, based on documents."], "savaslar": ["Wars", "Battlefields that redrew the map; the decisions and people behind victory and defeat."], "savaslar/dunya-savaslari": ["World Wars", "1914–1918 and 1939–1945: turning points of the two wars that drew in every continent."], "liderler": ["Leaders", "People who shaped a nation's fate, and the turning points of their lives."], "buluslar": ["Great Discoveries", "How an idea, an experiment or an accident changed the world."], "antik": ["Ancient Civilizations", "Worlds buried in stone, clay and ash: from the first temples to imperial cities."], "gizemler": ["Mysteries of History", "Where legend and fact blur: what is known, what is debated and what was made up."], "kesifler": ["Explorations and Journeys", "Those who walked to the edge of the map: seas, deserts, ice and roads."], "gundelik": ["Everyday Life", "Ordinary days of ordinary people: what they ate, where they met, how they lived."], "felaketler": ["Great Disasters", "Destruction caused by nature and by people; the survivors and the lessons learned."], "spor": ["Sports", "Arenas, tracks and fields: moments sport wrote into history."], "teknoloji": ["Technology", "From the computer to the internet, from the phone in our pocket to artificial intelligence: the first moments of the technologies that changed our lives, and the people who made them."], "uzay": ["Space", "From the first satellite to the Moon and beyond: the moments humanity looked out from Earth and reached toward the sky."]}, "de": {"ataturk": ["Atatürk", "Von einer Kindheit in Saloniki bis zur Republik: die entscheidenden Momente im Leben Mustafa Kemal Atatürks, gestützt auf Dokumente."], "savaslar": ["Kriege", "Schlachtfelder, die Landkarten veränderten; die Entscheidungen und Menschen hinter Sieg und Niederlage."], "savaslar/dunya-savaslari": ["Weltkriege", "1914–1918 und 1939–1945: Wendepunkte der beiden Kriege, die alle Kontinente erfassten."], "liderler": ["Führungspersönlichkeiten", "Menschen, die das Schicksal eines Volkes prägten, und die Wendepunkte ihres Lebens."], "buluslar": ["Große Entdeckungen", "Wie eine Idee, ein Experiment oder ein Zufall die Welt veränderte."], "antik": ["Antike Zivilisationen", "In Stein, Ton und Asche begrabene Welten: von den ersten Tempeln bis zu den Städten der Imperien."], "gizemler": ["Rätsel der Geschichte", "Wo Legende und Wirklichkeit verschwimmen: was bekannt, was umstritten und was erfunden ist."], "kesifler": ["Entdeckungen und Reisen", "Die bis an den Rand der Landkarte gingen: Meere, Wüsten, Eis und Straßen."], "gundelik": ["Alltagsleben", "Gewöhnliche Tage gewöhnlicher Menschen: was sie aßen, wo sie sich trafen, wie sie lebten."], "felaketler": ["Große Katastrophen", "Zerstörungen durch Natur und Mensch; die Überlebenden und die gezogenen Lehren."], "spor": ["Sport", "Arenen, Bahnen und Felder: Momente, die der Sport in die Geschichte schrieb."], "teknoloji": ["Technik", "Vom Computer zum Internet, vom Telefon in unserer Tasche bis zur künstlichen Intelligenz: die ersten Momente der Technologien, die unser Leben verändert haben, und die Menschen dahinter."], "uzay": ["Weltraum", "Vom ersten Satelliten bis zum Mond und darüber hinaus: Momente, in denen der Mensch von der Erde aus hinausblickte und nach dem Himmel griff."]}, "ar": {"ataturk": ["أتاتورك", "من طفولة في سالونيك إلى الجمهورية: اللحظات الحاسمة في حياة مصطفى كمال أتاتورك، استنادًا إلى الوثائق."], "savaslar": ["الحروب", "ميادين غيّرت الخرائط؛ والقرارات والناس وراء النصر والهزيمة."], "savaslar/dunya-savaslari": ["الحربان العالميتان", "1914–1918 و1939–1945: منعطفات الحربين اللتين شملتا القارات كلها."], "liderler": ["القادة", "أشخاص رسموا مصير شعوبهم، ولحظات التحول في حياتهم."], "buluslar": ["الاكتشافات الكبرى", "كيف غيّرت فكرة أو تجربة أو مصادفة العالم."], "antik": ["الحضارات القديمة", "عوالم مدفونة في الحجر والطين والرماد: من المعابد الأولى إلى مدن الإمبراطوريات."], "gizemler": ["ألغاز التاريخ", "حيث تختلط الأسطورة بالحقيقة: ما هو معروف، وما هو موضع جدل، وما هو مختلق."], "kesifler": ["الاستكشافات والرحلات", "من ساروا إلى حافة الخريطة: بحار وصحارى وجليد وطرق."], "gundelik": ["الحياة اليومية", "أيام عادية لأناس عاديين: ماذا أكلوا، وأين التقوا، وكيف عاشوا."], "felaketler": ["الكوارث الكبرى", "دمار سببته الطبيعة والبشر؛ والناجون والدروس المستفادة."], "spor": ["الرياضة", "حلبات ومضامير وملاعب: لحظات كتبتها الرياضة في التاريخ."], "teknoloji": ["التكنولوجيا", "من الحاسوب إلى الإنترنت، ومن الهاتف في جيوبنا إلى الذكاء الاصطناعي: اللحظات الأولى للتقنيات التي غيّرت حياتنا والأشخاص الذين صنعوها."], "uzay": ["الفضاء", "من أول قمر صناعي إلى القمر وما وراءه: لحظات نظر فيها الإنسان من الأرض إلى الخارج ومدّ يده نحو السماء."]}};
const ERA_T={"en": {"Antik Çağ": "Antiquity", "Orta Çağ": "Middle Ages", "Yeni Çağ": "Early Modern Era", "Yakın Çağ": "Late Modern Era", "Çağdaş Dönem": "Contemporary Era"}, "de": {"Antik Çağ": "Antike", "Orta Çağ": "Mittelalter", "Yeni Çağ": "Frühe Neuzeit", "Yakın Çağ": "Moderne", "Çağdaş Dönem": "Zeitgeschichte"}, "ar": {"Antik Çağ": "العصور القديمة", "Orta Çağ": "العصور الوسطى", "Yeni Çağ": "العصر الحديث المبكر", "Yakın Çağ": "العصر الحديث", "Çağdaş Dönem": "العصر المعاصر"}};
const LANGS={tr:"Türkçe",en:"English",de:"Deutsch",ar:"العربية"};
const LOC={tr:"tr-TR",en:"en-GB",de:"de-DE",ar:"ar"};
const LSL=(()=>{let v=null;try{v=JSON.parse(localStorage.getItem("zi-dil"))}catch(e){}return v&&LANGS[v]?v:null})();
const SSL=(()=>{let v=null;try{v=sessionStorage.getItem("zi-dil-s")}catch(e){}return v&&LANGS[v]?v:null})();
// Sitede dil adresten gelir; Türkçe adreste (çevirisi olmayan hikâye) seçili dil korunur ve not gösterilir.
// Türkçe adreste başka dil yalnızca çevirisi olmayan hikâyede kullanılır (çevirisi varsa sayfa başındaki betik o dile yönlendirir).
const trUi=()=>{const L=LSL||SSL;return L&&L!=="tr"&&/\/h\/[a-z0-9-]+\/?$/.test(location.pathname)&&!document.querySelector('link[rel=alternate][hreflang="'+L+'"]')?L:"tr"};
let LANG=PRE?"tr":SITE?(SITE.dil!=="tr"?SITE.dil:trUi()):(LSL||(()=>{const n=(navigator.language||"tr").slice(0,2);return LANGS[n]?n:"tr"})());
const t=(k,vars)=>{if(vars&&+vars.n===1&&I18N[LANG]&&I18N[LANG][k+"1"])k=k+"1";let x=(I18N[LANG]&&I18N[LANG][k]!=null?I18N[LANG][k]:I18N.tr[k])??k;if(vars)for(const v in vars)x=x.split("{"+v+"}").join(vars[v]);return x};
const nf=n=>Number(n).toLocaleString(LOC[LANG]);
const eraName=e=>(ERA_T[LANG]&&ERA_T[LANG][e])||e;
const catT=(key)=>CAT_T[LANG]&&CAT_T[LANG][key];
const LA=h=>{const l=(h&&h._lang)||"tr";return `lang="${l}" dir="${l==="ar"?"rtl":"ltr"}"`};
let CEV={};
const FIELDS=["baslik","altBaslik","ozet","yer","yilEtiketi","bolumler","alinti","kronoloji","biliyorMuydun","kaynaklar","kaynakLink","kesinlik","dk"];
function applyLoc(h){const c=LANG!=="tr"&&(CEV[LANG]||{})[h.id];FIELDS.forEach(f=>{h[f]=(c&&f in c&&c[f]!==""&&c[f]!==undefined)?c[f]:h._tr[f]});h._lang=c?LANG:"tr"}
function localize(){ALL.forEach(applyLoc);for(const k in HAY)delete HAY[k]}
function testsFor(h){const base=TESTS[h.id];if(!base)return null;const c=h._lang!=="tr"&&(CEV[LANG]||{})[h.id];if(c&&Array.isArray(c.test)&&c.test.length===base.length)return base.map((q,i)=>Object.assign({},q,c.test[i],{dogru:q.dogru}));return base}
const coverage=()=>{const C=CEV[LANG]||{};return ALL.filter(h=>C[h.id]).length};
let TESTS = {};
let ATA_EXTRA = new Set();
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let SEEN=new Set(store.get("zi-okunan",[]));
// Ziyaretçi ölçümü (Umami, çerezsiz): yalnızca olay adı gönderilir; araç yüklenmemişse hiçbir şey yapmaz
const iz=e=>{try{window.umami&&window.umami.track(e)}catch(_){}};
const markSeen=id=>{if(!SEEN.has(id)){SEEN.add(id);store.set("zi-okunan",[...SEEN])}};
const mins=h=>h.dk!=null?h.dk:Math.max(2,Math.round((h.bolumler||[]).reduce((n,b)=>n+String(b.metin).split(/\s+/).length,0)/190));
let Q="",ARA=null,ARA_P=null;
function loadAra(){if(!SITE||ARA||ARA_P)return;const u=SITE.ara&&SITE.ara[LANG];if(!u)return;
  ARA_P=fetch(u).then(r=>r.ok?r.json():null).then(j=>{if(!j){ARA_P=null;return}ARA=j;for(const k in HAY)delete HAY[k];if(Q.trim())renderShelves()}).catch(()=>{ARA_P=null})}
const fold=t=>String(t||"").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
const HAY={};const hay=h=>HAY[h.id]||(HAY[h.id]={head:fold([h.baslik,h.altBaslik,h.yer,h.yilEtiketi,yearTxt(h.yil),catName(h),h.donem].join(" ")),body:fold([h.ozet,ARA?"":(h.bolumler||[]).map(b=>b.baslik+" "+b.metin).join(" "),(h.kronoloji||[]).map(k=>k.tarih+" "+k.olay).join(" ")].join(" "))+(ARA?" "+(ARA[h.id]||""):"")});
function hl(text){if(!Q)return esc(text);const terms=Q.split(/\s+/).filter(t=>t.length>1);let out=esc(text);if(!terms.length)return out;
  const src=String(text);const f=fold(src);let marks=[];terms.forEach(t=>{const ft=fold(t);let i=f.indexOf(ft);while(i>=0){marks.push([i,i+ft.length]);i=f.indexOf(ft,i+ft.length)}});
  if(!marks.length)return out;marks.sort((a,b)=>a[0]-b[0]);let res="",pos=0;for(const [a,b] of marks){if(a<pos)continue;res+=esc(src.slice(pos,a))+"<mark>"+esc(src.slice(a,b))+"</mark>";pos=b}return res+esc(src.slice(pos))}
function search(q){const terms=fold(q).split(/\s+/).filter(Boolean);if(!terms.length)return [];
  return ALL.map(h=>{const x=hay(h);let sc=0;for(const t of terms){const a=x.head.includes(t),b=x.body.includes(t);if(!a&&!b)return null;sc+=a?3:1}return {h,sc}}).filter(Boolean).sort((a,b)=>b.sc-a.sc||a.h.yil-b.h.yil).map(x=>x.h)}
const toast=t=>{const el=$("#toast");el.textContent=t;el.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>el.hidden=true,2200)};
const inFilter = h=> state.cat==="hepsi" || h.kategori===state.cat || (h.kategori+"/"+(h.altBolum||""))===state.cat;
const ERAS = ["Antik Çağ","Orta Çağ","Yeni Çağ","Yakın Çağ","Çağdaş Dönem"];
const $ = s=>document.querySelector(s);
const esc = s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const yearTxt = y=> y<0 ? t("bc",{y:-y}) : String(y);
const cc = k=>`--cc:var(--c-${k})`;
const LP = l=>l==="tr"?"/":"/"+l+"/";
const hasTr = (h,l)=>l==="tr"||(h.diller?h.diller.includes(l):!!(CEV[l]&&CEV[l][h.id]));
const hrefOf = (h,l)=>{l=l||LANG;return PATHS?(hasTr(h,l)?LP(l):"/")+"h/"+h.id+"/":"#h-"+h.id};
const homeHref = l=>PATHS?LP(l||LANG):"#";
const LEGAL={tr:["/gizlilik/","/hakkimizda/","/iletisim/","/nasil-hazirliyoruz/"],en:["/en/privacy/","/en/about/","/en/contact/","/en/how-we-work/"],de:["/de/datenschutz/","/de/ueber-uns/","/de/kontakt/","/de/so-arbeiten-wir/"],ar:["/ar/privacy/","/ar/about/","/ar/contact/","/ar/how-we-work/"]};
const homeTitle = ()=>"Zamanname · "+t("brandTag");
// Sunucuda (derlemede) yazılmış HTML aynıysa yeniden çizme: data-ssr = içerik özeti
const fnv = s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return (x>>>0).toString(36)};
function put(el,html){if(el.dataset.ssr){const same=el.dataset.ssr===fnv(html);delete el.dataset.ssr;if(same)return false}el.innerHTML=html;return true}

/* ---------- Sahne illüstrasyonları ---------- */
const PAL = {
  savaslar:["#2a0f12","#9a4630","#5b2420","#3a1716","#160909","#f4b56a"],
  liderler:["#2a0e27","#8e3f7e","#552250","#391536","#190a17","#f2d9b8"],
  buluslar:["#06221f","#33887a","#1c4f47","#11342f","#061614","#eaf2c8"],
  spor:["#0f2008","#5e8a2e","#33591b","#223d12","#0b1706","#f3f0c8"],
  ataturk:["#2a0b0d","#a3302b","#5e1a1a","#3d1112","#160607","#ffe9c9"],
  antik:["#2e1d0e","#c4945a","#8a6236","#5a3d20","#22150a","#fff1cf"],
  gizemler:["#1b0f2e","#6a4a9a","#3d2868","#271a45","#0e0719","#efe3ff"],
  kesifler:["#07200f","#3f8a56","#25563a","#173a28","#07130c","#f4efd2"],
  gundelik:["#2a0f1a","#b0587a","#6e2e48","#46192d","#180810","#ffe0b8"],
  felaketler:["#161412","#6b625a","#443e38","#2b2723","#0e0c0b","#ff9a5a"],
  teknoloji:["#04202a","#1f7f9e","#124b5f","#0b3140","#041219","#d6f7ff"],
  uzay:["#10041c","#a62d9c","#5b1a66","#3a1146","#0c0314","#ffe3fa"]
};
function rng(str){let h=1779033703;for(const ch of str){h=Math.imul(h^ch.charCodeAt(0),3432918353);h=h<<13|h>>>19}
  return ()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
function hill(r,base,amp,n,W){let pts=[];for(let i=0;i<=n;i++)pts.push([i*W/n, base-r()*amp]);
  let d=`M0 450 L0 ${pts[0][1].toFixed(1)}`;for(let i=0;i<n;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1];d+=` Q${x1.toFixed(1)} ${y1.toFixed(1)} ${((x1+x2)/2).toFixed(1)} ${((y1+y2)/2).toFixed(1)}`}
  return d+` L800 ${pts[n][1].toFixed(1)} L800 450 Z`}
function motif(t,ink,sun,r){
  const I=ink;
  switch(t){
  case "savas":{let s="";for(let i=0;i<34;i++){const x=20+i*23+r()*8,h=60+r()*50;s+=`<line x1="${x}" y1="${372}" x2="${x+4}" y2="${372-h}" stroke="${I}" stroke-width="3"/>`;if(r()<.3)s+=`<path d="M${x+4} ${372-h} l26 7 -26 8z" fill="${I}"/>`}
    return s+`<g transform="translate(400 170)" fill="${I}"><g transform="rotate(38)"><rect x="-6" y="-120" width="12" height="190" rx="3"/><rect x="-34" y="52" width="68" height="10" rx="4"/><rect x="-5" y="62" width="10" height="34"/><path d="M-6 -120 L0 -140 L6 -120z"/></g><g transform="rotate(-38)"><rect x="-6" y="-120" width="12" height="190" rx="3"/><rect x="-34" y="52" width="68" height="10" rx="4"/><rect x="-5" y="62" width="10" height="34"/><path d="M-6 -120 L0 -140 L6 -120z"/></g></g>`}
  case "kale":{let s=`<g fill="${I}"><rect x="150" y="250" width="500" height="140"/>`;for(let x=150;x<650;x+=28)s+=`<rect x="${x}" y="236" width="16" height="16"/>`;
    for(const tx of [130,370,610]){s+=`<rect x="${tx}" y="${tx===370?150:200}" width="${tx===370?60:60}" height="${tx===370?240:190}"/>`;for(let k=0;k<4;k++)s+=`<rect x="${tx+k*16}" y="${(tx===370?150:200)-14}" width="10" height="14"/>`}
    s+=`<path d="M375 150 L400 100 L425 150z"/></g><path d="M375 390 L375 330 Q400 300 425 330 L425 390z" fill="${sun}" opacity=".35"/>`;
    for(let i=0;i<6;i++)s+=`<rect x="${170+i*80}" y="290" width="8" height="18" fill="${sun}" opacity=".5"/>`;return s}
  case "deniz":{let s="";for(let i=0;i<7;i++){let y=330+i*18,d=`M0 ${y}`;for(let x=0;x<=800;x+=40)d+=` q20 ${-6-r()*4} 40 0`;s+=`<path d="${d}" stroke="${sun}" stroke-opacity="${.15+i*.06}" fill="none" stroke-width="2"/>`}
    return s+`<g fill="${I}"><path d="M250 300 L560 300 L520 345 L290 345z"/><rect x="398" y="120" width="6" height="182"/><rect x="318" y="160" width="5" height="142"/><rect x="478" y="160" width="5" height="142"/><path d="M404 130 Q470 190 404 270z"/><path d="M323 170 Q370 215 323 270z"/><path d="M483 170 Q530 215 483 270z"/><path d="M398 120 l30 8 -30 8z"/></g>`}
  case "tac":{let s="";for(let i=0;i<18;i++){const a=-Math.PI+i*Math.PI/17;s+=`<line x1="400" y1="250" x2="${400+Math.cos(a)*300}" y2="${250+Math.sin(a)*300}" stroke="${sun}" stroke-opacity=".18" stroke-width="2"/>`}
    return s+`<g fill="${I}"><path d="M270 300 L250 160 L320 220 L360 130 L400 200 L440 130 L480 220 L550 160 L530 300z"/><rect x="262" y="300" width="276" height="34" rx="4"/></g>`+[250,360,440,550].map(x=>`<circle cx="${x}" cy="${x===250||x===550?150:120}" r="11" fill="${sun}"/>`).join("")+`<circle cx="400" cy="190" r="13" fill="${sun}"/>`+[300,350,400,450,500].map(x=>`<circle cx="${x}" cy="317" r="6" fill="${sun}" opacity=".8"/>`).join("")}
  case "kitap":{let s=`<g fill="${I}"><path d="M400 330 Q300 290 180 310 L180 180 Q300 160 400 205z"/><path d="M400 330 Q500 290 620 310 L620 180 Q500 160 400 205z"/></g>`;
    for(let i=0;i<6;i++){s+=`<path d="M210 ${205+i*17} Q300 ${190+i*17} 380 ${222+i*17}" stroke="${sun}" stroke-opacity=".5" fill="none" stroke-width="2"/><path d="M590 ${205+i*17} Q500 ${190+i*17} 420 ${222+i*17}" stroke="${sun}" stroke-opacity=".5" fill="none" stroke-width="2"/>`}
    for(let i=0;i<14;i++)s+=`<circle cx="${300+r()*200}" cy="${70+r()*110}" r="${1+r()*2.5}" fill="${sun}"/>`;return s}
  case "bilim":{let teeth="";for(let i=0;i<12;i++){const a=i*Math.PI/6;teeth+=`<rect x="-11" y="-92" width="22" height="26" rx="3" transform="rotate(${a*180/Math.PI})"/>`}
    return `<ellipse cx="400" cy="210" rx="280" ry="70" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="2" transform="rotate(-14 400 210)"/><g fill="${I}" transform="translate(300 230)">${teeth}<circle r="72"/></g><circle cx="300" cy="230" r="24" fill="${sun}" opacity=".7"/>
      <g fill="${I}"><path d="M500 130 L540 130 L540 210 L600 330 Q605 345 590 345 L450 345 Q435 345 440 330 L500 210z"/></g><path d="M470 290 L570 290 L590 330 Q592 338 584 338 L456 338 Q448 338 450 330z" fill="${sun}" opacity=".55"/><circle cx="${660}" cy="130" r="9" fill="${sun}"/>`}
  case "gokyuzu":{let s="";for(let i=0;i<70;i++)s+=`<circle cx="${r()*800}" cy="${r()*300}" r="${r()*1.8+.3}" fill="#fff" opacity="${.3+r()*.7}"/>`;
    return s+`<circle cx="560" cy="150" r="90" fill="${sun}" opacity=".92"/><circle cx="530" cy="130" r="14" fill="${I}" opacity=".18"/><circle cx="590" cy="185" r="20" fill="${I}" opacity=".15"/><circle cx="575" cy="115" r="8" fill="${I}" opacity=".18"/>
      <g fill="${I}" transform="translate(250 230) rotate(30)"><path d="M0 -110 Q24 -70 22 20 L-22 20 Q-24 -70 0 -110z"/><path d="M-22 -10 L-46 40 L-22 30z"/><path d="M22 -10 L46 40 L22 30z"/></g><path d="M220 300 Q170 360 120 430" stroke="${sun}" stroke-opacity=".35" stroke-width="10" fill="none" stroke-linecap="round"/>`}
  case "stadyum":{let s="";for(let i=0;i<5;i++)s+=`<path d="M${60+i*18} ${380-i*30} Q400 ${250-i*36} ${740-i*18} ${380-i*30}" stroke="${I}" stroke-width="18" fill="none"/>`;
    for(const x of [120,680]){s+=`<rect x="${x-3}" y="90" width="6" height="200" fill="${I}"/><rect x="${x-26}" y="80" width="52" height="24" fill="${I}"/>`;for(let k=0;k<4;k++)s+=`<circle cx="${x-18+k*12}" cy="92" r="4" fill="${sun}"/>`}
    s+=`<ellipse cx="400" cy="400" rx="300" ry="34" fill="${sun}" opacity=".18"/>`;return s}
  case "kosu":{let s="";for(let i=0;i<6;i++)s+=`<path d="M-20 ${380+i*14} Q400 ${300+i*10} 820 ${380+i*14}" stroke="${sun}" stroke-opacity=".35" fill="none" stroke-width="2"/>`;
    return s+`<g stroke="${I}" stroke-width="16" stroke-linecap="round" fill="none"><path d="M410 170 L380 260"/><path d="M380 260 L430 300 L420 350"/><path d="M380 260 L330 290 L300 270"/><path d="M405 190 L460 210 L480 180"/><path d="M405 190 L350 220 L330 250"/></g><circle cx="420" cy="140" r="22" fill="${I}"/>`}
  case "dag":{return `<path d="M60 390 L300 110 L420 260 L520 160 L760 390z" fill="${I}"/><path d="M300 110 L345 162 L320 152 L300 172 L278 150 L262 156z" fill="${sun}" opacity=".85"/><path d="M520 160 L556 202 L536 196 L520 210 L504 194 L488 198z" fill="${sun}" opacity=".7"/><path d="M300 110 L300 70 L330 80 L300 90" fill="${sun}" stroke="${I}" stroke-width="3"/>`}
  case "sehir":{let s=`<g fill="${I}">`;let x=20;while(x<780){const w=40+r()*70,h=50+r()*90,y=380-h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      const c=r();if(c<.45)s+=`<path d="M${x-3} ${y} L${x+w/2} ${y-w*.42} L${x+w+3} ${y}z"/>`;else if(c<.7)s+=`<rect x="${x-3}" y="${y-6}" width="${w+6}" height="6"/>`;
      if(r()<.5){const cx=x+w*(.2+r()*.55);s+=`<rect x="${cx}" y="${y-(c<.45?w*.42:0)-14}" width="7" height="${16+(c<.45?w*.3:0)}"/>`}x+=w+12}
    /* orta: saat kulesi (dinî simge yok) */
    s+=`<rect x="370" y="170" width="60" height="210"/><rect x="362" y="160" width="76" height="12"/><rect x="378" y="132" width="44" height="30"/><path d="M374 132 L400 104 L426 132z"/><rect x="398" y="92" width="4" height="14"/></g>`;
    s+=`<circle cx="400" cy="205" r="18" fill="${sun}" opacity=".85"/><path d="M400 205 L400 193 M400 205 L409 209" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/>`;
    for(let i=0;i<40;i++)s+=`<rect x="${30+r()*740}" y="${260+r()*110}" width="4" height="6" fill="${sun}" opacity=".6"/>`;return s}
  case "piramit":{let s=`<path d="M220 384 L400 150 L580 384z" fill="${I}"/><path d="M400 150 L580 384 L470 384z" fill="${sun}" opacity=".18"/><path d="M560 384 L660 250 L760 384z" fill="${I}"/><path d="M60 384 L140 280 L220 384z" fill="${I}" opacity=".85"/>`;
    for(let i=1;i<9;i++){const y=150+i*26,w=(y-150)*180/234;s+=`<line x1="${400-w}" y1="${y}" x2="${400+w}" y2="${y}" stroke="${sun}" stroke-opacity=".12" stroke-width="2"/>`}
    s+=`<g fill="${I}"><path d="M300 384 q6 -30 20 -32 l40 0 q10 0 10 12 l0 20z"/><rect x="306" y="342" width="22" height="12" rx="6"/></g>`;return s}
  case "sutun":{let s=`<g fill="${I}"><rect x="140" y="360" width="520" height="24"/><rect x="160" y="344" width="480" height="18"/>`;
    const H=[190,230,0,210,150,240];[190,270,350,430,510,590].forEach((x,i)=>{const h=H[i];if(!h){s+=`<rect x="${x}" y="320" width="34" height="24"/>`;return}
      s+=`<rect x="${x}" y="${344-h}" width="34" height="${h}"/><rect x="${x-8}" y="${344-h-14}" width="50" height="14"/>`;for(let k=1;k<4;k++)s+=`<rect x="${x+k*8.5-1}" y="${344-h+4}" width="2" height="${h-8}" fill="${sun}" opacity=".18"/>`});
    s+=`<path d="M182 ${344-190-14} L560 ${344-240-14+10} L560 ${344-240-14} L182 ${344-190-14-12}z"/></g>`;
    s+=`<g fill="${I}" transform="translate(680 360) rotate(-8)"><rect x="-20" y="-60" width="34" height="60"/></g>`;return s}
  case "siper":{let s="";
    for(const [x,a] of [[150,-62],[640,-118]])s+=`<path d="M${x} 384 L${x+Math.cos(a*Math.PI/180)*520} ${384+Math.sin(a*Math.PI/180)*520} L${x+Math.cos((a+7)*Math.PI/180)*520} ${384+Math.sin((a+7)*Math.PI/180)*520}z" fill="${sun}" opacity=".13"/>`;
    s+=`<path d="M0 384 L0 330 Q120 312 240 332 T480 326 T800 334 L800 384z" fill="${I}"/>`;
    for(let x=30;x<800;x+=95){const h=50+r()*20;s+=`<g stroke="${I}" stroke-width="5" stroke-linecap="round"><line x1="${x}" y1="${330}" x2="${x+6}" y2="${330-h}"/><line x1="${x-14}" y1="${330-h*.3}" x2="${x+24}" y2="${330-h*.75}"/></g>`}
    let w="";for(let x=0;x<=800;x+=24)w+=`<circle cx="${x+12}" cy="${290+Math.sin(x/37)*6}" r="11" fill="none" stroke="${I}" stroke-width="2.5"/>`;s+=w;
    for(let i=0;i<5;i++){const x=180+i*110+r()*30;s+=`<path d="M${x-22} 342 Q${x} 316 ${x+22} 342z" fill="${I}"/><rect x="${x-26}" y="340" width="52" height="5" rx="2" fill="${I}"/>`}
    return s}
  case "meclis":{let s=`<g fill="${I}"><rect x="210" y="240" width="380" height="144"/><path d="M196 242 L400 196 L604 242z"/><rect x="200" y="236" width="400" height="10"/><rect x="360" y="300" width="80" height="84"/></g>`;
    for(let row=0;row<2;row++)for(let k=0;k<7;k++){const x=232+k*50;if(row===1&&k>=3&&k<=3)continue;s+=`<path d="M${x} ${row?318:262} l0 26 l22 0 l0 -26 q-11 -12 -22 0z" fill="${sun}" opacity="${.55-row*.1}"/>`}
    s+=`<path d="M372 384 L372 330 Q400 304 428 330 L428 384z" fill="${sun}" opacity=".3"/>`;
    s+=`<rect x="398" y="70" width="5" height="128" fill="${I}"/><g transform="translate(403 74)"><path d="M0 0 Q36 -8 72 4 T140 6 L140 86 Q104 78 72 90 T0 84z" fill="#d7262b"/><circle cx="46" cy="44" r="21" fill="#fff"/><circle cx="52" cy="44" r="16.5" fill="#d7262b"/><path d="M74 44 l15.5 -5 l-9.6 13.2 l0 -16.4 l9.6 13.2z" fill="#fff"/></g>`;
    return s}
  case "devre":{let s="";
    for(let i=0;i<9;i++){let x=40+r()*720,y=100+r()*250,d=`M${x.toFixed(0)} ${y.toFixed(0)}`;
      for(let k=0;k<3;k++){const L=40+r()*110,sg=r()<.5?-1:1;if(k%2===0)x=Math.max(20,Math.min(780,x+sg*L));else y=Math.max(70,Math.min(372,y+sg*L));d+=` L${x.toFixed(0)} ${y.toFixed(0)}`}
      s+=`<path d="${d}" stroke="${sun}" stroke-opacity=".28" stroke-width="3" fill="none" stroke-linejoin="round"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="3"/>`}
    s+=`<g fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="3" stroke-linejoin="round"><path d="M358 168 L420 168 L410 150 L450 150"/><path d="M358 208 L440 208 L430 200 L450 200"/><path d="M358 248 L410 248 L400 262 L450 262"/></g>`;
    s+=`<g fill="${I}"><rect x="190" y="150" width="160" height="160" rx="8"/>`;
    for(let k=0;k<8;k++){s+=`<rect x="${198+k*20}" y="138" width="8" height="14"/><rect x="${198+k*20}" y="308" width="8" height="14"/><rect x="178" y="${158+k*20}" width="14" height="8"/><rect x="348" y="${158+k*20}" width="14" height="8"/>`}
    s+=`</g><rect x="214" y="174" width="112" height="112" rx="4" fill="${sun}" opacity=".16"/><rect x="240" y="200" width="60" height="60" rx="3" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="3"/><circle cx="270" cy="230" r="9" fill="${sun}" opacity=".85"/><circle cx="204" cy="160" r="4" fill="${sun}" opacity=".7"/>`;
    s+=`<g fill="${I}"><rect x="450" y="92" width="230" height="150" rx="12"/><path d="M550 242 L580 242 L592 280 L538 280z"/><rect x="508" y="278" width="114" height="10" rx="5"/></g><rect x="462" y="104" width="206" height="126" rx="5" fill="${sun}" opacity=".14"/>`;
    for(let cx=0;cx<11;cx++)for(let cy=0;cy<7;cy++){const o=r();if(o<.3)continue;s+=`<rect x="${466+cx*18}" y="${109+cy*17}" width="14" height="13" rx="2" fill="${sun}" opacity="${(.2+o*.8).toFixed(2)}"/>`}
    return s}
  case "roket":{let s="";
    for(let i=0;i<90;i++)s+=`<circle cx="${r()*800}" cy="${r()*330}" r="${r()*1.8+.3}" fill="#fff" opacity="${.3+r()*.7}"/>`;
    s+=`<path d="M150 62 A36 36 0 1 0 172 118 A28 28 0 1 1 150 62z" fill="${sun}" opacity=".92"/>`;
    s+=`<g transform="rotate(-18 612 150)"><path d="M487 150 A125 22 0 0 1 737 150" stroke="${sun}" stroke-opacity=".55" stroke-width="5" fill="none"/></g><circle cx="612" cy="150" r="76" fill="${sun}" opacity=".92"/><path d="M542 128 Q612 110 682 132 M538 160 Q612 144 686 166" stroke="${I}" stroke-opacity=".16" stroke-width="9" fill="none"/><g transform="rotate(-18 612 150)"><path d="M487 150 A125 22 0 0 0 737 150" stroke="${sun}" stroke-opacity=".7" stroke-width="5" fill="none"/></g>`;
    const tx=404,ty=253;
    for(let i=0;i<14;i++){const t=i/13;s+=`<circle cx="${(tx-t*62+Math.sin(t*7)*7).toFixed(1)}" cy="${(ty+t*(372-ty)).toFixed(1)}" r="${(7+t*24).toFixed(1)}" fill="${sun}" opacity="${(.55*(1-t*.6)).toFixed(2)}"/>`}
    for(const [x,rr] of [[300,34],[340,44],[385,36],[262,24],[425,26]])s+=`<circle cx="${x}" cy="${372+r()*4}" r="${rr}" fill="${sun}" opacity=".4"/>`;
    s+=`<g transform="translate(415 215) rotate(16)"><path d="M-13 40 Q0 ${96+r()*10} 13 40z" fill="${sun}" opacity=".9"/><g fill="${I}"><path d="M0 -122 Q30 -82 28 30 L-28 30 Q-30 -82 0 -122z"/><path d="M-27 0 L-58 58 L-27 40z"/><path d="M27 0 L58 58 L27 40z"/><rect x="-14" y="30" width="28" height="12" rx="3"/></g><circle cx="0" cy="-48" r="11" fill="${sun}" opacity=".9"/><rect x="-27" y="-12" width="54" height="5" fill="${sun}" opacity=".3"/></g>`;
    return s}
  case "harita": default:{let s=`<rect x="140" y="80" width="520" height="300" fill="${sun}" opacity=".85" rx="4" transform="rotate(-3 400 230)"/>`;
    let d="M190 330";for(let i=1;i<=6;i++)d+=` Q${190+i*70-35} ${330-r()*200} ${190+i*70} ${180+r()*150}`;
    s+=`<path d="${d}" stroke="${I}" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" fill="none"/><path d="M200 150 q40 -30 90 -10 q30 30 -10 60 q-60 20 -80 -50z" fill="${I}" opacity=".35"/><path d="M450 260 q60 -40 120 0 q10 50 -60 60 q-70 0 -60 -60z" fill="${I}" opacity=".35"/>`;
    s+=`<g transform="translate(590 150)" fill="${I}"><path d="M0 -50 L10 0 L0 50 L-10 0z"/><path d="M-50 0 L0 -10 L50 0 L0 10z" opacity=".7"/><circle r="5" fill="${sun}"/></g><circle cx="610" cy="330" r="10" fill="none" stroke="${I}" stroke-width="4"/><path d="M603 323 l14 14 m0 -14 l-14 14" stroke="${I}" stroke-width="4"/>`;return s}
  }
}
const sceneCache={};let sceneN=0,SCN_P="u",NOSCENE=false;
const sceneScope=p=>{SCN_P=p;sceneN=0};
/* ---------- Hikâyeye özgü sahneler (yoksa kalıp sahne) ---------- */
/* Zamanname — hikâyeye özgü kapak sahneleri.
   Her fonksiyon (P,r) alır: P={s1,s2,f1,f2,ink,sun,uid}, r()=sabit tohumlu 0–1 rastgele.
   Arka plan gradyanı ve alttaki şerit HARİÇ her şeyi (gök cisimleri, zemin, ana motif) döndürür.
   Yalnızca palet renkleri ve düşük opaklıklı beyaz kullanılır.
   YIL YAZISI KURALI: 800x450 görünümde sağ alt köşeye (yaklaşık x>470, y>270) büyük yıl yazısı biner.
   O bölgeye ana figür/önemli ayrıntı konmaz; orası sade zemin, su ya da gök kalır. */
const OZ_N=n=>(+n).toFixed(1);

/* Çanakkale için zırhlı savaş gemisi silueti: pruva solda, (x,y)=pruvanın su hattı, k=ölçek, baca=baca sayısı */
function ozGemi(x,y,k,baca,P,r){
  const I=P.ink;
  let g=`<g transform="translate(${OZ_N(x)} ${OZ_N(y)}) scale(${k})">`;
  // baca dumanı (geminin arkasına, sağ yukarı savrulur)
  for(let b=0;b<baca;b++){const fx=100+b*19;
    for(let i=0;i<7;i++)g+=`<circle cx="${OZ_N(fx+6+i*10+r()*5)}" cy="${OZ_N(-76-i*12-r()*5)}" r="${OZ_N(6+i*3.4)}" fill="${I}" opacity="${(.5-i*.055).toFixed(2)}"/>`}
  g+=`<g fill="${I}">`;
  // gövde (mahmuzlu pruva), üst yapı, köprü
  g+=`<path d="M-8 0 L8 -17 L70 -17 L74 -24 L152 -24 L156 -17 L198 -17 L203 0z"/><rect x="78" y="-36" width="68" height="13"/><rect x="80" y="-48" width="17" height="13"/>`;
  // bacalar
  for(let b=0;b<baca;b++)g+=`<path d="M${99+b*19} -36 L${101+b*19} -72 L${112+b*19} -72 L${112+b*19} -36z"/>`;
  // direkler ve gözetleme çanaklıkları
  g+=`<rect x="86" y="-98" width="3" height="52"/><rect x="80" y="-84" width="15" height="6"/><rect x="76" y="-70" width="23" height="2"/>`;
  g+=`<rect x="160" y="-90" width="3" height="68"/><rect x="154" y="-78" width="15" height="6"/><rect x="151" y="-64" width="21" height="2"/>`;
  // top kuleleri: baş ve kıç
  g+=`<path d="M30 -17 Q32 -32 46 -32 Q60 -32 62 -17z"/><path d="M166 -17 Q168 -31 180 -31 Q192 -31 194 -17z"/></g>`;
  g+=`<g stroke="${I}" stroke-width="4.5" stroke-linecap="round"><line x1="38" y1="-25" x2="6" y2="-33"/><line x1="188" y1="-25" x2="216" y2="-33"/><line x1="70" y1="-20" x2="54" y2="-22"/></g>`;
  // kıç sancağı, lumbuzlar, pruva köpüğü
  g+=`<path d="M200 -17 L200 -36 L214 -31 L200 -27z" fill="${I}"/>`;
  for(let i=0;i<7;i++)g+=`<circle cx="${82+i*12}" cy="-10" r="1.9" fill="${P.sun}" opacity=".75"/>`;
  g+=`<path d="M-12 0 Q0 -9 14 0 Q30 5 56 1 L56 4 L-12 4z" fill="#fff" opacity=".4"/><path d="M60 3 L205 3" stroke="${P.sun}" stroke-opacity=".3" stroke-width="2"/>`;
  return g+`</g>`;
}

/* Deniz mayını: yarı batık küre + boynuzlar */
function ozMayin(x,y,q,P){
  return `<g transform="translate(${OZ_N(x)} ${OZ_N(y)})"><path d="M0 ${-q} L0 ${-q-4} M${-q*.7} ${-q*.7} L${-q*.7-3} ${-q*.7-3} M${q*.7} ${-q*.7} L${q*.7+3} ${-q*.7-3}" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/><circle r="${q}" fill="${P.ink}"/><circle r="${q}" fill="none" stroke="${P.sun}" stroke-opacity=".75" stroke-width="1.4"/><path d="M${-q-5} ${q*.55} Q0 ${q*.55+4} ${q+5} ${q*.55}" stroke="#fff" stroke-opacity=".45" stroke-width="1.5" fill="none"/></g>`;
}

/* Küçük insan silueti (yüz/portre yok): (x,y)=ayak, h=boy, egim=öne eğilme (px) */
function ozKisi(x,y,h,I,egim){
  const e=egim||0;
  return `<path d="M${OZ_N(x-h*.16)} ${OZ_N(y)} L${OZ_N(x+e*.4)} ${OZ_N(y-h*.42)} L${OZ_N(x+h*.16)} ${OZ_N(y)} M${OZ_N(x+e*.4)} ${OZ_N(y-h*.42)} L${OZ_N(x+e)} ${OZ_N(y-h*.78)}" stroke="${I}" stroke-width="${OZ_N(h*.17)}" stroke-linecap="round" fill="none"/><circle cx="${OZ_N(x+e*1.15)}" cy="${OZ_N(y-h*.9)}" r="${OZ_N(h*.13)}" fill="${I}"/>`;
}

/* Yıldızlar: n adet, y<ymax */
function ozYildiz(n,ymax,r){
  let s="";for(let i=0;i<n;i++)s+=`<circle cx="${OZ_N(r()*800)}" cy="${OZ_N(r()*ymax)}" r="${OZ_N(r()*1.5+.3)}" fill="#fff" opacity="${(.25+r()*.6).toFixed(2)}"/>`;
  return s;
}

/* Kadırga (latin yelkenli, pruva sağda): (0,0)=omurganın ortası; kizak=true ise altında kızak ve yağlı kütükler */
function ozKadirga(P,kizak){
  const I=P.ink,sun=P.sun;
  let g="";
  if(kizak){g+=`<rect x="-50" y="0" width="100" height="4.5" rx="2" fill="${I}"/>`;
    for(const x of [-38,-19,0,19,38])g+=`<circle cx="${x}" cy="8.2" r="3.9" fill="${I}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2"/>`}
  g+=`<path d="M-36 -52 L30 -90 Q29 -52 24 -22 Q-8 -30 -36 -52z" fill="${sun}" opacity=".9"/><path d="M4 -75 Q6 -50 2 -29 M-14 -64.5 Q-12 -50 -16 -38" stroke="${I}" stroke-opacity=".22" stroke-width="1.6" fill="none"/>`;
  g+=`<g fill="${I}"><path d="M-60 -12 Q-67 -27 -56 -36 L-50 -17 L40 -15 L67 -25 L52 -3 Q48 0 40 0 L-48 0 Q-58 0 -60 -12z"/><path d="M-53 -17 L-53 -30 L-30 -27 L-30 -16z"/><rect x="-1.6" y="-88" width="3.2" height="74"/><path d="M1 -88 l15 -3 l-15 -7z"/></g>`;
  g+=`<line x1="-38" y1="-51" x2="32" y2="-91" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/>`;
  for(let i=0;i<9;i++)g+=`<circle cx="${-36+i*8.5}" cy="-8" r="1.5" fill="${sun}" opacity=".7"/>`;
  return g;
}

/* Atlı (yüz yok, siluet): sağa bakar; (x,y)=atın altındaki zemin, k=ölçek, mizrak=true ise tuğlu mızrak */
function ozAtli(x,y,k,P,mizrak){
  const I=P.ink,sun=P.sun;
  let g=`<g transform="translate(${OZ_N(x)} ${OZ_N(y)}) scale(${k})">`;
  if(mizrak)g+=`<line x1="13" y1="-28" x2="15" y2="-116" stroke="${I}" stroke-width="2.2"/><path d="M15 -116 l3 9 l-6 0z" fill="${I}"/><path d="M15 -105 q9 3 11 15 q-7 -5 -11 -5z" fill="${sun}" opacity=".9"/>`;
  g+=`<g stroke="${I}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M16 -28 L19 -13 L16 0"/><path d="M9 -27 L5 -13 L8 0"/><path d="M-18 -28 L-25 -14 L-20 0"/><path d="M-11 -27 L-8 -13 L-12 0"/><path d="M-27 -41 Q-41 -34 -37 -9" stroke-width="5.5"/></g>`;
  g+=`<g fill="${I}"><ellipse cx="0" cy="-34" rx="24" ry="11"/><circle cx="-16" cy="-35" r="12"/><path d="M10 -43 L25 -65 Q30 -72 37 -67 L48 -58 L45 -51 L34 -56 L25 -30z"/><path d="M27 -68 l2 -8 l4 7z"/>`;
  g+=`<path d="M-7 -43 L-3 -67 L8 -67 L9 -43z"/><circle cx="3" cy="-73" r="5.6"/><path d="M-4.5 -74 L3 -86 L10.5 -74z"/></g>`;
  g+=`<path d="M2 -46 L9 -24 M4 -61 L15 -50" stroke="${I}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-8 -44 L10 -44" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/>`;
  return g+`</g>`;
}

/* Otağ (keçe çadır): (x,y)=taban ortası, k=ölçek (k=1 → 250x160) */
function ozOtag(x,y,k,P){
  const {s2,f1,ink:I,sun}=P;
  let g=`<g transform="translate(${OZ_N(x)} ${OZ_N(y)}) scale(${k})"><ellipse cx="6" cy="1" rx="134" ry="7" fill="${I}" opacity=".45"/>`;
  g+=`<path d="M-125 -68 Q-72 -126 -17 -146 L17 -146 Q72 -126 125 -68z" fill="${sun}"/><path d="M-125 -68 L-118 0 L118 0 L125 -68z" fill="${sun}" opacity=".94"/>`;
  g+=`<path d="M17 -146 Q72 -126 125 -68 L118 0 L52 0 L56 -68 Q40 -120 6 -146z" fill="${f1}" opacity=".28"/>`;
  g+=`<g stroke="${f1}" stroke-opacity=".45" stroke-width="2" fill="none"><path d="M-12 -146 L-92 -68 M-5 -146 L-48 -68 M0 -146 L0 -68 M5 -146 L48 -68 M12 -146 L92 -68"/><path d="M-121 -34 L121 -34" stroke-width="3"/></g>`;
  g+=`<path d="M-126 -68 L126 -68" stroke="${s2}" stroke-width="9"/><path d="M-120 -68 L122 -68" stroke="${sun}" stroke-width="2.4" stroke-dasharray="3 9"/>`;
  g+=`<path d="M-19 -146 Q0 -162 19 -146z" fill="${f1}"/><rect x="-22" y="-58" width="44" height="58" fill="${I}"/><rect x="-22" y="-58" width="44" height="58" fill="none" stroke="${s2}" stroke-width="4"/><path d="M0 -46 L11 -29 L0 -12 L-11 -29z" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="2"/>`;
  return g+`</g>`;
}

/* ---------- 2. parti yardımcıları ---------- */

/* Çift hörgüçlü deve (sağa bakar): (x,y)=ayak altı, k=ölçek (k=1 → ~95x88); yuk=denk, binici=üstünde yolcu silueti */
function ozDeve(x,y,k,P,yuk,binici){
  const I=P.ink,sun=P.sun;
  let g=`<g transform="translate(${OZ_N(x)} ${OZ_N(y)}) scale(${k})"><ellipse cx="4" cy="1.5" rx="36" ry="3.6" fill="${I}" opacity=".3"/>`;
  g+=`<g stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M22 -36 L26 -17 L22 0"/><path d="M14 -36 L10 -17 L15 0"/><path d="M-20 -36 L-26 -17 L-20 0"/><path d="M-12 -36 L-9 -17 L-14 0"/><path d="M-30 -45 Q-37 -37 -35 -22" stroke-width="3"/></g>`;
  g+=`<g fill="${I}"><ellipse cx="0" cy="-42" rx="31" ry="13"/><path d="M-26 -47 Q-16 -78 -6 -52 Q4 -78 16 -47z"/><path d="M18 -52 Q32 -40 37 -54 L41 -77 Q43 -84 50 -83 L62 -79 L62 -73 L51 -72 L48 -52 Q45 -30 24 -32z"/><path d="M43 -83 l1 -7 l5 5z"/></g>`;
  if(yuk){
    g+=`<path d="M-23 -50 Q-5 -61 15 -50 L17 -35 L-25 -35z" fill="${sun}" opacity=".93"/><path d="M-24 -42 L16 -42" stroke="${I}" stroke-opacity=".4" stroke-width="2"/>`;
    if(!binici)g+=`<rect x="-21" y="-67" width="16" height="14" rx="3" fill="${sun}"/><rect x="-3" y="-65" width="16" height="13" rx="3" fill="${sun}" opacity=".8"/><path d="M-13 -67 L-13 -53 M5 -65 L5 -52" stroke="${I}" stroke-opacity=".45" stroke-width="1.8"/>`}
  if(binici)g+=`<g fill="${I}"><path d="M-13 -52 L-9 -80 L4 -80 L8 -52z"/><circle cx="-2" cy="-87" r="6"/><path d="M-13 -89 L-2 -99 L9 -89z"/></g><path d="M2 -74 L16 -62" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`;
  return g+`</g>`;
}

/* Dörtnala atlı okçu (sağa bakar, yay gergin; yüz yok): (x,y)=zemin, k=ölçek */
function ozOkcu(x,y,k,P){
  const I=P.ink,sun=P.sun;
  let g=`<g transform="translate(${OZ_N(x)} ${OZ_N(y)}) scale(${k})">`;
  g+=`<g stroke="${I}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M16 -30 L31 -25 L44 -14"/><path d="M11 -28 L24 -17 L37 -10"/><path d="M-17 -30 L-31 -22 L-46 -13"/><path d="M-12 -28 L-26 -16 L-39 -9"/><path d="M-26 -40 Q-42 -47 -55 -37" stroke-width="5"/></g>`;
  g+=`<g fill="${I}"><ellipse cx="0" cy="-34" rx="24" ry="10"/><circle cx="-16" cy="-35" r="11"/><path d="M8 -42 L30 -58 Q35 -63 41 -59 L54 -51 L51 -45 L38 -49 L24 -29z"/><path d="M33 -60 l1 -8 l5 6z"/>`;
  g+=`<path d="M-7 -42 L-2 -66 L9 -65 L8 -42z"/><circle cx="5" cy="-72" r="5.4"/><path d="M-2 -73 L5 -86 L12 -73z"/></g>`;
  g+=`<path d="M4 -62 L22 -65 M3 -60 L12 -64" stroke="${I}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  g+=`<path d="M21 -84 Q34 -65 21 -46" stroke="${I}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M21 -84 L11 -64.5 L21 -46" stroke="${I}" stroke-width="1" fill="none"/>`;
  g+=`<path d="M11 -64.5 L37 -65.5" stroke="${I}" stroke-width="1.7"/><path d="M42 -65.7 l-7 -2.8 l0 5.4z" fill="${I}"/>`;
  g+=`<path d="M-8 -43 L9 -43" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/>`;
  return g+`</g>`;
}

/* Üçgen dişli çark (ortası boş, kollu): kol=çap sayısı (2 → artı biçimli dört kol), aci=derece */
function ozDisli(cx,cy,R,n,fill,kol,aci,P){
  const dis=Math.max(2.6,R*.085),ri=R-dis*2.7,a0=(aci||0)*Math.PI/180;
  let d="";
  for(let i=0;i<n;i++){const a=a0+i/n*2*Math.PI,b=a0+(i+.5)/n*2*Math.PI;
    d+=`${i?"L":"M"}${OZ_N(cx+Math.cos(a)*(R-dis))} ${OZ_N(cy+Math.sin(a)*(R-dis))} L${OZ_N(cx+Math.cos(b)*R)} ${OZ_N(cy+Math.sin(b)*R)} `}
  d+=`z M${OZ_N(cx-ri)} ${OZ_N(cy)} a${OZ_N(ri)} ${OZ_N(ri)} 0 1 0 ${OZ_N(ri*2)} 0 a${OZ_N(ri)} ${OZ_N(ri)} 0 1 0 ${OZ_N(-ri*2)} 0z`;
  let g=`<path d="${d}" fill="${fill}" fill-rule="evenodd"/>`;
  for(let i=0;i<kol;i++){const a=a0+i/kol*Math.PI,c=Math.cos(a)*(ri+1),q=Math.sin(a)*(ri+1);
    g+=`<line x1="${OZ_N(cx-c)}" y1="${OZ_N(cy-q)}" x2="${OZ_N(cx+c)}" y2="${OZ_N(cy+q)}" stroke="${fill}" stroke-width="${OZ_N(Math.max(3,R*.14))}"/>`}
  g+=`<circle cx="${OZ_N(cx)}" cy="${OZ_N(cy)}" r="${OZ_N(Math.max(4,R*.22))}" fill="${fill}"/><circle cx="${OZ_N(cx)}" cy="${OZ_N(cy)}" r="${OZ_N(Math.max(1.6,R*.07))}" fill="${P.ink}"/>`;
  g+=`<circle cx="${OZ_N(cx)}" cy="${OZ_N(cy)}" r="${OZ_N(R-dis*1.5)}" fill="none" stroke="${P.ink}" stroke-opacity=".3" stroke-width="1.2"/>`;
  return g;
}

/* Köknar/sedir silueti: (x,y)=dip, h=boy */
function ozCam(x,y,h,fill){
  const w=h*.36,p=(a,b)=>`${OZ_N(x+a*w)} ${OZ_N(y-b*h)}`;
  return `<path d="M${p(-1,.12)} L${p(-.3,.42)} L${p(-.74,.42)} L${p(-.2,.7)} L${p(-.48,.7)} L${p(0,1)} L${p(.48,.7)} L${p(.2,.7)} L${p(.74,.42)} L${p(.3,.42)} L${p(1,.12)} L${p(.12,.12)} L${p(.12,0)} L${p(-.12,0)} L${p(-.12,.12)}z" fill="${fill}"/>`;
}

/* Osmanlı lalesi: (x,y)=dip, h=boy, e=sapın yana eğimi (px) */
function ozLale(x,y,h,P,e){
  const I=P.ink,tx=x+(e||0),ty=y-h,q=h*.2;
  let g=`<path d="M${OZ_N(x)} ${OZ_N(y)} Q${OZ_N(x-(e||0)*.6)} ${OZ_N(y-h*.5)} ${OZ_N(tx)} ${OZ_N(ty+q*.6)}" stroke="${I}" stroke-width="${OZ_N(Math.max(1.8,h*.05))}" fill="none"/>`;
  g+=`<path d="M${OZ_N(x)} ${OZ_N(y)} Q${OZ_N(x-h*.26)} ${OZ_N(y-h*.3)} ${OZ_N(x-h*.17)} ${OZ_N(y-h*.66)} Q${OZ_N(x-h*.03)} ${OZ_N(y-h*.3)} ${OZ_N(x)} ${OZ_N(y)}z M${OZ_N(x)} ${OZ_N(y)} Q${OZ_N(x+h*.24)} ${OZ_N(y-h*.24)} ${OZ_N(x+h*.2)} ${OZ_N(y-h*.5)} Q${OZ_N(x+h*.04)} ${OZ_N(y-h*.24)} ${OZ_N(x)} ${OZ_N(y)}z" fill="${I}"/>`;
  g+=`<path d="M${OZ_N(tx)} ${OZ_N(ty+q*.95)} Q${OZ_N(tx-q*1.05)} ${OZ_N(ty+q*.5)} ${OZ_N(tx-q*.66)} ${OZ_N(ty-q*.95)} Q${OZ_N(tx-q*.3)} ${OZ_N(ty-q*.1)} ${OZ_N(tx)} ${OZ_N(ty-q*1.25)} Q${OZ_N(tx+q*.3)} ${OZ_N(ty-q*.1)} ${OZ_N(tx+q*.66)} ${OZ_N(ty-q*.95)} Q${OZ_N(tx+q*1.05)} ${OZ_N(ty+q*.5)} ${OZ_N(tx)} ${OZ_N(ty+q*.95)}z" fill="${P.sun}"/>`;
  g+=`<path d="M${OZ_N(tx)} ${OZ_N(ty+q*.8)} L${OZ_N(tx)} ${OZ_N(ty-q*.5)}" stroke="${I}" stroke-opacity=".3" stroke-width="1.2"/>`;
  return g;
}

/* Roma rakamı (I, V, X) ince çizgilerle: (x,y)=sol alt, h=yükseklik */
function ozRoma(str,x,y,h,renk,op){
  let d="",cx=x;
  for(const ch of str){
    if(ch==="I"){d+=`M${OZ_N(cx)} ${OZ_N(y)} L${OZ_N(cx)} ${OZ_N(y-h)} `;cx+=h*.42}
    else if(ch==="V"){d+=`M${OZ_N(cx)} ${OZ_N(y-h)} L${OZ_N(cx+h*.3)} ${OZ_N(y)} L${OZ_N(cx+h*.6)} ${OZ_N(y-h)} `;cx+=h*.95}
    else{d+=`M${OZ_N(cx)} ${OZ_N(y-h)} L${OZ_N(cx+h*.6)} ${OZ_N(y)} M${OZ_N(cx+h*.6)} ${OZ_N(y-h)} L${OZ_N(cx)} ${OZ_N(y)} `;cx+=h*.95}
  }
  return `<path d="${d.trim()}" stroke="${renk}" stroke-opacity="${op}" stroke-width="${OZ_N(Math.max(1.4,h*.16))}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
}
/* ---- 3. parti yardımcıları ---- */

/* Soğan kubbeli kule (Moskova silueti): (x,y)=kule tabanının ortası, w=kule eni, h=kule boyu, q=kubbe çapı;
   govde/kubbe=renk, desen: 0 düz, 1 dikey dilimli, 2 yatay kuşaklı */
function ozSogan(x,y,w,h,q,P,govde,kubbe,desen){
  const ty=y-h,N=OZ_N;
  let g=`<rect x="${N(x-w/2)}" y="${N(ty)}" width="${N(w)}" height="${N(h)}" fill="${govde}"/><rect x="${N(x-w/2-2)}" y="${N(ty-3)}" width="${N(w+4)}" height="5" fill="${govde}"/>`;
  g+=`<path d="M${N(x-q*.34)} ${N(ty-2)} C${N(x-q*.82)} ${N(ty-q*.36)} ${N(x-q*.46)} ${N(ty-q*.8)} ${N(x)} ${N(ty-q*1.25)} C${N(x+q*.46)} ${N(ty-q*.8)} ${N(x+q*.82)} ${N(ty-q*.36)} ${N(x+q*.34)} ${N(ty-2)}z" fill="${kubbe}"/>`;
  if(desen===1)for(const k of [-.55,0,.55])g+=`<path d="M${N(x+k*q*.5)} ${N(ty-3)} Q${N(x+k*q*1.05)} ${N(ty-q*.55)} ${N(x)} ${N(ty-q*1.2)}" stroke="${P.ink}" stroke-opacity=".4" stroke-width="${N(Math.max(1,q*.07))}" fill="none"/>`;
  if(desen===2)for(const k of [.22,.48,.74])g+=`<path d="M${N(x-q*(.56-k*.42))} ${N(ty-q*k)} Q${N(x)} ${N(ty-q*k+q*.16)} ${N(x+q*(.56-k*.42))} ${N(ty-q*k)}" stroke="${P.ink}" stroke-opacity=".4" stroke-width="${N(Math.max(1,q*.08))}" fill="none"/>`;
  g+=`<rect x="${N(x-.8)}" y="${N(ty-q*1.6)}" width="1.6" height="${N(q*.42)}" fill="${govde}"/><circle cx="${N(x)}" cy="${N(ty-q*1.62)}" r="${N(Math.max(1.2,q*.09))}" fill="${kubbe}"/>`;
  return g;
}

/* Tetromino: (x,y)=sol üst, c=hücre boyu, tip=I O T L J S Z, fill=renk, op=dolgu opaklığı; kenar=true ise yalnız çerçeve */
const OZ_TETRO={I:[[0,0],[1,0],[2,0],[3,0]],O:[[0,0],[1,0],[0,1],[1,1]],T:[[0,0],[1,0],[2,0],[1,1]],L:[[0,0],[0,1],[0,2],[1,2]],J:[[1,0],[1,1],[1,2],[0,2]],S:[[1,0],[2,0],[0,1],[1,1]],Z:[[0,0],[1,0],[1,1],[2,1]]};
function ozTetro(x,y,c,tip,fill,op,kenar){
  let g="";
  for(const [a,b] of OZ_TETRO[tip]){const X=OZ_N(x+a*c+.8),Y=OZ_N(y+b*c+.8),W=OZ_N(c-1.6);
    g+=kenar?`<rect x="${X}" y="${Y}" width="${W}" height="${W}" rx="1.5" fill="${fill}" fill-opacity="${(op*.22).toFixed(2)}" stroke="${fill}" stroke-opacity="${op}" stroke-width="1.6"/>`
      :`<rect x="${X}" y="${Y}" width="${W}" height="${W}" rx="1.2" fill="${fill}" opacity="${op}"/><rect x="${OZ_N(x+a*c+2.4)}" y="${OZ_N(y+b*c+2.4)}" width="${OZ_N(c-4.8)}" height="${OZ_N(Math.max(1,c*.16))}" fill="#fff" opacity=".28"/>`}
  return g;
}

/* Örtülü (togalı/pelerinli) küçük figür, yüz yok: (x,y)=ayak, h=boy */
function ozOrtulu(x,y,h,I){
  const N=OZ_N;
  return `<path d="M${N(x-h*.19)} ${N(y)} L${N(x-h*.15)} ${N(y-h*.6)} Q${N(x-h*.13)} ${N(y-h*.8)} ${N(x)} ${N(y-h*.82)} Q${N(x+h*.13)} ${N(y-h*.8)} ${N(x+h*.15)} ${N(y-h*.6)} L${N(x+h*.21)} ${N(y)}z" fill="${I}"/><circle cx="${N(x)}" cy="${N(y-h*.9)}" r="${N(h*.1)}" fill="${I}"/>`;
}

/* Basılmış sayfa (iki sütun, yazı yok — yalnız satır çizgileri): (x,y)=üst orta, a=dönme */
function ozSayfa(x,y,w,h,a,P){
  const N=OZ_N,sw=w*.36,m=w*.09;
  let g=`<g transform="translate(${N(x)} ${N(y)}) rotate(${a})"><rect x="${N(-w/2)}" y="0" width="${N(w)}" height="${N(h)}" fill="${P.sun}"/><rect x="${N(-w/2)}" y="${N(h*.86)}" width="${N(w)}" height="${N(h*.14)}" fill="${P.f1}" opacity=".14"/>`;
  g+=`<rect x="${N(-w/2+m)}" y="${N(h*.12)}" width="${N(w*.14)}" height="${N(h*.14)}" fill="${P.s2}"/>`;
  let d="";
  for(const x0 of [-w/2+m,w/2-m-sw])for(let i=0;i<9;i++){const yy=h*.14+i*h*.082;if(x0<0&&i<2){d+=`M${N(x0+w*.18)} ${N(yy)} h${N(sw-w*.18)} `}else d+=`M${N(x0)} ${N(yy)} h${N(sw)} `}
  g+=`<path d="${d.trim()}" stroke="${P.ink}" stroke-opacity=".62" stroke-width="${N(Math.max(1,h*.026))}" fill="none"/>`;
  g+=`<rect x="-2.2" y="-3" width="4.4" height="8" fill="${P.ink}"/></g>`;
  return g;
}

/* Hurma ağacı: (x,y)=dip, h=boy, e=tepenin yana kayması (px) */
function ozHurma(x,y,h,fill,e){
  const N=OZ_N,cx=x+(e||0),cy=y-h,L=h*.44;
  let g=`<path d="M${N(x-h*.035)} ${N(y)} Q${N(x-(e||0)*.3)} ${N(y-h*.5)} ${N(cx-h*.022)} ${N(cy)} L${N(cx+h*.022)} ${N(cy)} Q${N(x+(e||0)*.1+h*.03)} ${N(y-h*.5)} ${N(x+h*.045)} ${N(y)}z" fill="${fill}"/>`;
  let d="";
  for(const a of [-176,-152,-124,-98,-76,-52,-26,-4]){const q=a*Math.PI/180,c=Math.cos(q),sn=Math.sin(q);
    d+=`M${N(cx)} ${N(cy)} Q${N(cx+c*L*.6)} ${N(cy+sn*L*.95-L*.22)} ${N(cx+c*L)} ${N(cy+sn*L*.5+L*.42)} `}
  g+=`<path d="${d.trim()}" stroke="${fill}" stroke-width="${N(Math.max(1.6,h*.05))}" stroke-linecap="round" fill="none"/>`;
  g+=`<circle cx="${N(cx-h*.04)}" cy="${N(cy+h*.07)}" r="${N(h*.04)}" fill="${fill}"/><circle cx="${N(cx+h*.045)}" cy="${N(cy+h*.08)}" r="${N(h*.035)}" fill="${fill}"/>`;
  return g;
}

/* Yedi parçalı gösterge rakamı: (x,y)=sol üst, w/h=boyut */
const OZ_YEDI={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg"};
function ozYedi(d,x,y,w,h,renk){
  const N=OZ_N,t=Math.max(2,w*.2),m=h/2,S={a:[x+t*.6,y,x+w-t*.6,y],b:[x+w,y+t*.6,x+w,y+m-t*.5],c:[x+w,y+m+t*.5,x+w,y+h-t*.6],d:[x+t*.6,y+h,x+w-t*.6,y+h],e:[x,y+m+t*.5,x,y+h-t*.6],f:[x,y+t*.6,x,y+m-t*.5],g:[x+t*.6,y+m,x+w-t*.6,y+m]};
  let p="";for(const k of OZ_YEDI[d])p+=`M${N(S[k][0])} ${N(S[k][1])} L${N(S[k][2])} ${N(S[k][3])} `;
  return `<path d="${p.trim()}" stroke="${renk}" stroke-width="${N(t)}" stroke-linecap="round" fill="none"/>`;
}

const OZEL_SAHNE={

/* ============ 1) TERMOPYLAE, MÖ 480 ============ */
"termopylae-gecidi-mo-480":(P,r)=>{
  /* Sitede başlık görseli ~2.3:1 kırpılır ve "MÖ 480" yazısı sağ altta x≈330'dan başlar:
     falanks x 150–330, y 200–330 aralığında; sağ alt yalnız deniz. */
  const {s1,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}th"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // denizin üstünde alçak güneş
  s+=`<circle cx="664" cy="176" r="190" fill="url(#${uid}th)"/><circle cx="664" cy="176" r="44" fill="${sun}" opacity=".92"/>`;
  // körfezin öte yakası: uzak dağlar
  s+=`<path d="M300 194 L352 158 L392 176 L440 140 L486 168 L530 154 L590 194z" fill="${f1}" opacity=".75"/>`;
  // kara (kıyı ovası + geçit)
  s+=`<rect y="190" width="800" height="200" fill="${f1}"/><rect y="190" width="800" height="200" fill="${sun}" opacity=".13"/><rect y="190" width="800" height="40" fill="${sun}" opacity=".1"/>`;
  // geçitteki ışık: göz buraya gitsin
  s+=`<ellipse cx="250" cy="286" rx="150" ry="64" fill="url(#${uid}th)" opacity=".8"/>`;

  // --- Pers ordusu: geniş ovadan dar boğaza (sola, aşağı) akan kalabalık ---
  const SOL=y=>350-(y-194)*1.55, SAG=y=>628-Math.pow((y-194)/56,.7)*226;
  s+=`<path d="M350 194 L628 194 Q540 206 470 228 Q430 242 402 252 L388 245 L372 255 L356 247 L340 257 L324 248 L308 256 L292 248 L276 254 L263 250z" fill="${I}" opacity=".5"/>`;
  s+=`<ellipse cx="490" cy="193" rx="150" ry="8" fill="${sun}" opacity=".18"/>`;
  let asker="",sancak="";
  for(let row=0;row<13;row++){
    const t=row/12, y=197+t*51, x0=SOL(y)+3, x1=SAG(y)-3, sz=1.3+t*2.7, n=Math.max(5,Math.round((x1-x0)/(sz*3.1)));
    for(let i=0;i<n;i++){
      const x=x0+(i+.2+r()*.6)*(x1-x0)/n, yy=y+(r()-.5)*4;
      asker+=`<circle cx="${OZ_N(x)}" cy="${OZ_N(yy)}" r="${OZ_N(sz)}"/>`;
      if(r()<.42)asker+=`<rect x="${OZ_N(x+sz*.7)}" y="${OZ_N(yy-sz*5.2)}" width="${OZ_N(.5+t*1.3)}" height="${OZ_N(sz*5.2)}"/>`;
      if(row>2&&r()<.055){const h=12+t*26,w=7+t*12;
        sancak+=`<rect x="${OZ_N(x-.8)}" y="${OZ_N(yy-h)}" width="${OZ_N(1+t*1.4)}" height="${OZ_N(h)}" fill="${I}"/><path d="M${OZ_N(x+1)} ${OZ_N(yy-h)} l${OZ_N(w)} ${OZ_N(w*.22)} l${OZ_N(-w*.3)} ${OZ_N(w*.22)} l${OZ_N(w*.3)} ${OZ_N(w*.22)} l${OZ_N(-w)} ${OZ_N(w*.1)}z" fill="${sun}" opacity=".88"/>`}
    }
  }
  s+=`<g fill="${I}">${asker}</g>${sancak}`;
  // öndeki büyük sancaklar (her tohumda yerinde dursun)
  for(const [x,y,h] of [[352,248,34],[398,244,32],[448,232,27],[512,216,21]])
    s+=`<rect x="${x}" y="${y-h}" width="2.6" height="${h}" fill="${I}"/><path d="M${x+2} ${y-h} l${h*.42} ${h*.09} l${-h*.12} ${h*.1} l${h*.12} ${h*.1} l${-h*.42} ${h*.05}z" fill="${sun}" opacity=".92"/>`;

  // --- deniz: geçidi sağdan sıkıştırır, sağ alt köşeyi doldurur ---
  const kiyi=`L650 190 Q560 204 484 236 Q392 272 352 322 Q332 352 338 400`;
  s+=`<path d="M800 190 ${kiyi} L800 400z" fill="${s1}"/>`;
  s+=`<path d="M650 191 Q560 205 484 237 Q392 273 352 323 Q332 352 338 400" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="2.5"/>`;
  for(let i=0;i<14;i++){const y=198+i*13.5,w=26+i*9+r()*18,cx=664+(r()-.5)*30;
    s+=`<rect x="${OZ_N(Math.max(cx-w/2,560))}" y="${OZ_N(y)}" width="${OZ_N(Math.min(w,2*(cx-560)))}" height="${OZ_N(1.6+i*.14)}" rx="1" fill="${sun}" opacity="${(.62-i*.042).toFixed(2)}"/>`}
  for(let i=0;i<11;i++){const y=250+r()*130,x=430+(y-250)*-.5+r()*330;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q9 -4 18 0 q9 4 18 0" stroke="${sun}" stroke-opacity=".18" stroke-width="2" fill="none"/>`}
  // ufukta Pers donanması
  for(const [x,y,k] of [[746,203,1],[780,214,1.25],[716,197,.8]])
    s+=`<g transform="translate(${x} ${y}) scale(${k})" fill="${I}"><path d="M-17 0 Q-19 -7 -14 -9 L-12 -3 L13 -3 L19 -8 L16 2 L-12 3z"/><rect x="-1" y="-17" width="1.6" height="15"/><path d="M-8 -15 L8 -15 L6 -6 L-6 -6z" opacity=".8"/></g>`;

  // --- dağ duvarı (solda; geçide yer açmak için daraltıldı) ---
  s+=`<path d="M0 60 L40 34 L76 58 L112 40 L146 84 L176 80 L198 126 L222 138 L236 176 L250 196 L246 236 L200 300 L0 300z" fill="${f2}"/>`;
  s+=`<path d="M112 40 L146 84 L176 80 L198 126 L222 138 L236 176 L250 196" fill="none" stroke="${sun}" stroke-opacity=".28" stroke-width="2.5"/>`;
  const kaya=`L96 0 L108 34 L134 44 L138 96 L160 112 L158 166 L148 200 L152 250 L144 292 L150 340 L142 400`;
  s+=`<path d="M0 0 ${kaya} L0 400z" fill="${I}"/>`;
  s+=`<path d="M${kaya.slice(1)}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2.5" stroke-linejoin="round"/>`;
  s+=`<g fill="none" stroke="${sun}" stroke-opacity=".1" stroke-width="2"><path d="M12 70 L70 96 L92 150"/><path d="M0 170 L56 190 L104 240 L116 300"/><path d="M30 270 L84 300 L124 352"/><path d="M24 20 L60 40"/></g>`;
  // yamaçta tek selvi
  s+=`<path d="M204 130 q-7 -22 0 -40 q7 18 0 40z" fill="${I}"/>`;

  // --- Spartalı falanks: geçidi kayadan suya kapatan kalkan duvarı ---
  const N=6, X0=172, DX=27, D=-60; // D: eski yerleşime göre yukarı kaydırma
  let arka="",on="";
  for(let i=0;i<N;i++){ // arka sıra: yalnız miğfer + mızrak
    const x=X0+DX*(i+.5), e=(r()-.5)*5;
    if(i<N-1){arka+=`<line x1="${OZ_N(x+7)}" y1="${352+D}" x2="${OZ_N(x+7+e)}" y2="${272+D}" stroke="${I}" stroke-width="2.6"/><path d="M${OZ_N(x+7+e)} ${260+D} l3.4 13 l-6.8 0z" fill="${I}"/>`;
    arka+=`<circle cx="${OZ_N(x)}" cy="${323+D}" r="6.5" fill="${I}"/><path d="M${OZ_N(x-8)} ${321+D} Q${OZ_N(x)} ${304+D} ${OZ_N(x+9)} ${322+D}" stroke="${I}" stroke-width="4" fill="none"/>`}
  }
  for(let i=0;i<N;i++){
    const x=X0+DX*i, e=(r()-.5)*5, ty=278+D-r()*8;
    on+=`<line x1="${OZ_N(x+13)}" y1="${382+D}" x2="${OZ_N(x+13+e)}" y2="${OZ_N(ty)}" stroke="${I}" stroke-width="3"/><path d="M${OZ_N(x+13+e)} ${OZ_N(ty-13)} l4 14 l-8 0z" fill="${I}"/>`;
    on+=`<path d="M${OZ_N(x-6)} ${386+D} L${OZ_N(x-4)} ${366+D} M${OZ_N(x+6)} ${386+D} L${OZ_N(x+4)} ${366+D}" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
    on+=`<rect x="${OZ_N(x-8)}" y="${336+D}" width="16" height="30" rx="4" fill="${I}"/><circle cx="${OZ_N(x)}" cy="${331+D}" r="8" fill="${I}"/><path d="M${OZ_N(x-10)} ${329+D} Q${OZ_N(x)} ${307+D} ${OZ_N(x+12)} ${330+D}" stroke="${I}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    on+=`<circle cx="${OZ_N(x)}" cy="${357+D}" r="15" fill="${sun}" stroke="${I}" stroke-width="2.5"/><circle cx="${OZ_N(x)}" cy="${357+D}" r="11.5" fill="none" stroke="${I}" stroke-opacity=".28" stroke-width="1.5"/><path d="M${OZ_N(x-6)} ${365+D} L${OZ_N(x)} ${349+D} L${OZ_N(x+6)} ${365+D}" stroke="${I}" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  // falanksın yere düşen gölgesi
  s+=`<ellipse cx="${X0+DX*2.5}" cy="${388+D}" rx="${DX*3.2}" ry="5" fill="${I}" opacity=".35"/>`;
  return s+arka+on;
},

/* ============ 2) APOLLO 11, 1969 ============ */
"apollo-11-aya-inis-1969":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><linearGradient id="${uid}ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".95"/><stop offset="1" stop-color="${I}" stop-opacity=".62"/></linearGradient>`;
  s+=`<radialGradient id="${uid}ah"><stop offset="0" stop-color="${sun}" stop-opacity=".42"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<clipPath id="${uid}ac"><path d="M0 -68 A68 68 0 0 0 0 68 A30 68 0 0 1 0 -68z"/></clipPath></defs>`;
  // uzay karanlığı + yıldızlar
  s+=`<rect width="800" height="300" fill="url(#${uid}ag)"/>`;
  for(let i=0;i<80;i++)s+=`<circle cx="${OZ_N(r()*800)}" cy="${OZ_N(r()*235)}" r="${OZ_N(r()*1.6+.3)}" fill="#fff" opacity="${(.25+r()*.6).toFixed(2)}"/>`;
  for(const [x,y] of [[96,58],[352,40],[452,112],[742,196]])s+=`<path d="M${x} ${y-7} L${x+1.6} ${y-1.6} L${x+7} ${y} L${x+1.6} ${y+1.6} L${x} ${y+7} L${x-1.6} ${y+1.6} L${x-7} ${y} L${x-1.6} ${y-1.6}z" fill="#fff" opacity=".6"/>`;
  // hilal Dünya
  s+=`<circle cx="618" cy="112" r="150" fill="url(#${uid}ah)"/><circle cx="618" cy="112" r="68" fill="${f1}" opacity=".5"/>`;
  s+=`<g transform="translate(618 112) rotate(-32)"><path d="M0 -68 A68 68 0 0 0 0 68 A30 68 0 0 1 0 -68z" fill="${sun}" opacity=".96"/>`;
  s+=`<g clip-path="url(#${uid}ac)"><path d="M-70 -30 Q-44 -44 -30 -22 Q-22 -4 -40 4 Q-58 6 -70 -8z" fill="${s2}" opacity=".7"/><path d="M-62 22 Q-44 14 -36 30 Q-34 48 -50 52z" fill="${s2}" opacity=".7"/><path d="M-30 -60 Q-20 -50 -24 -40 L-40 -52z" fill="${s2}" opacity=".6"/><path d="M-70 10 Q-40 2 -22 16" stroke="${f1}" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`;

  // --- Ay yüzeyi ---
  // gün ışığında parlayan uzak sırt (iniş aracının arkasında yükselir)
  const sirt=`M0 268 Q54 250 96 228 Q150 196 214 190 Q282 176 338 194 Q404 214 452 236 Q520 258 596 244 Q664 232 720 246 Q770 256 800 240 L800 400 L0 400z`;
  s+=`<path d="${sirt}" fill="${s2}"/><path d="${sirt}" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="M132 214 Q170 206 196 220 M250 196 Q300 204 330 224 M560 256 Q610 250 650 262" stroke="${f1}" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  // düzlük (Sükûnet Denizi)
  s+=`<path d="M0 292 Q190 272 400 282 Q620 292 800 272 L800 400 L0 400z" fill="${s2}"/>`;
  // kraterler: uzakta küçük, yakında büyük
  for(const [x,y,w] of [[40,302,20],[610,300,20],[700,322,34],[516,318,13],[668,352,15],[30,348,18],[590,340,9]]){
    const h=w*.3;
    s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${OZ_N(h)}" fill="${f1}" opacity=".7"/><path d="M${x-w} ${y} A${w} ${OZ_N(h)} 0 0 0 ${x+w} ${y}" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="2"/><path d="M${x-w*.86} ${OZ_N(y-h*.5)} A${w} ${OZ_N(h)} 0 0 1 ${x+w*.86} ${OZ_N(y-h*.5)}" fill="none" stroke="${I}" stroke-opacity=".35" stroke-width="2"/>`}
  // ayak izleri: merdivenden bayrağa
  for(let i=0;i<11;i++){const x=206+i*15.5,y=357+Math.sin(i*.55)*3+(i%2?3.2:-2.2);s+=`<ellipse cx="${OZ_N(x)}" cy="${OZ_N(y)}" rx="4.2" ry="1.7" fill="${I}" opacity=".38"/>`}

  // --- Eagle: dört bacaklı iniş aracı ---
  s+=`<g transform="translate(190 354) scale(1.2)">`;
  // altın folyo parıltısı için önce gövde
  s+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M-80 -2 L-46 -64 M-65 -29 L-40 -34 M80 -2 L46 -64 M65 -29 L40 -34" stroke-width="4.5"/><path d="M-22 2 L-13 -34 M30 -3 L22 -32" stroke-width="4.5"/><path d="M-26 -8 L-13 -8 M-25 -15 L-12 -15 M-23 -22 L-10 -22 M-22 -29 L-9 -29" stroke-width="2.2"/><path d="M-50 -64 L-38 -64 M50 -64 L38 -64" stroke-width="4"/></g>`;
  s+=`<g fill="${I}"><ellipse cx="-80" cy="0" rx="12" ry="3.6"/><ellipse cx="80" cy="0" rx="12" ry="3.6"/><ellipse cx="-22" cy="4" rx="11" ry="3.6"/><ellipse cx="30" cy="-2" rx="9" ry="3"/>`;
  s+=`<path d="M-11 -32 L11 -32 L17 -11 L-17 -11z"/>`; // motor lülesi
  s+=`<path d="M-40 -68 L40 -68 L46 -59 L46 -39 L39 -30 L-39 -30 L-46 -39 L-46 -59z"/>`; // iniş katı
  s+=`<path d="M-30 -66 L-35 -86 L-27 -108 L-9 -119 L20 -119 L33 -106 L35 -66z"/><ellipse cx="37" cy="-87" rx="13" ry="11"/>`; // çıkış katı + yakıt tankı
  s+=`<path d="M-44 -108 l10 0 l0 -5 l5 0 l0 5 l3 0 l0 5 l-3 0 l0 5 l-5 0 l0 -5 l-10 0z"/><path d="M40 -112 l9 0 l0 -5 l5 0 l0 14 l-5 0 l0 -4 l-9 0z"/>`; // itici dörtlüleri
  s+=`<rect x="3" y="-140" width="2.4" height="22"/><path d="M-20 -119 L-17 -130 L-11 -130 L-8 -119z"/><circle cx="-14" cy="-134" r="7"/>`; // anten + radar
  s+=`<path d="M22 -119 L32 -136" stroke="${I}" stroke-width="3" fill="none"/><path d="M20 -139 Q34 -128 44 -144 Q31 -150 20 -139z"/></g>`; // çanak anten
  // pencereler, kapak, folyo yansımaları
  s+=`<path d="M-25 -103 L-10 -108 L-13 -92z" fill="${sun}" opacity=".9"/><path d="M0 -108 L14 -104 L5 -92z" fill="${sun}" opacity=".9"/><rect x="-10" y="-86" width="15" height="15" rx="2" fill="${sun}" opacity=".22"/>`;
  s+=`<path d="M-40 -62 L-16 -62 L-16 -36 L-40 -36z M-10 -62 L14 -62 L14 -36 L-10 -36z M20 -62 L40 -62 L40 -36 L20 -36z" fill="${sun}" opacity=".3"/><circle cx="-14" cy="-134" r="3" fill="${sun}" opacity=".5"/>`;
  s+=`</g>`;

  // --- bayrak (havasız ortamda üstten çubukla gergin) ---
  s+=`<g transform="translate(-128 0)"><rect x="476" y="268" width="3" height="90" fill="${I}"/><rect x="476" y="268" width="52" height="2.6" fill="${I}"/>`;
  s+=`<path d="M479 271 L527 271 L527 300 Q515 304 503 300 Q491 296 479 301z" fill="${sun}"/><rect x="479" y="271" width="20" height="14" fill="${f1}"/>`;
  s+=`<g stroke="${I}" stroke-opacity=".45" stroke-width="2.2"><path d="M499 275 L527 275 M499 281.5 L527 281.5 M479 288 L527 288 M479 294.5 L527 294.5"/></g>`;
  for(let a=0;a<3;a++)for(let b=0;b<2;b++)s+=`<circle cx="${483.5+a*5.6}" cy="${275+b*6}" r="1.1" fill="${sun}"/>`;
  s+=`</g>`;

  // --- astronot: bayrağa selam duruyor ---
  s+=`<g transform="translate(436 358) scale(1.12)"><g fill="${I}"><rect x="9" y="-68" width="15" height="38" rx="4"/><rect x="-11" y="-60" width="24" height="33" rx="7"/><rect x="-11" y="-32" width="10" height="29" rx="4"/><rect x="2" y="-32" width="10" height="29" rx="4"/><ellipse cx="-8" cy="-2" rx="8.5" ry="4"/><ellipse cx="6" cy="-2" rx="8.5" ry="4"/><circle cx="0" cy="-70" r="12"/></g>`;
  s+=`<path d="M-8 -54 L-20 -58 L-11 -72" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M6 -52 L4 -34" stroke="${I}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M-9 -76 Q-1 -79 3 -72 Q4 -64 -3 -62 Q-10 -62 -10 -69z" fill="${sun}" opacity=".9"/><rect x="12" y="-64" width="9" height="3" fill="${sun}" opacity=".35"/></g>`;

  // --- ön plan: gölgedeki kayalık ---
  s+=`<path d="M0 372 Q110 360 236 368 Q390 378 530 368 Q670 358 800 366 L800 400 L0 400z" fill="${f1}"/>`;
  s+=`<path d="M0 384 L0 352 L34 344 L70 356 L96 384z M704 384 L726 358 L762 350 L800 362 L800 384z M420 384 L436 372 L462 374 L474 384z" fill="${f2}"/>`;
  s+=`<ellipse cx="610" cy="377" rx="30" ry="5" fill="${f2}"/><ellipse cx="300" cy="378" rx="20" ry="3.6" fill="${f2}"/>`;
  return s;
},

/* ============ 3) ÇANAKKALE, 1915 ============ */
"canakkale-cephesi-1915":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}ch"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // Boğaz'ın daraldığı yerde güneş
  s+=`<circle cx="118" cy="128" r="180" fill="url(#${uid}ch)"/><circle cx="118" cy="128" r="40" fill="${sun}" opacity=".9"/>`;
  // uzak tepeler
  s+=`<path d="M0 196 Q90 150 200 178 Q320 132 450 162 Q590 118 800 142 L800 260 L0 260z" fill="${f1}" opacity=".55"/>`;
  // su
  s+=`<rect y="212" width="800" height="178" fill="${s2}"/><rect y="212" width="800" height="178" fill="${sun}" opacity=".2"/>`;
  for(let i=0;i<26;i++){const y=250+r()*130,x=120+r()*670;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q8 -3.5 16 0 q8 3.5 16 0" stroke="${sun}" stroke-opacity="${(.2+r()*.2).toFixed(2)}" stroke-width="2" fill="none"/>`}
  for(let i=0;i<7;i++){const y=272+i*8,w=14+i*7;s+=`<rect x="${OZ_N(142-w/2+(r()-.5)*12)}" y="${y}" width="${w}" height="2" rx="1" fill="${sun}" opacity="${(.6-i*.05).toFixed(2)}"/>`}

  // --- karşı yaka (Rumeli): tepeler + kıyı ---
  s+=`<path d="M0 214 Q70 178 150 196 Q230 162 320 186 Q410 204 500 170 Q590 142 680 166 Q750 180 800 156 L800 216 Q640 222 520 230 Q380 240 290 250 Q200 262 120 266 Q50 270 0 274z" fill="${f1}"/>`;
  s+=`<path d="M0 274 Q50 270 120 266 Q200 262 290 250 Q380 240 520 230 Q640 222 800 216" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="2"/>`;
  // Kilitbahir'i andıran kale: yonca kule + surlar
  s+=`<g fill="${I}"><path d="M150 264 L150 240 L156 240 L156 234 L162 234 L162 240 L168 240 L168 234 L174 234 L174 240 L180 240 L180 222 L185 222 L185 216 L191 216 L191 222 L197 222 L197 216 L203 216 L203 222 L209 222 L209 216 L215 216 L215 222 L220 222 L220 240 L226 240 L226 234 L232 234 L232 240 L238 240 L238 234 L244 234 L244 240 L250 240 L250 256z"/><path d="M196 216 L200 200 L204 216z"/><rect x="199" y="186" width="1.8" height="16"/><path d="M201 186 l12 3 l-12 4z"/></g>`;
  s+=`<rect x="196" y="230" width="6" height="9" rx="3" fill="${sun}" opacity=".55"/>`;
  // Rumeli tabyası: mazgallı toprak siper + üç top + namlu ateşi + sancak (küçük kartta da okunsun)
  s+=`<g transform="translate(352 249) scale(1.2)"><path d="M-66 2 L-52 -25 L-34 -25 L-31 -18 L-17 -18 L-14 -25 L8 -25 L11 -18 L25 -18 L28 -25 L46 -25 L62 0z" fill="${I}"/>`;
  s+=`<path d="M-52 -25 L-34 -25 L-31 -18 L-17 -18 L-14 -25 L8 -25 L11 -18 L25 -18 L28 -25 L46 -25" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.6"/>`;
  s+=`<rect x="-47" y="-52" width="1.8" height="28" fill="${I}"/><path d="M-45 -52 l13 3.5 l-13 4.5z" fill="${I}"/>`;
  for(const x of [-24,18,54]){
    s+=`<line x1="${x-7}" y1="-19" x2="${x+13}" y2="-27" stroke="${I}" stroke-width="4.6" stroke-linecap="round"/><circle cx="${x-6}" cy="-17" r="4" fill="${I}"/>`;
    if(x<54){s+=`<path d="M${x+15} -28 l9 -9 l-1 7 l11 -3 l-8 6 l9 4 l-11 0 l1 7 l-6 -6z" fill="${sun}" opacity=".95"/>`;
      for(let k=1;k<4;k++)s+=`<circle cx="${OZ_N(x+24+k*6+r()*3)}" cy="${OZ_N(-34-k*8-r()*3)}" r="${OZ_N(3.5+k*2.6)}" fill="#fff" opacity="${(.36-k*.07).toFixed(2)}"/>`}}
  s+=`</g>`;

  // --- mayın hattı: Boğaz'ı bir yakadan öbürüne kesen zincir ---
  s+=`<path d="M420 378 Q436 310 460 240" stroke="${I}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="4 5" fill="none"/>`;
  for(let i=0;i<8;i++){const t=i/7;if(i!==4)s+=ozMayin(422+t*30+t*t*7,368-t*122,8.4-t*3.2,P)}

  // --- zırhlılar: dar suda tek sıra ---
  s+=ozGemi(668,262,.5,3,P,r);
  // mayına çarpan öncü geminin pruvasında patlama
  s+=`<g transform="translate(-2 -46)"><path d="M432 336 Q422 306 429 282 Q434 266 440 258 Q444 274 450 284 Q460 306 453 336z" fill="#fff" opacity=".5"/>`;
  s+=`<path d="M440 340 L434 321 L423 324 L431 310 L419 300 L434 298 L436 282 L445 295 L457 287 L455 302 L468 308 L457 317 L461 332 L449 326z" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,q] of [[466,268,2.4],[476,290,2],[452,262,2],[428,270,2]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${sun}" opacity=".8"/>`;
  s+=`</g>`+ozGemi(442,296,.84,2,P,r); // öncü zırhlı: sağ alt köşe yıl yazısına kalsın diye yukarı/sola alındı
  // mermi su sütunları
  for(const [x,y,h] of [[726,300,26],[390,334,28],[600,236,16]])
    s+=`<path d="M${x-5} ${y} Q${x-7} ${y-h*.6} ${x} ${y-h} Q${x+7} ${y-h*.6} ${x+5} ${y}z" fill="#fff" opacity=".5"/><ellipse cx="${x}" cy="${y}" rx="${OZ_N(h*.3)}" ry="2.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6"/>`;

  // --- beri yaka (Anadolu): kale + sahil topu ---
  s+=`<path d="M0 390 L0 302 Q60 294 130 302 Q220 310 290 334 Q360 358 418 390z" fill="${I}"/>`;
  // Çimenlik'i andıran kale: sur + iç kule + sancak
  let kale=`<g fill="${I}"><rect x="8" y="274" width="150" height="40"/>`;
  for(let x=8;x<150;x+=15)kale+=`<rect x="${x}" y="265" width="9" height="10"/>`;
  kale+=`<rect x="52" y="228" width="66" height="60"/>`;
  for(let x=52;x<112;x+=14.5)kale+=`<rect x="${x}" y="218" width="8" height="11"/>`;
  kale+=`<rect x="150" y="256" width="26" height="60"/><rect x="148" y="248" width="7" height="9"/><rect x="159.5" y="248" width="7" height="9"/><rect x="171" y="248" width="7" height="9"/>`;
  kale+=`<rect x="84" y="178" width="2.6" height="42"/><path d="M87 179 Q99 174 109 181 Q119 188 129 182 L129 200 Q119 206 109 199 Q99 192 87 198z"/></g>`;
  kale+=`<rect x="66" y="246" width="8" height="15" rx="4" fill="${sun}" opacity=".6"/><rect x="96" y="246" width="8" height="15" rx="4" fill="${sun}" opacity=".6"/><rect x="160" y="272" width="6" height="10" rx="3" fill="${sun}" opacity=".5"/>`;
  s+=kale;
  // sahil topu: namlu gemilere dönük, ateş anı
  s+=`<g fill="${I}"><path d="M236 330 L254 296 L296 300 L312 340z"/><circle cx="272" cy="324" r="17"/></g>`;
  s+=`<line x1="268" y1="300" x2="344" y2="276" stroke="${I}" stroke-width="10" stroke-linecap="round"/><line x1="262" y1="303" x2="284" y2="296" stroke="${I}" stroke-width="16" stroke-linecap="round"/>`;
  s+=`<circle cx="272" cy="324" r="11" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/><circle cx="272" cy="324" r="3" fill="${sun}" opacity=".4"/>`;
  s+=`<path d="M350 275 L364 259 L362 271 L380 266 L367 276 L381 283 L363 282 L364 293 L355 283z" fill="${sun}" opacity=".95"/>`;
  // sırtında mermi taşıyan topçu
  s+=`<g transform="translate(208 318)"><g stroke="${I}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-6 0 L-2 -16 L8 -30"/><path d="M8 0 L4 -16"/><path d="M8 -30 L18 -22"/></g><circle cx="14" cy="-36" r="6.5" fill="${I}"/><path d="M-14 -30 L4 -44 Q12 -48 14 -42 L-8 -24z" fill="${I}"/><path d="M-14 -30 L-8 -24" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/></g>`;
  return s;
},

/* ============ 4) GÖBEKLİTEPE, MÖ 9600 ============ */
"gobeklitepe-mo-9600":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><linearGradient id="${uid}gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".94"/><stop offset="1" stop-color="${I}" stop-opacity=".5"/></linearGradient><radialGradient id="${uid}gh"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".45" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // gece + samanyolu + yıldızlar
  s+=`<rect width="800" height="400" fill="url(#${uid}gg)"/>`;
  s+=`<g transform="rotate(-16 600 84)"><ellipse cx="600" cy="100" rx="300" ry="30" fill="#fff" opacity=".028"/>`;
  for(let i=0;i<90;i++)s+=`<circle cx="${OZ_N(330+r()*540)}" cy="${OZ_N(100+(r()+r()+r()-1.5)*30)}" r="${OZ_N(r()*1.1+.25)}" fill="#fff" opacity="${(.2+r()*.5).toFixed(2)}"/>`;
  s+=`</g>`+ozYildiz(110,240,r);
  for(const [x,y] of [[70,60],[520,44],[708,150],[610,214],[36,170]])s+=`<path d="M${x} ${y-6} L${x+1.4} ${y-1.4} L${x+6} ${y} L${x+1.4} ${y+1.4} L${x} ${y+6} L${x-1.4} ${y+1.4} L${x-6} ${y} L${x-1.4} ${y-1.4}z" fill="#fff" opacity=".6"/>`;
  // tepenin ardından doğan dolunay
  s+=`<circle cx="250" cy="176" r="230" fill="url(#${uid}gh)"/><circle cx="250" cy="176" r="88" fill="${sun}" opacity=".95"/>`;
  s+=`<circle cx="216" cy="146" r="15" fill="${f1}" opacity=".16"/><circle cx="286" cy="204" r="22" fill="${f1}" opacity=".13"/><circle cx="280" cy="130" r="9" fill="${f1}" opacity=".16"/><circle cx="202" cy="206" r="8" fill="${f1}" opacity=".14"/><circle cx="250" cy="112" r="6" fill="${f1}" opacity=".13"/>`;
  // uzak ova ve tepe (höyük)
  s+=`<path d="M0 262 Q110 240 230 256 Q380 236 520 258 Q660 240 800 254 L800 400 L0 400z" fill="${f1}" opacity=".45"/>`;
  const tepe=`M0 304 Q110 262 250 257 Q420 255 590 296 Q710 322 800 314 L800 400 L0 400z`;
  s+=`<path d="${tepe}" fill="${f2}"/><path d="M0 304 Q110 262 250 257 Q420 255 590 296 Q710 322 800 314" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/>`;
  // tepedeki tek dilek ağacı
  s+=`<path d="M28 296 L30 276 L26 270 M30 280 L35 272" stroke="${I}" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="24" cy="266" r="8" fill="${I}"/><circle cx="35" cy="266" r="7.5" fill="${I}"/><circle cx="30" cy="258" r="7.5" fill="${I}"/>`;
  // kazılmış dairesel çukurun tabanı (ay ışığı alıyor)
  const CX=250,CY=308,RX=186,RY=50; // uzun yıl yazısı (MÖ 9600) x≈440'tan başlar: halka onun solunda kalır
  s+=`<ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="${f1}" opacity=".8"/><ellipse cx="${CX}" cy="${CY+4}" rx="144" ry="34" fill="${sun}" opacity=".13"/>`;
  // T biçimli dikilitaş
  const T=(x,y,h,k,fill,rimOp)=>{const w=h*.27*k,hw=h*.6*k+h*.05,hh=h*.21,x0=x-w/2,x1=x+w/2,a=x-hw/2,b=x+hw/2,t=y-h,m=t+hh;
    return `<path d="M${OZ_N(x0)} ${OZ_N(y)} L${OZ_N(x0)} ${OZ_N(m)} L${OZ_N(a)} ${OZ_N(m)} L${OZ_N(a+hh*.14)} ${OZ_N(t)} L${OZ_N(b)} ${OZ_N(t)} L${OZ_N(b)} ${OZ_N(m)} L${OZ_N(x1)} ${OZ_N(m)} L${OZ_N(x1)} ${OZ_N(y)}z" fill="${fill}"/><path d="M${OZ_N(x0)} ${OZ_N(y)} L${OZ_N(x0)} ${OZ_N(m)} L${OZ_N(a)} ${OZ_N(m)} L${OZ_N(a+hh*.14)} ${OZ_N(t)} L${OZ_N(b)} ${OZ_N(t)}" fill="none" stroke="${sun}" stroke-opacity="${rimOp}" stroke-width="${OZ_N(Math.max(1.2,h*.022))}" stroke-linejoin="round"/>`};
  const halka=(a,h0,fill,rim)=>{const q=a*Math.PI/180,x=CX+RX*Math.cos(q),y=CY+RY*Math.sin(q);return T(x,y+3,h0*(1+.22*Math.sin(q)),.5+.5*Math.abs(Math.cos(q)),fill,rim)};
  // arka duvar + arka dikilitaşlar
  s+=`<path d="M${CX-RX} ${CY} A${RX} ${RY} 0 0 1 ${CX+RX} ${CY}" fill="none" stroke="${I}" stroke-width="15"/><path d="M${CX-RX} ${CY-6} A${RX} ${RY} 0 0 1 ${CX+RX} ${CY-6}" fill="none" stroke="${sun}" stroke-opacity=".28" stroke-width="2.4" stroke-dasharray="13 5"/>`;
  for(const a of [196,222,247,270,293,318,344])s+=halka(a,62,I,.4);
  // ortadaki iki dev dikilitaş + kabartmalar
  for(const [x,sol] of [[CX-60,1],[CX+60,0]]){
    s+=T(x,326,138,.86,I,.6);
    s+=`<g stroke="${sun}" stroke-opacity=".62" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
    if(sol){ // tilki (sıçrayan) + boğa başı
      s+=`<g transform="translate(${x} 252)"><path d="M-9 8 L-5 -2 Q0 -7 7 -5 L10 -11 L11 -4 L8 1 M-5 -2 L-8 -12 M7 -5 L4 6 M0 -6 L-2 6"/></g>`;
      s+=`<g transform="translate(${x} 286)"><path d="M-9 -8 Q-9 3 0 3 Q9 3 9 -8 M-4 3 L0 13 L4 3"/></g>`;
      s+=`<path d="M${x-12} 203 L${x+13} 203 M${x-12} 312 L${x+13} 312" stroke-opacity=".35"/>`;
    }else{ // yılan + turna
      s+=`<g transform="translate(${x-6} 240)"><path d="M0 0 q6 7 0 14 q-6 7 0 14 q6 7 0 14"/><path d="M-3.5 0 L0 -8 L3.5 0z" fill="${sun}" fill-opacity=".62" stroke="none"/></g>`;
      s+=`<g transform="translate(${x+7} 262)"><path d="M-2 -4 Q3 -8 4 -1 Q5 6 -1 6 Q-6 4 -2 -4 M3 -5 Q8 -12 5 -19 L10 -18 M0 6 L-1 20 M3 5 L4 20"/></g>`;
      s+=`<path d="M${x-12} 203 L${x+13} 203 M${x-12} 312 L${x+13} 312" stroke-opacity=".35"/>`;
    }
    s+=`</g>`;
  }
  // ön duvar + ön dikilitaşlar (koyu, yakın)
  s+=`<path d="M${CX-RX} ${CY} A${RX} ${RY} 0 0 0 ${CX+RX} ${CY}" fill="none" stroke="${I}" stroke-width="19"/><path d="M${CX-RX+3} ${CY-8} A${RX-3} ${RY} 0 0 0 ${CX+RX-3} ${CY-8}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2.6" stroke-dasharray="15 6"/>`;
  for(const a of [18,52,90,128,162])s+=halka(a,56,I,.45);
  // ön plan: karanlık yamaç, taşlar
  s+=`<path d="M0 374 Q180 360 400 372 Q620 384 800 368 L800 400 L0 400z" fill="${I}"/>`;
  for(const [x,y,w] of [[60,372,16],[520,378,22],[690,374,14],[420,378,10]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${OZ_N(w*.36)}" fill="${I}"/>`;
  return s;
},

/* ============ 5) İSTANBUL'UN FETHİ, 1453 ============ */
"istanbulun-fethi-1453":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}fh"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // şehrin ardında alçak güneş
  s+=`<circle cx="486" cy="170" r="200" fill="url(#${uid}fh)"/><circle cx="486" cy="170" r="38" fill="${sun}" opacity=".92"/>`;
  // Haliç
  s+=`<rect y="238" width="800" height="160" fill="${s2}"/><rect y="238" width="800" height="160" fill="${sun}" opacity=".16"/>`;
  for(let i=0;i<5;i++){const w=70-i*9;s+=`<rect x="${OZ_N(486-w/2+(r()-.5)*10)}" y="${244+i*6}" width="${w}" height="2" rx="1" fill="${sun}" opacity="${(.6-i*.09).toFixed(2)}"/>`}
  for(let i=0;i<22;i++){const y=250+r()*130,x=380+r()*410;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q8 -3.5 16 0 q8 3.5 16 0" stroke="${sun}" stroke-opacity="${(.14+r()*.14).toFixed(2)}" stroke-width="2" fill="none"/>`}
  // --- karşı yaka: surlar içinde şehir ---
  s+=`<path d="M230 240 Q330 206 430 200 Q540 178 640 188 Q730 198 800 182 L800 240z" fill="${f1}"/>`;
  let ev="";for(let i=0;i<34;i++){const x=300+i*15+r()*6,t=(x-300)/500,y=206-Math.sin(t*3.1)*20+r()*10,w=8+r()*9,h=7+r()*10;ev+=`<rect x="${OZ_N(x)}" y="${OZ_N(y)}" width="${OZ_N(w)}" height="${OZ_N(h+8)}"/>`;if(r()<.4)ev+=`<path d="M${OZ_N(x-1)} ${OZ_N(y)} l${OZ_N(w/2+1)} -5 l${OZ_N(w/2+1)} 5z"/>`}
  s+=`<g fill="${f2}">${ev}</g>`;
  // Ayasofya: büyük kubbe + yarım kubbeler + payandalar (1453'te minaresiz)
  s+=`<g fill="${I}"><path d="M562 212 L562 186 L570 186 L570 176 Q578 160 594 160 L594 152 Q600 128 628 126 Q656 128 662 152 L662 160 Q678 160 686 176 L686 186 L694 186 L694 212z"/><path d="M598 150 A30 26 0 0 1 658 150z"/><rect x="627" y="114" width="2" height="12"/>`;
  s+=`<path d="M548 212 L554 190 L562 190 L562 212z M694 212 L694 190 L702 190 L708 212z"/><rect x="520" y="166" width="4" height="46"/><path d="M518 166 l4 -6 l4 6z"/><path d="M724 212 L724 196 Q734 184 744 196 L744 212z"/></g>`;
  s+=`<g fill="${sun}" opacity=".5"><rect x="606" y="156" width="3" height="5"/><rect x="616" y="156" width="3" height="5"/><rect x="626.5" y="156" width="3" height="5"/><rect x="637" y="156" width="3" height="5"/><rect x="647" y="156" width="3" height="5"/></g>`;
  // deniz surları: mazgallı duvar + kuleler
  let sur=`<rect x="236" y="222" width="564" height="18"/>`;
  for(let x=238;x<800;x+=9)sur+=`<rect x="${x}" y="218" width="5" height="5"/>`;
  for(let x=276;x<800;x+=58)sur+=`<rect x="${x}" y="208" width="18" height="32"/><rect x="${x-1}" y="204" width="5" height="5"/><rect x="${x+6.5}" y="204" width="5" height="5"/><rect x="${x+14}" y="204" width="5" height="5"/>`;
  s+=`<g fill="${I}">${sur}</g><path d="M236 240 L800 240" stroke="${sun}" stroke-opacity=".35" stroke-width="2"/>`;
  // suya inmiş ilk kadırga
  s+=`<g transform="translate(566 268) scale(.6)">${ozKadirga(P,false)}<path d="M-70 0 Q-40 5 0 2 Q40 5 74 0 L74 4 L-70 4z" fill="#fff" opacity=".4"/></g>`;

  // --- beri yaka: gemilerin indirildiği yamaç ---
  const E=.43, Y=x=>150+x*E, A=Math.atan(E)*180/Math.PI;
  s+=`<path d="M0 ${Y(0)} L440 ${Y(440)} Q470 354 492 390 L0 390z" fill="${I}"/>`;
  // ordugâh: çadırlar, meşaleler
  for(const [x,y,k] of [[40,300,1.2],[104,338,1.5],[196,352,1.2],[20,366,1.5],[286,372,1.1],[150,286,.9]]){
    s+=`<path d="M${x-13*k} ${y} L${x} ${OZ_N(y-18*k)} L${x+13*k} ${y}z" fill="${f2}"/><path d="M${x-13*k} ${y} L${x} ${OZ_N(y-18*k)} L${x+13*k} ${y}" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6"/><path d="M${x} ${OZ_N(y-18*k)} L${x} ${OZ_N(y-25*k)}" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/>`}
  for(const [x,y] of [[72,318],[240,330],[150,366],[336,356]])s+=`<circle cx="${x}" cy="${y}" r="13" fill="url(#${uid}fh)"/><circle cx="${x}" cy="${y}" r="2.6" fill="${sun}"/>`;
  // kızak yolu: yağlanmış kalaslar + enine kütükler
  s+=`<path d="M-10 ${Y(-10)+3} L470 ${Y(470)+3}" stroke="${f1}" stroke-width="11"/><path d="M-10 ${Y(-10)+3} L470 ${Y(470)+3}" stroke="${sun}" stroke-opacity=".3" stroke-width="11"/><path d="M-10 ${Y(-10)+3} L470 ${Y(470)+3}" stroke="${I}" stroke-opacity=".55" stroke-width="11" stroke-dasharray="2.5 9"/>`;
  s+=`<path d="M-10 ${Y(-10)-2.5} L470 ${Y(470)-2.5}" stroke="${sun}" stroke-opacity=".55" stroke-width="1.6"/>`;
  s+=`<path d="M430 ${Y(430)-6} Q452 ${Y(452)-12} 476 ${Y(476)-2} Q458 ${Y(458)+2} 430 ${Y(430)+4}z" fill="#fff" opacity=".3"/>`;
  // üç kadırga: yelkenler açık, halatlara asılmış gemiciler
  for(const x of [56,208,360]){
    s+=`<g transform="translate(${OZ_N(x+4.6)} ${OZ_N(Y(x)-13.6)}) rotate(${A.toFixed(1)})">${ozKadirga(P,true)}`;
    s+=`<path d="M64 -24 L104 -6" stroke="${I}" stroke-width="1.8"/>`;
    for(let i=0;i<4;i++)s+=ozKisi(74+i*9.5,11,15,I,-3.5);
    s+=`</g>`;
  }
  return s;
},

/* ============ 6) TİTANİK, 1912 ============ */
"titanik-batisi-1912":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><linearGradient id="${uid}tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".85"/><stop offset="1" stop-color="${I}" stop-opacity=".05"/></linearGradient><linearGradient id="${uid}ts" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset="1" stop-color="${I}" stop-opacity=".6"/></linearGradient><clipPath id="${uid}tc"><rect width="800" height="301.5"/></clipPath></defs>`;
  // aysız, yıldızlı gece
  s+=`<rect width="800" height="262" fill="url(#${uid}tg)"/>`+ozYildiz(120,250,r);
  for(const [x,y] of [[84,70],[452,44],[560,128],[728,84],[196,150]])s+=`<path d="M${x} ${y-6} L${x+1.4} ${y-1.4} L${x+6} ${y} L${x+1.4} ${y+1.4} L${x} ${y+6} L${x-1.4} ${y+1.4} L${x-6} ${y} L${x-1.4} ${y-1.4}z" fill="#fff" opacity=".6"/>`;
  // çarşaf gibi deniz
  s+=`<rect y="262" width="800" height="140" fill="${f2}"/><rect y="262" width="800" height="140" fill="url(#${uid}ts)"/><rect y="262" width="800" height="1.6" fill="#fff" opacity=".22"/>`;
  for(let i=0;i<34;i++){const y=268+r()*112,x=r()*800,w=14+r()*40;s+=`<rect x="${OZ_N(x)}" y="${OZ_N(y)}" width="${OZ_N(w)}" height="1.3" rx=".6" fill="#fff" opacity="${(.05+r()*.09).toFixed(2)}"/>`}
  // buzdağı (ufukta, sağ üstte) + küçük buz parçası
  s+=`<path d="M566 264 L596 226 L610 236 L634 184 L660 214 L674 204 L712 264z" fill="${s2}"/><path d="M566 264 L596 226 L610 236 L634 184 L660 214 L674 204 L712 264z" fill="#fff" opacity=".5"/>`;
  s+=`<path d="M634 184 L660 214 L650 264 L622 264z M596 226 L610 236 L604 264 L588 264z" fill="${f1}" opacity=".5"/><path d="M572 266 L708 266 L690 276 L640 284 L590 276z" fill="#fff" opacity=".1"/>`;
  s+=`<path d="M486 264 L496 254 L506 259 L514 264z" fill="${s2}"/><path d="M486 264 L496 254 L506 259 L514 264z" fill="#fff" opacity=".45"/>`;
  // imdat fişeği
  s+=`<path d="M306 150 Q318 100 314 56" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none" stroke-dasharray="2 4"/>`;
  for(let i=0;i<12;i++){const a=i*Math.PI/6,q=10+(i%2)*7;s+=`<line x1="${OZ_N(314+Math.cos(a)*4)}" y1="${OZ_N(50+Math.sin(a)*4)}" x2="${OZ_N(314+Math.cos(a)*q)}" y2="${OZ_N(50+Math.sin(a)*q)}" stroke="#fff" stroke-opacity=".75" stroke-width="1.5" stroke-linecap="round"/>`}
  s+=`<circle cx="314" cy="50" r="2.6" fill="#fff" opacity=".9"/>`;
  // --- dört bacalı gemi: baş suya gömülmüş, kıç havada ---
  let g=`<g fill="${I}"><path d="M-198 -36 Q-192 -14 -172 4 L-167 22 L184 22 L198 -38 L130 -30 L-140 -30z"/><rect x="-128" y="-45" width="240" height="16"/><rect x="-110" y="-54" width="204" height="10"/><path d="M-178 2 L-187 23 L-175 23z"/></g>`;
  g+=`<path d="M-170 8 L187.5 8 L184 22 L-167 22z" fill="${sun}" opacity=".3"/><circle cx="-171" cy="16" r="4.4" fill="${sun}" opacity=".75"/>`;
  g+=`<rect x="-128" y="-45" width="240" height="15" fill="#fff" opacity=".5"/><rect x="-110" y="-54" width="204" height="9" fill="#fff" opacity=".42"/><path d="M-196 -27 L196 -27" stroke="#fff" stroke-opacity=".4" stroke-width="1.4"/>`;
  for(const x of [-84,-30,24,78])g+=`<path d="M${x-8} -54 L${x-12} -97 L${x+4} -97 L${x+8} -54z" fill="${sun}"/><path d="M${x-11.2} -88 L${x-12} -97 L${x+4} -97 L${x+4.8} -88z" fill="${I}"/>`;
  g+=`<g stroke="${I}" stroke-width="2.4" stroke-linecap="round"><path d="M150 -31 L143 -112 M-152 -30 L-158 -104 M-192 -36 L-196 -50"/><path d="M143 -112 L-158 -104 M143 -112 L196 -38" stroke-width=".8" stroke-opacity=".6"/></g>`;
  for(let x=-178;x<=178;x+=8.5){g+=`<circle cx="${x}" cy="-20" r="1.25" fill="${sun}"/>`;if(x>-160&&x<172)g+=`<circle cx="${OZ_N(x+4)}" cy="-11" r="1.25" fill="${sun}" opacity=".85"/>`}
  for(let x=-122;x<=106;x+=7)g+=`<rect x="${x}" y="-40" width="3" height="3.6" fill="${sun}"/>`;
  for(let x=-104;x<=88;x+=8)g+=`<rect x="${x}" y="-51" width="2.6" height="3" fill="${sun}" opacity=".9"/>`;
  const TR=`translate(266 295) rotate(14)`;
  s+=`<g opacity=".14" transform="${TR}">${g}</g>`;
  // bacalardan çıkan son buhar
  for(const [x,y] of [[176,216],[228,228],[280,242]])for(let i=0;i<5;i++)s+=`<circle cx="${OZ_N(x-i*5+r()*5)}" cy="${OZ_N(y-10-i*17)}" r="${OZ_N(6+i*4)}" fill="#fff" opacity="${(.13-i*.02).toFixed(2)}"/>`;
  s+=`<g clip-path="url(#${uid}tc)"><g transform="${TR}">${g}</g></g>`;
  // su hattı: köpük + ışıkların yansıması
  s+=`<ellipse cx="318" cy="302" rx="118" ry="3.6" fill="#fff" opacity=".4"/><ellipse cx="318" cy="304" rx="150" ry="7" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.4"/><ellipse cx="208" cy="303" rx="26" ry="2.6" fill="#fff" opacity=".3"/>`;
  for(let i=0;i<16;i++){const x=214+i*13+r()*5;s+=`<rect x="${OZ_N(x)}" y="${OZ_N(307+r()*3)}" width="1.6" height="${OZ_N(8+r()*16)}" fill="${sun}" opacity="${(.12+r()*.16).toFixed(2)}"/>`}
  // filikalar (sol ön planda; uzaklaşıyor)
  const fil=(x,y,k,n)=>{let b=`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-30 6 Q0 10 30 6" stroke="#fff" stroke-opacity=".28" stroke-width="1.4" fill="none"/><path d="M-7 -3 L-20 7 M7 -3 L20 7" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/>`;
    for(let i=0;i<n;i++){const hx=-13+i*26/(n-1);b+=`<circle cx="${OZ_N(hx)}" cy="-9.5" r="2.5" fill="${I}"/><rect x="${OZ_N(hx-2.4)}" y="-8" width="4.8" height="6" rx="2" fill="${I}"/>`}
    return b+`<path d="M-23 -5 Q-21 3 -13 4.5 L13 4.5 Q21 3 23 -5z" fill="${s2}"/><path d="M-23 -5 Q-21 3 -13 4.5 L13 4.5 Q21 3 23 -5z" fill="#fff" opacity=".42"/><path d="M-23 -5 L23 -5" stroke="${I}" stroke-opacity=".5" stroke-width="1.4"/></g>`};
  s+=fil(96,340,1.3,5)+fil(236,364,1.7,6)+fil(40,368,1.2,5)+fil(404,346,1.15,5)+fil(336,326,.85,4);
  return s;
},

/* ============ 7) VEZÜV ve POMPEII, MS 79 ============ */
"vezuv-pompeii-ms-79":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}vh"><stop offset="0" stop-color="${sun}" stop-opacity=".7"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // --- şemsiye çamı biçimli kül bulutu ---
  const KX=330;
  // gövdenin ardındaki kor ışığı
  s+=`<circle cx="${KX}" cy="196" r="150" fill="url(#${uid}vh)"/>`;
  let golge="",govde="",isik="";
  // şemsiye (tabla): altta gölge, ortada gövde rengi, üstte aydınlık kabarcıklar
  for(let i=0;i<26;i++){const t=i/25,x=70+t*540,e=Math.sin(t*Math.PI),y=74-e*14+r()*8,q=20+e*16+r()*8;golge+=`<circle cx="${OZ_N(x)}" cy="${OZ_N(y+12)}" r="${OZ_N(q)}"/>`}
  for(let i=0;i<30;i++){const t=i/29,x=56+t*568,e=Math.sin(t*Math.PI),y=58-e*20+r()*8,q=22+e*20+r()*9;govde+=`<circle cx="${OZ_N(x)}" cy="${OZ_N(y)}" r="${OZ_N(q)}"/>`;
    if(i%2===0)isik+=`<circle cx="${OZ_N(x-q*.25)}" cy="${OZ_N(y-q*.3)}" r="${OZ_N(q*.62)}"/>`}
  // sütun (gövde): kraterden tablaya
  let sutunG="",sutunI="";
  for(let i=0;i<13;i++){const t=i/12,y=188-t*108,w=17+t*t*30+Math.sin(i*1.7)*3;
    sutunG+=`<circle cx="${OZ_N(KX-w*.55+Math.sin(i)*3)}" cy="${OZ_N(y)}" r="${OZ_N(11+t*10)}"/><circle cx="${OZ_N(KX+w*.6+Math.cos(i)*3)}" cy="${OZ_N(y-4)}" r="${OZ_N(11+t*11)}"/><circle cx="${KX}" cy="${OZ_N(y)}" r="${OZ_N(w*.8)}"/>`;
    sutunI+=`<circle cx="${OZ_N(KX-w*.7)}" cy="${OZ_N(y-3)}" r="${OZ_N(6+t*6)}"/>`}
  s+=`<g fill="${f2}">${golge}</g><g fill="${f1}">${govde}${sutunG}</g><g fill="${s2}" opacity=".55">${isik}${sutunI}</g>`;
  s+=`<path d="M${KX-20} 196 Q${KX-12} 150 ${KX-22} 112 M${KX+16} 196 Q${KX+24} 160 ${KX+18} 120" stroke="${sun}" stroke-opacity=".22" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  // bulutun içinde şimşek
  s+=`<path d="M398 96 L384 122 L394 124 L378 152" stroke="${sun}" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>`;
  // --- Vezüv ---
  const dag=`M0 322 Q130 306 222 246 Q276 208 304 197 L356 197 Q396 216 446 256 Q530 306 690 320 L800 324 L800 400 L0 400z`;
  s+=`<path d="${dag}" fill="${f2}"/><path d="M0 322 Q130 306 222 246 Q276 208 304 197 L330 197 L296 400 L0 400z" fill="${f1}" opacity=".55"/>`;
  s+=`<path d="M222 246 Q276 208 304 197 L356 197 Q396 216 446 256" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="2.2"/><ellipse cx="${KX}" cy="197" rx="25" ry="4.6" fill="${sun}" opacity=".95"/>`;
  // fırlayan kızgın taşlar
  for(const [x,y,q] of [[262,150,3],[244,182,2.4],[408,160,3],[430,196,2.4],[286,116,2.2],[386,128,2.2],[226,214,2],[452,226,2]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${sun}" opacity=".9"/><path d="M${x} ${y} L${OZ_N(KX+(x-KX)*.8)} ${OZ_N(y+12)}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6"/>`;
  // yamaçtan inen kül seli
  for(let i=0;i<12;i++){const t=i/11,x=372+t*96,y=212+t*56-Math.sin(t*3)*5;s+=`<circle cx="${OZ_N(x+r()*6)}" cy="${OZ_N(y-4)}" r="${OZ_N(8+t*8+r()*4)}" fill="#fff" opacity="${(.24-t*.1).toFixed(2)}"/>`}
  // kül ve pomza yağmuru
  for(let i=0;i<80;i++){const x=r()*800,y=100+r()*240;s+=`<rect x="${OZ_N(x)}" y="${OZ_N(y)}" width="${OZ_N(1.2+r()*1.6)}" height="${OZ_N(2+r()*5)}" fill="${I}" opacity="${(.2+r()*.3).toFixed(2)}"/>`}
  // ova
  s+=`<path d="M0 332 Q400 316 800 334 L800 400 L0 400z" fill="${f2}"/><path d="M0 332 Q400 316 800 334 L800 400 L0 400z" fill="${I}" opacity=".3"/>`;

  // --- Pompeii: tapınak sütunları, evler ---
  // tapınak (solda)
  s+=`<rect x="44" y="266" width="180" height="110" fill="${I}"/>`;
  s+=`<path d="M30 254 L133 212 L236 254z" fill="${sun}" opacity=".92"/><path d="M58 248 L133 220 L208 248z" fill="${f1}" opacity=".55"/><rect x="34" y="254" width="198" height="14" fill="${sun}"/><path d="M34 261 L232 261" stroke="${f1}" stroke-opacity=".5" stroke-width="1.6"/>`;
  for(const x of [50,91,132,173,214]){
    s+=`<rect x="${x-9}" y="274" width="18" height="98" fill="${sun}"/><rect x="${x-12}" y="268" width="24" height="7" rx="1.5" fill="${sun}"/><rect x="${x-11.5}" y="369" width="23" height="6" fill="${sun}"/>`;
    s+=`<path d="M${x-3.5} 277 L${x-3.5} 368 M${x+2.5} 277 L${x+2.5} 368" stroke="${f1}" stroke-opacity=".5" stroke-width="1.6"/><rect x="${x+4}" y="275" width="5" height="94" fill="${f1}" opacity=".3"/>`}
  s+=`<rect x="26" y="375" width="214" height="12" fill="${s2}"/><rect x="26" y="375" width="214" height="3" fill="${sun}" opacity=".6"/>`;
  // evler: kiremit çatılar
  s+=`<g fill="${I}"><rect x="258" y="322" width="96" height="66"/><rect x="352" y="340" width="110" height="48"/><path d="M456 356 L800 364 L800 390 L456 390z"/></g>`;
  s+=`<path d="M250 324 L306 294 L362 324z" fill="${f1}"/><path d="M250 324 L306 294 L362 324" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="2"/><path d="M346 342 L468 332 L468 344 L346 352z" fill="${f1}"/><path d="M346 342 L468 332" stroke="${sun}" stroke-opacity=".55" stroke-width="2"/>`;
  for(let i=1;i<8;i++)s+=`<path d="M${306-i*7} ${OZ_N(294+i*3.75)} L${306-i*7} 324 M${306+i*7} ${OZ_N(294+i*3.75)} L${306+i*7} 324" stroke="${I}" stroke-opacity=".35" stroke-width="1.4"/>`;
  s+=`<g fill="${sun}" opacity=".6"><rect x="276" y="340" width="9" height="13"/><rect x="322" y="340" width="9" height="13"/><rect x="376" y="358" width="8" height="10"/><rect x="426" y="358" width="8" height="10"/></g><path d="M298 388 L298 358 Q306 350 314 358 L314 388z" fill="${sun}" opacity=".35"/>`;
  // forumdan iki sütun (evlerin önünde)
  for(const [x,h] of [[398,84],[438,66]])s+=`<rect x="${x-6}" y="${388-h}" width="12" height="${h}" fill="${sun}" opacity=".92"/><rect x="${x-8.5}" y="${384-h}" width="17" height="5" rx="1" fill="${sun}"/><path d="M${x-2} ${392-h} L${x-2} 386 M${x+2.5} ${392-h} L${x+2.5} 386" stroke="${f1}" stroke-opacity=".5" stroke-width="1.3"/>`;
  s+=`<path d="M456 356 L800 364" stroke="${sun}" stroke-opacity=".25" stroke-width="1.6"/>`;
  return s;
},

/* ============ 8) SAMSUN'A ÇIKIŞ, 1919 (insan figürü YOK) ============ */
"mustafa-kemal-samsuna-cikis-1919":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}sh"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".4" stop-color="${sun}" stop-opacity=".28"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  const GX=438,UF=240;
  // doğan güneş + ışınlar
  s+=`<circle cx="${GX}" cy="${UF}" r="300" fill="url(#${uid}sh)"/>`;
  for(let i=0;i<11;i++){const a=(-168+i*15.6)*Math.PI/180,b=a+.07;s+=`<path d="M${GX} ${UF} L${OZ_N(GX+Math.cos(a)*520)} ${OZ_N(UF+Math.sin(a)*520)} L${OZ_N(GX+Math.cos(b)*520)} ${OZ_N(UF+Math.sin(b)*520)}z" fill="${sun}" opacity=".07"/>`}
  s+=`<circle cx="${GX}" cy="${UF}" r="56" fill="${sun}" opacity=".96"/>`;
  // şafak bulutları
  for(const [x,y,w] of [[560,150,150],[640,172,90],[120,120,130],[230,146,80],[690,96,110]])s+=`<rect x="${x-w/2}" y="${y}" width="${w}" height="7" rx="3.5" fill="${sun}" opacity=".2"/><rect x="${OZ_N(x-w*.3)}" y="${y+10}" width="${OZ_N(w*.5)}" height="5" rx="2.5" fill="${sun}" opacity=".13"/>`;
  // martılar
  for(const [x,y,k] of [[150,84,1.3],[196,104,1],[610,60,1.2],[664,82,.9],[556,104,.8]])s+=`<path d="M${x} ${y} q${5*k} ${-6*k} ${10*k} 0 q${5*k} ${-6*k} ${10*k} 0" stroke="${sun}" stroke-opacity=".8" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  // Karadeniz
  s+=`<rect y="${UF}" width="800" height="160" fill="${f1}"/><rect y="${UF}" width="800" height="160" fill="${sun}" opacity=".15"/><rect y="${UF}" width="800" height="5" fill="${sun}" opacity=".3"/>`;
  for(let i=0;i<7;i++){const w=118-i*13;s+=`<rect x="${OZ_N(GX-w/2+(r()-.5)*14)}" y="${246+i*7.5}" width="${w}" height="2.4" rx="1.2" fill="${sun}" opacity="${(.7-i*.09).toFixed(2)}"/>`}
  for(let i=0;i<34;i++){const y=256+r()*126,x=r()*800,k=.8+(y-256)/126*.8;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q${OZ_N(8*k)} ${OZ_N(-4*k)} ${OZ_N(16*k)} 0 q${OZ_N(8*k)} ${OZ_N(4*k)} ${OZ_N(16*k)} 0" stroke="${sun}" stroke-opacity="${(.16+r()*.2).toFixed(2)}" stroke-width="2" fill="none" stroke-linecap="round"/>`}
  // --- Samsun kıyısı: tepeler, kasaba ---
  s+=`<path d="M0 170 Q70 142 150 168 Q230 190 290 226 Q318 238 350 ${UF} L0 ${UF}z" fill="${f2}"/><path d="M0 170 Q70 142 150 168 Q230 190 290 226 Q318 238 350 ${UF}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/>`;
  s+=`<path d="M0 208 Q60 190 126 208 Q200 228 252 256 L270 268 L0 300z" fill="${I}"/>`;
  let kasaba="",pencere="";
  for(const [x,y,w,h] of [[14,206,26,24],[46,212,20,20],[72,204,28,28],[106,216,22,22],[134,222,26,24],[166,232,20,20],[192,240,24,20],[222,250,18,16]]){
    kasaba+=`<rect x="${x}" y="${y-h}" width="${w}" height="${h+8}"/><path d="M${x-3} ${y-h} L${x+w/2} ${y-h-9} L${x+w+3} ${y-h}z"/>`;
    pencere+=`<rect x="${x+5}" y="${OZ_N(y-h*.62)}" width="4" height="5.5"/>`;if(w>22)pencere+=`<rect x="${x+w-9}" y="${OZ_N(y-h*.62)}" width="4" height="5.5"/>`}
  s+=`<g fill="${I}">${kasaba}</g><g fill="${sun}" opacity=".7">${pencere}</g>`;
  for(const [x,y,h] of [[60,196,30],[124,206,26],[182,224,22]])s+=`<path d="M${x} ${y} q-5 ${-h*.6} 0 ${-h} q5 ${h*.4} 0 ${h}z" fill="${I}"/>`;
  // --- Bandırma Vapuru: tek bacalı, iki direkli küçük posta vapuru; pruva kıyıya dönük ---
  const VX=292,VY=268,VK=1.1;
  // duman (arkaya, sağa savrulur)
  for(let i=0;i<9;i++)s+=`<circle cx="${OZ_N(VX+(122+i*17+r()*6)*VK)}" cy="${OZ_N(VY-(84+i*8.5+r()*5)*VK)}" r="${OZ_N((6+i*3.1)*VK)}" fill="${I}" opacity="${(.55-i*.05).toFixed(2)}"/>`;
  let v=`<g transform="translate(${VX} ${VY}) scale(${VK})"><g fill="${I}">`;
  v+=`<path d="M-5 -28 L7 0 L190 0 Q203 -8 209 -27 L170 -19 L60 -19 L22 -22z"/><rect x="72" y="-32" width="80" height="14"/><rect x="80" y="-45" width="26" height="14"/><rect x="77" y="-48" width="32" height="3.4"/>`;
  v+=`<path d="M113 -32 L115 -82 L127 -82 L129 -32z"/><path d="M139 -32 L139 -42 Q139 -47 145 -47 L145 -40 L143 -40 L143 -32z"/><path d="M153 -30 Q161 -24 171 -30z"/>`;
  v+=`<rect x="42.6" y="-104" width="2.8" height="84"/><rect x="170.6" y="-94" width="2.8" height="76"/></g>`;
  v+=`<g stroke="${I}" fill="none" stroke-linecap="round"><path d="M44 -44 L70 -30 M172 -74 L198 -85 M206 -27 L210 -50" stroke-width="2.2"/><path d="M44 -104 L-4 -28 M44 -104 L113 -80 M172 -94 L127 -80 M172 -94 L208 -28 M44 -78 L78 -46 M152 -36 L152 -30 M170 -36 L170 -30" stroke-width=".9" stroke-opacity=".75"/></g>`;
  v+=`<path d="M210 -50 l15 3.4 l-15 5.6z" fill="${sun}" opacity=".9"/><rect x="114.6" y="-73" width="12.8" height="6.5" fill="${sun}" opacity=".6"/><rect x="83" y="-42" width="20" height="5.5" fill="${sun}" opacity=".85"/>`;
  for(let x=77;x<148;x+=9)v+=`<rect x="${x}" y="-28" width="4" height="4.6" fill="${sun}" opacity=".85"/>`;
  for(let x=30;x<186;x+=14)v+=`<circle cx="${x}" cy="-9" r="1.6" fill="${sun}" opacity=".8"/>`;
  v+=`<path d="M-3 -24 L22 -19 L60 -16 L170 -16 L207 -23" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="1.4"/>`;
  v+=`<path d="M-16 0 Q-3 -10 12 0 Q28 5 52 1 L52 4.5 L-16 4.5z" fill="#fff" opacity=".5"/><path d="M52 3 L214 3" stroke="${sun}" stroke-opacity=".4" stroke-width="2"/><path d="M196 4 Q230 8 262 4 M206 9 Q236 12 258 9" stroke="#fff" stroke-opacity=".3" stroke-width="1.5" fill="none"/></g>`;
  s+=v;
  // --- ön plan: kıyı ve ahşap iskele ---
  s+=`<path d="M0 292 Q90 280 170 290 Q214 298 226 312 Q180 330 140 352 Q104 374 96 390 L0 390z" fill="${I}"/>`;
  s+=`<g fill="${I}"><rect x="150" y="304" width="214" height="6.5"/>`;
  for(let x=200;x<364;x+=27)s+=`<rect x="${x}" y="308" width="4.6" height="${OZ_N(26+(x-200)*.06)}"/>`;
  s+=`<rect x="357" y="286" width="4.4" height="20"/><rect x="330" y="298" width="5" height="7" rx="1.5"/><rect x="250" y="298" width="5" height="7" rx="1.5"/><rect x="282" y="286" width="4.4" height="20"/></g>`;
  s+=`<g stroke="${I}" stroke-width="1.6" fill="none"><path d="M200 318 L227 332 M227 318 L254 332 M254 319 L281 334 M281 320 L308 335 M308 321 L335 337 M335 322 L362 338"/></g>`;
  s+=`<path d="M150 304 L364 304" stroke="${sun}" stroke-opacity=".55" stroke-width="1.6"/><circle cx="359" cy="284" r="3.6" fill="${sun}"/><circle cx="359" cy="284" r="11" fill="${sun}" opacity=".2"/><circle cx="284" cy="284" r="3.2" fill="${sun}" opacity=".9"/><circle cx="284" cy="284" r="10" fill="${sun}" opacity=".16"/>`;
  // iskeleye bağlı sandal
  s+=`<path d="M236 344 Q238 352 248 353 L282 353 Q292 352 296 343z" fill="${I}"/><path d="M236 344 L296 343" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/><path d="M252 334 L254 308" stroke="${I}" stroke-width="1.2"/><path d="M228 357 Q266 362 304 356" stroke="#fff" stroke-opacity=".3" stroke-width="1.5" fill="none"/>`;
  return s;
},

/* ============ 9) BÜYÜK PİRAMİT, MÖ 2560 ============ */
"buyuk-piramit-yapimi-mo-2560":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}ph"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><clipPath id="${uid}pc"><path d="M118 310 L289 124 L411 124 L582 310z"/></clipPath></defs>`;
  // çöl güneşi (sağ üstte)
  s+=`<circle cx="650" cy="100" r="180" fill="url(#${uid}ph)"/><circle cx="650" cy="100" r="40" fill="${sun}" opacity=".94"/>`;
  // uzak kum tepeleri + çöl
  s+=`<path d="M0 300 Q120 280 250 296 Q420 276 560 292 Q690 274 800 290 L800 400 L0 400z" fill="${f1}" opacity=".7"/>`;
  s+=`<rect y="306" width="800" height="94" fill="${f1}"/><rect y="306" width="800" height="94" fill="${sun}" opacity=".16"/>`;
  // --- yapım hâlindeki piramit ---
  s+=`<path d="M118 310 L289 124 L411 124 L582 310z" fill="${s2}"/><path d="M118 310 L289 124 L411 124 L582 310z" fill="${sun}" opacity=".62"/>`;
  s+=`<path d="M396 124 L411 124 L582 310 L484 310z" fill="${f1}" opacity=".6"/>`;
  let sira=`<g clip-path="url(#${uid}pc)" stroke="${f2}" fill="none">`;
  for(let y=135;y<310;y+=11){sira+=`<path d="M100 ${y} L600 ${y}" stroke-opacity=".38" stroke-width="1.3"/>`;
    for(let x=120+((y/11|0)%2)*9;x<590;x+=18)if(r()<.6)sira+=`<path d="M${x} ${y} L${x} ${y+11}" stroke-opacity=".2" stroke-width="1.1"/>`}
  s+=sira+`</g>`;
  // tamamlanmamış tepe: basamak basamak bloklar + kaldıraç sehpası
  for(const [x,w,h] of [[292,30,11],[322,22,22],[344,26,11],[370,18,22],[388,20,11],[322,18,33]])s+=`<rect x="${x}" y="${124-h}" width="${w}" height="${h}" fill="${s2}"/><rect x="${x}" y="${124-h}" width="${w}" height="${h}" fill="${sun}" opacity=".62"/><rect x="${x}" y="${124-h}" width="${w}" height="${h}" fill="none" stroke="${f2}" stroke-opacity=".45" stroke-width="1.2"/>`;
  s+=`<path d="M352 113 L360 84 L368 113 M360 84 L360 100" stroke="${I}" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="355" y="100" width="10" height="8" fill="${sun}" stroke="${I}" stroke-width="1.2"/>`;
  s+=ozKisi(302,113,12,I,1)+ozKisi(382,113,12,I,-1)+ozKisi(400,113,12,I,1)+ozKisi(346,113,11,I,2);
  // --- rampa (soldan yükselir) ---
  const RY=x=>310-(x+10)*.4915;
  s+=`<path d="M-10 310 L226 ${OZ_N(RY(226))} L262 310z" fill="${f1}"/><path d="M-10 310 L226 ${OZ_N(RY(226))} L262 310z" fill="${I}" opacity=".3"/><path d="M226 ${OZ_N(RY(226))} L262 310" stroke="${I}" stroke-opacity=".35" stroke-width="2"/>`;
  s+=`<path d="M-10 310 L226 ${OZ_N(RY(226))}" stroke="${sun}" stroke-opacity=".7" stroke-width="3"/>`;
  for(let i=1;i<5;i++)s+=`<path d="M${40+i*38} 310 L${40+i*38} ${OZ_N(RY(40+i*38)+4)}" stroke="${I}" stroke-opacity=".22" stroke-width="1.4"/>`;
  s+=`<path d="M30 310 L226 ${OZ_N(RY(226)+22)} M90 310 L226 ${OZ_N(RY(226)+46)}" stroke="${I}" stroke-opacity=".2" stroke-width="1.4"/>`;
  // kızakla blok çeken işçiler
  const ekip=(n)=>{let e=`<path d="M-24 -1 L18 -1 Q25 -1 27 -7" stroke="${I}" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-18" y="-24" width="32" height="21" fill="${sun}" stroke="${I}" stroke-width="1.8"/><path d="M-18 -13 L14 -13" stroke="${I}" stroke-opacity=".3" stroke-width="1.2"/>`;
    e+=`<path d="M16 -8 L${40+n*10} -11" stroke="${I}" stroke-width="1.5"/>`;
    for(let i=0;i<n;i++)e+=ozKisi(38+i*10,0,15,I,5);
    return e+ozKisi(-30,0,15,I,4)};
  s+=`<g transform="translate(124 ${OZ_N(RY(124)-1.5)}) rotate(-26.2)">${ekip(7)}</g>`;
  s+=`<g transform="translate(226 344) scale(-1 1)">${ekip(6)}</g>`; // "MÖ 2560" sitede x≈270-330'dan başlar: zemin ekibi x<260
  s+=`<path d="M118 348 L250 348" stroke="${I}" stroke-opacity=".25" stroke-width="2" stroke-dasharray="10 6"/>`;
  // --- Nil kıyısı: su, taş yüklü tekne, palmiyeler ---
  s+=`<path d="M0 368 Q200 358 420 364 Q620 370 800 360 L800 400 L0 400z" fill="${f2}"/><path d="M0 368 Q200 358 420 364 Q620 370 800 360" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/>`;
  for(let i=0;i<9;i++){const x=20+r()*760,y=372+r()*8;s+=`<rect x="${OZ_N(x)}" y="${OZ_N(y)}" width="${OZ_N(18+r()*22)}" height="1.6" rx=".8" fill="${sun}" opacity=".3"/>`}
  s+=`<g transform="translate(190 378)"><path d="M-52 -12 Q-46 -4 -34 2 L34 2 Q46 -4 54 -16 Q44 -8 34 -7 L-34 -7 Q-44 -8 -52 -12z" fill="${I}"/><rect x="-14" y="-21" width="26" height="15" fill="${sun}" stroke="${I}" stroke-width="1.6"/><path d="M40 -8 L50 6" stroke="${I}" stroke-width="2.2"/></g>`;
  const palmiye=(x,y,h,e)=>{const tx=x+e,ty=y-h;let p=`<path d="M${x} ${y} Q${x+e*.2} ${OZ_N(y-h*.5)} ${tx} ${ty}" stroke="${I}" stroke-width="${OZ_N(3+h*.03)}" fill="none" stroke-linecap="round"/>`;
    for(const [dx,dy] of [[-34,-4],[-26,-22],[-8,-32],[14,-30],[30,-18],[36,2],[-30,12],[24,14]]){const q=h/110;p+=`<path d="M${tx} ${ty} Q${OZ_N(tx+dx*.6*q)} ${OZ_N(ty+dy*q-10*q)} ${OZ_N(tx+dx*q)} ${OZ_N(ty+dy*q+8*q)}" stroke="${I}" stroke-width="${OZ_N(4*q+1)}" fill="none" stroke-linecap="round"/>`}
    return p+`<circle cx="${tx}" cy="${ty}" r="${OZ_N(h*.04+1.5)}" fill="${I}"/>`};
  s+=palmiye(30,372,128,10)+palmiye(72,374,92,-8)+palmiye(112,376,62,7); // uzun yıl yazısı (MÖ 2560) x≈410'dan başlar: sağda palmiye yok
  return s;
},

/* ============ 10) CENGİZ HAN KURULTAYI, 1206 ============ */
"cengiz-han-kurultay-1206":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}kh"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // bozkır güneşi (sağ üstte)
  s+=`<circle cx="646" cy="112" r="190" fill="url(#${uid}kh)"/><circle cx="646" cy="112" r="40" fill="${sun}" opacity=".93"/>`;
  // uzak dağlar + Onon ırmağı
  s+=`<path d="M0 240 L64 206 L120 228 L204 188 L282 230 L372 204 L462 234 L556 198 L648 230 L728 208 L800 228 L800 270 L0 270z" fill="${f1}" opacity=".75"/>`;
  s+=`<rect y="252" width="800" height="150" fill="${f2}"/><rect y="252" width="800" height="150" fill="${s2}" opacity=".22"/>`;
  s+=`<path d="M800 262 Q730 254 668 264 Q610 274 548 266 Q500 260 470 266" stroke="${sun}" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M0 300 Q200 280 420 296 Q620 310 800 292 L800 400 L0 400z" fill="${f2}"/><path d="M0 300 Q200 280 420 296 Q620 310 800 292" fill="none" stroke="${sun}" stroke-opacity=".14" stroke-width="2"/>`;
  // ot öbekleri
  for(let i=0;i<46;i++){const x=r()*800,y=300+r()*82,k=.7+r()*.8;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} l${OZ_N(-3*k)} ${OZ_N(-7*k)} M${OZ_N(x+3)} ${OZ_N(y)} l${OZ_N(1*k)} ${OZ_N(-9*k)} M${OZ_N(x+6)} ${OZ_N(y)} l${OZ_N(4*k)} ${OZ_N(-6*k)}" stroke="${sun}" stroke-opacity=".16" stroke-width="1.4" stroke-linecap="round" fill="none"/>`}
  // ufuktan kurultaya gelen atlılar (uzakta, küçük)
  for(let i=0;i<7;i++)s+=ozAtli(590+i*29+r()*8,257+r()*4,.26,P,i%2===0);
  // arkadaki çadırlar
  s+=ozOtag(92,278,.5,P)+ozOtag(548,264,.36,P)+ozOtag(470,270,.28,P);
  // --- büyük ak otağ ---
  s+=`<path d="M286 188 Q292 168 284 150 Q278 134 290 116" stroke="#fff" stroke-opacity=".22" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s+=ozOtag(286,340,1.04,P);
  // kapının iki yanında küçük tuğlar
  for(const x of [234,338])s+=`<rect x="${x-1.4}" y="252" width="2.8" height="90" fill="${I}"/><path d="M${x} 252 l3.6 9 l-7.2 0z" fill="${I}"/><path d="M${x-3} 262 q-2 14 -5 24 M${x} 262 q0 16 1 26 M${x+3} 262 q3 14 6 22" stroke="${I}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  // --- dokuz kuyruklu ak tuğ ---
  const TX=452;
  s+=`<path d="M${TX-22} 348 L${TX-12} 334 L${TX+12} 334 L${TX+22} 348z" fill="${I}"/><rect x="${TX-2.6}" y="118" width="5.2" height="218" fill="${sun}"/><rect x="${TX-2.6}" y="118" width="2" height="218" fill="${f1}" opacity=".4"/>`;
  s+=`<path d="M${TX} 78 L${TX-5} 104 L${TX+5} 104z" fill="${sun}"/><path d="M${TX-15} 88 Q${TX-15} 108 ${TX} 110 Q${TX+15} 108 ${TX+15} 88 L${TX+10.5} 90 Q${TX+10} 103 ${TX} 104 Q${TX-10} 103 ${TX-10.5} 90z" fill="${sun}"/><rect x="${TX-7}" y="108" width="14" height="5" rx="2" fill="${sun}"/>`;
  for(let i=0;i<9;i++){const x=TX-20+i*5,e=6+i*1.6,u=176+((i*5)%3)*7+(i%2)*4;
    s+=`<path d="M${x} 126 Q${OZ_N(x+e*.2)} ${OZ_N(126+(u-126)*.55)} ${OZ_N(x+e)} ${u}" stroke="${sun}" stroke-opacity="${i%2?.8:.98}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`}
  s+=`<ellipse cx="${TX}" cy="123" rx="24" ry="5.6" fill="${sun}"/><ellipse cx="${TX}" cy="123" rx="24" ry="5.6" fill="none" stroke="${f1}" stroke-opacity=".6" stroke-width="1.6"/>`;
  // --- ön planda atlılar (sol): otağa dönük ---
  s+=ozAtli(216,366,1.0,P,true)+ozAtli(64,372,1.3,P,true)+ozAtli(146,380,1.42,P,false);
  return s;
},

/* ============ 11) HARF DEVRİMİ ve MİLLET MEKTEPLERİ, 1929 (insan figürü YOK) ============ */
"harf-devrimi-millet-mektepleri-1929":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}hh"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset=".35" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // akşam: kasaba evleri (pencereleri ışıklı)
  const ev=(x,w,h,b)=>{let e=`<rect x="${x}" y="${b-h}" width="${w}" height="${h+2}" fill="${I}"/><path d="M${x-5} ${b-h} L${x+w/2} ${OZ_N(b-h-w*.3)} L${x+w+5} ${b-h}z" fill="${I}"/>`;
    for(let k=0;k<Math.floor(w/26);k++)e+=`<rect x="${OZ_N(x+10+k*24)}" y="${OZ_N(b-h*.62)}" width="7" height="10" fill="${sun}" opacity=".55"/>`;return e};
  s+=`<path d="M0 250 Q200 226 400 244 Q620 230 800 248 L800 280 L0 280z" fill="${f1}" opacity=".6"/>`;
  s+=ev(-12,84,52,274)+ev(84,62,66,274)+ev(486,60,40,272)+ev(586,92,58,272)+ev(700,58,38,272)+ev(752,70,50,272);
  s+=`<path d="M660 272 q-7 -34 0 -62 q7 28 0 62z M458 272 q-6 -26 0 -46 q6 20 0 46z" fill="${I}"/>`;
  // meydan
  s+=`<rect y="270" width="800" height="130" fill="${f2}"/><path d="M0 270 L800 270" stroke="${sun}" stroke-opacity=".18" stroke-width="2"/>`;
  // --- dalına fener asılı ağaç (sağ üst) ---
  s+=`<path d="M566 272 Q560 220 568 176 Q572 150 562 120 M567 190 Q530 168 498 166 M566 150 Q590 130 612 126" stroke="${I}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  for(const [x,y,q] of [[560,96,40],[606,104,34],[520,116,30],[640,134,26],[584,66,30],[488,146,22],[540,74,24]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${I}"/>`;
  s+=`<circle cx="500" cy="196" r="130" fill="url(#${uid}hh)"/><ellipse cx="430" cy="318" rx="250" ry="44" fill="${sun}" opacity=".1"/>`;
  s+=`<path d="M500 166 L500 180" stroke="${I}" stroke-width="1.8"/><path d="M493 181 L507 181 L505 186 L495 186z M494 207 L506 207 L508 212 L492 212z" fill="${I}"/><path d="M495 186 L505 186 L507 207 L493 207z" fill="${sun}"/><path d="M495 186 L493 207 M505 186 L507 207" stroke="${I}" stroke-width="1.4"/><path d="M496 180 Q500 172 504 180" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  // --- kara tahta (sehpa üstünde) ---
  s+=`<g stroke="${I}" stroke-width="8" stroke-linecap="round"><path d="M196 262 L172 334 M404 262 L428 334 M300 262 L300 316"/></g><g stroke="${f1}" stroke-width="3" stroke-linecap="round"><path d="M195 264 L173 330 M405 264 L427 330"/></g>`;
  s+=`<rect x="156" y="84" width="288" height="182" rx="4" fill="${f1}"/><rect x="156" y="84" width="288" height="182" rx="4" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/><rect x="167" y="95" width="266" height="160" fill="${I}"/>`;
  s+=`<path d="M186 120 Q260 112 330 122 M250 236 Q330 230 410 240" stroke="#fff" stroke-opacity=".06" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s+=`<text x="300" y="186" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="86" letter-spacing="10" fill="${sun}">A B C</text>`;
  s+=`<text x="300" y="234" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="31" letter-spacing="5" fill="${sun}" opacity=".85">Ç Ğ İ Ö Ş Ü</text>`;
  s+=`<path d="M196 200 L404 200" stroke="${sun}" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="1 0"/>`;
  s+=`<rect x="150" y="266" width="300" height="7" rx="2" fill="${f1}"/><rect x="150" y="266" width="300" height="2" fill="${sun}" opacity=".45"/><rect x="214" y="262" width="16" height="4" rx="1" fill="${sun}"/><rect x="240" y="262.6" width="9" height="3.4" rx="1" fill="${sun}" opacity=".8"/><rect x="372" y="259" width="26" height="7" rx="1.5" fill="${s2}"/>`;
  // --- sıralar ve açık defterler ---
  const sira=(x,y,k)=>{let d=`<g transform="translate(${x} ${y}) scale(${k})">`;
    d+=`<rect x="2" y="26" width="9" height="44" fill="${I}"/><rect x="109" y="26" width="9" height="44" fill="${I}"/><rect x="-4" y="26" width="128" height="13" fill="${I}"/>`;
    d+=`<path d="M10 0 L110 0 L124 27 L-4 27z" fill="${f1}"/><path d="M10 0 L110 0 L124 27 L-4 27z" fill="${s2}" opacity=".35"/><path d="M10 0 L110 0" stroke="${sun}" stroke-opacity=".6" stroke-width="1.8"/><path d="M-4 27 L124 27" stroke="${sun}" stroke-opacity=".35" stroke-width="2"/>`;
    // açık defter + kalem + hokka
    d+=`<path d="M30 5 L59 5 L59 22 L24 22z" fill="${sun}"/><path d="M61 5 L90 5 L96 22 L61 22z" fill="${sun}" opacity=".93"/><path d="M60 4 L60 23" stroke="${f1}" stroke-width="1.6"/>`;
    d+=`<g stroke="${I}" stroke-opacity=".4" stroke-width="1.1"><path d="M32 9.5 L56 9.5 M30.5 13.5 L56 13.5 M29 17.5 L50 17.5 M64 9.5 L88 9.5 M64 13.5 L90 13.5 M64 17.5 L84 17.5"/></g>`;
    d+=`<path d="M98 16 L112 7" stroke="${I}" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="9" r="4.4" fill="${I}"/><circle cx="16" cy="9" r="1.8" fill="${sun}" opacity=".6"/>`;
    return d+`</g>`};
  s+=sira(96,306,.74)+sira(258,306,.74);
  s+=sira(22,336,1)+sira(176,340,1)+sira(330,336,1);
  return s;
},

/* ============ 12) İSTANBUL DEPREMİ (KIYÂMET-İ SUĞRÂ), 1509 ============ */
"istanbul-depremi-kiyamet-i-sugra-1509":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}dh"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // toz perdesi ardında soluk güneş
  s+=`<circle cx="650" cy="104" r="170" fill="url(#${uid}dh)"/><circle cx="650" cy="104" r="36" fill="${sun}" opacity=".7"/>`;
  s+=`<rect y="150" width="800" height="130" fill="${s2}" opacity=".22"/>`;
  // kaçışan kuşlar
  for(const [x,y,k] of [[90,70,1.2],[130,92,.9],[176,60,1],[60,116,.8],[236,96,.8],[520,56,.9],[474,84,.7]])s+=`<path d="M${x} ${y} q${4*k} ${-6*k} ${9*k} 0 q${4*k} ${-6*k} ${9*k} 0" stroke="${I}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // uzak siluet: tepeler, kubbeler, minareler
  let uzak=`<path d="M0 232 Q90 206 190 222 Q300 196 420 216 Q540 192 660 214 Q740 202 800 218 L800 272 L0 272z"/>`;
  for(const [x,y,q] of [[120,214,15],[470,208,18],[610,206,13],[730,210,11]])uzak+=`<path d="M${x-q} ${y+4} A${q} ${q*.9} 0 0 1 ${x+q} ${y+4}z"/><rect x="${x-q-9}" y="${y-q*1.6}" width="3" height="${q*2}"/><rect x="${x+q+6}" y="${y-q*1.4}" width="3" height="${q*1.8}"/>`;
  s+=`<g fill="${f1}" opacity=".8">${uzak}</g>`;
  // toz bulutları (siluetin ardında yükselir)
  const toz=(x,y,n,q,op)=>{let t="";for(let i=0;i<n;i++)t+=`<circle cx="${OZ_N(x+(r()-.5)*q*3)}" cy="${OZ_N(y-r()*q*1.6)}" r="${OZ_N(q*(.6+r()*.7))}" fill="#fff" opacity="${(op*(.5+r()*.6)).toFixed(2)}"/>`;return t};
  s+=toz(440,236,9,26,.13)+toz(84,240,7,22,.12)+toz(640,246,6,18,.08);
  const YER=270;
  // --- surlar ve çatlayan kule (solda) ---
  let g=`<rect x="0" y="232" width="150" height="40"/>`;
  for(let x=2;x<150;x+=13)g+=`<rect x="${x}" y="225" width="7.5" height="8"/>`;
  g+=`<path d="M54 272 L56 196 L68 204 L74 188 L84 200 L92 184 L104 198 L106 272z"/>`;
  // devrilen kule başlığı ve düşen taşlar
  g+=`<g transform="translate(118 168) rotate(34)"><rect x="-22" y="-12" width="44" height="22"/><rect x="-22" y="-20" width="9" height="9"/><rect x="-5" y="-20" width="9" height="9"/><rect x="13" y="-20" width="9" height="9"/></g>`;
  for(const [x,y,w,a] of [[112,208,9,20],[134,226,7,50],[98,160,6,10],[146,196,6,70],[124,246,8,30]])g+=`<rect x="${x}" y="${y}" width="${w}" height="${OZ_N(w*.8)}" transform="rotate(${a} ${x} ${y})"/>`;
  // --- evler (biri yana yatmış) ---
  g+=`<rect x="154" y="238" width="34" height="34"/><path d="M150 238 L171 224 L192 238z"/><g transform="rotate(-9 214 272)"><rect x="196" y="230" width="36" height="42"/><path d="M191 230 L214 214 L237 230z"/></g>`;
  // --- büyük kubbeli yapı + iki minare (şehir siluetinin parçası) ---
  g+=`<rect x="262" y="226" width="136" height="46"/><path d="M276 228 A54 50 0 0 1 384 228z"/><rect x="286" y="212" width="88" height="16"/><path d="M262 232 A18 17 0 0 1 298 232z M362 232 A18 17 0 0 1 398 232z"/><rect x="329" y="168" width="2.4" height="12"/>`;
  // sol minare: sağlam ama eğik
  g+=`<g transform="rotate(-4 246 272)"><rect x="241.5" y="150" width="9" height="122"/><rect x="238.5" y="190" width="15" height="4.6"/><path d="M241 150 L246 124 L251 150z"/></g>`;
  // sağ minare: ortadan kırılmış, üst yarısı devriliyor
  g+=`<path d="M409.5 272 L409.5 206 L413 212 L415.5 202 L418.5 209 L418.5 272z"/>`;
  g+=`<g transform="translate(416 208) rotate(40)"><rect x="-4.5" y="-70" width="9" height="66"/><rect x="-7.5" y="-34" width="15" height="4.6"/><path d="M-5 -70 L0 -96 L5 -70z"/><path d="M-4.5 -4 L-1 -9 L1.5 -1 L4.5 -6 L4.5 -4z"/></g>`;
  for(const [x,y,w,a] of [[430,214,6,24],[442,230,5,60],[424,238,5,10],[450,250,6,40],[434,256,4.5,70],[468,176,5,30],[478,200,4,55]])g+=`<rect x="${x}" y="${y}" width="${w}" height="${OZ_N(w*.8)}" transform="rotate(${a} ${x} ${y})"/>`;
  // --- sağ taraf: sade siluet (yıl yazısının üstünde kalır) ---
  g+=`<rect x="470" y="244" width="330" height="28"/>`;
  for(let x=474;x<800;x+=13)g+=`<rect x="${x}" y="238" width="7.5" height="7"/>`;
  g+=`<rect x="520" y="226" width="30" height="46"/><path d="M516 226 L535 214 L554 226z"/><g transform="rotate(5 598 272)"><rect x="580" y="222" width="34" height="50"/><path d="M576 222 L597 208 L618 222z"/></g>`;
  g+=`<path d="M640 240 A22 20 0 0 1 684 240z"/><rect x="636" y="238" width="52" height="34"/>`;
  g+=`<g transform="rotate(3 730 272)"><rect x="716" y="186" width="28" height="86"/><path d="M712 186 L730 156 L748 186z"/><rect x="713" y="196" width="34" height="4"/></g>`;
  s+=`<g fill="${I}">${g}</g>`;
  // pencereler ve yangın ışıkları
  s+=`<g fill="${sun}" opacity=".6"><rect x="296" y="244" width="6" height="11" rx="3"/><rect x="316" y="244" width="6" height="11" rx="3"/><rect x="338" y="244" width="6" height="11" rx="3"/><rect x="358" y="244" width="6" height="11" rx="3"/><rect x="727" y="212" width="5" height="9" rx="2.5"/><rect x="164" y="250" width="6" height="8"/></g>`;
  for(const [x,y] of [[172,238],[536,226]])s+=`<circle cx="${x}" cy="${y-6}" r="24" fill="url(#${uid}dh)"/><path d="M${x-7} ${y} Q${x-9} ${y-10} ${x-3} ${y-16} Q${x-2} ${y-9} ${x+1} ${y-12} Q${x+2} ${y-20} ${x+6} ${y-24} Q${x+11} ${y-10} ${x+7} ${y}z" fill="${sun}" opacity=".95"/>`;
  for(let i=0;i<5;i++)s+=`<circle cx="${OZ_N(176+i*7)}" cy="${OZ_N(206-i*15)}" r="${OZ_N(7+i*3.6)}" fill="${I}" opacity="${(.4-i*.07).toFixed(2)}"/>`;
  // sarsıntı çizgileri
  s+=`<g stroke="#fff" stroke-opacity=".34" stroke-width="2" fill="none" stroke-linecap="round"><path d="M262 178 q-7 6 0 12 q7 6 0 12 M396 172 q7 6 0 12 q-7 6 0 12 M36 196 q-6 5 0 10 q6 5 0 10 M764 170 q6 5 0 10 q-6 5 0 10 M224 150 q-5 5 0 10 q5 5 0 10"/></g>`;
  // yıkıntının dibinde toz
  s+=toz(430,270,8,13,.3)+toz(118,270,7,12,.28)+toz(214,272,4,9,.2);
  // --- zemin ve yarık ---
  s+=`<rect y="${YER}" width="800" height="130" fill="${f2}"/><rect y="${YER}" width="800" height="5" fill="${f1}" opacity=".7"/>`;
  s+=`<g stroke="${I}" stroke-opacity=".25" stroke-width="1.6" fill="none"><path d="M0 300 L120 296 M520 306 L800 300 M0 344 L90 348 M600 350 L800 344"/></g>`;
  // oynayan zemin levhaları
  s+=`<path d="M210 ${YER} L322 ${YER} L306 292 L330 310 L300 332 L246 322z" fill="${f1}" opacity=".4"/><path d="M356 ${YER} L452 ${YER} L470 318 L372 322 L364 302z" fill="${I}" opacity=".25"/>`;
  // ana yarık (aşağıya doğru genişler)
  s+=`<path d="M338 ${YER} L346 ${YER} L334 291 L362 309 L336 331 L372 352 L346 372 L366 390 L312 390 L326 372 L300 352 L318 331 L296 311 L322 292z" fill="${I}"/>`;
  s+=`<path d="M338 ${YER} L322 292 L296 311 L318 331 L300 352 L326 372 L312 390" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round"/>`;
  // yan çatlaklar
  s+=`<g stroke="${I}" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M322 292 L286 296 L262 288 L226 300 L204 296"/><path d="M362 309 L398 304 L424 316 L458 312"/><path d="M300 352 L262 348 L232 360 L190 356 L160 366"/><path d="M296 311 L266 322 L244 318"/><path d="M372 352 L404 358 L428 352"/></g>`;
  s+=`<g stroke="${I}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M226 300 L214 314 M398 304 L406 292 M232 360 L224 374 M424 316 L432 330 M262 288 L256 278"/></g>`;
  // yere saçılmış taşlar
  for(const [x,y,w] of [[440,280,9],[456,292,6],[420,290,5],[128,282,8],[146,290,5],[104,288,6],[230,280,5]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${OZ_N(w*.7)}" fill="${I}" transform="rotate(${OZ_N(r()*40-20)} ${x} ${y})"/>`;
  return s;
},

/* ============ 13) GORDİON DÜĞÜMÜ, MÖ 333 (yüz/portre YOK: yalnız düğüm, araba ve kılıç) ============ */
"iskender-gordion-dugumu-mo333":(P,r)=>{
  /* Geniş başlıkta "MÖ 333" x≈330'dan başlar: araba + düğüm x<325, kılıç ve kale üstte; sağ alt yalnız ova ve basamak. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}gd"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // kalenin ardında alçak güneş
  s+=`<circle cx="640" cy="160" r="210" fill="url(#${uid}gd)"/><circle cx="640" cy="160" r="42" fill="${sun}" opacity=".93"/>`;
  // uzak dağlar + Frigya ovası
  s+=`<path d="M0 236 Q80 206 170 224 Q280 194 400 228 Q470 210 540 222 L800 214 L800 270 L0 270z" fill="${f1}" opacity=".6"/>`;
  s+=`<rect y="254" width="800" height="140" fill="${f1}"/><rect y="254" width="800" height="140" fill="${sun}" opacity=".1"/><rect y="254" width="800" height="24" fill="${sun}" opacity=".1"/>`;
  // tümülüsler (kral mezarları)
  for(const [x,w,h] of [[420,46,27],[486,30,15],[366,22,10]])s+=`<path d="M${x-w} 256 Q${x} ${256-h*2} ${x+w} 256z" fill="${f2}"/><path d="M${x-w} 256 Q${x} ${256-h*2} ${x+w} 256" fill="none" stroke="${sun}" stroke-opacity=".32" stroke-width="1.6"/>`;
  // Sakarya
  s+=`<path d="M800 282 Q700 272 620 284 Q530 298 440 286 Q400 281 376 288" stroke="${sun}" stroke-opacity=".24" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // Gordion kalesi: höyük + eğimli surlar + kapı kuleleri + megaronlar
  s+=`<path d="M510 258 Q548 228 596 224 L770 224 Q790 227 800 232 L800 258z" fill="${f2}"/>`;
  let k=`<path d="M574 226 L581 196 L800 196 L800 226z"/>`;
  for(let x=584;x<800;x+=11)k+=`<rect x="${x}" y="190.5" width="6" height="6"/>`;
  k+=`<path d="M600 226 L603 172 L629 172 L632 226z"/><path d="M650 226 L653 172 L679 172 L682 226z"/>`;
  for(const x of [603,613.5,624,653,663.5,674])k+=`<rect x="${x}" y="165.5" width="5" height="7"/>`;
  k+=`<path d="M694 196 L694 177 L717 160 L740 177 L740 196z"/><path d="M748 196 L748 181 L767 167 L786 181 L786 196z"/>`;
  s+=`<g fill="${I}">${k}</g><path d="M634 226 L634 206 Q641 197 648 206 L648 226z" fill="${sun}" opacity=".55"/><path d="M574 226 L581 196" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6"/>`;

  // --- tapınak sekisi (ön plan) + sütun ---
  s+=`<path d="M0 400 L0 336 L364 336 L364 350 L404 350 L404 364 L444 364 L444 378 L800 386 L800 400z" fill="${I}"/>`;
  s+=`<path d="M0 336 L364 336 L364 350 L404 350 L404 364 L444 364 L444 378" fill="none" stroke="${sun}" stroke-opacity=".34" stroke-width="2" stroke-linejoin="round"/>`;
  s+=`<path d="M8 353 L352 353" stroke="${sun}" stroke-opacity=".2" stroke-width="3.4" stroke-dasharray="11 6"/>`;
  s+=`<rect x="-8" y="0" width="40" height="326" fill="${I}"/><rect x="-10" y="322" width="48" height="14" fill="${I}"/><path d="M32 0 L32 322 L38 322 L38 336" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.8"/><path d="M4 0 L4 322 M13 0 L13 322 M22 0 L22 322" stroke="${sun}" stroke-opacity=".1" stroke-width="2"/>`;

  // --- eski öküz arabası ---
  let c=`<g transform="translate(116 336)">`;
  // ok (araba oku) + dayama çatalı
  c+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M58 -78 L196 -118" stroke-width="8.5"/><path d="M176 -110 L186 -1" stroke-width="5"/><path d="M170 -2 L202 -2" stroke-width="4.5"/></g>`;
  // boyunduruk: okun ucuna çapraz bağlı eğri kol + iki boyun halkası
  c+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M118 -176 Q146 -160 158 -112 Q168 -70 196 -52" stroke-width="11"/><path d="M116 -174 q-20 14 -8 40 M198 -54 q20 8 10 34" stroke-width="5.5"/></g>`;
  c+=`<path d="M121 -170 Q144 -156 153 -124" stroke="${sun}" stroke-opacity=".3" stroke-width="2" fill="none"/>`;
  // kasa: tahta yan + korkuluk
  c+=`<g fill="${I}"><rect x="-86" y="-110" width="160" height="46" rx="3"/><rect x="-88" y="-144" width="162" height="6.5" rx="2"/>`;
  for(const x of [-84,-52,-20,12,44,66])c+=`<rect x="${x}" y="-140" width="5.5" height="32"/>`;
  c+=`</g><path d="M-82 -96 L70 -96 M-82 -80 L70 -80" stroke="${sun}" stroke-opacity=".16" stroke-width="2"/><path d="M-86 -110 L74 -110" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6"/>`;
  // tekerlek
  c+=`<circle cx="0" cy="-49" r="49" fill="${I}"/><circle cx="0" cy="-49" r="38.5" fill="${f1}"/><circle cx="0" cy="-49" r="38.5" fill="${sun}" opacity=".12"/>`;
  for(let i=0;i<4;i++){const a=i*Math.PI/4+.3,cx=Math.cos(a)*40,cy=Math.sin(a)*40;c+=`<line x1="${OZ_N(-cx)}" y1="${OZ_N(-49-cy)}" x2="${OZ_N(cx)}" y2="${OZ_N(-49+cy)}" stroke="${I}" stroke-width="6.5"/>`}
  c+=`<circle cx="0" cy="-49" r="11" fill="${I}"/><circle cx="0" cy="-49" r="3.6" fill="${sun}" opacity=".7"/><circle cx="0" cy="-49" r="48" fill="none" stroke="${sun}" stroke-opacity=".42" stroke-width="2"/>`;
  s+=c+`</g><ellipse cx="150" cy="338" rx="130" ry="4" fill="${sun}" opacity=".08"/>`;

  // --- DÜĞÜM: ucu görünmeyen, iç içe geçmiş kızılcık kabuğu halatlar ---
  const KX=274,KY=224;
  s+=`<circle cx="${KX}" cy="${KY}" r="78" fill="url(#${uid}gd)"/>`;
  let d=`<circle cx="${KX}" cy="${KY}" r="42" fill="${I}"/>`;
  const halka=(rx,ry,a,dx,dy)=>`<g transform="translate(${KX+dx} ${KY+dy}) rotate(${a})"><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${I}" stroke-width="11"/><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${sun}" stroke-width="6.6"/><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${I}" stroke-opacity=".42" stroke-width="6.6" stroke-dasharray="1.6 5.4"/></g>`;
  for(const [rx,ry,a,dx,dy] of [[40,15,24,0,0],[40,15,78,0,0],[39,14,132,0,0],[37,13,-16,0,2],[25,10,50,-9,-6],[25,10,-52,9,7],[22,9,102,7,-9],[16,7,8,-5,7],[13,6,-72,3,-3]])d+=halka(rx,ry,a,dx,dy);
  // oka ve boyunduruğa dolanan sargılar
  d+=`<g stroke="${sun}" stroke-width="4.4" stroke-linecap="round"><path d="M228 232 L232 245 M236 229 L240 242 M312 207 L316 220 M252 178 L262 172 M294 268 L304 262"/></g>`;
  s+=d+`<circle cx="${KX}" cy="${KY}" r="5.5" fill="${sun}" stroke="${I}" stroke-width="2.6"/>`;

  // --- havada kılıç: düğüme inmek üzere ---
  s+=`<circle cx="412" cy="150" r="104" fill="url(#${uid}gd)" opacity=".6"/>`;
  s+=`<path d="M546 112 Q502 200 388 222 M518 92 Q486 168 404 196" stroke="#fff" stroke-opacity=".13" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s+=`<g transform="translate(464 106) rotate(139.5)"><path d="M0 -6.5 Q66 -11.5 124 -7.5 L152 0 L124 7.5 Q66 11.5 0 6.5z" fill="${sun}"/><path d="M5 0 L134 0" stroke="${I}" stroke-opacity=".3" stroke-width="1.7"/>`;
  s+=`<rect x="-8" y="-25" width="10" height="50" rx="3.5" fill="${f1}" stroke="${sun}" stroke-width="1.8"/><rect x="-38" y="-6" width="31" height="12" rx="3" fill="${f1}" stroke="${sun}" stroke-width="1.8"/><path d="M-30 -6 L-30 6 M-22 -6 L-22 6 M-14 -6 L-14 6" stroke="${sun}" stroke-opacity=".6" stroke-width="1.5"/><circle cx="-44" cy="0" r="8.5" fill="${f1}" stroke="${sun}" stroke-width="1.8"/></g>`;
  // kılıç ucunda parıltı
  s+=`<path d="M350 192 L352.4 201.6 L362 204 L352.4 206.4 L350 216 L347.6 206.4 L338 204 L347.6 201.6z" fill="#fff" opacity=".75"/>`;
  return s;
},

/* ============ 14) KANUNİ ve ADALET, 1520 (insan figürü/portre YOK) ============ */
"kanuni-sultan-suleyman-adalet-1520":(P,r)=>{
  /* Saray kapısı ortada-solda, terazi sağ üstte (gökte), ferman + laleler sol ön planda; sağ alt yalnız avlu taşı. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}kg"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // kapının ardından doğan ışık
  s+=`<circle cx="330" cy="190" r="240" fill="url(#${uid}kg)"/><circle cx="330" cy="184" r="50" fill="${sun}" opacity=".92"/>`;
  // arka plan: saray mutfaklarının kubbeleri, Adalet Kulesi, serviler
  let a=`<path d="M0 252 L0 224 Q26 204 52 224 L52 216 Q76 196 100 216 L100 224 Q124 206 148 224 L148 252z"/><rect x="24" y="196" width="4" height="14"/><rect x="74" y="188" width="4" height="14"/><rect x="122" y="198" width="4" height="12"/>`;
  a+=`<rect x="505" y="140" width="32" height="112"/><path d="M500 140 L542 140 L538 130 L504 130z"/><rect x="510" y="104" width="22" height="26"/><path d="M506 104 L521 62 L536 104z"/><rect x="520.2" y="50" width="1.6" height="13"/>`;
  for(const [x,h] of [[176,70],[196,52],[468,64],[578,78],[606,56],[700,84],[726,60],[770,72]])a+=`<path d="M${x} 252 Q${x-11} ${252-h*.45} ${x} ${252-h} Q${x+11} ${252-h*.45} ${x} 252z"/>`;
  s+=`<g fill="${f2}">${a}</g><rect x="514" y="110" width="5" height="12" rx="2.5" fill="${sun}" opacity=".45"/><rect x="523" y="110" width="5" height="12" rx="2.5" fill="${sun}" opacity=".45"/>`;
  // avlu
  s+=`<rect y="288" width="800" height="112" fill="${f1}"/><rect y="288" width="800" height="112" fill="${sun}" opacity=".07"/>`;
  s+=`<path d="M312 290 L348 290 L500 386 L190 386z" fill="${sun}" opacity=".13"/>`;
  for(let i=0;i<5;i++){const y=306+i*i*3.6+i*6;s+=`<path d="M0 ${OZ_N(y)} L800 ${OZ_N(y)}" stroke="${I}" stroke-opacity=".16" stroke-width="1.4"/>`}
  // --- Orta Kapı'yı andıran saray kapısı: mazgallı sur + iki külahlı kule ---
  let w=`<rect x="-10" y="228" width="820" height="64"/><rect x="286" y="182" width="88" height="110"/>`;
  for(let x=-6;x<800;x+=16)if(x<220||x>432)w+=`<rect x="${x}" y="220" width="9.5" height="9"/>`;
  for(let x=290;x<368;x+=14.4)w+=`<rect x="${OZ_N(x)}" y="174" width="8.6" height="9"/>`;
  for(const tx of [258,402]){
    w+=`<rect x="${tx-30}" y="150" width="60" height="142"/><path d="M${tx-35} 151 L${tx+35} 151 L${tx+30} 140 L${tx-30} 140z"/>`;
    w+=`<path d="M${tx-33} 141 Q${tx-13} 109 ${tx} 72 Q${tx+13} 109 ${tx+33} 141z"/><rect x="${tx-1}" y="60" width="2" height="16"/><circle cx="${tx}" cy="60" r="2.8"/>`}
  s+=`<g fill="${I}">${w}</g>`;
  // kapı kemeri, kitabe, geniş saçak, pencereler
  s+=`<path d="M276 208 L384 208 L376 197 L284 197z" fill="${f2}"/><path d="M276 208 L384 208" stroke="${sun}" stroke-opacity=".45" stroke-width="1.8"/>`;
  s+=`<path d="M309 292 L309 250 Q330 224 351 250 L351 292z" fill="${sun}" opacity=".5"/><path d="M330 232 L330 292" stroke="${I}" stroke-opacity=".45" stroke-width="2"/><path d="M309 292 L309 250 Q330 224 351 250 L351 292" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="2"/>`;
  s+=`<rect x="307" y="213" width="46" height="9" rx="2" fill="${sun}" opacity=".7"/><path d="M312 217.5 L348 217.5" stroke="${I}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="5 2 2 2"/>`;
  for(const tx of [258,402]){
    s+=`<path d="M${tx-4.5} 198 L${tx-4.5} 184 Q${tx} 177 ${tx+4.5} 184 L${tx+4.5} 198z" fill="${sun}" opacity=".65"/><rect x="${tx-1.6}" y="238" width="3.2" height="13" rx="1.6" fill="${sun}" opacity=".35"/>`;
    s+=`<path d="M${tx-11} 152 L${tx-11} 292 M${tx+11} 152 L${tx+11} 292" stroke="${sun}" stroke-opacity=".09" stroke-width="2"/><path d="M${tx-33} 141 Q${tx-13} 109 ${tx} 72" fill="none" stroke="${sun}" stroke-opacity=".32" stroke-width="1.6"/><path d="M${tx-35} 151 L${tx+35} 151" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6"/>`}
  s+=`<path d="M-10 228.6 L226 228.6 M434 228.6 L810 228.6" stroke="${sun}" stroke-opacity=".22" stroke-width="1.6"/>`;

  // --- adalet terazisi (gökte, dengede) ---
  const TX=606,TY=96;
  s+=`<circle cx="${TX}" cy="${TY+58}" r="150" fill="url(#${uid}kg)" opacity=".7"/>`;
  let t=`<g stroke="${sun}" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="${TX}" cy="${TY-15}" r="7.5" stroke-width="3.2"/><path d="M${TX} ${TY-7} L${TX} ${TY+8}" stroke-width="4.4"/>`;
  t+=`<path d="M${TX-84} ${TY+24} Q${TX-42} ${TY+3} ${TX} ${TY+8} Q${TX+42} ${TY+3} ${TX+84} ${TY+24}" stroke-width="6"/>`;
  for(const sx of [-84,84]){const ax=TX+sx,ay=TY+24;t+=`<path d="M${ax} ${ay} L${ax-27} ${ay+80} M${ax} ${ay} L${ax} ${ay+80} M${ax} ${ay} L${ax+27} ${ay+80}" stroke-width="1.9"/>`}
  t+=`</g>`;
  for(const sx of [-84,84]){const ax=TX+sx,ay=TY+24;
    t+=`<path d="M${ax-34} ${ay+79} Q${ax} ${ay+116} ${ax+34} ${ay+79}z" fill="${sun}"/><path d="M${ax-34} ${ay+79} L${ax+34} ${ay+79}" stroke="${I}" stroke-opacity=".35" stroke-width="2.2"/><path d="M${ax-20} ${ay+92} Q${ax} ${ay+104} ${ax+20} ${ay+92}" stroke="${I}" stroke-opacity=".18" stroke-width="2" fill="none"/><circle cx="${ax}" cy="${ay}" r="4.6" fill="${sun}"/>`}
  t+=`<circle cx="${TX}" cy="${TY+8}" r="7" fill="${sun}"/><path d="M${TX-4.5} ${TY+10} L${TX} ${TY+40} L${TX+4.5} ${TY+10}z" fill="${sun}"/><circle cx="${TX}" cy="${TY+8}" r="2.6" fill="${I}" opacity=".5"/>`;
  s+=t;

  // --- ferman tomarı: tuğrayı andıran soyut kıvrımlar + satırlar ---
  s+=`<g transform="translate(106 270) rotate(-6)"><rect x="-58" y="-92" width="124" height="186" fill="${I}" opacity=".4"/>`;
  s+=`<rect x="-62" y="-98" width="124" height="186" fill="${sun}"/><rect x="-62" y="-98" width="124" height="186" fill="${s2}" opacity=".07"/>`;
  // üst ve alt merdane
  s+=`<rect x="-72" y="-112" width="144" height="18" rx="9" fill="${sun}"/><rect x="-72" y="-103" width="144" height="9" rx="4.5" fill="${f1}" opacity=".3"/><circle cx="-73" cy="-103" r="6.5" fill="${I}"/><circle cx="73" cy="-103" r="6.5" fill="${I}"/>`;
  s+=`<rect x="-68" y="82" width="136" height="16" rx="8" fill="${sun}"/><rect x="-68" y="90" width="136" height="8" rx="4" fill="${f1}" opacity=".34"/><circle cx="-69" cy="90" r="5.6" fill="${I}"/><circle cx="69" cy="90" r="5.6" fill="${I}"/>`;
  // tuğra benzeri soyut motif: üç dik çizgi + flamalar, solda iç içe iki halka, sağa uzanan kol
  s+=`<g stroke="${I}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-2 -30 L-2 -84 M10 -30 L10 -86 M22 -30 L22 -84" stroke-width="3"/><path d="M-2 -84 q-9 8 -3 18 M10 -86 q-9 8 -3 18 M22 -84 q-9 8 -3 18" stroke-width="2.2"/>`;
  s+=`<ellipse cx="-22" cy="-42" rx="27" ry="15" stroke-width="2.8"/><ellipse cx="-17" cy="-42" rx="16" ry="8.5" stroke-width="2.2"/><path d="M-40 -28 Q-6 -36 26 -30 Q44 -27 54 -38" stroke-width="3"/><path d="M22 -34 Q40 -46 54 -30" stroke-width="2.2"/></g>`;
  s+=`<circle cx="-17" cy="-42" r="2.6" fill="${s2}"/><circle cx="36" cy="-56" r="2" fill="${s2}"/><circle cx="-44" cy="-66" r="2" fill="${s2}"/>`;
  for(let i=0;i<6;i++){const y=-10+i*14;s+=`<path d="M${44-(i%2)*8} ${y+4} Q0 ${y+7} ${-46+(i%3)*5} ${y-5}" stroke="${I}" stroke-opacity=".5" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="${9+i%2*3} 4 5 4"/>`}
  s+=`</g>`;
  // --- laleler ---
  for(const [x,y,h,e] of [[198,384,44,-4],[217,386,60,3],[238,384,40,5],[260,386,54,-3],[282,384,44,4],[304,386,58,-4],[323,385,38,3],[10,386,52,4],[26,385,36,-3]])s+=ozLale(x,y,h,P,e);
  return s;
},

/* ============ 15) MARCO POLO, 1271 ============ */
"marco-polo-yolculugu-1271":(P,r)=>{
  /* Kervan soldan (x<330) uzağa, sağ üstteki sur ve pagodaya gider; sağ alt yalnız kum. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}mp"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // pagodanın ardında güneş
  s+=`<circle cx="610" cy="150" r="210" fill="url(#${uid}mp)"/><circle cx="610" cy="150" r="46" fill="${sun}" opacity=".93"/>`;
  // uzak sıradağlar
  s+=`<path d="M250 236 L318 190 L356 212 L412 168 L462 206 L520 180 L600 214 L690 172 L740 196 L800 178 L800 262 L250 262z" fill="${f1}" opacity=".55"/>`;
  // surun dolandığı tepeler
  const sirt=`M330 250 Q396 222 452 228 Q506 204 566 212 Q632 184 694 194 Q752 176 800 184`;
  s+=`<path d="${sirt} L800 270 L330 270z" fill="${f1}"/>`;
  // pagoda (surun ardında)
  let pg="";const PX=556;
  for(let i=0;i<5;i++){const w=26-i*3.6,y=208-i*20;
    pg+=`<rect x="${OZ_N(PX-w*.56)}" y="${y-12}" width="${OZ_N(w*1.12)}" height="13"/><path d="M${OZ_N(PX-w-7)} ${y-10} Q${OZ_N(PX-w)} ${y-12} ${OZ_N(PX-w*.6)} ${y-18} L${OZ_N(PX+w*.6)} ${y-18} Q${OZ_N(PX+w)} ${y-12} ${OZ_N(PX+w+7)} ${y-10} Q${PX} ${y-13.5} ${OZ_N(PX-w-7)} ${y-10}z"/>`}
  pg+=`<rect x="${PX-1.2}" y="88" width="2.4" height="22"/><circle cx="${PX}" cy="92" r="2.6"/><circle cx="${PX}" cy="98" r="3.2"/>`;
  s+=`<g fill="${I}">${pg}</g>`;
  // Çin Seddi'ni andıran sur: sırtı izler, mazgallı, gözcü kuleli
  s+=`<path d="${sirt}" fill="none" stroke="${I}" stroke-width="9"/><path d="${sirt}" fill="none" stroke="${I}" stroke-width="4.5" stroke-dasharray="4 4" transform="translate(0 -5.5)"/>`;
  for(const [x,y] of [[452,228],[694,194],[790,183]])s+=`<g fill="${I}"><rect x="${x-9}" y="${y-24}" width="18" height="28"/><rect x="${x-11}" y="${y-29}" width="5" height="6"/><rect x="${x-2.5}" y="${y-29}" width="5" height="6"/><rect x="${x+6}" y="${y-29}" width="5" height="6"/></g><rect x="${x-2}" y="${y-16}" width="4" height="7" rx="2" fill="${sun}" opacity=".6"/>`;
  // sur kapısı: yolun vardığı yer
  s+=`<g fill="${I}"><rect x="372" y="212" width="26" height="34"/><path d="M366 213 Q385 196 404 213z"/></g><path d="M380 246 L380 232 Q385 226 390 232 L390 246z" fill="${sun}" opacity=".75"/>`;

  // --- kum tepeleri ---
  s+=`<path d="M0 262 Q110 240 240 256 Q340 266 440 250 Q600 236 800 258 L800 400 L0 400z" fill="${f1}"/><path d="M0 262 Q110 240 240 256 Q340 266 440 250 Q600 236 800 258 L800 400 L0 400z" fill="${sun}" opacity=".2"/>`;
  // gölgeli yamaçlar (keskin sırtlı)
  s+=`<path d="M440 250 Q520 262 560 300 Q500 286 420 296 Q360 304 300 300 Q380 282 440 250z" fill="${f2}" opacity=".5"/>`;
  s+=`<path d="M0 300 Q150 270 300 300 Q470 334 640 300 Q730 284 800 296 L800 400 L0 400z" fill="${f1}"/><path d="M0 300 Q150 270 300 300 Q470 334 640 300 Q730 284 800 296 L800 400 L0 400z" fill="${sun}" opacity=".12"/>`;
  s+=`<path d="M640 300 Q730 284 800 296 L800 400 L560 400 Q640 350 640 300z" fill="${f2}" opacity=".45"/>`;
  s+=`<path d="M0 300 Q150 270 300 300 Q470 334 640 300 Q730 284 800 296" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.8"/>`;
  // rüzgâr dalgaları
  for(let i=0;i<16;i++){const x=r()*760,y=312+r()*62;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q14 -5 28 0 q14 5 28 0" stroke="${sun}" stroke-opacity=".11" stroke-width="1.8" fill="none"/>`}
  // rota: kervanın izinden sur kapısına giden kesikli çizgi
  s+=`<path d="M-10 372 Q110 350 204 324 Q300 298 352 280 Q392 266 386 248" stroke="${sun}" stroke-width="3.2" stroke-dasharray="1 9.5" stroke-linecap="round" fill="none" opacity=".9"/>`;
  // --- kervan: uzaktan yakına ---
  s+=ozDeve(374,262,.2,P,true,false)+ozDeve(356,270,.27,P,true,false)+ozDeve(330,279,.36,P,true,false);
  s+=ozDeve(292,292,.5,P,true,true);
  s+=ozDeve(232,310,.72,P,true,false);
  // yaya kervancı: değnekli
  s+=ozKisi(170,330,38,I,3)+`<path d="M179 300 L186 331" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/><path d="M168 296 l-10 3 l10 -9 l10 9z" fill="${I}"/>`;
  s+=`<path d="M176 310 Q190 306 204 298" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  s+=ozDeve(92,352,1.12,P,true,true);
  // ön plan: gölgedeki kum sırtı + kuru çalı
  s+=`<path d="M0 384 L0 366 Q120 352 250 368 Q400 386 560 376 Q700 368 800 378 L800 400 L0 400z" fill="${I}"/>`;
  s+=`<path d="M24 368 l-7 -16 M24 368 l1 -20 M24 368 l9 -14 M24 368 l-13 -8" stroke="${I}" stroke-width="2.2" stroke-linecap="round"/>`;
  return s;
},

/* ============ 16) KARA VEBA, 1347 (kan/ceset YOK; hekim yüzsüz kostüm silueti) ============ */
"kara-veba-avrupayi-degistiriyor-1347":(P,r)=>{
  /* Çarpı işaretli kapı x 84–152, gagalı hekim x 250–330; sağ alt yalnız boş arnavut kaldırımı. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><linearGradient id="${uid}vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".92"/><stop offset="1" stop-color="${I}" stop-opacity=".3"/></linearGradient>`;
  s+=`<radialGradient id="${uid}vl"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".4" stop-color="${sun}" stop-opacity=".25"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}vy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".2"/><stop offset="1" stop-color="${I}" stop-opacity=".7"/></linearGradient></defs>`;
  // gece
  s+=`<rect width="800" height="300" fill="url(#${uid}vg)"/>`+ozYildiz(46,170,r);
  // bulutların ardında ay
  s+=`<circle cx="452" cy="104" r="120" fill="url(#${uid}vl)" opacity=".5"/><circle cx="452" cy="104" r="31" fill="${sun}" opacity=".92"/>`;
  s+=`<path d="M372 112 Q410 100 452 110 Q500 120 546 108 Q520 126 470 124 Q420 126 372 112z" fill="${I}" opacity=".6"/><path d="M396 86 Q430 78 462 86 Q440 94 396 86z" fill="${I}" opacity=".45"/>`;
  // uzak şehir: sivri çatılar + çan kulesi
  let uz="",x=236;
  while(x<810){const w=30+r()*22,h=44+r()*46,t=292-h;uz+=`<path d="M${OZ_N(x)} 296 L${OZ_N(x)} ${OZ_N(t)} L${OZ_N(x+w/2)} ${OZ_N(t-w*.62)} L${OZ_N(x+w)} ${OZ_N(t)} L${OZ_N(x+w)} 296z"/>`;x+=w-2}
  uz+=`<rect x="520" y="150" width="30" height="146"/><path d="M516 152 L535 92 L554 152z"/><circle cx="535" cy="90" r="2.6"/>`;
  s+=`<g fill="${f2}">${uz}</g><rect x="530" y="166" width="10" height="16" rx="5" fill="${I}" opacity=".7"/>`;
  // sokağa çöken sis
  s+=`<ellipse cx="330" cy="272" rx="300" ry="62" fill="#fff" opacity=".07"/><ellipse cx="420" cy="290" rx="380" ry="34" fill="#fff" opacity=".06"/>`;
  // sağda yakın evler (karanlık, kepenkleri kapalı)
  let ya="";
  for(const [hx,w,h] of [[590,64,96],[650,74,124],[720,96,150]]){const t=298-h;
    ya+=`<path d="M${hx} 300 L${hx} ${t} L${hx-5} ${t} L${hx+w/2} ${OZ_N(t-w*.6)} L${hx+w+5} ${t} L${hx+w} ${t} L${hx+w} 300z"/>`}
  s+=`<g fill="${I}">${ya}</g>`;
  s+=`<g stroke="${sun}" stroke-opacity=".12" stroke-width="2" fill="none"><path d="M585 202 L622 164 L659 202 M645 174 L687 130 L729 174 M715 148 L768 90 L821 148"/></g>`;
  // duvar feneri (sağda, uzakta)
  s+=`<circle cx="652" cy="246" r="34" fill="url(#${uid}vl)" opacity=".8"/><path d="M660 236 L652 236 L652 241" stroke="${I}" stroke-width="2" fill="none"/><rect x="648.5" y="241" width="7" height="9" fill="${sun}" opacity=".95"/>`;
  // sokak: arnavut kaldırımı
  s+=`<rect y="296" width="800" height="104" fill="${f1}"/><rect y="296" width="800" height="104" fill="url(#${uid}vy)"/>`;
  for(let i=0;i<70;i++){const cx=r()*800,cy=304+r()*78,k=.6+(cy-300)/90;s+=`<path d="M${OZ_N(cx)} ${OZ_N(cy)} q${OZ_N(6*k)} ${OZ_N(-4*k)} ${OZ_N(12*k)} 0" stroke="${sun}" stroke-opacity=".09" stroke-width="1.6" fill="none"/>`}

  // --- sol ön planda ev: ahşap karkas, kapısında çarpı ---
  s+=`<path d="M-12 120 L118 30 L266 120z" fill="${I}"/><path d="M118 30 L266 120" stroke="${sun}" stroke-opacity=".16" stroke-width="2"/>`;
  s+=`<rect x="-10" y="116" width="260" height="104" fill="${f2}"/><rect x="-10" y="220" width="242" height="124" fill="${f2}"/><rect x="-10" y="220" width="242" height="124" fill="${I}" opacity=".18"/>`;
  s+=`<g stroke="${I}" fill="none"><path d="M-10 120 L250 120 M-10 219 L252 219" stroke-width="9.5"/><path d="M40 120 L40 216 M118 120 L118 216 M196 120 L196 216 M247 116 L247 222 M229 222 L229 344 M56 222 L56 344 M180 222 L180 344" stroke-width="6.5"/><path d="M40 214 L80 124 M196 214 L156 124 M-10 306 L56 228 M182 230 L229 300" stroke-width="4.6"/></g>`;
  // üst kat pencereleri: biri kepenkli, birinde titrek mum ışığı
  s+=`<rect x="60" y="146" width="36" height="46" fill="${I}"/><path d="M60 162 L96 162 M60 177 L96 177" stroke="${f2}" stroke-width="2"/>`;
  s+=`<rect x="140" y="146" width="36" height="46" fill="${I}"/><rect x="143" y="149" width="30" height="40" fill="${sun}" opacity=".32"/><path d="M158 149 L158 189 M143 169 L173 169" stroke="${I}" stroke-width="2.4"/>`;
  // hekimin fenerinin kapıya vuran ışığı
  s+=`<circle cx="224" cy="268" r="118" fill="url(#${uid}vl)" opacity=".85"/>`;
  // kapı + çarpı işareti
  s+=`<path d="M82 344 L82 268 Q118 240 154 268 L154 344z" fill="${I}"/><path d="M82 344 L82 268 Q118 240 154 268 L154 344" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/>`;
  s+=`<path d="M100 262 L100 344 M118 256 L118 344 M136 262 L136 344" stroke="${sun}" stroke-opacity=".1" stroke-width="1.6"/><circle cx="143" cy="304" r="2.8" fill="${sun}" opacity=".5"/>`;
  s+=`<path d="M95 274 Q118 300 141 330 M141 274 Q120 302 95 330" stroke="${sun}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  s+=`<rect x="72" y="340" width="92" height="7" fill="${I}"/>`;
  // duvarda demir halka + asılı boş kova
  s+=`<circle cx="204" cy="262" r="5" fill="none" stroke="${I}" stroke-width="2.4"/><path d="M196 300 L198 322 L212 322 L214 300z" fill="${I}"/><path d="M197 300 Q205 286 213 300" fill="none" stroke="${I}" stroke-width="1.8"/>`;

  // --- gaga maskeli veba hekimi: yüzü kapıya dönük, elinde fener ---
  const HX=280,HY=346;
  const govde=`<path d="M-30 0 Q-28 -72 -15 -114 L15 -114 Q33 -62 36 0z"/><path d="M-23 -100 Q0 -126 23 -100 Q11 -91 -11 -91z"/><circle cx="0" cy="-130" r="12.5"/><path d="M-8 -137 L-46 -124 L-8 -121z"/><ellipse cx="0" cy="-140" rx="25" ry="4.8"/><path d="M-12.5 -140 L-10.5 -160 L10.5 -160 L12.5 -140z"/>`;
  s+=`<ellipse cx="${HX+4}" cy="${HY+1}" rx="46" ry="5" fill="${I}" opacity=".5"/>`;
  s+=`<g transform="translate(${HX} ${HY})"><g transform="translate(-3 -1)" fill="${sun}" opacity=".5">${govde}</g>`;
  s+=`<path d="M12 -100 L29 -82" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M27 -112 L35 0" stroke="${I}" stroke-width="3.6" stroke-linecap="round"/>`;
  s+=`<g fill="${I}">${govde}</g><circle cx="-5.5" cy="-131" r="3.4" fill="${sun}" opacity=".8"/>`;
  s+=`<path d="M-4 -96 Q4 -50 2 -4 M14 -92 Q24 -50 26 -4" stroke="${sun}" stroke-opacity=".1" stroke-width="2" fill="none"/>`;
  // fener tutan kol + fener
  s+=`<path d="M-13 -101 L-44 -88" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M-46 -88 L-46 -78" stroke="${I}" stroke-width="2"/>`;
  s+=`<circle cx="-46" cy="-64" r="30" fill="url(#${uid}vl)"/><path d="M-54 -78 L-46 -84 L-38 -78z" fill="${I}"/><rect x="-54" y="-78" width="16" height="24" fill="${sun}"/><path d="M-54 -78 L-54 -54 L-38 -54 L-38 -78z M-46 -78 L-46 -54" fill="none" stroke="${I}" stroke-width="2"/><rect x="-56" y="-55" width="20" height="3.6" fill="${I}"/></g>`;
  // eşiğin dibinde fare
  s+=`<g transform="translate(184 349)" fill="${I}"><ellipse cx="0" cy="-4" rx="9" ry="4.6"/><circle cx="-9" cy="-4.5" r="3.6"/><circle cx="-8" cy="-8" r="1.8"/><path d="M-12 -4 l-4 1 l4 1z"/></g><path d="M193 352 Q204 353 210 347" stroke="${I}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  return s;
},

/* ============ 17) MALAZGİRT, 1071 ============ */
"malazgirt-meydan-muharebesi-1071":(P,r)=>{
  /* Hilal: uçları sağa bakan atlı okçu yayı (x<330 ya da y<300); Bizans safları sağ üst-ortada (y<296); sağ alt yalnız ova. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><radialGradient id="${uid}mz"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // ikindi güneşi (Selçukluların ardında)
  s+=`<circle cx="150" cy="150" r="210" fill="url(#${uid}mz)"/><circle cx="150" cy="150" r="42" fill="${sun}" opacity=".93"/>`;
  // Süphan Dağı + uzak sırtlar
  s+=`<path d="M430 236 Q520 214 560 180 Q600 138 632 122 L660 122 Q700 150 742 196 Q780 226 800 230 L800 250 L430 250z" fill="${f1}" opacity=".7"/>`;
  s+=`<path d="M604 138 Q620 126 632 122 L660 122 Q676 132 688 144 L672 138 L660 148 L646 134 L632 146 L620 134z" fill="${sun}" opacity=".4"/>`;
  s+=`<path d="M0 240 Q80 216 170 232 Q260 214 360 236 L460 240 L460 256 L0 256z" fill="${f1}" opacity=".55"/>`;
  // Malazgirt ovası
  s+=`<rect y="238" width="800" height="160" fill="${f1}"/><rect y="238" width="800" height="160" fill="${sun}" opacity=".15"/><rect y="238" width="800" height="22" fill="${sun}" opacity=".12"/>`;
  for(let i=0;i<30;i++){const x=r()*800,y=262+r()*118;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} l${OZ_N(18+r()*30)} 0" stroke="${I}" stroke-opacity=".12" stroke-width="1.6" stroke-linecap="round"/>`}

  // --- Bizans ordusu: ağır zırhlı saflar (kalkan duvarı + mızrak ormanı + sancaklar) ---
  let bz="";
  for(let row=0;row<4;row++){
    const t=row/3,y=244+t*37,k=.72+t*.74,x0=486-row*10,dx=9.6*k;
    let mz="";for(let x=x0;x<806;x+=dx)mz+=`M${OZ_N(x+2.8*k)} ${OZ_N(y-4*k)}v${OZ_N(-(25+r()*4)*k)}`;
    bz+=`<rect x="${OZ_N(x0-4.6*k)}" y="${OZ_N(y-7*k)}" width="${OZ_N(820-x0)}" height="${OZ_N(11.5*k)}" fill="${I}"/><path d="${mz}" stroke="${I}" stroke-width="${OZ_N(Math.max(1,.95*k))}" fill="none"/>`;
    bz+=`<path d="M${x0} ${OZ_N(y-10.5*k)} L812 ${OZ_N(y-10.5*k)}" stroke="${I}" stroke-width="${OZ_N(5.8*k)}" stroke-linecap="round" stroke-dasharray="0 ${OZ_N(dx)}"/>`;
    bz+=`<path d="M${x0} ${OZ_N(y-1.2*k)} L812 ${OZ_N(y-1.2*k)}" stroke="${sun}" stroke-opacity="${(.35+t*.45).toFixed(2)}" stroke-width="${OZ_N(8.9*k)}" stroke-linecap="round" stroke-dasharray="0 ${OZ_N(dx)}"/><path d="M${x0} ${OZ_N(y-1.2*k)} L812 ${OZ_N(y-1.2*k)}" stroke="${I}" stroke-width="${OZ_N(7*k)}" stroke-linecap="round" stroke-dasharray="0 ${OZ_N(dx)}"/>`;
  }
  s+=`<ellipse cx="660" cy="290" rx="190" ry="7" fill="${I}" opacity=".3"/>${bz}`;
  // sancaklar (direkten sarkan dörtgen flamalar)
  for(const [x,y,h] of [[520,238,38],[590,244,46],[668,240,42],[744,246,50],[628,262,40]])
    s+=`<rect x="${x}" y="${y-h}" width="2.4" height="${h}" fill="${I}"/><rect x="${x-9}" y="${y-h}" width="20" height="2.2" fill="${I}"/><path d="M${x-8} ${y-h+2} L${x+10} ${y-h+2} L${x+10} ${y-h+19} L${x+6.5} ${y-h+15} L${x+3} ${y-h+19} L${x-.5} ${y-h+15} L${x-4} ${y-h+19} L${x-8} ${y-h+15}z" fill="${sun}" opacity=".92"/>`;
  // ön safta ağır süvariler (sola dönük)
  for(const [x,y,k] of [[462,292,.5],[512,296,.56],[416,287,.42]])s+=`<g transform="translate(${x} 0) scale(-1 1)">${ozAtli(0,y,k,P,true)}</g>`;

  // --- ok yağmuru: Selçuklu hilalinden Bizans saflarına ---
  let ok="";
  for(let i=0;i<34;i++){
    const t=.06+r()*.9,x=236+t*420+(r()-.5)*30,H=74+r()*46,y=214-Math.sin(Math.PI*t)*H-(1-t)*10+(r()-.5)*14;
    const a=Math.atan2(-Math.cos(Math.PI*t)*H*Math.PI/420*1.25+.02,1)*180/Math.PI,L=13+r()*5;
    ok+=`<g transform="translate(${OZ_N(x)} ${OZ_N(y)}) rotate(${OZ_N(a)})"><path d="M${OZ_N(-L)} 0 L4 0" stroke="${I}" stroke-width="1.6"/><path d="M8 0 L2.5 -2.6 L2.5 2.6z" fill="${I}"/><path d="M${OZ_N(-L)} 0 l-3 -2.4 M${OZ_N(-L)} 0 l-3 2.4" stroke="${I}" stroke-width="1.1"/></g>`}
  s+=ok;

  // --- Selçuklu atlı okçuları: hilal düzeni (uçlar sağda, göbek solda) ---
  const toz=(x,y,k)=>{let d="";for(let i=0;i<5;i++)d+=`<circle cx="${OZ_N(x-(34+i*13)*k+r()*6*k)}" cy="${OZ_N(y-(5+i*3.4)*k-r()*5*k)}" r="${OZ_N((6+i*3)*k)}" fill="#fff" opacity="${(.2-i*.035).toFixed(2)}"/>`;return d};
  const hilal=[[478,241,.2],[430,243,.24],[382,246,.29],[332,250,.34],[280,255,.4],[226,261,.47],[170,269,.55],[112,280,.64],[58,296,.76],[104,322,.9],[176,342,1.0],[258,360,1.1]];
  for(const [x,y,k] of hilal)s+=toz(x,y,k);
  for(const [x,y,k] of hilal)s+=`<ellipse cx="${x}" cy="${OZ_N(y+1)}" rx="${OZ_N(40*k)}" ry="${OZ_N(3.4*k)}" fill="${I}" opacity=".3"/>`+ozOkcu(x,y-4*k,k,P);
  // hilalin göbeğinde tuğlu sancaktar
  s+=`<g transform="translate(20 322)"><rect x="0" y="-104" width="3" height="104" fill="${I}"/><path d="M1.5 -116 l4 12 l-8 0z" fill="${I}"/><path d="M3 -102 Q20 -108 34 -98 Q46 -90 58 -96 L58 -72 Q46 -66 34 -74 Q20 -84 3 -78z" fill="${sun}" opacity=".94"/><path d="M-2 -100 q-4 12 -8 20 M1 -100 q0 14 0 22" stroke="${I}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  // ön plan: gölgeli toprak + otlar
  s+=`<path d="M0 400 L0 372 Q150 362 320 376 Q420 384 520 386 L800 388 L800 400z" fill="${I}"/>`;
  for(let i=0;i<14;i++){const x=10+r()*380,y=374+r()*8;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} l-3 -9 M${OZ_N(x+3)} ${OZ_N(y)} l1 -11 M${OZ_N(x+6)} ${OZ_N(y)} l4 -8" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/>`}
  return s;
},

/* ============ 18) TRUVA / HİSARLIK, MÖ 1180 ============ */
"truva-hisarlik-gizemi-mo-1180":(P,r)=>{
  /* Efsane üstte (ay önünde tahta at, ufukta gemiler), arkeoloji altta (dokuz katmanlı kesit, x<325).
     "MÖ 1180" yazısı x≈330'dan başlar: kesitin sağı yalnız koyu höyük yamacı ve ova. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  let s=`<defs><linearGradient id="${uid}tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".85"/><stop offset="1" stop-color="${I}" stop-opacity=".15"/></linearGradient><radialGradient id="${uid}th"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".5" stop-color="${sun}" stop-opacity=".14"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  // höyük dış çizgisi + kesit penceresi
  const hoyuk=`M-10 400 L-10 232 Q30 190 110 180 L318 174 Q370 178 410 214 Q470 274 560 306 Q650 332 800 338 L800 400z`;
  s+=`<clipPath id="${uid}tk"><path d="M26 400 L26 196 Q60 183 110 180 L318 174 L324 174 L324 400z"/></clipPath></defs>`;
  s+=`<rect width="800" height="290" fill="url(#${uid}tr)"/>`+ozYildiz(70,210,r);
  // dolunay
  s+=`<circle cx="206" cy="116" r="200" fill="url(#${uid}th)"/><circle cx="206" cy="116" r="60" fill="${sun}" opacity=".95"/><circle cx="182" cy="96" r="10" fill="${f1}" opacity=".14"/><circle cx="232" cy="136" r="15" fill="${f1}" opacity=".12"/><circle cx="226" cy="88" r="6" fill="${f1}" opacity=".14"/>`;
  // Çanakkale Boğazı + karşı kıyı + Akha gemileri
  s+=`<path d="M380 250 Q470 232 560 240 Q680 226 800 238 L800 262 L380 262z" fill="${f1}" opacity=".8"/>`;
  s+=`<rect x="330" y="256" width="470" height="22" fill="${s2}"/><rect x="330" y="256" width="470" height="22" fill="${sun}" opacity=".16"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${OZ_N(440+r()*330)}" y="${OZ_N(260+r()*14)}" width="${OZ_N(14+r()*22)}" height="1.5" rx=".7" fill="${sun}" opacity=".3"/>`;
  for(const [x,y,k] of [[566,266,.9],[624,262,.7],[690,268,1.05],[742,263,.75]])
    s+=`<g transform="translate(${x} ${y}) scale(${k})" fill="${I}"><path d="M-18 0 Q-21 -8 -15 -11 L-13 -3 L13 -3 L20 -10 L17 2 L-13 3z"/><rect x="-1" y="-19" width="1.7" height="17"/><path d="M-9 -17 L9 -17 L7 -6 L-7 -6z" opacity=".85"/></g>`;
  // ova
  s+=`<path d="M300 400 L300 276 L800 276 L800 400z" fill="${f1}"/><path d="M300 276 L800 276 L800 400 L300 400z" fill="${I}" opacity=".25"/>`;
  // höyük
  s+=`<path d="${hoyuk}" fill="${f2}"/><path d="M-10 232 Q30 190 110 180 L318 174 Q370 178 410 214 Q470 274 560 306 Q650 332 800 338" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/>`;

  // --- kazı kesiti: üst üste dokuz şehir ---
  const TOP=172,H=23.6,sinir=i=>{const y=TOP+i*H;let d=`M20 ${OZ_N(y+3*Math.sin(i*1.9))}`;for(let x=60;x<=340;x+=40)d+=` L${x} ${OZ_N(y+3.2*Math.sin(x/37+i*1.9))}`;return d};
  let ks=`<rect x="20" y="160" width="310" height="240" fill="${f1}"/>`;
  for(let i=0;i<9;i++){
    const d=sinir(i)+` L340 ${OZ_N(TOP+(i+1)*H+6)} L20 ${OZ_N(TOP+(i+1)*H+6)}z`;
    ks+=`<path d="${d}" fill="${i%2?I:sun}" opacity="${i%2?(.16+i*.02).toFixed(2):(.2-i*.012).toFixed(2)}"/>`;
    if(i)ks+=`<path d="${sinir(i)}" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.4"/>`;
  }
  // duvar kalıntısı: taş sıraları (x0'dan, n taş, sira sıra; yatik>0 ise eğimli Truva VI suru)
  const duvar=(x0,yb,n,sira,w,h,yatik,op)=>{let d="";for(let q=0;q<sira;q++){const m=n-(q===sira-1?1+Math.floor(r()*2):0);for(let j=0;j<m;j++){
    d+=`<rect x="${OZ_N(x0+j*(w+1.6)+(q%2)*w*.5+q*(yatik||0))}" y="${OZ_N(yb-(q+1)*(h+1.4))}" width="${OZ_N(w)}" height="${OZ_N(h)}" rx="1"/>`}}
    return `<g fill="${sun}" opacity="${op}">${d}</g>`};
  const yb=i=>TOP+(i+1)*H-2; // i. bandın tabanı (0=IX … 8=I)
  ks+=duvar(96,yb(0),5,2,13,6.5,0,.8)+duvar(214,yb(0),4,1,16,7.5,0,.8);                // IX: Roma (kesme taş)
  ks+=duvar(150,yb(1),6,2,10,6,0,.72);                                                // VIII
  ks+=duvar(228,yb(2),6,2,9,6,0,.7);                                                  // VII
  ks+=duvar(88,yb(3)+1,7,4,11,6.6,3.4,.86);                                           // VI: eğimli büyük sur
  ks+=duvar(206,yb(4),7,2,9,5.6,0,.66);                                               // V
  ks+=duvar(110,yb(5),6,2,9,5.6,0,.62);                                               // IV
  ks+=duvar(186,yb(6),7,2,9,5.6,0,.6);                                                // III
  ks+=duvar(84,yb(7),8,3,10,5.6,-2,.72);                                              // II
  ks+=duvar(170,yb(8),8,2,8,5,0,.5);                                                  // I
  // VII: yangın katı (ince kül çizgisi) + gömme küpler
  ks+=`<path d="M70 ${OZ_N(yb(2)+1)} L220 ${OZ_N(yb(2)+1)}" stroke="${I}" stroke-opacity=".7" stroke-width="2.6" stroke-dasharray="14 3 5 3"/>`;
  for(const x of [96,122,148])ks+=`<path d="M${x-6} ${OZ_N(yb(2)-15)} L${x+6} ${OZ_N(yb(2)-15)} Q${x+10} ${OZ_N(yb(2)-6)} ${x} ${OZ_N(yb(2)-1)} Q${x-10} ${OZ_N(yb(2)-6)} ${x-6} ${OZ_N(yb(2)-15)}z" fill="${sun}" opacity=".7"/>`;
  // IX: yıkık sütun tamburları; V: ocak; II: define parıltısı
  ks+=`<g fill="${sun}" opacity=".85"><rect x="284" y="${OZ_N(yb(0)-9)}" width="22" height="8" rx="2"/><rect x="262" y="${OZ_N(yb(0)-7)}" width="9" height="6" rx="1.5"/></g>`;
  ks+=`<path d="M130 ${OZ_N(yb(4))} Q130 ${OZ_N(yb(4)-13)} 143 ${OZ_N(yb(4)-13)} Q156 ${OZ_N(yb(4)-13)} 156 ${OZ_N(yb(4))}z" fill="${sun}" opacity=".55"/><path d="M138 ${OZ_N(yb(4))} Q138 ${OZ_N(yb(4)-7)} 143 ${OZ_N(yb(4)-7)} Q148 ${OZ_N(yb(4)-7)} 148 ${OZ_N(yb(4))}z" fill="${I}" opacity=".7"/>`;
  for(const [x,y,q] of [[232,yb(7)-8,5],[246,yb(7)-4,3.4],[220,yb(7)-3,3]])ks+=`<path d="M${x} ${OZ_N(y-q)} L${OZ_N(x+q*.3)} ${OZ_N(y-q*.3)} L${x+q} ${OZ_N(y)} L${OZ_N(x+q*.3)} ${OZ_N(y+q*.3)} L${x} ${OZ_N(y+q)} L${OZ_N(x-q*.3)} ${OZ_N(y+q*.3)} L${x-q} ${OZ_N(y)} L${OZ_N(x-q*.3)} ${OZ_N(y-q*.3)}z" fill="#fff" opacity=".85"/>`;
  // ana kaya
  for(let i=0;i<9;i++)ks+=`<path d="M${30+i*34} 392 l12 -7 l10 7" stroke="${I}" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
  s+=`<g clip-path="url(#${uid}tk)">${ks}</g>`;
  // kesit çerçevesi: solda katman numaraları (IX → I), sağda ölçü çubuğu (jalon)
  s+=`<path d="M26 198 L26 390" stroke="${sun}" stroke-opacity=".5" stroke-width="1.6"/>`;
  const RN=["IX","VIII","VII","VI","V","IV","III","II","I"];
  for(let i=0;i<9;i++)s+=ozRoma(RN[i],34,TOP+(i+1)*H-6+(i===0?2:0),10,sun,.95);
  for(let i=0;i<9;i++)s+=`<rect x="320" y="${OZ_N(TOP+2+i*H)}" width="6" height="${OZ_N(H)}" fill="${i%2?I:sun}"/>`;
  s+=`<rect x="320" y="${TOP+2}" width="6" height="${OZ_N(H*9)}" fill="none" stroke="${I}" stroke-width="1"/>`;
  // kazı merdiveni + kazma ve kürek + ip gerili kazıklar
  for(const [c,w,o] of [[I,5.2,1],[sun,1.8,.85]])s+=`<g stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" fill="none"><path d="M296 384 L276 268 M314 384 L294 268"/><path d="M293 366 L311 366 M290 346 L308 346 M286 326 L304 326 M283 306 L301 306 M279 286 L297 286"/></g>`;
  s+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M362 196 L382 146" stroke-width="3.6"/><path d="M364 152 Q384 134 404 150" stroke-width="5"/><path d="M404 212 L412 166" stroke-width="3.6"/><circle cx="412.6" cy="162" r="4" stroke-width="2.6"/></g><path d="M397 208 L411 211 L409 228 Q402 234 395 226z" fill="${I}"/>`;
  s+=`<path d="M364 152 Q384 134 404 150 M362 196 L382 146 M404 212 L412 166" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`;
  s+=`<g stroke="${I}" stroke-width="2.6" stroke-linecap="round"><path d="M60 188 L60 174 M100 181 L100 168"/></g><path d="M60 177 L100 171" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2" stroke-dasharray="3 2"/>`;

  // --- tepede tahta at ---
  let at=`<g fill="${I}"><rect x="-54" y="-13" width="108" height="7" rx="2"/><path d="M-39 -12 L-33 -58 L-20 -58 L-26 -12z"/><path d="M22 -12 L20 -58 L33 -58 L35 -12z"/><path d="M-27 -12 L-23 -56 L-14 -56 L-17 -12z" opacity=".8"/><path d="M12 -12 L10 -56 L19 -56 L23 -12z" opacity=".8"/>`;
  at+=`<path d="M-44 -86 Q-48 -56 -31 -51 L33 -51 Q46 -56 41 -86 Q0 -97 -44 -86z"/><path d="M21 -84 L40 -124 L57 -115 L43 -74z"/><path d="M38 -126 L67 -115 L71 -104 L50 -101 L40 -110z"/><path d="M42 -125 l3 -11 l6 10z"/><path d="M24 -90 L41 -128 L36 -130 L19 -93z"/></g>`;
  at+=`<path d="M-43 -82 Q-58 -78 -56 -52" stroke="${I}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
  for(const x of [-38,-13,13,38])at+=`<circle cx="${x}" cy="-6" r="7.5" fill="${I}"/><circle cx="${x}" cy="-6" r="2.2" fill="${sun}" opacity=".6"/>`;
  at+=`<g stroke="${sun}" stroke-opacity=".34" stroke-width="1.5" fill="none"><path d="M-43 -76 L41 -76 M-44 -66 L42 -66 M-40 -58 L38 -58 M28 -92 L46 -82 M34 -104 L52 -96"/><rect x="-11" y="-74" width="20" height="15" stroke-opacity=".55"/></g>`;
  at+=`<circle cx="55" cy="-113" r="2" fill="${sun}" opacity=".7"/>`;
  s+=`<g transform="translate(196 176) scale(.84)">${at}</g>`;
  return s;
},

/* ============ 19) PİRİ REİS HARİTASI, 1513 ============ */
"piri-reis-haritasi-1513":(P,r)=>{
  /* Harita solda (x<445, sağ alt köşesi yırtık); pusula, divit ve mum sağ üstte (y<296); sağ alt yalnız masa tahtası. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  const deri=`M66 112 Q54 92 82 90 L150 97 Q178 74 226 72 Q270 70 286 94 L372 88 Q424 80 438 104 L446 186 L432 206 L444 228 L424 256 L430 274 L398 286 L376 306 L338 300 L316 328 L250 338 Q160 346 88 332 Q52 326 58 294 Q44 206 66 112z`;
  let s=`<defs><radialGradient id="${uid}pr"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset=".45" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><clipPath id="${uid}pc"><path d="${deri}"/></clipPath></defs>`;
  // masa: koyu ahşap
  s+=`<rect width="800" height="400" fill="${f2}"/><rect width="800" height="400" fill="${I}" opacity=".3"/>`;
  for(const y of [58,146,232,316])s+=`<path d="M0 ${y} L800 ${y}" stroke="${I}" stroke-opacity=".55" stroke-width="2.4"/>`;
  for(let i=0;i<46;i++){const x=r()*800,y=r()*384;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q${OZ_N(20+r()*30)} ${OZ_N((r()-.5)*5)} ${OZ_N(50+r()*60)} 0" stroke="${i%3?I:sun}" stroke-opacity="${i%3?".3":".05"}" stroke-width="1.4" fill="none"/>`}
  // mum ışığı
  s+=`<circle cx="712" cy="112" r="330" fill="url(#${uid}pr)" opacity=".75"/>`;

  // --- ceylan derisi harita ---
  s+=`<path d="${deri}" fill="${I}" opacity=".5" transform="translate(6 8)"/><path d="${deri}" fill="${sun}"/>`;
  let h=`<rect x="40" y="60" width="420" height="290" fill="${s2}" opacity=".1"/>`;
  for(const [x,y,q] of [[120,300,40],[400,120,34],[300,330,30],[80,110,26]])h+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${f1}" opacity=".07"/>`;
  // rüzgâr gülü merkezlerinden çıkan kerte hatları
  const GUL=[[262,176],[386,256],[176,294]];
  for(const [gx,gy] of GUL)for(let i=0;i<16;i++){const a=i*Math.PI/8;h+=`<line x1="${gx}" y1="${gy}" x2="${OZ_N(gx+Math.cos(a)*460)}" y2="${OZ_N(gy+Math.sin(a)*460)}" stroke="${I}" stroke-opacity="${i%2?".1":".2"}" stroke-width="1"/>`}
  // batı: Güney Amerika kıyısı (doğuya çıkıntılı) + güneyde doğuya kıvrılan kıyı
  h+=`<path d="M30 100 L120 106 Q140 124 130 146 Q146 160 158 190 Q188 208 184 240 Q170 268 150 284 Q138 300 128 318 Q180 304 236 314 Q300 326 350 308 L380 340 L30 350z" fill="${s2}" opacity=".5"/>`;
  h+=`<path d="M120 106 Q140 124 130 146 Q146 160 158 190 Q188 208 184 240 Q170 268 150 284 Q138 300 128 318 Q180 304 236 314 Q300 326 350 308" fill="none" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>`;
  // doğu: İber Yarımadası + Batı Afrika çıkıntısı
  h+=`<path d="M460 70 L336 84 Q326 108 340 122 Q356 128 352 148 Q332 164 338 188 Q352 214 384 222 Q420 230 460 224z" fill="${s2}" opacity=".5"/>`;
  h+=`<path d="M336 84 Q326 108 340 122 Q356 128 352 148 Q332 164 338 188 Q352 214 384 222 Q420 230 460 224" fill="none" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>`;
  // adalar
  for(const [x,y,a,b] of [[304,150,7,4.4],[314,204,5,3.4],[298,214,3.6,2.6],[206,146,8,4.6],[188,160,5,3.2],[222,162,4,2.6],[226,262,5,3],[282,286,4,2.6]])h+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${s2}" opacity=".75" stroke="${I}" stroke-width="1.5"/>`;
  // iç kısımlar: dağ sıraları, ırmak, yazı satırları
  h+=`<g stroke="${I}" stroke-opacity=".55" stroke-width="1.6" fill="none" stroke-linejoin="round"><path d="M72 150 l7 -10 l7 10 l7 -10 l7 10 M82 214 l7 -10 l7 10 l7 -10 l7 10 l7 -10 l7 10 M392 122 l6 -9 l6 9 l6 -9 l6 9"/><path d="M158 190 Q130 200 112 190 Q96 182 78 190"/></g>`;
  h+=`<g stroke="${I}" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="7 3 3 3"><path d="M72 240 L130 238 M72 250 L122 248 M72 260 L112 258 M366 160 L424 156 M370 170 L428 166 M374 180 L420 177 M228 104 L290 102 M232 113 L282 112"/></g>`;
  // küçük gemi çizimleri
  const gemi=(x,y,k,ters)=>`<g transform="translate(${x} ${y}) scale(${ters?-k:k} ${k})"><path d="M-13 0 Q-15 -6 -11 -8 L-9 -2 L9 -2 L15 -8 L12 3 L-10 3z" fill="${I}"/><path d="M0 -2 L0 -22 M-7 -2 L-7 -15" stroke="${I}" stroke-width="1.4"/><path d="M1 -21 Q11 -15 1 -6z M-6 -14 Q1 -10 -6 -4z" fill="${f1}"/><path d="M0 -22 l6 1.6 l-6 2z" fill="${I}"/><path d="M-16 6 q4 -3 8 0 q4 3 8 0 q4 -3 8 0 q4 3 8 0" stroke="${I}" stroke-opacity=".5" stroke-width="1.2" fill="none"/></g>`;
  h+=gemi(250,238,1.15,false)+gemi(298,122,.9,true)+gemi(214,206,.8,false)+gemi(322,258,.8,true);
  // rüzgâr gülleri
  const gul=(gx,gy,R)=>{let g=`<circle cx="${gx}" cy="${gy}" r="${OZ_N(R*.62)}" fill="${sun}" stroke="${I}" stroke-width="1.4"/>`;
    for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,L=i%4===0?R:i%2===0?R*.72:R*.45,w=i%2===0?.2:.13,c=Math.cos,q=Math.sin;
      g+=`<path d="M${OZ_N(gx+c(a)*L)} ${OZ_N(gy+q(a)*L)} L${OZ_N(gx+c(a+w)*R*.2)} ${OZ_N(gy+q(a+w)*R*.2)} L${gx} ${gy} L${OZ_N(gx+c(a-w)*R*.2)} ${OZ_N(gy+q(a-w)*R*.2)}z" fill="${i%4===0?I:i%2===0?f1:s2}"/>`}
    return g+`<circle cx="${gx}" cy="${gy}" r="${OZ_N(R*.1)}" fill="${sun}" stroke="${I}" stroke-width="1"/>`};
  h+=gul(262,176,30)+gul(386,256,15)+gul(176,294,13);
  // ölçek çubuğu
  h+=`<g><path d="M92 122 L92 128 M92 125 L146 125 M146 122 L146 128 M110 123 L110 127 M128 123 L128 127" stroke="${I}" stroke-opacity=".6" stroke-width="1.4"/></g>`;
  s+=`<g clip-path="url(#${uid}pc)">${h}</g><path d="${deri}" fill="none" stroke="${f1}" stroke-opacity=".7" stroke-width="2.4" stroke-linejoin="round"/>`;
  // yırtık kenarın gölgesi
  s+=`<path d="M446 186 L432 206 L444 228 L424 256 L430 274 L398 286 L376 306 L338 300 L316 328" fill="none" stroke="${I}" stroke-opacity=".4" stroke-width="1.4"/>`;

  // --- masadakiler ---
  // pusula: pirinç kutu + ibre
  s+=`<ellipse cx="566" cy="184" rx="56" ry="50" fill="${I}" opacity=".5" transform="translate(5 7)"/><ellipse cx="566" cy="184" rx="56" ry="50" fill="${I}"/><ellipse cx="566" cy="184" rx="56" ry="50" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="2.4"/>`;
  s+=`<ellipse cx="566" cy="184" rx="45" ry="40" fill="${sun}"/><ellipse cx="566" cy="184" rx="45" ry="40" fill="${s2}" opacity=".12"/><ellipse cx="566" cy="184" rx="36" ry="32" fill="none" stroke="${I}" stroke-opacity=".3" stroke-width="1.4"/>`;
  for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%4===0?.74:.86;s+=`<line x1="${OZ_N(566+Math.cos(a)*45*q)}" y1="${OZ_N(184+Math.sin(a)*40*q)}" x2="${OZ_N(566+Math.cos(a)*42)}" y2="${OZ_N(184+Math.sin(a)*37.4)}" stroke="${I}" stroke-opacity=".7" stroke-width="${i%4===0?2.4:1.3}"/>`}
  s+=`<path d="M548 156 L573 187 L559 181z" fill="${I}"/><path d="M584 212 L573 187 L559 181z" fill="${s2}"/><circle cx="566" cy="184" r="4" fill="${sun}" stroke="${I}" stroke-width="2"/>`;
  s+=`<path d="M530 166 Q544 146 572 146" stroke="#fff" stroke-opacity=".5" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="566" cy="131" r="6" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="2.4"/>`;
  // divit (kalemlik + hokka) ve kamış kalem
  s+=`<g transform="translate(596 244) rotate(-7)"><rect x="-95" y="-4" width="170" height="18" rx="4" fill="${I}" opacity=".45"/>`;
  // kalemlikten taşan kamış kalem uçları
  s+=`<path d="M66 -3 L96 -6 M66 3 L90 4" stroke="${sun}" stroke-opacity=".85" stroke-width="2.6" stroke-linecap="round"/>`;
  s+=`<rect x="-100" y="-9" width="170" height="18" rx="4" fill="${I}"/><rect x="-100" y="-9" width="170" height="18" rx="4" fill="none" stroke="${sun}" stroke-opacity=".65" stroke-width="2"/>`;
  s+=`<path d="M-58 -9 L-58 9 M-52 -9 L-52 9 M50 -9 L50 9 M56 -9 L56 9" stroke="${sun}" stroke-opacity=".5" stroke-width="1.8"/><path d="M-40 0 q8 -6 16 0 q8 6 16 0 q8 -6 16 0 q8 6 16 0 q8 -6 16 0" stroke="${sun}" stroke-opacity=".35" stroke-width="1.6" fill="none"/>`;
  // hokka: kalemliğin ucuna yandan bitişik sekizgen mürekkep haznesi
  s+=`<path d="M-99 9 L-71 9 L-64 17 L-64 31 L-71 38 L-99 38 L-106 31 L-106 17z" fill="${I}" stroke="${sun}" stroke-opacity=".65" stroke-width="2" stroke-linejoin="round"/><circle cx="-85" cy="23.5" r="8.5" fill="${f1}"/><circle cx="-85" cy="23.5" r="8.5" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.4"/><circle cx="-88" cy="20.5" r="2.2" fill="#fff" opacity=".5"/></g>`;
  s+=`<path d="M398 172 L486 240" stroke="${I}" stroke-width="5.5" stroke-linecap="round"/><path d="M398 172 L486 240" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4"/><path d="M398 172 L388 160 L404 166z" fill="${I}"/>`;
  // mum
  s+=`<ellipse cx="712" cy="206" rx="36" ry="10" fill="${I}"/><ellipse cx="712" cy="206" rx="36" ry="10" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="2"/><path d="M746 206 q16 -2 14 -14 q-2 -8 -12 -4" stroke="${I}" stroke-width="4" fill="none"/>`;
  s+=`<rect x="700" y="128" width="24" height="78" rx="3" fill="${sun}"/><rect x="714" y="128" width="10" height="78" rx="3" fill="${f1}" opacity=".3"/><path d="M700 138 q-5 10 -1 22 l1 -6z" fill="${sun}"/>`;
  s+=`<path d="M712 128 L712 120" stroke="${I}" stroke-width="2"/><circle cx="712" cy="106" r="26" fill="url(#${uid}pr)"/><path d="M712 88 Q722 106 712 122 Q702 106 712 88z" fill="${sun}"/><path d="M712 102 Q716 112 712 120 Q708 112 712 102z" fill="#fff" opacity=".7"/>`;
  return s;
},

/* ============ 20) ANTİKYTHERA MEKANİZMASI, MÖ 100 ============ */
"antikythera-mekanizmasi-mo-100":(P,r)=>{
  /* Dişliler x<330'da; gezegen yörüngeleri ana çarkın merkezinden halka halka yayılır (sağ üstte gök cisimleri).
     Sağ alt: yalnız deniz dibi kumu ve ince yörünge çizgileri. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  const CX=212,CY=212;
  let s=`<defs><linearGradient id="${uid}an" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}" stop-opacity=".5"/><stop offset=".55" stop-color="${I}" stop-opacity=".35"/><stop offset="1" stop-color="${I}" stop-opacity=".75"/></linearGradient><radialGradient id="${uid}ah"><stop offset="0" stop-color="${sun}" stop-opacity=".4"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // su altı: yukarıdan süzülen ışık
  s+=`<rect width="800" height="400" fill="url(#${uid}an)"/>`;
  for(const [x,w,e] of [[90,70,120],[250,46,150],[420,90,170],[610,60,190]])s+=`<path d="M${x} 0 L${x+w} 0 L${x+w+e*.5} 400 L${x+e*.5-w*.6} 400z" fill="#fff" opacity=".035"/>`;
  s+=`<circle cx="${CX}" cy="${CY}" r="250" fill="url(#${uid}ah)"/>`;
  // --- yörüngeler: mekanizmanın hesapladığı gök ---
  const YR=[158,198,244,296,356,424,500];
  for(let i=0;i<YR.length;i++)s+=`<circle cx="${CX}" cy="${CY}" r="${YR[i]}" fill="none" stroke="${sun}" stroke-opacity="${(.3-i*.025).toFixed(2)}" stroke-width="1.3"${i%2?` stroke-dasharray="2 7"`:""}/>`;
  const yer=(i,a)=>[CX+Math.cos(a*Math.PI/180)*YR[i],CY+Math.sin(a*Math.PI/180)*YR[i]];
  // Ay (hilal), Güneş (ışınlı), gezegenler
  {const [x,y]=yer(0,-38);s+=`<circle cx="${OZ_N(x)}" cy="${OZ_N(y)}" r="9" fill="${sun}"/><circle cx="${OZ_N(x+4.5)}" cy="${OZ_N(y-2)}" r="7.6" fill="${f2}"/>`}
  {const [x,y]=yer(2,-24);let g=`<circle cx="${OZ_N(x)}" cy="${OZ_N(y)}" r="26" fill="url(#${uid}ah)"/><circle cx="${OZ_N(x)}" cy="${OZ_N(y)}" r="10" fill="${sun}"/>`;
    for(let k=0;k<12;k++){const a=k*Math.PI/6;g+=`<line x1="${OZ_N(x+Math.cos(a)*13.5)}" y1="${OZ_N(y+Math.sin(a)*13.5)}" x2="${OZ_N(x+Math.cos(a)*(k%2?18:21))}" y2="${OZ_N(y+Math.sin(a)*(k%2?18:21))}" stroke="${sun}" stroke-width="1.8" stroke-linecap="round"/>`}
    s+=g}
  for(const [i,a,q,hal] of [[1,-62,4.2,0],[3,-44,5.5,0],[4,-18,7.5,1],[5,-33,4.6,0],[3,-8,3.6,0],[6,-21,5,0]]){const [x,y]=yer(i,a);
    s+=`<circle cx="${OZ_N(x)}" cy="${OZ_N(y)}" r="${q}" fill="${sun}" opacity=".95"/>`;
    if(hal)s+=`<ellipse cx="${OZ_N(x)}" cy="${OZ_N(y)}" rx="${q*1.9}" ry="${q*.55}" fill="none" stroke="${sun}" stroke-opacity=".8" stroke-width="1.4" transform="rotate(-20 ${OZ_N(x)} ${OZ_N(y)})"/>`}
  // burç kuşağı çentikleri (ikinci yörüngede)
  for(let k=0;k<72;k++){const a=k*Math.PI/36,q=k%6===0?8:4;if(Math.sin(a)<.35)s+=`<line x1="${OZ_N(CX+Math.cos(a)*YR[1])}" y1="${OZ_N(CY+Math.sin(a)*YR[1])}" x2="${OZ_N(CX+Math.cos(a)*(YR[1]+q))}" y2="${OZ_N(CY+Math.sin(a)*(YR[1]+q))}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/>`}
  s+=ozYildiz(26,150,r);

  // --- deniz dibi + batık kalıntıları ---
  s+=`<g stroke="${f2}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M410 330 Q396 280 420 236"/><path d="M450 334 Q440 286 462 246"/><path d="M490 336 Q484 296 504 258"/><path d="M530 336 Q528 304 546 272"/><path d="M398 330 L560 338" stroke-width="9"/></g>`;
  s+=`<path d="M0 334 Q130 318 280 336 Q440 356 600 338 Q710 326 800 338 L800 400 L0 400z" fill="${f2}"/><path d="M0 334 Q130 318 280 336 Q440 356 600 338 Q710 326 800 338" fill="none" stroke="${sun}" stroke-opacity=".18" stroke-width="1.8"/>`;
  for(let i=0;i<14;i++){const x=r()*780,y=350+r()*30;s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q12 -4 24 0 q12 4 24 0" stroke="${sun}" stroke-opacity=".1" stroke-width="1.6" fill="none"/>`}
  // amforalar
  const amfora=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-5 -46 L5 -46 L5 -37 Q15 -28 13 -10 Q10 8 0 22 Q-10 8 -13 -10 Q-15 -28 -5 -37z" fill="${I}"/><path d="M-5 -42 Q-15 -40 -12 -24 M5 -42 Q15 -40 12 -24" stroke="${I}" stroke-width="3" fill="none"/><path d="M-7 -47 L7 -47" stroke="${I}" stroke-width="4" stroke-linecap="round"/><path d="M-9 -22 Q-12 -6 -3 12" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6" fill="none"/></g>`;
  s+=amfora(40,362,1,-62)+amfora(98,340,.8,14);

  // --- MEKANİZMA ---
  // aşınmış bronz levha (kırık kenarlı)
  s+=`<path d="M92 150 L142 96 L246 84 L318 118 L340 196 L326 284 L266 336 L160 338 L96 284 L80 212z" fill="${I}"/><path d="M92 150 L142 96 L246 84 L318 118 L340 196 L326 284 L266 336 L160 338 L96 284 L80 212z" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.8" stroke-linejoin="round"/>`;
  // levhadaki yazı satırları (kazınmış kullanım kılavuzu)
  for(let i=0;i<5;i++)s+=`<path d="M${104+i*3} ${OZ_N(254+i*8.5)} L${150-i*2} ${OZ_N(254+i*8.5)}" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6" stroke-dasharray="5 2 2 2 7 2"/>`;
  // dereceli kadran halkası (bir yanı kırık)
  s+=`<path d="M${OZ_N(CX+Math.cos(.5)*112)} ${OZ_N(CY+Math.sin(.5)*112)} A112 112 0 1 1 ${OZ_N(CX+Math.cos(-.25)*112)} ${OZ_N(CY+Math.sin(-.25)*112)}" fill="none" stroke="${f1}" stroke-width="13"/>`;
  for(let k=0;k<60;k++){const a=k*Math.PI/30;if(a>6.03||a<.5)continue;s+=`<line x1="${OZ_N(CX+Math.cos(a)*(k%5?108:106.5))}" y1="${OZ_N(CY+Math.sin(a)*(k%5?108:106.5))}" x2="${OZ_N(CX+Math.cos(a)*117.5)}" y2="${OZ_N(CY+Math.sin(a)*117.5)}" stroke="${sun}" stroke-opacity="${k%5?".5":".9"}" stroke-width="${k%5?1.2:2}"/>`}
  // arka dişliler
  s+=ozDisli(126,123,35,26,s2,2,10,P)+ozDisli(146,304,23,18,s2,2,30,P)+ozDisli(298,302,31,24,s2,2,0,P);
  s+=ozDisli(322,131,41,30,s2,2,22,P);
  // ana çark: dört kollu büyük dişli
  s+=`<circle cx="${CX}" cy="${CY}" r="76" fill="${I}" opacity=".55"/>`;
  s+=ozDisli(CX,CY,93,64,sun,2,45,P);
  // ana çarkın üstünde eş merkezli küçük dişliler
  s+=ozDisli(CX,CY,30,22,s2,2,0,P)+ozDisli(322,131,17,14,sun,2,0,P)+ozDisli(170,170,20,16,sun,2,15,P);
  // ibreler: Ay ibresi (ucunda küçük ay küresi) + Güneş ibresi
  s+=`<g stroke-linecap="round"><path d="M${CX} ${CY} L${OZ_N(CX+Math.cos(-2.2)*104)} ${OZ_N(CY+Math.sin(-2.2)*104)}" stroke="${I}" stroke-width="6"/><path d="M${CX} ${CY} L${OZ_N(CX+Math.cos(-2.2)*104)} ${OZ_N(CY+Math.sin(-2.2)*104)}" stroke="${sun}" stroke-width="2.6"/>`;
  s+=`<path d="M${CX} ${CY} L${OZ_N(CX+Math.cos(-.9)*112)} ${OZ_N(CY+Math.sin(-.9)*112)}" stroke="${I}" stroke-width="6"/><path d="M${CX} ${CY} L${OZ_N(CX+Math.cos(-.9)*112)} ${OZ_N(CY+Math.sin(-.9)*112)}" stroke="${sun}" stroke-width="2.6"/></g>`;
  s+=`<circle cx="${OZ_N(CX+Math.cos(-2.2)*104)}" cy="${OZ_N(CY+Math.sin(-2.2)*104)}" r="6.5" fill="${sun}" stroke="${I}" stroke-width="2"/><path d="M${OZ_N(CX+Math.cos(-2.2)*104)} ${OZ_N(CY+Math.sin(-2.2)*104-6.5)} a6.5 6.5 0 0 1 0 13z" fill="${I}"/>`;
  s+=`<circle cx="${CX}" cy="${CY}" r="7.5" fill="${sun}" stroke="${I}" stroke-width="2.4"/>`;
  // küf/pas lekeleri + kabarcıklar
  for(const [x,y,q] of [[120,180,9],[300,230,12],[250,110,7],[190,310,8],[316,180,5]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="#fff" opacity=".07"/>`;
  for(let i=0;i<16;i++){const x=20+r()*340,y=60+r()*260,q=1.6+r()*3.4;s+=`<circle cx="${OZ_N(x)}" cy="${OZ_N(y)}" r="${OZ_N(q)}" fill="none" stroke="#fff" stroke-opacity="${(.2+r()*.3).toFixed(2)}" stroke-width="1.2"/>`}
  return s;
},

/* ============ 21) DYATLOV GEÇİDİ, 1959 (insan/ceset YOK; yalnız çadır ve izler) ============ */
"dyatlov-gecidi-1959":(P,r)=>{
  /* Çadır üst-ortada (x 380–570, y<270); izler çadırdan sol alttaki orman sınırına iner (x<330).
     Sağ alt: yalnız gölgeli kar yamacı. */
  const {s2,f1,f2,ink:I,sun,uid}=P;
  const Y=x=>322-.085*x-.00016*x*x; // yamaç çizgisi
  let s=`<defs><linearGradient id="${uid}dy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".92"/><stop offset="1" stop-color="${I}" stop-opacity=".35"/></linearGradient><radialGradient id="${uid}dh"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".4" stop-color="${sun}" stop-opacity=".14"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}dk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset="1" stop-color="${I}" stop-opacity=".62"/></linearGradient></defs>`;
  // gece + yıldızlar
  s+=`<rect width="800" height="340" fill="url(#${uid}dy)"/>`+ozYildiz(100,230,r);
  for(const [x,y] of [[330,70],[600,58],[720,112],[470,120]])s+=`<path d="M${x} ${y-6} L${x+1.4} ${y-1.4} L${x+6} ${y} L${x+1.4} ${y+1.4} L${x} ${y+6} L${x-1.4} ${y+1.4} L${x-6} ${y} L${x-1.4} ${y-1.4}z" fill="#fff" opacity=".55"/>`;
  // soğuk ay + hale
  s+=`<circle cx="150" cy="112" r="190" fill="url(#${uid}dh)"/><circle cx="150" cy="112" r="34" fill="${sun}" opacity=".96"/><circle cx="150" cy="112" r="62" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2"/><circle cx="150" cy="112" r="92" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="1.6"/>`;
  s+=`<circle cx="140" cy="102" r="7" fill="${f1}" opacity=".14"/><circle cx="162" cy="122" r="9" fill="${f1}" opacity=".12"/>`;
  // uzak Ural sırtları (ay ışığı sol yamaçlarda)
  s+=`<path d="M230 290 L300 214 L340 240 L420 150 L470 196 L540 116 L610 180 L660 150 L740 214 L800 190 L800 300 L230 300z" fill="${f1}"/>`;
  s+=`<path d="M300 214 L340 240 L318 252 L290 248z M420 150 L470 196 L436 204 L404 190z M540 116 L610 180 L560 178 L528 150z M660 150 L740 214 L690 204 L650 176z" fill="#fff" opacity=".16"/>`;
  // karlı yamaç
  let yd=`M-10 400 L-10 ${OZ_N(Y(-10))}`;for(let x=30;x<=830;x+=40)yd+=` L${x} ${OZ_N(Y(x))}`;yd+=` L830 400z`;
  s+=`<path d="${yd}" fill="${s2}"/><path d="${yd}" fill="#fff" opacity=".42"/><path d="${yd}" fill="url(#${uid}dk)"/>`;
  let yc=`M-10 ${OZ_N(Y(-10))}`;for(let x=30;x<=830;x+=40)yc+=` L${x} ${OZ_N(Y(x))}`;
  s+=`<path d="${yc}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`;
  // rüzgârın taradığı kar
  for(let i=0;i<22;i++){const x=r()*780,y=Y(x)+14+r()*(384-Y(x)-20);s+=`<path d="M${OZ_N(x)} ${OZ_N(y)} q${OZ_N(18+r()*20)} ${OZ_N(-7-r()*5)} ${OZ_N(46+r()*40)} ${OZ_N(-12-r()*8)}" stroke="#fff" stroke-opacity="${(.1+r()*.12).toFixed(2)}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}
  // savrulan tipi (yamaç sırtında)
  for(let i=0;i<5;i++){const x=420+i*78;s+=`<path d="M${x} ${OZ_N(Y(x)-2)} q26 -16 60 -18" stroke="#fff" stroke-opacity=".16" stroke-width="5" fill="none" stroke-linecap="round"/>`}

  // --- ayak izleri: dokuz iz hattı, çadırdan ormana ---
  let iz="";
  for(let j=0;j<9;j++){
    const sx=380+j*8,sy=Y(sx)+25+(j%2)*3,ex=22+j*30+(j%3)*6,ey=338+((j*7)%5)*3,kx=(sx+ex)/2+30-j*2,ky=(sy+ey)/2-19+j,n=22;
    for(let i=1;i<=n;i++){const t=i/n,u=1-t,x=u*u*sx+2*u*t*kx+t*t*ex,y=u*u*sy+2*u*t*ky+t*t*ey,q=1.7+t*1.7,o=(i%2?1:-1)*(1.3+t*1.6);
      iz+=`<ellipse cx="${OZ_N(x+o*.3)}" cy="${OZ_N(y+o)}" rx="${OZ_N(q*1.3)}" ry="${OZ_N(q*.62)}"/>`}
  }
  s+=`<g fill="${I}" opacity=".66">${iz}</g>`;

  // --- orman sınırı (sol alt): izlerin kaybolduğu yer ---
  let orm="";
  for(let i=0;i<13;i++){const x=-6+i*24+r()*10,y=350+r()*5;orm+=ozCam(x,y,26+r()*14,f2)}
  s+=orm;orm="";
  for(let i=0;i<10;i++){const x=-14+i*30+r()*12;orm+=ozCam(x,372+r()*6,46+r()*24,I)}
  orm+=ozCam(118,378,104,I); // tek başına yüksek sedir
  for(let i=0;i<7;i++){const x=-10+i*50+r()*16;orm+=ozCam(x,398,62+r()*26,I)}
  s+=orm;
  // sağda yamaç boyunca seyrek bodur ağaçlar yok: sağ alt sade kalır

  // --- çadır: içeriden kesilmiş, yarı çökmüş, kar altında ---
  const TXc=476,TYc=Y(476)+8;
  s+=`<g transform="translate(${TXc} ${OZ_N(TYc)}) rotate(-5) scale(1.16)">`;
  // yerdeki gölge
  s+=`<path d="M-110 7 Q-60 -1 0 1 Q60 -1 114 5 L100 13 L-98 15z" fill="${I}" opacity=".28"/>`;
  // gergi ipleri + uç direkleri
  s+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M-70 -48 L-120 6 M70 -44 L114 3 M-70 -48 L-40 -66" stroke-width="1.3" stroke-opacity=".8"/><path d="M-70 6 L-70 -61 M70 4 L70 -57" stroke-width="3"/></g>`;
  // branda: uzun yan yüz (ortası çökük sırt) + soldaki üçgen alın
  s+=`<path d="M-70 -48 Q-24 -42 0 -31 Q30 -41 70 -44 L88 3 L-50 6z" fill="${sun}"/><path d="M-70 -48 Q-24 -42 0 -31 Q30 -41 70 -44 L88 3 L-50 6z" fill="${s2}" opacity=".3"/>`;
  s+=`<path d="M-70 -48 L-50 6 L-95 6z" fill="${sun}"/><path d="M-70 -48 L-50 6 L-95 6z" fill="${I}" opacity=".4"/><path d="M-70 -44 L-73 6" stroke="${I}" stroke-opacity=".6" stroke-width="1.6"/>`;
  s+=`<path d="M-6 -33 L-4 4 M56 -42 L64 3" stroke="${I}" stroke-opacity=".18" stroke-width="1.4"/>`;
  // yan yüzdeki kesikler: içerisi karanlık, dışa sarkan branda dilimleri
  s+=`<path d="M-31 -37 L-19 -28 L-25 -18 L-11 -9 L-17 4 L-43 5 L-37 -9 L-46 -19 L-35 -27z" fill="${I}"/><path d="M-43 5 L-56 2 L-46 -19 L-37 -9z" fill="${sun}" opacity=".78"/><path d="M-43 5 L-56 2 L-46 -19" fill="none" stroke="${I}" stroke-opacity=".45" stroke-width="1.2"/>`;
  s+=`<path d="M13 -32 Q22 -20 12 -8 Q20 -1 15 4 L9 4 Q12 -2 5 -8 Q15 -20 8 -31z" fill="${I}"/><path d="M9 4 L1 2 L5 -8z" fill="${sun}" opacity=".7"/>`;
  s+=`<path d="M41 -37 Q48 -24 40 -12 Q45 -4 42 3 L37 3 Q39 -4 34 -12 Q42 -24 37 -36z" fill="${I}"/><path d="M37 3 L29 1 L34 -12z" fill="${sun}" opacity=".7"/>`;
  // sırtta ve eteklerde birikmiş kar
  s+=`<path d="M-70 -48 Q-24 -42 0 -31 Q30 -41 70 -44 Q36 -33 0 -24 Q-32 -34 -70 -48z" fill="#fff" opacity=".82"/>`;
  s+=`<path d="M-104 9 Q-80 -3 -58 5 Q-32 -2 -8 5 Q22 -3 48 4 Q74 -2 98 6 Q60 12 0 12 Q-60 13 -104 9z" fill="#fff" opacity=".5"/>`;
  // çadırın üstünde unutulmuş, hâlâ yanan el feneri
  s+=`<circle cx="26" cy="-41" r="17" fill="url(#${uid}dh)"/><rect x="19" y="-43" width="11" height="4" rx="2" fill="${I}"/><circle cx="31" cy="-41" r="2.2" fill="#fff"/>`;
  s+=`</g>`;
  // kara saplanmış kayaklar ve bir baton
  s+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M588 ${OZ_N(Y(588)+10)} L582 ${OZ_N(Y(588)-52)} q-1 -7 3 -9" stroke-width="3.4"/><path d="M598 ${OZ_N(Y(598)+10)} L594 ${OZ_N(Y(598)-50)} q-1 -7 3 -9" stroke-width="3.4"/><path d="M612 ${OZ_N(Y(612)+10)} L616 ${OZ_N(Y(612)-34)}" stroke-width="2"/></g><circle cx="616" cy="${OZ_N(Y(612)-34)}" r="2.4" fill="${I}"/>`;
  return s;
},

/* ============ 22) TETRIS, 1984 ============ */
"tetris-1984":(P,r)=>{
  /* Solda (x<330) Sovyet terminali ve ekranda oyun; pencereden Moskova: soğan kubbeler üst-ortada (y<285).
     Sağ alt: yalnız nehir ve masa yüzeyi. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}tg"><stop offset="0" stop-color="${sun}" stop-opacity=".42"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}tn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".9"/><stop offset="1" stop-color="${I}" stop-opacity="0"/></linearGradient></defs>`;
  // kış gecesi + şehrin ışığı
  s+=`<rect width="800" height="290" fill="url(#${uid}tn)"/>`+ozYildiz(46,150,r);
  s+=`<ellipse cx="548" cy="286" rx="330" ry="150" fill="url(#${uid}tg)"/>`;
  // gökten düşen bloklar (oyunun şehre taşması)
  s+=`<g transform="rotate(-8 400 96)">${ozTetro(380,70,19,"L",sun,.5,true)}</g><g transform="rotate(10 684 96)">${ozTetro(650,76,18,"S",sun,.5,true)}</g>${ozTetro(772,112,15,"O",sun,.38,true)}<g transform="rotate(90 400 190)">${ozTetro(372,184,14,"I",sun,.34,true)}</g>${ozTetro(596,62,13,"T",sun,.3,true)}`;
  // kar
  for(let i=0;i<46;i++)s+=`<circle cx="${N(340+r()*460)}" cy="${N(56+r()*230)}" r="${N(.8+r()*1.5)}" fill="#fff" opacity="${(.2+r()*.4).toFixed(2)}"/>`;

  // --- Moskova silueti (taban y=282) ---
  const T=282;
  // arkada panel konutlar
  let ev="",isik="";
  for(const [x,w,h] of [[344,44,34],[392,30,52],[610,40,46],[654,34,30],[770,40,50]]){ev+=`<rect x="${x}" y="${T-h}" width="${w}" height="${h}"/>`;
    for(let a=0;a<Math.floor(w/9);a++)for(let b=0;b<Math.floor(h/10);b++)if(r()<.5)isik+=`<rect x="${x+4+a*9}" y="${T-h+5+b*10}" width="3.4" height="4"/>`}
  s+=`<g fill="${f1}">${ev}</g><g fill="${sun}" opacity=".6">${isik}</g>`;
  // basamaklı yüksek kule (sağda)
  s+=`<g fill="${f2}"><rect x="694" y="212" width="70" height="70"/><rect x="708" y="176" width="42" height="40"/><rect x="718" y="150" width="22" height="28"/><path d="M722 150 L729 104 L736 150z"/><rect x="686" y="238" width="12" height="44"/><rect x="760" y="238" width="12" height="44"/><path d="M686 238 l6 -12 l6 12z M760 238 l6 -12 l6 12z"/></g><circle cx="729" cy="102" r="2.6" fill="${sun}"/>`;
  for(let a=0;a<6;a++)for(let b=0;b<5;b++)if(r()<.6)s+=`<rect x="${700+a*10.5}" y="${220+b*12}" width="3.6" height="5" fill="${sun}" opacity=".55"/>`;
  // surlar + saat kulesi
  let mazgal="";for(let x=440;x<700;x+=9)mazgal+=`<rect x="${x}" y="${T-21}" width="5" height="6"/>`;
  s+=`<g fill="${I}"><rect x="436" y="${T-16}" width="264" height="16"/>${mazgal}<rect x="444" y="218" width="24" height="64"/><rect x="448" y="194" width="16" height="26"/><path d="M446 194 L456 152 L466 194z"/><rect x="455" y="140" width="2" height="14"/></g><circle cx="456" cy="208" r="5" fill="${sun}"/><path d="M456 208 L456 204.5 M456 208 L458.6 209" stroke="${I}" stroke-width="1.2"/><circle cx="456" cy="139" r="2.6" fill="${sun}"/>`;
  // soğan kubbeli katedral (şehir manzarası olarak)
  s+=`<rect x="492" y="248" width="124" height="34" fill="${I}"/>`;
  s+=ozSogan(506,282,17,58,30,P,I,s2,1)+ozSogan(602,282,17,54,30,P,I,sun,2);
  s+=ozSogan(530,282,14,84,24,P,I,sun,1)+ozSogan(578,282,14,80,24,P,I,s2,2);
  s+=`<path d="M541 212 L554 138 L567 212z" fill="${I}"/><rect x="540" y="208" width="28" height="74" fill="${I}"/><path d="M547 212 L554 150 M561 212 L554 150" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/>`+ozSogan(554,140,7,6,15,P,I,sun,0);
  for(const [x,y] of [[506,256],[530,240],[554,236],[578,240],[602,256]])s+=`<path d="M${x-2.5} ${y+9} L${x-2.5} ${y+2} Q${x} ${y-2} ${x+2.5} ${y+2} L${x+2.5} ${y+9}z" fill="${sun}" opacity=".7"/>`;
  // çatılarda kar
  s+=`<path d="M436 ${T-16} h264 M694 212 h70 M344 ${T-34} h44 M392 ${T-52} h30 M610 ${T-46} h40" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  // nehir (donuk, ışık yansımalı)
  s+=`<rect x="330" y="${T}" width="470" height="24" fill="${s1}"/>`;
  for(let i=0;i<16;i++){const x=470+r()*180,y=T+3+r()*17;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(8+r()*20)}" height="1.6" fill="${sun}" opacity="${(.2+r()*.4).toFixed(2)}"/>`}

  // --- oda: duvar, pencere kasası, masa ---
  s+=`<rect width="336" height="306" fill="${f2}"/><rect width="336" height="306" fill="${I}" opacity=".35"/>`;
  s+=`<rect x="330" y="0" width="12" height="306" fill="${I}"/><rect x="622" y="0" width="5" height="306" fill="${I}"/><rect x="330" y="52" width="470" height="5" fill="${I}"/><rect x="340" y="0" width="2" height="306" fill="${sun}" opacity=".18"/>`;
  s+=`<rect y="300" width="800" height="100" fill="${f2}"/><rect y="300" width="800" height="100" fill="url(#${uid}tn)" opacity=".35"/><rect y="300" width="800" height="3" fill="${sun}" opacity=".3"/>`;
  // ekranın duvara vuran ışığı
  s+=`<circle cx="166" cy="196" r="230" fill="url(#${uid}tg)" opacity=".8"/>`;

  // --- terminal ---
  s+=`<ellipse cx="178" cy="373" rx="150" ry="8" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M96 318 L268 318 L282 336 L82 336z" fill="${I}"/>`;
  s+=`<rect x="40" y="78" width="284" height="244" rx="16" fill="${f1}"/><rect x="40" y="78" width="284" height="244" rx="16" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="2"/><rect x="40" y="298" width="284" height="24" rx="10" fill="${I}" opacity=".35"/>`;
  s+=`<rect x="56" y="92" width="210" height="204" rx="14" fill="${f2}"/><rect x="64" y="100" width="194" height="188" rx="16" fill="${I}"/>`;
  // yan pano: düğmeler, havalandırma
  s+=`<circle cx="295" cy="118" r="9" fill="${I}"/><path d="M295 118 L299 111" stroke="${sun}" stroke-width="2" stroke-linecap="round"/><circle cx="295" cy="148" r="9" fill="${I}"/><path d="M295 148 L288 146" stroke="${sun}" stroke-width="2" stroke-linecap="round"/>`;
  for(let i=0;i<8;i++)s+=`<rect x="282" y="${176+i*11}" width="26" height="4" rx="2" fill="${I}" opacity=".7"/>`;
  s+=`<circle cx="295" cy="280" r="3.4" fill="${sun}"/><circle cx="295" cy="280" r="8" fill="${sun}" opacity=".25"/>`;
  // ekran: oyun kuyusu
  const C=12,X0=78,YB=280;
  s+=`<path d="M${X0-3} ${YB-14*C-2} L${X0-3} ${YB+2} L${X0+10*C+3} ${YB+2} L${X0+10*C+3} ${YB-14*C-2}" fill="none" stroke="${s2}" stroke-width="2.4"/>`;
  const hucre=(c,row,fill,op)=>`<rect x="${X0+c*C+.8}" y="${YB-(row+1)*C+.8}" width="${C-1.6}" height="${C-1.6}" rx="1.2" fill="${fill}" opacity="${op}"/><rect x="${X0+c*C+2.4}" y="${YB-(row+1)*C+2.4}" width="${C-4.8}" height="2" fill="#fff" opacity=".25"/>`;
  const RENK=[[s2,1],[sun,.6],[f1,1],[s2,.7]];
  // birikmiş yığın (her tohumda aynı siluet; yalnız renkler değişir)
  const YIGIN=[[1,1,1,1,0,1,1,1,1,1],[],[1,1,0,1,0,0,1,1,1,0],[1,0,0,1,0,0,0,1,1,0],[0,0,0,1,0,0,0,0,1,0]];
  for(let row=0;row<YIGIN.length;row++)for(let c=0;c<10;c++)if(YIGIN[row][c]){const [f,o]=RENK[Math.floor(r()*RENK.length)];s+=hucre(c,row,f,o)}
  // tamamlanan satır: parlıyor
  s+=`<rect x="${X0-10}" y="${YB-2*C-5}" width="${10*C+20}" height="${C+10}" rx="6" fill="${sun}" opacity=".22"/>`;
  for(let c=0;c<10;c++)s+=hucre(c,1,sun,1);
  s+=`<path d="M${X0-14} ${YB-1.5*C} h-8 M${X0+10*C+14} ${YB-1.5*C} h8" stroke="${sun}" stroke-width="2" stroke-linecap="round"/>`;
  // düşen parça (T) + iniş izi
  s+=`<rect x="${X0+4*C}" y="${YB-13*C}" width="${C}" height="${4*C}" fill="${sun}" opacity=".08"/>`;
  s+=ozTetro(X0+3*C,YB-9.6*C,C,"T",sun,1);
  // sıradaki parça + puan çizgileri
  s+=`<rect x="212" y="112" width="38" height="38" rx="3" fill="none" stroke="${s2}" stroke-width="1.6"/>`+ozTetro(220,118,9,"L",s2,1);
  for(let i=0;i<5;i++)s+=`<rect x="212" y="${166+i*12}" width="${[38,24,32,18,28][i]}" height="3.4" rx="1.5" fill="${s2}" opacity="${i%2?".5":".85"}"/>`;
  s+=`<rect x="212" y="${YB-8}" width="38" height="5" rx="2" fill="${sun}" opacity=".75"/>`;
  // cam parlaması + tarama çizgileri
  for(let y=106;y<286;y+=6)s+=`<rect x="66" y="${y}" width="190" height="1" fill="#fff" opacity=".035"/>`;
  s+=`<path d="M74 110 Q110 102 170 104 L120 150 Q84 150 74 160z" fill="#fff" opacity=".05"/>`;
  // klavye
  s+=`<path d="M66 344 L286 344 L302 374 L50 374z" fill="${f1}"/><path d="M66 344 L286 344" stroke="${sun}" stroke-opacity=".35" stroke-width="2"/>`;
  for(let row=0;row<3;row++){const y=348+row*8.4,x0=68-row*5,x1=284+row*5,n=14;for(let i=0;i<n;i++)s+=`<rect x="${N(x0+i*(x1-x0)/n+1.2)}" y="${N(y)}" width="${N((x1-x0)/n-2.4)}" height="5.4" rx="1.2" fill="${I}" opacity=".75"/>`}
  return s;
},

/* ============ 23) iPHONE'UN TANITIMI, 2007 (gerçek kişi ve marka logosu YOK) ============ */
"iphone-tanitimi-2007":(P,r)=>{
  /* Spot altında tek telefon x 178–286, y 92–300; sağ üstte perde (üç ürün → tek cihaz), y<265.
     Sağ alt: yalnız karanlık sahne ve alçak seyirci başları. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ig"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".5" stop-color="${sun}" stop-opacity=".12"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}ib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".42"/><stop offset="1" stop-color="${sun}" stop-opacity=".05"/></linearGradient><linearGradient id="${uid}ie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sun}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs>`;
  // karanlık salon
  s+=`<rect width="800" height="400" fill="${I}" opacity=".8"/>`;
  // tavan ışıkları + perdeye vuran soluk hüzmeler
  for(const [x,tx] of [[430,470],[560,566],[690,662]])s+=`<path d="M${x-7} 58 L${x+7} 58 L${tx+60} 262 L${tx-60} 262z" fill="${sun}" opacity=".045"/>`;
  s+=`<rect x="60" y="50" width="680" height="5" fill="${I}"/>`;
  for(let i=0;i<9;i++){const x=90+i*78;s+=`<circle cx="${x}" cy="60" r="12" fill="${sun}" opacity=".12"/><circle cx="${x}" cy="60" r="4.2" fill="${sun}" opacity="${i===2?"1":".7"}"/>`}

  // --- dev perde: üç ürün → tek cihaz ---
  s+=`<rect x="356" y="84" width="414" height="176" rx="5" fill="${f2}"/><rect x="356" y="84" width="414" height="176" rx="5" fill="${s2}" opacity=".3"/><rect x="356" y="84" width="414" height="176" rx="5" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="2"/>`;
  s+=`<ellipse cx="563" cy="172" rx="230" ry="110" fill="url(#${uid}ig)" opacity=".45"/>`;
  const KY=164;
  for(const x of [414,494,574])s+=`<circle cx="${x}" cy="${KY}" r="29" fill="${I}" opacity=".5"/><circle cx="${x}" cy="${KY}" r="29" fill="none" stroke="${sun}" stroke-width="2.6"/>`;
  // müzik (nota)
  s+=`<g fill="${sun}" stroke="${sun}"><ellipse cx="406" cy="${KY+11}" rx="6" ry="4.6" stroke="none"/><ellipse cx="423" cy="${KY+7}" rx="6" ry="4.6" stroke="none"/><path d="M411 ${KY+11} L411 ${KY-12} L428 ${KY-16} L428 ${KY+7}" fill="none" stroke-width="2.6" stroke-linejoin="round"/><path d="M411 ${KY-12} L428 ${KY-16} L428 ${KY-10} L411 ${KY-6}z" stroke="none"/></g>`;
  // telefon (ahize)
  s+=`<path d="M483 ${KY-12} Q481 ${KY+12} 506 ${KY+12}" fill="none" stroke="${sun}" stroke-width="5" stroke-linecap="round"/><rect x="477" y="${KY-17}" width="11" height="12" rx="4" fill="${sun}" transform="rotate(-8 482 ${KY-11})"/><rect x="499" y="${KY+6}" width="12" height="11" rx="4" fill="${sun}" transform="rotate(-8 505 ${KY+12})"/>`;
  // internet (küre)
  s+=`<g fill="none" stroke="${sun}" stroke-width="2.2"><circle cx="574" cy="${KY}" r="15"/><ellipse cx="574" cy="${KY}" rx="6.5" ry="15"/><path d="M559 ${KY} h30 M561.5 ${KY-8} h25 M561.5 ${KY+8} h25"/></g>`;
  // + + =
  s+=`<path d="M448 ${KY} h12 M454 ${KY-6} v12 M528 ${KY} h12 M534 ${KY-6} v12 M614 ${KY-4} h13 M614 ${KY+4} h13" stroke="${sun}" stroke-opacity=".85" stroke-width="2.6" stroke-linecap="round"/>`;
  // perdedeki tek cihaz
  s+=`<circle cx="692" cy="${KY}" r="62" fill="url(#${uid}ig)"/><rect x="664" y="${KY-52}" width="56" height="104" rx="9" fill="${I}" stroke="${sun}" stroke-width="2"/><rect x="669" y="${KY-38}" width="46" height="70" fill="url(#${uid}ie)"/><circle cx="692" cy="${KY+42}" r="4.6" fill="none" stroke="${sun}" stroke-opacity=".8" stroke-width="1.4"/><rect x="685" y="${KY-46}" width="14" height="2.4" rx="1.2" fill="${sun}" opacity=".6"/>`;
  // perdenin altında üç ince ışık çizgisi (sunum çubuğu)
  s+=`<path d="M385 232 h58 M465 232 h58 M545 232 h58" stroke="${sun}" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>`;

  // --- sahne ---
  s+=`<rect y="318" width="800" height="82" fill="${I}"/><rect y="318" width="800" height="82" fill="${f2}" opacity=".55"/><rect y="318" width="800" height="2.4" fill="${sun}" opacity=".3"/>`;
  // spot ışığı
  s+=`<path d="M192 55 L208 55 L346 326 L118 326z" fill="url(#${uid}ib)"/><path d="M196 55 L204 55 L300 326 L164 326z" fill="url(#${uid}ib)" opacity=".7"/>`;
  s+=`<ellipse cx="232" cy="326" rx="118" ry="11" fill="${sun}" opacity=".3"/><circle cx="232" cy="196" r="170" fill="url(#${uid}ig)" opacity=".6"/>`;
  // kürsü
  s+=`<path d="M204 300 L260 300 L266 328 L198 328z" fill="${f2}"/><path d="M204 300 L260 300 L266 328 L198 328z" fill="${I}" opacity=".35"/><path d="M200 300 h64" stroke="${sun}" stroke-opacity=".7" stroke-width="2.6" stroke-linecap="round"/>`;
  // TELEFON: dokunmatik ekran, tek düğme
  s+=`<rect x="178" y="92" width="108" height="208" rx="17" fill="${I}"/><rect x="178" y="92" width="108" height="208" rx="17" fill="none" stroke="${sun}" stroke-width="2.6"/><rect x="183" y="97" width="98" height="198" rx="13" fill="none" stroke="${s2}" stroke-opacity=".6" stroke-width="1.4"/>`;
  s+=`<rect x="188" y="122" width="88" height="140" fill="url(#${uid}ie)"/>`;
  s+=`<rect x="188" y="122" width="88" height="9" fill="${I}" opacity=".45"/><rect x="192" y="125" width="14" height="3" rx="1.5" fill="${sun}"/><rect x="258" y="125" width="14" height="3" rx="1.5" fill="${sun}"/>`;
  const IK=[I,f1,f2,s2];
  for(let b=0;b<4;b++)for(let a=0;a<4;a++){if(b===3&&a>1)continue;s+=`<rect x="${195+a*20}" y="${137+b*22}" width="14" height="14" rx="3.6" fill="${IK[(a*3+b*5+Math.floor(r()*4))%4]}" opacity=".88"/>`}
  s+=`<rect x="188" y="238" width="88" height="24" fill="${I}" opacity=".4"/>`;
  for(let a=0;a<4;a++)s+=`<rect x="${195+a*20}" y="243" width="14" height="14" rx="3.6" fill="${sun}" opacity=".92"/>`;
  s+=`<path d="M188 122 L232 122 L196 262 L188 262z" fill="#fff" opacity=".12"/>`;
  s+=`<rect x="220" y="106" width="24" height="3.6" rx="1.8" fill="${sun}" opacity=".65"/><circle cx="232" cy="281" r="9.5" fill="none" stroke="${sun}" stroke-opacity=".8" stroke-width="2"/>`;
  // ekrandan yayılan ışık çizgileri
  for(const a of [-150,-122,-58,-30,150,30]){const q=a*Math.PI/180;s+=`<path d="M${N(232+Math.cos(q)*82)} ${N(196+Math.sin(q)*128)} L${N(232+Math.cos(q)*104)} ${N(196+Math.sin(q)*156)}" stroke="${sun}" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/>`}

  // --- seyirciler (yüzsüz siluet; solda yakın, sağda alçak) ---
  let arka="",on="";
  for(let i=0;i<32;i++){const x=6+i*25.6+(r()-.5)*8,y=352+(r()-.5)*6,q=8+r()*2;
    arka+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(q)}"/><path d="M${N(x-q*2)} 400 Q${N(x-q*1.9)} ${N(y+q*1.3)} ${N(x)} ${N(y+q*1.1)} Q${N(x+q*1.9)} ${N(y+q*1.3)} ${N(x+q*2)} 400z"/>`;
    on+=`<path d="M${N(x-q*.8)} ${N(y-q*.62)} A${N(q)} ${N(q)} 0 0 1 ${N(x+q*.5)} ${N(y-q*.87)}" stroke="${sun}" stroke-opacity=".5" stroke-width="1.6" fill="none"/>`}
  s+=`<g fill="${f2}">${arka}</g><g fill="${I}" opacity=".5">${arka}</g>${on}`;
  let yakin="";
  for(const [x,y,q] of [[26,376,17],[96,382,18],[166,378,16],[304,381,17],[372,386,15]])yakin+=`<circle cx="${x}" cy="${y}" r="${q}"/><path d="M${x-q*2.1} 404 Q${x-q*2} ${y+q*1.35} ${x} ${y+q*1.1} Q${x+q*2} ${y+q*1.35} ${x+q*2.1} 404z"/>`;
  s+=`<g fill="${I}">${yakin}</g>`;
  for(const [x,y,q] of [[26,376,17],[96,382,18],[166,378,16],[304,381,17],[372,386,15]])s+=`<path d="M${N(x-q*.5)} ${N(y-q*.87)} A${q} ${q} 0 0 1 ${N(x+q*.87)} ${N(y-q*.5)}" stroke="${sun}" stroke-opacity=".55" stroke-width="2" fill="none"/>`;
  // havaya kalkmış iki fotoğraf makinesi + flaş
  for(const [x,y] of [[62,338],[270,342]])s+=`<path d="M${x} ${y+34} L${x} ${y+8}" stroke="${I}" stroke-width="6" stroke-linecap="round"/><rect x="${x-9}" y="${y-4}" width="18" height="12" rx="2.5" fill="${I}" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2"/><circle cx="${x}" cy="${y+2}" r="3" fill="${s2}"/><path d="M${x+7} ${y-12} l1.6 5 l5 1.6 l-5 1.6 l-1.6 5 l-1.6 -5 l-5 -1.6 l5 -1.6z" fill="#fff" opacity=".9"/>`;
  return s;
},

/* ============ 24) WRIGHT KARDEŞLER, KITTY HAWK 1903 ============ */
"wright-kardesler-kitty-hawk-1903":(P,r)=>{
  /* Flyer x 150–420, y 75–250 (raydan yeni kalkmış); ray ve koşan siluet x<325 kumda.
     Sağ: puslu güneş, deniz ve düz kum. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}wg"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}wk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset="1" stop-color="${I}" stop-opacity=".6"/></linearGradient></defs>`;
  // puslu kış güneşi
  s+=`<rect width="800" height="250" fill="${s2}" opacity=".3"/>`;
  s+=`<circle cx="646" cy="136" r="200" fill="url(#${uid}wg)"/><circle cx="646" cy="136" r="34" fill="${sun}" opacity=".9"/>`;
  // rüzgârın sürüklediği ince bulutlar
  for(const [x,y,w,o] of [[40,84,230,.1],[330,66,300,.08],[470,188,260,.1],[90,150,120,.07],[560,96,220,.07]])s+=`<path d="M${x} ${y} q${w*.3} -9 ${w*.55} -3 q${w*.25} 5 ${w*.45} -4" stroke="#fff" stroke-opacity="${o}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  // martılar
  for(const [x,y,k] of [[520,214,1],[556,202,.75],[92,118,.8]])s+=`<path d="M${x-8*k} ${y} q${4*k} ${-5*k} ${8*k} 0 q${4*k} ${-5*k} ${8*k} 0" stroke="${I}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;

  // --- Atlantik: ufukta deniz şeridi ---
  s+=`<rect y="246" width="800" height="50" fill="${f1}"/><rect y="246" width="800" height="2" fill="${sun}" opacity=".4"/>`;
  for(let i=0;i<22;i++){const y=250+r()*30,w=14+r()*46,x=646+(r()-.5)*(60+(y-250)*7);s+=`<rect x="${N(x-w/2)}" y="${N(y)}" width="${N(w)}" height="1.8" rx="1" fill="${sun}" opacity="${(.25+r()*.4).toFixed(2)}"/>`}
  for(let i=0;i<9;i++){const x=300+r()*480,y=262+r()*22;s+=`<path d="M${N(x)} ${N(y)} q7 -3 14 0 q7 3 14 0" stroke="#fff" stroke-opacity=".22" stroke-width="1.6" fill="none"/>`}

  // --- kumullar ---
  // uzak büyük kumul (solda) + üstünde iki baraka
  s+=`<path d="M-10 262 Q60 196 150 206 Q238 216 300 256 Q350 280 440 284 L440 320 L-10 320z" fill="${f1}"/><path d="M-10 262 Q60 196 150 206 Q238 216 300 256 Q350 280 440 284 L440 320 L-10 320z" fill="${sun}" opacity=".16"/>`;
  s+=`<path d="M-10 262 Q60 196 150 206 Q238 216 300 256 Q350 280 440 284" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/>`;
  s+=`<g fill="${I}"><path d="M38 222 L38 210 L50 203 L62 210 L62 222z"/><path d="M70 218 L70 207 L79 201 L88 207 L88 218z"/></g>`;
  // kumul sırtından savrulan kum
  for(let i=0;i<7;i++){const x=40+i*34;s+=`<path d="M${x} ${N(214-Math.sin(i*.7)*6)} q20 -9 44 -8" stroke="${sun}" stroke-opacity=".2" stroke-width="3" stroke-linecap="round" fill="none"/>`}
  // düz kum (ön)
  s+=`<path d="M-10 300 Q180 282 420 290 Q620 296 810 284 L810 400 L-10 400z" fill="${f2}"/><path d="M-10 300 Q180 282 420 290 Q620 296 810 284 L810 400 L-10 400z" fill="${sun}" opacity=".1"/><path d="M-10 300 Q180 282 420 290 Q620 296 810 284 L810 400 L-10 400z" fill="url(#${uid}wk)"/>`;
  s+=`<path d="M-10 300 Q180 282 420 290 Q620 296 810 284" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="1.8"/>`;
  // kumda rüzgâr izleri
  for(let i=0;i<20;i++){const x=r()*780,y=306+r()*72;s+=`<path d="M${N(x)} ${N(y)} q${N(16+r()*14)} -3 ${N(40+r()*30)} -1" stroke="${sun}" stroke-opacity="${(.08+r()*.1).toFixed(2)}" stroke-width="1.6" stroke-linecap="round" fill="none"/>`}

  // --- fırlatma rayı: (30,352) → (322,322) ---
  const RX=x=>352-(x-30)*30/292;
  s+=`<path d="M30 352 L322 322" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M30 350 L322 320" stroke="${sun}" stroke-opacity=".55" stroke-width="1.4"/>`;
  for(let x=48;x<322;x+=34)s+=`<path d="M${x-5} ${N(RX(x)+6)} L${x+5} ${N(RX(x)-1)}" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`;
  // rayda kalan küçük araba (kalkış arabası)
  s+=`<rect x="286" y="${N(RX(300)-9)}" width="30" height="6" rx="2" fill="${I}" transform="rotate(-5.9 300 ${N(RX(300))})"/>`;
  // uçağın kumdaki gölgesi
  s+=`<ellipse cx="318" cy="316" rx="96" ry="6" fill="${I}" opacity=".3"/>`;
  // koşan siluet (kanat ucunda) + üçayaklı fotoğraf makinesi
  s+=ozKisi(226,314,32,I,8)+`<path d="M231 291 L245 282" stroke="${I}" stroke-width="3.8" stroke-linecap="round"/>`;
  s+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M66 366 L76 334 L88 366 M76 334 L77 368" stroke-width="2.6"/></g><rect x="66" y="320" width="22" height="15" rx="2" fill="${I}"/><rect x="86" y="324" width="7" height="7" fill="${I}"/><circle cx="94" cy="327.5" r="2" fill="${sun}"/>`;
  // ön planda rüzgârda yatmış kum otları
  let ot="";
  for(const [x,y,k] of [[14,388,1.2],[40,394,1],[124,392,.9],[176,396,1.1],[232,390,.8],[452,398,.7],[20,330,.6],[150,340,.5]])
    for(let j=0;j<6;j++){const h=(16+r()*18)*k,e=(10+r()*16)*k;ot+=`M${N(x+j*3.4)} ${y} q${N(e*.2)} ${N(-h*.7)} ${N(e)} ${N(-h)} `}
  s+=`<path d="${ot.trim()}" stroke="${I}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;

  // --- FLYER (çift kanat, önde irtifa dümeni, arkada çift dümen, iki itici pervane) ---
  const OX=270,OY=180;
  const p=(a,f,u)=>`${N(OX+a*.56+f*.84)} ${N(OY+a*.22-f*.13-u)}`; // a=kanat boyunca, f=ileri, u=yukarı
  const dort=(a0,a1,f0,f1_,u,fill,op)=>`<path d="M${p(a0,f0,u)} L${p(a1,f0,u)} L${p(a1,f1_,u)} L${p(a0,f1_,u)}z" fill="${fill}" opacity="${op}"/>`;
  const cizgi=(A,B,w,o)=>`<path d="M${A} L${B}" stroke="${I}" stroke-width="${w}" stroke-opacity="${o||1}" stroke-linecap="round"/>`;
  const SP=114,CH=36,GAP=40;
  let u="";
  // kuyruk kirişleri + çift dikey dümen
  for(const a of [-10,10])u+=cizgi(p(a,2,GAP),p(a,-70,GAP-2),1.5)+cizgi(p(a,2,0),p(a,-70,6),1.5);
  for(const a of [-10,10])u+=`<path d="M${p(a,-90,5)} L${p(a,-68,5)} L${p(a,-68,GAP-1)} L${p(a,-90,GAP-1)}z" fill="${sun}" opacity="${a<0?".7":".92"}" stroke="${I}" stroke-opacity=".5" stroke-width="1"/>`;
  // kızaklar + öne uzanan irtifa dümeni taşıyıcıları
  for(const a of [-16,16])u+=`<path d="M${p(a,-8,-13)} L${p(a,74,-13)} Q${p(a,104,-12)} ${p(a,112,12)}" stroke="${I}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`+cizgi(p(a,4,-13),p(a,4,0),1.6)+cizgi(p(a,32,-13),p(a,32,0),1.6)+cizgi(p(a,34,GAP),p(a,112,30),1.3,.8);
  // alt kanat
  u+=dort(-SP,SP,0,CH,0,sun,.8);
  for(let a=-SP+19;a<SP;a+=19)u+=cizgi(p(a,0,0),p(a,CH,0),.9,.25);
  // arka dikmeler
  for(let i=0;i<7;i++){const a=-SP+i*SP/3;u+=cizgi(p(a,3,0),p(a,3,GAP),1.5,.75)}
  // motor + yüzükoyun pilot (küçük siluet)
  u+=`<path d="M${p(10,8,1)} L${p(24,8,1)} L${p(24,8,13)} L${p(10,8,13)}z M${p(24,8,1)} L${p(24,26,1)} L${p(24,26,13)} L${p(24,8,13)}z" fill="${I}"/>`;
  u+=`<path d="M${p(-10,4,4)} L${p(-10,27,5)}" stroke="${I}" stroke-width="6.5" stroke-linecap="round"/><circle cx="${N(OX-5.6+33*.84)}" cy="${N(OY-2.2-33*.13-7.5)}" r="3.8" fill="${I}"/>`;
  // pervaneler (dönüyor: yarı saydam disk + kanat)
  for(const a of [-38,38]){const cx=OX+a*.56-12*.84,cy=OY+a*.22+12*.13-GAP/2;
    u+=cizgi(p(a,3,GAP/2),p(a,-12,GAP/2),2.2)+`<ellipse cx="${N(cx)}" cy="${N(cy)}" rx="11" ry="27" fill="#fff" opacity=".2" transform="rotate(-24 ${N(cx)} ${N(cy)})"/><ellipse cx="${N(cx)}" cy="${N(cy)}" rx="11" ry="27" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" transform="rotate(-24 ${N(cx)} ${N(cy)})"/><path d="M${N(cx-7)} ${N(cy-24)} L${N(cx+7)} ${N(cy+24)}" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`}
  // ön dikmeler + çapraz teller
  for(let i=0;i<7;i++){const a=-SP+i*SP/3;u+=cizgi(p(a,CH-3,0),p(a,CH-3,GAP),1.8);
    if(i<6)u+=cizgi(p(a,CH-3,0),p(a+SP/3,CH-3,GAP),.8,.4)+cizgi(p(a,CH-3,GAP),p(a+SP/3,CH-3,0),.8,.4)}
  // üst kanat
  u+=dort(-SP,SP,0,CH,GAP,sun,1)+`<path d="M${p(-SP,0,GAP)} L${p(SP,0,GAP)} L${p(SP,CH,GAP)} L${p(-SP,CH,GAP)}z" fill="none" stroke="${I}" stroke-opacity=".5" stroke-width="1.1"/>`;
  for(let a=-SP+19;a<SP;a+=19)u+=cizgi(p(a,0,GAP),p(a,CH,GAP),.9,.22);
  u+=`<path d="M${p(-SP,0,0)} L${p(SP,0,0)} L${p(SP,CH,0)} L${p(-SP,CH,0)}z" fill="none" stroke="${I}" stroke-opacity=".5" stroke-width="1.1"/>`;
  // ön irtifa dümeni (çift yüzey)
  for(const a of [-36,0,36])u+=cizgi(p(a,112,12),p(a,112,30),1.3);
  u+=dort(-42,42,102,122,12,sun,.82)+dort(-42,42,102,122,30,sun,1);
  u+=`<path d="M${p(-42,102,30)} L${p(42,102,30)} L${p(42,122,30)} L${p(-42,122,30)}z" fill="none" stroke="${I}" stroke-opacity=".5" stroke-width="1"/>`;
  s+=`<g transform="translate(${OX} ${OY}) scale(1.24) translate(${-OX} ${-OY})">${u}</g>`;
  // hız çizgileri (uçağın arkasında)
  for(const [x,y,w] of [[70,118,70],[44,150,90],[84,182,56]])s+=`<path d="M${x} ${y} h${w}" stroke="#fff" stroke-opacity=".28" stroke-width="2.2" stroke-linecap="round"/>`;
  return s;
},

/* ============ 25) GUTENBERG VE MATBAA, 1455 ============ */
"gutenberg-matbaa-1455":(P,r)=>{
  /* Vidalı ahşap pres x 160–352 (kol 378'e uzanır, y≈170); harf kasası sol önde; ipte sayfalar ve raf üst-ortada (y<245);
     pencere sağ üstte. Sağ alt: yalnız döşeme ve pencereden düşen ışık. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}gg"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><clipPath id="${uid}gc"><path d="M612 252 L612 134 Q612 80 678 80 Q744 80 744 134 L744 252z"/></clipPath></defs>`;
  // atölye duvarı + ahşap karkas
  s+=`<rect width="800" height="334" fill="${I}" opacity=".42"/>`;
  s+=`<rect y="44" width="800" height="13" fill="${I}"/><rect y="57" width="800" height="2" fill="${sun}" opacity=".14"/>`;
  for(const x of [20,570,776])s+=`<rect x="${x}" y="57" width="12" height="277" fill="${I}" opacity=".75"/>`;
  s+=`<path d="M32 57 L96 57 L32 120z M570 57 L506 57 L570 120z" fill="${I}" opacity=".6"/>`;
  // duvarda taş/sıva dokusu
  for(let i=0;i<12;i++){const x=40+r()*500,y=70+r()*230;s+=`<path d="M${N(x)} ${N(y)} h${N(14+r()*22)}" stroke="${sun}" stroke-opacity=".06" stroke-width="2" stroke-linecap="round"/>`}

  // --- pencere: Mainz çatıları ---
  const PEN=`M612 252 L612 134 Q612 80 678 80 Q744 80 744 134 L744 252z`;
  s+=`<circle cx="678" cy="170" r="190" fill="url(#${uid}gg)" opacity=".55"/>`;
  s+=`<path d="${PEN}" fill="${s2}"/><g clip-path="url(#${uid}gc)"><circle cx="700" cy="150" r="120" fill="url(#${uid}gg)"/><circle cx="716" cy="118" r="15" fill="${sun}" opacity=".85"/>`;
  s+=`<path d="M632 252 L632 196 L642 196 L642 168 L650 138 L658 168 L658 196 L684 196 L684 160 L694 118 L704 160 L704 196 L718 196 L718 178 L725 158 L732 178 L732 252z" fill="${f1}"/>`;
  s+=`<path d="M606 252 L606 222 L612 222 L612 214 L618 214 L618 206 L624 206 L624 198 L632 198 L632 206 L638 206 L638 214 L644 214 L644 226 L664 226 L676 208 L688 226 L702 226 L702 220 L708 220 L708 212 L716 212 L716 204 L724 204 L724 212 L732 212 L732 220 L738 220 L738 228 L750 228 L750 252z" fill="${I}"/>`;
  s+=`<rect x="622" y="228" width="5" height="8" fill="${sun}" opacity=".7"/><rect x="714" y="232" width="5" height="8" fill="${sun}" opacity=".7"/><rect x="672" y="234" width="5" height="7" fill="${sun}" opacity=".5"/></g>`;
  s+=`<path d="M678 80 L678 252 M612 140 L744 140 M612 196 L744 196" stroke="${I}" stroke-width="3.4"/><path d="${PEN}" fill="none" stroke="${I}" stroke-width="8"/><path d="${PEN}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4"/><rect x="600" y="252" width="156" height="9" fill="${I}"/><rect x="600" y="252" width="156" height="2" fill="${sun}" opacity=".35"/>`;

  // --- döşeme ---
  s+=`<rect y="334" width="800" height="66" fill="${f2}"/><rect y="334" width="800" height="2.4" fill="${sun}" opacity=".22"/>`;
  for(const [x,e] of [[60,-90],[200,-60],[340,-30],[470,0],[600,34],[730,66]])s+=`<path d="M${x} 334 L${x+e} 400" stroke="${I}" stroke-opacity=".45" stroke-width="1.6"/>`;
  // pencereden düşen ışık
  s+=`<path d="M612 262 L744 262 L640 400 L360 400z" fill="${sun}" opacity=".06"/><ellipse cx="540" cy="366" rx="150" ry="16" fill="${sun}" opacity=".1"/>`;

  // --- ipe asılı basılmış sayfalar (iki sütun) ---
  const ip=x=>{const t=(x-336)/464;return (1-t)*(1-t)*96+2*t*(1-t)*132+t*t*88};
  s+=`<path d="M336 96 Q568 132 800 88" fill="none" stroke="${I}" stroke-width="2"/><path d="M336 96 Q568 132 800 88" fill="none" stroke="${sun}" stroke-opacity=".25" stroke-width=".8"/>`;
  for(const [x,a] of [[420,-4],[474,3],[528,-2],[580,3]])s+=ozSayfa(x,ip(x)+1,46,62,a,P);

  // --- raf: kitaplar, mürekkep kabı, tampon, mum ---
  s+=`<rect x="376" y="238" width="200" height="6" fill="${I}"/><rect x="376" y="238" width="200" height="1.6" fill="${sun}" opacity=".3"/><path d="M392 244 L392 258 L404 244z M560 244 L560 258 L548 244z" fill="${I}"/>`;
  s+=`<rect x="390" y="200" width="11" height="38" fill="${f1}"/><rect x="402" y="194" width="13" height="44" fill="${I}"/><rect x="416" y="204" width="10" height="34" fill="${s2}"/><path d="M427 238 L438 202 L449 205 L438 238z" fill="${f1}"/><path d="M402 204 h13 M402 228 h13 M390 210 h11 M416 212 h10" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/>`;
  s+=`<path d="M462 238 L460 222 Q460 216 466 216 L484 216 Q490 216 490 222 L488 238z" fill="${I}"/><rect x="465" y="210" width="20" height="6" rx="2" fill="${I}"/><rect x="466" y="224" width="18" height="7" fill="${sun}" opacity=".5"/>`;
  s+=`<path d="M502 238 Q500 222 514 222 Q528 222 526 238z" fill="${I}"/><rect x="511" y="204" width="6" height="20" rx="3" fill="${f1}"/>`; // mürekkep tamponu
  s+=`<circle cx="552" cy="204" r="26" fill="url(#${uid}gg)"/><rect x="548" y="214" width="8" height="24" fill="${sun}"/><path d="M552 213 Q546 204 552 194 Q558 204 552 213z" fill="${sun}"/><ellipse cx="552" cy="238" rx="10" ry="2.4" fill="${I}"/>`;

  // --- VİDALI BASKI PRESİ ---
  s+=`<ellipse cx="257" cy="376" rx="120" ry="7" fill="${I}" opacity=".45"/>`;
  // tavana payandalar
  s+=`<path d="M194 72 L182 57 M320 72 L332 57" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`;
  // alt tabla ve ayaklar
  s+=`<g fill="${I}"><rect x="160" y="256" width="192" height="11"/><rect x="198" y="300" width="118" height="12"/><rect x="166" y="366" width="46" height="10" rx="2"/><rect x="302" y="366" width="46" height="10" rx="2"/></g><path d="M160 256 h192" stroke="${sun}" stroke-opacity=".45" stroke-width="1.6"/>`;
  s+=`<path d="M198 334 L222 312 M316 334 L292 312" stroke="${I}" stroke-width="6"/>`;
  // iki yan dikme + tepe kirişi
  s+=`<g fill="${I}"><rect x="180" y="70" width="18" height="302"/><rect x="316" y="70" width="18" height="302"/><rect x="164" y="68" width="186" height="22" rx="2"/></g>`;
  s+=`<path d="M183 92 L183 368 M319 92 L319 368" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/><path d="M164 69 h186" stroke="${sun}" stroke-opacity=".45" stroke-width="1.6"/>`;
  for(const y of [110,290])s+=`<circle cx="189" cy="${y}" r="2.4" fill="${sun}" opacity=".5"/><circle cx="325" cy="${y}" r="2.4" fill="${sun}" opacity=".5"/>`;
  // orta kiriş (somun)
  s+=`<rect x="198" y="128" width="118" height="22" fill="${f2}"/><rect x="198" y="128" width="118" height="22" fill="none" stroke="${I}" stroke-width="2.4"/><path d="M198 129 h118" stroke="${sun}" stroke-opacity=".4" stroke-width="1.4"/>`;
  // vida
  s+=`<rect x="249" y="90" width="16" height="112" fill="${f1}"/><rect x="249" y="90" width="16" height="112" fill="none" stroke="${I}" stroke-width="2"/>`;
  let dis="";for(let y=94;y<200;y+=7.5)if(y<126||y>150)dis+=`M249 ${N(y+5)} L265 ${N(y)} `;
  s+=`<path d="${dis.trim()}" stroke="${sun}" stroke-opacity=".7" stroke-width="1.8"/>`;
  // kol yuvası + pres kolu (sağa uzanır)
  s+=`<rect x="243" y="168" width="28" height="24" rx="3" fill="${I}"/><path d="M257 180 L378 170" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M262 177 L374 167.6" stroke="${sun}" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/><path d="M350 172.3 L378 170" stroke="${s2}" stroke-width="11" stroke-linecap="round"/><path d="M350 172.3 L378 170" stroke="${I}" stroke-opacity=".4" stroke-width="11" stroke-linecap="round" stroke-dasharray="2 5"/>`;
  // askı + baskı tablası (platen)
  s+=`<rect x="240" y="200" width="34" height="13" fill="${I}"/><path d="M242 213 L212 222 M272 213 L302 222" stroke="${I}" stroke-width="2.4"/>`;
  s+=`<rect x="204" y="220" width="106" height="15" rx="2" fill="${I}"/><path d="M204 221 h106" stroke="${sun}" stroke-opacity=".5" stroke-width="1.6"/>`;
  // kâğıt + harf kalıbı yatağı
  s+=`<rect x="200" y="237" width="114" height="4" fill="${sun}"/><rect x="194" y="241" width="126" height="15" fill="${f2}"/><rect x="194" y="241" width="126" height="15" fill="none" stroke="${I}" stroke-width="2"/>`;
  for(let x=199;x<316;x+=5.6)s+=`<rect x="${N(x)}" y="244" width="3.4" height="9" fill="${sun}" opacity="${(.3+r()*.4).toFixed(2)}"/>`;

  // --- harf kasası (sol önde): gözlerde kurşun harfler ---
  s+=`<path d="M22 356 L14 400 M146 356 L154 400 M84 356 L84 400" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  s+=`<path d="M24 254 L138 254 L152 358 L8 358z" fill="${I}"/><path d="M24 254 L138 254 L152 358 L8 358z" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="2" stroke-linejoin="round"/>`;
  const KX=(c,t)=>24-16*t+c*(114+30*t)/5, KY=t=>254+104*t;
  let izg="",harf="";
  for(let c=1;c<5;c++)izg+=`M${N(KX(c,0))} 254 L${N(KX(c,1))} 358 `;
  for(let q=1;q<4;q++)izg+=`M${N(KX(0,q/4))} ${N(KY(q/4))} L${N(KX(5,q/4))} ${N(KY(q/4))} `;
  s+=`<path d="${izg.trim()}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.5" fill="none"/>`;
  for(let q=0;q<4;q++)for(let c=0;c<5;c++){const n=2+Math.floor(r()*3),t=(q+.62)/4,x0=KX(c,t)+4,w=(KX(c+1,t)-KX(c,t))-8;
    for(let i=0;i<n;i++)harf+=`<rect x="${N(x0+i*w/n)}" y="${N(KY(t)-5-r()*4)}" width="${N(Math.min(5.4,w/n-1.4))}" height="${N(7+r()*3)}"/>`}
  s+=`<g fill="${sun}" opacity=".88">${harf}</g>`;

  return s;
},

/* ============ 26) ROMA HAMAMINDA BİR GÜN, MS 109 (figürler giyimli, küçük siluet) ============ */
"roma-hamaminda-bir-gun-109":(P,r)=>{
  /* Kubbe ışığı (oculus) üst-ortada y≈86; kemerler ve sütunlar y 200–320; figürler solda havuz kenarında (x<320).
     Sağ alt: yalnız havuz suyu ve buhar. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  const yC=x=>{const t=x/800;return 212-64*t*(1-t)}, yF=x=>{const t=x/800;return 322-52*t*(1-t)};
  let s=`<defs><radialGradient id="${uid}rg"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity=".06"/></linearGradient><linearGradient id="${uid}rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".75"/><stop offset="1" stop-color="${I}" stop-opacity=".15"/></linearGradient></defs>`;
  // --- kasetli kubbe ---
  s+=`<rect width="800" height="216" fill="${f2}"/><rect width="800" height="216" fill="url(#${uid}rk)"/>`;
  for(let k=0;k<22;k++){const a=k/22*2*Math.PI;s+=`<path d="M${N(400+Math.cos(a)*50)} ${N(86+Math.sin(a)*17)} L${N(400+Math.cos(a)*560)} ${N(86+Math.sin(a)*230)}" stroke="${sun}" stroke-opacity=".12" stroke-width="1.6"/>`}
  for(const [a,b] of [[82,29],[128,47],[186,71],[260,102],[350,140]])s+=`<ellipse cx="400" cy="86" rx="${a}" ry="${b}" fill="none" stroke="${sun}" stroke-opacity=".14" stroke-width="1.6"/>`;
  s+=`<circle cx="400" cy="92" r="150" fill="url(#${uid}rg)" opacity=".7"/>`;
  s+=`<ellipse cx="400" cy="86" rx="50" ry="17" fill="${I}"/><ellipse cx="400" cy="87" rx="44" ry="14" fill="${sun}"/><ellipse cx="400" cy="86" rx="50" ry="17" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="2"/>`;

  // --- duvar: kemerli nişler ---
  s+=`<path d="M0 ${yC(0)} Q400 180 800 ${yC(800)} L800 ${yF(800)} Q400 296 0 ${yF(0)}z" fill="${f1}"/><path d="M0 ${yC(0)} Q400 180 800 ${yC(800)} L800 ${yF(800)} Q400 296 0 ${yF(0)}z" fill="${s2}" opacity=".22"/>`;
  for(const [x,w] of [[86,44],[240,50],[400,56],[560,50],[714,44]]){
    const yt=yC(x)+15,yb=yF(x)+2;
    s+=`<path d="M${x-w} ${N(yb)} L${x-w} ${N(yt+w)} A${w} ${w} 0 0 1 ${x+w} ${N(yt+w)} L${x+w} ${N(yb)}z" fill="${I}" opacity=".62"/>`;
    s+=`<path d="M${x-w} ${N(yt+w)} A${w} ${w} 0 0 1 ${x+w} ${N(yt+w)}" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="3"/>`;
    const v=w-11;
    if(x===400){ // ortadaki kemer: aydınlık bir sonraki salon
      s+=`<path d="M${x-v} ${N(yb)} L${x-v} ${N(yt+w+3)} A${v} ${v} 0 0 1 ${x+v} ${N(yt+w+3)} L${x+v} ${N(yb)}z" fill="${s2}"/><path d="M${x-v} ${N(yb)} L${x-v} ${N(yt+w+3)} A${v} ${v} 0 0 1 ${x+v} ${N(yt+w+3)} L${x+v} ${N(yb)}z" fill="${sun}" opacity=".45"/>`;
      s+=`<path d="M${x-v} ${N(yb-26)} h${v*2} M${x-18} ${N(yb)} v-64 M${x+18} ${N(yb)} v-64" stroke="${f1}" stroke-opacity=".45" stroke-width="3"/>`;
    }else{ // yan nişler: yüksek pencere + kandil
      s+=`<path d="M${x-v+8} ${N(yt+w+26)} L${x-v+8} ${N(yt+w+4)} A${v-8} ${v-8} 0 0 1 ${x+v-8} ${N(yt+w+4)} L${x+v-8} ${N(yt+w+26)}z" fill="${s2}" opacity=".55"/><path d="M${x} ${N(yt+12)} L${x} ${N(yt+w+26)} M${x-v+8} ${N(yt+w+8)} h${(v-8)*2}" stroke="${I}" stroke-opacity=".7" stroke-width="2.4"/>`;
    }
  }
  // sütunlar (kemer aralarında)
  for(const x of [163,320,480,637]){const y0=yC(x)+4,y1=yF(x)+3;
    s+=`<rect x="${x-10}" y="${N(y0)}" width="20" height="${N(y1-y0)}" fill="${f1}"/><rect x="${x-10}" y="${N(y0)}" width="20" height="${N(y1-y0)}" fill="${sun}" opacity=".5"/><rect x="${x+3}" y="${N(y0)}" width="7" height="${N(y1-y0)}" fill="${I}" opacity=".3"/>`;
    s+=`<path d="M${x-4} ${N(y0+12)} V${N(y1-8)} M${x+1} ${N(y0+12)} V${N(y1-8)}" stroke="${I}" stroke-opacity=".2" stroke-width="1.2"/>`;
    s+=`<path d="M${x-16} ${N(y0)} L${x+16} ${N(y0)} L${x+11} ${N(y0+11)} L${x-11} ${N(y0+11)}z" fill="${sun}" opacity=".85"/><rect x="${x-14}" y="${N(y1-7)}" width="28" height="8" rx="2" fill="${sun}" opacity=".8"/>`}
  // korniş
  s+=`<path d="M0 ${yC(0)-16} Q400 164 800 ${yC(800)-16} L800 ${yC(800)+2} Q400 182 0 ${yC(0)+2}z" fill="${I}"/><path d="M0 ${yC(0)-16} Q400 164 800 ${yC(800)-16}" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/>`;
  let disl="";for(let x=8;x<800;x+=14)disl+=`<rect x="${x}" y="${N(yC(x)-8)}" width="6" height="5"/>`;
  s+=`<g fill="${sun}" opacity=".3">${disl}</g>`;

  // --- zemin + havuz ---
  s+=`<path d="M0 ${yF(0)} Q400 296 800 ${yF(800)} L800 400 L0 400z" fill="${f2}"/><path d="M0 ${yF(0)} Q400 296 800 ${yF(800)}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/>`;
  s+=`<ellipse cx="400" cy="372" rx="372" ry="54" fill="${sun}" opacity=".5"/><ellipse cx="400" cy="372" rx="372" ry="54" fill="none" stroke="${I}" stroke-opacity=".5" stroke-width="2"/>`;
  s+=`<ellipse cx="400" cy="376" rx="356" ry="49" fill="${f1}"/><ellipse cx="400" cy="376" rx="356" ry="49" fill="${I}" opacity=".25"/><ellipse cx="400" cy="376" rx="356" ry="49" fill="${s2}" opacity=".16"/>`;
  // mozaik bordür (havuzun arka kenarı)
  s+=`<path d="M70 344 Q400 302 730 344" fill="none" stroke="${I}" stroke-opacity=".55" stroke-width="3" stroke-dasharray="7 5"/>`;
  // suya düşen ışık + halkalar
  s+=`<ellipse cx="400" cy="340" rx="92" ry="7" fill="${sun}" opacity=".32"/>`;
  for(const [x,y,w] of [[160,356,60],[250,372,44],[610,350,54],[690,366,40],[330,366,30]])s+=`<path d="M${x} ${y} q${w/4} -4 ${w/2} 0 q${w/4} 4 ${w/2} 0" stroke="#fff" stroke-opacity=".2" stroke-width="1.8" fill="none"/>`;
  // oculus'tan inen ışık sütunu
  s+=`<path d="M360 90 L440 90 L498 342 L302 342z" fill="url(#${uid}rb)"/><path d="M380 90 L420 90 L450 342 L350 342z" fill="url(#${uid}rb)" opacity=".5"/>`;
  // buhar
  for(let i=0;i<16;i++){const x=60+r()*680,y=250+r()*90;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(18+r()*30)}" fill="#fff" opacity="${(.03+r()*.045).toFixed(3)}"/>`}
  for(const [x,y] of [[136,300],[452,296],[624,318],[700,300],[300,290]])s+=`<path d="M${x} ${y} q9 -13 0 -26 q-9 -13 0 -26 q9 -13 0 -26" stroke="#fff" stroke-opacity=".2" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;

  // --- hamam sakinleri: örtülü küçük siluetler ---
  s+=ozOrtulu(394,305,20,f1)+ozOrtulu(408,306,18,f1); // aydınlık kapıda iki kişi
  s+=ozOrtulu(262,312,30,I)+ozOrtulu(548,311,28,I)+ozOrtulu(570,313,30,I);
  // sol önde, havuz kenarında sohbet eden iki kişi + oturan biri
  s+=`<ellipse cx="118" cy="335" rx="70" ry="6" fill="${I}" opacity=".35"/>`;
  s+=ozOrtulu(96,336,62,I)+ozOrtulu(142,334,54,I);
  s+=`<path d="M104 298 L128 288" stroke="${I}" stroke-width="6" stroke-linecap="round"/><path d="M84 300 Q98 316 86 336" stroke="${sun}" stroke-opacity=".3" stroke-width="2" fill="none"/><path d="M134 304 Q148 318 138 334" stroke="${sun}" stroke-opacity=".3" stroke-width="2" fill="none"/>`;
  s+=`<path d="M196 334 Q190 306 206 302 Q222 306 218 334z" fill="${I}"/><circle cx="207" cy="295" r="6" fill="${I}"/><path d="M204 332 L230 336 L234 354" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  // kenarda yağ şişesi
  s+=`<circle cx="176" cy="333" r="5.5" fill="${I}"/><rect x="174" y="323" width="4" height="6" fill="${I}"/>`;
  // ön planda çerçeveleyen iki koyu sütun
  s+=`<rect x="-14" y="0" width="46" height="400" fill="${I}"/><rect x="32" y="0" width="3" height="400" fill="${sun}" opacity=".22"/><rect x="772" y="0" width="42" height="400" fill="${I}"/><rect x="769" y="0" width="3" height="400" fill="${sun}" opacity=".22"/>`;
  return s;
},

/* ============ 27) NAİM SÜLEYMANOĞLU, SEUL 1988 (insan portresi ve olimpiyat halkaları YOK) ============ */
"naim-suleymanoglu-seul-1988":(P,r)=>{
  /* Halter x 14–338, y 245–332 platformda; altın madalya tam üstünde (y 40–190); skor tabelası sağ üstte (y<200).
     Sağ alt: yalnız sahne zemini. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ng"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity=".03"/></linearGradient></defs>`;
  // karanlık salon
  s+=`<rect width="800" height="300" fill="${I}" opacity=".62"/>`;
  // tribünler: sıra sıra seyirci (nokta dizileri) + flaşlar
  for(let i=0;i<8;i++){const y=196+i*13;s+=`<path d="M-6 ${y} H806" stroke="${i%2?f1:s2}" stroke-opacity="${(.3+i*.05).toFixed(2)}" stroke-width="${N(5+i*.5)}" stroke-linecap="round" stroke-dasharray="0.1 ${N(10+i*.8)}" stroke-dashoffset="${N(r()*10)}"/>`}
  for(let i=0;i<9;i++){const x=20+r()*760,y=198+r()*86;s+=`<path d="M${N(x)} ${N(y-5)} l1.2 3.8 l3.8 1.2 l-3.8 1.2 l-1.2 3.8 l-1.2 -3.8 l-3.8 -1.2 l3.8 -1.2z" fill="#fff" opacity="${(.5+r()*.4).toFixed(2)}"/>`}
  // tavan ışıkları
  s+=`<rect x="20" y="54" width="760" height="4" fill="${I}"/>`;
  for(let i=0;i<10;i++){const x=56+i*76.5;s+=`<circle cx="${N(x)}" cy="64" r="16" fill="url(#${uid}ng)" opacity=".7"/><rect x="${N(x-7)}" y="58" width="14" height="9" rx="2" fill="${I}"/><circle cx="${N(x)}" cy="68" r="4" fill="${sun}"/>`}
  // platforma inen iki hüzme
  s+=`<path d="M48 68 L64 68 L280 330 L80 330z" fill="url(#${uid}nb)"/><path d="M354 68 L370 68 L280 330 L80 330z" fill="url(#${uid}nb)"/>`;

  // --- skor tabelası: 190.0 kg, üç beyaz ışık (geçerli kaldırış) ---
  s+=`<path d="M510 58 L510 88 M710 58 L710 88" stroke="${I}" stroke-width="4"/>`;
  s+=`<rect x="468" y="86" width="284" height="114" rx="6" fill="${I}"/><rect x="468" y="86" width="284" height="114" rx="6" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="2"/><rect x="476" y="94" width="268" height="98" rx="3" fill="${f2}" opacity=".6"/>`;
  s+=ozYedi(1,560,104,22,42,sun)+ozYedi(9,596,104,22,42,sun)+ozYedi(0,632,104,22,42,sun)+`<circle cx="666" cy="147" r="3" fill="${sun}"/>`+ozYedi(0,680,104,22,42,sun);
  // deneme kutucukları + satır çizgileri (yazı yok)
  for(let i=0;i<3;i++)s+=`<rect x="490" y="${104+i*15}" width="10" height="10" rx="2" fill="${i<2?s2:sun}"/><rect x="506" y="${107+i*15}" width="${[30,22,34][i]}" height="4" rx="2" fill="${sun}" opacity=".45"/>`;
  for(const x of [560,610,660])s+=`<circle cx="${x}" cy="174" r="15" fill="url(#${uid}ng)"/><circle cx="${x}" cy="174" r="8" fill="#fff" opacity=".95"/>`;
  s+=`<rect x="490" y="170" width="46" height="4" rx="2" fill="${sun}" opacity=".45"/><rect x="490" y="179" width="30" height="4" rx="2" fill="${sun}" opacity=".3"/><rect x="690" y="170" width="40" height="8" rx="2" fill="${s2}"/>`;

  // --- sahne + ahşap halter platformu ---
  s+=`<rect y="298" width="800" height="102" fill="${f2}"/><rect y="298" width="800" height="102" fill="${I}" opacity=".3"/><rect y="298" width="800" height="2.4" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="M22 306 L354 306 L390 358 L-14 358z" fill="${f1}"/><path d="M22 306 L354 306 L390 358 L-14 358z" fill="${sun}" opacity=".16"/><path d="M-14 358 L390 358 L390 366 L-14 366z" fill="${I}" opacity=".8"/><path d="M22 306 L354 306" stroke="${sun}" stroke-opacity=".5" stroke-width="1.6"/>`;
  for(let i=1;i<8;i++){const x0=22+i*41.5,x1=-14+i*50.5;s+=`<path d="M${x0} 306 L${x1} 358" stroke="${I}" stroke-opacity=".3" stroke-width="1.4"/>`}
  s+=`<ellipse cx="180" cy="330" rx="150" ry="22" fill="${sun}" opacity=".14"/>`;

  // --- HALTER ---
  const BY=288,CX=180;
  const disk=(x,ry,rx,fill)=>`<ellipse cx="${x}" cy="${BY}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${I}" stroke-width="2.4"/><ellipse cx="${x}" cy="${BY}" rx="${N(rx*.5)}" ry="${N(ry*.52)}" fill="none" stroke="${I}" stroke-opacity=".3" stroke-width="1.6"/><ellipse cx="${x}" cy="${BY}" rx="${N(rx*.26)}" ry="${N(ry*.16)}" fill="${I}" opacity=".7"/><path d="M${N(x-rx*.62)} ${N(BY-ry*.62)} Q${N(x-rx*.95)} ${BY} ${N(x-rx*.62)} ${N(BY+ry*.62)}" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none"/>`;
  // disklerin platformdaki gölgesi
  s+=`<ellipse cx="${CX-124}" cy="331" rx="46" ry="6" fill="${I}" opacity=".5"/><ellipse cx="${CX+124}" cy="331" rx="46" ry="6" fill="${I}" opacity=".5"/><path d="M${CX-90} 333 h180" stroke="${I}" stroke-opacity=".3" stroke-width="3"/>`;
  // bar (çelik) + tebeşirli tutuş yerleri
  s+=`<path d="M${CX-166} ${BY} H${CX+166}" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M${CX-166} ${BY} H${CX+166}" stroke="${sun}" stroke-width="4.4" stroke-linecap="round"/><path d="M${CX-164} ${BY-1.4} H${CX+164}" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/>`;
  s+=`<path d="M${CX-52} ${BY} h22 M${CX+30} ${BY} h22" stroke="#fff" stroke-width="5.4" stroke-linecap="round"/><path d="M${CX-10} ${BY} h20" stroke="${I}" stroke-opacity=".3" stroke-width="4.4" stroke-dasharray="1.5 2"/>`;
  // diskler: dıştan içe (içteki büyükler önde)
  for(const k of [-1,1]){
    s+=`<rect x="${k<0?CX-166:CX+100}" y="${BY-5.5}" width="66" height="11" rx="3" fill="${sun}" stroke="${I}" stroke-width="2"/>`;
    s+=disk(CX+k*152,17,5,s2)+disk(CX+k*142,26,6.5,sun)+disk(CX+k*130,36,8.5,s2)+disk(CX+k*116,43,10,sun)+disk(CX+k*100,43,10,s2);
    s+=`<rect x="${k<0?CX-164:CX+156}" y="${BY-8}" width="8" height="16" rx="2" fill="${I}"/>`;
  }
  // tebeşir tozu
  for(let i=0;i<10;i++){const x=CX-70+r()*140,y=BY-30+r()*36;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(6+r()*14)}" fill="#fff" opacity="${(.03+r()*.05).toFixed(3)}"/>`}

  // --- altın madalya (halterin üstünde, kurdelesiyle) ---
  const MX=CX,MY=152;
  s+=`<circle cx="${MX}" cy="${MY}" r="96" fill="url(#${uid}ng)"/>`;
  for(let k=0;k<16;k++){const a=k/16*2*Math.PI,q0=42,q1=k%2?52:60;s+=`<path d="M${N(MX+Math.cos(a)*q0)} ${N(MY+Math.sin(a)*q0)} L${N(MX+Math.cos(a)*q1)} ${N(MY+Math.sin(a)*q1)}" stroke="${sun}" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>`}
  // kurdele (V)
  s+=`<path d="M${MX-50} 36 L${MX-28} 36 L${MX+6} ${MY-26} L${MX-10} ${MY-22}z" fill="${s2}"/><path d="M${MX+50} 36 L${MX+28} 36 L${MX-6} ${MY-26} L${MX+10} ${MY-22}z" fill="${f1}"/><path d="M${MX-39} 36 L${MX-2} ${MY-24} M${MX+39} 36 L${MX+2} ${MY-24}" stroke="${sun}" stroke-opacity=".7" stroke-width="3"/>`;
  s+=`<rect x="${MX-9}" y="${MY-33}" width="18" height="9" rx="3" fill="${sun}" stroke="${I}" stroke-width="1.6"/>`;
  s+=`<circle cx="${MX}" cy="${MY}" r="31" fill="${sun}" stroke="${I}" stroke-width="2.4"/><circle cx="${MX}" cy="${MY}" r="25" fill="none" stroke="${I}" stroke-opacity=".35" stroke-width="1.6"/>`;
  // madalyanın yüzü: defne dalları + "1"
  let defne="";
  for(let i=0;i<5;i++){const a=(118+i*26)*Math.PI/180;for(const k of [-1,1]){const x=MX+k*Math.cos(a)*-18,y=MY+Math.sin(a)*18;defne+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="2.4" ry="5" transform="rotate(${N(k*(i*26-40))} ${N(x)} ${N(y)})"/>`}}
  s+=`<g fill="${I}" opacity=".55">${defne}</g><path d="M${MX-5} ${MY-7} L${MX+1} ${MY-12} L${MX+1} ${MY+11} M${MX-5} ${MY+11} h12" stroke="${I}" stroke-opacity=".8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  s+=`<path d="M${MX-22} ${MY-16} Q${MX-12} ${MY-27} ${MX+2} ${MY-27}" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  return s;
},

/* ============ 28) EVEREST, 1953 ============ */
"everest-hillary-tenzing-1953":(P,r)=>{
  /* Zirve üst-ortada (446,97); iple bağlı iki tırmanıcı sol yarıda sırtta (x 215–300, y 200–260).
     Sağ alt: yalnız gölgeli yamaç ve bulut denizi. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><linearGradient id="${uid}eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".95"/><stop offset="1" stop-color="${I}" stop-opacity=".1"/></linearGradient><radialGradient id="${uid}eh"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset=".45" stop-color="${sun}" stop-opacity=".12"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ek" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset=".45" stop-color="${I}" stop-opacity=".12"/><stop offset="1" stop-color="${I}" stop-opacity=".66"/></linearGradient><linearGradient id="${uid}ep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  // ince hava: koyu, neredeyse uzay rengi gök
  s+=`<rect width="800" height="360" fill="url(#${uid}eg)"/>`+ozYildiz(34,120,r);
  // soğuk güneş + hale
  s+=`<circle cx="118" cy="112" r="170" fill="url(#${uid}eh)"/><circle cx="118" cy="112" r="26" fill="${sun}" opacity=".96"/><circle cx="118" cy="112" r="58" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/><circle cx="118" cy="112" r="92" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="1.6"/>`;
  // uzak Himalaya zirveleri (sağda, bulutların üstünde)
  s+=`<path d="M560 330 L612 262 L640 284 L688 226 L724 262 L760 240 L810 290 L810 350 L560 350z" fill="${f2}"/><path d="M612 262 L640 284 L622 292 L598 284z M688 226 L724 262 L700 266 L672 252z M760 240 L810 290 L776 280 L750 256z" fill="#fff" opacity=".2"/>`;
  s+=`<path d="M-10 330 L40 284 L78 306 L120 290 L150 320 L150 360 L-10 360z" fill="${f2}"/><path d="M40 284 L78 306 L58 312 L30 300z" fill="#fff" opacity=".2"/>`;
  // bulut denizi
  for(const [x,y,a,b,o] of [[640,338,150,16,.16],[744,322,90,12,.12],[560,356,170,16,.14],[720,368,150,16,.16],[60,346,110,13,.14],[20,366,120,14,.12]])s+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff" opacity="${o}"/>`;

  // --- zirveden savrulan kar bayrağı ---
  s+=`<path d="M440 100 Q560 44 810 60 L810 150 Q620 104 462 108z" fill="url(#${uid}ep)" opacity=".5"/>`;
  for(const [dy,w,o] of [[-18,300,.3],[-6,240,.36],[6,190,.28],[-30,200,.2]])s+=`<path d="M452 ${100+dy*.2} q${w*.3} ${dy-10} ${w} ${dy*2.2-6}" stroke="#fff" stroke-opacity="${o}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;

  // --- EVEREST: sol alttan zirveye çıkan sırt + gölgeli güney yüzü ---
  const SIRT=[[-10,356],[40,338],[92,316],[140,300],[178,276],[214,262],[250,246],[286,226],[318,200],[352,176],[384,150],[410,124],[432,104],[446,97]];
  const INIS=[[458,104],[474,128],[498,150],[520,186],[548,214],[580,256],[618,290],[668,330],[720,362],[790,400]];
  const yol=a=>a.map(([x,y])=>`L${x} ${y}`).join(" ");
  const sy=x=>{for(let i=1;i<SIRT.length;i++)if(x<=SIRT[i][0]){const [x0,y0]=SIRT[i-1],[x1,y1]=SIRT[i];return y0+(y1-y0)*(x-x0)/(x1-x0)}return 97};
  const DAG=`M-10 400 ${yol(SIRT)} ${yol(INIS)} L790 400z`;
  s+=`<path d="${DAG}" fill="${f1}"/><path d="${DAG}" fill="${s2}" opacity=".35"/>`;
  // güney yüzü: kar olukları (solda aydınlık) ve kaya bantları
  s+=`<path d="M-10 400 L-10 356 L40 338 L92 316 L140 300 L178 276 L214 262 L250 246 L262 300 L226 340 L250 400z" fill="#fff" opacity=".2"/>`;
  s+=`<g fill="#fff" opacity=".2"><path d="M250 246 L286 226 L318 200 L306 262 L284 330 L262 300z"/><path d="M352 176 L384 150 L376 214 L352 286 L340 232z"/><path d="M410 124 L432 104 L428 160 L412 206z"/></g>`;
  s+=`<g fill="${I}" opacity=".5"><path d="M300 290 L336 240 L352 286 L330 356 L296 400 L262 400z"/><path d="M384 196 L412 206 L428 160 L446 150 L470 200 L452 262 L420 300 L384 262z"/><path d="M474 128 L498 150 L520 186 L500 226 L478 176z"/><path d="M120 344 L170 316 L226 340 L204 400 L96 400z"/><path d="M520 250 L560 262 L604 320 L570 372 L528 316z"/></g>`;
  // sarı bant yerine: yatay kaya çizgileri
  s+=`<g stroke="${sun}" stroke-opacity=".12" stroke-width="2" fill="none"><path d="M300 330 L360 300 L440 312 L520 290"/><path d="M270 372 L350 346 L450 356 L560 330 L640 350"/><path d="M400 250 L460 236 L520 250"/></g>`;
  s+=`<path d="${DAG}" fill="url(#${uid}ek)"/>`;
  // sırtın güneş alan karı: ince parlak şerit + saçaklar
  let ust=`M-10 356 ${yol(SIRT.slice(1))} L458 104`,alt="";
  for(let i=SIRT.length-1;i>=0;i--){const [x,y]=SIRT[i],k=7+(i%3)*3+(i>10?-3:0);alt+=` L${x+5} ${y+k}`}
  s+=`<path d="${ust} L466 118 L448 112${alt}z" fill="${sun}"/>`;
  s+=`<path d="M-10 356 ${yol(SIRT.slice(1))} ${yol(INIS)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round"/>`;
  // Hillary Basamağı: sırtta küçük kaya çıkıntısı
  s+=`<path d="M386 150 L396 138 L410 124 L414 136 L404 152 L392 158z" fill="${I}"/><path d="M318 200 L328 190 L338 186 L340 196 L330 206z" fill="${I}" opacity=".8"/>`;
  // sırttan savrulan kar tozu
  for(const x of [150,196,268,330,372,420]){const y=sy(x);s+=`<path d="M${x} ${N(y-1)} q22 -16 52 -19" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round" fill="none"/>`}

  // --- zirvede buz kazması + flamalar ---
  s+=`<path d="M447 99 L448 68" stroke="${I}" stroke-width="2.8" stroke-linecap="round"/><path d="M443 70 Q448 65 455 69" stroke="${I}" stroke-width="2.8" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M449 72 Q458 68 468 73 Q459 75 449 80z" fill="${sun}"/><path d="M449 81 Q457 78 465 82 Q457 84 449 88z" fill="${s2}"/><path d="M449 81 Q457 78 465 82 Q457 84 449 88z" fill="#fff" opacity=".25"/><path d="M449 89 Q455 87 461 90 Q455 92 449 95z" fill="${sun}" opacity=".9"/>`;

  // --- iple bağlı iki tırmanıcı (yüzsüz küçük siluet) ---
  const T=[[232,sy(232)+1],[290,sy(290)+1]];
  s+=`<path d="M${T[0][0]+4} ${N(T[0][1]-20)} Q${(T[0][0]+T[1][0])/2} ${N((T[0][1]+T[1][1])/2-4)} ${T[1][0]-4} ${N(T[1][1]-19)}" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  for(const [x,y] of T){
    s+=`<ellipse cx="${x+2}" cy="${N(y+2)}" rx="13" ry="2.6" fill="${I}" opacity=".3"/>`;
    s+=`<rect x="${x-8}" y="${N(y-29)}" width="9" height="14" rx="3.5" fill="${I}" transform="rotate(-12 ${x-4} ${N(y-22)})"/>`; // sırt çantası
    s+=ozKisi(x,y,32,I,6);
    s+=`<path d="M${x+5} ${N(y-22)} L${x+15} ${N(y-15)}" stroke="${I}" stroke-width="3.6" stroke-linecap="round"/><path d="M${x+16} ${N(y-27)} L${x+14} ${N(y-2)} M${x+11} ${N(y-27)} L${x+21} ${N(y-28)}" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`; // kol + buz kazması
  }
  // kardaki ayak izleri (sırt boyunca)
  let iz="";for(let x=60;x<224;x+=11)iz+=`<ellipse cx="${x}" cy="${N(sy(x)+5+(x%2))}" rx="2.6" ry="1.3"/>`;
  s+=`<g fill="${I}" opacity=".45">${iz}</g>`;
  return s;
},

/* ============ 29) FLEMING VE PENİSİLİN, 1928 ============ */
"fleming-penisilin-1928":(P,r)=>{
  /* Petri kabı solda (merkez 206,196, r=104): küf, çevresinde bakterisiz halka, uzakta koloniler.
     Mikroskop ve şişeler üst-ortada tezgâh üstünde (y<300); pencere sağ üstte. Sağ alt: yalnız tezgâh önü. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  const CX=206,CY=196,R=104,MX=168,MY=160,ZR=66;
  let s=`<defs><radialGradient id="${uid}fg"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><clipPath id="${uid}fc"><circle cx="${CX}" cy="${CY}" r="${R-9}"/></clipPath><clipPath id="${uid}fp"><rect x="628" y="74" width="140" height="166"/></clipPath></defs>`;
  // laboratuvar duvarı
  s+=`<rect width="800" height="300" fill="${I}" opacity=".4"/>`;
  // duvarda raf: şişeler
  s+=`<rect x="448" y="104" width="156" height="5" fill="${I}"/><rect x="448" y="104" width="156" height="1.4" fill="${sun}" opacity=".3"/><path d="M460 109 L460 120 L470 109z M592 109 L592 120 L582 109z" fill="${I}"/>`;
  for(const [x,w,h,c] of [[458,16,34,f1],[480,12,26,s2],[500,20,30,I],[530,13,38,f1],[552,18,24,s2],[578,14,32,I]])
    s+=`<rect x="${x}" y="${104-h}" width="${w}" height="${h}" rx="2.5" fill="${c}"/><rect x="${x+w/2-3}" y="${104-h-7}" width="6" height="8" fill="${c}"/><rect x="${x+2}" y="${N(104-h*.62)}" width="${w-4}" height="${N(h*.3)}" fill="${sun}" opacity=".4"/>`;

  // --- pencere: Londra çatıları ---
  s+=`<circle cx="698" cy="160" r="200" fill="url(#${uid}fg)" opacity=".5"/>`;
  s+=`<rect x="628" y="74" width="140" height="166" fill="${s2}"/><g clip-path="url(#${uid}fp)"><circle cx="716" cy="130" r="110" fill="url(#${uid}fg)"/><circle cx="730" cy="108" r="13" fill="${sun}" opacity=".8"/>`;
  // uzakta kubbe + kuleler, önde bacalı sıra evler
  s+=`<path d="M628 240 L628 196 L640 196 L640 178 L644 166 L648 178 L648 196 L664 196 Q664 172 684 170 L684 160 L688 160 L688 170 Q708 172 708 196 L740 196 L740 184 L746 172 L752 184 L752 196 L768 196 L768 240z" fill="${f1}"/>`;
  s+=`<path d="M624 240 L624 214 L644 200 L664 214 L664 218 L690 204 L716 218 L716 212 L742 198 L772 214 L772 240z" fill="${I}"/><g fill="${I}"><rect x="632" y="192" width="8" height="16"/><rect x="630" y="189" width="12" height="4"/><rect x="676" y="196" width="8" height="14"/><rect x="674" y="193" width="12" height="4"/><rect x="694" y="194" width="6" height="14"/><rect x="750" y="188" width="9" height="18"/><rect x="748" y="185" width="13" height="4"/></g>`;
  for(const [x,y] of [[636,186],[680,190],[754,182]])s+=`<path d="M${x} ${y} q-7 -10 2 -18 q8 -8 -1 -18" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  s+=`<rect x="648" y="222" width="5" height="7" fill="${sun}" opacity=".6"/><rect x="700" y="224" width="5" height="7" fill="${sun}" opacity=".6"/><rect x="738" y="220" width="5" height="7" fill="${sun}" opacity=".5"/></g>`;
  // sürgülü pencere kasası (üst kanat aralık: küf sporu buradan girdi)
  s+=`<path d="M698 74 V240 M628 152 H768" stroke="${I}" stroke-width="3.4"/><rect x="628" y="74" width="140" height="166" fill="none" stroke="${I}" stroke-width="8"/><rect x="628" y="74" width="140" height="166" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4"/><rect x="616" y="240" width="164" height="9" fill="${I}"/><rect x="616" y="240" width="164" height="2" fill="${sun}" opacity=".35"/>`;
  // içeri süzülen sporlar: pencereden kaba doğru
  for(let i=0;i<9;i++){const t=i/8,x=640-t*330,y=120+Math.sin(t*5)*16+t*28;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(1.4+(i%3)*.5)}" fill="#fff" opacity="${(.2+t*.45).toFixed(2)}"/>`}

  // --- tezgâh ---
  s+=`<rect y="298" width="800" height="14" fill="${f1}"/><rect y="298" width="800" height="2.4" fill="${sun}" opacity=".4"/><rect y="312" width="800" height="88" fill="${f2}"/><rect y="312" width="800" height="5" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M36 330 H250 V400 M250 330 H500 M500 330 V400 M500 330 H800" stroke="${I}" stroke-opacity=".4" stroke-width="2" fill="none"/><rect x="120" y="344" width="46" height="5" rx="2.5" fill="${I}" opacity=".5"/><rect x="352" y="344" width="46" height="5" rx="2.5" fill="${I}" opacity=".5"/>`;
  // dağınık masa: arkada üst üste unutulmuş kaplar
  for(const [x,y] of [[34,290],[36,280],[32,270],[38,260]])s+=`<ellipse cx="${x+20}" cy="${y+5}" rx="40" ry="6" fill="${I}"/><rect x="${x-20}" y="${y-2}" width="80" height="7" fill="${I}"/><ellipse cx="${x+20}" cy="${y-2}" rx="40" ry="6" fill="${f1}" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/>`;
  s+=`<ellipse cx="58" cy="258" rx="30" ry="3.6" fill="${s2}" opacity=".6"/>`;

  // --- mikroskop (pirinç, tek gözlü) ---
  s+=`<ellipse cx="426" cy="299" rx="66" ry="5" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M372 298 L372 289 Q372 281 382 281 L472 281 Q482 281 482 289 L482 298z" fill="${I}"/><path d="M374 283 H480" stroke="${sun}" stroke-opacity=".45" stroke-width="1.6"/>`;
  s+=`<rect x="404" y="228" width="15" height="55" fill="${I}"/><path d="M411 232 C372 214 370 158 406 128" stroke="${I}" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M405 226 C376 208 376 162 404 136" stroke="${sun}" stroke-opacity=".35" stroke-width="2" fill="none"/>`;
  s+=`<circle cx="411" cy="231" r="10" fill="${I}"/><circle cx="411" cy="231" r="4" fill="${sun}" opacity=".6"/>`;
  // tabla + lam + ayna
  s+=`<rect x="414" y="222" width="72" height="8" rx="2" fill="${I}"/><path d="M416 223 H484" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/><rect x="436" y="218" width="34" height="4" fill="${sun}" opacity=".9"/><rect x="446" y="230" width="14" height="10" fill="${I}"/>`;
  s+=`<path d="M418 258 L446 262" stroke="${I}" stroke-width="3"/><ellipse cx="452" cy="262" rx="11" ry="6" fill="${sun}" stroke="${I}" stroke-width="2.4" transform="rotate(-20 452 262)"/>`;
  // gövde borusu (eğik), göz merceği, objektif
  s+=`<g transform="translate(416 142) rotate(-24)"><rect x="-12" y="-58" width="24" height="96" rx="3" fill="${I}"/><rect x="-9" y="-78" width="18" height="22" rx="2" fill="${I}"/><rect x="-12" y="-84" width="24" height="7" rx="2" fill="${f1}" stroke="${I}" stroke-width="2"/><path d="M-12 38 L12 38 L8 52 L-8 52z" fill="${I}"/><rect x="-5" y="52" width="10" height="15" fill="${f1}" stroke="${I}" stroke-width="2"/><path d="M-7.5 -52 V32" stroke="${sun}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/><path d="M-12 -30 H12 M-12 12 H12" stroke="${sun}" stroke-opacity=".6" stroke-width="2.4"/></g>`;
  // odak düğmeleri
  s+=`<circle cx="384" cy="170" r="10" fill="${f1}" stroke="${I}" stroke-width="2.6"/><circle cx="384" cy="170" r="3" fill="${sun}"/><circle cx="392" cy="196" r="6" fill="${f1}" stroke="${I}" stroke-width="2.2"/>`;

  // --- şişeler: erlen, reaktif şişesi, deney tüpleri ---
  s+=`<path d="M522 232 L522 252 L502 294 Q500 298 506 298 L554 298 Q560 298 558 294 L538 252 L538 232z" fill="${I}" opacity=".85"/><path d="M510 280 L550 280 L557 296 L503 296z" fill="${s2}"/><rect x="518" y="227" width="24" height="6" rx="2" fill="${I}"/><path d="M525 240 L525 252 L512 280" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  s+=`<rect x="572" y="246" width="30" height="52" rx="5" fill="${I}"/><rect x="580" y="232" width="14" height="16" fill="${I}"/><rect x="577" y="226" width="20" height="8" rx="2" fill="${f1}" stroke="${I}" stroke-width="1.6"/><rect x="576" y="262" width="22" height="18" fill="${sun}" opacity=".7"/><path d="M580 268 h14 M580 274 h9" stroke="${I}" stroke-opacity=".6" stroke-width="1.6"/>`;
  s+=`<path d="M312 298 L312 262 M352 298 L352 262 M308 282 H356" stroke="${I}" stroke-width="3" fill="none"/>`;
  for(const [x,c] of [[320,s2],[332,sun],[344,s2]])s+=`<path d="M${x-4} 252 L${x-4} 290 Q${x} 296 ${x+4} 290 L${x+4} 252z" fill="${I}" opacity=".8"/><path d="M${x-2.4} 274 L${x-2.4} 289 Q${x} 293 ${x+2.4} 289 L${x+2.4} 274z" fill="${c}"/>`;

  // --- PETRİ KABI ---
  s+=`<circle cx="${CX}" cy="${CY}" r="${R+60}" fill="url(#${uid}fg)" opacity=".75"/>`;
  s+=`<ellipse cx="${CX+6}" cy="${CY+R-1}" rx="78" ry="6" fill="${I}" opacity=".5"/>`;
  s+=`<circle cx="${CX+3}" cy="${CY+4}" r="${R}" fill="${I}" opacity=".5"/><circle cx="${CX}" cy="${CY}" r="${R}" fill="${f2}"/><circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${sun}" stroke-opacity=".8" stroke-width="3"/><circle cx="${CX}" cy="${CY}" r="${R-5}" fill="none" stroke="${I}" stroke-opacity=".6" stroke-width="2"/>`;
  // besiyeri (agar)
  s+=`<circle cx="${CX}" cy="${CY}" r="${R-9}" fill="${s2}"/><circle cx="${CX}" cy="${CY}" r="${R-9}" fill="${sun}" opacity=".14"/>`;
  s+=`<g clip-path="url(#${uid}fc)">`;
  // bakterisiz bölge: küfün çevresinde boş, koyu halka
  s+=`<circle cx="${MX}" cy="${MY}" r="${ZR+8}" fill="${f1}" opacity=".35"/><circle cx="${MX}" cy="${MY}" r="${ZR}" fill="${f1}" opacity=".6"/><circle cx="${MX}" cy="${MY}" r="${ZR}" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4" stroke-dasharray="3 5"/>`;
  // bakteri kolonileri: küften uzakta dolgun, halkaya yaklaştıkça eriyip silikleşiyor
  let kol="",silik="";
  for(let i=0,n=0;i<900&&n<120;i++){const a=r()*2*Math.PI,q=Math.sqrt(r())*(R-15),x=CX+Math.cos(a)*q,y=CY+Math.sin(a)*q,d=Math.hypot(x-MX,y-MY);
    if(d<ZR+4)continue;n++;
    if(d<ZR+24)silik+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(1.4+r()*1.4)}"/>`;
    else kol+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(2.6+r()*2.9)}"/>`}
  s+=`<g fill="${sun}" opacity=".38">${silik}</g><g fill="${sun}" stroke="${f1}" stroke-opacity=".5" stroke-width=".8">${kol}</g>`;
  // KÜF (Penicillium): pamuksu beyaz kenar, yeşil orta
  let puf="";for(let k=0;k<20;k++){const a=k/20*2*Math.PI,q=27+(k%3)*2.4;puf+=`<circle cx="${N(MX+Math.cos(a)*q)}" cy="${N(MY+Math.sin(a)*q)}" r="${N(6.4+(k%2)*1.8)}"/>`}
  s+=`<circle cx="${MX}" cy="${MY}" r="44" fill="url(#${uid}fg)"/><g fill="#fff" opacity=".9">${puf}<circle cx="${MX}" cy="${MY}" r="29"/></g><circle cx="${MX}" cy="${MY}" r="29" fill="${sun}" opacity=".6"/>`;
  s+=`<circle cx="${MX}" cy="${MY}" r="20" fill="${s2}"/><circle cx="${MX}" cy="${MY}" r="20" fill="none" stroke="${f1}" stroke-opacity=".6" stroke-width="2" stroke-dasharray="2 3"/><circle cx="${MX}" cy="${MY}" r="11" fill="${f1}"/><circle cx="${MX}" cy="${MY}" r="4.5" fill="${s2}"/>`;
  for(let k=0;k<12;k++){const a=k/12*2*Math.PI+.2;s+=`<path d="M${N(MX+Math.cos(a)*21)} ${N(MY+Math.sin(a)*21)} L${N(MX+Math.cos(a)*30)} ${N(MY+Math.sin(a)*30)}" stroke="${s2}" stroke-opacity=".5" stroke-width="1.4"/>`}
  s+=`</g>`;
  // cam parlaması
  s+=`<path d="M${N(CX+Math.cos(3.5)*(R-3))} ${N(CY+Math.sin(3.5)*(R-3))} A${R-3} ${R-3} 0 0 1 ${N(CX+Math.cos(4.5)*(R-3))} ${N(CY+Math.sin(4.5)*(R-3))}" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M${N(CX+Math.cos(.5)*(R-14))} ${N(CY+Math.sin(.5)*(R-14))} A${R-14} ${R-14} 0 0 1 ${N(CX+Math.cos(1.2)*(R-14))} ${N(CY+Math.sin(1.2)*(R-14))}" stroke="#fff" stroke-opacity=".3" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  return s;
},

/* ============ 30) URUK: YAZININ DOĞUŞU, MÖ 3200 ============ */
"uruk-yazinin-dogusu-mo-3200":(P,r)=>{
  /* Kil tablet solda (x 60–315, y 120–345): üstte resim-işaretler ve sayı baskıları, altta çivi yazısına dönüşen kamalar.
     Ziggurat ve hurmalar üst-ortada/sağda (y<270), Fırat y 268–298. Sağ alt: yalnız koyu kıyı toprağı. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ug"><stop offset="0" stop-color="${sun}" stop-opacity=".7"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}uk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".1"/><stop offset="1" stop-color="${I}" stop-opacity=".7"/></linearGradient></defs>`;
  // alçak güneş (zigguratın ardında)
  s+=`<circle cx="572" cy="178" r="230" fill="url(#${uid}ug)"/><circle cx="572" cy="178" r="56" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w] of [[380,112,150],[640,92,130],[120,84,120]])s+=`<path d="M${x} ${y} q${w*.3} -7 ${w*.55} -2 q${w*.25} 4 ${w*.45} -3" stroke="#fff" stroke-opacity=".12" stroke-width="6" stroke-linecap="round" fill="none"/>`;

  // --- Uruk: sur, evler, ziggurat ve tepesinde tapınak ---
  const Z=268;
  let sur="";for(let x=336;x<800;x+=11)sur+=`<rect x="${x}" y="${Z-25}" width="6" height="6"/>`;
  s+=`<g fill="${f2}"><rect x="330" y="${Z-20}" width="470" height="20"/>${sur}<rect x="348" y="${Z-40}" width="26" height="40"/><rect x="760" y="${Z-44}" width="30" height="44"/><rect x="696" y="${Z-34}" width="22" height="34"/></g>`;
  const kat=(x0,x1,y0,y1,e)=>`M${x0} ${y1} L${x0+e} ${y0} L${x1-e} ${y0} L${x1} ${y1}z`;
  s+=`<path d="${kat(442,702,222,Z,10)} ${kat(478,666,186,224,8)} ${kat(514,630,154,188,6)} ${kat(544,600,124,156,3)}" fill="${I}"/>`;
  // katların üst kenarında ışık + payanda çizgileri
  s+=`<path d="M452 222 H692 M486 186 H658 M520 154 H624 M547 124 H597" stroke="${sun}" stroke-opacity=".55" stroke-width="2"/>`;
  let pay="";for(let x=458;x<690;x+=13)if(x<556||x>590)pay+=`M${x} 228 V${Z-2} `;for(let x=492;x<656;x+=12)if(x<556||x>590)pay+=`M${x} 192 V220 `;for(let x=526;x<622;x+=11)if(x<558||x>588)pay+=`M${x} 160 V184 `;
  s+=`<path d="${pay.trim()}" stroke="${sun}" stroke-opacity=".16" stroke-width="2"/>`;
  // orta merdiven + tapınak kapısı
  s+=`<path d="M556 ${Z} L564 156 L582 156 L590 ${Z}z" fill="${f1}"/><path d="M556 ${Z} L564 156 L582 156 L590 ${Z}z" fill="${sun}" opacity=".3"/>`;
  let bas="";for(let y=162;y<Z;y+=7)bas+=`M${N(564-(y-156)*8/112)} ${y} H${N(582+(y-156)*8/112)} `;
  s+=`<path d="${bas.trim()}" stroke="${I}" stroke-opacity=".5" stroke-width="1.4"/><rect x="566" y="134" width="12" height="22" fill="${sun}" opacity=".85"/><path d="M544 124 l-3 -7 h62 l-3 7z" fill="${I}"/>`;
  // hurmalar
  s+=ozHurma(410,Z,84,I,10)+ozHurma(432,Z,58,I,-6)+ozHurma(724,Z,92,I,-12)+ozHurma(748,Z,60,I,6)+ozHurma(386,Z,46,f2,-4);
  // --- Fırat ---
  s+=`<rect x="0" y="${Z}" width="800" height="32" fill="${f1}"/><rect x="0" y="${Z}" width="800" height="32" fill="${s2}" opacity=".45"/><rect y="${Z}" width="800" height="2" fill="${sun}" opacity=".5"/>`;
  for(let i=0;i<20;i++){const y=Z+4+r()*24,w=12+r()*40,x=572+(r()-.5)*(80+(y-Z)*6);s+=`<rect x="${N(x-w/2)}" y="${N(y)}" width="${N(w)}" height="1.8" rx="1" fill="${sun}" opacity="${(.3+r()*.45).toFixed(2)}"/>`}
  // kamış kayık
  s+=`<path d="M652 ${Z+14} Q676 ${Z+22} 704 ${Z+13} L712 ${Z+4} Q700 ${Z+12} 676 ${Z+12} Q660 ${Z+12} 648 ${Z+5}z" fill="${I}"/><path d="M684 ${Z+12} L690 ${Z-12}" stroke="${I}" stroke-width="2"/><circle cx="676" cy="${Z+3}" r="3.4" fill="${I}"/><rect x="673.6" y="${Z+5}" width="5" height="8" fill="${I}"/>`;

  // --- yakın kıyı: koyu toprak + sazlar ---
  s+=`<path d="M0 ${Z+26} Q200 ${Z+20} 420 ${Z+30} Q640 ${Z+38} 800 ${Z+28} L800 400 L0 400z" fill="${f2}"/><path d="M0 ${Z+26} Q200 ${Z+20} 420 ${Z+30} Q640 ${Z+38} 800 ${Z+28} L800 400 L0 400z" fill="url(#${uid}uk)"/><path d="M0 ${Z+26} Q200 ${Z+20} 420 ${Z+30} Q640 ${Z+38} 800 ${Z+28}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.8"/>`;
  let saz="";for(const [x0,n] of [[0,6],[770,5]])for(let j=0;j<n;j++){const x=x0+j*6+r()*4,h=40+r()*36,e=(r()-.5)*12;saz+=`M${N(x)} ${Z+34} Q${N(x+e*.3)} ${N(Z+34-h*.6)} ${N(x+e)} ${N(Z+34-h)} `}
  s+=`<path d="${saz.trim()}" stroke="${I}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;

  // --- arkada büyük tahıl küpü (tablet ona yaslı) ---
  s+=`<path d="M44 322 Q4 250 34 196 Q46 176 46 160 L96 160 Q96 176 108 196 Q138 250 98 322z" fill="${I}"/><rect x="40" y="150" width="62" height="12" rx="5" fill="${I}"/><path d="M36 214 Q70 226 106 214 M30 240 Q70 254 112 240" stroke="${sun}" stroke-opacity=".28" stroke-width="2" fill="none"/><path d="M40 200 Q22 250 46 310" stroke="${sun}" stroke-opacity=".25" stroke-width="2" fill="none"/>`;

  // --- KİL TABLET ---
  s+=`<ellipse cx="200" cy="346" rx="150" ry="9" fill="${I}" opacity=".5"/>`;
  s+=`<g transform="translate(192 232) rotate(-6)">`;
  const TAB=`M-116 -98 Q0 -110 116 -98 Q127 0 116 102 Q0 112 -116 102 Q-127 0 -116 -98z`;
  s+=`<path d="${TAB}" fill="${I}" opacity=".55" transform="translate(7 8)"/><path d="${TAB}" fill="${sun}"/><path d="${TAB}" fill="${s2}" opacity=".3"/>`;
  s+=`<path d="M116 -98 Q127 0 116 102 Q0 112 -116 102 Q0 96 100 90 Q112 0 116 -98z" fill="${f1}" opacity=".3"/><path d="${TAB}" fill="none" stroke="${I}" stroke-opacity=".7" stroke-width="2.4"/>`;
  // kutu çizgileri (hesap gözleri)
  s+=`<path d="M-120 -34 Q0 -40 120 -34 M-121 38 Q0 34 121 38 M-42 -102 L-44 -37 M38 -102 L38 -37 M-8 -37 L-8 36" stroke="${I}" stroke-opacity=".75" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const K=`stroke="${I}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  // 1. sıra: arpa başağı + sayı baskıları | öküz başı | küp
  s+=`<path d="M-92 -46 L-92 -90 M-92 -56 l-9 -8 M-92 -56 l9 -8 M-92 -67 l-9 -8 M-92 -67 l9 -8 M-92 -78 l-8 -7 M-92 -78 l8 -7" ${K}/>`;
  for(const [x,y] of [[-66,-80],[-54,-80],[-66,-64],[-54,-64],[-60,-50]])s+=`<circle cx="${x}" cy="${y}" r="4.6" fill="${f1}" opacity=".75"/><path d="M${x-4} ${y-1.5} a4.6 4.6 0 0 1 8 0" stroke="${I}" stroke-opacity=".7" stroke-width="1.6" fill="none"/>`;
  s+=`<path d="M-14 -78 L8 -78 L-3 -50z M-14 -78 Q-26 -84 -24 -94 M8 -78 Q20 -84 18 -94 M-7 -70 h.1 M1 -70 h.1" ${K}/>`;
  s+=`<path d="M64 -90 L88 -90 M68 -90 Q56 -70 66 -52 Q76 -44 86 -52 Q96 -70 84 -90 M90 -78 L102 -84" ${K}/>`;
  // 2. sıra: yıldız (tanrı işareti) + balık | sayılar: daireler ve yarım aylar
  s+=`<path d="M-94 -14 L-70 10 M-70 -14 L-94 10 M-82 -19 L-82 15 M-99 -2 L-65 -2" ${K}/>`;
  s+=`<path d="M-56 16 Q-40 2 -24 16 Q-40 30 -56 16z M-24 16 l8 -7 M-24 16 l8 7" ${K}/>`;
  for(let i=0;i<4;i++)s+=`<circle cx="${10+i*17}" cy="-18" r="5.4" fill="${f1}" opacity=".75"/><path d="M${10+i*17-4.6} -20 a5.4 5.4 0 0 1 9.2 0" stroke="${I}" stroke-opacity=".7" stroke-width="1.6" fill="none"/>`;
  for(let i=0;i<5;i++)s+=`<path d="M${6+i*19} 20 a7 9 0 0 1 0 -18z" fill="${f1}" opacity=".75" stroke="${I}" stroke-opacity=".7" stroke-width="1.6"/>`;
  s+=`<path d="M86 -24 L100 -12 L86 0" ${K}/>`;
  // 3. sıra: çivi yazısı kamaları (yazının varacağı biçim)
  const kama=(x,y,a,q)=>`<path d="M0 ${N(-q*.38)} L${N(q*.5)} ${N(-q*.1)} L${N(q*1.65)} 0 L${N(q*.5)} ${N(q*.1)} L0 ${N(q*.38)}z" transform="translate(${x} ${y}) rotate(${a})" fill="${I}" stroke="${I}" stroke-width="1" stroke-linejoin="round"/>`;
  for(const [x,y,a] of [[-100,52,0],[-100,62,0],[-100,72,0],[-74,48,90],[-64,48,90],[-52,62,0],[-52,74,0],[-26,50,90],[-16,64,35],[-6,50,90],[10,56,0],[10,68,0],[36,48,90],[46,48,90],[56,48,90],[38,78,0],[72,58,35],[72,72,35],[92,50,90],[90,76,0]])s+=kama(x,y,a,11);
  for(const [x,y,a] of [[-100,90,0],[-76,84,90],[-58,92,0],[-34,84,90],[-24,84,90],[-6,92,35],[14,90,0],[40,90,0],[62,84,90],[84,92,0]])s+=kama(x,y,a,9);
  // çatlak + kenar kırığı
  s+=`<path d="M116 -40 L98 -34 L104 -24 L90 -18" stroke="${I}" stroke-opacity=".5" stroke-width="1.6" fill="none"/><path d="M-116 60 L-104 66 L-110 76" stroke="${I}" stroke-opacity=".5" stroke-width="1.6" fill="none"/>`;
  s+=`</g>`;
  // --- kamış kalem: ucu son kamada ---
  s+=`<path d="M288 318 L352 232" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M288 318 L352 232" stroke="${s2}" stroke-width="6.4" stroke-linecap="round"/><path d="M286 316 L349 231" stroke="${sun}" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/><path d="M308 286 l6 4.4 M330 256 l6 4.4" stroke="${I}" stroke-width="2"/><path d="M279 322 L294 322 L290 310z" fill="${I}"/>`;
  // sayı taşları (kil hesap taşları)
  s+=`<circle cx="34" cy="362" r="9" fill="${sun}" opacity=".85" stroke="${I}" stroke-width="2"/><path d="M52 372 L62 350 L74 372z" fill="${s2}" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="96" cy="366" rx="11" ry="6" fill="${sun}" opacity=".7" stroke="${I}" stroke-width="2"/>`;
  return s;
},

/* ============ LAIKA / SPUTNIK 2, 1957 ============ */
"laika-sputnik-2-1957":(P,r)=>{
  /* Sitede başlık görseli ~2.3:1 kırpılır ve "1957" yazısı sağ altta x≈320'den başlar:
     uydu x 150–520, y 70–265; Dünya sol altta; sağ alt yalnız boş uzay. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><linearGradient id="${uid}lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".9"/><stop offset="1" stop-color="${I}" stop-opacity=".1"/></linearGradient>`;
  s+=`<radialGradient id="${uid}lh"><stop offset="0" stop-color="${sun}" stop-opacity=".4"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}la" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="${sun}" stop-opacity="0"/><stop offset=".935" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".5" stop-color="${sun}" stop-opacity=".12"/><stop offset="1" stop-color="${I}" stop-opacity=".5"/></linearGradient>`;
  s+=`<clipPath id="${uid}ld"><circle cx="120" cy="704" r="430"/></clipPath><clipPath id="${uid}lp"><circle r="35"/></clipPath></defs>`;
  // uzay karanlığı + yıldızlar (sağ altta seyrek ve sönük)
  s+=`<rect width="800" height="384" fill="url(#${uid}lg)"/>`;
  for(let i=0;i<95;i++){const x=r()*800,y=r()*380,sakin=x>300&&y>250;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(r()*(sakin?.9:1.5)+.3)}" fill="#fff" opacity="${((sakin?.1:.25)+r()*(sakin?.2:.55)).toFixed(2)}"/>`}
  for(const [x,y] of [[70,64],[236,40],[540,214],[772,100]])s+=`<path d="M${x} ${y-6} L${x+1.4} ${y-1.4} L${x+6} ${y} L${x+1.4} ${y+1.4} L${x} ${y+6} L${x-1.4} ${y+1.4} L${x-6} ${y} L${x-1.4} ${y-1.4}z" fill="#fff" opacity=".55"/>`;

  // --- Büyük Köpek takımyıldızı (sağ üstte, silik): en parlağı "Köpek Yıldızı" ---
  const BK=[[640,92],[668,122],[700,110],[694,154],[722,176],[676,198],[744,212],[628,138]];
  s+=`<path d="M640 92 L668 122 L700 110 M668 122 L694 154 L722 176 L744 212 M694 154 L676 198 M668 122 L628 138" stroke="${sun}" stroke-opacity=".22" stroke-width="1.2" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/>`;
  for(const [x,y] of BK)s+=`<circle cx="${x}" cy="${y}" r="2.2" fill="${sun}" opacity=".8"/>`;
  s+=`<circle cx="668" cy="122" r="26" fill="url(#${uid}lh)"/><path d="M668 110 L670.4 119.6 L680 122 L670.4 124.4 L668 134 L665.6 124.4 L656 122 L665.6 119.6z" fill="${sun}"/>`;

  // --- Dünya: sol altta büyük yay, ince atmosfer ışığı ---
  s+=`<circle cx="120" cy="704" r="470" fill="url(#${uid}la)"/>`;
  s+=`<circle cx="120" cy="704" r="430" fill="${f1}"/><circle cx="120" cy="704" r="430" fill="${s2}" opacity=".3"/>`;
  s+=`<g clip-path="url(#${uid}ld)">`;
  // kıtalar
  s+=`<path d="M-10 318 Q30 296 78 300 Q120 304 132 324 Q150 350 118 366 Q84 380 50 372 Q10 366 -10 384z" fill="${f2}" opacity=".85"/>`;
  s+=`<path d="M188 300 Q230 292 262 310 Q300 332 322 362 Q332 384 300 392 L210 392 Q190 360 196 336 Q176 318 188 300z" fill="${f2}" opacity=".85"/>`;
  s+=`<path d="M146 368 Q170 362 178 380 L150 392z" fill="${f2}" opacity=".7"/>`;
  // bulut şeritleri
  s+=`<g stroke="#fff" stroke-linecap="round" fill="none"><path d="M-10 300 Q60 280 150 290" stroke-opacity=".2" stroke-width="5"/><path d="M96 340 Q170 328 236 348" stroke-opacity=".16" stroke-width="7"/><path d="M230 302 Q290 312 330 340" stroke-opacity=".18" stroke-width="4"/><path d="M10 356 Q50 350 84 358" stroke-opacity=".14" stroke-width="5"/></g>`;
  // gece yarısına doğru kararma
  s+=`<circle cx="60" cy="760" r="430" fill="${I}" opacity=".3"/></g>`;
  s+=`<circle cx="120" cy="704" r="430" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="2"/>`;

  // --- yörünge izi: Dünya'nın ardından gelip uydudan geçer, sağ üste uzanır ---
  s+=`<path d="M-10 244 Q110 246 214 212" stroke="${sun}" stroke-opacity=".5" stroke-width="2" fill="none" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  s+=`<path d="M548 92 Q660 56 800 44" stroke="${sun}" stroke-opacity=".22" stroke-width="2" fill="none" stroke-dasharray="3 9" stroke-linecap="round"/>`;

  // --- Sputnik 2: konik uydu, burnu sağ üste dönük ---
  const CX=372,CY=168,A=-22,K=1.14,q=A*Math.PI/180;
  s+=`<circle cx="${CX-40}" cy="${CY+14}" r="190" fill="url(#${uid}lh)"/>`;
  s+=`<g transform="translate(${CX} ${CY}) rotate(${A}) scale(${K})">`;
  // antenler (tabandan geriye açılan dört çubuk)
  s+=`<g stroke="${sun}" stroke-opacity=".75" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M-112 -62 L-214 -112 M-112 62 L-214 112 M-116 -24 L-232 -40 M-116 24 L-232 40"/></g>`;
  for(const [x,y] of [[-214,-112],[-214,112],[-232,-40],[-232,40]])s+=`<circle cx="${x}" cy="${y}" r="3.2" fill="${sun}" opacity=".9"/>`;
  // gövde: taban halkası + koni
  s+=`<path d="M-124 -66 L-112 -72 L-112 72 L-124 66z" fill="${I}"/>`;
  s+=`<path d="M-112 -72 L132 -17 Q150 0 132 17 L-112 72z" fill="${f2}"/><path d="M-112 -72 L132 -17 Q150 0 132 17 L-112 72z" fill="url(#${uid}lk)"/>`;
  s+=`<path d="M-112 -72 L132 -17 Q150 0 132 17 L-112 72z" fill="none" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`;
  // bölme çizgileri + perçinler
  s+=`<g stroke="${I}" stroke-width="3" fill="none"><path d="M-22 -51.5 L-22 51.5 M62 -32.5 L62 32.5"/></g>`;
  s+=`<path d="M-108 -66 L128 -14" stroke="${sun}" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`;
  for(let i=0;i<7;i++){const y=-42+i*14;s+=`<circle cx="-16" cy="${y}" r="1.5" fill="${sun}" opacity=".5"/>`}
  for(let i=0;i<5;i++){const y=-24+i*12;s+=`<circle cx="68" cy="${y}" r="1.3" fill="${sun}" opacity=".5"/>`}
  // orta bölme: küre biçimli verici kabı
  s+=`<circle cx="20" cy="0" r="27" fill="${I}" opacity=".55"/><circle cx="20" cy="0" r="27" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1.6"/><path d="M0 -12 Q20 -24 40 -12" stroke="${sun}" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-7 0 L47 0" stroke="${sun}" stroke-opacity=".25" stroke-width="1.4"/>`;
  // burun: ölçüm aletleri
  s+=`<path d="M80 -14 L118 -8 L118 8 L80 14z" fill="${I}" opacity=".5"/><path d="M88 -8 L110 -5 M88 0 L112 0 M88 8 L110 5" stroke="${sun}" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>`;
  s+=`<path d="M144 0 L176 0" stroke="${sun}" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/><circle cx="178" cy="0" r="3.4" fill="${sun}"/>`;
  // lomboz çerçevesi (içi aşağıda, dik çizilir)
  s+=`<circle cx="-68" cy="0" r="44" fill="${I}"/>`;
  for(let i=0;i<10;i++){const a=i*Math.PI/5+.3;s+=`<circle cx="${N(-68+Math.cos(a)*39.6)}" cy="${N(Math.sin(a)*39.6)}" r="1.7" fill="${sun}" opacity=".7"/>`}
  s+=`</g>`;

  // --- lombozda Laika: ışıklı kabin, dışarıya (Dünya'ya) bakan köpek ---
  const WX=CX+(-68)*K*Math.cos(q), WY=CY+(-68)*K*Math.sin(q);
  s+=`<g transform="translate(${N(WX)} ${N(WY)}) scale(${K})"><circle r="35" fill="${sun}"/><circle r="35" fill="${s2}" opacity=".16"/><g clip-path="url(#${uid}lp)">`;
  // gövde (oturur) + koşum yeleği
  s+=`<path d="M-13 40 Q-13 27 -5 17 L19 11 Q33 21 37 40z" fill="${I}"/><path d="M-6 22 Q8 29 25 19" stroke="${s2}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M9 26 L13 40" stroke="${s2}" stroke-width="4" stroke-linecap="round"/>`;
  // baş: sola, hafif aşağı (Dünya'ya) bakar
  s+=`<path d="M12 -14 L16 -32 Q22 -24 23 -13z" fill="${I}"/>`; // arka kulak (dik)
  s+=`<circle cx="9" cy="-3" r="14.5" fill="${I}"/><path d="M-3 -11 L-19 0 Q-24 4 -21 8 Q-19 11 -13 11 L8 11z" fill="${I}"/><circle cx="-21" cy="4.6" r="3" fill="${I}"/>`;
  s+=`<path d="M0 -11 L2 -29 Q9 -26 12 -15z" fill="${I}"/><path d="M2 -29 L-7 -21 L5 -20z" fill="${I}"/>`; // ön kulak, ucu kıvrık
  s+=`<path d="M6 19 Q0 12 2 6" stroke="${I}" stroke-width="13" stroke-linecap="round" fill="none"/>`; // boyun
  // açık renk alın çizgisi, göz
  s+=`<path d="M-15 1 Q-8 -5 -2 -8" stroke="${sun}" stroke-opacity=".5" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="2" cy="-4" r="2.3" fill="${sun}"/><path d="M-2 -8.6 L6 -9.4" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`;
  s+=`</g>`;
  // cam yansıması + çerçeve
  s+=`<path d="M-26 -12 A29 29 0 0 1 -4 -28" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/><circle r="35" fill="none" stroke="${I}" stroke-width="3"/><circle r="38.5" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.4"/></g>`;
  return s;
},

"mary-celeste-1872":(P,r)=>{
  /* Sitede başlık ~2.3:1 kırpılır, "1872" sağ altta x≈320'den başlar: gemi x 20–350, y 80–310;
     sağ alt yalnız deniz. Uydurma "sıcak çay" yok: boş güverte, yırtık yelken, eksik filika. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}mh"><stop offset="0" stop-color="${sun}" stop-opacity=".46"/><stop offset=".35" stop-color="${sun}" stop-opacity=".2"/><stop offset=".7" stop-color="${sun}" stop-opacity=".05"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}" stop-opacity=".55"/><stop offset=".5" stop-color="${f2}" stop-opacity=".2"/><stop offset="1" stop-color="${I}" stop-opacity=".75"/></linearGradient><linearGradient id="${uid}mf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset=".7" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity=".1"/></linearGradient><clipPath id="${uid}mc"><rect width="800" height="307"/></clipPath></defs>`;
  // kapalı Aralık göğü: yıldızları örten koyu bulut katmanı + sisin ardında soluk güneş
  s+=`<rect width="800" height="190" fill="${I}" opacity=".35"/>`;
  for(let i=0;i<9;i++){const x=r()*800,y=20+r()*90,w=120+r()*170;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(w)}" ry="${N(12+r()*14)}" fill="${i%3?f2:f1}" opacity="${(.3+r()*.25).toFixed(2)}"/>`}
  s+=`<circle cx="566" cy="150" r="230" fill="url(#${uid}mh)"/><circle cx="566" cy="150" r="24" fill="${sun}" opacity=".5"/>`;
  s+=`<ellipse cx="590" cy="158" rx="120" ry="7" fill="${f1}" opacity=".7"/><ellipse cx="520" cy="138" rx="80" ry="5" fill="${f1}" opacity=".55"/>`;
  // ufuk sisi
  s+=`<rect y="150" width="800" height="114" fill="url(#${uid}mf)"/>`;
  // deniz: uzun Atlantik dalgaları
  s+=`<rect y="262" width="800" height="140" fill="${f2}"/><rect y="262" width="800" height="140" fill="url(#${uid}ms)"/>`;
  for(let i=0;i<9;i++){const y=272+i*13+r()*4,a=3+i*.5,o=r()*200;let d=`M-20 ${N(y)}`;
    for(let x=-20+o*.2;x<820;x+=150+i*14)d+=` q${N(38+i*3)} ${N(-a)} ${N(75+i*7)} 0 t${N(75+i*7)} 0`;
    s+=`<path d="${d}" fill="none" stroke="${sun}" stroke-opacity="${(.07+i*.008).toFixed(3)}" stroke-width="${N(1.1+i*.12)}"/>`}
  for(let i=0;i<26;i++){const y=268+r()*110,x=r()*800,w=12+r()*34;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="1.2" rx=".6" fill="#fff" opacity="${(.04+r()*.07).toFixed(2)}"/>`}
  // güneşin denizdeki soluk izi (ufka yakın, kısa)
  for(let i=0;i<7;i++)s+=`<rect x="${N(536+r()*40)}" y="${N(264+i*2.6)}" width="${N(16+r()*26)}" height="1.3" rx=".6" fill="${sun}" opacity="${(.3-i*.035).toFixed(2)}"/>`;
  // ufukta onu fark eden gemi (Dei Gratia) — minik siluet
  s+=`<g transform="translate(676 261)" fill="${I}" opacity=".5"><path d="M-13 -3 L13 -3 L10 1 L-11 1z"/><path d="M-5 -3 L-5 -24 M5 -3 L5 -22" stroke="${I}" stroke-width="1"/><path d="M-10 -20 L0 -20 L1 -6 L-11 -6z M1 -19 L9 -19 L10 -7 L1 -7z M13 -4 L22 -6 L6 -18z"/></g>`;
  // --- Mary Celeste: iki direkli brigantin, hafif yatık, sürükleniyor ---
  let g="";
  // direkler, cıvadra, serenler (düzensiz), bumba + mayna edilmiş randa
  g+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M40 -22 L40 -214 M-46 -22 L-46 -222" stroke-width="4.2"/><path d="M40 -150 L40 -214 M-46 -160 L-46 -222" stroke-width="2.4"/><path d="M102 -27 L176 -54" stroke-width="3.6"/>`;
  g+=`<path d="M-8 -74 L90 -86" stroke-width="3"/><path d="M0 -124 L80 -118" stroke-width="2.8"/><path d="M8 -150 L74 -160" stroke-width="2.4"/><path d="M16 -186 L64 -182" stroke-width="2"/>`;
  g+=`<path d="M-46 -52 L-136 -44" stroke-width="3"/><path d="M-46 -150 L-88 -168" stroke-width="2.2"/></g>`;
  // arma: çarmıhlar ve istralyalar
  g+=`<g stroke="${I}" stroke-opacity=".6" stroke-width=".9" fill="none"><path d="M40 -150 L18 -24 M40 -150 L26 -24 M40 -150 L56 -24 M40 -150 L64 -24 M-46 -160 L-68 -24 M-46 -160 L-60 -24 M-46 -160 L-30 -24 M-46 -160 L-22 -24"/><path d="M40 -212 L176 -54 M40 -150 L138 -40 M-46 -220 L40 -150 M-46 -160 L40 -80 M-46 -220 L-136 -44 M40 -212 L-46 -220 M176 -54 L112 -12"/><path d="M21 -60 L60 -60 M23 -46 L58 -46 M25 -34 L57 -34 M-65 -60 L-26 -60 M-63 -46 L-28 -46 M-62 -34 L-29 -34" stroke-opacity=".45"/></g>`;
  // yelkenler — flok ve istralya yelkeni basılı
  g+=`<path d="M168 -52 L44 -196 Q100 -112 116 -45z" fill="${sun}" opacity=".8"/><path d="M168 -52 L44 -196 Q112 -124 140 -48z" fill="${s2}" opacity=".35"/>`;
  g+=`<path d="M132 -40 L44 -136 Q78 -80 84 -37z" fill="${sun}" opacity=".66"/><path d="M132 -40 L44 -136 Q92 -84 106 -38z" fill="${f1}" opacity=".3"/>`;
  // alt gabya: yalnız köşelerinden asılı, ortası çökmüş, eteği lime lime
  g+=`<path d="M2 -122 L78 -117 L86 -86 L76 -92 L70 -80 L60 -93 L52 -78 L44 -94 L34 -80 L26 -95 L16 -82 L8 -96 L-4 -84 Q6 -104 2 -122z" fill="${sun}" opacity=".86"/>`;
  g+=`<path d="M2 -122 L78 -117 Q40 -104 2 -122z" fill="${f1}" opacity=".45"/><path d="M22 -118 L18 -90 M42 -116 L44 -94 M62 -116 L62 -92" stroke="${f1}" stroke-opacity=".45" stroke-width="1.2" fill="none"/><path d="M30 -112 L36 -100 L31 -96z M56 -110 L60 -101 L54 -99z" fill="${f2}" opacity=".7"/>`;
  // trinket ve üst gabya gitmiş: serenlerde yalnız paçavralar
  g+=`<g fill="${sun}" opacity=".7"><path d="M-6 -73 L6 -75 L4 -52 L-1 -60 L-4 -44z"/><path d="M22 -78 L36 -80 L37 -64 L31 -70 L27 -56 L24 -66z"/><path d="M66 -83 L88 -86 L92 -58 L84 -66 L80 -50 L74 -64 L70 -70z"/><path d="M10 -150 L22 -152 L20 -138 L15 -142 L12 -134z"/><path d="M56 -157 L73 -160 L76 -140 L69 -146 L66 -136 L61 -146z"/></g>`;
  g+=`<path d="M90 -86 Q98 -62 92 -40 M-8 -74 Q-14 -56 -8 -42 M74 -160 Q84 -140 80 -124" stroke="${I}" stroke-opacity=".7" stroke-width="1" fill="none"/>`;
  // sarılmış randa bumbanın üstünde; grandi istralya yelkeni ön kamaranın üstüne yığılmış
  g+=`<path d="M-50 -55 Q-90 -64 -132 -47 L-132 -43 L-50 -50z" fill="${sun}" opacity=".6"/><path d="M-62 -57 l0 6 M-80 -59 l0 8 M-98 -57 l0 9 M-116 -52 l0 7" stroke="${I}" stroke-opacity=".55" stroke-width="1.1"/>`;
  g+=`<path d="M-8 -36 Q2 -46 14 -40 Q24 -44 30 -34 L30 -31 L-10 -31z" fill="${sun}" opacity=".62"/>`;
  // tekne
  g+=`<path d="M-128 -30 L-120 2 Q-116 10 -104 10 L84 10 Q106 0 122 -32 L96 -24 L-104 -23z" fill="${I}"/><path d="M-126 -22 L-121 -3 L103 -3 Q112 -12 117 -23 L96 -17 L-104 -16z" fill="${f1}" opacity=".55"/>`;
  g+=`<path d="M-128 -30 L-104 -23 L96 -24 L122 -32" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4" fill="none"/>`;
  // kamaralar (karanlık lumbozlar), ambar kapağı — filikanın boş kalmış yeri
  g+=`<g fill="${I}"><rect x="-100" y="-37" width="40" height="14"/><rect x="-10" y="-33" width="40" height="10"/><rect x="-38" y="-27" width="20" height="4"/><path d="M-36 -27 l0 -5 M-20 -27 l0 -5" stroke="${I}" stroke-width="1.6"/></g>`;
  g+=`<path d="M-100 -37 L-60 -37 M-10 -33 L30 -33" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/><g fill="${f1}"><rect x="-94" y="-33" width="5" height="4"/><rect x="-83" y="-33" width="5" height="4"/><rect x="-72" y="-33" width="5" height="4"/><rect x="-3" y="-30" width="4" height="3.4"/><rect x="18" y="-30" width="4" height="3.4"/></g>`;
  // başıboş dümen dolabı
  g+=`<g stroke="${sun}" stroke-opacity=".75" fill="none"><circle cx="-112" cy="-36" r="5.4" stroke-width="1.3"/><path d="M-112 -44 L-112 -28 M-120 -36 L-104 -36 M-117.6 -41.6 L-106.4 -30.4 M-117.6 -30.4 L-106.4 -41.6" stroke-width=".9"/></g><path d="M-112 -30 L-112 -25" stroke="${I}" stroke-width="2.4"/>`;
  // küpeşte dikmeleri
  for(let x=-56;x<=92;x+=12)if(x<-12||x>32)g+=`<path d="M${x} -24 l0 -6" stroke="${I}" stroke-width="1.3"/>`;
  g+=`<path d="M-58 -30 L-12 -30 M34 -30 L96 -30" stroke="${I}" stroke-width="1.1"/>`;
  const TR=`translate(192 303) rotate(-4)`;
  // sudaki silik yansıma
  s+=`<g transform="translate(192 311) scale(1 -.45) rotate(-4)" opacity=".12">${g}</g>`;
  s+=`<g clip-path="url(#${uid}mc)"><g transform="${TR}">${g}</g></g>`;
  // su hattı: tekneyi yalayan köpük, kıçtan denize sarkan boş halat
  s+=`<ellipse cx="186" cy="307" rx="122" ry="3" fill="#fff" opacity=".34"/><ellipse cx="296" cy="306" rx="24" ry="2.6" fill="#fff" opacity=".4"/><ellipse cx="76" cy="308" rx="20" ry="2.4" fill="#fff" opacity=".3"/><ellipse cx="188" cy="311" rx="158" ry="7" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="1.3"/>`;
  s+=`<path d="M64 283 Q56 300 48 316 Q42 330 28 334 Q16 337 10 346" stroke="${sun}" stroke-opacity=".6" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-dasharray="7 2"/>`;
  // sis şeritleri: direklerin ve teknenin önünden geçer
  for(const [x,y,w,h,o] of [[150,238,240,10,.17],[340,212,200,7,.13],[60,190,160,6,.11],[250,140,180,5,.08],[470,248,270,9,.15],[690,226,170,7,.12],[110,288,210,7,.12],[620,270,220,5,.08],[300,262,150,5,.14],[40,254,120,6,.12]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${sun}" opacity="${o}"/>`;
  return s;
},

/* ============ SARAYBOSNA, 28 HAZİRAN 1914 ============ */
"saraybosna-suikasti-1914":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, YOL=222, RIHTIM=244, SU=272;
  let s=`<defs><radialGradient id="${uid}sb"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // yaz sabahı: şehrin doğusunda alçak güneş + pus
  s+=`<circle cx="640" cy="118" r="210" fill="url(#${uid}sb)"/><circle cx="640" cy="118" r="31" fill="${sun}" opacity=".92"/>`;
  s+=`<rect y="150" width="800" height="100" fill="${sun}" opacity=".07"/>`;
  // şehri çevreleyen dağlar
  s+=`<path d="M0 170 Q110 118 250 146 Q380 104 520 150 Q660 124 800 158 L800 250 L0 250z" fill="${f1}" opacity=".5"/>`;
  s+=`<path d="M0 204 Q150 168 330 192 Q520 160 700 190 Q760 196 800 186 L800 250 L0 250z" fill="${f1}" opacity=".7"/>`;
  // uzak rıhtım yapıları (sağ): alçak, sisli; saat kulesi ve kavaklar
  let uz="";for(let x=486;x<800;){const w=26+r()*30,h=22+r()*26;uz+=`<rect x="${N(x)}" y="${N(YOL-h)}" width="${N(w)}" height="${N(h)}"/><path d="M${N(x-2)} ${N(YOL-h)} L${N(x+w*.2)} ${N(YOL-h-8)} L${N(x+w*.8)} ${N(YOL-h-8)} L${N(x+w+2)} ${N(YOL-h)}z"/>`;
    for(let c=0;c<w-12;c+=9)if(r()<.7)uz+=`<rect x="${N(x+5+c)}" y="${N(YOL-h+7)}" width="3.4" height="6" fill="${sun}" opacity=".35"/>`;x+=w+1+r()*3}
  s+=`<g fill="${f2}" opacity=".86">${uz}<path d="M716 ${YOL} L716 166 L713 166 L722 150 L731 166 L728 166 L728 ${YOL}z"/></g><circle cx="722" cy="176" r="3" fill="${sun}" opacity=".6"/>`;
  for(const [x,h] of [[556,46],[566,56],[770,50],[782,40]])s+=`<path d="M${x} ${YOL} Q${x-7} ${YOL-h*.5} ${x} ${YOL-h} Q${x+7} ${YOL-h*.5} ${x} ${YOL}z" fill="${I}" opacity=".7"/>`;
  // köşedeki ara sokak: iki yapı arasında ışıklı açıklık
  s+=`<rect x="316" y="150" width="36" height="${YOL-150}" fill="${sun}" opacity=".2"/><path d="M324 ${YOL} L324 176 L330 170 L338 176 L338 ${YOL}z M340 ${YOL} L340 188 L350 188 L350 ${YOL}z" fill="${f1}" opacity=".8"/>`;
  // --- rıhtım boyunca Avusturya-Macaristan dönemi yapıları ---
  const bina=(x,w,top,kat,cati,zemin=36)=>{
    let g=`<rect x="${x}" y="${top}" width="${w}" height="${YOL-top}" fill="${f2}"/><rect x="${x+w-2.4}" y="${top}" width="2.4" height="${YOL-top}" fill="${sun}" opacity=".3"/>`;
    // çatı
    if(cati===1)g+=`<path d="M${x-3} ${top} L${x+5} ${top-20} L${x+w-5} ${top-20} L${x+w+3} ${top}z" fill="${I}"/><rect x="${N(x+w*.2)}" y="${top-17}" width="9" height="12" fill="${f2}"/><rect x="${N(x+w*.7)}" y="${top-17}" width="9" height="12" fill="${f2}"/>`;
    else if(cati===2)g+=`<path d="M${x-3} ${top} L${x+10} ${top-13} L${N(x+w/2-16)} ${top-13} Q${N(x+w/2-15)} ${top-36} ${N(x+w/2)} ${top-40} Q${N(x+w/2+15)} ${top-36} ${N(x+w/2+16)} ${top-13} L${x+w-10} ${top-13} L${x+w+3} ${top}z" fill="${I}"/><rect x="${N(x+w/2-.9)}" y="${top-52}" width="1.8" height="13" fill="${I}"/>`;
    else g+=`<path d="M${x-3} ${top} L${x+9} ${top-15} L${x+w-9} ${top-15} L${x+w+3} ${top}z" fill="${I}"/>`;
    g+=`<rect x="${N(x+w*.42)}" y="${top-(cati===2?20:26)}" width="6" height="12" fill="${I}"/><rect x="${x-3}" y="${top-2}" width="${w+6}" height="4.4" fill="${I}"/>`;
    // katlar: kemerli pencereler, kat silmeleri, balkonlardan sarkan halılar
    const fh=(YOL-top-zemin)/kat,n=Math.floor((w-8)/17),x0=x+(w-n*17)/2+4;
    for(let k=0;k<kat;k++){const wy=top+8+k*fh,wh=fh-14;
      g+=`<rect x="${x}" y="${N(top+(k+1)*fh)}" width="${w}" height="1.6" fill="${I}" opacity=".6"/>`;
      for(let c=0;c<n;c++){const wx=x0+c*17,o=r()<.25?.14:.34+r()*.4;
        g+=`<path d="M${N(wx)} ${N(wy+wh)} L${N(wx)} ${N(wy+4)} Q${N(wx)} ${N(wy)} ${N(wx+4.5)} ${N(wy)} Q${N(wx+9)} ${N(wy)} ${N(wx+9)} ${N(wy+4)} L${N(wx+9)} ${N(wy+wh)}z" fill="${sun}" opacity="${o.toFixed(2)}"/>`;
        if(r()<.3)g+=`<rect x="${N(wx-1.5)}" y="${N(wy+wh+1)}" width="12" height="2" fill="${I}"/><rect x="${N(wx)}" y="${N(wy+wh+3)}" width="9" height="8" fill="${r()<.5?sun:s2}" opacity=".8"/><rect x="${N(wx)}" y="${N(wy+wh+6)}" width="9" height="1.4" fill="${I}" opacity=".7"/>`}}
    // zemin kat: kemerli kapılar ve vitrinler
    const m=Math.max(2,Math.floor((w-8)/22)),g0=x+(w-m*22)/2+4;
    for(let c=0;c<m;c++){const gx=g0+c*22;g+=`<path d="M${N(gx)} ${YOL} L${N(gx)} ${YOL-20} Q${N(gx+7)} ${YOL-30} ${N(gx+14)} ${YOL-20} L${N(gx+14)} ${YOL}z" fill="${c%2?sun:I}" opacity="${c%2?.3:.75}"/>`}
    return g};
  s+=bina(-12,96,128,3,1)+bina(86,72,150,2,0)+bina(160,84,116,3,2)+bina(246,70,146,2,1);
  // köşe yapı: zemin katta tenteli vitrinler, köşe kulesi
  s+=bina(352,130,110,2,0,48);
  s+=`<path d="M350 110 L350 98 Q352 82 363 78 Q374 82 376 98 L376 110z" fill="${I}"/><rect x="362.2" y="66" width="1.6" height="13" fill="${I}"/>`;
  s+=`<rect x="352" y="174" width="130" height="48" fill="${f2}"/><rect x="352" y="171" width="130" height="3.4" fill="${I}"/>`;
  for(const [x,w] of [[358,34],[398,40],[444,32]]){
    s+=`<rect x="${x}" y="184" width="${w}" height="38" fill="${sun}" opacity=".5"/><rect x="${x+w/2-.8}" y="184" width="1.6" height="38" fill="${I}" opacity=".6"/>`;
    s+=`<path d="M${x-2} 176 L${x+w+2} 176 L${x+w+5} 186 L${x-5} 186z" fill="${f1}"/>`;
    for(let k=0;k<w+6;k+=7)s+=`<path d="M${x-5+k} 186 q3.5 4.5 7 0" fill="${f1}"/><rect x="${N(x-1+k*.9)}" y="176" width="2" height="10" fill="${sun}" opacity=".35"/>`}
  // sokak (güneşli), rıhtım duvarı, taş sıraları
  s+=`<rect y="${YOL}" width="800" height="${RIHTIM-YOL}" fill="${s2}"/><rect y="${YOL}" width="800" height="${RIHTIM-YOL}" fill="${sun}" opacity=".3"/>`;
  s+=`<rect y="${RIHTIM}" width="800" height="${SU-RIHTIM+2}" fill="${f1}"/><rect y="${RIHTIM}" width="800" height="2.4" fill="${sun}" opacity=".5"/>`;
  for(let k=0;k<3;k++){const y=RIHTIM+9+k*8;s+=`<rect y="${y}" width="800" height="1.2" fill="${I}" opacity=".4"/>`;for(let x=(k%2)*14;x<800;x+=28)s+=`<rect x="${x}" y="${y-8}" width="1.2" height="8" fill="${I}" opacity=".3"/>`}
  // gaz lambaları + direkler arası süs askısı
  for(const x of [72,206,512,628,744])s+=`<rect x="${x-1}" y="200" width="2.2" height="${RIHTIM-200}" fill="${I}"/><path d="M${x-4} 200 L${x-3} 192 L${x+3} 192 L${x+4} 200z" fill="${I}"/><circle cx="${x}" cy="196" r="2" fill="${sun}"/><path d="M${x-3} 192 L${x} 188 L${x+3} 192z" fill="${I}"/>`;
  s+=`<path d="M512 203 Q570 218 628 203 Q686 218 744 203" stroke="${I}" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
  // kaldırımdaki kalabalık (küçük siluetler, birkaç şemsiye)
  for(let i=0;i<54;i++){let x=i<34?r()*336:496+r()*304;const y=236+r()*7,h=14.5+r()*5;
    s+=ozKisi(x,y,h,I,(r()-.5)*3);
    if(r()<.14)s+=`<path d="M${N(x-7)} ${N(y-h-2)} Q${N(x)} ${N(y-h-10)} ${N(x+7)} ${N(y-h-2)}z" fill="${f1}" stroke="${sun}" stroke-opacity=".5" stroke-width=".8"/><rect x="${N(x-.5)}" y="${N(y-h-3)}" width="1" height="8" fill="${I}"/>`}
  // --- köşede duran üstü açık otomobil (1910'lar, burnu köprüye dönük) ---
  s+=`<g transform="translate(354 243) scale(1.26)">`;
  s+=`<ellipse cx="52" cy="1" rx="56" ry="3" fill="${I}" opacity=".35"/>`;
  s+=`<path d="M5 -11 L5 -24 Q5 -27 9 -27 L36 -27 L41 -32 L60 -32 Q63 -27 66 -32 L92 -32 Q98 -31 98 -24 L98 -11z" fill="${I}"/>`;
  s+=`<path d="M88 -33 Q92 -46 104 -40 Q107 -34 98 -31z" fill="${I}"/>`; // arkaya katlanmış tente
  s+=`<path d="M41 -32 L39 -49" stroke="${I}" stroke-width="2.2" stroke-linecap="round"/><path d="M40 -33 L38.4 -48 L41.6 -48 L43 -33z" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="M46 -32 L51 -39" stroke="${I}" stroke-width="1.6"/><rect x="54" y="-41" width="5" height="10" rx="2" fill="${I}"/><rect x="82" y="-42" width="6" height="11" rx="2" fill="${I}"/>`;
  // sürücü ve yolcular: yalnız küçük siluet
  for(const [x,y] of [[51,-44],[71,-44],[78,-45]])s+=`<circle cx="${x}" cy="${y}" r="3.3" fill="${I}"/><path d="M${x-4.5} -31 Q${x-4.5} ${y+4} ${x} ${y+4} Q${x+4.5} ${y+4} ${x+4.5} -31z" fill="${I}"/>`;
  s+=`<g fill="none" stroke="${I}" stroke-width="3.2" stroke-linecap="round"><path d="M3 -9 Q7 -24 21 -23.5 Q33 -23 38 -10 L62 -10 Q66 -24 80 -23.5 Q93 -23 99 -11"/></g>`;
  for(const x of [21,80])s+=`<circle cx="${x}" cy="-9.5" r="10" fill="${I}"/><circle cx="${x}" cy="-9.5" r="7" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2"/><path d="M${x-7} -9.5 L${x+7} -9.5 M${x} -16.5 L${x} -2.5 M${x-5} -14.5 L${x+5} -4.5 M${x+5} -14.5 L${x-5} -4.5" stroke="${sun}" stroke-opacity=".4" stroke-width=".9"/><circle cx="${x}" cy="-9.5" r="2" fill="${sun}" opacity=".7"/>`;
  s+=`<path d="M9 -27 L36 -27 L41 -32 L60 -32 M66 -32 L92 -32" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3" fill="none"/>`;
  s+=`<circle cx="3.5" cy="-21" r="3.2" fill="${sun}"/><circle cx="3.5" cy="-21" r="6.5" fill="${sun}" opacity=".25"/><circle cx="37" cy="-34" r="1.8" fill="${sun}" opacity=".9"/><rect x="5" y="-25" width="2" height="12" fill="${sun}" opacity=".4"/>`;
  s+=`</g>`;
  // --- Miljacka: yaz kuraklığında sığ nehir ---
  s+=`<rect y="${SU}" width="800" height="118" fill="${s2}"/><rect y="${SU}" width="800" height="118" fill="${sun}" opacity=".16"/><rect y="${SU}" width="800" height="7" fill="${I}" opacity=".3"/>`;
  for(let i=0;i<20;i++){const y=284+r()*96,x=r()*330;s+=`<path d="M${N(x)} ${N(y)} q8 -3 16 0 q8 3 16 0" stroke="${sun}" stroke-opacity="${(.16+r()*.2).toFixed(2)}" stroke-width="2" fill="none"/>`}
  for(let i=0;i<10;i++){const y=286+r()*90,x=340+r()*430;s+=`<path d="M${N(x)} ${N(y)} q8 -3 16 0 q8 3 16 0" stroke="${sun}" stroke-opacity=".12" stroke-width="1.6" fill="none"/>`}
  // çakıl adacıkları
  for(const [x,y,w] of [[236,318,34],[286,352,22],[150,300,16],[392,292,20]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${N(w*.16+1.5)}" fill="${f1}"/><path d="M${x-w+4} ${y-1} Q${x} ${N(y-w*.16-3)} ${x+w-4} ${y-1}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`;
  // --- Latin Köprüsü: karşı rıhtımdan sol öne doğru gelen taş kemerler ---
  const X=t=>346-362*t, T=t=>235+46*t, B=t=>SU+4+104*t, sp=t=>T(t)+(B(t)-T(t))*.56;
  // köprüde bekleyenler (korkuluğun ardında)
  for(const t of [.1,.17,.33,.4,.58,.66,.72,.9])s+=ozKisi(X(t),T(t)+2+t*3,16+t*18,I,(r()-.5)*3);
  const K=[[.04,.2],[.26,.46],[.53,.76],[.84,1.1]], AY=[.23,.495,.8];
  let kp=`M${N(X(-.04))} ${N(T(-.04))} L${N(X(1.1))} ${N(T(1.1))} L${N(X(1.1))} ${N(sp(1.1))}`, halka="";
  for(let i=3;i>=0;i--){const [a,b]=K[i],m=(a+b)/2,cy=sp(m)-(B(m)-T(m))*.5,yb=i?B(AY[i-1]):SU+3;
    kp+=` C${N(X(b))} ${N(cy)} ${N(X(a))} ${N(cy)} ${N(X(a))} ${N(sp(a))} L${N(X(a))} ${N(yb)}`;
    kp+=i?` L${N(X(K[i-1][1]))} ${N(yb)} L${N(X(K[i-1][1]))} ${N(sp(K[i-1][1]))}`:` L${N(X(-.04))} ${N(yb)}z`;
    halka+=`M${N(X(b))} ${N(sp(b))} C${N(X(b))} ${N(cy)} ${N(X(a))} ${N(cy)} ${N(X(a))} ${N(sp(a))} `;
    // ayağın sudaki gölgesi
    if(i)s+=`<path d="M${N(X(a))} ${N(yb)} L${N(X(K[i-1][1]))} ${N(yb)} L${N(X(K[i-1][1])-1)} ${N(yb+8+i*5)} L${N(X(a)+1)} ${N(yb+8+i*5)}z" fill="${I}" opacity=".22"/>`}
  // ayaklardaki yuvarlak boşaltma gözleri (köprünün imzası)
  for(const t of AY){const h=B(t)-T(t),q=h*.085,x=X(t),y=T(t)+h*.36,c=`M${N(x-q)} ${N(y)} a${N(q)} ${N(q)} 0 1 0 ${N(q*2)} 0 a${N(q)} ${N(q)} 0 1 0 ${N(-q*2)} 0z `;kp+=" "+c;halka+=c}
  s+=`<path d="${kp}" fill="${I}" fill-rule="evenodd"/><path d="${halka}" fill="none" stroke="${sun}" stroke-opacity=".34" stroke-width="1.5"/>`;
  s+=`<path d="M${N(X(-.04))} ${N(T(-.04))} L${N(X(1.1))} ${N(T(1.1))}" stroke="${sun}" stroke-opacity=".6" stroke-width="2"/><path d="M${N(X(-.04))} ${N(T(-.04)+7)} L${N(X(1.1))} ${N(T(1.1)+14)}" stroke="${sun}" stroke-opacity=".2" stroke-width="1.4"/>`;
  return s;
},

/* ============ MANCHESTER, YAKLAŞIK 1830: ŞAFAK ÖNCESİ PAMUK FABRİKASI ============ */
"manchester-fabrika-iscisinin-gunu-1830":(P,r)=>{
  /* Sitede başlık ~2.3:1 kırpılır, "1830" sağ altta x≈320'den başlar: fabrika, baca ve çan solda/ortada (y 60–250),
     işçiler rıhtımda ve kemerli köprüde (y<270); sağ alt yalnız kanal suyu. Acı sahnesi yok: ışıklı pencereler, is, yürüyen kalabalık. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N,ZEMIN=248,RIHTIM=270,SU=281;
  let s=`<defs><radialGradient id="${uid}mg"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".4" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}mw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}" stop-opacity=".5"/><stop offset=".45" stop-color="${f2}" stop-opacity=".25"/><stop offset="1" stop-color="${I}" stop-opacity=".8"/></linearGradient></defs>`;
  // duman: (x,y) baca ağzından sağa savrulan, giderek yayılan is bulutu
  const duman=(x,y,n,k,o)=>{let d="";for(let i=0;i<n;i++)d+=`<circle cx="${N(x+2+i*k*1.75+r()*k*.8)}" cy="${N(y-3-Math.sqrt(i)*k*.62-r()*k*.5)}" r="${N(k*.8+i*k*.46)}" fill="${I}" opacity="${Math.max(.05,o-i*o/(n+2)).toFixed(2)}"/>`;return d};
  // şafak öncesi: ufukta (köprünün ardında) soluk aydınlık, kentin üstüne çökmüş is tabakası
  s+=`<circle cx="590" cy="246" r="220" fill="url(#${uid}mg)"/><rect y="176" width="800" height="74" fill="${sun}" opacity=".06"/>`;
  for(let i=0;i<8;i++){const x=260+r()*560,y=58+r()*74,w=110+r()*150;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(w)}" ry="${N(9+r()*12)}" fill="${I}" opacity="${(.16+r()*.16).toFixed(2)}"/>`}
  // kent ve kanal 4 px aşağıda: çan kulübesi kırpılan üst kenardan uzak kalsın
  s+=`<g transform="translate(0 4)">`;
  // --- uzak ufuk: öteki fabrikalar ve baca ormanı (soluk) ---
  let uz="";for(let x=470;x<800;){const w=30+r()*44,h=18+r()*30;uz+=`<rect x="${N(x)}" y="${N(ZEMIN-h)}" width="${N(w)}" height="${N(h)}"/>`;
    for(let c=4;c<w-6;c+=7)for(let k=0;k<h-9;k+=8)if(r()<.5)uz+=`<rect x="${N(x+c)}" y="${N(ZEMIN-h+4+k)}" width="2.6" height="3.6" fill="${sun}" opacity=".4"/>`;x+=w+2+r()*8}
  s+=`<g fill="${f1}" opacity=".62">${uz}</g>`;
  for(const [x,t,w] of [[506,186,5],[548,170,6],[604,160,7],[652,182,5],[706,166,6],[748,188,5],[784,176,5]]){
    s+=`<path d="M${x-w/2-1} ${ZEMIN} L${x-w/2+.6} ${t} L${x+w/2-.6} ${t} L${x+w/2+1} ${ZEMIN}z" fill="${f1}" opacity=".8"/><rect x="${N(x-w/2-.4)}" y="${t-2}" width="${w+.8}" height="2.4" fill="${f1}"/>`+duman(x,t,8,4.2,.28)}
  // --- arkadaki yüksek fabrika (sol) ve bacası ---
  s+=`<path d="M22 ${ZEMIN} L25 84 L37 84 L40 ${ZEMIN}z" fill="${I}"/><rect x="23.5" y="80" width="15" height="5" fill="${I}"/>`+duman(31,80,9,8,.5);
  s+=`<rect x="-10" y="100" width="118" height="${ZEMIN-100}" fill="${f1}"/><path d="M-10 100 L-4 90 L102 90 L108 100z" fill="${I}"/>`;
  for(let k=0;k<6;k++)for(let c=0;c<7;c++){const o=r()<.2?.1:.3+r()*.3;s+=`<rect x="${N(-2+c*15)}" y="${N(108+k*22)}" width="7.5" height="12" fill="${sun}" opacity="${o.toFixed(2)}"/>`}
  // --- makine dairesi ve büyük baca (buhar makinesinin kalbi) ---
  s+=`<path d="M433 ${ZEMIN} L439 80 L453 80 L459 ${ZEMIN}z" fill="${I}"/><path d="M436.5 86 L437 76 L455 76 L455.5 86z" fill="${I}"/><path d="M451 84 L457 ${ZEMIN} L459 ${ZEMIN} L453 84z" fill="${sun}" opacity=".28"/>`;
  for(const y of [118,160,204])s+=`<rect x="${N(437.4-(y-80)*.036)}" y="${y}" width="${N(17.2+(y-80)*.072)}" height="1.6" fill="${f1}" opacity=".7"/>`;
  s+=duman(446,76,15,9.5,.6);
  s+=`<rect x="406" y="196" width="70" height="${ZEMIN-196}" fill="${f2}"/><path d="M402 197 L414 184 L468 184 L480 197z" fill="${I}"/><rect x="473.6" y="197" width="2.4" height="${ZEMIN-197}" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="M414 ${ZEMIN-6} L414 216 Q414 204 424 204 Q434 204 434 216 L434 ${ZEMIN-6}z" fill="${sun}" opacity=".78"/><path d="M424 204 L424 ${ZEMIN-6} M414 222 L434 222" stroke="${I}" stroke-opacity=".6" stroke-width="1.4"/><circle cx="424" cy="224" r="26" fill="${sun}" opacity=".09"/>`;
  // makine dairesinden sızan beyaz buhar
  for(let i=0;i<5;i++)s+=`<circle cx="${N(466+i*6+r()*4)}" cy="${N(182-i*9-r()*4)}" r="${N(4+i*2.4)}" fill="#fff" opacity="${(.2-i*.035).toFixed(2)}"/>`;
  // --- ana pamuk fabrikası: altı kat, sıra sıra ışıklı pencere ---
  const X0=70,W=340,TOP=130,KAT=6,fh=(ZEMIN-TOP)/KAT;
  s+=`<rect x="${X0}" y="${TOP}" width="${W}" height="${ZEMIN-TOP}" fill="${f2}"/><rect x="${X0}" y="${TOP}" width="${W}" height="${ZEMIN-TOP}" fill="${sun}" opacity=".05"/>`;
  s+=`<path d="M${X0-4} ${TOP} L${X0+6} ${TOP-11} L${X0+W-6} ${TOP-11} L${X0+W+4} ${TOP}z" fill="${I}"/><rect x="${X0-4}" y="${TOP-1.5}" width="${W+8}" height="4" fill="${I}"/><rect x="${X0+W-2.6}" y="${TOP+2}" width="2.6" height="${ZEMIN-TOP-2}" fill="${sun}" opacity=".3"/>`;
  // tuğla derzleri ve kat silmeleri
  for(let y=TOP+6;y<ZEMIN;y+=4.4)s+=`<rect x="${X0}" y="${N(y)}" width="${W}" height=".7" fill="${I}" opacity=".16"/>`;
  for(let k=1;k<KAT;k++)s+=`<rect x="${X0}" y="${N(TOP+k*fh-1)}" width="${W}" height="1.5" fill="${I}" opacity=".5"/>`;
  // pencereler: gaz ışığıyla aydınlık; birkaçı sönük
  const COL=22,cw=(W-14)/COL;let cam="",hale="";
  for(let k=0;k<KAT;k++)for(let c=0;c<COL;c++){const wx=X0+9+c*cw,wy=TOP+6+k*fh,zemin=k===KAT-1;
    if(zemin&&c>=16&&c<=17)continue;
    const o=r()<.1?.14:.6+r()*.38;
    cam+=`<rect x="${N(wx)}" y="${N(wy)}" width="8.6" height="${N(fh-10)}" fill="${sun}" opacity="${o.toFixed(2)}"/>`;
    hale+=`<rect x="${N(wx+3.7)}" y="${N(wy)}" width="1.1" height="${N(fh-10)}"/><rect x="${N(wx)}" y="${N(wy+(fh-10)*.45)}" width="8.6" height="1"/>`}
  s+=cam+`<g fill="${f2}" opacity=".85">${hale}</g>`;
  // merdiven kulesi + çan kulübesi: işbaşını haber veren fabrika çanı
  s+=`<g transform="translate(0 12)"><rect x="226" y="92" width="34" height="26" fill="${f2}"/><rect x="223" y="89" width="40" height="4" fill="${I}"/><rect x="238.6" y="98" width="9" height="13" fill="${sun}" opacity=".75"/>`;
  s+=`<g fill="${I}"><rect x="232" y="62" width="2.6" height="28"/><rect x="251.4" y="62" width="2.6" height="28"/><path d="M226 64 L243 49 L260 64z"/><rect x="232" y="66" width="22" height="2"/></g>`;
  s+=`<g transform="rotate(-13 243 68)"><path d="M243 68 L243 71 Q237 72 236.4 81 L234.6 85 L251.4 85 L249.6 81 Q249 72 243 71z" fill="${sun}"/><circle cx="243" cy="87" r="2" fill="${sun}"/></g>`;
  s+=`<g fill="none" stroke="${sun}" stroke-linecap="round" stroke-width="1.4"><path d="M266 66 Q272 76 266 87" stroke-opacity=".6"/><path d="M274 60 Q283 76 274 93" stroke-opacity=".38"/><path d="M220 66 Q214 76 220 87" stroke-opacity=".6"/><path d="M212 60 Q203 76 212 93" stroke-opacity=".38"/><path d="M282 54 Q294 76 282 99" stroke-opacity=".2"/><path d="M204 54 Q192 76 204 99" stroke-opacity=".2"/></g></g>`;
  // fabrika kapısı: kemerli, içeriden ışık vurur
  s+=`<path d="M318 ${ZEMIN} L318 233 Q318 221 333 221 Q348 221 348 233 L348 ${ZEMIN}z" fill="${sun}" opacity=".85"/><path d="M314 ${ZEMIN} L314 232 Q314 217 333 217 Q352 217 352 232 L352 ${ZEMIN}" fill="none" stroke="${I}" stroke-width="2.6"/><circle cx="333" cy="238" r="34" fill="${sun}" opacity=".1"/>`;
  // --- rıhtım (arnavut kaldırımı), rıhtım duvarı ---
  s+=`<rect y="${ZEMIN}" width="800" height="${RIHTIM-ZEMIN}" fill="${s2}"/><rect y="${ZEMIN}" width="800" height="${RIHTIM-ZEMIN}" fill="${I}" opacity=".3"/>`;
  s+=`<path d="M306 ${ZEMIN} L360 ${ZEMIN} L384 ${RIHTIM} L282 ${RIHTIM}z" fill="${sun}" opacity=".16"/><ellipse cx="333" cy="${ZEMIN+6}" rx="30" ry="5" fill="${sun}" opacity=".22"/>`;
  for(let i=0;i<70;i++)s+=`<rect x="${N(r()*800)}" y="${N(ZEMIN+2+r()*18)}" width="${N(4+r()*5)}" height="1" rx=".5" fill="${I}" opacity=".22"/>`;
  s+=`<rect y="${RIHTIM}" width="800" height="${SU-RIHTIM+1}" fill="${f1}"/><rect y="${RIHTIM}" width="800" height="2" fill="${sun}" opacity=".42"/>`;
  for(let x=6;x<800;x+=22)s+=`<rect x="${x}" y="${RIHTIM+2}" width="1.2" height="${SU-RIHTIM-2}" fill="${I}" opacity=".35"/>`;
  // --- işçi evleri sırası (sağ): bacalı alçak tuğla evler ---
  for(let i=0;i<5;i++){const x=664+i*29;s+=`<rect x="${x}" y="226" width="29" height="${ZEMIN-226}" fill="${f2}"/><path d="M${x-1} 227 L${x+5} 217 L${x+24} 217 L${x+30} 227z" fill="${I}"/><rect x="${x+19}" y="209" width="5" height="10" fill="${I}"/>`;
    s+=`<rect x="${x+5}" y="231" width="5.5" height="6.5" fill="${sun}" opacity="${(r()<.3?.15:.5+r()*.35).toFixed(2)}"/><rect x="${x+18}" y="231" width="5.5" height="6.5" fill="${sun}" opacity="${(r()<.5?.15:.6).toFixed(2)}"/><rect x="${x+11.5}" y="239" width="5" height="9" fill="${I}" opacity=".8"/>`;
    for(let k=0;k<4;k++)s+=`<circle cx="${N(x+22+k*4+r()*2)}" cy="${N(205-k*6)}" r="${N(2.2+k*1.3)}" fill="${I}" opacity="${(.3-k*.06).toFixed(2)}"/>`}
  // --- kanal kolunun üstündeki kemerli taş köprü: mahalleden fabrikaya yürüyenler ---
  const KX=t=>478+190*t,KY=t=>ZEMIN+2-76*t*(1-t);
  s+=`<path d="M516 ${SU+1} L516 262 Q573 226 630 262 L630 ${SU+1}z" fill="${s2}" opacity=".55"/><path d="M516 ${SU+1} L516 262 Q573 226 630 262 L630 ${SU+1}z" fill="${sun}" opacity=".25"/>`;
  for(let i=0;i<17;i++){const t=.03+i*.058+r()*.02,cocuk=i%5===3,h=cocuk?9.5+r()*1.5:13.5+r()*3.5;s+=ozKisi(KX(t),KY(t)-3,h,I,-1.6-r()*1.6);
    if(!cocuk&&r()<.4)s+=`<path d="M${N(KX(t)-4.6)} ${N(KY(t)-4.5-h*.42)} L${N(KX(t)-2.6)} ${N(KY(t)-4.5-h*.86)} L${N(KX(t)+1.6)} ${N(KY(t)-4.5-h*.8)} L${N(KX(t)+3.6)} ${N(KY(t)-4.5-h*.38)}z" fill="${I}"/>`}
  s+=`<path d="M470 ${SU+1} L470 ${ZEMIN+1} L478 ${ZEMIN+1} Q573 ${ZEMIN-37} 668 ${ZEMIN+1} L676 ${ZEMIN+1} L676 ${SU+1} L630 ${SU+1} L630 264 Q573 228 516 264 L516 ${SU+1}z" fill="${I}"/>`;
  s+=`<path d="M478 ${ZEMIN-2.6} Q573 ${ZEMIN-40.6} 668 ${ZEMIN-2.6}" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M478 ${ZEMIN-4.4} Q573 ${ZEMIN-42.4} 668 ${ZEMIN-4.4}" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.3"/>`;
  s+=`<path d="M516 264 Q573 228 630 264" fill="none" stroke="${sun}" stroke-opacity=".38" stroke-width="1.4"/><path d="M569 246.6 L577 246.6 L576 239 L570 239z" fill="${f1}"/>`;
  // --- rıhtımda kapıya akan kalabalık (küçük siluetler; şallı kadınlar, çocuklar) ---
  for(let i=0;i<50;i++){const sol=i<34,x=sol?(i<18?352+r()*118:112+r()*200):676+r()*124,y=ZEMIN+8+r()*10,cocuk=i%6===2,h=cocuk?9.5+r()*1.5:13.5+r()*4,e=(sol&&x<330?1:-1)*(1.4+r()*1.6);
    s+=ozKisi(x,y,h,I,e);
    if(!cocuk&&r()<.4)s+=`<path d="M${N(x-4.6)} ${N(y-h*.42)} L${N(x-2.6+e*.6)} ${N(y-h*.86)} L${N(x+1.8+e*.6)} ${N(y-h*.8)} L${N(x+3.6)} ${N(y-h*.38)}z" fill="${I}"/>`}
  for(const [x,h] of [[326,13],[334,15],[341,10],[330,11]])s+=ozKisi(x,ZEMIN+3+(x%3),h,I,0);
  // gaz lambaları
  for(const x of [150,268,404,700])s+=`<circle cx="${x}" cy="225" r="13" fill="${sun}" opacity=".16"/><rect x="${x-1}" y="228" width="2" height="${RIHTIM-234}" fill="${I}"/><path d="M${x-3.4} 229 L${x-2.4} 222 L${x+2.4} 222 L${x+3.4} 229z" fill="${I}"/><circle cx="${x}" cy="225.6" r="1.9" fill="${sun}"/><path d="M${x-3} 222 L${x} 218.6 L${x+3} 222z" fill="${I}"/><ellipse cx="${x}" cy="${RIHTIM-6}" rx="16" ry="3" fill="${sun}" opacity=".2"/>`;
  // --- kanal: durgun, koyu su; pencere ışıklarının yansıması ---
  s+=`<rect y="${SU}" width="800" height="110" fill="${f2}"/><rect y="${SU}" width="800" height="110" fill="url(#${uid}mw)"/><rect y="${SU}" width="800" height="5" fill="${I}" opacity=".35"/>`;
  s+=`<rect x="${X0}" y="${SU}" width="${W}" height="104" fill="${I}" opacity=".22"/><rect x="434" y="${SU}" width="24" height="104" fill="${I}" opacity=".2"/>`;
  for(let c=0;c<COL;c++){const wx=X0+9+c*cw,l=22+r()*40;for(let y=SU+4;y<SU+l;y+=5+r()*3)s+=`<rect x="${N(wx+(r()-.5)*3)}" y="${N(y)}" width="${N(6+r()*4)}" height="1.6" rx=".8" fill="${sun}" opacity="${(.3*(1-(y-SU)/l)+.04).toFixed(2)}"/>`}
  for(let y=SU+3;y<SU+38;y+=4.5)s+=`<rect x="${N(322+(r()-.5)*5)}" y="${N(y)}" width="${N(22-r()*6)}" height="1.8" rx=".9" fill="${sun}" opacity="${(.36-(y-SU)*.008).toFixed(2)}"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${N(530+r()*70)}" y="${N(SU+3+i*4.2)}" width="${N(14+r()*26)}" height="1.3" rx=".6" fill="${sun}" opacity="${(.26-i*.025).toFixed(2)}"/>`;
  for(let i=0;i<30;i++){const y=SU+8+r()*94,x=r()*800;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(14+r()*40)}" height="1.1" rx=".5" fill="#fff" opacity="${(.03+r()*.06).toFixed(2)}"/>`}
  // kanal teknesi (dar mavna): kamara, soba borusu, fener
  s+=`<g transform="translate(34 304)"><ellipse cx="74" cy="6" rx="86" ry="3.4" fill="${I}" opacity=".4"/><path d="M-6 -8 Q-4 4 8 5 L146 5 Q158 3 162 -9 L150 -7 L4 -7z" fill="${I}"/><path d="M-6 -8 L4 -7 L150 -7 L162 -9" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3"/>`;
  s+=`<path d="M22 -7 L24 -12 Q64 -19 104 -12 L106 -7z" fill="${f1}"/><path d="M24 -12 Q64 -19 104 -12" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/>`;
  s+=`<rect x="112" y="-18" width="30" height="11" fill="${I}"/><rect x="110" y="-20" width="34" height="2.6" fill="${I}"/><rect x="118" y="-15" width="5" height="4.4" fill="${sun}" opacity=".85"/><rect x="134" y="-26" width="2.4" height="7" fill="${I}"/><path d="M150 -8 L166 -20" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`;
  for(let k=0;k<4;k++)s+=`<circle cx="${N(137+k*5)}" cy="${N(-30-k*5)}" r="${N(2+k*1.2)}" fill="${I}" opacity="${(.4-k*.08).toFixed(2)}"/>`;
  s+=`<circle cx="2" cy="-13" r="1.8" fill="${sun}"/><circle cx="2" cy="-13" r="6" fill="${sun}" opacity=".2"/><rect x="1.4" y="-12" width="1.2" height="6" fill="${I}"/>`;
  for(let k=0;k<5;k++)s+=`<rect x="${N(-4+(r()-.5)*3)}" y="${N(9+k*4)}" width="${N(11-k*1.4)}" height="1.4" rx=".7" fill="${sun}" opacity="${(.3-k*.05).toFixed(2)}"/>`;
  s+=`</g>`;
  s+=`</g>`;
  // ön planda yakın kıyı: çekme yolu, babalar, bağlama halatı
  s+=`<path d="M0 392 L0 356 Q110 347 232 368 Q282 377 296 392z" fill="${I}"/><path d="M0 356 Q110 347 232 368 Q282 377 296 392" fill="none" stroke="${sun}" stroke-opacity=".22" stroke-width="1.3"/>`;
  for(const [x,y] of [[62,352],[176,359]])s+=`<path d="M${x-4} ${y+6} L${x-3} ${y-7} Q${x} ${y-10} ${x+3} ${y-7} L${x+4} ${y+6}z" fill="${I}"/><rect x="${x-4.6}" y="${y-5}" width="9.2" height="2" fill="${sun}" opacity=".35"/>`;
  s+=`<path d="M62 349 Q44 332 36 308" fill="none" stroke="${I}" stroke-width="1.5"/><path d="M62 349 Q44 332 36 308" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width=".7"/>`;
  // is tabakası: bacaların önünden süzülen ince duman şeritleri
  for(const [x,y,w,h,o] of [[560,112,190,8,.2],[690,92,150,9,.22],[330,70,120,6,.14],[640,140,150,5,.12],[140,62,110,6,.16]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${I}" opacity="${o}"/>`;
  return s;
},

"ibn-sina-kanun-1025":(P,r)=>{
  /* Gece, kandil ışığında hekim odası. Başlık ~2.3:1 kırpılır, "1025" sağ altta x≈320'den başlar:
     kitap, havan, kandil solda/ortada masanın üstünde (y<262); kemerli pencere sağ üstte;
     masanın sağ yarısı boş. Portre, dinî simge, okunur yazı yok (sayfalarda yalnız çizgi). */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N,MASA=262,ON=300,RAF=160,AX=436,AY=186;
  let s=`<defs><linearGradient id="${uid}id" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".62"/><stop offset=".6" stop-color="${I}" stop-opacity=".2"/><stop offset="1" stop-color="${I}" stop-opacity=".5"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset=".55" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<radialGradient id="${uid}ih"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".3" stop-color="${sun}" stop-opacity=".2"/><stop offset=".65" stop-color="${sun}" stop-opacity=".06"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}im"><stop offset="0" stop-color="${sun}" stop-opacity=".45"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ik" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${I}" stop-opacity=".55"/><stop offset="1" stop-color="${I}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}it" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${I}" stop-opacity=".5"/><stop offset=".5" stop-color="${I}" stop-opacity=".1"/><stop offset="1" stop-color="${I}" stop-opacity=".55"/></linearGradient>`;
  s+=`<radialGradient id="${uid}ia"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".4" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  const PEN=`M474 240 L474 140 Q474 100 582 64 Q690 100 690 140 L690 240z`;
  s+=`<clipPath id="${uid}ic"><path d="${PEN}"/></clipPath></defs>`;

  // --- taş duvar ---
  s+=`<rect width="800" height="384" fill="${f2}"/><rect width="800" height="384" fill="url(#${uid}id)"/>`;
  for(let k=0,y=58;y<MASA;y+=40,k++){s+=`<rect y="${y}" width="800" height="1.4" fill="${I}" opacity=".3"/>`;
    for(let x=(k%2)*38+r()*20;x<800;x+=62+r()*30)s+=`<rect x="${N(x)}" y="${y}" width="1.3" height="40" fill="${I}" opacity=".22"/>`}

  // --- kemerli pencere: ay, dağlar, düz damlı şehir ---
  s+=`<path d="${PEN}" fill="none" stroke="${f1}" stroke-width="20" stroke-linejoin="round"/>`;
  s+=`<g clip-path="url(#${uid}ic)"><rect x="464" y="54" width="236" height="190" fill="url(#${uid}ig)"/>`;
  for(let i=0;i<34;i++)s+=`<circle cx="${N(476+r()*212)}" cy="${N(70+r()*110)}" r="${N(r()*1.1+.3)}" fill="#fff" opacity="${(.25+r()*.55).toFixed(2)}"/>`;
  s+=`<circle cx="632" cy="122" r="62" fill="url(#${uid}im)"/><circle cx="632" cy="122" r="17" fill="${sun}"/><circle cx="626" cy="117" r="4" fill="${s2}" opacity=".22"/><circle cx="637" cy="127" r="5.5" fill="${s2}" opacity=".18"/><circle cx="638" cy="114" r="2.2" fill="${s2}" opacity=".2"/>`;
  s+=`<ellipse cx="560" cy="150" rx="60" ry="3" fill="${sun}" opacity=".12"/><ellipse cx="650" cy="164" rx="48" ry="2.4" fill="${sun}" opacity=".1"/>`;
  s+=`<path d="M470 204 Q512 176 548 194 Q590 166 640 188 Q668 178 694 192 L694 244 L470 244z" fill="${f2}" opacity=".85"/>`;
  // uzak sıra evler
  for(let x=472;x<692;){const w=12+r()*16,h=18+r()*16;s+=`<rect x="${N(x)}" y="${N(240-h)}" width="${N(w)}" height="${N(h)}" fill="${f1}"/><rect x="${N(x)}" y="${N(240-h)}" width="${N(w)}" height="1.2" fill="${sun}" opacity=".3"/>`;x+=w+r()*2}
  // yakın sıra: düz damlar, rüzgâr bacaları, ışıklı pencereler, serviler
  for(let x=470;x<694;){const w=16+r()*20,h=8+r()*15,y=240-h;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" fill="${I}"/><rect x="${N(x-1)}" y="${N(y-1.6)}" width="${N(w+2)}" height="2" fill="${I}"/>`;
    if(r()<.4)s+=`<rect x="${N(x+w*.3)}" y="${N(y-10)}" width="5" height="10" fill="${I}"/><rect x="${N(x+w*.3+1)}" y="${N(y-8.4)}" width="1" height="4" fill="${s2}" opacity=".6"/><rect x="${N(x+w*.3+3)}" y="${N(y-8.4)}" width="1" height="4" fill="${s2}" opacity=".6"/>`;
    if(h>12&&r()<.75)s+=`<rect x="${N(x+3+r()*(w-8))}" y="${N(y+4)}" width="2.2" height="3.4" fill="${sun}" opacity=".75"/>`;
    x+=w+r()*3}
  for(const [x,h] of [[502,25],[512,19],[568,22],[658,26],[668,18]])s+=`<path d="M${x} 240 Q${x-8} ${240-h*.45} ${x} ${240-h} Q${x+8} ${240-h*.45} ${x} 240z" fill="${I}"/>`;
  s+=`</g>`;
  // ahşap kafes, iç çerçeve, denizlik
  s+=`<path d="M582 64 L582 240 M474 142 L690 142" stroke="${I}" stroke-width="3.4" fill="none"/>`;
  s+=`<path d="${PEN}" fill="none" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M477 238 L477 140 Q477 103 582 68" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.3"/>`;
  s+=`<rect x="458" y="240" width="248" height="9" fill="${f1}"/><rect x="458" y="240" width="248" height="1.6" fill="${sun}" opacity=".55"/><rect x="462" y="249" width="240" height="3" fill="${I}" opacity=".6"/>`;

  // --- kandil ışığı (duvarda) ---
  s+=`<circle cx="${AX}" cy="${AY}" r="235" fill="url(#${uid}ih)"/>`;

  // --- tavandaki çubuktan sarkan kurutulmuş ot demetleri ---
  const demet=(x,y,L,tip)=>{let g=`<path d="M${x} ${y} l0 9" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2"/>`;const n=tip===2?5:7,y0=y+9;
    for(let k=0;k<n;k++){const a=(k-(n-1)/2)*(tip===2?.17:.12)+(r()-.5)*.06,l=L*(.72+r()*.28),ex=x+Math.sin(a)*l,ey=y0+Math.cos(a)*l,d=a*57.3;
      g+=`<path d="M${x} ${y0} L${N(ex)} ${N(ey)}" stroke="${s2}" stroke-opacity=".8" stroke-width="1.2" fill="none"/>`;
      if(tip===0)for(let j=0;j<5;j++){const t=.3+j*.16,px=x+(ex-x)*t,py=y0+(ey-y0)*t,yan=j%2?1:-1;g+=`<ellipse cx="${N(px+yan*2.6)}" cy="${N(py+1)}" rx="1.6" ry="4.2" transform="rotate(${N(-d+yan*34)} ${N(px+yan*2.6)} ${N(py+1)})" fill="${s2}" opacity="${(.55+r()*.4).toFixed(2)}"/>`}
      else if(tip===1){g+=`<circle cx="${N(ex)}" cy="${N(ey)}" r="2.8" fill="${sun}" opacity="${(.5+r()*.35).toFixed(2)}"/><circle cx="${N(ex)}" cy="${N(ey)}" r="1.1" fill="${f1}"/>`;
        g+=`<ellipse cx="${N(x+(ex-x)*.55+2)}" cy="${N(y0+(ey-y0)*.55)}" rx="1.4" ry="3.6" transform="rotate(${N(-d-30)} ${N(x+(ex-x)*.55+2)} ${N(y0+(ey-y0)*.55)})" fill="${s2}" opacity=".7"/>`}
      else g+=`<ellipse cx="${N(x+(ex-x)*.74)}" cy="${N(y0+(ey-y0)*.74)}" rx="4.4" ry="${N(l*.27)}" transform="rotate(${N(-d)} ${N(x+(ex-x)*.74)} ${N(y0+(ey-y0)*.74)})" fill="${k%2?s2:f1}" stroke="${s2}" stroke-width=".8" opacity=".92"/>`}
    return g+`<rect x="${x-3}" y="${y0-2}" width="6" height="4.4" rx="1" fill="${sun}" opacity=".8"/>`};
  s+=`<rect x="14" y="68" width="428" height="3.6" rx="1.8" fill="${I}"/><rect x="14" y="68" width="428" height="1.1" fill="${sun}" opacity=".3"/>`;
  for(const x of [20,228,436])s+=`<path d="M${x-3} 54 L${x+3} 54 L${x+3} 74 L${x-3} 74z" fill="${I}"/>`;
  [[52,50,0],[98,42,1],[142,54,2],[188,44,0],[262,58,1],[308,50,2],[352,62,0],[398,46,1]].forEach(([x,L,t])=>{s+=demet(x,71,L,t)});

  // --- raf: cam şişeler, kavanozlar, üst üste kitaplar ---
  s+=`<rect x="22" y="${RAF}" width="232" height="5.4" fill="${I}"/><rect x="22" y="${RAF}" width="232" height="1.3" fill="${sun}" opacity=".45"/><path d="M34 ${RAF+5} L34 ${RAF+20} L48 ${RAF+5}z M242 ${RAF+5} L242 ${RAF+20} L228 ${RAF+5}z" fill="${I}"/>`;
  const cam=`fill="${sun}" fill-opacity=".1" stroke="${sun}" stroke-opacity=".7" stroke-width="1.3" stroke-linejoin="round"`;
  const sise=(x,w,h,tip,y=RAF)=>{const R=w/2,b=y-h;let g="";
    if(tip===0){g+=`<path d="M${N(x-R)} ${N(y-R)} A${R} ${R} 0 0 0 ${N(x+R)} ${N(y-R)}z" fill="${s2}" opacity=".8"/>`;
      g+=`<path d="M${x-2.6} ${b} L${x-2.6} ${N(y-2*R+.6)} A${R} ${R} 0 1 0 ${x+2.6} ${N(y-2*R+.6)} L${x+2.6} ${b}z" ${cam}/>`;
      g+=`<rect x="${x-4}" y="${b-3}" width="8" height="3.4" rx="1" fill="${sun}" opacity=".75"/><path d="M${N(x-R*.6)} ${N(y-R*1.4)} Q${N(x-R*.85)} ${N(y-R)} ${N(x-R*.6)} ${N(y-R*.6)}" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" fill="none" stroke-linecap="round"/>`}
    else if(tip===1){const om=b+h*.34;g+=`<rect x="${N(x-R+1)}" y="${N(y-h*.4)}" width="${N(w-2)}" height="${N(h*.4-1)}" fill="${s2}" opacity=".8"/>`;
      g+=`<path d="M${x-2.4} ${b} L${x-2.4} ${N(om-5)} Q${N(x-R)} ${N(om-3)} ${N(x-R)} ${N(om+3)} L${N(x-R)} ${y} L${N(x+R)} ${y} L${N(x+R)} ${N(om+3)} Q${N(x+R)} ${N(om-3)} ${x+2.4} ${N(om-5)} L${x+2.4} ${b}z" ${cam}/>`;
      g+=`<rect x="${x-3.4}" y="${b-4}" width="6.8" height="4.6" rx="1.4" fill="${I}" stroke="${sun}" stroke-opacity=".6" stroke-width=".9"/><rect x="${N(x-R+2.4)}" y="${N(om+5)}" width="1.4" height="${N(h*.4)}" fill="#fff" opacity=".45"/>`}
    else{g+=`<rect x="${N(x-R)}" y="${N(b+5)}" width="${w}" height="${N(h-5)}" rx="3" fill="${f1}" stroke="${sun}" stroke-opacity=".55" stroke-width="1.1"/><rect x="${N(x-R)}" y="${N(b+h*.45)}" width="${w}" height="${N(h*.22)}" fill="${sun}" opacity=".28"/>`;
      g+=`<rect x="${N(x-R-2)}" y="${N(b+1)}" width="${w+4}" height="4.4" rx="1.6" fill="${s2}"/><circle cx="${x}" cy="${N(b-.6)}" r="2.4" fill="${s2}"/><rect x="${N(x+R-4)}" y="${N(b+8)}" width="1.6" height="${N(h-12)}" fill="${sun}" opacity=".3"/>`}
    return g};
  s+=sise(44,28,46,0)+sise(78,17,42,1)+sise(106,24,28,2)+sise(132,13,26,1)+sise(160,24,36,0);
  for(const [x,y,w,h,c,o] of [[180,152,62,8,s2,.85],[184,144,54,8,sun,.5],[178,135,60,9,f1,1],[188,128,46,7,s2,.6]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${c}" opacity="${o}" stroke="${I}" stroke-width="1.2"/><rect x="${x+w-9}" y="${y+1.6}" width="1.4" height="${h-3.2}" fill="${sun}" opacity=".5"/><rect x="${x+w-5}" y="${y+1.6}" width="1.4" height="${h-3.2}" fill="${sun}" opacity=".5"/>`;
  // sağ duvarda küçük raf: yaslanmış kitaplar, bir kavanoz, bir demet
  s+=`<g opacity=".8"><rect x="718" y="176" width="74" height="4.6" fill="${I}"/><rect x="718" y="176" width="74" height="1.1" fill="${sun}" opacity=".4"/>`;
  for(const [x,w,h,c] of [[724,8,34,s2],[733,7,30,f1],[741,9,36,s2]])s+=`<rect x="${x}" y="${176-h}" width="${w}" height="${h}" fill="${c}" stroke="${I}" stroke-width="1"/><rect x="${x+1.6}" y="${176-h+5}" width="${w-3.2}" height="1.4" fill="${sun}" opacity=".5"/>`;
  s+=`<path d="M752 176 L760 143 L768 145 L761 176z" fill="${f1}" stroke="${I}" stroke-width="1"/>`+sise(780,16,22,2,176)+`</g>`;
  s+=`<g opacity=".75"><path d="M746 54 L746 76" stroke="${I}" stroke-width="2.4"/>${demet(746,74,44,2)}</g>`;

  // --- masa ---
  s+=`<rect y="${MASA-6}" width="800" height="${ON-MASA+6}" fill="${f1}"/><rect y="${MASA-6}" width="800" height="${ON-MASA+6}" fill="url(#${uid}it)"/><rect y="${ON}" width="800" height="${384-ON}" fill="${f2}"/><rect y="${ON}" width="800" height="${384-ON}" fill="${I}" opacity=".66"/>`;
  s+=`<rect y="${MASA-6}" width="800" height="1.4" fill="${sun}" opacity=".3"/><rect y="${ON}" width="800" height="1.6" fill="${sun}" opacity=".4"/><rect y="${ON+1.6}" width="800" height="5" fill="${I}" opacity=".7"/>`;
  s+=`<ellipse cx="380" cy="${MASA+10}" rx="250" ry="24" fill="url(#${uid}im)"/>`;
  // eşyaların masadaki gölgeleri
  s+=`<ellipse cx="60" cy="${MASA+1}" rx="36" ry="4" fill="${I}" opacity=".5"/><ellipse cx="216" cy="${MASA+3}" rx="132" ry="6" fill="${I}" opacity=".5"/><ellipse cx="404" cy="${MASA+1}" rx="30" ry="3.4" fill="${I}" opacity=".55"/>`;

  // --- havan ve tokmak, yanında taze otlar ve küçük şişe ---
  s+=`<path d="M70 232 L104 190" stroke="${sun}" stroke-width="6.4" stroke-linecap="round"/><path d="M70 232 L104 190" stroke="${s2}" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/><circle cx="105.5" cy="188" r="5.6" fill="${sun}"/>`;
  s+=`<path d="M30 228 Q26 250 40 ${MASA-4} L38 ${MASA} L86 ${MASA} L84 ${MASA-4} Q98 250 94 228z" fill="${s2}"/><path d="M30 228 Q26 250 40 ${MASA-4} L38 ${MASA} L86 ${MASA} L84 ${MASA-4} Q98 250 94 228z" fill="url(#${uid}ik)"/>`;
  s+=`<ellipse cx="62" cy="228" rx="32" ry="5.4" fill="${I}"/><ellipse cx="62" cy="228" rx="32" ry="5.4" fill="none" stroke="${sun}" stroke-opacity=".75" stroke-width="1.5"/>`;
  s+=`<path d="M70 232 L79 221" stroke="${sun}" stroke-width="6.4" stroke-linecap="round"/><path d="M34 240 Q62 248 90 240 M38 252 Q62 258 86 252" stroke="${I}" stroke-opacity=".5" stroke-width="1.4" fill="none"/><path d="M89 233 Q91 246 84 256" stroke="${sun}" stroke-opacity=".65" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  s+=sise(13,13,24,1,MASA);
  for(const [x,y,a] of [[100,MASA-2,-18],[108,MASA-1,8]]){s+=`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 L26 -3" stroke="${s2}" stroke-width="1.3"/>`;
    for(let j=0;j<4;j++)s+=`<ellipse cx="${7+j*5.4}" cy="${j%2?-4.6:2.2}" rx="4" ry="1.7" transform="rotate(${j%2?-28:26} ${7+j*5.4} ${j%2?-4.6:2.2})" fill="${s2}" opacity=".9"/>`;
    s+=`</g>`}

  // --- açık büyük el yazması: el-Kânûn ---
  const SX=226,qp=(a,c,b,u)=>(1-u)*(1-u)*a+2*u*(1-u)*c+u*u*b;
  // cilt + sayfa kalınlığı
  s+=`<path d="M${SX} ${MASA+1} Q178 244 108 256 L102 ${MASA+1}z M${SX} ${MASA+1} Q274 244 344 256 L350 ${MASA+1}z" fill="${I}"/>`;
  s+=`<path d="M${SX} 259 Q180 241 110 253 L96 215 L${SX} 222 L356 215 L342 253 Q272 241 ${SX} 259z" fill="${I}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;
  s+=`<path d="M${SX} 258 Q180 240 112 251 L114 256 Q180 245 ${SX} ${MASA}z M${SX} 258 Q272 240 340 251 L338 256 Q272 245 ${SX} ${MASA}z" fill="${sun}" opacity=".55"/>`;
  // sayfalar (sağ sayfa kandile dönük, daha aydınlık)
  s+=`<path d="M${SX} 255 Q180 237 112 249 L100 214 Q170 203 ${SX} 221z" fill="${sun}"/><path d="M${SX} 255 Q180 237 112 249 L100 214 Q170 203 ${SX} 221z" fill="${s2}" opacity=".24"/>`;
  s+=`<path d="M${SX} 255 Q272 237 340 249 L352 214 Q282 203 ${SX} 221z" fill="${sun}"/><path d="M${SX} 221 L${SX} 255 Q240 246 252 242 L246 214 Q236 216 ${SX} 221z" fill="${s2}" opacity=".2"/>`;
  s+=`<path d="M${SX} 221 Q216 216 206 214 L212 244 Q220 248 ${SX} 255z" fill="${I}" opacity=".16"/>`;
  // satırlar: yalnız kesik çizgi (okunur yazı yok); sol sayfada bitki resmi, sağda daire şema
  for(const yon of [-1,1])for(let k=0;k<7;k++){const t=.14+k*.118,x0=SX+yon*qp(126,114,0,0)*0,xa=SX+yon*(126-12*t),ya=214+35*t,xc=SX+yon*(56-10*t),yc=203+34*t,yb=221+34*t;let d="";
    const u0=.1,u1=(yon<0&&k<4)?.5:(yon>0&&k>2)?.56:.88;
    for(let j=0;j<=8;j++){const u=u0+(u1-u0)*j/8;d+=`${j?"L":"M"}${N(qp(xa,xc,SX,u))} ${N(qp(ya,yc,yb,u))} `}
    s+=`<path d="${d}" stroke="${I}" stroke-opacity=".55" stroke-width="1.3" fill="none" stroke-dasharray="${N(5+r()*9)} 2.4 ${N(3+r()*7)} 2 ${N(6+r()*8)} 3"/>`}
  s+=`<g stroke="${f1}" fill="none" stroke-linecap="round"><path d="M158 240 Q160 226 156 213" stroke-width="1.5"/><path d="M158 232 Q149 229 146 221 M159 226 Q168 223 170 215 M157 220 Q150 217 149 210" stroke-width="1.2"/></g>`;
  s+=`<g fill="${s2}"><ellipse cx="145" cy="219" rx="2.4" ry="4.6" transform="rotate(-28 145 219)"/><ellipse cx="171" cy="213" rx="2.4" ry="4.6" transform="rotate(26 171 213)"/><ellipse cx="148" cy="208" rx="2" ry="4" transform="rotate(-20 148 208)"/><circle cx="155.6" cy="210" r="3" fill="${f1}"/></g>`;
  s+=`<g fill="none" stroke="${f1}" stroke-width="1.3"><ellipse cx="300" cy="238" rx="15" ry="7.4"/><ellipse cx="300" cy="238" rx="8" ry="3.8"/><path d="M285 238 L315 238 M300 230.6 L300 245.4"/></g><circle cx="300" cy="238" r="1.6" fill="${s2}"/>`;
  // cilt sırtı + sarkan ayraç
  s+=`<path d="M${SX} 221 L${SX} 256" stroke="${I}" stroke-opacity=".7" stroke-width="1.6"/><path d="M${SX+2} 256 Q${SX+6} 266 ${SX+3} 276 l3 5 l-6 0z" fill="${s2}"/>`;

  // --- masanın ön kenarı (sol): kapalı kitaplar, tohum çanağı, not kâğıdı, kökler ---
  for(const [x,y,w,h,c] of [[18,285,78,11,f2],[24,275,66,10,s2]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4" fill="${c}" stroke="${I}" stroke-width="1.4"/><rect x="${x+3}" y="${y+2.4}" width="${w-6}" height="${h-5}" fill="${sun}" opacity=".4"/><rect x="${x+w-16}" y="${y}" width="16" height="${h}" rx="1.4" fill="${c}" stroke="${I}" stroke-width="1.2"/><rect x="${x+w-11}" y="${y+2}" width="1.4" height="${h-4}" fill="${sun}" opacity=".6"/><rect x="${x+w-6}" y="${y+2}" width="1.4" height="${h-4}" fill="${sun}" opacity=".6"/>`;
  s+=`<ellipse cx="136" cy="295" rx="20" ry="2.6" fill="${I}" opacity=".5"/><path d="M114 281 Q116 295 128 295 L144 295 Q156 295 158 281z" fill="${s2}"/><path d="M114 281 Q116 295 128 295 L144 295 Q156 295 158 281z" fill="url(#${uid}ik)"/><ellipse cx="136" cy="281" rx="22" ry="3.8" fill="${I}" stroke="${sun}" stroke-opacity=".7" stroke-width="1.2"/>`;
  for(let i=0;i<11;i++)s+=`<circle cx="${N(120+r()*32)}" cy="${N(279.6+r()*2.6)}" r="${N(1.2+r()*.8)}" fill="${sun}" opacity="${(.5+r()*.4).toFixed(2)}"/>`;
  for(const [x,y] of [[166,293],[172,288],[178,295]])s+=`<circle cx="${x}" cy="${y}" r="1.5" fill="${sun}" opacity=".7"/>`;
  s+=`<path d="M196 274 L286 271 L296 293 L200 296z" fill="${sun}" opacity=".86"/><path d="M196 274 L286 271 L296 293 L200 296z" fill="${s2}" opacity=".2"/><path d="M286 271 L296 293 L284 291z" fill="${I}" opacity=".18"/>`;
  for(let k=0;k<4;k++)s+=`<path d="M${N(204+k*.9)} ${N(278.6+k*4.4)} L${N((k===3?244:278)+k*2.2)} ${N(276.4+k*4.4)}" stroke="${I}" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="${N(6+r()*8)} 2.4 ${N(4+r()*6)} 2"/>`;
  // masanın ön yüzü (sol): oymalı çekmece — sağ yarı yıl yazısı için boş
  s+=`<rect y="312" width="800" height="1.2" fill="${sun}" opacity=".1"/><rect x="40" y="322" width="236" height="50" rx="2" fill="${f2}" opacity=".5" stroke="${sun}" stroke-opacity=".2" stroke-width="1.3"/><rect x="48" y="329" width="220" height="36" rx="1.4" fill="none" stroke="${I}" stroke-opacity=".7" stroke-width="1.4"/>`;
  s+=`<path d="M134 347 L146 339 L158 347 L146 355z M158 347 L170 339 L182 347 L170 355z" fill="none" stroke="${sun}" stroke-opacity=".22" stroke-width="1.2"/><circle cx="158" cy="347" r="3.4" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/><circle cx="158" cy="343.4" r="1.4" fill="${sun}" opacity=".6"/>`;

  // --- hokka ve kamış kalem ---
  s+=`<path d="M372 250 L346 216" stroke="${sun}" stroke-width="2.4" stroke-linecap="round"/><path d="M349 220 L346 216" stroke="${I}" stroke-width="2.4" stroke-linecap="round"/>`;
  s+=`<path d="M364 ${MASA} Q360 252 366 248 L380 248 Q386 252 382 ${MASA}z" fill="${I}" stroke="${sun}" stroke-opacity=".65" stroke-width="1.2"/><rect x="366" y="245.6" width="14" height="3" rx="1" fill="${s2}"/>`;

  // --- kandil: ayaklı pirinç şamdan üstünde yağ kandili ---
  s+=`<circle cx="${AX}" cy="${AY-4}" r="46" fill="url(#${uid}ia)"/>`;
  s+=`<path d="M394 ${MASA} Q396 254 408 253 L408 220 L414 220 L414 253 Q426 254 428 ${MASA}z" fill="${I}"/><path d="M408 253 L408 220" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2"/><path d="M414 253 Q425 254 427 ${MASA-1}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
  s+=`<ellipse cx="411" cy="240" rx="6" ry="3" fill="${I}" stroke="${sun}" stroke-opacity=".6" stroke-width="1"/><ellipse cx="411" cy="228" rx="5" ry="2.6" fill="${I}" stroke="${sun}" stroke-opacity=".6" stroke-width="1"/>`;
  s+=`<ellipse cx="411" cy="219" rx="22" ry="3.6" fill="${I}"/><path d="M389 219 Q411 224 433 219" stroke="${sun}" stroke-opacity=".7" stroke-width="1.3" fill="none"/>`;
  s+=`<circle cx="388" cy="205" r="5.4" fill="none" stroke="${s2}" stroke-width="2.6"/>`;
  s+=`<path d="M392 208 Q392 196 408 195 Q420 195 424 199 L${AX+3} 196 L${AX+3} 202 L426 207 Q424 217 409 217 Q392 217 392 208z" fill="${s2}"/><path d="M392 208 Q392 196 408 195 Q420 195 424 199 L${AX+3} 196 L${AX+3} 202 L426 207 Q424 217 409 217 Q392 217 392 208z" fill="url(#${uid}ik)"/>`;
  s+=`<ellipse cx="407" cy="196" rx="6" ry="2" fill="${I}"/><path d="M414 197 Q422 198 426 201 L${AX+2} 198" stroke="${sun}" stroke-opacity=".8" stroke-width="1.3" fill="none"/><path d="M398 213 Q410 217 422 212" stroke="${sun}" stroke-opacity=".35" stroke-width="1.2" fill="none"/>`;
  // alev
  s+=`<path d="M${AX+1} 197 Q${AX-7} 187 ${AX+1} 170 Q${AX+9} 187 ${AX+1} 197z" fill="${sun}"/><path d="M${AX+1} 196 Q${AX-2.6} 190 ${AX+1} 182 Q${AX+4.6} 190 ${AX+1} 196z" fill="#fff" opacity=".85"/>`;
  // ışıkta uçuşan toz zerreleri
  for(let i=0;i<14;i++){const a=r()*6.28,d=30+r()*90;s+=`<circle cx="${N(AX+Math.cos(a)*d)}" cy="${N(AY-10+Math.sin(a)*d*.6)}" r="${N(.5+r()*.7)}" fill="${sun}" opacity="${(.15+r()*.3).toFixed(2)}"/>`}
  return s;
},

"el-cezeri-otomatlar-1206":(P,r)=>{
  /* Başlık ~2.3:1 kırpılır, "1206" sağ altta x≈320'den başlar: yazma yaprağı + fil saati x 40–330;
     çark ve kepçeli su dolabı sağ üstte (y<262); sağ alt yalnız boş çalışma masası. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ch"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset=".5" stop-color="${sun}" stop-opacity=".09"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s2}" stop-opacity="0"/><stop offset="1" stop-color="${s2}" stop-opacity=".2"/></linearGradient><clipPath id="${uid}cs"><rect x="548" y="60" width="200" height="174"/></clipPath></defs>`;
  // çalışma masası: yıldızları örten koyu zemin, kandil ışığı, silik çizim kılavuzları
  s+=`<rect width="800" height="384" fill="${f2}" opacity=".82"/><circle cx="560" cy="120" r="330" fill="url(#${uid}ch)"/>`;
  for(let x=368;x<800;x+=48)s+=`<rect x="${x}" y="0" width="1" height="384" fill="${sun}" opacity=".035"/>`;
  for(let y=24;y<384;y+=48)s+=`<rect x="340" y="${y}" width="460" height="1" fill="${sun}" opacity=".035"/>`;

  // ================= sağ üst: masaya çizilmiş su düzenekleri (açık renk çizgi) =================
  const WX=648,WY=150,WR=70;
  // havuz (dolabın daldığı su)
  s+=`<path d="M548 262 L548 234 L752 234 L752 262z" fill="${f1}" opacity=".7"/><path d="M542 226 L548 226 L548 262 L752 262 L752 226 L758 226" stroke="${sun}" stroke-opacity=".7" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`;
  for(let i=0;i<3;i++)s+=`<path d="M${556+i*8} ${240+i*7} q12 -4 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="${sun}" stroke-opacity="${(.5-i*.12).toFixed(2)}" stroke-width="1.4" fill="none"/>`;
  // kepçeli su dolabı: çift çember, kollar, çevresinde kepçeler
  s+=`<circle cx="${WX}" cy="${WY}" r="${WR}" fill="${f1}" opacity=".35"/>`;
  s+=`<g stroke="${sun}" fill="none" stroke-linecap="round"><circle cx="${WX}" cy="${WY}" r="${WR}" stroke-opacity=".85" stroke-width="2.6"/><circle cx="${WX}" cy="${WY}" r="${WR-11}" stroke-opacity=".6" stroke-width="1.6"/><circle cx="${WX}" cy="${WY}" r="24" stroke-opacity=".4" stroke-width="1.2" stroke-dasharray="3 4"/>`;
  for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;s+=`<path d="M${N(WX+Math.cos(a)*10)} ${N(WY+Math.sin(a)*10)} L${N(WX+Math.cos(a)*(WR-11))} ${N(WY+Math.sin(a)*(WR-11))}" stroke-opacity=".7" stroke-width="2.2"/>`}
  s+=`</g>`;
  for(let i=0;i<12;i++){const a=i*Math.PI/6+.2,d=a*180/Math.PI,dolu=Math.sin(a)<.55&&Math.cos(a)<.2;
    s+=`<g transform="translate(${N(WX+Math.cos(a)*(WR+8))} ${N(WY+Math.sin(a)*(WR+8))}) rotate(${N(d+90)})"><path d="M-8 -6 L8 -6 L5 7 L-5 7z" fill="${dolu?s2:f2}" stroke="${sun}" stroke-opacity=".85" stroke-width="1.5" stroke-linejoin="round"/>${dolu?`<path d="M-6 -3 L6 -3" stroke="${sun}" stroke-opacity=".7" stroke-width="1.4"/>`:""}</g>`}
  s+=`<circle cx="${WX}" cy="${WY}" r="10" fill="${f2}" stroke="${sun}" stroke-opacity=".9" stroke-width="2.2"/><circle cx="${WX}" cy="${WY}" r="3" fill="${sun}"/>`;
  // tepedeki kepçeden oluğa dökülen su + oluk ve dikmeleri
  s+=`<path d="M596 84 Q584 86 578 98" stroke="${sun}" stroke-opacity=".8" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M604 88 Q592 92 586 100" stroke="${sun}" stroke-opacity=".45" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M592 98 L592 106 L416 122 L416 114" stroke="${sun}" stroke-opacity=".8" stroke-width="2.2" fill="${f1}" fill-opacity=".6" stroke-linejoin="round"/><path d="M586 102.6 L420 117.6" stroke="${sun}" stroke-opacity=".45" stroke-width="1.3" stroke-dasharray="9 5"/>`;
  s+=`<path d="M560 109 L560 226 M452 119 L452 150" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6"/>`;
  // oluğun ucundan şamandıralı hazneye akan su
  s+=`<path d="M414 120 Q404 126 402 146 M409 124 Q400 134 399 150" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M372 150 L372 214 Q372 222 380 222 L424 222 Q432 222 432 214 L432 150" stroke="${sun}" stroke-opacity=".8" stroke-width="2.2" fill="none"/><path d="M374 178 L430 178 L430 214 Q430 220 424 220 L380 220 Q374 220 374 214z" fill="${s2}" opacity=".45"/><path d="M376 178 q7 -3 14 0 t14 0 t14 0 t12 0" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
  // şamandıra + ip + makara + karşı ağırlık
  s+=`<path d="M391 178 A11 11 0 0 1 413 178z" fill="${sun}" opacity=".85"/><path d="M402 167 L402 82 M402 78 A10 10 0 0 1 422 78 L422 96" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
  s+=`<circle cx="412" cy="78" r="10" fill="${f2}" stroke="${sun}" stroke-opacity=".8" stroke-width="1.8"/><circle cx="412" cy="78" r="2" fill="${sun}"/><path d="M417 96 L427 96 L429 109 L415 109z" fill="${sun}" opacity=".7"/>`;
  // hazneden çıkan ince boru (sifon) ve damlalar
  s+=`<path d="M432 206 L446 206 Q452 206 452 212 L452 236" stroke="${sun}" stroke-opacity=".7" stroke-width="2" fill="none"/>`;
  for(let i=0;i<3;i++)s+=`<circle cx="452" cy="${243+i*7}" r="${N(1.7-i*.3)}" fill="${sun}" opacity="${(.7-i*.2).toFixed(2)}"/>`;
  // dişli takımı: büyük çark + fener dişli + dolaba giden mil
  s+=`<path d="M532 150 L${WX-10} ${WY}" stroke="${sun}" stroke-opacity=".7" stroke-width="3.4"/>`;
  s+=ozDisli(492,186,46,16,s2,3,10,P)+`<circle cx="492" cy="186" r="33" fill="none" stroke="${sun}" stroke-opacity=".75" stroke-width="1.5"/><circle cx="492" cy="186" r="47.5" fill="none" stroke="${sun}" stroke-opacity=".22" stroke-width="1" stroke-dasharray="2 4"/>`;
  s+=ozDisli(532,150,19,9,sun,2,20,P);
  s+=`<path d="M492 186 L492 262 M482 262 L502 262" stroke="${sun}" stroke-opacity=".45" stroke-width="1.6"/>`;
  // ölçü okları ve işaret noktaları (yazı yok)
  s+=`<g stroke="${sun}" stroke-opacity=".4" stroke-width="1" fill="none"><path d="M764 ${WY-WR} L764 ${WY+WR} M759 ${WY-WR} l10 0 M759 ${WY+WR} l10 0 M759 ${WY} l10 0"/><path d="M446 196 L462 224 M360 196 L372 196"/></g>`;
  for(const [x,y] of [[462,224],[360,196],[560,226]])s+=`<circle cx="${x}" cy="${y}" r="2.2" fill="${sun}" opacity=".6"/>`;

  // ================= yazma yaprağı =================
  s+=`<g transform="rotate(1.6 184 220)">`;
  s+=`<rect x="50" y="-10" width="284" height="420" fill="${I}" opacity=".4"/>`;
  s+=`<rect x="40" y="-16" width="286" height="420" fill="${sun}"/><rect x="40" y="-16" width="286" height="420" fill="url(#${uid}cp)"/>`;
  for(let i=0;i<26;i++)s+=`<circle cx="${N(46+r()*274)}" cy="${N(40+r()*340)}" r="${N(.6+r()*1.6)}" fill="${s2}" opacity="${(.06+r()*.1).toFixed(2)}"/>`;
  // cetvel (çerçeve) çizgileri
  s+=`<g fill="none" stroke="${f1}"><rect x="52" y="-30" width="262" height="440" stroke-opacity=".55" stroke-width="1.6"/><rect x="57" y="-30" width="252" height="440" stroke-opacity=".3" stroke-width="1"/></g>`;

  // ---- fil saati: yerel eksen, (0,0)=kaide ortası, yukarı eksi ----
  const O=`stroke="${I}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  let g="";
  // kaide
  g+=`<rect x="-116" y="-9" width="232" height="9" fill="${f2}" ${O}/>`;
  for(let x=-106;x<=106;x+=13.25)g+=`<circle cx="${N(x)}" cy="-4.5" r="1.5" fill="${sun}" opacity=".8"/>`;
  // uzak taraftaki bacaklar (koyu)
  g+=`<path d="M-50 -52 L-50 -9 L-28 -9 L-30 -52z M32 -52 L30 -9 L52 -9 L52 -52z" fill="${f2}" ${O}/>`;
  // kuyruk
  g+=`<path d="M96 -98 Q112 -84 106 -52" fill="none" ${O}/><path d="M106 -52 L101 -40 L107 -44 L111 -39z" fill="${I}"/>`;
  // gövde + yakın bacaklar
  g+=`<path d="M-78 -64 Q-80 -112 -40 -116 L58 -116 Q100 -112 100 -66 L98 -9 L74 -9 L72 -46 Q20 -36 -44 -46 L-46 -9 L-72 -9z" fill="${f1}" ${O}/>`;
  g+=`<path d="M-72 -14 L-46 -14 M74 -14 L98 -14" stroke="${I}" stroke-width="1.6"/>`;
  for(const x of [-67,-59,-51,79,87,95])g+=`<path d="M${x} -9 q0 -5 3 -5" stroke="${sun}" stroke-opacity=".8" stroke-width="1.6" fill="none"/>`;
  g+=`<path d="M-30 -52 Q14 -44 60 -52" stroke="${I}" stroke-opacity=".5" stroke-width="1.4" fill="none"/>`;
  // baş, hortum, diş, kulak, göz
  const HR=`M-103 -94 C-114 -72 -100 -48 -107 -32 C-111 -21 -126 -20 -129 -33`;
  g+=`<path d="${HR}" fill="none" stroke="${I}" stroke-width="18.4" stroke-linecap="round"/>`;
  g+=`<path d="M-60 -122 Q-96 -134 -112 -106 Q-118 -88 -104 -76 Q-86 -64 -66 -70z" fill="${f1}" ${O}/>`;
  g+=`<path d="${HR}" fill="none" stroke="${f1}" stroke-width="13.6" stroke-linecap="round"/>`;
  g+=`<path d="M-111 -70 q7 3 13 1 M-108 -58 q7 3 13 0 M-106 -46 q7 3 13 0 M-111 -33 q6 5 12 2" stroke="${I}" stroke-opacity=".6" stroke-width="1.3" fill="none"/>`;
  g+=`<path d="M-94 -84 Q-114 -80 -130 -60 Q-112 -66 -90 -72z" fill="${sun}" ${O}/>`;
  g+=`<path d="M-72 -120 Q-48 -122 -46 -96 Q-46 -74 -62 -66 Q-78 -78 -76 -100z" fill="${s2}" ${O}/><path d="M-66 -110 Q-56 -100 -60 -78" stroke="${I}" stroke-opacity=".5" stroke-width="1.3" fill="none"/>`;
  g+=`<circle cx="-94" cy="-104" r="4.6" fill="${sun}" stroke="${I}" stroke-width="1.4"/><circle cx="-94.6" cy="-103.6" r="2.2" fill="${I}"/><path d="M-100 -110 q7 -5 14 0" stroke="${I}" stroke-width="1.4" fill="none"/>`;
  // alın süsü
  g+=`<path d="M-104 -112 Q-90 -124 -74 -120" stroke="${sun}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  // sırt örtüsü: bordür, baklava desen, saçak
  g+=`<path d="M-38 -118 L62 -118 L68 -64 L-44 -64z" fill="${s2}" ${O}/><path d="M-41 -74 L67 -74 M-38.6 -108 L63 -108" stroke="${I}" stroke-width="1.6"/>`;
  for(let i=0;i<6;i++){const x=-28+i*17.6;g+=`<path d="M${N(x)} -91 l7 -11 l7 11 l-7 11z" fill="${sun}" stroke="${I}" stroke-width="1.2"/><circle cx="${N(x+7)}" cy="-91" r="1.8" fill="${f1}"/>`}
  for(let x=-42;x<=66;x+=6)g+=`<path d="M${x} -64 l0 8" stroke="${I}" stroke-width="1.5"/>`;
  for(let x=-34;x<=58;x+=11.5)g+=`<circle cx="${N(x)}" cy="-113" r="1.6" fill="${sun}"/>`;
  // filin boynundaki sürücü (küçük siluet, elinde tokmak) + topun düştüğü vazo
  g+=`<path d="M-66 -122 Q-66 -142 -58 -146 Q-50 -142 -48 -122z" fill="${I}"/><circle cx="-58" cy="-152" r="5.6" fill="${I}"/><path d="M-60 -140 L-78 -150 L-84 -162" stroke="${I}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-90 -160 L-79 -166" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M-64 -122 L-74 -112 M-52 -122 L-46 -110" stroke="${I}" stroke-width="3.4" stroke-linecap="round"/>`;
  g+=`<path d="M-36 -118 Q-42 -128 -34 -134 L-36 -140 L-22 -140 L-24 -134 Q-16 -128 -22 -118z" fill="${sun}" ${O}/>`;
  // taht köşkü: döşeme, korkuluk, dört direk
  g+=`<rect x="-52" y="-126" width="132" height="8" fill="${f2}" ${O}/>`;
  g+=`<path d="M-10 -126 L-10 -140 L72 -140 L72 -126" fill="${sun}" fill-opacity=".5" ${O}/>`;
  for(let x=-2;x<72;x+=8.2)g+=`<path d="M${N(x)} -126 l4 -7 l4 7 M${N(x)} -140 l4 7 l4 -7" stroke="${I}" stroke-width="1.1" fill="none"/>`;
  for(const x of [-48,70])g+=`<rect x="${x}" y="-216" width="7" height="90" fill="${s2}" ${O}/><path d="M${x-2} -134 l11 0 M${x-2} -206 l11 0 M${x} -170 l7 0" stroke="${I}" stroke-width="1.8"/>`;
  g+=`<path d="M-41 -206 Q-22 -214 -14 -216 M70 -206 Q52 -214 44 -216" stroke="${I}" stroke-width="2" fill="none"/>`;
  // kâtip figürü (küçük siluet): kalemi dakika yayını gösterir
  g+=`<path d="M22 -140 Q20 -164 32 -168 Q44 -164 46 -140z" fill="${I}"/><circle cx="32" cy="-174" r="6" fill="${I}"/><path d="M27 -180 Q32 -188 38 -180z" fill="${I}"/><path d="M30 -160 L12 -154 L2 -160" stroke="${I}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 -161 L-8 -148" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/>`;
  g+=`<path d="M-16 -144 A26 26 0 0 1 -6 -168" stroke="${I}" stroke-width="1.4" fill="none"/>`;
  for(let i=0;i<5;i++){const a=Math.PI-(.1+i*.17);g+=`<circle cx="${N(8+Math.cos(a)*26)}" cy="${N(-146-Math.sin(a)*26+2)}" r="1.3" fill="${I}"/>`}
  // iki ejderha (yılan): mil üzerinde döner, ağızları yukarıdan düşen topa açık
  const yilan=(k)=>{const T=`transform="translate(16 0) scale(${k} 1)"`;
    let e=`<g ${T}><path d="M-10 -208 C-34 -214 -46 -196 -36 -182 C-28 -170 -8 -176 -10 -160 C-12 -148 -30 -148 -32 -158" fill="none" stroke="${I}" stroke-width="9.4" stroke-linecap="round"/><path d="M-10 -208 C-34 -214 -46 -196 -36 -182 C-28 -170 -8 -176 -10 -160 C-12 -148 -30 -148 -32 -158" fill="none" stroke="${k>0?s2:f1}" stroke-width="5" stroke-linecap="round"/>`;
    e+=`<path d="M-40 -192 l-5 -3 M-37 -183 l-6 2 M-26 -175 l-2 6 M-13 -170 l5 -3 M-11 -158 l6 2" stroke="${I}" stroke-width="1.5"/>`;
    e+=`<path d="M-14 -214 L4 -220 L-4 -210 L6 -202 L-12 -201z" fill="${k>0?s2:f1}" ${O}/><circle cx="-8" cy="-211" r="1.6" fill="${I}"/><path d="M-13 -215 l-5 -6 M-9 -217 l-2 -7" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/>`;
    e+=`<circle cx="-24" cy="-178" r="3.4" fill="${sun}" stroke="${I}" stroke-width="1.6"/></g>`;return e};
  g+=`<path d="M-41 -178 L70 -178" stroke="${I}" stroke-width="2"/>`+yilan(1)+yilan(-1);
  // üst kat: kemerli balkon, yanlarından uzanan iki doğan, düşen toplar
  g+=`<rect x="-58" y="-234" width="144" height="18" fill="${f2}" ${O}/>`;
  for(let x=-50;x<76;x+=13.6)g+=`<path d="M${N(x)} -218 L${N(x)} -226 Q${N(x+4.4)} -233 ${N(x+8.8)} -226 L${N(x+8.8)} -218z" fill="${sun}" opacity=".85"/>`;
  g+=`<path d="M-62 -236 L90 -236" stroke="${I}" stroke-width="3.4" stroke-linecap="round"/>`;
  for(const k of [1,-1])g+=`<g transform="translate(14 0) scale(${k} 1)"><path d="M-62 -238 Q-70 -252 -84 -250 L-92 -244 L-84 -244 Q-80 -238 -86 -230 L-72 -232 Q-64 -232 -62 -238z" fill="${I}"/><path d="M-70 -246 L-56 -258 L-58 -240z" fill="${I}"/><circle cx="-85" cy="-247" r="1.2" fill="${sun}"/></g>`;
  g+=`<circle cx="-79" cy="-232" r="3.4" fill="${sun}" stroke="${I}" stroke-width="1.6"/><path d="M-78 -226 Q-70 -214 -56 -212" stroke="${I}" stroke-opacity=".6" stroke-width="1.2" fill="none" stroke-dasharray="2 3.4"/>`;
  // kule: saat yayı (delikli yarım daire), penceresinde oturan küçük figür
  g+=`<rect x="-24" y="-284" width="76" height="48" fill="${f1}" ${O}/><path d="M-24 -246 L52 -246 M-24 -276 L52 -276" stroke="${I}" stroke-width="1.4"/>`;
  g+=`<path d="M-12 -246 A26 26 0 0 1 40 -246z" fill="${sun}" ${O}/>`;
  for(let i=0;i<7;i++){const a=Math.PI*(i+.5)/7;g+=`<circle cx="${N(14-Math.cos(a)*19)}" cy="${N(-246-Math.sin(a)*19)}" r="2.7" fill="${i<4?I:sun}" stroke="${I}" stroke-width="1.2"/>`}
  g+=`<path d="M7 -246 Q7 -258 14 -260 Q21 -258 21 -246z" fill="${I}"/><circle cx="14" cy="-262" r="3.2" fill="${I}"/>`;
  for(let x=-18;x<50;x+=9)g+=`<circle cx="${x}" cy="-280" r="1.3" fill="${sun}"/>`;
  // süslü çatı (kubbe değil): saçaklı, içbükey çadır çatı + alem topu
  g+=`<path d="M-36 -284 L64 -284 Q40 -292 28 -308 L22 -320 L6 -320 L0 -308 Q-12 -292 -36 -284z" fill="${s2}" ${O}/>`;
  g+=`<path d="M-8 -296 Q14 -302 36 -296 M0 -308 L28 -308 M14 -320 L14 -284 M4 -318 Q0 -298 -14 -288 M24 -318 Q28 -298 42 -288" stroke="${I}" stroke-opacity=".7" stroke-width="1.3" fill="none"/>`;
  for(let x=-32;x<60;x+=8)g+=`<path d="M${x} -284 q4 7 8 0" fill="${sun}" stroke="${I}" stroke-width="1.2"/>`;
  g+=`<rect x="11" y="-328" width="6" height="8" fill="${I}"/><circle cx="14" cy="-331" r="4.4" fill="${sun}" ${O}/>`;
  // tepedeki kuş: kanat açık, kuyruk yelpaze
  g+=`<path d="M14 -336 L14 -342" stroke="${I}" stroke-width="2.2"/><path d="M-2 -350 Q4 -362 20 -356 Q30 -352 32 -342 Q20 -338 8 -342z" fill="${I}"/><path d="M-2 -350 Q-8 -362 -2 -368 Q8 -366 6 -354z" fill="${I}"/><path d="M-6 -364 L-15 -361 L-6 -359z" fill="${I}"/>`;
  g+=`<path d="M12 -354 Q20 -376 40 -378 Q34 -366 30 -352z" fill="${f1}" ${O}/><path d="M30 -346 L52 -352 L50 -344 L56 -338 L48 -336 L46 -330 L32 -340z" fill="${I}"/><circle cx="-1" cy="-363" r="1.2" fill="${sun}"/>`;
  s+=`<g transform="translate(186 377) scale(.82)">${g}</g>`;
  // şema işaretleri: kılavuz çizgileri + küçük halkalar (harf yerine)
  s+=`<g stroke="${f1}" stroke-opacity=".7" stroke-width="1" fill="none"><path d="M96 110 L152 120 M290 150 L246 172 M82 214 L128 228 M294 250 L254 246"/></g>`;
  for(const [x,y] of [[92,110],[294,150],[78,214],[298,250]])s+=`<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="${f1}" stroke-opacity=".8" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="1.2" fill="${f1}"/>`;
  s+=`</g>`;
  return s;
},

"concorde-ilk-yolcu-ucusu-1976":(P,r)=>{
  /* Sitede başlık ~2.3:1 kırpılır, "1976" sağ altta x≈320'den başlar: öndeki uçak x 120–480, y 70–265; güneş sol üstte (kış öğlesi);
     uzaktaki ikinci uçak sağ üstte; sağ alt yalnız boş pist. Logo/yazı yok, gövde düz beyaz. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ch"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset=".3" stop-color="${sun}" stop-opacity=".24"/><stop offset=".7" stop-color="${sun}" stop-opacity=".06"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset="1" stop-color="${sun}" stop-opacity=".22"/></linearGradient>`;
  s+=`<linearGradient id="${uid}cy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}" stop-opacity=".9"/><stop offset="1" stop-color="${I}" stop-opacity=".9"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ca" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity="1"/><stop offset=".35" stop-color="${sun}" stop-opacity=".7"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ci" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset=".22" stop-color="${sun}" stop-opacity=".4"/><stop offset=".6" stop-color="${sun}" stop-opacity=".18"/><stop offset="1" stop-color="${sun}" stop-opacity=".05"/></linearGradient>`;
  s+=`<linearGradient id="${uid}cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}"/><stop offset=".55" stop-color="${sun}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs>`;
  const UFUK=300;
  // --- Ocak öğlesi (kalkış 11.40): yıldız yok, aydınlık gök; güneş alçak ama ufkun belirgin üstünde ---
  s+=`<rect width="800" height="${UFUK}" fill="${s2}" opacity=".5"/><rect width="800" height="${UFUK}" fill="${sun}" opacity=".07"/>`;
  s+=`<rect y="150" width="800" height="${UFUK-150}" fill="url(#${uid}cu)"/>`;
  s+=`<circle cx="76" cy="122" r="210" fill="url(#${uid}ch)"/><circle cx="76" cy="122" r="22" fill="${sun}" opacity=".96"/><circle cx="76" cy="122" r="31" fill="none" stroke="${sun}" stroke-opacity=".25" stroke-width="1.4"/>`;
  // ince bulut şeritleri
  for(const [x,y,w,h,o,c] of [[150,246,170,5,.4,f1],[372,284,120,3,.4,f1],[262,272,90,2.4,.3,f1],[610,236,190,5,.3,f1],[520,286,260,3,.26,f1],[250,84,190,6,.16,f2],[640,58,170,7,.2,f2],[60,176,130,4,.14,sun],[470,196,150,3,.14,sun],[700,180,120,3,.12,sun]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${o}"/>`;

  // --- ufuk: terminal, hangarlar, kontrol kulesi (solda), sağda alçak ağaç çizgisi ---
  let u=`M-10 ${UFUK+2} L-10 ${UFUK-10} L24 ${UFUK-10} L24 ${UFUK-22} L96 ${UFUK-22} L96 ${UFUK-12} L128 ${UFUK-12} Q150 ${UFUK-34} 172 ${UFUK-12} L182 ${UFUK-12} Q206 ${UFUK-32} 230 ${UFUK-12} L262 ${UFUK-12} L262 ${UFUK-6} L330 ${UFUK-6}`;
  for(let x=330;x<=810;x+=16)u+=` L${x} ${N(UFUK-3-r()*4)}`;
  s+=`<path d="${u} L810 ${UFUK+2}z" fill="${I}" opacity=".88"/>`;
  s+=`<path d="M52 ${UFUK-22} L55 ${UFUK-52} L47 ${UFUK-58} L47 ${UFUK-66} L71 ${UFUK-66} L71 ${UFUK-58} L63 ${UFUK-52} L66 ${UFUK-22}z" fill="${I}"/><rect x="49" y="${UFUK-64}" width="20" height="4" fill="${sun}" opacity=".85"/><path d="M59 ${UFUK-66} L59 ${UFUK-80}" stroke="${I}" stroke-width="1.6"/><circle cx="59" cy="${UFUK-81}" r="1.8" fill="${sun}"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${28+i*7.4}" y="${UFUK-18}" width="3.4" height="2.6" fill="${sun}" opacity="${(.35+r()*.5).toFixed(2)}"/>`;
  s+=`<path d="M128 ${UFUK-12} Q150 ${UFUK-34} 172 ${UFUK-12} M182 ${UFUK-12} Q206 ${UFUK-32} 230 ${UFUK-12}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`;

  // --- pist: yandan görünen uzun şerit, kenar ve orta hat ışıkları ---
  s+=`<rect y="${UFUK}" width="800" height="90" fill="${f2}"/><rect y="${UFUK}" width="800" height="90" fill="url(#${uid}cy)"/>`;
  s+=`<path d="M-10 318 L810 314 L810 344 L-10 352z" fill="${I}" opacity=".6"/>`;
  s+=`<path d="M-10 318 L810 314" stroke="${sun}" stroke-opacity=".22" stroke-width="1"/><path d="M-10 352 L810 344" stroke="${sun}" stroke-opacity=".16" stroke-width="1.2"/>`;
  for(let x=6;x<800;x+=22){const t=x/800,sak=x>310?.34:1;
    s+=`<circle cx="${x}" cy="${N(318-t*4)}" r="1.5" fill="${sun}" opacity="${(.8*sak).toFixed(2)}"/>`;
    s+=`<circle cx="${x+9}" cy="${N(352-t*8)}" r="2.3" fill="${sun}" opacity="${(.92*sak).toFixed(2)}"/><circle cx="${x+9}" cy="${N(352-t*8)}" r="6" fill="${sun}" opacity="${(.13*sak).toFixed(2)}"/>`}
  for(let x=14;x<800;x+=46)s+=`<rect x="${x}" y="${N(333.4-x/800*6)}" width="22" height="2" rx="1" fill="${sun}" opacity="${x>310?.14:.42}"/>`;
  // ıslak pistte güneş ve lastik izleri
  for(let i=0;i<8;i++)s+=`<rect x="${N(48+r()*40)}" y="${N(304+i*5.6)}" width="${N(22+r()*44)}" height="1.4" rx=".7" fill="${sun}" opacity="${(.34-i*.035).toFixed(2)}"/>`;
  s+=`<path d="M-10 336 Q90 334 196 331" stroke="${I}" stroke-opacity=".7" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-10 341 Q90 339 190 336" stroke="${I}" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  // --- Concorde: yandan siluet (burun +x), eğik burun, delta kanat, dört motor ---
  const ucak=(ayr)=>{let g="";
    // art yakıcı alevleri
    g+=`<path d="M-106 30 L-268 50 L-106 38z" fill="url(#${uid}ca)"/><path d="M-108 38 L-250 62 L-108 47z" fill="url(#${uid}ca)" opacity=".85"/>`;
    if(ayr)for(let i=0;i<5;i++)g+=`<ellipse cx="${-120-i*17}" cy="${N(36.4+i*2.3)}" rx="${N(5.6-i*.7)}" ry="${N(3.4-i*.4)}" fill="#fff" opacity="${(.85-i*.15).toFixed(2)}"/>`;
    // dikey kuyruk
    g+=`<path d="M-146 -6 L-128 -50 L-100 -50 L-62 -8z" fill="url(#${uid}cg)"/><path d="M-146 -6 L-128 -50 L-100 -50 L-62 -8" stroke="${I}" stroke-width="2" fill="none" stroke-linejoin="round"/>`;
    if(ayr)g+=`<path d="M-121 -40 L-92 -40 M-134 -22 L-76 -22" stroke="${I}" stroke-opacity=".35" stroke-width="1.2"/>`;
    // uzak kanat (gövdenin ardında ince şerit)
    g+=`<path d="M46 -6 Q-30 -14 -112 -18 L-120 -7z" fill="${f1}"/>`;
    // iniş takımları (henüz açık)
    if(ayr){g+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M-30 26 L-38 62 M-30 30 L-52 44" stroke-width="3.4"/><path d="M72 4 L70 36" stroke-width="2.6"/><path d="M-48 63 L-28 61" stroke-width="2.4"/></g>`;
      g+=`<g fill="${I}"><circle cx="-48" cy="63" r="6"/><circle cx="-28" cy="61" r="6"/><circle cx="70" cy="38" r="4.6"/></g><g fill="${sun}" opacity=".55"><circle cx="-48" cy="63" r="2"/><circle cx="-28" cy="61" r="2"/><circle cx="70" cy="38" r="1.6"/></g>`}
    // gövde: iğne gibi ince, burun aşağı eğik
    const GV=`M-158 -1 L-128 -8 L78 -9 Q104 -9 122 -2 Q146 9 168 20 Q140 15 114 9 L-116 6z`;
    g+=`<path d="${GV}" fill="url(#${uid}cg)"/><path d="${GV}" fill="none" stroke="${I}" stroke-width="2" stroke-linejoin="round"/>`;
    // yakın kanat: geriye yatık ince delta, alttan görünüyor (ucu izleyene dönük)
    const KN=`M90 3 Q24 7 -58 32 L-102 57 L-116 54 L-130 5z`;
    g+=`<path d="${KN}" fill="${s2}"/><path d="${KN}" fill="${I}" opacity=".3"/><path d="M-130 5 L-116 54 L-102 57 L-96 30 L-110 6z" fill="${I}" opacity=".22"/>`;
    if(ayr)g+=`<path d="M40 7 L-118 30 M-10 12 L-110 44" stroke="${I}" stroke-opacity=".25" stroke-width="1.1"/>`;
    g+=`<path d="M90 3 Q24 7 -58 32 L-102 57" stroke="${sun}" stroke-opacity=".9" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="${KN}" fill="none" stroke="${I}" stroke-width="1.6" stroke-linejoin="round"/>`;
    // motor yuvası (kanat altında köşeli kutu), hava alığı ve lüleler
    g+=`<path d="M-24 17 L-104 27 L-106 46 L-34 31z" fill="${I}"/><path d="M-24 17 L-34 31" stroke="${sun}" stroke-opacity=".8" stroke-width="1.8" stroke-linecap="round"/><path d="M-32 24 L-104 36" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/>`;
    g+=`<path d="M-104 28 L-111 29 L-112 37 L-105 36z M-105 37.6 L-112 38.6 L-113 47 L-106 46z" fill="${sun}"/>`;
    if(ayr){
      // burun eklemi, kokpit camı, yolcu pencereleri, kapılar
      g+=`<path d="M108 -6 L112 9" stroke="${I}" stroke-opacity=".6" stroke-width="1.4"/><path d="M84 -7 L102 -6 L110 -2 L86 -2z" fill="${I}"/><path d="M86 -6 L100 -5" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>`;
      for(let x=-104;x<=70;x+=7)if(x!==-6&&x!==50)g+=`<rect x="${x}" y="-4.6" width="2.6" height="2.4" rx=".6" fill="${I}" opacity=".8"/>`;
      g+=`<path d="M-4 -7 L-4 3 M52 -7 L52 2" stroke="${I}" stroke-opacity=".5" stroke-width="1.2"/>`;
      g+=`<path d="M-124 -7 L76 -8 Q102 -8 120 -1" stroke="#fff" stroke-opacity=".7" stroke-width="1.3" fill="none"/>`;
      g+=`<path d="M168 20 L180 26" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/>`}
    return g};

  // --- uzaktaki ikinci Concorde (sağ üstte, ters yöne tırmanıyor) + ince izi ---
  s+=`<path d="M800 262 Q742 246 688 166" stroke="${sun}" stroke-opacity=".3" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M800 262 Q742 246 688 166" stroke="${sun}" stroke-opacity=".1" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s+=`<g transform="translate(662 128) scale(-.3 .3) rotate(-24)" opacity=".92">${ucak(0)}</g>`;
  s+=`<circle cx="694" cy="150" r="18" fill="url(#${uid}ch)"/>`;

  // --- öndeki Concorde: pistten kopmuş, öne-yukarı tırmanıyor; arkasında uzun iz ---
  const CX=306,CY=152,A=-17,K=1.12,q=A*Math.PI/180,W=(x,y)=>[CX+K*(x*Math.cos(q)-y*Math.sin(q)),CY+K*(x*Math.sin(q)+y*Math.cos(q))];
  const [ex,ey]=W(-196,46);
  s+=`<path d="M${N(ex)} ${N(ey-7)} Q${N(ex-70)} ${N(ey+30)} -20 304 L-20 338 Q${N(ex-50)} ${N(ey+62)} ${N(ex)} ${N(ey+9)}z" fill="url(#${uid}ci)"/>`;
  for(let i=0;i<12;i++){const t=i/11,x=ex-t*(ex+16),y=ey+4+Math.sin(t*1.7)*74+t*8;s+=`<ellipse cx="${N(x+r()*8)}" cy="${N(y+r()*6)}" rx="${N(12+t*22+r()*5)}" ry="${N(5+t*11+r()*3)}" fill="${sun}" opacity="${(.13-t*.07).toFixed(2)}"/>`}
  s+=`<circle cx="${N(ex+40)}" cy="${N(ey-10)}" r="74" fill="url(#${uid}ch)" opacity=".8"/>`;
  s+=`<g transform="translate(${CX} ${CY}) rotate(${A}) scale(${K})">${ucak(1)}</g>`;
  // seyir ışığı
  const [bx,by]=W(-109,57);s+=`<circle cx="${N(bx)}" cy="${N(by)}" r="7" fill="${sun}" opacity=".25"/><circle cx="${N(bx)}" cy="${N(by)}" r="2.2" fill="#fff" opacity=".9"/>`;

  // --- pist kenarında izleyenler: tel çit ardında küçük siluetler ---
  s+=`<ellipse cx="130" cy="374" rx="210" ry="15" fill="${sun}" opacity=".1"/><path d="M-10 366 L300 362" stroke="${I}" stroke-width="1.6"/>`;
  for(let x=4;x<300;x+=26)s+=`<path d="M${x} ${N(384)} L${x} ${N(363-x*.012)}" stroke="${I}" stroke-width="1.8"/>`;
  for(const [x,h,kol] of [[36,20,1],[58,17,0],[74,22,0],[118,19,1],[136,15,0],[204,20,0],[222,18,1]]){
    s+=`<path d="M${x-h*.2} 386 L${x-h*.16} ${N(386-h)} Q${x} ${N(382-h*1.16)} ${N(x+h*.16)} ${N(386-h)} L${N(x+h*.2)} 386z" fill="${I}" stroke="${sun}" stroke-opacity=".2" stroke-width=".8"/><circle cx="${x}" cy="${N(382-h*1.2)}" r="${N(h*.17)}" fill="${I}" stroke="${sun}" stroke-opacity=".2" stroke-width=".8"/>`;
    if(kol)s+=`<path d="M${N(x+h*.1)} ${N(386-h*.92)} L${N(x+h*.5)} ${N(386-h*1.5)}" stroke="${I}" stroke-width="${N(h*.13)}" stroke-linecap="round"/>`}
  return s;
},

"marconi-atlantik-sinyali-1901":(P,r)=>{
  /* 12 Aralık 1901, Signal Hill (Newfoundland). Sitede başlık ~2.3:1 kırpılır, "1901" sağ altta x≈320'den başlar:
     tepe + bina x 0–330, uçurtma ve üç nokta üstte (y<215); sağ alt yalnız deniz.
     Alım gündüz yapıldı: gece değil, kapalı fırtınalı öğle göğü. Kişi yok denecek kadar küçük, portre yok. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}mg"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".4" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}md" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}" stop-opacity=".6"/><stop offset=".45" stop-color="${f2}" stop-opacity=".25"/><stop offset="1" stop-color="${I}" stop-opacity=".8"/></linearGradient><linearGradient id="${uid}mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset=".8" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity=".12"/></linearGradient><linearGradient id="${uid}mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".55"/><stop offset=".6" stop-color="${I}" stop-opacity=".34"/><stop offset="1" stop-color="${I}" stop-opacity="0"/></linearGradient><linearGradient id="${uid}mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${I}"/></linearGradient></defs>`;
  // kapalı gök: yıldızları örten koyu katman + rüzgârın sürüklediği bulut şeritleri
  s+=`<rect width="800" height="252" fill="url(#${uid}mk)"/>`;
  for(let i=0;i<11;i++){const x=r()*860-30,y=40+r()*120,w=110+r()*180;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(w)}" ry="${N(9+r()*13)}" fill="${i%3?f2:f1}" opacity="${(.3+r()*.28).toFixed(2)}" transform="rotate(-4 ${N(x)} ${N(y)})"/>`}
  // doğu ufkunda bulutların aralandığı soluk ışık: sinyal o yönden gelir
  s+=`<circle cx="790" cy="232" r="250" fill="url(#${uid}mg)"/><rect y="160" width="800" height="94" fill="url(#${uid}mu)"/>`;
  s+=`<ellipse cx="700" cy="214" rx="150" ry="6" fill="${f1}" opacity=".7"/><ellipse cx="560" cy="226" rx="110" ry="4.5" fill="${f1}" opacity=".5"/>`;
  // ufkun ötesinden yayılan dalga halkaları (çok silik)
  for(let i=0;i<4;i++)s+=`<path d="M${N(800-70-i*44)} 252 A${N(70+i*44)} ${N(70+i*44)} 0 0 1 800 ${N(252-70-i*44)}" fill="none" stroke="${sun}" stroke-opacity="${(.2-i*.04).toFixed(2)}" stroke-width="1.3" stroke-dasharray="${2+i} ${5+i*2}"/>`;
  // --- fırtınalı Atlantik ---
  s+=`<rect y="252" width="800" height="150" fill="${f2}"/><rect y="252" width="800" height="150" fill="url(#${uid}md)"/><rect y="251" width="800" height="1.6" fill="${sun}" opacity=".3"/>`;
  for(let i=0;i<10;i++){const y=260+i*12.5+r()*4,a=3.5+i*.9,o=r()*160;let d=`M${N(-40-o)} ${N(y)}`;
    for(let x=-40-o;x<830;x+=96+i*12)d+=` q${N(24+i*3)} ${N(-a)} ${N(48+i*6)} 0 t${N(48+i*6)} 0`;
    s+=`<path d="${d}" fill="none" stroke="${sun}" stroke-opacity="${(.08+i*.011).toFixed(3)}" stroke-width="${N(1.1+i*.14)}"/>`}
  // köpüklü dalga tepeleri
  for(let i=0;i<34;i++){const y=262+r()*118,x=250+r()*560,w=8+r()*26+(y-262)*.1;s+=`<path d="M${N(x)} ${N(y)} q${N(w*.5)} ${N(-2.2-(y-262)*.02)} ${N(w)} 0" fill="none" stroke="#fff" stroke-opacity="${(.08+r()*.14).toFixed(2)}" stroke-width="${N(1+r()*.9)}" stroke-linecap="round"/>`}
  for(const [x,y,w] of [[420,282,70],[540,268,50],[660,276,56],[470,318,90]])s+=`<path d="M${x} ${y} q${N(w*.3)} ${N(-w*.16)} ${N(w*.55)} ${N(-w*.04)} q${N(w*.2)} ${N(w*.08)} ${N(w*.45)} ${N(w*.04)}z" fill="${I}" opacity=".35"/><path d="M${x} ${y} q${N(w*.3)} ${N(-w*.16)} ${N(w*.55)} ${N(-w*.04)}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.5" stroke-linecap="round"/>`;
  // --- üç nokta: okyanusun üstünden kavisle uçurtmaya gelen Mors "S" ---
  const KX=452,KY=96, B=t=>[(1-t)*(1-t)*800+2*(1-t)*t*640+t*t*KX,(1-t)*(1-t)*214+2*(1-t)*t*88+t*t*KY];
  s+=`<path d="M800 214 Q640 88 ${KX} ${KY}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.3" stroke-dasharray="2 9" stroke-linecap="round"/>`;
  [.3,.45,.6].forEach((t,i)=>{const [x,y]=B(t);s+=`<circle cx="${N(x)}" cy="${N(y)}" r="20" fill="url(#${uid}mg)"/><circle cx="${N(x)}" cy="${N(y)}" r="${N(6.4-i*.5)}" fill="${sun}" opacity=".95"/><circle cx="${N(x)}" cy="${N(y)}" r="${N(11-i)}" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="1.1"/>`});
  // rüzgâr çizgileri (soldan sağa, ıslak ve sert)
  for(let i=0;i<16;i++){const x=r()*760,y=60+r()*170,w=30+r()*70;s+=`<path d="M${N(x)} ${N(y)} q${N(w*.5)} ${N(-3-r()*3)} ${N(w)} ${N(-1)}" fill="none" stroke="#fff" stroke-opacity="${(.05+r()*.07).toFixed(2)}" stroke-width="1" stroke-linecap="round"/>`}
  // --- anten teli: binanın yanındaki direkten uçurtmaya, rüzgârla bel vermiş ---
  s+=`<path d="M236 199 Q372 196 ${KX-3} ${KY+15}" fill="none" stroke="${sun}" stroke-opacity=".8" stroke-width="1.3"/><path d="M236 199 Q372 196 ${KX-3} ${KY+15}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>`;
  // uçurtma: altıgen "Levitor" tipi, rüzgâra yatmış; kuyruk şeridi savruluyor
  s+=`<g transform="translate(${KX} ${KY}) rotate(24)"><path d="M0 -27 L21 -13 L21 11 L0 25 L-21 11 L-21 -13z" fill="${sun}" opacity=".9"/><path d="M0 -27 L21 -13 L21 11 L0 25z" fill="${s2}" opacity=".3"/><path d="M0 -27 L0 25 M-21 -13 L21 11 M21 -13 L-21 11" stroke="${I}" stroke-opacity=".7" stroke-width="1.3"/><path d="M0 -27 L21 -13 L21 11 L0 25 L-21 11 L-21 -13z" fill="none" stroke="${I}" stroke-opacity=".6" stroke-width="1.2"/></g>`;
  s+=`<path d="M${KX+8} ${KY+24} q14 12 28 4 t26 6 t24 -2" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/><path d="M${KX+30} ${KY+29} l5 -6 l3 8z M${KX+58} ${KY+33} l5 -6 l3 8z" fill="${sun}" opacity=".7"/>`;
  // martılar
  for(const [x,y,k] of [[318,150,1],[352,166,.7],[560,186,.6]])s+=`<path d="M${x-8*k} ${y} q${4*k} ${-5*k} ${8*k} 0 q${4*k} ${-5*k} ${8*k} 0" fill="none" stroke="${I}" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/>`;
  // --- Signal Hill: kayalık burun, denize dik iner ---
  s+=`<path d="M-10 226 L18 212 L40 216 L60 205 L84 214 L96 226 L104 240 L-10 250z" fill="${f2}" opacity=".85"/><path d="M-10 226 L18 212 L40 216 L60 205 L84 214" fill="none" stroke="${sun}" stroke-opacity=".18" stroke-width="1.2"/>`;
  s+=`<path d="M-10 286 L24 258 L58 247 L92 239 L128 236 L250 235 L270 238 L284 250 L290 268 L302 280 L306 300 L320 314 L324 338 L340 356 L346 392 L-10 392z" fill="url(#${uid}mt)"/>`;
  s+=`<path d="M-10 286 L24 258 L58 247 L92 239 L128 236 L250 235 L270 238 L284 250" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.5"/>`;
  // kaya katmanları ve yarıklar
  s+=`<g stroke="${I}" stroke-opacity=".55" stroke-width="1.3" fill="none"><path d="M270 240 L262 262 L274 284 L268 312 L286 340 L280 372"/><path d="M226 238 L220 266 L234 296 L226 330 L240 360"/><path d="M168 240 L176 270 L164 304 L176 344"/><path d="M104 242 L96 276 L110 316 L100 360"/><path d="M44 254 L52 292 L40 334"/><path d="M290 268 L262 262 M302 280 L274 284 M306 300 L268 312 M320 314 L286 340 M234 296 L164 304 M226 330 L176 344 M110 316 L40 334"/></g>`;
  s+=`<g fill="${sun}" opacity=".1"><path d="M250 235 L270 238 L262 262 L220 266 L226 238z"/><path d="M284 250 L290 268 L262 262z"/><path d="M302 280 L306 300 L268 312 L274 284z"/><path d="M128 236 L168 240 L176 270 L96 276 L104 242z"/></g>`;
  // tepede rüzgârla yatmış otlar ve taşlar
  for(let i=0;i<30;i++){const x=6+r()*268,y=(x<128?286-(x+10)*.37:236)+2+r()*3;s+=`<path d="M${N(x)} ${N(y)} q${N(2+r()*2)} ${N(-5-r()*4)} ${N(7+r()*5)} ${N(-6-r()*3)}" fill="none" stroke="${sun}" stroke-opacity="${(.2+r()*.25).toFixed(2)}" stroke-width="1"/>`}
  s+=`<g fill="${I}"><ellipse cx="74" cy="246" rx="9" ry="4"/><ellipse cx="262" cy="237" rx="7" ry="3.4"/><ellipse cx="28" cy="259" rx="6" ry="3"/></g>`;
  s+=`<path d="M125 238 Q104 262 60 284 Q30 300 -10 318 L-10 334 Q40 312 74 294 Q118 268 133 238z" fill="${sun}" opacity=".1"/>`;
  for(let i=0;i<7;i++){const x=4+i*17,y=268-i*4.6+(i>4?(i-4)*1.5:0);s+=`<path d="M${N(x)} ${N(y)} l${N(-1+r()*2)} -9" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`}
  s+=`<path d="M4 262 L21 258 L38 253 L55 248 L72 244 L89 241 L106 239" fill="none" stroke="${I}" stroke-opacity=".8" stroke-width="1"/>`;
  s+=`<path d="M-10 392 L-10 340 L20 330 L48 346 L80 340 L112 362 L150 366 L176 392z" fill="${I}" opacity=".75"/><path d="M-10 340 L20 330 L48 346 L80 340 L112 362 L150 366" fill="none" stroke="${sun}" stroke-opacity=".22" stroke-width="1.2"/>`;
  // --- bina: alçak taş duvar, ahşap çatı, baca; içeride ışık yanıyor ---
  s+=`<circle cx="166" cy="219" r="52" fill="url(#${uid}mg)"/>`;
  s+=`<path d="M108 237 L108 208 L204 208 L204 237z" fill="${I}"/><path d="M100 209 L118 188 L196 188 L212 209z" fill="${f2}"/><path d="M100 209 L118 188 L196 188 L212 209" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3"/>`;
  s+=`<path d="M126 190 L112 207 M140 189 L130 208 M156 189 L150 208 M172 189 L170 208 M186 189 L190 208" stroke="${I}" stroke-opacity=".6" stroke-width="1"/>`;
  s+=`<rect x="176" y="176" width="10" height="14" fill="${I}"/><rect x="174" y="174" width="14" height="3" fill="${I}"/>`;
  // taş sıraları
  s+=`<g stroke="${f1}" stroke-opacity=".8" stroke-width=".9"><path d="M108 216 L204 216 M108 224 L204 224 M108 231 L204 231"/><path d="M120 208 l0 8 M138 216 l0 8 M126 224 l0 7 M196 208 l0 8 M190 216 l0 8 M198 224 l0 7 M114 231 l0 6 M184 231 l0 6"/></g>`;
  // ışıklı pencere (alıcı masası orada), ikinci küçük pencere, kapı
  s+=`<rect x="150" y="212" width="24" height="17" fill="${sun}"/><path d="M162 212 l0 17 M150 220.5 l24 0" stroke="${I}" stroke-width="1.6"/><rect x="148.500" y="210.500" width="27" height="20" fill="none" stroke="${I}" stroke-width="1.6"/>`;
  s+=`<rect x="186" y="214" width="9" height="9" fill="${sun}" opacity=".6"/><rect x="118" y="215" width="14" height="22" fill="${f2}"/><path d="M118 215 l14 0" stroke="${sun}" stroke-opacity=".4" stroke-width="1"/>`;
  // pencereden yere düşen ışık
  s+=`<path d="M150 238 L174 238 L196 252 L136 252z" fill="${sun}" opacity=".16"/>`;
  // baca dumanı: rüzgâr sağa yatırıyor
  for(let i=0;i<7;i++)s+=`<ellipse cx="${N(186+i*13+r()*4)}" cy="${N(170-i*2.6-r()*3)}" rx="${N(7+i*2.6)}" ry="${N(4+i*1.1)}" fill="${I}" opacity="${(.42-i*.05).toFixed(2)}"/>`;
  // anten direği + gergi telleri; tel pencereye iner
  s+=`<path d="M236 236 L236 196" stroke="${I}" stroke-width="3.2" stroke-linecap="round"/><path d="M236 202 L252 236 M236 202 L222 236" stroke="${I}" stroke-opacity=".7" stroke-width="1"/><circle cx="236" cy="199" r="2.6" fill="${sun}"/><path d="M236 199 Q214 214 176 214" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="1.1"/>`;
  // teli tutan iki küçük siluet (yardımcılar), rüzgâra karşı eğilmiş
  s+=ozKisi(256,237.500,21,I,-4)+ozKisi(273,240,19,I,-3);
  s+=`<path d="M253 222 L238 205" stroke="${I}" stroke-width="1.3" stroke-linecap="round"/>`;
  // yedek uçurtma yere yatırılmış, makara
  s+=`<path d="M212 236 l10 -9 l12 3 l-6 6z" fill="${sun}" opacity=".5"/><circle cx="92" cy="236" r="4" fill="${I}"/><rect x="86" y="236" width="12" height="3" fill="${I}"/>`;
  // --- kayalığın dibinde kırılan dalgalar ---
  s+=`<g fill="${I}"><path d="M338 372 l10 -16 l12 4 l8 14z"/><path d="M372 380 l8 -9 l10 3 l5 8z"/></g>`;
  s+=`<path d="M300 300 q10 -8 20 2 q14 4 16 22 q14 6 22 26 q20 2 40 22 l-60 0 q-6 -16 -18 -22 q-2 -18 -14 -24 q-2 -14 -12 -18z" fill="#fff" opacity=".2"/>`;
  for(const [x,y,q] of [[312,292,9],[336,316,11],[358,346,12]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="#fff" opacity=".13"/><circle cx="${x+5}" cy="${y-6}" r="${N(q*.6)}" fill="#fff" opacity=".16"/><circle cx="${x-4}" cy="${y-9}" r="${N(q*.4)}" fill="#fff" opacity=".2"/>`;
  s+=`<path d="M346 376 q26 -8 52 -2 q22 4 40 0 M330 352 q18 -6 34 0" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round"/>`;
  for(let i=0;i<30;i++){const x=298+r()*84,y=262+(x-298)*.9+r()*40-14;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.7+r()*1.5)}" fill="#fff" opacity="${(.2+r()*.4).toFixed(2)}"/>`}
  // ufuk sisi: tepenin ardından geçer, sağ altı sakin tutar
  for(const [x,y,w,h,o] of [[520,250,260,7,.14],[700,262,180,5,.09],[400,244,120,5,.1]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${sun}" opacity="${o}"/>`;
  return s;
},

/* ============ STOCKHOLM, 10 ARALIK 1901 — İLK NOBEL TÖRENİ ============ */
"ilk-nobel-toreni-1901":(P,r)=>{
  /* Sitede başlık ~2.3:1 kırpılır, "1901" sağ altta x≈320'den başlar: akademi binası x 44–436, y 120–290;
     madalya sağ üstte gökte (y<200); sağ alt yalnız koyun durgun suyu. Portre, yazı, amblem yok: madalyanın yüzü boş. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ng"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".4" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}nw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}" stop-opacity=".5"/><stop offset=".45" stop-color="${f2}" stop-opacity=".25"/><stop offset="1" stop-color="${I}" stop-opacity=".8"/></linearGradient><linearGradient id="${uid}nf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${f1}"/></linearGradient></defs>`;
  // kış gecesi: koyu gök, alçak kar bulutları
  s+=`<rect width="800" height="274" fill="${I}" opacity=".38"/>`;
  for(let i=0;i<8;i++){const x=r()*800,y=24+r()*80,w=110+r()*160;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(w)}" ry="${N(10+r()*12)}" fill="${i%3?f2:f1}" opacity="${(.22+r()*.2).toFixed(2)}"/>`}
  // --- gökte ay gibi asılı boş madalya, defne çelengiyle ---
  const MX=626,MY=128,MR=34,WR=53;
  s+=`<circle cx="${MX}" cy="${MY}" r="170" fill="url(#${uid}ng)"/>`;
  let yap="",sap="";
  for(const k of [-1,1]){
    sap+=`M${N(MX+k*WR*Math.sin(.2))} ${N(MY+WR*Math.cos(.2))} A${WR} ${WR} 0 0 ${k>0?0:1} ${N(MX+k*WR*Math.sin(2.72))} ${N(MY+WR*Math.cos(2.72))} `;
    for(let i=0;i<11;i++){const th=.3+i*.235,x=MX+k*WR*Math.sin(th),y=MY+WR*Math.cos(th),a=-k*th*180/Math.PI+(k<0?180:0),b=7.5+(i<8?i*.5:(10-i)*1.6);
      for(const e of [-1,1])yap+=`<path transform="translate(${N(x)} ${N(y)}) rotate(${N(a+e*k*34)})" d="M0 0 Q${N(b*.45)} ${N(-b*.42)} ${N(b*1.35)} 0 Q${N(b*.45)} ${N(b*.42)} 0 0z" opacity="${e*k>0?.78:.56}"/>`}
    yap+=`<path transform="translate(${N(MX+k*WR*Math.sin(2.76))} ${N(MY+WR*Math.cos(2.76))}) rotate(${N(-k*158+(k<0?180:0))})" d="M0 0 Q4 -3.4 11 0 Q4 3.4 0 0z" opacity=".7"/>`}
  s+=`<path d="${sap}" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.4"/><g fill="${sun}">${yap}</g>`;
  // çelengin altındaki bağ
  s+=`<g fill="${sun}" opacity=".8"><path d="M${MX} ${MY+WR+1} l-11 -5 q-3 5 0 10z M${MX} ${MY+WR+1} l11 -5 q3 5 0 10z"/><path d="M${MX-1} ${MY+WR+2} l-6 13 l4 -2 l2 4 l3 -14z M${MX+1} ${MY+WR+2} l6 13 l-4 -2 l-2 4 l-3 -14z" opacity=".75"/><circle cx="${MX}" cy="${MY+WR+1}" r="2.6"/></g>`;
  // madalyanın kendisi: yüzsüz, yazısız düz disk
  s+=`<circle cx="${MX}" cy="${MY}" r="${MR}" fill="${sun}" opacity=".92"/><circle cx="${MX}" cy="${MY}" r="${MR-1.2}" fill="none" stroke="${f1}" stroke-opacity=".5" stroke-width="1.6"/><circle cx="${MX}" cy="${MY}" r="${MR-6}" fill="none" stroke="${s2}" stroke-opacity=".5" stroke-width="1"/>`;
  s+=`<path d="M${MX-21} ${MY-10} A24 24 0 0 1 ${MX+4} ${MY-23}" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M${MX+22} ${MY+6} A23 23 0 0 1 ${MX+2} ${MY+23}" stroke="${s2}" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  // karşı kıyı (Blasieholmen yönü): alçak karanlık damlar, tek tük ışık
  let ky=`M470 274`;const KD=[[470,262],[494,262],[494,255],[530,255],[530,260],[556,260],[556,250],[566,244],[576,250],[576,258],[620,258],[620,252],[664,252],[664,261],[700,261],[700,254],[742,254],[742,259],[776,259],[776,256],[800,256]];
  for(const [x,y] of KD)ky+=` L${x} ${y}`;
  s+=`<path d="${ky} L800 274z" fill="${I}" opacity=".78"/><path d="M494 255 L530 255 M556 250 L566 244 L576 250 M620 252 L664 252 M700 254 L742 254" stroke="${sun}" stroke-opacity=".35" stroke-width="1.1" fill="none"/>`;
  for(let i=0;i<22;i++){const x=480+r()*312,y=261+r()*9;s+=`<rect x="${N(x)}" y="${N(y)}" width="1.6" height="2" fill="${sun}" opacity="${(.35+r()*.45).toFixed(2)}"/>`}
  // --- Nybroviken: durgun, koyu su ---
  s+=`<rect y="273" width="800" height="113" fill="${f2}"/><rect y="273" width="800" height="113" fill="url(#${uid}nw)"/>`;
  for(let i=0;i<30;i++){const y=280+r()*100,x=r()*800,w=10+r()*30;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="1.1" rx=".5" fill="#fff" opacity="${(.03+r()*.06).toFixed(2)}"/>`}
  // madalya-ayın sudaki kısa izi (ufka yakın)
  for(let i=0;i<5;i++)s+=`<rect x="${N(MX-16+r()*14)}" y="${N(275+i*2.6)}" width="${N(14+r()*20)}" height="1.2" rx=".6" fill="${sun}" opacity="${(.3-i*.05).toFixed(2)}"/>`;
  // --- Müzik Akademisi binası ---
  const BX=44,BW=392,BT=168,BY=274,CX=BX+BW/2,CL=180,CR=300,CT=150;
  s+=`<circle cx="${CX}" cy="226" r="230" fill="url(#${uid}ng)" opacity=".6"/>`;
  // bacalar
  for(const x of [92,150,326,388])s+=`<rect x="${x}" y="142" width="9" height="16" fill="${I}"/><rect x="${x-1.5}" y="140" width="12" height="2.6" rx="1.2" fill="${sun}" opacity=".8"/>`;
  for(const [x,k] of [[96,1],[330,-1],[392,1]])s+=`<path d="M${x} 139 q${-6*k} -12 ${3*k} -22 q${9*k} -11 ${-2*k} -24 q${-8*k} -10 ${4*k} -22" stroke="${sun}" stroke-opacity=".13" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x+k} 139 q${-5*k} -10 ${3*k} -19 q${7*k} -9 ${-1*k} -19" stroke="${sun}" stroke-opacity=".12" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
  // sol kenarda komşu ev (karanlık, tek tük ışık)
  s+=`<path d="M0 204 L30 204 L30 274 L0 274z" fill="${I}" opacity=".85"/><path d="M0 204 L31 204" stroke="${sun}" stroke-opacity=".7" stroke-width="2.6" stroke-linecap="round"/><rect x="6" y="216" width="6" height="10" fill="${sun}" opacity=".5"/><rect x="18" y="236" width="6" height="10" fill="${sun}" opacity=".32"/><rect x="6" y="254" width="6" height="10" fill="${f1}"/>`;
  // çatı + saçak
  s+=`<path d="M${BX-8} ${BT} L${BX+12} ${BT-14} L${BX+BW-12} ${BT-14} L${BX+BW+8} ${BT}z" fill="${I}"/><path d="M${BX+12} ${BT-14} L${BX+BW-12} ${BT-14}" stroke="${sun}" stroke-opacity=".85" stroke-width="3.4" stroke-linecap="round"/><path d="M${BX-4} ${BT-3} L${BX+12} ${BT-13} M${BX+BW+4} ${BT-3} L${BX+BW-12} ${BT-13}" stroke="${sun}" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>`;
  // kanat gövdeleri ve orta çıkma
  s+=`<rect x="${BX}" y="${BT}" width="${BW}" height="${BY-BT}" fill="url(#${uid}nf)"/><rect x="${CL}" y="${CT}" width="${CR-CL}" height="${BY-CT}" fill="${f1}"/><rect x="${CL}" y="${CT}" width="${CR-CL}" height="${BY-CT}" fill="${sun}" opacity=".07"/>`;
  // alınlık (üçgen), içinde yuvarlak pencere; kar
  s+=`<path d="M${CL-8} ${CT} L${CX} ${CT-30} L${CR+8} ${CT}z" fill="${f2}"/><path d="M${CL+8} ${CT-3} L${CX} ${CT-22} L${CR-8} ${CT-3}z" fill="${I}" opacity=".55"/><circle cx="${CX}" cy="${CT-10}" r="5" fill="${sun}" opacity=".85"/><circle cx="${CX}" cy="${CT-10}" r="5" fill="none" stroke="${I}" stroke-width="1"/>`;
  s+=`<path d="M${CL-8} ${CT-1} L${CX} ${CT-31} L${CR+8} ${CT-1}" stroke="${sun}" stroke-opacity=".9" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=`<rect x="${CL-8}" y="${CT}" width="${CR-CL+16}" height="4" fill="${I}"/><rect x="${BX-8}" y="${BT}" width="${BW+16}" height="4.5" fill="${I}"/><path d="M${BX-8} ${BT-.6} L${CL-8} ${BT-.6} M${CR+8} ${BT-.6} L${BX+BW+8} ${BT-.6}" stroke="${sun}" stroke-opacity=".8" stroke-width="2.2" stroke-linecap="round"/>`;
  // çatı köşe vazoları
  for(const x of [BX+2,CL-4,CR+4,BX+BW-2])s+=`<path d="M${x-3} ${x>CL-6&&x<CR+6?CT:BT} l1 -7 l-2 -3 l4 -3 l4 3 l-2 3 l1 7z" fill="${I}"/><circle cx="${x}" cy="${(x>CL-6&&x<CR+6?CT:BT)-13.4}" r="2" fill="${sun}" opacity=".8"/>`;
  // kat silmesi, zemin kat taş derzleri
  s+=`<rect x="${BX}" y="238" width="${BW}" height="3.4" fill="${I}" opacity=".7"/><path d="M${BX} 237.6 L${BX+BW} 237.6" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3"/><rect x="${BX}" y="241" width="${BW}" height="33" fill="${I}" opacity=".28"/>`;
  for(let y=248;y<274;y+=7)s+=`<path d="M${BX} ${y} L${BX+BW} ${y}" stroke="${I}" stroke-opacity=".4" stroke-width=".9"/>`;
  // orta çıkmanın pilasterleri
  for(const x of [186,221,254,289])s+=`<rect x="${x}" y="178" width="5" height="60" fill="${sun}" opacity=".2"/><rect x="${x-1.5}" y="174" width="8" height="4" fill="${sun}" opacity=".32"/>`;
  // pencereler: üst kat yüksek kemerli (salon ışıl ışıl), zemin kat dikdörtgen
  const kem=(x,y,w,h)=>`M${N(x)} ${N(y+h)} L${N(x)} ${N(y+w/2)} a${N(w/2)} ${N(w/2)} 0 0 1 ${N(w)} 0 L${N(x+w)} ${N(y+h)}z`;
  let pen="",cit="",ic="";const UST=[];
  for(const x of [58,90,122,154,310,342,374,406]){UST.push([x+8,16,.8]);pen+=kem(x,186,16,44)+" ";cit+=`M${x+8} 186 v44 M${x} 204 h16 M${x} 217 h16 `;
    const o=r()<.25?.22:.5+r()*.25;ic+=`<rect x="${x+1}" y="249" width="14" height="18" fill="${sun}" opacity="${o.toFixed(2)}"/><path d="M${x+8} 249 v18 M${x+1} 258 h14" stroke="${f2}" stroke-width="1"/>`}
  for(const x of [195,229,263]){UST.push([x+11,22,1]);pen+=kem(x,180,22,52)+" ";cit+=`M${x+11} 180 v52 M${x} 200 h22 M${x} 216 h22 `;
    // üç kemerli giriş
    ic+=`<path d="${kem(x,246,22,28)}" fill="${sun}" opacity=".95"/><path d="M${x+11} 246 v28" stroke="${f2}" stroke-width="1.2"/>`}
  s+=`<path d="${pen}" fill="${sun}" opacity=".94"/><path d="${cit}" stroke="${f1}" stroke-width="1.1" fill="none"/>${ic}`;
  // kemer üstü kaşlar ve pencere denizlikleri (kar)
  for(const [cx,w] of UST)s+=`<path d="M${N(cx-w/2-2)} ${w>20?192:195} a${N(w/2+2)} ${N(w/2+2)} 0 0 1 ${N(w+4)} 0" stroke="${I}" stroke-opacity=".7" stroke-width="1.6" fill="none"/><rect x="${N(cx-w/2-2)}" y="${w>20?231.4:229.4}" width="${N(w+4)}" height="2.2" rx="1" fill="${sun}" opacity=".7"/>`;
  // avizelerin pencerelerdeki sıcak parıltısı
  for(const [cx,w] of UST)s+=`<circle cx="${cx}" cy="${w>20?196:200}" r="${w>20?5:3.6}" fill="#fff" opacity=".45"/>`;
  // giriş basamakları ve kapıdan kara vuran ışık
  s+=`<rect x="186" y="272" width="108" height="3" fill="${sun}" opacity=".55"/><rect x="180" y="275" width="120" height="3" fill="${sun}" opacity=".4"/>`;
  // --- karlı rıhtım ---
  s+=`<path d="M0 274 L${CL} 274 L${CL} 278 L${CR} 278 L${CR} 274 L470 274 L478 291 L0 291z" fill="${f1}"/><path d="M0 274 L${CL} 274 L${CL} 278 L${CR} 278 L${CR} 274 L470 274 L478 291 L0 291z" fill="${sun}" opacity=".42"/>`;
  s+=`<ellipse cx="${CX}" cy="284" rx="96" ry="7" fill="${sun}" opacity=".4"/><path d="M0 291 L478 291 L478 305 L0 305z" fill="${I}"/><path d="M0 291 L478 291" stroke="${sun}" stroke-opacity=".75" stroke-width="2"/>`;
  for(let x=14;x<478;x+=34)s+=`<path d="M${x} 293 v5 M${x+17} 298 v6" stroke="${f1}" stroke-width="1"/>`;
  s+=`<path d="M0 298 L478 298" stroke="${f1}" stroke-opacity=".8" stroke-width=".8"/>`;
  for(const [x,w] of [[104,16],[344,13],[436,18],[8,12]])s+=`<path d="M${x-w} 291 Q${x-w*.4} ${291-w*.5} ${x} ${291-w*.42} Q${x+w*.6} ${291-w*.4} ${x+w} 291z" fill="${sun}" opacity=".62"/>`;
  // rıhtım duvarından sarkan buz ve suya vuran kar ışığı
  for(let x=10;x<474;x+=11+r()*16)s+=`<path d="M${N(x)} 305 l1.3 ${N(3+r()*5)} l1.3 ${N(-3-r()*5)}z" fill="${sun}" opacity=".55"/>`;
  // rıhtıma bağlı karla örtülü kayık
  s+=`<path d="M22 309 Q46 318 78 309 L74 314 Q48 320 27 314z" fill="${I}"/><path d="M24 309 Q46 315 76 309" stroke="${sun}" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M78 309 L88 297" stroke="${sun}" stroke-opacity=".4" stroke-width=".8"/>`;
  // --- ışıkların sudaki yansımaları (sağa doğru söner: yıl yazısının altı sakin) ---
  for(const [cx,w,g] of UST){const k=cx>320?.4:1,n=cx>320?5:13;
    for(let i=0;i<n;i++)s+=`<rect x="${N(cx-w*.5+(r()-.5)*5)}" y="${N(308+i*5.4+r()*2)}" width="${N(w*(.6+r()*.6))}" height="1.5" rx=".7" fill="${sun}" opacity="${(g*k*(.42-i*.028)).toFixed(2)}"/>`}
  // --- sokak lambaları ---
  const lamba=(x,y,h,yz)=>{let q=`<circle cx="${x}" cy="${y-h-4}" r="26" fill="url(#${uid}ng)"/><path d="M${x} ${y} L${x} ${y-h+3}" stroke="${I}" stroke-width="2.3"/><path d="M${x-3.5} ${y} h7 M${x-5} ${y-h*.62} h10" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`;
    q+=`<path d="M${x-4.4} ${y-h+3} L${x-5.6} ${y-h-7} L${x+5.6} ${y-h-7} L${x+4.4} ${y-h+3}z" fill="${sun}" opacity=".96"/><path d="M${x-7} ${y-h-7} L${x} ${y-h-13} L${x+7} ${y-h-7}z" fill="${I}"/><path d="M${x-7} ${y-h-7.6} L${x} ${y-h-13.6} L${x+7} ${y-h-7.6}" stroke="${sun}" stroke-opacity=".85" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y-h-2}" r="2.2" fill="#fff" opacity=".8"/>`;
    for(let i=0;i<yz;i++)q+=`<rect x="${N(x-5+(r()-.5)*4)}" y="${N(308+i*5+r()*2)}" width="${N(7+r()*7)}" height="1.4" rx=".7" fill="${sun}" opacity="${(.5-i*.045).toFixed(2)}"/>`;return q};
  s+=lamba(28,290,42,10)+lamba(166,290,42,10)+lamba(314,290,42,6)+lamba(458,290,42,4);
  // rıhtım ucunda karlı çıplak ağaç
  s+=`<g stroke="${I}" fill="none" stroke-linecap="round"><path d="M410 288 L410 262" stroke-width="3"/><path d="M410 266 L399 246 L396 232 M410 264 L420 244 L426 230 M399 246 L391 240 M420 244 L429 242 M410 262 L409 238 L405 226 M409 238 L415 228" stroke-width="1.5"/></g><path d="M396 232 l3 12 M426 230 l-5 12 M405 226 l3 10 M391 240 l7 5 M429 242 l-8 2" stroke="${sun}" stroke-opacity=".7" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  // --- davetliler: silindir şapkalı, uzun etekli küçük siluetler girişe yürüyor ---
  const bay=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${I}"><circle cx="0" cy="-19" r="2.3"/><rect x="-2.4" y="-26" width="4.8" height="5.4"/><rect x="-3.6" y="-21.2" width="7.2" height="1.2"/><path d="M-3.4 -16.6 L3.4 -16.6 L4.4 -4 L2.6 0 L.6 0 L0 -6 L-.6 0 L-2.6 0 L-4.4 -4z"/></g>`;
  const bayan=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${I}"><circle cx="0" cy="-18" r="2.2"/><path d="M-3.6 -20 Q0 -24 3.6 -20 L2 -19 L-2 -19z"/><path d="M-2.6 -15.6 L2.6 -15.6 L3.2 -9 L6.4 0 L-6.4 0 L-3.2 -9z"/></g>`;
  s+=bay(204,286,1)+bayan(213,286,1)+bay(246,284,.92)+bay(262,287,1)+bayan(271,287,1)+bay(140,288,1.04)+bayan(150,288,1.04)+bay(292,283,.9)+bayan(232,282,.88)+bay(352,288,1)+bayan(362,288,1)+bay(380,286,.95);
  // kapı önünde bekleyen atlı araba
  s+=`<g transform="translate(64 289)" fill="${I}"><path d="M0 -22 Q0 -25 3 -25 L21 -25 Q24 -25 24 -22 L24 -9 L0 -9z"/><rect x="4" y="-21" width="7" height="6" fill="${sun}" opacity=".7"/><rect x="14" y="-21" width="6" height="6" fill="${sun}" opacity=".5"/><path d="M24 -15 L31 -15 L31 -11 L24 -9z"/><circle cx="28" cy="-19" r="2"/><rect x="26" y="-25.4" width="4" height="4.6"/><path d="M26 -17 L30 -17 L31 -11 L26 -11z"/><path d="M31 -11 L44 -12" stroke="${I}" stroke-width="1"/><path d="M40 -15 Q48 -18 58 -15 L61 -24 L64 -26 L64.6 -22.6 L68 -19 L66.4 -17.4 L63 -19 L60 -10 Q50 -8 41 -10z"/><path d="M42 -10 L41 0 M46 -10 L47 0 M57 -11 L56 0 M60 -12 L62 0" stroke="${I}" stroke-width="1.5"/><path d="M40 -14 Q36 -11 37 -5" stroke="${I}" stroke-width="1.3" fill="none"/><path d="M-1.5 -25.6 L25.5 -25.6" stroke="${sun}" stroke-opacity=".8" stroke-width="1.6" stroke-linecap="round"/></g><g fill="none" stroke="${I}" stroke-width="1.5"><circle cx="69" cy="283" r="5.6"/><circle cx="85" cy="284.4" r="4.2"/></g><path d="M63.4 283 h11.2 M69 277.4 v11.2 M80.8 284.4 h8.4 M85 280.2 v8.4" stroke="${I}" stroke-width=".8"/>`;
  // --- kar taneleri ---
  for(let i=0;i<230;i++){const x=r()*800,y=r()*384,q=r(),o=r();if(x>330&&y>276&&(q>.3||o>.4))continue;if(Math.hypot(x-MX,y-MY)<MR+2)continue;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.6+q*q*q*2.6)}" fill="#fff" opacity="${(.22+o*.55).toFixed(2)}"/>`}
  return s;
},

"kadinlara-secme-secilme-hakki-1934":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, GY=262;
  let s=`<defs><radialGradient id="${uid}kd"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // kış güneşi: alçak, solgun; ince bulut şeritleri
  s+=`<circle cx="632" cy="120" r="215" fill="url(#${uid}kd)"/><circle cx="632" cy="120" r="29" fill="${sun}" opacity=".9"/><circle cx="632" cy="120" r="44" fill="${sun}" opacity=".14"/>`;
  for(const [x,y,w] of [[470,96,210],[560,140,240],[20,112,170],[330,78,150]])s+=`<rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="${sun}" opacity=".1"/>`;
  s+=`<rect y="176" width="800" height="${GY-176}" fill="${sun}" opacity=".08"/><rect y="216" width="800" height="${GY-216}" fill="${sun}" opacity=".08"/>`;
  // Ankara'nın çıplak tepeleri ve uzak, alçak evler
  s+=`<path d="M0 214 Q120 176 260 200 Q420 168 560 204 Q690 182 800 210 L800 ${GY} L0 ${GY}z" fill="${f1}" opacity=".5"/>`;
  s+=`<path d="M440 236 Q560 214 680 232 Q750 224 800 236 L800 ${GY} L440 ${GY}z" fill="${f1}" opacity=".75"/>`;
  let uz="";for(let x=484;x<800;){const w=20+r()*26,h=9+r()*11;uz+=`<rect x="${N(x)}" y="${N(GY-6-h)}" width="${N(w)}" height="${N(h)}"/><path d="M${N(x-2)} ${N(GY-6-h)} L${N(x+w/2)} ${N(GY-13-h)} L${N(x+w+2)} ${N(GY-6-h)}z"/>`;x+=w+6+r()*26}
  s+=`<g fill="${f2}" opacity=".7">${uz}</g>`;
  // çıplak kış ağaçları
  const dal=(x,y,a,l,w,k)=>{const x2=x+Math.cos(a)*l,y2=y-Math.sin(a)*l;let g=`<path d="M${N(x)} ${N(y)} L${N(x2)} ${N(y2)}" stroke-width="${N(w)}"/>`;
    if(k>0){g+=dal(x2,y2,a+.3+r()*.34,l*.7,w*.62,k-1)+dal(x2,y2,a-.3-r()*.34,l*.7,w*.62,k-1);if(r()<.45)g+=dal(x+(x2-x)*.6,y+(y2-y)*.6,a+(r()<.5?.8:-.8),l*.5,w*.5,k-2)}return g};
  const agac=(x,h,o)=>`<g stroke="${I}" stroke-linecap="round" fill="none" opacity="${o}">${dal(x,GY,1.57+(r()-.5)*.14,h*.36,h*.07,4)}</g>`;
  s+=agac(506,92,.9)+agac(566,66,.75)+agac(694,74,.75)+agac(772,96,.9)+agac(10,104,.95);
  // bahçe duvarı (sağa doğru uzanır)
  s+=`<rect x="470" y="${GY-7}" width="330" height="7" fill="${f2}"/><rect x="470" y="${GY-8}" width="330" height="1.6" fill="${sun}" opacity=".4"/>`;
  for(let x=486;x<800;x+=44)s+=`<rect x="${x}" y="${GY-12}" width="5" height="12" fill="${f2}"/><rect x="${x-1}" y="${GY-13.4}" width="7" height="2" fill="${sun}" opacity=".45"/>`;
  // --- İkinci Meclis binası: taş cephe, geniş saçaklı kırma çatı ---
  const kemer=(x,y,w,h,o,f=sun)=>`<path d="M${N(x)} ${N(y+h)} L${N(x)} ${N(y+w*.62)} Q${N(x)} ${N(y+w*.12)} ${N(x+w/2)} ${N(y)} Q${N(x+w)} ${N(y+w*.12)} ${N(x+w)} ${N(y+w*.62)} L${N(x+w)} ${N(y+h)}z" fill="${f}" opacity="${o}"/>`;
  s+=`<rect x="36" y="152" width="428" height="${GY-152}" fill="${f1}"/><rect x="36" y="152" width="428" height="${GY-152}" fill="${sun}" opacity=".13"/>`;
  s+=`<rect x="36" y="244" width="428" height="${GY-244}" fill="${f2}" opacity=".7"/>`;
  for(let y=160;y<GY;y+=9)s+=`<rect x="36" y="${y}" width="428" height=".9" fill="${I}" opacity=".16"/>`;
  s+=`<rect x="36" y="205" width="428" height="3" fill="${I}" opacity=".55"/><rect x="36" y="203.6" width="428" height="1.4" fill="${sun}" opacity=".3"/>`;
  // çatı, saçak, bacalar, çatıda ince kar
  for(const x of [88,150,352,414])s+=`<rect x="${x}" y="114" width="9" height="18" fill="${I}"/><rect x="${x-1.5}" y="112" width="12" height="3" fill="${I}"/><rect x="${x-1.5}" y="111" width="12" height="1.4" fill="${sun}" opacity=".6"/>`;
  s+=`<path d="M22 152 L54 127 L446 127 L478 152z" fill="${I}"/><rect x="22" y="150" width="456" height="4.6" fill="${I}"/>`;
  s+=`<path d="M54 127 L446 127" stroke="${sun}" stroke-opacity=".65" stroke-width="2"/><path d="M446 127 L478 151" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6"/><path d="M26 149.6 L474 149.6" stroke="${sun}" stroke-opacity=".28" stroke-width="1.2"/>`;
  for(let x=70;x<440;x+=13)s+=`<path d="M${x} 129 L${N(x-(250-x)*.07)} 149" stroke="${f1}" stroke-opacity=".5" stroke-width="1"/>`;
  // kanat pencereleri: üstte sivri kemerli, altta dikdörtgen; içeriden sıcak ışık
  for(const x0 of [50,330])for(let c=0;c<6;c++){const x=x0+c*21.4,o=(.4+r()*.42).toFixed(2);
    s+=kemer(x,164,12,34,o)+`<rect x="${N(x+5.4)}" y="168" width="1.2" height="30" fill="${I}" opacity=".6"/><rect x="${N(x-2)}" y="198" width="16" height="2.2" fill="${I}" opacity=".7"/>`;
    s+=`<rect x="${N(x)}" y="216" width="12" height="24" fill="${sun}" opacity="${(.3+r()*.4).toFixed(2)}"/><path d="M${N(x)} 227 L${N(x+12)} 227 M${N(x+6)} 216 L${N(x+6)} 240" stroke="${I}" stroke-opacity=".6" stroke-width="1.1"/><rect x="${N(x-2)}" y="240" width="16" height="2.2" fill="${I}" opacity=".7"/>`}
  // öne çıkan giriş bölümü: üç sivri kemerli revak, üstünde balkon
  s+=`<path d="M172 140 L200 106 L300 106 L328 140z" fill="${I}"/><path d="M200 106 L300 106" stroke="${sun}" stroke-opacity=".7" stroke-width="2"/><path d="M300 106 L328 139" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6"/>`;
  s+=`<rect x="184" y="140" width="132" height="${GY-140}" fill="${f1}"/><rect x="184" y="140" width="132" height="${GY-140}" fill="${sun}" opacity=".2"/><rect x="172" y="138" width="156" height="4.6" fill="${I}"/>`;
  for(let y=150;y<GY;y+=9)s+=`<rect x="184" y="${y}" width="132" height=".9" fill="${I}" opacity=".16"/>`;
  s+=`<rect x="312.6" y="142" width="3.4" height="${GY-142}" fill="${sun}" opacity=".4"/><rect x="460.6" y="154" width="3.4" height="${GY-154}" fill="${sun}" opacity=".35"/>`;
  for(let c=0;c<3;c++){const x=196+c*39;
    s+=kemer(x+6,150,18,38,(.6+r()*.25).toFixed(2))+`<rect x="${x+14.4}" y="155" width="1.2" height="33" fill="${I}" opacity=".6"/>`;
    s+=kemer(x,210,30,GY-210,.92,I)+kemer(x+5,222,20,GY-222,.3)+`<rect x="${x+9}" y="236" width="12" height="${GY-236}" fill="${sun}" opacity=".5"/>`}
  s+=`<rect x="186" y="198" width="128" height="3.4" fill="${I}"/><rect x="186" y="188" width="128" height="1.8" fill="${I}"/>`;
  for(let x=188;x<314;x+=6)s+=`<rect x="${x}" y="189" width="1.6" height="10" fill="${I}" opacity=".85"/>`;
  s+=`<rect x="186" y="201.4" width="128" height="1.4" fill="${sun}" opacity=".35"/>`;
  // basamaklar ve kapı önü fenerleri
  for(let k=0;k<4;k++)s+=`<path d="M${180-k*7} ${GY+k*4} L${320+k*7} ${GY+k*4} L${323+k*7} ${GY+k*4+4} L${177-k*7} ${GY+k*4+4}z" fill="${k%2?f2:f1}"/><rect x="${180-k*7}" y="${GY+k*4}" width="${140+k*14}" height="1.3" fill="${sun}" opacity=".5"/>`;
  for(const x of [158,342])s+=`<rect x="${x-1.2}" y="226" width="2.4" height="${GY+6-226}" fill="${I}"/><rect x="${x-4}" y="${GY+4}" width="8" height="4" fill="${I}"/><circle cx="${x}" cy="221" r="5" fill="${sun}" opacity=".92"/><circle cx="${x}" cy="221" r="11" fill="${sun}" opacity=".2"/><path d="M${x-4} 216 L${x} 211 L${x+4} 216z" fill="${I}"/>`;
  // --- meydan: kış güneşinde taş döşeme, yer yer kar ---
  s+=`<rect y="${GY}" width="800" height="${384-GY}" fill="${s2}"/><rect y="${GY}" width="800" height="${384-GY}" fill="${sun}" opacity=".26"/><rect y="${GY}" width="800" height="5" fill="${I}" opacity=".22"/>`;
  s+=`<path d="M177 ${GY+16} L323 ${GY+16} L470 384 L60 384z" fill="${sun}" opacity=".1"/>`;
  for(let k=0;k<7;k++){const y=GY+18+k*k*2.2+k*6;s+=`<rect y="${N(y)}" width="800" height="1" fill="${I}" opacity=".1"/>`}
  for(let k=-6;k<=9;k++)s+=`<path d="M${250+k*26} ${GY+16} L${250+k*130} 384" stroke="${I}" stroke-opacity=".08" stroke-width="1"/>`;
  for(const [x,y,w] of [[18,GY+5,30],[420,GY+6,44],[560,GY+4,60],[716,GY+5,52],[640,300,46],[470,340,38],[730,352,58]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${N(w*.09+1.4)}" fill="${sun}" opacity=".2"/>`;
  for(const [x,l] of [[506,84],[566,58],[694,66],[772,88]])s+=`<path d="M${x} ${GY+2} L${N(x-l*1.5)} ${N(GY+2+l*.3)}" stroke="${I}" stroke-opacity=".14" stroke-width="${N(l*.06)}" stroke-linecap="round"/><ellipse cx="${N(x-l*1.75)}" cy="${N(GY+2+l*.35)}" rx="${N(l*.5)}" ry="${N(l*.07)}" fill="${I}" opacity=".08"/>`;
  // --- 1930'lar giyimli kadın siluetleri ---
  const kadin=(x,y,h,d,v,elde,kol)=>{const u=h/100,T=(a,b)=>`${N(x+a*u*d)} ${N(y+b*u)}`;
    let g=`<ellipse cx="${N(x-h*.36)}" cy="${N(y+h*.05)}" rx="${N(h*.4)}" ry="${N(h*.045)}" fill="${I}" opacity=".24" transform="rotate(-8 ${N(x)} ${N(y)})"/>`;
    g+=`<path d="M${T(-4,-30)} L${T(-5,-3)} L${T(-1,-1)} M${T(5,-30)} L${T(6,-3)} L${T(10,-1)}" stroke="${I}" stroke-width="${N(3.4*u)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    g+=`<path d="M${T(-8,-80)} Q${T(-11,-56)} ${T(-15,-27)} L${T(15,-27)} Q${T(11,-56)} ${T(8,-80)} Q${T(0,-85)} ${T(-8,-80)}z" fill="${I}"/>`;
    if(kol)g+=`<path d="M${T(6,-76)} L${N(kol[0])} ${N(kol[1])}" stroke="${I}" stroke-width="${N(4.4*u)}" stroke-linecap="round"/>`;
    else g+=`<path d="M${T(9,-76)} L${T(14,-49)}" stroke="${I}" stroke-width="${N(4.4*u)}" stroke-linecap="round"/><path d="M${T(11,-48)} L${T(21,-48)} L${T(20,-38)} L${T(12,-38)}z" fill="${elde?sun:I}" opacity="${elde?.8:1}"/>`;
    g+=`<ellipse cx="${N(x)}" cy="${N(y-79*u)}" rx="${N(9.5*u)}" ry="${N(3.8*u)}" fill="${I}"/><circle cx="${N(x)}" cy="${N(y-89.5*u)}" r="${N(6.4*u)}" fill="${I}"/>`;
    if(v===0)g+=`<path d="M${T(-7.6,-88)} Q${T(-8,-99.5)} ${T(0,-99.5)} Q${T(8,-99.5)} ${T(7.6,-88)} L${T(11,-86)} L${T(-8.4,-87.4)}z" fill="${I}"/>`;
    else if(v===1)g+=`<ellipse cx="${N(x)}" cy="${N(y-93*u)}" rx="${N(12.5*u)}" ry="${N(2.6*u)}" fill="${I}" transform="rotate(${-7*d} ${N(x)} ${N(y-93*u)})"/><path d="M${T(-6.5,-93)} Q${T(-6,-101)} ${T(0,-101)} Q${T(6,-101)} ${T(6.5,-93)}z" fill="${I}"/>`;
    else g+=`<path d="M${T(0,-98.5)} Q${T(-9.5,-97)} ${T(-9.5,-86)} L${T(-12,-72)} L${T(12,-72)} L${T(9.5,-86)} Q${T(9.5,-97)} ${T(0,-98.5)}z" fill="${I}"/>`;
    // güneş alan kenar + kemer
    g+=`<path d="M${N(x+8*u)} ${N(y-80*u)} Q${N(x+11*u)} ${N(y-56*u)} ${N(x+15*u)} ${N(y-27*u)}" stroke="${sun}" stroke-opacity=".5" stroke-width="${N(Math.max(.8,1.5*u))}" fill="none"/><path d="M${N(x-9.6*u)} ${N(y-59*u)} L${N(x+9.6*u)} ${N(y-59*u)}" stroke="${sun}" stroke-opacity=".22" stroke-width="${N(1.6*u)}"/>`;
    return g};
  // basamaklara doğru yürüyen sıra + revakta ve meydanda bekleyenler (on yedi kişi)
  const SIRA=[[212,GY-1,21,1,0],[250,GY-1,21,-1,1],[289,GY-1,21,1,0],[236,GY+9,24,1,2],[266,GY+7,23,-1,0],[250,GY+19,27,1,1,1],[264,GY+29,31,-1,0],
    [286,GY+41,36,1,2],[304,GY+56,44,-1,0,1],[298,GY+75,54,1,1],[272,GY+94,66,-1,0,1],[232,GY+113,82,1,1],
    [184,GY+31,32,1,0],[197,GY+33,31,-1,2,1],[372,GY+24,31,-1,1],[387,GY+26,30,1,0,1]];
  for(const [x,y,h,d,v,e] of SIRA)s+=kadin(x,y,h,d,v,e);
  // --- seçim sandığı (sol ön): örtülü masa, mühürlü sandık, atılan oy pusulası ---
  s+=`<ellipse cx="70" cy="383" rx="74" ry="5" fill="${I}" opacity=".3"/>`;
  s+=`<path d="M22 334 L136 334 L142 384 L16 384z" fill="${f2}"/><rect x="18" y="330" width="122" height="5" fill="${I}"/><rect x="18" y="329" width="122" height="1.6" fill="${sun}" opacity=".6"/>`;
  for(let x=30;x<136;x+=15)s+=`<path d="M${x} 336 L${N(x-(80-x)*.05)} 384" stroke="${I}" stroke-opacity=".35" stroke-width="1.2"/>`;
  s+=`<path d="M137 336 L142 384" stroke="${sun}" stroke-opacity=".4" stroke-width="1.4"/>`;
  s+=`<rect x="44" y="290" width="72" height="40" fill="${I}"/><rect x="40" y="284" width="80" height="8" fill="${I}"/><rect x="40" y="283" width="80" height="1.6" fill="${sun}" opacity=".7"/>`;
  s+=`<rect x="113" y="292" width="3" height="38" fill="${sun}" opacity=".4"/><rect x="48" y="296" width="62" height="30" fill="none" stroke="${sun}" stroke-opacity=".28" stroke-width="1.2"/>`;
  s+=`<path d="M76 311 L76 307 Q76 302.6 80 302.6 Q84 302.6 84 307 L84 311" stroke="${sun}" stroke-opacity=".8" stroke-width="1.6" fill="none"/><rect x="74" y="310" width="12" height="9" rx="1.2" fill="${sun}" opacity=".85"/>`;
  s+=`<rect x="66" y="282.4" width="30" height="2.6" fill="${sun}" opacity=".9"/>`;
  s+=`<path d="M70 283 L76 256 L98 260 L92 283z" fill="${sun}" opacity=".95"/><path d="M74.6 264 L96 268 L86 258.6" stroke="${I}" stroke-opacity=".2" stroke-width="1.1" fill="none"/><circle cx="84" cy="270" r="26" fill="${sun}" opacity=".12"/>`;
  // oyunu atan kadın
  s+=kadin(157,381,98,-1,0,0,[104,273]);
  s+=`<circle cx="102" cy="272" r="3.6" fill="${I}"/>`;
  return s;
},

/* ============ BERLİN, 9 KASIM 1989 GECESİ: DUVARIN ÜSTÜNDE KUTLAMA ============ */
"berlin-duvari-yikilisi-1989":(P,r)=>{
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, T=254, TB=384, GL=202, GR=268;
  let s=`<defs><radialGradient id="${uid}bk"><stop offset="0" stop-color="${sun}" stop-opacity=".62"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}bi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient></defs>`;
  const kol=(x,y,h,a=.3)=>`<path d="M${N(x-h*.06)} ${N(y-h*.68)} L${N(x-h*a)} ${N(y-h*1.06)} M${N(x+h*.06)} ${N(y-h*.68)} L${N(x+h*a)} ${N(y-h*1.06)}" stroke="${I}" stroke-width="${N(h*.11)}" stroke-linecap="round" fill="none"/>`;
  // gece göğünde şehir ışığı pusu + kapının ardındaki aydınlık
  s+=`<rect y="170" width="800" height="90" fill="${sun}" opacity=".07"/><ellipse cx="440" cy="232" rx="250" ry="130" fill="url(#${uid}bk)"/>`;
  // projektör hüzmeleri (duvarın ardından göğe)
  for(const [x,ux,w] of [[300,196,40],[388,330,30],[500,566,32],[612,700,44]])s+=`<path d="M${x-3} ${T} L${ux-w} 40 L${ux+w} 40 L${x+3} ${T}z" fill="url(#${uid}bi)" opacity=".62"/>`;
  // havai fişekler
  const fisek=(cx,cy,R,n)=>{let g=`<circle cx="${cx}" cy="${cy}" r="${N(R*1.5)}" fill="url(#${uid}bk)" opacity=".5"/>`;
    for(let i=0;i<n;i++){const a=i/n*6.283+r()*.2,q=R*(.78+r()*.3),c=Math.cos(a),k=Math.sin(a),dy=q*q*.004;
      g+=`<path d="M${N(cx+c*R*.24)} ${N(cy+k*R*.24)} Q${N(cx+c*q*.7)} ${N(cy+k*q*.7-dy)} ${N(cx+c*q)} ${N(cy+k*q+dy)}" stroke="${sun}" stroke-opacity="${(.4+r()*.4).toFixed(2)}" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="${N(cx+c*q)}" cy="${N(cy+k*q+dy)}" r="${N(1.3+r()*1.2)}" fill="${i%3?sun:"#fff"}" opacity="${i%3?.95:.7}"/>`;
      if(i%2)g+=`<circle cx="${N(cx+c*q*.56)}" cy="${N(cy+k*q*.56)}" r="1" fill="${sun}" opacity=".7"/>`}
    return g+`<circle cx="${cx}" cy="${cy}" r="${N(R*.1)}" fill="#fff" opacity=".6"/>`};
  s+=fisek(216,116,46,16)+fisek(664,108,40,14)+fisek(318,84,22,10)+fisek(746,170,20,9);
  s+=`<path d="M176 ${T} Q186 200 214 150" stroke="${sun}" stroke-opacity=".25" stroke-width="1.1" stroke-dasharray="2 5" fill="none"/>`;
  // konfeti / kıvılcım noktaları
  for(let i=0;i<70;i++){const x=r()*800,y=64+r()*176,q=r();
    s+=q<.5?`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.8+r()*1.3)}" fill="${sun}" opacity="${(.3+r()*.5).toFixed(2)}"/>`:`<rect x="${N(x)}" y="${N(y)}" width="3.4" height="1.6" transform="rotate(${N(r()*180)} ${N(x)} ${N(y)})" fill="${q<.8?sun:"#fff"}" opacity="${(.25+r()*.35).toFixed(2)}"/>`}
  // uzak şehir: düz çatılı bloklar (kubbe/kule yok)
  let uz="";const blok=(x0,x1,hm)=>{for(let x=x0;x<x1;){const w=30+r()*34,h=hm*(.45+r()*.55);uz+=`<rect x="${N(x)}" y="${N(T-h)}" width="${N(w)}" height="${N(h+4)}" fill="${f2}"/><rect x="${N(x+w*.3)}" y="${N(T-h-4)}" width="${N(w*.3)}" height="4" fill="${f2}"/>`;
    for(let yy=T-h+6;yy<T-6;yy+=9)for(let c=4;c<w-6;c+=8)if(r()<.36)uz+=`<rect x="${N(x+c)}" y="${N(yy)}" width="3.6" height="4.4" fill="${sun}" opacity="${(.3+r()*.4).toFixed(2)}"/>`;x+=w+2+r()*5}};
  blok(-10,60,70);blok(128,286,62);blok(596,800,54);
  s+=`<g opacity=".9">${uz}</g>`;
  // --- Brandenburg Kapısı: altı sütun, saçaklık, üstte atlı araba heykeli silueti ---
  const KX=440;
  for(const [x,w] of [[286,40],[554,40]]){s+=`<rect x="${x}" y="204" width="${w}" height="${T-204}" fill="${f2}"/><rect x="${x-3}" y="199" width="${w+6}" height="6" fill="${I}"/><path d="M${x-3} 199 L${x+w/2} 189 L${x+w+3} 199z" fill="${I}"/>`;
    for(let c=0;c<4;c++)s+=`<rect x="${N(x+3+c*10.4)}" y="207" width="3.6" height="${T-207}" fill="${I}"/><rect x="${N(x+6.6+c*10.4)}" y="207" width="1.2" height="${T-207}" fill="${sun}" opacity=".35"/>`}
  s+=`<rect x="334" y="172" width="212" height="${T-172}" fill="${sun}" opacity=".3"/>`;
  for(let c=0;c<6;c++){const x=340+c*37.6;
    s+=`<rect x="${N(x)}" y="170" width="12" height="${T-170}" fill="${I}"/><rect x="${N(x-2)}" y="168" width="16" height="4" fill="${I}"/><rect x="${N(x+9.4)}" y="172" width="2" height="${T-172}" fill="${sun}" opacity=".5"/><rect x="${N(x+4)}" y="172" width="1" height="${T-172}" fill="${sun}" opacity=".16"/>`}
  s+=`<rect x="330" y="152" width="220" height="17" fill="${I}"/><rect x="326" y="148" width="228" height="5" fill="${I}"/><rect x="350" y="132" width="180" height="17" fill="${I}"/><rect x="398" y="124" width="84" height="9" fill="${I}"/>`;
  s+=`<rect x="326" y="148" width="228" height="1.6" fill="${sun}" opacity=".6"/><rect x="350" y="132" width="180" height="1.4" fill="${sun}" opacity=".45"/><rect x="334" y="160" width="212" height="1.2" fill="${sun}" opacity=".3"/>`;
  for(let c=0;c<17;c++)s+=`<rect x="${N(338+c*12.4)}" y="162" width="4" height="5" fill="${sun}" opacity=".2"/>`;
  for(let c=0;c<5;c++)s+=`<rect x="${N(360+c*34.6)}" y="137" width="22" height="8" fill="${sun}" opacity=".14"/>`;
  // dörtnala atlar + araba + asalı sürücü (yalnız siluet)
  const at=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="12" cy="-14.5" rx="10" ry="5"/><path d="M16 -17 L23 -30 L26 -32 L26.6 -29 L31 -24 L28.6 -22.4 L25 -24 L22 -12z"/><path d="M5 -12 L1.6 -5 L3 0 M9 -11 L8 -5 L10.6 0 M18 -11 L24 -8 L23 -3 M20 -13 L27.6 -12 L28.6 -7" stroke="${I}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M2.6 -17 Q-5 -17 -5.6 -8" stroke="${I}" stroke-width="2.4" stroke-linecap="round" fill="none"/></g>`;
  s+=`<g transform="translate(-11 0)"><g fill="${I}">${at(432,124,1.02)}${at(443,124,1.06)}${at(454,124,1.02)}${at(465,124,1.06)}`;
  s+=`<path d="M404 124 L404 112 Q404 106 411 106 L426 106 L430 112 L430 124z"/><circle cx="414" cy="118" r="7.4"/><circle cx="416" cy="86" r="3.5"/><path d="M411 107 Q410 91 416 90 Q422 91 422 107z"/><path d="M420 96 L428 90" stroke="${I}" stroke-width="2.2" stroke-linecap="round"/><rect x="427.2" y="72" width="1.7" height="36"/><circle cx="428" cy="70" r="4.2" fill="none" stroke="${I}" stroke-width="2"/></g>`;
  s+=`<path d="M430 112 L466 104" stroke="${I}" stroke-width="1" opacity=".8"/><circle cx="414" cy="118" r="4.6" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width=".9"/></g>`;
  // --- gözetleme kulesi (kare beton gövde, geniş kabin, çatıda projektör) ---
  s+=`<path d="M104 112 L330 54 L352 96z" fill="url(#${uid}bi)" opacity=".5"/>`;
  s+=`<rect x="85" y="150" width="24" height="${T-150}" fill="${I}"/><rect x="105" y="150" width="2.4" height="${T-150}" fill="${sun}" opacity=".3"/>`;
  for(let y=170;y<T;y+=20)s+=`<rect x="85" y="${y}" width="24" height="1.2" fill="${sun}" opacity=".14"/>`;
  s+=`<path d="M70 150 L72 120 L122 120 L124 150z" fill="${I}"/><rect x="66" y="115" width="62" height="5.4" fill="${I}"/><rect x="66" y="115" width="62" height="1.4" fill="${sun}" opacity=".5"/>`;
  for(let c=0;c<4;c++)s+=`<rect x="${N(75.4+c*11.6)}" y="125" width="9" height="12" fill="${sun}" opacity="${c===2?.85:.5}"/>`;
  s+=`<rect x="70" y="142" width="54" height="1.4" fill="${sun}" opacity=".3"/><path d="M68 115 L68 108 L126 108 L126 115 M82 115 L82 108 M97 115 L97 108 M112 115 L112 108" stroke="${I}" stroke-width="1.4" fill="none"/>`;
  s+=`<rect x="96" y="104" width="12" height="9" rx="2" fill="${I}"/><circle cx="108" cy="108.4" r="4" fill="${sun}"/><circle cx="108" cy="108.4" r="10" fill="${sun}" opacity=".25"/><rect x="77.2" y="92" width="1.4" height="17" fill="${I}"/>`;
  // sınır şeridi lambaları (uzun, eğik boyunlu)
  for(const x of [150,236,612,694,772])s+=`<path d="M${x} ${T} L${x} 206 Q${x} 198 ${x+9} 198" stroke="${I}" stroke-width="1.8" fill="none"/><ellipse cx="${x+10}" cy="199.4" rx="4.4" ry="1.8" fill="${sun}"/><path d="M${x+5} 200 L${x-4} 240 L${x+24} 240 L${x+15} 200z" fill="${sun}" opacity=".1"/>`;
  // --- gediğin ardı: ışıklı şerit ve geçenler ---
  s+=`<rect x="${GL-12}" y="${T-8}" width="${GR-GL+24}" height="${TB-T+8}" fill="${s2}"/><rect x="${GL-12}" y="${T-8}" width="${GR-GL+24}" height="${TB-T+8}" fill="${sun}" opacity=".34"/><rect x="${GL-12}" y="336" width="${GR-GL+24}" height="48" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="M${GL-12} 336 L${GR+12} 336" stroke="${I}" stroke-opacity=".3" stroke-width="1.2"/><rect x="${GL+4}" y="296" width="60" height="40" fill="${f1}" opacity=".5"/><path d="M${GL+22} 336 L${GL+22} 276 Q${GL+22} 268 ${GL+31} 268" stroke="${I}" stroke-width="1.6" fill="none" opacity=".8"/><ellipse cx="${GL+32}" cy="269.4" rx="4.4" ry="1.8" fill="#fff" opacity=".8"/><circle cx="${GL+32}" cy="270" r="13" fill="${sun}" opacity=".4"/>`;
  for(let c=0;c<5;c++)s+=`<rect x="${GL+10+c*11}" y="${304+(c%2)*10}" width="4" height="5" fill="${sun}" opacity=".6"/>`;
  for(const [x,h,e,k] of [[218,31,2,0],[234,36,-1,1],[250,30,2,0],[259,34,1,1]])s+=ozKisi(x,TB-1,h,I,e)+(k?kol(x,TB-1,h):"");
  // --- Berlin Duvarı: yuvarlak başlı beton paneller ---
  const yL=[[T-8,0],[270,9],[286,-3],[305,8],[322,1],[344,10],[362,4],[TB,13]], yR=[[T-8,-6],[272,-10],[290,2],[308,-7],[330,3],[350,-9],[368,-2],[TB,-12]];
  const kenar=(a,x0)=>a.map(([y,d])=>`L${N(x0+d)} ${y}`).join(" ");
  const dv=`M-4 ${TB} L-4 ${T-3} Q-4 ${T-8} 4 ${T-8} ${kenar(yL,GL)}z M804 ${TB} L804 ${T-8} ${kenar(yR,GR)}z`;
  s+=`<path d="${dv}" fill="${f1}"/><path d="${dv}" fill="${sun}" opacity=".13"/>`;
  // soyut boya lekeleri (yazı değil)
  for(let i=0;i<26;i++){const sol=i<19,x=sol?8+r()*186:274+r()*46,y=274+r()*84,q=r(),c=[sun,s2,"#fff",f2][i%4],o=(c==="#fff"?.13:c===sun?.3:.6)+r()*.12;
    if(q<.34)s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(7+r()*13)}" ry="${N(5+r()*9)}" fill="${c}" opacity="${o.toFixed(2)}"/>`;
    else if(q<.68)s+=`<path d="M${N(x-14)} ${N(y)} q${N(6+r()*6)} ${N(-16-r()*12)} ${N(14+r()*6)} ${N(4-r()*8)}" stroke="${c}" stroke-opacity="${o.toFixed(2)}" stroke-width="${N(2.4+r()*3)}" stroke-linecap="round" fill="none"/>`;
    else s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(6+r()*8)}" fill="none" stroke="${c}" stroke-opacity="${o.toFixed(2)}" stroke-width="${N(2+r()*2.4)}"/>`}
  // panel derzleri, yuvarlak başlık borusu, dip gölgesi
  for(let x=14;x<800;x+=24)if(x<GL-4||x>GR+4)s+=`<rect x="${x}" y="${T+3}" width="1.3" height="${TB-T-3}" fill="${I}" opacity="${x>320?.22:.34}"/>`;
  s+=`<path d="M-4 ${T-2} L${GL+1} ${T-2} M${GR-7} ${T-2} L804 ${T-2}" stroke="${f2}" stroke-width="11" stroke-linecap="round"/><path d="M-4 ${T-6} L${GL} ${T-6} M${GR-6} ${T-6} L804 ${T-6}" stroke="${sun}" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>`;
  for(let x=14;x<800;x+=24)if(x<GL-4||x>GR+4)s+=`<rect x="${x-.4}" y="${T-7.4}" width="1.6" height="11" fill="${I}" opacity=".5"/>`;
  s+=`<rect y="364" width="${GL}" height="20" fill="${I}" opacity=".22"/><rect x="${GR}" y="364" width="${800-GR}" height="20" fill="${I}" opacity=".22"/>`;
  // gedik kenarı: kırık beton ışığı, çıkan demirler, moloz
  s+=`<path d="M${GL} ${T-8} ${kenar(yL,GL)} M${GR-6} ${T-8} ${kenar(yR,GR)}" stroke="${f2}" stroke-width="6" stroke-linejoin="round" fill="none"/><path d="M${GL+3} ${T-8} ${kenar(yL,GL+3)} M${GR-9} ${T-8} ${kenar(yR,GR-3)}" stroke="${sun}" stroke-opacity=".75" stroke-width="1.5" fill="none"/>`;
  s+=`<path d="M${GL+9} 271 l8 -3 M${GL+8} 306 l8 4 M${GR-10} 273 l-8 -4 M${GR-7} 309 l-8 -2" stroke="${I}" stroke-width="1.2" stroke-linecap="round" fill="none"/>`;
  for(const [x,y,w,a] of [[200,381,15,-12],[218,383,10,20],[262,382,17,9],[280,383,9,-24],[243,384,8,35],[188,384,7,10]])s+=`<path d="M${x} ${y} l${N(w*.3)} ${N(-w*.55)} l${N(w*.5)} ${N(-w*.1)} l${N(w*.3)} ${N(w*.65)}z" fill="${f1}" stroke="${sun}" stroke-opacity=".4" stroke-width=".8" transform="rotate(${a} ${x} ${y})"/>`;
  s+=`<ellipse cx="${(GL+GR)/2}" cy="${TB}" rx="62" ry="7" fill="${sun}" opacity=".24"/>`;
  // --- duvarın üstündekiler: ayakta, kolları havada, oturanlar ---
  for(let i=0;i<46;i++){let x=i<26?300+r()*300:r()*800;if(x>GL-12&&x<GR+12)x+=78;const h=15+r()*5,y=T-7;
    if(r()<.16){s+=`<circle cx="${N(x)}" cy="${N(y-9.4)}" r="2.5" fill="${I}"/><path d="M${N(x-3.2)} ${y} Q${N(x-3.2)} ${N(y-7)} ${N(x)} ${N(y-7)} Q${N(x+3.2)} ${N(y-7)} ${N(x+3.2)} ${y}z M${N(x-2)} ${y-1} l-1 8 M${N(x+2)} ${y-1} l1 8" fill="${I}" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`;continue}
    s+=ozKisi(x,y,h,I,(r()-.5)*3);const q=r();
    if(q<.5)s+=kol(x,y,h,.22+r()*.2);
    if(q<.13)s+=`<circle cx="${N(x+h*.34)}" cy="${N(y-h*1.12)}" r="1.5" fill="#fff" opacity=".9"/><circle cx="${N(x+h*.34)}" cy="${N(y-h*1.12)}" r="5" fill="${sun}" opacity=".4"/>`}
  // duvara dayalı merdiven ve tırmanan
  s+=`<path d="M150 ${TB} L170 ${T-12} M162 ${TB} L182 ${T-12}" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`;
  for(let k=1;k<10;k++)s+=`<path d="M${N(150+k*2)} ${N(TB-k*14.6)} l12 0" stroke="${I}" stroke-width="1.5"/>`;
  s+=ozKisi(168,T+62,25,I,5)+`<path d="M171 ${T+44} L176 ${T+30}" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/>`+ozKisi(186,T-7,18,I,-4)+`<path d="M184 ${T-20} L178 ${T-9}" stroke="${I}" stroke-width="2.1" stroke-linecap="round"/>`;
  // --- duvarın önü (sol): küçük otomobil ve kalabalık ---
  s+=`<g transform="translate(58 ${TB+2}) scale(1.12)"><path d="M0 -3 L1 -15 Q2 -18 8 -18 L17 -19 L25 -31 Q26 -33 30 -33 L58 -33 Q62 -33 63 -30 L68 -18 Q74 -17 74 -12 L74 -3z" fill="${I}"/><path d="M21 -20 L27 -30 L40 -30 L40 -20z M43 -30 L57 -30 Q60 -30 61 -27 L64 -20 L43 -20z" fill="${sun}" opacity=".4"/><circle cx="15" cy="-3" r="6.4" fill="${I}"/><circle cx="58" cy="-3" r="6.4" fill="${I}"/><circle cx="15" cy="-3" r="2.6" fill="${sun}" opacity=".5"/><circle cx="58" cy="-3" r="2.6" fill="${sun}" opacity=".5"/><path d="M8 -18 L17 -19 L25 -31 Q26 -33 30 -33 L58 -33" stroke="${sun}" stroke-opacity=".55" stroke-width="1.2" fill="none"/><circle cx="2.4" cy="-12" r="2.6" fill="${sun}"/><path d="M2 -14 L-34 -8 L-34 2 L2 -9z" fill="${sun}" opacity=".2"/></g>`;
  for(let i=0;i<24;i++){const x=i<5?r()*52:i<18?134+r()*56:280+r()*44,y=TB+2+r()*7,h=25+r()*10,q=r();
    s+=ozKisi(x,y,h,I,(r()-.5)*4)+(q<.45?kol(x,y,h,.2+r()*.2):"");
    if(q>.9)s+=`<circle cx="${N(x+h*.3)}" cy="${N(y-h*1.1)}" r="1.6" fill="#fff" opacity=".9"/><circle cx="${N(x+h*.3)}" cy="${N(y-h*1.1)}" r="5.5" fill="${sun}" opacity=".35"/>`}
  // çekiçle duvarı yontan
  s+=ozKisi(197,TB+2,32,I,5)+`<path d="M203 ${TB-22} L192 ${TB-42}" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/><path d="M192 ${TB-42} l5 -12" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/><rect x="193" y="${TB-59}" width="9" height="5" fill="${I}" transform="rotate(22 197 ${TB-56})"/>`;
  for(let i=0;i<5;i++)s+=`<circle cx="${N(203+r()*9)}" cy="${N(TB-56+r()*14)}" r="1" fill="${sun}" opacity=".85"/>`;
  return s;
},
"bastille-baskini-1789":(P,r)=>{
  // Bastille, 14 Temmuz 1789 öğleden sonrası: alçak açıdan sekiz kuleli kale, solda kaldırılmış asma köprü,
  // hendeğin beri yakasında kalabalık ve barut fıçıları. Sağ alt köşe yıl yazısı için boş (yalnız zemin + duman).
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  const H=276;                                   // ufuk / kalenin oturduğu çizgi
  const KX=372, TY=84;                           // yakın köşe kulesinin ekseni ve tepe yüksekliği
  const ustSag=x=>TY+(x-KX)/1150*(H-TY);         // sağ cephe (uzun kenar) üst çizgisi: sağa doğru kaçış
  const ustSol=x=>TY+(KX-x)/820*(H-TY);          // sol cephe (kısa kenar) üst çizgisi: sola doğru kaçış
  const D=11;                                    // beden duvarı kulelerden bu kadar alçak
  const dvSag=x=>TY+D+(x-KX)/(770-KX)*(ustSag(770)+D*.55-TY-D);   // sağ duvarın üst çizgisi
  const dvSol=x=>TY+D+(KX-x)/(KX-214)*(ustSol(214)+D*.7-TY-D);    // sol duvarın üst çizgisi
  let s=`<defs><radialGradient id="${uid}bg"><stop offset="0" stop-color="${sun}" stop-opacity=".7"/><stop offset=".4" stop-color="${sun}" stop-opacity=".22"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f1}"/><stop offset=".3" stop-color="${f2}"/><stop offset=".75" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}bz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs>`;
  // temmuz sıcağı: yıldızları örten sıcak pus + öğleden sonra güneşi (solda, köprünün ardında)
  s+=`<rect width="800" height="${H}" fill="${s2}" opacity=".5"/><rect y="150" width="800" height="${H-150}" fill="${sun}" opacity=".1"/>`;
  s+=`<circle cx="176" cy="132" r="230" fill="url(#${uid}bg)"/><circle cx="176" cy="132" r="33" fill="${sun}" opacity=".95"/>`;
  // ince sıcak bulut şeritleri
  for(const [x,y,w] of [[40,74,150],[250,58,120],[520,70,190],[640,112,130],[300,142,90]])s+=`<rect x="${x}" y="${y}" width="${w}" height="2.4" rx="1.2" fill="${sun}" opacity=".16"/>`;
  // zemin
  s+=`<rect y="${H}" width="800" height="${450-H}" fill="url(#${uid}bz)"/><rect y="${H}" width="800" height="14" fill="${sun}" opacity=".1"/>`;

  // --- KALE ---
  // duman bulutu üretici (koyu çekirdek + güneş alan kenar)
  const duman=(cx,cy,n,dx,dy,r0,renk,op)=>{let g="";for(let i=0;i<n;i++){const t=Math.pow((i+r())/n,1.25),g0=r0*(.5+t*2.1);
    g+=`<ellipse cx="${N(cx+dx*t+(r()-.5)*g0*1.5)}" cy="${N(cy+dy*t+(r()-.5)*g0*.9)}" rx="${N(g0*(1+r()*.5))}" ry="${N(g0*(.7+r()*.3))}" fill="${renk}" opacity="${(op*(1-t*.8)*(.6+r()*.4)).toFixed(3)}"/>`}return g};
  // arka sıradaki üç kule: beden duvarlarının üstünden görünen puslu tepeler
  const mazgal=(x0,x1,y,dis,yuk,renk)=>{let g="";const n=Math.max(3,Math.round((x1-x0)/(dis*2)));const a=(x1-x0)/(n*2-1);
    for(let i=0;i<n;i++)g+=`<rect x="${N(x0+i*a*2)}" y="${N(y-yuk)}" width="${N(a)}" height="${N(yuk+1)}" fill="${renk}"/>`;return g};
  for(const [x,hw,y] of [[296,17,ustSol(296)-15],[452,19,ustSag(452)-12],[596,15,ustSag(596)-10]])
    s+=`<g opacity=".8"><rect x="${x-hw}" y="${N(y)}" width="${hw*2}" height="60" fill="${f2}"/>${mazgal(x-hw,x+hw,y,3.4,4.4,f2)}<rect x="${x-hw}" y="${N(y)}" width="3" height="60" fill="${sun}" opacity=".3"/></g>`;
  // beden duvarları (kulelerden biraz alçak): sol cephe güneş alır, sağ cephe gölgede
  s+=`<path d="M214 ${N(ustSol(214)+D*.7)} L${KX} ${TY+D} L${KX} ${H} L214 ${H}z" fill="${f2}"/><path d="M214 ${N(ustSol(214)+D*.7)} L${KX} ${TY+D} L${KX} ${H} L214 ${H}z" fill="${sun}" opacity=".13"/>`;
  s+=`<path d="M${KX} ${TY+D} L770 ${N(ustSag(770)+D*.55)} L770 ${H} L${KX} ${H}z" fill="${I}"/>`;
  // duvar üstü mazgal dişleri (kaçışa uygun küçülür)
  for(let x=240;x<KX-34;){const k=1-(KX-x)/420;s+=`<rect x="${N(x)}" y="${N(dvSol(x)-3-3*k)}" width="${N(3+3*k)}" height="${N(4+3*k)}" fill="${f2}"/><rect x="${N(x)}" y="${N(dvSol(x)-3-3*k)}" width="${N(3+3*k)}" height="${N(4+3*k)}" fill="${sun}" opacity=".13"/>`;x+=6+6*k}
  for(let x=KX+38;x<760;){const k=1-(x-KX)/640;s+=`<rect x="${N(x)}" y="${N(dvSag(x)-3-3*k)}" width="${N(3+3.4*k)}" height="${N(4+3*k)}" fill="${I}"/>`;x+=6+6.4*k}
  // taş sıraları (çok hafif) ve dar mazgal pencereleri
  for(let i=1;i<7;i++){const q=i/7;s+=`<path d="M${KX+30} ${N(TY+D+(H-TY-D)*q)} L770 ${N(ustSag(770)+D*.55+(H-ustSag(770)-D*.55)*q)}" stroke="${f1}" stroke-opacity=".28" stroke-width="1"/>`}
  for(const [x,q] of [[436,.3],[440,.6],[560,.34],[566,.62],[668,.4],[672,.66]])s+=`<rect x="${x}" y="${N(ustSag(x)+(H-ustSag(x))*q)}" width="2.2" height="${N(9-(x-KX)*.012)}" fill="${f1}" opacity=".7"/>`;
  // yuvarlak kule: gövde + taşkın taç (dendanlı çıkma) + mazgal dişleri + güneş kenarı
  const kule=(cx,hw,ust)=>{const c=hw*.16,th=hw*.62;
    let g=`<rect x="${N(cx-hw)}" y="${N(ust+th)}" width="${N(hw*2)}" height="${N(H-ust-th+2)}" fill="url(#${uid}bt)"/>`;
    g+=`<path d="M${N(cx-hw)} ${N(ust+th+hw*.3)} L${N(cx-hw-c)} ${N(ust+th)} L${N(cx-hw-c)} ${N(ust)} L${N(cx+hw+c)} ${N(ust)} L${N(cx+hw+c)} ${N(ust+th)} L${N(cx+hw)} ${N(ust+th+hw*.3)}z" fill="url(#${uid}bt)"/>`;
    g+=mazgal(cx-hw-c,cx+hw+c,ust,hw*.17,hw*.24,I);
    g+=`<rect x="${N(cx-hw-c)}" y="${N(ust-hw*.24)}" width="${N(hw*.26)}" height="${N(hw*.24)}" fill="${f1}"/>`;
    // taç altı gölge çizgisi ve çıkma konsolları
    g+=`<rect x="${N(cx-hw-c)}" y="${N(ust+th-1.4)}" width="${N(hw*2+c*2)}" height="1.6" fill="${I}" opacity=".6"/>`;
    for(let i=0;i<6;i++)g+=`<rect x="${N(cx-hw+hw*.1+i*hw*.33)}" y="${N(ust+th*.42)}" width="${N(hw*.12)}" height="${N(th*.5)}" fill="${I}" opacity=".45"/>`;
    // güneş alan sol kenar + dar pencereler
    g+=`<rect x="${N(cx-hw)}" y="${N(ust+th+hw*.3)}" width="${N(Math.max(1.6,hw*.1))}" height="${N(H-ust-th-hw*.3)}" fill="${sun}" opacity=".5"/>`;
    for(const q of [.3,.55,.78])g+=`<rect x="${N(cx-hw*.42)}" y="${N(ust+(H-ust)*q)}" width="${N(Math.max(1.6,hw*.11))}" height="${N(hw*.42)}" rx="1" fill="${I}" opacity=".8"/>`;
    return g};
  // öndeki beş kule: uzaktan yakına çizilir (yakın köşe kulesi en son)
  for(const [x,hw] of [[758,15],[664,18],[536,23],[214,22]])s+=kule(x,hw,x<KX?ustSol(x):ustSag(x));
  s+=kule(KX,31,TY);
  // kale dibinden yükselen duman: sağa-yukarı savrulur
  s+=duman(326,264,34,200,-196,12,I,.26)+duman(322,260,30,214,-176,11,sun,.1);
  s+=duman(604,270,22,150,-128,9,I,.2)+duman(600,266,20,158,-110,9,sun,.08);
  // kale dibinde toz/duman pusu (sağ alt bölge sade kalır)
  for(let i=0;i<9;i++)s+=`<ellipse cx="${N(260+i*64+r()*30)}" cy="${N(H+2+r()*8)}" rx="${N(60+r()*50)}" ry="${N(8+r()*8)}" fill="${sun}" opacity="${(.05+r()*.05).toFixed(3)}"/>`;
  // uzakta, kale dibinde minik kalabalık (pusun içinde)
  for(let i=0;i<12;i++){const x=296+r()*120,h=8+r()*4;s+=`<g opacity=".8">${ozKisi(x,H+3+r()*5,h,I,(r()-.5)*2)}</g>`}

  // --- HENDEK (sol altta, bakana doğru genişler) ---
  s+=`<path d="M112 292 L192 292 L156 450 L-40 450z" fill="${I}" opacity=".7"/><path d="M112 292 L192 292" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4"/>`;
  for(let i=0;i<8;i++){const y=302+i*13+r()*5,x=128-(y-292)*.6+r()*40;s+=`<path d="M${N(x)} ${N(y)} q7 -2.4 14 0 q7 2.4 14 0" stroke="${sun}" stroke-opacity=".22" stroke-width="1.5" fill="none"/>`}

  // --- DIŞ KAPI + KALDIRILMIŞ ASMA KÖPRÜ (yandan görünüş, güneşin önünde) ---
  s+=`<path d="M-10 450 L-10 196 L96 196 L96 292 L112 292 L96 450z" fill="${I}"/>`;
  s+=mazgal(-4,98,196,5,8,I)+`<rect x="-10" y="210" width="106" height="1.6" fill="${sun}" opacity=".22"/><rect x="94" y="196" width="2.2" height="96" fill="${sun}" opacity=".4"/>`;
  // kapı kemeri (içi koyu) ve kaldırma kolları
  s+=`<path d="M40 292 L40 250 Q40 232 58 232 Q76 232 76 250 L76 292z" fill="${f2}" opacity=".9"/>`;
  s+=`<path d="M70 204 L168 176" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
  // köprü tablası: mil (112,292), ucu yukarıda
  const UX=178,UY=222;
  s+=`<path d="M112 292 L${UX} ${UY}" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M110 287 L${UX-3} ${UY-5}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.4"/>`;
  for(let i=1;i<6;i++){const q=i/6;s+=`<path d="M${N(112+(UX-112)*q+3)} ${N(292+(UY-292)*q+3.4)} l-6 -6.6" stroke="${f1}" stroke-opacity=".8" stroke-width="1"/>`}
  // zincirler
  s+=`<path d="M168 176 Q170 200 ${UX-2} ${UY-4}" stroke="${I}" stroke-width="2.2" stroke-dasharray="3.4 2.2" fill="none"/><path d="M118 190 Q132 232 ${UX-24} ${UY+22}" stroke="${I}" stroke-width="1.8" stroke-dasharray="3 2.2" fill="none" opacity=".85"/>`;

  // --- KALABALIK (hendeğin beri yakası; yalnız küçük siluetler) ---
  const kol=(x,y,h,a)=>`<path d="M${N(x-h*.06)} ${N(y-h*.68)} L${N(x-h*a)} ${N(y-h*1.06)} M${N(x+h*.06)} ${N(y-h*.68)} L${N(x+h*a*.8)} ${N(y-h*1.04)}" stroke="${I}" stroke-width="${N(h*.11)}" stroke-linecap="round" fill="none"/>`;
  const kisiler=[];
  for(let i=0;i<46;i++){const t=Math.pow(r(),.85),y=297+t*76,sol=202-(y-292)*.22,sag=356-t*72,x=sol+r()*(sag-sol);kisiler.push([x,y,13+t*19])}
  kisiler.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,h] of kisiler){const q=r();
    s+=ozKisi(x,y,h,I,-1-r()*3);
    if(q<.42)s+=kol(x,y,h,.2+r()*.2);
    else if(q<.6)s+=`<path d="M${N(x+h*.1)} ${N(y-h*.5)} L${N(x-h*.16)} ${N(y-h*1.75)}" stroke="${I}" stroke-width="${N(Math.max(1.1,h*.05))}" stroke-linecap="round"/>`;   // uzun sırık
    else if(q<.7)s+=`<path d="M${N(x-h*.3)} ${N(y-h*1.02)} l${N(h*.6)} 0 M${N(x-h*.16)} ${N(y-h*1.02)} q${N(h*.16)} ${N(-h*.3)} ${N(h*.32)} 0" stroke="${I}" stroke-width="${N(h*.09)}" stroke-linecap="round" fill="${I}"/>`}   // şapka
  // kalabalığın sırtına vuran güneş pırıltıları
  for(const [x,y,h] of kisiler)if(r()<.7)s+=`<path d="M${N(x-h*.13)} ${N(y-h*.84)} A${N(h*.13)} ${N(h*.13)} 0 0 1 ${N(x-h*.03)} ${N(y-h*1.03)}" stroke="${sun}" stroke-opacity=".55" stroke-width="${N(Math.max(.8,h*.04))}" fill="none"/>`;

  // --- BARUT FIÇILARI (kalabalığın önünde) ---
  const fici=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="1" rx="13" ry="3" fill="${I}" opacity=".4"/><path d="M-8 0 Q-11.6 -11 -8 -22 L8 -22 Q11.6 -11 8 0z" fill="${I}"/><ellipse cx="0" cy="-22" rx="8" ry="2.4" fill="${f2}"/><path d="M-9.6 -6 Q0 -3.6 9.6 -6 M-9.6 -16 Q0 -13.6 9.6 -16" stroke="${sun}" stroke-opacity=".65" stroke-width="1.5" fill="none"/><rect x="-8.6" y="-20" width="1.8" height="18" fill="${sun}" opacity=".3"/></g>`;
  s+=fici(296,366,.82)+fici(318,378,1.02)+fici(338,370,.88)+fici(307,380,.95);
  return s;
},

/* ============ APOLLO 13, 1970 ============ */
"apollo-13-1970":(P,r)=>{
  /* Sitede başlık görseli ~2.3:1 kırpılır ve "1970" yazısı sağ altta x≈320'den başlar:
     Ay hilali solda (x<310), kenetli gemi ortada (y 130–260), Dünya sağ üstte; sağ alt yalnız boş uzay. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  const AX=96,AY=214,AR=212;                       // Ay'ın merkezi ve yarıçapı
  const hilal=t=>`M${AX} ${AY-AR} A${AR} ${AR} 0 0 1 ${AX} ${AY+AR} A${t} ${AR} 0 0 0 ${AX} ${AY-AR}z`; // t: gölge sınırının genişliği
  let s=`<defs><linearGradient id="${uid}tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".94"/><stop offset="1" stop-color="${I}" stop-opacity=".66"/></linearGradient>`;
  s+=`<radialGradient id="${uid}th"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}tk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset=".55" stop-color="${I}" stop-opacity=".12"/><stop offset="1" stop-color="${I}" stop-opacity=".62"/></linearGradient>`;
  s+=`<clipPath id="${uid}ta"><path d="${hilal(128)}"/></clipPath><clipPath id="${uid}td"><circle cx="704" cy="108" r="20"/></clipPath></defs>`;

  // --- uzay karanlığı + yıldızlar (sağ altta seyrek ve sönük) ---
  s+=`<rect width="800" height="384" fill="url(#${uid}tg)"/>`;
  for(let i=0;i<110;i++){const x=r()*800,y=r()*380,sakin=x>300&&y>255;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(r()*(sakin?.8:1.4)+.3)}" fill="#fff" opacity="${((sakin?.08:.22)+r()*(sakin?.16:.5)).toFixed(2)}"/>`}
  for(const [x,y] of [[352,52],[560,74],[772,206],[610,236]])s+=`<path d="M${x} ${y-5} L${x+1.2} ${y-1.2} L${x+5} ${y} L${x+1.2} ${y+1.2} L${x} ${y+5} L${x-1.2} ${y+1.2} L${x-5} ${y} L${x-1.2} ${y-1.2}z" fill="#fff" opacity=".5"/>`;

  // --- Ay: karanlık yüz + yumuşak gölge sınırı + aydınlık hilal ---
  s+=`<circle cx="${AX}" cy="${AY}" r="${AR+34}" fill="url(#${uid}th)"/>`;
  s+=`<circle cx="${AX}" cy="${AY}" r="${AR}" fill="${f2}"/><circle cx="${AX}" cy="${AY}" r="${AR}" fill="${I}" opacity=".45"/>`;
  // karanlık yüzde silik kraterler (Dünya ışığı)
  for(const [x,y,q] of [[40,120,26],[120,250,34],[30,300,22],[150,90,16],[70,200,14]])s+=`<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${N(q*.9)}" fill="none" stroke="${s2}" stroke-opacity=".16" stroke-width="2"/>`;
  s+=`<path d="${hilal(64)}" fill="${s2}" opacity=".2"/><path d="${hilal(96)}" fill="${s2}" opacity=".3"/><path d="${hilal(116)}" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="${hilal(128)}" fill="${sun}"/><path d="${hilal(128)}" fill="${s2}" opacity=".14"/>`;
  s+=`<g clip-path="url(#${uid}ta)">`;
  // denizler (koyu düzlükler)
  s+=`<ellipse cx="262" cy="150" rx="20" ry="46" transform="rotate(-24 262 150)" fill="${s2}" opacity=".22"/><ellipse cx="270" cy="296" rx="16" ry="38" transform="rotate(26 270 296)" fill="${s2}" opacity=".2"/>`;
  // kraterler: kenara yaklaştıkça basıklaşır; gölgesi sol içte, parlak ağzı sağda
  for(let i=0;i<46;i++){
    const a=(-78+r()*156)*Math.PI/180, ro=.56+r()*.42, q=(3+r()*r()*17)*(i<5?1.5:1);
    const x=AX+Math.cos(a)*AR*ro, y=AY+Math.sin(a)*AR*ro, e=Math.max(.3,Math.sqrt(1-ro*ro));
    s+=`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(a*180/Math.PI)})"><ellipse rx="${N(q*e)}" ry="${N(q)}" fill="${s2}" opacity=".5"/><ellipse cx="${N(-q*e*.22)}" rx="${N(q*e*.74)}" ry="${N(q*.8)}" fill="${f1}" opacity=".55"/><path d="M0 ${N(-q)} A${N(q*e)} ${N(q)} 0 0 1 0 ${N(q)}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${N(Math.max(.8,q*.09))}"/></g>`}
  // gölge sınırına doğru kararma
  s+=`<path d="${hilal(128)}" fill="none" stroke="${f1}" stroke-opacity=".35" stroke-width="26"/></g>`;
  s+=`<path d="M${AX} ${AY-AR} A${AR} ${AR} 0 0 1 ${AX} ${AY+AR}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.6"/>`;

  // --- uzakta Dünya: küçük, yarısı aydınlık ---
  s+=`<circle cx="704" cy="108" r="58" fill="url(#${uid}th)"/><circle cx="704" cy="108" r="20" fill="${s2}"/>`;
  s+=`<circle cx="704" cy="108" r="20" fill="${sun}" opacity=".3"/>`;
  s+=`<g clip-path="url(#${uid}td)"><path d="M691 96 Q699 90 707 94 Q711 100 705 106 Q700 114 694 108 Q688 102 691 96z M708 112 Q716 108 722 114 Q720 124 712 126 Q706 120 708 112z M714 92 Q720 92 724 98 L718 100z" fill="${f1}" opacity=".85"/>`;
  s+=`<g stroke="#fff" stroke-linecap="round" fill="none"><path d="M686 104 Q694 98 702 101 Q709 104 716 99" stroke-opacity=".9" stroke-width="2.6"/><path d="M696 119 Q703 113 710 117 Q716 120 723 108" stroke-opacity=".8" stroke-width="2.2"/><path d="M690 113 Q694 111 698 113" stroke-opacity=".7" stroke-width="2"/><path d="M700 91 Q706 88 711 90" stroke-opacity=".75" stroke-width="2"/></g>`;
  s+=`<path d="M699 127 Q705 124 711 127 L708 130 L701 130z" fill="#fff" opacity=".8"/>`;
  s+=`<circle cx="688" cy="118" r="23" fill="${I}" opacity=".55"/></g><circle cx="704" cy="108" r="20" fill="none" stroke="${sun}" stroke-opacity=".85" stroke-width="1.4"/>`;

  // --- dönüş yolu: Ay'ın ardından dolanıp Dünya'ya uzanan kesik çizgi ---
  s+=`<path d="M318 250 Q372 246 392 226" stroke="${sun}" stroke-opacity=".3" stroke-width="1.8" fill="none" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  s+=`<path d="M566 152 Q628 128 676 114" stroke="${sun}" stroke-opacity=".34" stroke-width="1.8" fill="none" stroke-dasharray="3 9" stroke-linecap="round"/>`;

  // --- kenetli gemi: (0,0)=komuta modülünün burnu; +x Ay modülü, −x servis modülü ---
  const CX=476,CY=190,A=-19,K=.92,q=A*Math.PI/180;
  const dunya=(x,y)=>[CX+(x*Math.cos(q)-y*Math.sin(q))*K, CY+(x*Math.sin(q)+y*Math.cos(q))*K]; // gemi → sahne koordinatı
  s+=`<circle cx="${CX}" cy="${CY}" r="150" fill="url(#${uid}th)"/>`;

  // servis modülünün yanından savrulan buhar ve buz kristalleri (geminin arkasında, sol üste doğru dağılır)
  const [BX,BY]=dunya(-68,-20);
  s+=`<g fill="none" stroke="#fff" stroke-linecap="round"><path d="M${N(BX)} ${N(BY)} Q${N(BX-30)} ${N(BY-34)} ${N(BX-78)} ${N(BY-52)} T${N(BX-150)} ${N(BY-112)}" stroke-opacity=".13" stroke-width="2.2"/><path d="M${N(BX+2)} ${N(BY-2)} Q${N(BX-8)} ${N(BY-40)} ${N(BX-40)} ${N(BY-70)} T${N(BX-74)} ${N(BY-138)}" stroke-opacity=".1" stroke-width="1.8"/><path d="M${N(BX-3)} ${N(BY+1)} Q${N(BX-50)} ${N(BY-16)} ${N(BX-96)} ${N(BY-22)} T${N(BX-168)} ${N(BY-58)}" stroke-opacity=".09" stroke-width="1.6"/></g>`;
  for(let i=0;i<46;i++){const t=r(),d=5+t*140,w=(r()-.5)*(.25+t*.9),a=-2.42+w;
    s+=`<circle cx="${N(BX+Math.cos(a)*d)}" cy="${N(BY+Math.sin(a)*d)}" r="${N(2.2+t*13)}" fill="#fff" opacity="${(.17*(1-t*.82)).toFixed(2)}"/>`}
  for(let i=0;i<44;i++){const t=r(),d=10+t*156,a=-2.42+(r()-.5)*(.5+t*1.05),x=BX+Math.cos(a)*d,y=BY+Math.sin(a)*d,k=.8+r()*1.9;
    s+=`<path d="M${N(x)} ${N(y-k)} L${N(x+k*.7)} ${N(y)} L${N(x)} ${N(y+k)} L${N(x-k*.7)} ${N(y)}z" fill="${sun}" opacity="${(.35+r()*.55).toFixed(2)}"/>`}

  s+=`<g transform="translate(${CX} ${CY}) rotate(${A}) scale(${K})" stroke-linejoin="round" stroke-linecap="round">`;
  // Ay modülü Aquarius'un örümcek bacakları (iniş takımı) ve tabanları
  s+=`<g stroke="${sun}" stroke-width="2" fill="none"><path d="M46 -19 L84 -43 M66 -19 L70 -34 M46 19 L84 43 M66 19 L70 34 M70 -4 L92 -9 M70 4 L92 9"/><path d="M80 -49 L88 -37 M80 49 L88 37 M90 -14 L94 -4 M90 14 L94 4" stroke-width="3"/></g>`;
  // iniş katı (sekizgen gövde) + iniş motoru
  s+=`<path d="M70 -6 L80 -10 L80 10 L70 6z" fill="${f1}" stroke="${sun}" stroke-width="1.4"/>`;
  s+=`<path d="M42 -14 L48 -21 L66 -21 L72 -14 L72 14 L66 21 L48 21 L42 14z" fill="${s2}" stroke="${sun}" stroke-width="1.6"/><path d="M48 -21 L48 21 M66 -21 L66 21 M42 0 L72 0" stroke="${I}" stroke-opacity=".4" stroke-width="1.4" fill="none"/>`;
  // çıkış katı (köşeli kabin) + anten çanağı + itici kümeleri
  s+=`<path d="M10 -8 L17 -17 L33 -18 L42 -11 L42 11 L33 18 L17 17 L10 8z" fill="${sun}" stroke="${I}" stroke-width="1.6"/><path d="M17 -17 L22 -4 L22 4 L17 17 M22 -4 L42 -6 M22 4 L42 6" stroke="${I}" stroke-opacity=".45" stroke-width="1.3" fill="none"/>`;
  s+=`<path d="M13 -4 L20 -9 L20 -2z M13 4 L20 9 L20 2z" fill="${I}" opacity=".7"/>`;
  s+=`<path d="M28 -18 L32 -30" stroke="${sun}" stroke-width="1.6"/><path d="M25 -31 Q32 -25 39 -32" stroke="${sun}" stroke-width="2" fill="none"/><path d="M36 18 L40 25 M34 24 L46 26" stroke="${sun}" stroke-width="1.8"/>`;
  // kenetlenme tüneli
  s+=`<rect x="1" y="-5" width="10" height="10" fill="${f1}" stroke="${sun}" stroke-width="1.2"/>`;
  // komuta modülü (koni)
  s+=`<path d="M2 -6 L-30 -19 L-30 19 L2 6 Q5 0 2 -6z" fill="${sun}" stroke="${I}" stroke-width="1.6"/><path d="M-12 -8 L-20 -11 L-20 -4 L-12 -3z" fill="${I}" opacity=".7"/>`;
  // servis modülü (silindir) + patlayan bölmenin açıkta kalan boşluğu + motor çanı
  s+=`<path d="M-100 -7 L-120 -15 Q-124 0 -120 15 L-100 7z" fill="${f1}" stroke="${sun}" stroke-width="1.6"/>`;
  s+=`<rect x="-100" y="-19" width="70" height="38" rx="2" fill="${sun}" stroke="${I}" stroke-width="1.6"/>`;
  s+=`<path d="M-88 -19 L-88 19 M-40 -19 L-40 19 M-100 6 L-30 6" stroke="${I}" stroke-opacity=".35" stroke-width="1.3" fill="none"/>`;
  s+=`<path d="M-86 -19.8 L-50 -19.8 L-52 -7 L-84 -7z" fill="${I}"/><path d="M-80 -18 L-76 -9 M-68 -18 L-68 -9 M-58 -18 L-60 -9" stroke="${s2}" stroke-width="1.6"/>`;
  s+=`<path d="M-62 19 L-58 30 M-66 30 L-50 30" stroke="${sun}" stroke-width="1.8"/>`; // yüksek kazançlı anten
  // gölgede kalan alt yarı
  s+=`<path d="M-100 -19 L-30 -19 L2 -6 L10 -8 L17 -17 L33 -18 L42 -14 L48 -21 L66 -21 L72 -14 L72 14 L66 21 L48 21 L42 14 L33 18 L17 17 L10 8 L2 6 L-30 19 L-100 19z" fill="url(#${uid}tk)"/>`;
  // güneş alan üst kenar
  s+=`<path d="M-99 -18 L-88 -18 M-48 -18 L-31 -18 L1 -5.4 M18 -16.4 L32 -17" stroke="#fff" stroke-opacity=".9" stroke-width="1.4" fill="none"/>`;
  s+=`</g>`;
  return s;
},
"mohac-meydan-muharebesi-1526":(P,r)=>{
  // Mohaç ovası, 29 Ağustos 1526 ikindisi: yağmur bulutlarının altında alçak güneş; sağda tepe eteğinde çadırlar ve dumanı tüten top hattı,
  // solda hücuma kalkan ağır zırhlı süvarinin mızrak ormanı, önde çamura düşmüş miğfer. Sağ alt köşe yıl yazısı için boş: yalnız Csele bataklığının suyu.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, H=254;
  let s=`<defs><radialGradient id="${uid}mg"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".35" stop-color="${sun}" stop-opacity=".24"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}mo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".9"/><stop offset="1" stop-color="${I}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs>`;
  // kapalı gök: üstte koyu yağmur bulutu örtüsü, ufka yakın açıklık
  s+=`<rect width="800" height="190" fill="url(#${uid}mb)"/><rect y="170" width="800" height="${H-170}" fill="${sun}" opacity=".13"/>`;
  // alçak güneş (tepelerin üstünde, bulutların altında) + bulut aralığından süzülen ışık huzmeleri
  s+=`<circle cx="566" cy="204" r="240" fill="url(#${uid}mg)"/><circle cx="566" cy="204" r="31" fill="${sun}" opacity=".95"/>`;
  for(const [a,b,c,d] of [[470,150,250,300],[520,146,380,292],[610,146,700,250],[650,152,800,236]])s+=`<path d="M${a} ${b} L${a+26} ${b} L${c+70} ${d} L${c} ${d}z" fill="${sun}" opacity=".07"/>`;
  // bulut kümeleri: koyu gövde + güneşe bakan alt kenarda ince ışık
  const bulut=(cx,cy,w,op)=>{let g="";for(let i=0;i<7;i++){const t=i/6-.5,rx=w*(.2+r()*.14);
    g+=`<ellipse cx="${N(cx+t*w)}" cy="${N(cy+(r()-.5)*14-Math.cos(t*3)*8)}" rx="${N(rx)}" ry="${N(rx*(.34+r()*.12))}" fill="${I}" opacity="${op}"/>`}
    return g+`<rect x="${N(cx-w*.2)}" y="${N(cy+16)}" width="${N(w*.4)}" height="1.8" rx=".9" fill="${sun}" opacity=".14"/>`};
  s+=bulut(120,66,260,.5)+bulut(400,52,300,.55)+bulut(690,70,260,.5)+bulut(250,116,230,.42)+bulut(560,122,250,.46)+bulut(60,150,170,.34)+bulut(760,138,150,.36);
  // sol yanda sağanak (ince eğik çizgiler)
  let yg="";for(let i=0;i<46;i++){const x=r()*400,y=120+r()*96,l=14+r()*14;yg+=`M${N(x)} ${N(y)}l${N(-l*.34)} ${N(l)}`}
  s+=`<path d="${yg}" stroke="${sun}" stroke-opacity=".17" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  // uzak sırtlar + sağda Osmanlı ordusunun indiği teras
  s+=`<path d="M0 ${H} L0 236 Q90 222 180 234 Q270 226 340 240 L420 ${H}z" fill="${f1}" opacity=".6"/>`;
  s+=`<path d="M360 ${H} Q420 236 478 226 Q540 204 610 210 Q690 196 750 204 L800 198 L800 ${H}z" fill="${f2}"/><path d="M478 226 Q540 204 610 210 Q690 196 750 204 L800 198" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6"/>`;
  // ova (çamurlu düzlük)
  s+=`<rect y="${H}" width="800" height="${400-H}" fill="url(#${uid}mo)"/><rect y="${H}" width="800" height="16" fill="${sun}" opacity=".14"/><ellipse cx="130" cy="312" rx="320" ry="74" fill="url(#${uid}mg)" opacity=".42"/>`;
  // yamaçta çadırlar (konik, sade)
  for(const [x,y,k] of [[520,238,.8],[556,232,1],[604,236,.9],[640,228,1.15],[690,232,1],[728,224,1.2],[770,230,1.05],[584,246,.7],[668,246,.75],[748,244,.8]])
    s+=`<path d="M${N(x-11*k)} ${y} L${x} ${N(y-17*k)} L${N(x+11*k)} ${y}z" fill="${sun}" opacity=".8"/><path d="M${x} ${N(y-17*k)} L${N(x+11*k)} ${y} L${N(x+3*k)} ${y}z" fill="${f1}" opacity=".55"/><path d="M${x} ${N(y-17*k)} v${N(-5*k)}" stroke="${I}" stroke-width="1.2"/>`;
  // teras eteğinde piyade safı + tuğlu direkler ve düz flamalar
  let mz="";for(let x=432;x<806;x+=5.2)mz+=`M${N(x+r()*2)} ${H-2}v${N(-9-r()*4)}`;
  s+=`<rect x="426" y="${H-6}" width="380" height="9" fill="${I}"/><path d="${mz}" stroke="${I}" stroke-width="1.1" fill="none"/>`;
  for(const [x,h] of [[470,30],[548,36],[626,32],[706,38],[772,34]])s+=`<rect x="${x}" y="${H-h}" width="1.8" height="${h}" fill="${I}"/><path d="M${x+1.8} ${H-h+1} l15 3 l-4 4 l4 4 l-15 2z" fill="${sun}" opacity=".9"/><path d="M${x+.9} ${H-h} q-4 6 -5 12" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  // top hattı: birbirine zincirli toplar (namlular sola), ateşlenenlerden yükselen duman
  let tp=`<path d="M430 ${H+10} L800 ${H+10}" stroke="${I}" stroke-width="1" stroke-dasharray="3 3"/>`,dm="";
  for(let i=0;i<14;i++){const x=436+i*27,y=H+9;
    tp+=`<circle cx="${x}" cy="${y}" r="4.2" fill="${I}"/><circle cx="${x}" cy="${y}" r="1.6" fill="${f1}"/><path d="M${x+7} ${y-2} L${x-13} ${y-6.5}" stroke="${I}" stroke-width="3.4" stroke-linecap="round"/>`;
    if(i%3!==1){const q=r();tp+=`<circle cx="${x-17}" cy="${N(y-7)}" r="${N(2+q*1.6)}" fill="${sun}"/>`;
      for(let j=0;j<6;j++){const t=j/5;dm+=`<ellipse cx="${N(x-22-t*34-r()*8)}" cy="${N(y-9-t*(26+q*26)-r()*5)}" rx="${N(6+t*13)}" ry="${N(4.5+t*8)}" fill="${sun}" opacity="${(.34-t*.25).toFixed(2)}"/>`}}}
  s+=dm+tp;
  // Csele deresi ve bataklık: ufuktan öne doğru genişleyen durgun su (sağ alt yalnız su yüzeyi)
  s+=`<path d="M352 ${H+3} Q376 272 352 286 Q300 312 286 348 Q280 376 300 400 L800 400 L800 296 Q640 300 520 290 Q430 282 392 268 Q372 260 362 ${H+3}z" fill="url(#${uid}ms)"/>`;
  s+=`<path d="M352 ${H+3} Q376 272 352 286 Q300 312 286 348 Q280 376 300 400 L800 400 L800 296 Q640 300 520 290 Q430 282 392 268 Q372 260 362 ${H+3}z" fill="${sun}" opacity=".12"/>`;
  s+=`<path d="M800 296 Q640 300 520 290 Q430 282 392 268" fill="none" stroke="${I}" stroke-opacity=".5" stroke-width="2"/>`;
  // suda güneşin kırık yansıması
  for(let i=0;i<12;i++){const t=i/11,w=(20+t*70)*(.6+r()*.5);s+=`<rect x="${N(566-w/2+(r()-.5)*26)}" y="${N(298+t*84)}" width="${N(w)}" height="${N(1.4+t*1.4)}" rx="1" fill="${sun}" opacity="${(.34-t*.16).toFixed(2)}"/>`}
  // çamur izleri (yalnız sol yaka)
  for(let i=0;i<16;i++){const x=r()*250,y=272+r()*100;s+=`<path d="M${N(x)} ${N(y)} l${N(14+r()*24)} 0" stroke="${I}" stroke-opacity=".16" stroke-width="1.6" stroke-linecap="round"/>`}

  // --- ağır zırhlı süvari: (x,y)=zemin, k=ölçek, a=mızrağın öne yatma açısı ---
  const sov=(x,y,k,a)=>{
    let g=`<ellipse cx="${N(x)}" cy="${N(y+1)}" rx="${N(36*k)}" ry="${N(3.4*k)}" fill="${I}" opacity=".35"/><g transform="translate(${N(x)} ${N(y)}) scale(${k})">`;
    g+=`<g transform="rotate(${a} 8 -50)"><line x1="8" y1="-22" x2="8" y2="-150" stroke="${I}" stroke-width="2.4"/><path d="M8 -158 l2.6 9 l-5.2 0z" fill="${I}"/><path d="M9 -146 L30 -143 L22 -139 L30 -134 L9 -132z" fill="${sun}" opacity=".92"/></g>`;
    g+=`<g stroke="${I}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M17 -26 L27 -15 L22 -3"/><path d="M10 -26 L14 -12 L7 -2"/><path d="M-19 -26 L-28 -13 L-36 -4"/><path d="M-12 -26 L-13 -12 L-22 -2"/><path d="M-27 -42 Q-45 -40 -48 -22" stroke-width="5.5"/></g>`;
    g+=`<g fill="${I}"><ellipse cx="0" cy="-34" rx="25" ry="11.5"/><circle cx="-16" cy="-35" r="12.5"/><path d="M-28 -40 L-31 -17 L-20 -21 L-10 -16 L2 -21 L12 -16 L22 -21 L25 -40z"/><path d="M10 -43 L25 -65 Q30 -72 37 -67 L49 -57 L45 -50 L34 -55 L25 -30z"/><path d="M27 -68 l2 -8 l4 7z"/>`;
    g+=`<path d="M-8 -43 L-5 -68 L9 -68 L10 -43z"/><circle cx="2.5" cy="-74" r="6.4"/><path d="M-4 -74 L9 -75 L10.5 -70 L4 -69z"/></g>`;
    g+=`<path d="M-2 -79 Q-12 -90 -17 -79 Q-11 -82 -5 -76z" fill="${sun}" opacity=".9"/>`;
    g+=`<path d="M3 -62 L9 -49" stroke="${I}" stroke-width="5.4" stroke-linecap="round"/><path d="M11 -64 L18 -58 L17 -46 L11 -40 L6 -47 L6 -58z" fill="${I}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.4"/>`;
    g+=`<path d="M-27 -41 L24 -41" stroke="${sun}" stroke-opacity=".45" stroke-width="1.8"/><path d="M27 -63 L44 -55" stroke="${sun}" stroke-opacity=".5" stroke-width="1.6"/>`;
    return g+`</g>`};
  // arka saflar: dik mızrak ormanı
  let or="";for(let i=0;i<26;i++){const x=6+i*9.6+r()*4;or+=`M${N(x)} 292v${N(-44-r()*14)}`}
  s+=`<path d="${or}" stroke="${I}" stroke-width="1.5" fill="none"/><path d="M0 284 L256 284 Q268 290 256 296 L0 296z" fill="${I}"/><path d="M4 281 L250 281" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 8.2"/>`;
  for(const [x,y,k,a] of [[30,304,.4,6],[82,302,.4,10],[134,305,.42,8],[188,303,.42,14],[240,306,.44,20]])s+=sov(x,y,k,a);
  for(const [x,y,k,a] of [[36,330,.6,12],[228,334,.66,36]])s+=sov(x,y,k,a);
  // ön plan: koyu çamur sırtı + sazlar
  s+=sov(128,366,.92,28);
  s+=`<path d="M0 400 L0 380 Q70 372 150 380 Q200 384 232 400z" fill="${I}"/>`;
  // çamura düşmüş miğfer ve kırık sancak direği (savaşın sonucu)
  s+=`<g transform="translate(240 368) scale(.85)"><path d="M-30 6 L34 -12" stroke="${I}" stroke-width="3.2" stroke-linecap="round"/><path d="M34 -12 l6 -5 M34 -12 l7 1" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/><path d="M-26 5 L-2 -2 Q-6 8 4 12 Q-8 12 -12 18 Q-18 12 -28 14z" fill="${sun}" opacity=".85"/>`;
  s+=`<path d="M-2 4 Q-2 -16 16 -17 Q33 -16 34 3 L40 8 L20 6 L20 2 L4 4z" fill="${I}" stroke="${sun}" stroke-opacity=".75" stroke-width="1.5"/><path d="M15 -17 Q4 -30 -8 -22 Q2 -22 8 -14z" fill="${sun}" opacity=".85"/><path d="M22 -2 L32 -1" stroke="${sun}" stroke-opacity=".7" stroke-width="1.4"/></g>`;
  for(let i=0;i<9;i++){const x=6+r()*150,y=394;s+=`<path d="M${N(x)} ${y} l-3 ${N(-22-r()*14)} M${N(x+4)} ${y} l2 ${N(-26-r()*14)}" stroke="${I}" stroke-width="1.7" stroke-linecap="round"/>`}
  return s;
},
"pearl-harbor-baskini-1941":(P,r)=>{
  /* Pazar sabahı Pearl Harbor: O'ahu dağlarının üstünde alçak güneş, karşı kıyıda demirli gemi sırası ve yükselen duman sütunları, alçaktan gelen uçaklar; solda öne demirli bir savaş gemisi silüeti.
     Sitede "1941" yazısı sağ altta x≈320'den başlar: gemi sırası y<265'te, öndeki gemi x<310'da kalır; sağ alt yalnız sakin liman suyu. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><linearGradient id="${uid}pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset=".62" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<radialGradient id="${uid}ph"><stop offset="0" stop-color="${sun}" stop-opacity=".7"/><stop offset=".45" stop-color="${sun}" stop-opacity=".22"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}pu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset="1" stop-color="${sun}" stop-opacity=".42"/></linearGradient>`;
  s+=`<linearGradient id="${uid}pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset=".5" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}pk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset=".5" stop-color="${sun}" stop-opacity=".08"/><stop offset="1" stop-color="${I}" stop-opacity=".22"/></linearGradient>`;
  s+=`<radialGradient id="${uid}pa"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".4" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  const SX=168,SY=170,UF=250;                      // güneş ve su çizgisi

  // --- gökyüzü: sabah kızıllığı, dağların ardında alçak güneş ---
  s+=`<rect width="800" height="${UF}" fill="url(#${uid}pg)"/><rect y="150" width="800" height="${UF-150}" fill="url(#${uid}pu)"/>`;
  s+=`<circle cx="${SX}" cy="${SY}" r="250" fill="url(#${uid}ph)"/><circle cx="${SX}" cy="${SY}" r="27" fill="${sun}"/><circle cx="${SX}" cy="${SY}" r="27" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>`;
  // ince sabah bulutları
  for(const [x,y,w] of [[40,128,150],[250,150,190],[20,196,110],[300,188,120],[610,206,170]])s+=`<path d="M${x} ${y} Q${x+w/2} ${y-5} ${x+w} ${y} Q${x+w/2} ${y+3} ${x} ${y}z" fill="${sun}" opacity=".26"/>`;

  // --- O'ahu'nun oluklu dağ sırası: uzak ve yakın silüet ---
  const sirt=(taban,gen,adim,faz)=>{let d=`M0 ${UF+2}`;for(let x=0;x<=800;x+=adim)d+=` L${N(x+(x&&x<800?(r()-.5)*adim*.5:0))} ${N(taban+Math.sin(x/gen+faz)*16-r()*15)}`;return d+` L800 ${UF+2}z`};
  s+=`<path d="${sirt(206,92,30,.2)}" fill="${f1}"/><path d="${sirt(206,92,30,.2)}" fill="${sun}" opacity=".12"/>`;
  s+=`<path d="${sirt(232,58,22,1.4)}" fill="${f2}"/>`;
  s+=`<rect y="212" width="800" height="${UF-212}" fill="url(#${uid}pu)" opacity=".8"/><rect y="${UF-4}" width="800" height="5" fill="${I}" opacity=".7"/>`;
  // kıyıda palmiyeler (solda, küçük)
  for(const [x,h] of [[24,20],[44,15],[236,17],[640,14],[664,19],[752,15]]){s+=`<path d="M${x} ${UF-4} Q${x+2} ${UF-4-h/2} ${x+1} ${UF-4-h}" stroke="${I}" stroke-width="1.6" fill="none"/>`;
    for(const a of [-150,-110,-70,-30,10,190])s+=`<path d="M${x+1} ${UF-4-h} q${N(Math.cos(a*Math.PI/180)*5)} ${N(Math.sin(a*Math.PI/180)*5-2)} ${N(Math.cos(a*Math.PI/180)*9)} ${N(Math.sin(a*Math.PI/180)*9+2)}" stroke="${I}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}

  // --- liman suyu: sakin, güneşin altında ışık yolu ---
  s+=`<rect y="${UF}" width="800" height="${384-UF}" fill="url(#${uid}pw)"/><rect y="${UF}" width="800" height="${384-UF}" fill="url(#${uid}pk)"/>`;
  for(let i=0;i<30;i++){const t=i/29,y=UF+3+t*t*126,w=(10+t*70)*(.6+r()*.6),x=SX+(r()-.5)*(16+t*60);
    s+=`<path d="M${N(x-w/2)} ${N(y)} h${N(w)}" stroke="${i%4?sun:"#fff"}" stroke-opacity="${(.75-t*.45).toFixed(2)}" stroke-width="${N(1.1+t*1.6)}" stroke-linecap="round"/>`}
  // seyrek, silik su çizgileri (sağ altta yalnız bunlar var)
  for(let i=0;i<16;i++){const y=262+r()*116,x=r()*760,w=24+r()*70;s+=`<path d="M${N(x)} ${N(y)} h${N(w)}" stroke="${sun}" stroke-opacity="${(.05+r()*.07).toFixed(2)}" stroke-width="1.2" stroke-linecap="round"/>`}

  // --- savaş gemisi silüeti: (0,0)=kıç su hattı, boy 200, pruva sağda ---
  const gemi=(x,y,k,op)=>{let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${k})" fill="${I}" stroke="${I}" stroke-linecap="round" opacity="${op}">`;
    g+=`<path d="M3 0 L0 -8 L150 -8 L154 -10 L199 -12 L188 0z" stroke="none"/>`;                                     // tekne
    g+=`<path d="M28 -8 v-6 h15 v6z M45 -8 v-11 h14 v11z M141 -9 v-6 h15 v6z M125 -9 v-11 h14 v11z" stroke="none"/>`;   // taretler
    g+=`<path d="M28 -11.5 L11 -13 M45 -16.5 L29 -18.5 M156 -12.5 L173 -14 M139 -17.5 L155 -19.5" stroke-width="1.5"/>`; // namlular
    g+=`<path d="M64 -8 v-9 h58 v9z M98 -17 v-15 h16 v15z M80 -17 l1 -15 h10 l1 15z M68 -17 v-7 h9 v7z" stroke="none"/>`; // üst yapı, köprü, baca
    g+=`<path d="M106 -32 V-62 M100 -32 L106 -54 L113 -32 M72 -24 V-54 M67 -24 L72 -47 L78 -24" stroke-width="1.3" fill="none"/>`; // üç ayaklı direkler
    g+=`<path d="M101 -57 h10 v5 h-10z M68 -50 h8 v4 h-8z" stroke="none"/><path d="M106 -62 L72 -54 M106 -62 L196 -12 M72 -54 L2 -8" stroke-width=".4" fill="none" opacity=".45"/>`; // gözetleme yerleri, teller
    return g+`</g>`};
  const duman=(x,y,H,kay,n,q0,q1,op)=>{let g="";for(let i=0;i<n;i++){const t=i/(n-1);
    g+=`<circle cx="${N(x+Math.pow(t,1.6)*kay+(r()-.5)*(4+t*22))}" cy="${N(y-t*H+(r()-.5)*6)}" r="${N(q0+t*(q1-q0)+r()*4)}" fill="${I}" opacity="${(op*(1-t*.62)).toFixed(2)}"/>`}return g};

  // --- karşı kıyıda ikişer ikişer demirli gemi sırası (hepsi y<265) ---
  // arkadaki dumanlar: rüzgârla sağa yatıp gökyüzüne yayılır
  s+=duman(476,240,200,180,40,5,44,.34)+duman(598,240,124,116,26,4,26,.28)+duman(372,244,84,70,18,3,16,.24);
  for(const [x,y,k,op] of [[316,257,.52,.8],[556,257,.5,.8],[680,256,.42,.72]])s+=gemi(x,y,k,op);
  for(const [x,y,k] of [[344,262,.6],[430,263,.66],[530,262,.6]])s+=gemi(x,y,k,1);
  // yangın parıltısı (dumanın dibinde küçük, sıcak ışık) ve öndeki koyu duman
  s+=`<ellipse cx="478" cy="236" rx="52" ry="24" fill="url(#${uid}pa)"/><ellipse cx="598" cy="240" rx="30" ry="14" fill="url(#${uid}pa)"/>`;
  s+=`<path d="M462 246 Q464 234 471 228 Q472 236 478 230 Q480 222 486 216 Q487 230 493 234 Q496 240 495 246z M590 247 Q592 238 598 233 Q599 240 604 236 Q607 241 606 247z" fill="${sun}"/><path d="M474 246 Q477 238 482 233 Q484 240 487 246z" fill="#fff" opacity=".7"/>`;
  s+=duman(482,232,150,150,22,3,30,.3);
  // gemi sırasının sudaki kısa gölgesi
  s+=`<path d="M340 265 h322" stroke="${I}" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/><path d="M380 268 h240" stroke="${I}" stroke-opacity=".15" stroke-width="1.6" stroke-linecap="round"/>`;

  // --- alçaktan gelen uçaklar: işaretsiz küçük silüetler, soldan gemi sırasına doğru ---
  const ucak=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="${I}"><path d="M-15 0 Q-6 -3 8 -2.2 Q14 -1.6 16 0 Q14 1.6 8 2 Q-6 2.4 -15 0z"/><path d="M5 .5 Q4 9 1 13 L-3 13 Q-4 6 -3 .5z M4.5 -1.5 Q4 -6 2.5 -8.5 L-.5 -8.5 Q-2 -5 -2 -1.5z"/><path d="M-15 0 L-19 -6 L-15.5 -6 L-10 -1z M-13 0 L-17 4 L-14 4 L-10 .6z"/><path d="M1 -2.4 q3 -2.6 6 -.2z"/></g>`;
  for(const [x,y,k,a] of [[306,124,1.7,9],[236,96,1.25,8],[250,152,1.2,10],[400,146,1,11],[158,112,.85,7],[470,104,.7,9],[548,150,.62,12],[92,84,.6,6]])s+=ucak(x,y,k,a);

  // --- solda öne demirli savaş gemisi: güneşin ışık yolu önünde koyu silüet ---
  s+=`<path d="M22 340 Q160 334 300 340 Q160 352 22 340z" fill="${I}" opacity=".5"/><path d="M40 350 h210 M70 358 h130" stroke="${I}" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>`;
  s+=gemi(18,340,1.44,1);
  s+=`<path d="M19 331 L46 329 M236 327 L300 324" stroke="${sun}" stroke-opacity=".7" stroke-width="1.1" stroke-linecap="round"/>`; // güvertede sabah ışığı
  s+=`<path d="M296 326 Q304 336 306 346" stroke="${I}" stroke-width="1.2" fill="none"/>`;                                       // demir zinciri
  return s;
},
"cernobil-nukleer-kazasi-1986":(P,r)=>{
  // Çernobil, 26 Nisan 1986 gecesi: çatısı parçalanmış 4. reaktörden yükselen soluk ışık ve duman, çizgili havalandırma bacası, santral blokları; solda uyuyan Pripyat'ın blokları ve dönme dolabı.
  // Sağ alt (x≳320, y≳270) boş: orası yalnız soğutma göletinin düz, karanlık suyu (yıl yazısı için).
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, H=262;
  let s=`<defs><radialGradient id="${uid}cg"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}ci" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset=".5" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient><linearGradient id="${uid}cw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs>`;
  // ufukta pus + reaktörün üstünde kızıl hale
  s+=`<rect y="196" width="800" height="${H-196}" fill="${sun}" opacity=".06"/><ellipse cx="520" cy="196" rx="210" ry="120" fill="url(#${uid}cg)"/>`;
  // göğe yükselen soluk ışık sütunu
  s+=`<path d="M500 186 L486 16 L548 16 L536 186z" fill="url(#${uid}ci)"/><path d="M512 186 L508 40 L526 40 L524 186z" fill="url(#${uid}ci)" opacity=".7"/>`;
  // rüzgârla sola savrulan duman
  for(let i=0;i<9;i++)s+=`<ellipse cx="${N(516-i*30-r()*10)}" cy="${N(160-i*11-r()*8)}" rx="${N(22+i*10)}" ry="${N(8+i*2.8)}" fill="${i<3?sun:s2}" opacity="${(i<3?.13:.17-i*.012).toFixed(2)}"/>`;
  // uzak orman çizgisi
  let o=`M0 ${H}`;for(let x=0;x<=800;x+=16)o+=` L${x} ${N(H-5-r()*6)}`;s+=`<path d="${o} L800 ${H}z" fill="${f2}"/>`;
  // elektrik direkleri (uzak)
  for(const x of [716,762])s+=`<path d="M${x-7} ${H} L${x-2} 214 L${x+2} 214 L${x+7} ${H} M${x-11} 222 L${x+11} 222 M${x-9} 232 L${x+9} 232" stroke="${I}" stroke-width="1.4" fill="none"/>`;
  s+=`<path d="M705 222 Q740 232 773 222 M690 226 Q700 232 705 222" stroke="${I}" stroke-opacity=".6" stroke-width=".7" fill="none"/>`;
  // türbin salonu (uzun alçak blok)
  s+=`<rect x="344" y="236" width="356" height="${H-236}" fill="${f2}"/><rect x="344" y="236" width="356" height="${H-236}" fill="${sun}" opacity=".08"/><rect x="344" y="236" width="356" height="1.4" fill="${sun}" opacity=".4"/>`;
  for(let x=352;x<692;x+=11)if(r()<.45)s+=`<rect x="${x}" y="246" width="5" height="3" fill="${sun}" opacity="${(.25+r()*.35).toFixed(2)}"/>`;
  // 3. reaktör bloğu (sağlam)
  s+=`<rect x="606" y="190" width="82" height="${H-190}" fill="${I}"/><rect x="620" y="174" width="54" height="17" fill="${I}"/><rect x="606" y="190" width="2.4" height="${H-190}" fill="${sun}" opacity=".4"/><rect x="620" y="174" width="2" height="16" fill="${sun}" opacity=".4"/>`;
  for(let y=200;y<250;y+=14)s+=`<rect x="606" y="${y}" width="82" height="1" fill="${sun}" opacity=".1"/>`;
  // çizgili havalandırma bacası + kafes çemberleri
  s+=`<rect x="576" y="196" width="34" height="${H-196}" fill="${I}"/><rect x="588" y="92" width="11" height="106" fill="${I}"/>`;
  for(let y=98;y<194;y+=22)s+=`<rect x="588" y="${y}" width="11" height="10" fill="${s2}" opacity=".85"/>`;
  for(let y=110;y<196;y+=22)s+=`<rect x="583" y="${y}" width="21" height="2.2" fill="${I}"/>`;
  s+=`<path d="M584 196 L584 112 M603 196 L603 112" stroke="${I}" stroke-width="1.1"/><rect x="588" y="92" width="1.8" height="104" fill="${sun}" opacity=".5"/>`;
  // 4. reaktör: çatısı parçalanmış salon, içeriden vuran ışık
  s+=`<path d="M486 ${H} L486 196 L504 172 L536 176 L552 198 L552 ${H}z" fill="${sun}" opacity=".5"/><ellipse cx="518" cy="190" rx="40" ry="20" fill="url(#${uid}cg)"/>`;
  s+=`<path d="M462 ${H} L462 200 L470 200 L470 178 L480 178 L484 168 L490 181 L495 176 L499 192 L506 198 L512 190 L520 200 L528 193 L534 197 L539 182 L544 186 L549 166 L556 172 L560 162 L576 162 L576 ${H}z" fill="${I}"/>`;
  s+=`<path d="M484 168 L498 158 M549 166 L538 152 M560 162 L552 150 M495 176 L506 170" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/>`;
  s+=`<path d="M499 192 L506 198 L512 190 L520 200 L528 193 L534 197 L539 182" stroke="${sun}" stroke-opacity=".8" stroke-width="1.2" fill="none"/><rect x="574" y="162" width="2" height="34" fill="${sun}" opacity=".3"/>`;
  for(let y=212;y<256;y+=15)s+=`<rect x="462" y="${y}" width="114" height="1" fill="${sun}" opacity=".1"/>`;
  // kıvılcımlar
  for(let i=0;i<16;i++)s+=`<circle cx="${N(496+r()*46)}" cy="${N(96+r()*84)}" r="${N(.7+r()*1.1)}" fill="${i%4?sun:"#fff"}" opacity="${(.35+r()*.5).toFixed(2)}"/>`;
  // yardımcı bina (solda alçak)
  s+=`<rect x="404" y="222" width="58" height="${H-222}" fill="${I}"/><rect x="460" y="222" width="2" height="${H-222}" fill="${sun}" opacity=".25"/>`;
  // soğutma göleti: düz, karanlık su + kıyıda ince ışık
  s+=`<rect y="${H}" width="800" height="${384-H}" fill="url(#${uid}cw)"/><rect y="${H}" width="800" height="1.2" fill="${sun}" opacity=".22"/><ellipse cx="520" cy="${H+1}" rx="190" ry="11" fill="url(#${uid}cg)" opacity=".45"/>`;
  for(let i=0;i<7;i++){const x=20+r()*230,y=318+r()*56;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(20+r()*36)}" height="1" fill="${s2}" opacity=".16"/>`}
  // Pripyat kıyısı
  s+=`<path d="M0 306 Q150 296 250 312 Q296 322 318 384 L0 384z" fill="${I}"/>`;
  // dönme dolap (yalnız siluet)
  const DX=258,DY=258,DR=44;let d=`<circle cx="${DX}" cy="${DY}" r="${DR}" fill="none" stroke="${I}" stroke-width="2.4"/><circle cx="${DX}" cy="${DY}" r="${DR-9}" fill="none" stroke="${I}" stroke-width="1"/><circle cx="${DX}" cy="${DY}" r="5" fill="${I}"/>`;
  for(let i=0;i<12;i++){const a=i/12*6.283+.26,c=Math.cos(a),k=Math.sin(a),x=DX+c*DR,y=DY+k*DR;
    d+=`<path d="M${DX} ${DY} L${N(x)} ${N(y)}" stroke="${I}" stroke-width="1.1"/><path d="M${N(x-5)} ${N(y+2)} L${N(x)} ${N(y-1.6)} L${N(x+5)} ${N(y+2)} L${N(x+4)} ${N(y+9)} L${N(x-4)} ${N(y+9)}z" fill="${I}"/>`}
  d+=`<path d="M${DX} ${DY} L${DX-24} 314 M${DX} ${DY} L${DX+24} 314 M${DX-13} 288 L${DX+13} 288" stroke="${I}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  s+=d+`<path d="M${N(DX+DR*.72)} ${N(DY-DR*.72)} A${DR} ${DR} 0 0 1 ${DX+DR} ${DY}" stroke="${sun}" stroke-opacity=".35" stroke-width="1" fill="none"/>`;
  // Pripyat'ın panel blokları: çoğu pencere karanlık, birkaçı ışıklı
  const blok=(x,y,w,dx,dy)=>{let g=`<rect x="${x}" y="${y}" width="${w}" height="${384-y}" fill="${I}"/><rect x="${x+w-2}" y="${y}" width="2" height="${312-y}" fill="${sun}" opacity=".3"/><rect x="${N(x+w*.2)}" y="${y-6}" width="${N(w*.24)}" height="6" fill="${I}"/><path d="M${N(x+w*.7)} ${y} L${N(x+w*.7)} ${y-9} L${N(x+w*.7-5)} ${y-17} M${N(x+w*.7)} ${y-9} L${N(x+w*.7+5)} ${y-17}" stroke="${I}" stroke-width="1.1" fill="none"/>`;
    for(let yy=y+9;yy<300;yy+=dy)for(let xx=x+6;xx<x+w-9;xx+=dx){const q=r();g+=`<rect x="${N(xx)}" y="${yy}" width="${N(dx*.5)}" height="${N(dy*.46)}" fill="${q<.13?sun:s2}" opacity="${q<.13?(.5+r()*.35).toFixed(2):".14"}"/>`}
    return g};
  s+=blok(-6,214,54,10,11)+blok(56,150,56,10,11)+blok(122,198,72,11,12);
  // kıyı ağaçları
  for(let i=0;i<7;i++){const x=190+r()*34,q=7+r()*7;s+=`<ellipse cx="${N(x)}" cy="${N(311-q*.6)}" rx="${N(q*.8)}" ry="${N(q)}" fill="${I}"/>`}
  return s;
},
"stalingrad-muharebesi-1942":(P,r)=>{
  // Karlı kış günü Volga kıyısı: solda yıkık tahıl silosu, testere çatılı fabrika ve kırık bacalar; alçak soğuk güneş, uçuşan kar, karda uzak küçük bir yürüyüş kolu, kıyıda buz yığıntısı.
  // Sağ alt (x≳320, y≳270) yalnız donmuş Volga'nın düz buzu: yıl yazısı oraya biniyor, figür/nesne yok.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, SX=566, SY=206, U=250;
  let s=`<defs><radialGradient id="${uid}sg"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity=".16"/></linearGradient><linearGradient id="${uid}sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".46"/><stop offset="1" stop-color="${sun}" stop-opacity=".8"/></linearGradient></defs>`;
  // kış pusu + alçak, soluk güneş (önünden geçen pus şeritleriyle)
  s+=`<rect y="150" width="800" height="100" fill="${sun}" opacity=".08"/><ellipse cx="${SX}" cy="${SY}" rx="230" ry="120" fill="url(#${uid}sg)"/><circle cx="${SX}" cy="${SY}" r="19" fill="${sun}" opacity=".9"/><circle cx="${SX}" cy="${SY}" r="30" fill="${sun}" opacity=".16"/>`;
  for(const [x,y,w,o] of [[470,198,150,.5],[520,212,170,.55],[390,176,210,.2],[600,160,190,.16],[90,132,260,.14]])s+=`<rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="${s2}" opacity="${o}"/>`;
  // karşı kıyı: alçak, uzak yıkıntı çizgisi
  let uz=`<rect x="300" y="${U-4}" width="500" height="6" fill="${f2}"/>`;
  for(let x=326;x<800;){const w=8+r()*20,h=3+r()*13;uz+=`<path d="M${N(x)} ${U} L${N(x)} ${N(U-h)} L${N(x+w*.4)} ${N(U-h-r()*4)} L${N(x+w*.6)} ${N(U-h*.5)} L${N(x+w)} ${N(U-h*.8)} L${N(x+w)} ${U}z" fill="${f2}"/>`;if(r()<.22)uz+=`<rect x="${N(x+w*.5)}" y="${N(U-h-14-r()*10)}" width="2" height="26" fill="${f2}"/>`;x+=w+r()*14}
  s+=`<g opacity=".85">${uz}</g>`;
  // donmuş Volga: düz buz, güneşin soluk yansıması
  s+=`<rect y="${U}" width="800" height="134" fill="${s2}"/><rect y="${U}" width="800" height="134" fill="url(#${uid}sb)"/><ellipse cx="${SX}" cy="${U+7}" rx="120" ry="5" fill="${sun}" opacity=".4"/><ellipse cx="${SX}" cy="${U+22}" rx="70" ry="9" fill="${sun}" opacity=".13"/>`;
  for(let i=0;i<14;i++){const x=326+r()*440,y=U+3+r()*16;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(20+r()*50)}" height="1" fill="${i%3?sun:"#fff"}" opacity="${(.2+r()*.25).toFixed(2)}"/>`}
  // yakın kıyı: karla kaplı sol yaka (güneşe bakan kenarı aydınlık)
  const KY="M0 258 L150 256 Q262 258 304 268 Q324 290 312 326 Q302 360 286 384 L0 384z";
  s+=`<path d="M0 262 L304 268 Q334 290 322 330 Q312 362 298 384 L0 384z" fill="${f2}" opacity=".55"/><path d="${KY}" fill="${f1}"/><path d="${KY}" fill="url(#${uid}sk)"/>`;
  s+=`<path d="M40 300 Q150 288 300 296 M0 344 Q130 330 292 352" stroke="${f1}" stroke-opacity=".35" stroke-width="2" fill="none"/>`;
  // arkadaki kırık baca + duman (rüzgârla sola savruluyor)
  const baca=(x,y0,t,w,k,c)=>{let g=`<path d="M${x-w} ${y0} L${N(x-w*.66)} ${t+(k?7:0)}`+(k?` L${N(x-w*.2)} ${t} L${N(x+w*.16)} ${t+9} L${N(x+w*.66)} ${t+3}`:` L${N(x+w*.66)} ${t}`)+` L${x+w} ${y0}z" fill="${c}"/>`;
    if(!k)g+=`<rect x="${N(x-w*.82)}" y="${t-3}" width="${N(w*1.64)}" height="4" fill="${c}"/>`;
    return g+`<path d="M${N(x+w*.62)} ${t+12} L${N(x+w*.94)} ${y0-4}" stroke="${sun}" stroke-opacity=".45" stroke-width="1.2"/><rect x="${N(x-w*.76)}" y="${N(t+(y0-t)*.3)}" width="${N(w*1.52)}" height="1.2" fill="${sun}" opacity=".16"/>`};
  for(let i=0;i<9;i++){const q=i/8;s+=`<ellipse cx="${N(236-q*150-r()*8)}" cy="${N(140-q*46+Math.sin(q*5)*7)}" rx="${N(9+q*30)}" ry="${N(5+q*11)}" fill="${f2}" opacity="${(.5-q*.34).toFixed(2)}"/>`}
  s+=baca(16,262,176,7,1,f2);
  // --- tahıl silosu: dikey silo dişleri, uçta yüksek kule, mermi gedikleri ---
  s+=`<path d="M38 264 L38 160 L45 158 L47 151 L58 153 L62 146 L100 146 L100 118 L106 117 L108 109 L118 111 L123 104 L134 107 L134 119 L138 119 L138 150 L134 156 L134 264z" fill="${I}"/>`;
  for(let x=47;x<98;x+=10)s+=`<rect x="${x}" y="162" width="1.2" height="102" fill="${sun}" opacity=".13"/>`;
  s+=`<rect x="131.6" y="121" width="2.4" height="143" fill="${sun}" opacity=".42"/><rect x="100" y="146" width="34" height="1.2" fill="${sun}" opacity=".2"/><path d="M38 160 L45 158 M47 151 L58 153 M62 146 L100 146 M108 109 L118 111 M124 104 L134 107" stroke="${sun}" stroke-opacity=".8" stroke-width="1.8"/>`;
  s+=`<path d="M70 184 L78 180 L83 187 L79 196 L71 194z M108 128 L115 126 L117 134 L110 137z M52 222 L58 219 L61 226 L55 230z" fill="${s2}" opacity=".9"/><path d="M112 168 L120 166 L122 176 L114 178z" fill="${sun}" opacity=".5"/>`;
  for(let c=0;c<3;c++)s+=`<rect x="${106+c*9}" y="142" width="4" height="3" fill="${s2}" opacity=".7"/>`;
  // --- fabrika: testere dişli çatı, yarısı çökmüş duvar, boş pencereler, açıkta makas ---
  s+=`<path d="M266 240 L279 226 L292 238 M279 226 L279 246 M292 238 L306 228 L314 250 M306 228 L306 252" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  s+=`<path d="M158 268 L158 232 L170 217 L170 232 L190 216 L190 232 L206 221 L212 236 L224 240 L230 228 L244 215 L244 232 L262 220 L266 238 L282 245 L290 238 L300 251 L312 256 L318 268z" fill="${f2}"/>`;
  for(let c=0;c<9;c++){const x=163+c*12;if(c!==4)s+=`<rect x="${x}" y="244" width="5" height="${c>7?10:15}" fill="${sun}" opacity="${(.3+r()*.35).toFixed(2)}"/>`}
  s+=`<path d="M158 232 L170 217 M170 232 L190 216 M190 232 L206 221 M230 228 L244 215 M244 232 L262 220" stroke="${sun}" stroke-opacity=".75" stroke-width="1.7"/>`;
  s+=baca(184,266,112,7.4,0,I)+baca(238,266,150,6.6,1,I)+baca(290,266,190,6,1,I);
  // kıyı boyunca karlı moloz
  s+=`<path d="M0 270 L14 262 L30 266 L44 259 L70 265 L96 260 L124 266 L150 261 L176 267 L210 263 L240 268 L276 264 L300 270 L318 268 L310 274 L0 276z" fill="${I}"/><path d="M14 262 L30 266 L44 259 L70 265 M150 261 L176 267 L210 263" stroke="${sun}" stroke-opacity=".55" stroke-width="1.1" fill="none"/>`;
  // karda uzak, küçük yürüyüş kolu (uzun gölgeleriyle)
  for(let i=0;i<10;i++){const x=70+i*22+r()*8,y=318-i*1.6+Math.sin(i*1.3)*1.4,h=9.4+r()*2.4;
    s+=`<path d="M${N(x)} ${N(y)} L${N(x-h*2.2)} ${N(y+h*.5)}" stroke="${I}" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/><path d="M${N(x-1.8)} ${N(y)} L${N(x-1.4)} ${N(y-h*.66)} Q${N(x+.4)} ${N(y-h*.86)} ${N(x+2)} ${N(y-h*.62)} L${N(x+1.8)} ${N(y)}z" fill="${I}"/><circle cx="${N(x+.9)}" cy="${N(y-h*.9)}" r="1.7" fill="${I}"/>`}
  // ön planda karlı yıkıntı: moloz yığını ve ayakta kalmış pencereli duvar parçası
  s+=`<path d="M0 384 L0 344 L16 336 L30 342 L52 334 L70 346 L96 350 L118 362 L150 368 L176 384z" fill="${I}"/><path d="M0 344 L16 336 L30 342 L52 334 L70 346 L96 350" stroke="${sun}" stroke-opacity=".6" stroke-width="1.4" fill="none"/><path d="M22 342 L22 306 L28 300 L31 307 L40 296 L52 299 L55 310 L64 314 L68 346 L52 336 L30 342z M36 312 L47 312 L47 328 L36 328z" fill="${I}" fill-rule="evenodd"/><path d="M40 296 L52 299 M55 310 L64 314" stroke="${sun}" stroke-opacity=".65" stroke-width="1.3"/>`;
  for(const [x,y,w,h] of [[150,270,70,4],[30,272,50,3.4],[236,273,60,3.6]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${sun}" opacity=".3"/>`;
  // kıyıya yığılmış buz parçaları (yalnız kıyı çizgisinde, x<320)
  for(let i=0;i<11;i++){const q=i/10,x=299+Math.sin(q*3.1)*10-q*14+r()*5,y=272+q*106+r()*5,w=3+r()*6;
    s+=`<path d="M${N(x-w)} ${N(y+2)} L${N(x-w*.3)} ${N(y-2-r()*4)} L${N(x+w*.5)} ${N(y-1)} L${N(x+w)} ${N(y+2.4)}z" fill="${sun}" opacity="${(.45+r()*.3).toFixed(2)}"/>`}
  // uçuşan kar (sağ alt köşeye düşmez)
  for(let i=0;i<190;i++){const x=r()*800,y=60+r()*320,q=r(),o=(.25+r()*.5).toFixed(2);if(x>308&&y>262)continue;
    s+=q<.7?`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.7+r()*1.3)}" fill="${q<.4?"#fff":sun}" opacity="${o}"/>`:`<rect x="${N(x)}" y="${N(y)}" width="${N(3+r()*3)}" height="1" rx=".5" transform="rotate(158 ${N(x)} ${N(y)})" fill="#fff" opacity="${o}"/>`}
  return s;
},
"normandiya-cikarmasi-1944":(P,r)=>{
  /* 6 Haziran 1944 şafağı, kıyıdan bakış: fırtına bulutlarının arasından doğan gün, ufukta gemi kalabalığı ve baraj balonları,
     kıyıya yaklaşan çıkarma botları; solda yamaç ve kumsalda çelik engeller. Sağ alt (x>320, y>270) yıl yazısı için boş: yalnız sığ su ve düz kum. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, U=206;
  const kiyi=x=>244+x*.03+x*x*.000075;            // kıyı çizgisinin y'si
  let s=`<defs><radialGradient id="${uid}ng"><stop offset="0" stop-color="${sun}" stop-opacity=".7"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset="1" stop-color="${f2}"/></linearGradient><linearGradient id="${uid}nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient><linearGradient id="${uid}ny" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient></defs>`;
  // şafak: ufukta ışık kuşağı, bulut arasından yarım güneş
  s+=`<rect y="150" width="800" height="${U-150}" fill="${sun}" opacity=".1"/><ellipse cx="452" cy="${U}" rx="300" ry="120" fill="url(#${uid}ng)"/><circle cx="452" cy="${U-2}" r="27" fill="${sun}" opacity=".92"/>`;
  // fırtına bulutları: alt kenarları şafakla aydınlık
  for(const [x,y,w,h,o] of [[130,74,230,24,.6],[420,58,300,22,.55],[700,88,220,24,.6],[300,116,250,17,.5],[610,136,210,13,.45],[468,178,120,6.5,.55],[60,140,170,16,.5],[352,164,92,5,.4]])
    s+=`<ellipse cx="${x}" cy="${y+h*.34}" rx="${w*.94}" ry="${N(h*.8)}" fill="${sun}" opacity=".13"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${I}" opacity="${o}"/><ellipse cx="${x-w*.3}" cy="${y-h*.5}" rx="${N(w*.5)}" ry="${N(h*.8)}" fill="${I}" opacity="${N(o*.6)}"/>`;
  // deniz + güneşin sudaki yolu
  s+=`<rect y="${U}" width="800" height="${384-U}" fill="url(#${uid}nd)"/><rect y="${U}" width="800" height="26" fill="${sun}" opacity=".16"/>`;
  for(let i=0;i<26;i++){const y=U+3+i*i*.085+i*1.1,w=(14+i*2.2)*(.6+r()*.6);s+=`<rect x="${N(452-w/2+(r()-.5)*i*1.6)}" y="${N(y)}" width="${N(w)}" height="${N(1+i*.03)}" rx=".6" fill="${i%5?sun:"#fff"}" opacity="${(.5-i*.014).toFixed(2)}"/>`}
  for(let i=0;i<46;i++){const y=U+6+r()*52,x=r()*800;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(8+r()*20)}" height="1" fill="${r()<.6?I:sun}" opacity="${(.12+r()*.16).toFixed(2)}"/>`}
  // uzak kıyı burnu (sağda)
  s+=`<path d="M800 184 L772 186 Q742 189 724 198 L700 ${U} L800 ${U}z" fill="${f2}" opacity=".85"/>`;
  // ufuk: gemi kalabalığı (üç sıra), baraj balonları
  const gemi=(x,k,o)=>{const w=13*k,h=2.6*k,t=r();let g=`<path d="M${N(x-w)} ${N(U-h)} L${N(x+w*1.06)} ${N(U-h)} L${N(x+w*.9)} ${U+.6} L${N(x-w*.9)} ${U+.6}z"/><rect x="${N(x-w*.36)}" y="${N(U-h*2.1)}" width="${N(w*.62)}" height="${N(h*1.2)}"/>`;
    if(t<.6)g+=`<rect x="${N(x-w*.12)}" y="${N(U-h*3.2)}" width="${N(w*.2)}" height="${N(h*1.2)}"/>`;if(t>.3)g+=`<rect x="${N(x+w*.42)}" y="${N(U-h*3.7)}" width="${N(.5+k*.3)}" height="${N(h*2.8)}"/>`;
    if(t>.7)g+=`<rect x="${N(x-w*.76)}" y="${N(U-h*1.5)}" width="${N(w*.26)}" height="${N(h*.6)}"/>`;
    return `<g fill="${I}" opacity="${o}">${g}</g>`};
  for(let x=206;x<700;x+=5+r()*7)s+=`<rect x="${N(x)}" y="${N(U-1.6-r()*1.6)}" width="${N(2+r()*5)}" height="3" fill="${f2}" opacity=".7"/>`;
  for(let x=214;x<694;x+=15+r()*13)s+=gemi(x,.45+r()*.25,.62);
  const B=[];for(let x=226;x<690;x+=27+r()*26){const k=.8+r()*.75;s+=gemi(x,k,.95);B.push([x,k])}
  B.forEach(([x,k],i)=>{if(i%2)return;const by=U-22-r()*34,bx=x+4+r()*10,q=.7+r()*.5;
    s+=`<path d="M${N(x)} ${N(U-k*4)} L${N(bx)} ${N(by+2)}" stroke="${I}" stroke-width=".5" opacity=".5"/><g fill="${I}" opacity=".88"><ellipse cx="${N(bx)}" cy="${N(by)}" rx="${N(6.4*q)}" ry="${N(2.5*q)}"/><path d="M${N(bx+4.4*q)} ${N(by)} L${N(bx+8.6*q)} ${N(by-3.2*q)} L${N(bx+7.6*q)} ${N(by)} L${N(bx+8.6*q)} ${N(by+3*q)}z"/></g><ellipse cx="${N(bx-q)}" cy="${N(by+q)}" rx="${N(4.4*q)}" ry="${N(.8*q)}" fill="${sun}" opacity=".3"/>`});
  // kıyıya gelen çıkarma botları: düz rampalı burun, miğfer sırası, köpüklü dümen suyu
  const bot=(x,y,k)=>{let g=`<path d="M${N(x-22*k)} ${N(y+3*k)} L${N(x-34*k)} ${N(y-10*k)} M${N(x+22*k)} ${N(y+3*k)} L${N(x+34*k)} ${N(y-10*k)}" stroke="${sun}" stroke-width="${N(.9*k+.3)}" stroke-linecap="round" opacity=".45" fill="none"/><ellipse cx="${x}" cy="${N(y+3.4*k)}" rx="${N(15*k)}" ry="${N(1.9*k)}" fill="#fff" opacity=".34"/>`;
    g+=`<path d="M${N(x-9*k)} ${N(y-8*k)} L${N(x+9*k)} ${N(y-8*k)} L${N(x+11*k)} ${N(y+3*k)} L${N(x-11*k)} ${N(y+3*k)}z" fill="${I}"/><rect x="${N(x-7.4*k)}" y="${N(y-11.4*k)}" width="${N(14.8*k)}" height="${N(9.6*k)}" fill="${I}"/><rect x="${N(x-7.4*k)}" y="${N(y-11.4*k)}" width="${N(14.8*k)}" height="${N(.9*k)}" fill="${sun}" opacity=".5"/>`;
    for(let i=-2;i<=2;i++)g+=`<circle cx="${N(x+i*3.3*k+(i%2)*k*.5)}" cy="${N(y-12.6*k)}" r="${N(1.25*k)}" fill="${I}"/>`;
    return g+`<rect x="${N(x+8.4*k)}" y="${N(y-15*k)}" width="${N(.8*k)}" height="${N(7*k)}" fill="${I}"/>`};
  for(const [x,y,k] of [[300,217,.34],[540,219,.38],[640,216,.3],[232,224,.46],[604,230,.6],[376,233,.66],[726,238,.74],[486,247,.96],[286,247,.9]])s+=bot(x,y,k);
  // sığ su, köpük çizgisi, ıslak kum
  let K="M-4 "+N(kiyi(-4));for(let x=30;x<=810;x+=30)K+=` L${x} ${N(kiyi(x)+Math.sin(x*.045)*1.8)}`;
  s+=`<path d="${K} L810 384 L-4 384z" fill="url(#${uid}nk)"/><path d="${K} L810 384 L-4 384z" fill="${sun}" opacity=".2"/><path d="${K}" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" fill="none"/><path d="${K}" stroke="${sun}" stroke-opacity=".3" stroke-width="5" fill="none" transform="translate(0 -3.4)"/><path d="${K}" stroke="${sun}" stroke-opacity=".14" stroke-width="7" fill="none" transform="translate(0 6)"/>`;
  for(let i=0;i<34;i++){const x=r()*800,y=kiyi(x)+12+r()*(120-kiyi(x)*.2);s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(16+r()*40)}" height="1" fill="${r()<.5?I:sun}" opacity="${(.08+r()*.1).toFixed(2)}"/>`}
  // çelik engeller ("Çek kirpisi"): çapraz üç kiriş; sağ alt bölgeye konmaz
  const kirpi=(x,y,k,su)=>{const a=11*k,b=12*k,w=N(2.3*k+.4);
    let g=su?`<ellipse cx="${x}" cy="${N(y+.6)}" rx="${N(a*1.3)}" ry="${N(1.4*k)}" fill="#fff" opacity=".3"/>`:`<path d="M${N(x-a)} ${N(y)} L${N(x+a*3.4)} ${N(y+b*.34)} L${N(x+a*3.2)} ${N(y+b*.52)} L${N(x-a*.4)} ${N(y+b*.2)}z" fill="${I}" opacity=".3"/>`;
    g+=`<path d="M${N(x-a)} ${N(y)} L${N(x+a*.8)} ${N(y-b*1.5)} M${N(x+a)} ${N(y-b*.06)} L${N(x-a*.86)} ${N(y-b*1.36)} M${N(x-a*.16)} ${N(y+b*.42)} L${N(x+a*.2)} ${N(y-b*1.62)}" stroke="${I}" stroke-width="${w}" stroke-linecap="square" fill="none"/>`;
    return g+`<path d="M${N(x+a*.94)} ${N(y-b*.14)} L${N(x-a*.8)} ${N(y-b*1.38)}" stroke="${sun}" stroke-width="${N(.5*k+.2)}" opacity=".55" fill="none" transform="translate(${N(.9*k)} ${N(-.9*k)})"/>`};
  for(const [x,k] of [[350,.44],[428,.48],[506,.44],[584,.4],[662,.42],[742,.38]])s+=kirpi(x,Math.min(kiyi(x)-6,265-(x-428)*.012),k,1);
  for(const [x,y,k] of [[258,274,.66],[392,266,.56]])s+=kirpi(x,y,k,1);
  for(const [x,y,k] of [[306,300,1.02],[196,292,.9],[244,338,1.5],[108,326,1.24],[150,372,1.8],[36,360,1.5]])s+=kirpi(x,y,k,0);
  // soldaki yamaç: tepesinde alçak beton mevzi, otlar
  s+=`<path d="M-4 118 L34 116 Q78 116 104 136 Q128 156 146 196 Q160 228 196 244 L246 256 L160 276 L-4 304z" fill="url(#${uid}ny)"/><path d="M-4 118 L34 116 Q78 116 104 136 Q128 156 146 196" stroke="${sun}" stroke-opacity=".34" stroke-width="1.3" fill="none"/>`;
  s+=`<path d="M18 117 L22 100 L74 100 L80 117z" fill="${I}"/><rect x="18" y="97" width="60" height="4.4" fill="${I}"/><rect x="40" y="106" width="30" height="3.4" fill="${s1}"/><rect x="18" y="97" width="60" height="1.1" fill="${sun}" opacity=".4"/>`;
  for(let i=0;i<22;i++){const x=r()*100,y=x<34?117:117+Math.max(0,x-60)*.5;if(x>12&&x<84)continue;s+=`<path d="M${N(x)} ${N(y+1)} l${N(-2+r()*4)} ${N(-4-r()*5)}" stroke="${I}" stroke-width="1" fill="none"/>`}
  for(let i=0;i<12;i++){const y=150+r()*130,x=r()*(60+(y-150)*.5);s+=`<path d="M${N(x)} ${N(y)} l${N(10+r()*18)} ${N(4+r()*7)}" stroke="${I}" stroke-width="1.2" opacity=".4" fill="none"/>`}
  return s;
},
"tutankamon-laneti-1922":(P,r)=>{
  // Krallar Vadisi, Kasım 1922 gecesi: dolunay altında kayalık tepeler; solda yamaca oyulmuş basamaklar aralık taş kapıya iniyor,
  // içeriden sızan ışıkta sandık, kaplar ve araba tekerleği silüeti; kenarda fener ve kazma. Sağ alt köşe yıl yazısı için boş (düz kum).
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ta"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".35" stop-color="${sun}" stop-opacity=".14"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}tk" cx=".62" cy=".7" r=".8"><stop offset="0" stop-color="${sun}"/><stop offset=".45" stop-color="${sun}" stop-opacity=".8"/><stop offset="1" stop-color="${s2}"/></radialGradient>`;
  s+=`<radialGradient id="${uid}tg"><stop offset="0" stop-color="${sun}" stop-opacity=".42"/><stop offset=".5" stop-color="${sun}" stop-opacity=".1"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}th" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}tz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset=".35" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}td" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient></defs>`;
  // dolunay ve hâlesi (sağ üstte, tepenin yanında)
  s+=`<circle cx="676" cy="104" r="150" fill="url(#${uid}ta)"/><circle cx="676" cy="104" r="25" fill="${sun}" opacity=".95"/><circle cx="668" cy="97" r="6" fill="${s2}" opacity=".18"/><circle cx="685" cy="112" r="4" fill="${s2}" opacity=".15"/>`;
  // uzak sırt: vadinin üstündeki sivri doğal tepe
  s+=`<path d="M230 262 L230 204 L292 190 L356 198 L420 178 L472 184 L520 152 L556 120 L590 152 L640 170 L704 162 L760 180 L800 174 L800 262Z" fill="${f1}" opacity=".8"/>`;
  s+=`<path d="M520 152 L556 120 L590 152" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4" fill="none"/>`;
  // orta sıra: yatay katmanlı, dik oluklu kayalıklar
  s+=`<path d="M290 264 L300 240 L332 232 L346 216 L378 210 L414 214 L428 230 L462 236 L492 226 L506 204 L548 196 L596 202 L616 222 L652 228 L684 218 L698 198 L742 190 L800 194 L800 264Z" fill="${f2}"/>`;
  s+=`<path d="M346 216 L378 210 L414 214 M506 204 L548 196 L596 202 M698 198 L742 190 L800 194" stroke="${sun}" stroke-opacity=".28" stroke-width="1.3" fill="none"/>`;
  let ol="";for(const [a,b,y] of [[350,412,220],[510,598,210],[702,796,202]])for(let x=a+r()*8;x<b;x+=9+r()*13)ol+=`M${N(x)} ${N(y+r()*8)}l${N(r()*3-1.5)} ${N(12+r()*18)}`;
  s+=`<path d="${ol}" stroke="${I}" stroke-opacity=".38" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;
  // kayalıkların dibinde döküntü yelpazeleri
  s+=`<path d="M318 264 L372 238 L436 264Z M470 264 L548 232 L632 264Z M664 264 L748 228 L800 246 L800 264Z" fill="${f1}" opacity=".55"/>`;
  // uzakta kazı çadırı (küçük silüet, içinde ışık)
  s+=`<path d="M446 263 L461 245 L476 263Z" fill="${I}"/><path d="M458 263 L461 253 L464 263Z" fill="${sun}" opacity=".8"/>`;
  // zemin: düz kum, ufukta ay ışığı
  s+=`<rect y="262" width="800" height="188" fill="url(#${uid}tz)"/><rect y="262" width="800" height="5" fill="${sun}" opacity=".1"/>`;
  // soldaki yamaç: girişin oyulduğu kaya kütlesi
  s+=`<path d="M0 266 L0 168 L36 150 L70 154 L102 128 L158 120 L198 136 L240 140 L268 168 L310 196 L350 234 L396 256 L444 264Z" fill="url(#${uid}th)"/>`;
  s+=`<path d="M102 128 L158 120 L198 136 L240 140 L268 168 L310 196 L350 234" stroke="${sun}" stroke-opacity=".32" stroke-width="1.5" fill="none"/>`;
  s+=`<path d="M0 190 L60 178 L120 160 L190 164 L262 190 M0 220 L50 210 L120 196 L200 198 L286 218 M256 232 L306 240 L344 254 M0 246 L70 236" stroke="${I}" stroke-opacity=".45" stroke-width="2" fill="none"/>`;
  // kapıdan yayılan ışık yamacı ve kumu hafifçe aydınlatır
  s+=`<ellipse cx="182" cy="286" rx="170" ry="120" fill="url(#${uid}tg)"/><ellipse cx="184" cy="262" rx="78" ry="46" fill="url(#${uid}tg)"/>`;
  // --- GİRİŞ: kayaya oyulmuş çukur, dip duvarı ve yan duvarlar ---
  // zemin seviyesi çukurun ağzında (y=244); kapı ve basamaklar zeminin altında kalır
  s+=`<path d="M112 244 L236 244 L236 326 L112 326Z" fill="${f2}"/><path d="M112 244 L236 244 L236 326 L112 326Z" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M112 272 H140 M208 272 H236 M112 300 H140 M208 300 H236 M126 244 V272 M222 272 V300" stroke="${I}" stroke-opacity=".5" stroke-width="1.2" fill="none"/>`;
  s+=`<path d="M112 244 L112 326 L70 384 L34 384Z" fill="${I}"/><path d="M236 244 L236 326 L278 384 L314 384Z" fill="${I}"/><path d="M236 244 L236 326 L278 384 L314 384Z" fill="url(#${uid}td)"/>`;
  // çukurun ağzı: kumdan temizlenmiş kaya kenarı
  s+=`<path d="M34 384 L112 244 L236 244 L314 384" stroke="${sun}" stroke-opacity=".38" stroke-width="1.6" fill="none"/><path d="M106 240 L242 240 L236 246 L112 246Z" fill="${f1}"/>`;
  // kapı aralığı: içerisi aydınlık
  s+=`<rect x="142" y="254" width="66" height="72" fill="url(#${uid}tk)"/>`;
  // içeride belli belirsiz hazine: araba tekerleği, sandık, uzun kaplar
  s+=`<g transform="translate(34 62) scale(.82)"><g opacity=".8"><circle cx="193" cy="282" r="15" fill="none" stroke="${I}" stroke-width="2.4"/><circle cx="193" cy="282" r="2.6" fill="${I}"/><path d="M193 267v30M180 274.5l26 15M180 289.5l26 -15" stroke="${I}" stroke-width="1.5"/></g>`;
  s+=`<g fill="${I}" opacity=".9"><path d="M165 302 Q178 291 191 302 L191 322 L165 322Z"/><rect x="163" y="301" width="30" height="3"/>`;
  s+=`<path d="M198 322 L196 306 Q195 299 199 296 L199 288 L205 288 L205 296 Q209 299 208 306 L206 322Z"/><path d="M171 297 L170 290 Q170 286 173 285 L173 281 L178 281 L178 285 Q181 286 181 290 L180 297Z"/></g>`;
  s+=`<path d="M165 305 H191 M178 304 V322" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/><circle cx="178" cy="297" r="1.1" fill="#fff" opacity=".9"/><circle cx="201" cy="292" r=".9" fill="#fff" opacity=".8"/><circle cx="186" cy="270" r=".8" fill="#fff" opacity=".7"/></g>`;
  // aralık taş kapı (sola açılmış) ve kasa gölgesi
  s+=`<path d="M142 254 L163 261 L163 321 L142 326Z" fill="${f2}"/><path d="M142 254 L163 261 L163 321 L142 326Z" fill="${I}" opacity=".35"/><path d="M163 261 L163 321" stroke="${sun}" stroke-opacity=".8" stroke-width="1.6"/>`;
  s+=`<rect x="142" y="254" width="66" height="72" fill="none" stroke="${I}" stroke-width="3"/>`;
  // basamaklar: kapıya doğru daralır; ışık basamaklara dökülür
  const ys=[326,334,344,355,368,384], hw=y=>62+(y-326)*.72, lx=y=>163-(y-326)*.3, rx=y=>208+(y-326)*.85;
  for(let i=0;i<5;i++){const a=ys[i],b=ys[i+1];
    s+=`<path d="M${N(174-hw(a))} ${a} L${N(174+hw(a))} ${a} L${N(174+hw(b))} ${b} L${N(174-hw(b))} ${b}Z" fill="${i%2?f2:f1}"/><path d="M${N(174-hw(a))} ${a} L${N(174+hw(a))} ${a} L${N(174+hw(b))} ${b} L${N(174-hw(b))} ${b}Z" fill="${I}" opacity="${(.5-i*.1).toFixed(2)}"/>`;
    s+=`<path d="M${N(lx(a))} ${a} L${N(rx(a))} ${a} L${N(rx(b))} ${b} L${N(lx(b))} ${b}Z" fill="${sun}" opacity="${(.62-i*.11).toFixed(2)}"/>`;
    s+=`<path d="M${N(174-hw(b))} ${b} L${N(174+hw(b))} ${b}" stroke="${I}" stroke-opacity=".75" stroke-width="${N(2+i*.5)}"/>`}
  // çukur kenarında gemici feneri
  s+=`<circle cx="52" cy="300" r="34" fill="url(#${uid}tg)"/><g transform="translate(52 314)"><path d="M-7 0 L7 0 L6 -4 L-6 -4Z" fill="${I}"/><path d="M-5 -4 Q-8 -12 -4 -19 L4 -19 Q8 -12 5 -4Z" fill="${sun}" opacity=".9"/><path d="M-5 -19 L5 -19 L3 -24 L-3 -24Z" fill="${I}"/><path d="M-8 -6 Q-13 -20 0 -31 Q13 -20 8 -6" stroke="${I}" stroke-width="1.5" fill="none"/><path d="M-5 -4 Q-8 -12 -4 -19 M5 -4 Q8 -12 4 -19" stroke="${I}" stroke-width="1.2" fill="none"/></g>`;
  // moloz yığını, sepet ve kazma (kazının izi)
  s+=`<path d="M0 384 L0 338 Q14 326 28 340 Q38 350 40 384Z" fill="${I}"/><path d="M12 344 L24 300" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/><path d="M11 306 Q25 293 39 303" stroke="${I}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  for(let i=0;i<6;i++)s+=`<circle cx="${N(6+r()*44)}" cy="${N(346+r()*30)}" r="${N(2+r()*3)}" fill="${I}" opacity=".8"/>`;
  return s;
},
"gagarin-vostok-1-1961":(P,r)=>{
  /* Baykonur'da sabah: açılmış kafes kolların arasından yükselen Vostok roketi, alev ve duman, bozkıra uzanan ray, alçak güneş.
     Sitede başlık ~2.3:1 kırpılır ve "1961" yazısı sağ altta x≈320'den başlar: roket ve rampa x<310'da; sağ alt yalnız düz bozkır. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, UF=322;
  let s=`<defs><radialGradient id="${uid}gh"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset=".35" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}ga"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".4" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}gz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}gk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f1}" stop-opacity=".85"/><stop offset=".6" stop-color="${f1}" stop-opacity=".25"/><stop offset="1" stop-color="${f1}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${sun}"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient></defs>`;

  // --- gökyüzü: sönmekte olan yıldızlar, alçak sabah güneşi, ince bulut şeritleri ---
  for(let i=0;i<46;i++){const x=r()*800,y=r()*190;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(r()*1.1+.3)}" fill="#fff" opacity="${(.5*(1-y/200)*r()+.06).toFixed(2)}"/>`}
  s+=`<circle cx="612" cy="232" r="210" fill="url(#${uid}gh)"/><circle cx="612" cy="232" r="23" fill="${sun}"/>`;
  for(const [x,y,w,h,o] of [[436,212,160,4,.3],[650,194,150,3.4,.26],[496,250,270,4,.36],[330,172,116,3,.15],[690,150,96,2.6,.12]])s+=`<path d="M${x} ${y} Q${x+w/2} ${y-h*2.4} ${x+w} ${y} Q${x+w/2} ${y-h*.4} ${x} ${y}z" fill="${sun}" opacity="${o}"/>`;

  // --- bozkır: dümdüz ufuk, uzakta alçak sığınak ve direkler (solda) ---
  s+=`<rect y="${UF}" width="800" height="${384-UF}" fill="url(#${uid}gz)"/>`;
  s+=`<path d="M0 ${UF} L800 ${UF}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/>`;
  s+=`<path d="M470 ${UF+1} L760 ${UF+1}" stroke="${sun}" stroke-opacity=".5" stroke-width="2"/>`;
  s+=`<path d="M18 ${UF} l0 -9 l34 0 l6 -5 l22 0 l0 14z" fill="${I}" opacity=".8"/><path d="M68 ${UF-14} l0 -22 M30 ${UF-9} l0 -12" stroke="${I}" stroke-width="1.6"/>`;
  // demiryolu: roket rampaya trenle gelir
  s+=`<g stroke="${I}" fill="none"><path d="M-10 366 Q70 344 150 ${UF+4}" stroke-width="3.4"/><path d="M40 386 Q112 352 168 ${UF+4}" stroke-width="3"/></g>`;
  s+=`<g stroke="${sun}" stroke-opacity=".45" stroke-width="1" fill="none"><path d="M-10 364 Q70 342 150 ${UF+2.6}"/><path d="M40 384 Q112 350 168 ${UF+2.6}"/></g>`;
  for(let i=0;i<9;i++){const t=i/9,x=158-t*t*150-t*14,y=UF+5+t*t*46+t*10,w=4+t*20;s+=`<path d="M${N(x-w*.5)} ${N(y+w*.1)} L${N(x+w*.6)} ${N(y+w*.34)}" stroke="${I}" stroke-width="${N(1.6+t*2.6)}"/>`}

  // --- rampa: beton tabla + geriye açılmış dört kafes kol ("lale") ---
  const RX=196;
  const kafes=(x1,y1,x2,y2,w,n)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L*w,ny=dx/L*w;
    let d=`M${N(x1-nx)} ${N(y1-ny)} L${N(x2-nx*.5)} ${N(y2-ny*.5)} M${N(x1+nx)} ${N(y1+ny)} L${N(x2+nx*.5)} ${N(y2+ny*.5)} M${N(x1-nx)} ${N(y1-ny)}`;
    for(let i=1;i<=n;i++){const t=i/n,k=(1-t*.5)*(i%2?1:-1);d+=` L${N(x1+dx*t+nx*k)} ${N(y1+dy*t+ny*k)}`}
    return `<path d="${d}" stroke="${I}" stroke-width="1.7" fill="none" stroke-linejoin="round"/>`};
  s+=kafes(RX-32,304,RX-120,188,9,11)+kafes(RX+32,304,RX+114,192,9,11);
  s+=kafes(RX-46,306,RX-150,250,6,8)+kafes(RX+44,306,RX+112,262,6,6);
  s+=`<path d="M${RX-120} 188 l-10 -4 M${RX+114} 192 l10 -4" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`;

  // --- alev ışığı + duman (rampanın iki yanına yayılır; sağda x<312'de biter) ---
  s+=`<circle cx="${RX}" cy="296" r="120" fill="url(#${uid}ga)"/>`;
  for(let i=0;i<70;i++){const sol=i%3!==0,t=r(),d=(sol?168:100)*t,x=RX+(sol?-1:1)*(10+d),q=(13+r()*24)*(1-t*.5),y=320-q*.6-r()*34*(1-t)*(1-t);
    s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(q)}" fill="${i%4?sun:s2}" opacity="${(.09+r()*.15*(1-t*.4)).toFixed(2)}"/>`}
  for(const [x,y,q] of [[-150,306,15],[-118,296,22],[-82,288,27],[-46,282,26],[42,284,25],[76,294,22],[100,306,15]])s+=`<circle cx="${RX+x}" cy="${y}" r="${q}" fill="${sun}" opacity=".2"/><path d="M${RX+x-q*.9} ${N(y-q*.44)} A${q} ${q} 0 0 1 ${N(RX+x+q*.5)} ${N(y-q*.87)}" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M${RX-66} ${UF+2} l-10 -14 l152 0 l-10 14z" fill="${I}"/><path d="M${RX-76} ${UF-12} l152 0" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3"/>`;

  // --- Vostok roketi: (0,0)=lüle hizası; gövde yukarı doğru −y ---
  s+=`<g transform="translate(${RX} 270) scale(.87)" stroke-linejoin="round">`;
  // alev
  s+=`<path d="M-30 2 Q-35 24 -17 41 Q-7 31 0 45 Q7 31 17 41 Q35 24 30 2z" fill="url(#${uid}gf)"/><path d="M-12 2 Q-14 18 0 31 Q14 18 12 2z" fill="#fff" opacity=".85"/>`;
  // yan iticiler (konik), çekirdek gövde, öndeki itici
  const yan=k=>`<path d="M${7*k} -116 L${28*k} -34 L${32*k} 0 L${10*k} 0 L${8*k} -40z" fill="${sun}" stroke="${I}" stroke-width="1.5"/>`;
  s+=`<path d="M-9 -152 L9 -152 L9 0 L-9 0z" fill="${sun}" stroke="${I}" stroke-width="1.5"/>`+yan(-1)+yan(1);
  s+=`<path d="M0 -112 L-9 -36 L-11 0 L11 0 L9 -36z" fill="${sun}" stroke="${I}" stroke-width="1.5"/>`;
  s+=`<path d="M-32 0 l3 7 l8 0 l2 -7 M-11 0 l2 8 l18 0 l2 -8 M19 0 l2 7 l8 0 l3 -7" fill="${I}"/>`;
  // kafes ara bölme, üst kademe, burun kaplaması
  s+=`<path d="M-9 -152 L-7 -162 L7 -162 L9 -152 M-9 -152 L-2 -162 L3 -152 L7 -162 M-7 -162 L-3 -152 L2 -162 L9 -152" stroke="${I}" stroke-width="1.4" fill="none"/>`;
  s+=`<path d="M-7.5 -162 L7.5 -162 L7.5 -180 L-7.5 -180z" fill="${sun}" stroke="${I}" stroke-width="1.5"/>`;
  s+=`<path d="M-7.5 -180 L-9 -184 L-9 -204 Q-8 -217 0 -222 Q8 -217 9 -204 L9 -184 L7.5 -180z" fill="${sun}" stroke="${I}" stroke-width="1.5"/>`;
  // gölge yanı (sol) ve bölme çizgileri
  s+=`<path d="M-9 -204 Q-8 -217 0 -222 Q8 -217 9 -204 L9 -184 L7.5 -180 L7.5 -162 L9 -152 L9 -122 L28 -34 L32 0 L-32 0 L-28 -34 L-9 -122 L-9 -152 L-7.5 -162 L-7.5 -180 L-9 -184z" fill="url(#${uid}gk)"/>`;
  s+=`<path d="M-9 -196 L9 -196 M-7.5 -171 L7.5 -171 M-9 -132 L9 -132 M-24 -52 L-9 -52 M9 -52 L24 -52 M-8 -30 L8 -30" stroke="${I}" stroke-opacity=".5" stroke-width="1.2" fill="none"/>`;
  s+=`<path d="M8 -204 L8 -185 M6.4 -179 L6.4 -163 M27 -34 L30.6 -2 M10.4 -108 L26.6 -38" stroke="#fff" stroke-opacity=".9" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  s+=`</g>`;
  return s;
},
"waterloo-muharebesi-1815":(P,r)=>{
  // Waterloo, 18 Haziran 1815 akşamüstü: yağmur sonrası açan gök ve batan güneş; solda duvarlı çiftlik (dumanı tüter), sırtta piyade kareleri,
  // yamaca tırmanan zırhlı süvari dalgası, önde çamura saplanmış top. Sağ alt köşe yıl yazısı için boş: yalnız çamurlu tarla ve su birikintisi.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}wg"><stop offset="0" stop-color="${sun}" stop-opacity=".8"/><stop offset=".3" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}wz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset=".55" stop-color="${f1}"/><stop offset="1" stop-color="${f1}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}wi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient></defs>`;
  // batan güneş (uzak sırtın ardında) ve ışıması
  s+=`<circle cx="128" cy="225" r="250" fill="url(#${uid}wg)"/><circle cx="128" cy="225" r="36" fill="${sun}" opacity=".95"/>`;
  // dağılan yağmur bulutları: yatay, yırtık şeritler; alt kenarları güneşle aydınlık
  for(const [x,y,w,h,o] of [[-40,40,330,20,.5],[250,28,380,16,.45],[560,52,300,22,.5],[90,84,300,14,.4],[420,96,330,16,.42],[-30,128,210,10,.3],[300,140,260,9,.3],[610,134,230,12,.36],[470,172,220,6,.24]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.2+r()*30)}" y="${N(y-h*.5)}" width="${N(w*.5)}" height="${N(h*.9)}" rx="${N(h*.45)}" fill="${I}" opacity="${o}"/>`;
    s+=`<rect x="${N(x+w*.08)}" y="${N(y+h-1)}" width="${N(w*.62)}" height="1.6" rx=".8" fill="${sun}" opacity="${(.5-x/1600).toFixed(2)}"/>`}
  // uzak sırt (karşı yaka) ve vadi tabanı
  s+=`<path d="M0 232 Q70 222 150 229 Q240 237 330 228 Q430 219 540 230 L540 252 L0 252z" fill="${f1}" opacity=".8"/>`;
  s+=`<rect y="240" width="800" height="160" fill="url(#${uid}wz)"/><rect y="240" width="800" height="14" fill="${sun}" opacity=".13"/>`;
  s+=`<ellipse cx="128" cy="300" rx="330" ry="66" fill="url(#${uid}wg)" opacity=".4"/>`;
  // sağda yükselen sırt (savunmanın tutunduğu yamaç)
  const sirt="M318 268 Q430 252 520 227 Q610 201 700 196 Q760 194 800 200";
  s+=`<path d="${sirt} L800 330 Q520 330 318 268z" fill="url(#${uid}ws)"/><path d="${sirt} L800 330 Q520 330 318 268z" fill="url(#${uid}wi)"/><path d="${sirt}" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="1.5"/>`;

  // --- sırtta piyade kareleri: içi boş dörtgenler, süngüler dışa dönük ---
  const kare=(cx,cy,w,h)=>{const e=h*.4,a=[cx-w/2+e,cy-h/2],b=[cx+w/2+e,cy-h/2],c=[cx+w/2-e,cy+h/2],d=[cx-w/2-e,cy+h/2],k=h/15;
    let g=`<ellipse cx="${N(cx)}" cy="${N(cy+h*.75)}" rx="${N(w*.62)}" ry="${N(h*.28)}" fill="${I}" opacity=".3"/>`;
    g+=`<path d="M${N(a[0])} ${N(a[1])} L${N(b[0])} ${N(b[1])} L${N(c[0])} ${N(c[1])} L${N(d[0])} ${N(d[1])}z" fill="${sun}" fill-opacity=".2" stroke="${I}" stroke-width="${N(5*k)}" stroke-linejoin="round"/>`;
    let sg="";
    for(const [p,q,ux,uy] of [[a,b,.25,-1],[d,c,.3,1],[a,d,-1,-.35],[b,c,1,-.35]]){const n=Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/(4.2*k));
      for(let i=0;i<=n;i++){const x=p[0]+(q[0]-p[0])*i/n,y=p[1]+(q[1]-p[1])*i/n-3*k,L=(7+r()*2.5)*k;sg+=`M${N(x)} ${N(y)}l${N(ux*L)} ${N(uy*L*.55-L*.5)}`}}
    g+=`<path d="${sg}" stroke="${I}" stroke-width="${N(Math.max(.8,.95*k))}" fill="none" stroke-linecap="round"/>`;
    // başlar (noktalı sıra) ve ön yüzde ince ışık
    g+=`<path d="M${N(d[0])} ${N(d[1]-4*k)} L${N(c[0])} ${N(c[1]-4*k)}" stroke="${I}" stroke-width="${N(4.4*k)}" stroke-linecap="round" stroke-dasharray="0 ${N(4.6*k)}"/><path d="M${N(a[0])} ${N(a[1]-4*k)} L${N(b[0])} ${N(b[1]-4*k)}" stroke="${I}" stroke-width="${N(3.8*k)}" stroke-linecap="round" stroke-dasharray="0 ${N(4.6*k)}"/>`;
    return g+`<path d="M${N(d[0]+2)} ${N(d[1]+.5)} L${N(c[0]-2)} ${N(c[1]+.5)}" stroke="${sun}" stroke-opacity=".5" stroke-width="${N(1.2*k)}" stroke-dasharray="${N(2.2*k)} ${N(2.4*k)}"/>`};
  // tüfek ve top dumanı (yumuşak kümeler)
  const duman=(x,y,k,dx,dy,o)=>{let g="";for(let i=0;i<6;i++){const t=i/5;g+=`<ellipse cx="${N(x+t*dx+(r()-.5)*8*k)}" cy="${N(y+t*dy+(r()-.5)*5*k)}" rx="${N((5+t*12)*k)}" ry="${N((3.6+t*7.5)*k)}" fill="${sun}" opacity="${(o*(1-t*.72)).toFixed(2)}"/>`}return g};
  s+=kare(626,213,40,10)+kare(722,209,42,10.5);
  s+=duman(596,214,.7,-22,-22,.3)+duman(690,210,.7,-24,-24,.28);
  s+=kare(586,239,58,16)+kare(676,230,54,15)+kare(764,237,58,16);
  s+=duman(546,241,1,-26,-34,.36)+duman(637,233,.9,-24,-30,.32)+duman(725,238,.9,-22,-30,.3);
  for(const [x,y] of [[549,242],[640,234],[728,239]])s+=`<circle cx="${x}" cy="${y}" r="2.4" fill="${sun}"/><circle cx="${x}" cy="${y}" r="1" fill="#fff" opacity=".8"/>`;

  // --- duvarlı çiftlik (vadide, güneşin önünde siluet) ---
  s+=duman(286,224,1.5,70,-64,.34)+duman(312,220,1.1,52,-40,.26);
  let cf=`<g fill="${I}">`;
  for(const [x,y,q] of [[214,253,9],[228,246,12],[203,257,7]])cf+=`<circle cx="${x}" cy="${y}" r="${q}"/><circle cx="${x+q*.6}" cy="${y+q*.3}" r="${q*.75}"/><rect x="${x-1}" y="${y}" width="2.4" height="${268-y}"/>`;
  cf+=`<path d="M240 266 L240 253 L352 251 L352 266z"/><path d="M246 264 L246 242 L242 242 L253 227 L298 226 L306 241 L302 241 L302 264z"/><path d="M308 264 L308 238 L304 238 L323 221 L343 237 L339 237 L339 264z"/><rect x="331" y="222" width="4.4" height="10"/><rect x="264" y="240" width="20" height="12"/></g>`;
  cf+=`<path d="M242 242 L253 227 L298 226 M304 238 L323 221" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3"/><path d="M240 253 L352 251" stroke="${sun}" stroke-opacity=".3" stroke-width="1"/>`;
  cf+=`<path d="M268 266 L268 258 Q274 252 280 258 L280 266z" fill="${sun}" opacity=".55"/><rect x="316" y="246" width="3.4" height="4.4" fill="${sun}" opacity=".85"/><rect x="326" y="246" width="3.4" height="4.4" fill="${sun}" opacity=".7"/><rect x="255" y="247" width="3" height="3.6" fill="${sun}" opacity=".6"/>`;
  s+=`<ellipse cx="296" cy="268" rx="96" ry="5" fill="${I}" opacity=".35"/>${cf}`;

  // --- zırhlı süvari dalgası: yamaca tırmanan atlılar (miğfer sorgucu, havada kılıç) ---
  const zs=(x,y,k)=>{
    let g=`<ellipse cx="${N(x)}" cy="${N(y+1)}" rx="${N(36*k)}" ry="${N(3.6*k)}" fill="${I}" opacity=".32"/><g transform="translate(${N(x)} ${N(y)}) scale(${k}) rotate(-7)">`;
    g+=`<g stroke="${I}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M17 -28 L31 -19 L39 -9"/><path d="M11 -27 L23 -14 L20 -3"/><path d="M-18 -27 L-30 -15 L-41 -9"/><path d="M-12 -27 L-18 -12 L-29 -4"/><path d="M-26 -40 Q-44 -43 -51 -31" stroke-width="5.5"/></g>`;
    g+=`<g fill="${I}"><ellipse cx="0" cy="-34" rx="24" ry="11"/><circle cx="-16" cy="-35" r="12"/><path d="M10 -43 L27 -62 Q33 -69 40 -63 L51 -53 L47 -46 L36 -52 L25 -30z"/><path d="M30 -65 l2 -8 l4 7z"/><path d="M-7 -43 L-4 -67 L8 -67 L9 -43z"/><circle cx="2.5" cy="-73" r="5.6"/><path d="M-4 -75 Q2 -85 9 -76 L10.5 -72 L-3.5 -72z"/></g>`;
    g+=`<path d="M0 -81 Q-13 -86 -18 -70" stroke="${sun}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/><path d="M5 -62 L17 -75" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M17 -75 Q26 -93 40 -100" stroke="${sun}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    return g+`<path d="M-1 -63 L6 -51" stroke="${sun}" stroke-opacity=".8" stroke-width="2.6" stroke-linecap="round"/></g>`};
  const dalga=[[400,255,.28],[436,250,.27],[472,243,.27],[506,235,.26],[376,268,.42],[420,264,.41],[462,257,.4],[502,248,.38]];
  for(const [x,y,k] of dalga)for(let i=0;i<3;i++)s+=`<circle cx="${N(x-(34+i*12)*k+r()*4)}" cy="${N(y-(4+i*5)*k)}" r="${N((6+i*3)*k)}" fill="#fff" opacity="${(.16-i*.04).toFixed(2)}"/>`;
  for(const [x,y,k] of dalga)s+=zs(x,y,k);

  // su birikintileri: solda güneşin kırık yansıması, sağ altta yalnız soluk çizgiler
  for(let i=0;i<9;i++){const t=i/8,w=(26+t*60)*(.6+r()*.5);s+=`<rect x="${N(128-w/2+(r()-.5)*30)}" y="${N(274+t*62)}" width="${N(w)}" height="${N(1.3+t*1.3)}" rx="1" fill="${sun}" opacity="${(.36-t*.14).toFixed(2)}"/>`}
  for(const [x,y,w] of [[380,304,150],[520,330,190],[410,358,220],[640,312,120]])s+=`<rect x="${x}" y="${y}" width="${w}" height="1.5" rx=".8" fill="${sun}" opacity=".09"/>`;
  for(let i=0;i<14;i++){const x=r()*800,y=290+r()*88;s+=`<path d="M${N(x)} ${N(y)} l${N(16+r()*26)} 0" stroke="${I}" stroke-opacity=".14" stroke-width="1.5" stroke-linecap="round"/>`}

  // --- ön planda çamura saplanmış top ---
  let tp=`<g transform="translate(150 352) rotate(5) scale(1.14)">`;
  const teker=(cx,cy,R,o)=>{let g=`<g opacity="${o}"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${I}" stroke-width="6.5"/>`,d="";
    for(let i=0;i<12;i++){const a=i*Math.PI/6+.2;d+=`M${cx} ${cy}L${N(cx+Math.cos(a)*R)} ${N(cy+Math.sin(a)*R)}`}
    return g+`<path d="${d}" stroke="${I}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="7.5" fill="${I}"/></g>`};
  tp+=teker(16,-36,38,.6);
  tp+=`<path d="M6 -40 L-104 6 L-110 16 L-96 18 L10 -22z" fill="${I}"/>`;
  tp+=`<g transform="rotate(-13 0 -44)"><path d="M-50 -55 L112 -51 L112 -37 L-50 -32z" fill="${I}"/><circle cx="-56" cy="-43.5" r="6" fill="${I}"/><rect x="108" y="-54" width="10" height="20" rx="2.5" fill="${I}"/><rect x="-36" y="-57" width="6" height="27" rx="2" fill="${I}"/><rect x="26" y="-55" width="5" height="22" rx="2" fill="${I}"/><path d="M-48 -55.5 L108 -52" stroke="${sun}" stroke-opacity=".6" stroke-width="1.6"/></g>`;
  tp+=teker(0,-34,40,1)+`<path d="M-36.5 -50 A40 40 0 0 1 -6 -73.5" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1.6"/><circle cx="0" cy="-34" r="2.6" fill="${sun}" opacity=".7"/></g>`;
  s+=`<ellipse cx="170" cy="352" rx="150" ry="9" fill="${I}" opacity=".4"/>${tp}`;
  // çamur: tekeri yutan koyu toprak + teker izleri
  s+=`<path d="M0 400 L0 352 Q50 342 104 346 Q150 336 204 346 Q262 356 318 386 L318 400z" fill="${I}"/>`;
  s+=`<path d="M40 372 Q130 362 250 380 M20 384 Q120 374 220 390" fill="none" stroke="${sun}" stroke-opacity=".16" stroke-width="1.4"/>`;
  // ezilmiş çavdar sapları (yalnız sol ön)
  for(let i=0;i<16;i++){const x=4+r()*104,y=356+r()*10,h=24+r()*22,e=(r()-.35)*12;s+=`<path d="M${N(x)} ${N(y)} q${N(e*.3)} ${N(-h*.6)} ${N(e)} ${N(-h)}" stroke="${I}" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="${N(x+e)}" cy="${N(y-h-3)}" rx="1.6" ry="4.4" fill="${I}" transform="rotate(${N(e*2)} ${N(x+e)} ${N(y-h-3)})"/>`}
  return s;
},
"kolomb-ilk-yolculuk-1492":(P,r)=>{
  /* 12 Ekim 1492, gece 02.00: ay ışığında üç gemi (önde nao, ileride iki karavela) dolgun yelkenle batıya gidiyor; ufukta ilk kez beliren alçak beyaz kıyı ve titrek bir ışık, gökte pusula gülü.
     Sitede başlık ~2.3:1 kırpılır, yıl yazısı sağ altta x≈320'den başlar: gemiler ve kıyı y<270'te, sağ alt yalnız sakin okyanus. Yelkenler düz: arma, simge, yazı yok. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}kg"><stop offset="0" stop-color="${sun}" stop-opacity=".42"/><stop offset=".3" stop-color="${sun}" stop-opacity=".15"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}ks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}" stop-opacity=".5"/><stop offset=".4" stop-color="${f2}" stop-opacity=".3"/><stop offset="1" stop-color="${I}" stop-opacity=".8"/></linearGradient><linearGradient id="${uid}kn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".5"/><stop offset="1" stop-color="${I}" stop-opacity="0"/></linearGradient><clipPath id="${uid}kc"><rect width="800" height="244"/></clipPath></defs>`;
  // gece göğü: üstü koyulaştır, pusula gülü ve kerte hatları (eski deniz haritası gibi)
  s+=`<rect width="800" height="230" fill="url(#${uid}kn)"/>`;
  let k="";for(let i=0;i<16;i++){const a=i*Math.PI/8;k+=`M0 0 L${N(900*Math.cos(a))} ${N(900*Math.sin(a))} `}
  s+=`<g clip-path="url(#${uid}kc)" fill="none" stroke="${sun}"><g transform="translate(112 126) scale(.86)"><path d="${k}" stroke-opacity=".09" stroke-width=".9"/><circle r="44" stroke-opacity=".22" stroke-width=".9"/><circle r="39" stroke-opacity=".12" stroke-width=".7" stroke-dasharray="1.5 4.6"/>`;
  s+=`<path d="M0 -48 L7 -7 L48 0 L7 7 L0 48 L-7 7 L-48 0 L-7 -7z" stroke-opacity=".5" stroke-width="1" fill="${sun}" fill-opacity=".08"/><path d="M0 -48 L0 0 L7 -7z M48 0 L0 0 L7 7z M0 48 L0 0 L-7 7z M-48 0 L0 0 L-7 -7z" fill="${sun}" fill-opacity=".3" stroke="none"/><path d="M22 -22 L5 0 L22 22 L0 5 L-22 22 L-5 0 L-22 -22 L0 -5z" stroke-opacity=".3" stroke-width=".8"/></g></g>`;
  // ay ve halesi, ufka yakın ince bulut şeritleri
  s+=`<circle cx="322" cy="100" r="150" fill="url(#${uid}kg)"/><circle cx="322" cy="100" r="21" fill="${sun}" opacity=".95"/><circle cx="315" cy="94" r="5" fill="${s2}" opacity=".16"/><circle cx="330" cy="107" r="3.4" fill="${s2}" opacity=".14"/>`;
  for(let i=0;i<7;i++){const x=40+r()*740,y=176+r()*56;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(70+r()*110)}" ry="${N(2.5+r()*4)}" fill="${i%2?f1:f2}" opacity="${(.3+r()*.25).toFixed(2)}"/>`}
  // okyanus
  s+=`<rect y="244" width="800" height="160" fill="${f2}"/><rect y="244" width="800" height="160" fill="url(#${uid}ks)"/>`;
  for(let i=0;i<9;i++){const y=254+i*14+r()*4,o=r()*160;let d=`M${N(-180+o)} ${N(y)}`;
    for(let x=-180;x<820;x+=140+i*16)d+=` q${N(35+i*4)} ${N(-2.5-i*.4)} ${N(70+i*8)} 0 t${N(70+i*8)} 0`;
    s+=`<path d="${d}" fill="none" stroke="${sun}" stroke-opacity="${(.06+i*.007).toFixed(3)}" stroke-width="${N(1+i*.1)}"/>`}
  // ufukta ilk kez görünen kara: alçak koyu şerit, altında beyaz kıyı, tek titrek ışık; karanın habercisi kuşlar
  s+=`<path d="M566 245 Q590 240 616 240 Q646 233 690 237 Q726 231 762 235 L800 233 L800 246 L566 246z" fill="${I}" opacity=".85"/><rect x="572" y="244.4" width="228" height="1.7" rx=".8" fill="${sun}" opacity=".75"/>`;
  s+=`<circle cx="662" cy="239" r="10" fill="${sun}" opacity=".14"/><circle cx="662" cy="239" r="4" fill="${sun}" opacity=".3"/><circle cx="662" cy="239" r="1.5" fill="#fff"/>`;
  for(let i=0;i<5;i++)s+=`<rect x="${N(655+r()*8)}" y="${N(248+i*2.4)}" width="${N(5+r()*5)}" height="1" rx=".5" fill="${sun}" opacity="${(.3-i*.05).toFixed(2)}"/>`;
  s+=`<path d="M586 196 q4 -4 7 0 q3 -4 7 0 M612 207 q3 -3 5 0 q2 -3 5 0 M566 212 q2.5 -2.5 4.5 0 q2 -2.5 4.5 0" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.1" stroke-linecap="round"/>`;
  // ayın sudaki yolu
  for(let i=0;i<22;i++){const y=247+i*5.6,w=(10+i*2.4)*(.5+r()*.8);s+=`<rect x="${N(322-w/2+(r()-.5)*(6+i*1.6))}" y="${N(y)}" width="${N(w)}" height="${N(1.1+i*.05)}" rx=".7" fill="${sun}" opacity="${(.55-i*.021).toFixed(2)}"/>`}
  // gemi: pruva sağda (batıya), rüzgâr pupadan; nao=true ise baş kasara ve gabya yelkeni var
  const gemi=(x,y,z,nao,goz)=>{let g="";const h=nao?1:.84;
    g+=`<ellipse cx="4" cy="12" rx="112" ry="7" fill="${I}" opacity=".45"/>`;
    g+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M0 -20 L0 ${N(-196*h)} M62 -22 L62 ${N(-128*h)} M-74 -40 L-74 ${N(-126*h)}" stroke-width="3.6"/><path d="M98 -30 L142 -54" stroke-width="3"/><path d="M-38 ${N(-150*h)} L40 ${N(-150*h)} M36 ${N(-112*h)} L88 ${N(-112*h)} M-50 ${N(-62*h)} L-102 ${N(-138*h)}" stroke-width="2.4"/>${nao?`<path d="M-20 -186 L21 -186" stroke-width="2"/>`:""}`;
    g+=`<path d="M0 ${N(-190*h)} L-60 -42 M0 ${N(-190*h)} L140 -53 M62 ${N(-126*h)} L140 -53 M0 ${N(-150*h)} L-22 -22 M0 ${N(-150*h)} L22 -22 M62 ${N(-112*h)} L46 -24 M62 ${N(-112*h)} L80 -24 M-74 ${N(-122*h)} L-98 -44" stroke-width=".8" stroke-opacity=".6"/></g>`;
    // dolgun, düz yelkenler: ay ışığı alan yüz + gölgeli kenar
    const y1=-150*h,y2=-112*h;
    g+=`<path d="M-36 ${N(y1)} L38 ${N(y1)} Q62 ${N(y1*.7-18)} 46 -60 Q6 -50 -32 -60 Q-17 ${N(y1*.7-18)} -36 ${N(y1)}z" fill="${sun}" opacity=".9"/><path d="M-36 ${N(y1)} Q-17 ${N(y1*.7-18)} -32 -60 Q-14 -55 -4 -56 Q4 ${N(y1*.7-14)} -12 ${N(y1)}z" fill="${f1}" opacity=".4"/>`;
    g+=`<path d="M38 ${N(y2)} L86 ${N(y2)} Q104 ${N(y2*.7-14)} 94 -50 Q66 -42 42 -50 Q52 ${N(y2*.7-14)} 38 ${N(y2)}z" fill="${sun}" opacity=".84"/><path d="M38 ${N(y2)} Q52 ${N(y2*.7-14)} 42 -50 Q54 -46 60 -47 Q66 ${N(y2*.7-12)} 54 ${N(y2)}z" fill="${f1}" opacity=".4"/>`;
    g+=`<path d="M-50 ${N(-62*h)} L-102 ${N(-138*h)} Q-84 ${N(-92*h)} -102 -48 Q-74 -52 -50 ${N(-62*h)}z" fill="${sun}" opacity=".8"/><path d="M-102 ${N(-138*h)} Q-84 ${N(-92*h)} -102 -48 Q-92 -50 -86 -51 Q-78 ${N(-92*h)} -92 ${N(-123*h)}z" fill="${f1}" opacity=".4"/>`;
    if(nao)g+=`<path d="M-19 -186 L20 -186 Q34 -170 30 -156 L-28 -156 Q-15 -170 -19 -186z" fill="${sun}" opacity=".86"/><path d="M-19 -186 Q-15 -170 -28 -156 L-12 -156 Q-2 -170 -7 -186z" fill="${f1}" opacity=".4"/>`;
    // çanaklık (istenirse içinde gözcü), düz flama
    g+=`<path d="M-7 ${N(-196*h+8)} L7 ${N(-196*h+8)} L5 ${N(-196*h+15)} L-5 ${N(-196*h+15)}z" fill="${I}"/>${goz?`<circle cx="1" cy="${N(-196*h+1)}" r="3.4" fill="${I}"/><path d="M-2 ${N(-196*h+4)} L4 ${N(-196*h+4)} L4 ${N(-196*h+9)} L-2 ${N(-196*h+9)}z M3 ${N(-196*h+5)} L11 ${N(-196*h+1)}" fill="${I}" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`:""}<path d="M0 ${N(-196*h)} q10 -4 18 0 q7 3 13 -1 l-1 4 q-7 3 -13 0 q-8 -3 -17 0z" fill="${sun}" opacity=".7"/>`;
    // tekne: yüksek kıç kasara, bordada ay ışığı çizgisi, kıç feneri
    g+=`<path d="M-108 -48 L-100 0 Q-96 9 -84 9 L70 9 Q92 2 104 -24 ${nao?"L106 -40 L66 -36 L62 -22":"L96 -30 L72 -22"} L-52 -20 L-50 -42z" fill="${I}"/>`;
    g+=`<path d="M-106 -30 L-102 -8 L84 -8 Q94 -14 99 -22 L-52 -14z" fill="${f1}" opacity=".5"/><path d="M-108 -48 L-50 -42 M-52 -20 L${nao?"62 -22 L66 -36 L106 -40":"72 -22 L96 -30"}" stroke="${sun}" stroke-opacity=".55" stroke-width="1.3" fill="none"/>`;
    g+=`<path d="M-112 -50 L-112 -60" stroke="${I}" stroke-width="2"/><circle cx="-112" cy="-63" r="9" fill="${sun}" opacity=".2"/><circle cx="-112" cy="-63" r="3" fill="${sun}"/>`;
    // pruva köpüğü ve dümen suyu
    g+=`<path d="M98 8 q12 -7 24 0 q-12 3 -24 0z M-104 9 q-24 -4 -50 2 q26 3 50 -2z" fill="#fff" opacity=".4"/><path d="M-96 13 L80 13" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/>`;
    return `<g transform="translate(${x} ${y}) scale(${z})">${g}</g>`};
  s+=gemi(506,256,.26,0,1)+gemi(396,267,.42,0,0)+gemi(168,334,.84,1,0);
  return s;
},
"voynich-el-yazmasi-1420":(P,r)=>{
  /* Mum ışığında eski bir masa: açık el yazması (okunmayan dalgalı satırlar, tuhaf bitki, iç içe halkalı gök çizimi), büyüteç, tüy kalem,
     pencerede yıldızlı gece; sayfalardan bitki ve yıldız biçimleri süzülür. Sağ alt (x>320, y>270) yalnız masanın gölgeli yüzeyi: oraya yıl yazısı biner. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  const dalga=(x0,x1,y)=>{let d=`M${x0} ${y} q2.5 -4 5 0`;for(let x=x0+5;x<x1;x+=5)d+=" t5 0";return d}; // yazı yerine dalgalı çizgi (harf yok)
  const pir=(x,y,k)=>`M${x} ${N(y-k)} L${N(x+k*.22)} ${N(y-k*.22)} L${N(x+k)} ${y} L${N(x+k*.22)} ${N(y+k*.22)} L${x} ${N(y+k)} L${N(x-k*.22)} ${N(y+k*.22)} L${N(x-k)} ${y} L${N(x-k*.22)} ${N(y-k*.22)}z`; // dört uçlu parıltı
  let s=`<defs><linearGradient id="${uid}vd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".78"/><stop offset="1" stop-color="${I}" stop-opacity=".5"/></linearGradient>`;
  s+=`<linearGradient id="${uid}vm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".05"/><stop offset=".45" stop-color="${I}" stop-opacity=".42"/><stop offset="1" stop-color="${I}" stop-opacity=".9"/></linearGradient>`;
  s+=`<radialGradient id="${uid}vi"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".4" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}vy" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".9"/><stop offset="1" stop-color="${sun}" stop-opacity=".3"/></linearGradient>`;
  s+=`<clipPath id="${uid}vp"><path d="M582 190 L582 122 A73 40 0 0 1 728 122 L728 190z"/></clipPath><clipPath id="${uid}vb"><ellipse cx="70" cy="316" rx="29" ry="18"/></clipPath></defs>`;

  // --- oda: karanlık duvar, mumun ışık halesi ---
  s+=`<rect width="800" height="204" fill="${f2}"/><rect width="800" height="204" fill="url(#${uid}vd)"/>`;
  for(const y of [58,112,166])s+=`<path d="M0 ${y} H800" stroke="${I}" stroke-opacity=".22" stroke-width="1.4"/>`;
  for(let i=0;i<14;i++){const sat=i%4,x=30+((i*61+sat*29)%780);s+=`<path d="M${x} ${[4,58,112,166][sat]} v${sat?54:54}" stroke="${I}" stroke-opacity=".16" stroke-width="1.2"/>`}
  s+=`<circle cx="62" cy="126" r="210" fill="url(#${uid}vi)"/>`;

  // --- pencere: taş kemer, demir parmaklık, yıldızlı gece ---
  s+=`<g transform="translate(90 6) scale(.87)"><path d="M570 198 L570 120 A85 52 0 0 1 740 120 L740 198z" fill="${f1}"/><path d="M570 198 L570 120 A85 52 0 0 1 740 120 L740 198z" fill="${I}" opacity=".35"/>`;
  s+=`<path d="M582 190 L582 122 A73 40 0 0 1 728 122 L728 190z" fill="url(#${uid}vg)"/><g clip-path="url(#${uid}vp)">`;
  s+=`<rect x="582" y="80" width="146" height="110" fill="${I}" opacity=".28"/>`;
  for(let i=0;i<34;i++)s+=`<circle cx="${N(586+r()*138)}" cy="${N(86+r()*100)}" r="${N(.5+r()*1.1)}" fill="#fff" opacity="${(.35+r()*.6).toFixed(2)}"/>`;
  s+=`<path d="${pir(612,112,6)}" fill="#fff" opacity=".9"/><path d="${pir(700,142,4.5)}" fill="#fff" opacity=".8"/><path d="${pir(660,98,3.4)}" fill="#fff" opacity=".7"/>`;
  s+=`<path d="M612 112 L660 98 L700 142 M660 98 L676 166" stroke="#fff" stroke-opacity=".16" stroke-width=".9" fill="none"/>`;
  s+=`<path d="M631 80 V190 M679 80 V190 M582 126 H728 M582 158 H728" stroke="${I}" stroke-width="3.4"/></g>`;
  s+=`<path d="M582 190 L582 122 A73 40 0 0 1 728 122 L728 190z" fill="none" stroke="${I}" stroke-width="2.4"/><path d="M570 120 A85 52 0 0 1 740 120" fill="none" stroke="${sun}" stroke-opacity=".22" stroke-width="1.4"/>`;
  s+=`<path d="M562 190 H748 V200 H562z" fill="${f1}"/><path d="M562 190 H748" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4"/><path d="M562 200 H748 L742 206 H568z" fill="${I}" opacity=".6"/></g>`;

  // --- masa: ahşap yüzey, sağ alta doğru koyulaşan gölge ---
  s+=`<rect y="200" width="800" height="184" fill="${f1}"/><rect y="200" width="800" height="184" fill="${s2}" opacity=".14"/>`;
  s+=`<g stroke="${I}" stroke-opacity=".2" stroke-width="1.3" fill="none"><path d="M0 232 Q200 226 420 233 T800 229"/><path d="M0 282 Q160 290 300 284"/><path d="M0 352 Q120 346 250 353"/><path d="M360 216 Q560 211 800 217"/></g>`;
  s+=`<ellipse cx="130" cy="262" rx="330" ry="96" fill="url(#${uid}vi)" opacity=".8"/>`;
  s+=`<rect y="200" width="800" height="184" fill="url(#${uid}vm)"/><path d="M0 200 H800" stroke="${sun}" stroke-opacity=".28" stroke-width="1.6"/>`;

  // --- arkada üst üste eski kitaplar (y<250) ---
  s+=`<ellipse cx="520" cy="246" rx="74" ry="7" fill="${I}" opacity=".5"/>`;
  s+=`<g stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"><path d="M462 228 H572 V246 H462z" fill="${f2}"/><path d="M470 212 H566 V228 H470z" fill="${I}"/><path d="M458 199 H556 V212 H458z" fill="${f2}"/></g>`;
  s+=`<path d="M476 228 V246 M556 228 V246 M484 212 V228 M470 199 V212 M542 199 V212" stroke="${sun}" stroke-opacity=".35" stroke-width="2"/><path d="M462 243 H572 M470 225 H566" stroke="${sun}" stroke-opacity=".16" stroke-width="2"/>`;

  // --- hokka ve tüy kalem ---
  s+=`<ellipse cx="398" cy="262" rx="24" ry="5" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M390 244 Q402 196 446 136 Q450 178 420 216 Q406 234 394 247z" fill="${sun}" opacity=".86"/><path d="M446 136 Q414 186 391 248" stroke="${f1}" stroke-width="1.4" fill="none"/>`;
  s+=`<path d="M404 214 l12 -3 M409 202 l13 -4 M416 189 l13 -5 M424 176 l12 -6 M432 163 l10 -6" stroke="${f1}" stroke-opacity=".6" stroke-width="1"/>`;
  s+=`<path d="M378 246 Q374 262 384 264 H402 Q412 262 408 246z" fill="${I}" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3"/><ellipse cx="393" cy="246" rx="15" ry="3.6" fill="${f2}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2"/>`;

  // --- şamdan ve mum (kitabın ardında, solda) ---
  s+=`<ellipse cx="62" cy="215" rx="30" ry="7.5" fill="${I}"/><ellipse cx="62" cy="212" rx="30" ry="7.5" fill="${f2}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.4"/>`;
  s+=`<path d="M91 211 q13 -3 12 6 q-2 7 -13 2" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="2"/>`;
  s+=`<path d="M53 212 V150 Q62 146 71 150 V212z" fill="${sun}" opacity=".92"/><path d="M65 149 V212 H71 V150z" fill="${s2}" opacity=".45"/>`;
  s+=`<path d="M53 152 q-3 10 0 20 q3 -8 2 -18z M71 151 q4 14 1 30 q-4 -12 -3 -28z" fill="${sun}"/><path d="M62 149 V139" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/>`;
  s+=`<circle cx="62" cy="126" r="34" fill="url(#${uid}vi)"/><path d="M62 104 Q74 126 62 142 Q50 126 62 104z" fill="${sun}"/><path d="M62 120 Q67 131 62 140 Q57 131 62 120z" fill="#fff" opacity=".9"/>`;

  // --- açık el yazması: (0,0)=sırtın ortası; eğik bakış için yatırılmış ---
  s+=`<path d="M40 342 L168 332 L318 322 L352 330 L196 344 L60 352z" fill="${I}" opacity=".5"/>`;
  s+=`<g transform="translate(178 272) rotate(-4) skewX(-14) scale(1 .58)" stroke-linecap="round" stroke-linejoin="round">`;
  s+=`<path d="M-142 -98 Q-70 -112 0 -98 Q70 -112 142 -98 L142 106 Q70 92 0 106 Q-70 92 -142 106z" fill="${I}" stroke="${sun}" stroke-opacity=".35" stroke-width="1.6"/>`;
  s+=`<path d="M-134 -88 Q-70 -103 0 -90 Q70 -103 134 -88 L134 101 Q70 86 0 99 Q-70 86 -134 101z" fill="${s2}"/><path d="M-134 -90 Q-70 -105 0 -92 Q70 -105 134 -90 L134 97 Q70 82 0 95 Q-70 82 -134 97z" fill="${sun}" opacity=".6"/>`;
  s+=`<path d="M-134 -92 Q-70 -107 0 -94 Q70 -107 134 -92 L134 92 Q70 77 0 90 Q-70 77 -134 92z" fill="${sun}"/>`;
  s+=`<path d="M-22 -98 Q-10 -98 0 -94 Q10 -98 22 -98 L22 82 Q10 84 0 90 Q-10 84 -22 82z" fill="${s2}" opacity=".3"/><path d="M0 -94 V90" stroke="${f1}" stroke-opacity=".7" stroke-width="1.6"/>`;
  s+=`<path d="M134 -92 L134 92 Q104 84 84 82 Q110 0 96 -98z" fill="${s2}" opacity=".16"/>`;
  // sol sayfa: bilinmeyen bitki (kök, kıvrık gövde, tuhaf yapraklar, ışınlı tohum başı) ve dalgalı satırlar
  s+=`<g fill="none" stroke="${f1}" stroke-width="2.2"><path d="M-88 52 Q-98 10 -82 -22 Q-72 -44 -86 -62"/><path d="M-88 52 q-16 6 -22 18 M-88 52 q-4 12 -14 22 M-88 52 q6 12 2 24 M-88 52 q16 4 22 16 M-88 52 q-20 0 -30 8" stroke-width="1.8"/></g>`;
  s+=`<g fill="${s2}" stroke="${f1}" stroke-width="1.6"><path d="M-94 22 Q-122 16 -126 -6 Q-106 -8 -94 22z"/><path d="M-90 4 Q-62 6 -52 -14 Q-72 -22 -90 4z"/><path d="M-84 -20 Q-112 -24 -118 -46 Q-96 -46 -84 -20z"/><path d="M-78 -40 Q-56 -40 -50 -58 Q-68 -62 -78 -40z"/></g>`;
  s+=`<g stroke="${f1}" stroke-width="1.5">`;for(let i=0;i<9;i++){const a=(-200+i*27.5)*Math.PI/180;s+=`<path d="M${N(-86+Math.cos(a)*8)} ${N(-66+Math.sin(a)*8)} L${N(-86+Math.cos(a)*19)} ${N(-66+Math.sin(a)*19)}"/><circle cx="${N(-86+Math.cos(a)*22)}" cy="${N(-66+Math.sin(a)*22)}" r="2.6" fill="${f1}" stroke="none"/>`}
  s+=`</g><circle cx="-86" cy="-66" r="8" fill="${f1}"/><circle cx="-86" cy="-66" r="3.4" fill="${sun}"/>`;
  s+=`<g fill="none" stroke="${f1}" stroke-opacity=".8" stroke-width="1.7">`;
  [[-46,-14,-76,"13 5 9 6"],[-40,-12,-60,"8 5 15 4"],[-38,-12,-44,"11 6 7 5"],[-44,-12,-28,"7 4 12 5"],[-42,-12,-12,"16 5 6 4"],[-48,-12,4,"9 6 13 4"],[-54,-12,20,"12 4 8 6"],[-60,-12,36,"7 5 17 5"],[-124,-36,-84,"10 5 14 4 7 6"],[-62,-12,54,"14 5 8 4"],[-56,-12,70,"9 4 12 6"]].forEach(([a,b,y,d])=>{s+=`<path d="${dalga(a,b,y)}" stroke-dasharray="${d}"/>`});
  s+=`</g>`;
  // sağ sayfa: iç içe halkalı gök çizimi (ışınlar, noktalar, halkayı dolanan dalgalı şerit) ve altında dalgalı satırlar
  s+=`<g fill="none" stroke="${f1}"><circle cx="70" cy="-30" r="52" stroke-width="1.8"/><circle cx="70" cy="-30" r="39" stroke-width="1.5"/><circle cx="70" cy="-30" r="45.5" stroke-width="4" stroke-opacity=".7" stroke-dasharray="9 4 5 3 12 4"/><circle cx="70" cy="-30" r="26" stroke-width="1.6"/><circle cx="70" cy="-30" r="12" stroke-width="1.5" fill="${s2}" fill-opacity=".5"/>`;
  for(let i=0;i<12;i++){const a=i*Math.PI/6,c=Math.cos(a),q=Math.sin(a);s+=`<path d="M${N(70+c*12)} ${N(-30+q*12)} L${N(70+c*26)} ${N(-30+q*26)}" stroke-width="1.3"/><circle cx="${N(70+Math.cos(a+.26)*32.5)}" cy="${N(-30+Math.sin(a+.26)*32.5)}" r="2.4" fill="${f1}" stroke="none"/>`}
  s+=`</g><path d="${pir(70,-30,7)}" fill="${f1}"/>`;
  s+=`<g fill="none" stroke="${f1}" stroke-opacity=".8" stroke-width="1.7">`;
  [[14,124,36,"12 5 8 4 15 6"],[14,120,50,"8 4 14 5 10 5"],[14,124,64,"15 5 7 4 11 6"],[14,96,78,"9 5 13 4"]].forEach(([a,b,y,d])=>{s+=`<path d="${dalga(a,b,y)}" stroke-dasharray="${d}"/>`});
  s+=`</g></g>`;

  // --- büyüteç: sol sayfanın köşesinde, altındaki kıvrımları büyütür ---
  s+=`<path d="M47 328 L14 350" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M47 328 L14 350" stroke="${s2}" stroke-width="5" stroke-linecap="round"/><path d="M44 328 L18 345" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>`;
  s+=`<ellipse cx="70" cy="316" rx="29" ry="18" fill="${sun}"/><g clip-path="url(#${uid}vb)" fill="none" stroke="${f1}" stroke-width="3" stroke-linecap="round"><path d="M38 309 q5 -7 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" stroke-dasharray="24 8 30 9"/><path d="M36 323 q5 -7 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" stroke-dasharray="14 8 26 9 20"/></g>`;
  s+=`<ellipse cx="70" cy="316" rx="29" ry="18" fill="none" stroke="${I}" stroke-width="5"/><ellipse cx="70" cy="316" rx="29" ry="18" fill="none" stroke="${s2}" stroke-width="2.4"/><path d="M48 308 Q56 301 68 300" stroke="#fff" stroke-opacity=".8" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;

  // --- sayfalardan süzülen biçimler: filizler, yapraklar, halkalar, parıltılar ---
  s+=`<ellipse cx="196" cy="236" rx="120" ry="60" fill="url(#${uid}vi)" opacity=".7"/>`;
  s+=`<g fill="none" stroke="url(#${uid}vy)" stroke-width="2.3" stroke-linecap="round"><path d="M150 258 C118 212 214 196 198 146 S246 86 298 74 q16 -2 14 10 q-3 9 -11 4"/><path d="M214 256 C262 224 232 180 286 158 S372 128 392 92 q6 -14 -6 -15 q-9 1 -6 9"/><path d="M182 252 C172 218 204 208 190 176 q-6 -12 -15 -6 q-5 6 2 10"/></g>`;
  for(const [x,y,a,k,o] of [[136,226,-40,1,.7],[176,196,30,1.1,.62],[206,168,-50,1,.55],[196,132,40,.9,.45],[232,100,-30,.9,.36],[240,222,50,1,.66],[250,188,-20,1,.55],[300,150,60,.9,.42],[344,134,-40,.8,.32],[168,214,-60,.8,.6]])s+=`<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0 Q7 -12 0 -24 Q-7 -12 0 0z M0 -2 V-20" fill="${sun}" fill-opacity="${o}" stroke="${f1}" stroke-opacity="${o}" stroke-width=".8"/>`;
  for(const [x,y,q,o] of [[262,128,11,.7],[152,164,8,.65],[352,96,9,.5],[226,66,7,.4]])s+=`<g fill="none" stroke="${sun}" stroke-opacity="${o}"><circle cx="${x}" cy="${y}" r="${q}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${N(q*.55)}" stroke-width="1.1" stroke-dasharray="2 2.4"/></g><circle cx="${x}" cy="${y}" r="1.6" fill="${sun}" opacity="${o}"/>`;
  for(const [x,y,k,o] of [[120,196,6,.8],[222,204,5,.8],[168,150,5,.7],[244,150,6,.7],[214,110,4.5,.55],[292,112,5.5,.55],[330,170,4,.5],[160,104,4,.4],[270,62,4.5,.35],[386,140,3.6,.3],[408,70,4,.26]])s+=`<path d="${pir(x,y,k)}" fill="#fff" opacity="${o}"/>`;
  for(let i=0;i<26;i++){const t=r(),x=120+t*250+(r()-.5)*90,y=240-t*180+(r()-.5)*50;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.7+r()*1.2)}" fill="${sun}" opacity="${(.6-t*.4).toFixed(2)}"/>`}
  return s;
},
"sakarya-meydan-muharebesi-1921":(P,r)=>{
  // Sakarya, Ağustos 1921 akşamı: kurak bozkırda kıvrılan nehir, arka arkaya dizili çıplak sırtların her birinde ayrı bir siper hattı ("hat değil, satıh"),
  // sırtlarda küçük top mevzileri, önde cepheye yürüyen kağnı kolu. Sağ alt köşe yıl yazısı için boş: yalnız nehrin suyu ve çıplak bozkır.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}sg"><stop offset="0" stop-color="${sun}" stop-opacity=".62"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><linearGradient id="${uid}sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".95"/><stop offset=".45" stop-color="${sun}" stop-opacity=".6"/><stop offset="1" stop-color="${sun}" stop-opacity=".3"/></linearGradient></defs>`;
  // batan güneş (nehrin geldiği yönde) + sıcak pusu
  s+=`<circle cx="604" cy="204" r="230" fill="url(#${uid}sg)"/><circle cx="604" cy="204" r="40" fill="${sun}" opacity=".94"/>`;
  for(const [y,w,o] of [[176,3,.5],[188,4,.42],[199,5,.34]])s+=`<rect x="548" y="${y}" width="112" height="${w}" fill="${s2}" opacity="${o}"/>`;
  // uzak dağ sırası
  s+=`<path d="M0 226 Q70 204 150 216 Q230 196 320 214 Q400 200 470 212 Q540 198 600 212 Q670 196 740 210 Q780 204 800 212 L800 240 L0 240z" fill="${f1}" opacity=".72"/>`;
  // bozkır zemini
  s+=`<rect y="224" width="800" height="176" fill="${f1}"/><rect y="224" width="800" height="176" fill="${sun}" opacity=".13"/>`;
  for(let i=0;i<22;i++){const x=r()*800,y=262+r()*120;s+=`<path d="M${N(x)} ${N(y)} l${N(16+r()*30)} 0" stroke="${I}" stroke-opacity=".1" stroke-width="1.5" stroke-linecap="round"/>`}
  // Sakarya: ufuktan öne doğru genişleyerek kıvrılır
  const kx=t=>600-34*t+(20+156*t)*Math.sin(13.64*Math.sqrt(t)+.5), ky=t=>226+174*Math.pow(t,1.2), kw=t=>2.5+150*t*t;
  let a="",b="";
  for(let i=0;i<=70;i++){const t=i/70,x=kx(t),y=ky(t),w=kw(t);a+=`${i?"L":"M"}${N(x-w/2)} ${N(y-w*.08-1)}`;b=`L${N(x+w/2)} ${N(y+w*.08+1)}`+b}
  s+=`<path d="${a}${b}z" fill="${s2}"/><path d="${a}${b}z" fill="url(#${uid}sn)"/>`;
  // siper: kırık hat + kum torbası sırası; top: küçük sahra topu (k ölçek, d=1 sağa bakar)
  const siper=(x0,y0,x1,y1,k)=>{let d=`M${N(x0)} ${N(y0)}`;const n=Math.round((x1-x0)/(11*k));for(let i=1;i<=n;i++)d+=`L${N(x0+(x1-x0)*i/n)} ${N(y0+(y1-y0)*i/n+(i%2?2.6:-1.4)*k)}`;
    return `<path d="${d}" stroke="${I}" stroke-width="${N(3.4*k)}" fill="none" stroke-linejoin="round"/><path d="${d}" transform="translate(0 ${N(-2.6*k)})" stroke="${sun}" stroke-opacity=".7" stroke-width="${N(2.2*k)}" stroke-linecap="round" stroke-dasharray="0 ${N(4.6*k)}" fill="none"/>`};
  const top=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${N(k*d)} ${N(k)})"><path d="M-12 -1 L3 -6" stroke="${I}" stroke-width="2.4" stroke-linecap="round"/><path d="M0 -9 L24 -15" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M1 -15 L6 -15 L7 -3 L2 -3z" fill="${I}"/><circle cx="2" cy="-5" r="6.5" fill="${I}"/><circle cx="2" cy="-5" r="3.6" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/></g>`;
  const duman=(x,y,k)=>{let d="";for(let i=0;i<4;i++)d+=`<circle cx="${N(x+i*7*k+r()*4*k)}" cy="${N(y-i*5*k-r()*3*k)}" r="${N((4+i*2.6)*k)}" fill="#fff" opacity="${(.3-i*.055).toFixed(2)}"/>`;return d};
  const sirt=(d,f,o,g)=>`<path d="${d}" fill="${f}"/><path d="${d}" fill="${g||I}" opacity="${o}"/>`;
  // 1. sırt (en uzak): sağ ve sol kıyı
  s+=sirt("M800 236 Q742 218 684 232 Q646 242 606 250 Q700 254 800 256z",f1,.14)+sirt("M0 240 Q110 216 236 232 Q350 240 486 252 Q300 262 0 262z",f1,.14);
  s+=siper(36,233,196,231,.5)+siper(250,238,410,248,.5)+siper(690,235,786,236,.5)+duman(120,227,.6)+duman(660,230,.6);
  // 2. sırt
  s+=sirt("M800 258 Q748 240 700 252 Q664 262 632 268 Q720 272 800 274z",f2,.1,sun)+sirt("M0 260 Q96 234 212 248 Q320 260 452 280 Q300 286 0 288z",f2,.1,sun);
  s+=siper(16,252,150,246,.72)+siper(204,254,318,266,.72)+siper(712,254,792,257,.6)+top(172,247,.7,1)+duman(192,237,.9);
  // 3. sırt
  s+=sirt("M0 284 Q104 252 236 268 Q330 280 424 310 Q300 318 0 322z",f2,.22);
  s+=siper(10,276,124,266,1)+siper(196,271,312,284,1)+top(152,267,1,1)+duman(180,254,1.1);
  // kağnı kolunun kaldırdığı toz (silüetlerin arkasında aydınlık perde)
  for(let i=0;i<26;i++)s+=`<ellipse cx="${N(i*11+r()*16)}" cy="${N(318-r()*16)}" rx="${N(30+r()*16)}" ry="${N(9+r()*5)}" fill="${sun}" opacity=".05"/>`;
  // 4. sırt (ön plan): kağnı kolu bunun üstünde yürür
  s+=`<path d="M0 332 Q120 312 240 330 Q330 346 400 380 Q420 392 440 400 L0 400z" fill="${I}"/>`;
  // kağnı: tek parça tekerlek, sandık yükü, öküz, yanında yürüyen köylü
  const kagni=(x,y,k,kadin)=>{let g=`<g transform="translate(${x} ${y}) scale(${k})">`;
    g+=`<path d="M-24 -12 L30 -14" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M-22 -13 L-22 -25 L-9 -25 L-9 -30 L6 -30 L6 -24 L14 -24 L14 -13z" fill="${I}"/><path d="M-22 -21 L14 -21 M-9 -25 L6 -25" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/>`;
    g+=`<circle cx="-6" cy="-9" r="9.5" fill="${I}"/><circle cx="-6" cy="-9" r="6.6" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="1.1"/><circle cx="-6" cy="-9" r="1.6" fill="${sun}" opacity=".55"/>`;
    g+=`<path d="M30 -16 Q32 -22 40 -22 L56 -21 Q62 -24 66 -21 L70 -17 L67 -13 L62 -14 L60 -9 L58 0 L55 0 L55 -8 L40 -8 L38 0 L35 0 L34 -9 Q29 -11 30 -16z" fill="${I}"/><path d="M63 -23 q4 -5 8 -3" stroke="${I}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M30 -17 q-4 4 -3 10" stroke="${I}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
    g+=`</g>`;return g+(kadin?ozOrtulu(x-38*k,y,21*k,I):ozKisi(x-38*k,y,21*k,I,2*k))};
  s+=kagni(52,324,.86,false)+kagni(142,320,.94,true)+kagni(236,330,1,false);
  s+=`<path d="M258 304 l3 -8" stroke="${I}" stroke-width="1.4" stroke-linecap="round"/>`;
  return s;
},
"rosetta-tasi-1799":(P,r)=>{
  /* Reşid, Temmuz 1799 akşamı: eski kale duvarının dibinden çıkan kara granodiyorit taş. Üst köşeleri kırık yüzünde üç yazı bandı
     (üstte soyut resim-işaretler ve iki halka, ortada akıcı el yazısı çizgileri, altta düzenli çentikler). Fener ışığı taşı alttan aydınlatır;
     parlayan halkadan kopan işaretler göğe doğru süzülüp sadeleşir (taş "dilini geri verir"). Arkada Nil, hurmalar, kale ve yelkenliler.
     Başlık ~2.3:1 kırpılır, "1799" sağ altta x≈320'den başlar: sağ alt yalnız düz nehir suyu. Portre, simge, okunur yazı yok. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N,U=234,YER=366;
  const YUZ="M0 96 L13 72 L31 60 L50 31 L77 23 L103 5 L128 0 L151 15 L167 41 L185 53 L196 80 L196 238 L181 262 L161 288 L0 288z";
  let s=`<defs><radialGradient id="${uid}rg"><stop offset="0" stop-color="${sun}" stop-opacity=".8"/><stop offset=".3" stop-color="${sun}" stop-opacity=".26"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}rf"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset=".45" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}rs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}rh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset="1" stop-color="${sun}" stop-opacity=".3"/></linearGradient>`;
  s+=`<linearGradient id="${uid}rt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset=".55" stop-color="${I}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ry" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity=".18"/></linearGradient>`;
  s+=`<clipPath id="${uid}rc"><path d="${YUZ}"/></clipPath></defs>`;

  // --- akşam göğü: ufka doğru açılan pus, alçak güneş ---
  s+=`<rect y="96" width="800" height="${U-96}" fill="url(#${uid}rh)"/>`;
  s+=`<circle cx="492" cy="212" r="210" fill="url(#${uid}rg)"/><circle cx="492" cy="212" r="27" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w] of [[380,150,150],[560,128,190],[640,176,120],[330,186,90]])s+=`<rect x="${x}" y="${y}" width="${w}" height="2.2" rx="1.1" fill="${sun}" opacity=".16"/><rect x="${x+w*.2}" y="${y+5}" width="${w*.5}" height="1.4" rx=".7" fill="${sun}" opacity=".1"/>`;
  // göçmen kuş dizisi
  for(let i=0;i<7;i++){const x=640+i*17,y=92+Math.abs(i-2)*7+r()*3;s+=`<path d="M${N(x-5)} ${N(y-2)} Q${N(x-2)} ${N(y-4)} ${N(x)} ${N(y)} Q${N(x+2)} ${N(y-4)} ${N(x+5)} ${N(y-2)}" stroke="${I}" stroke-opacity=".7" stroke-width="1.3" fill="none" stroke-linecap="round"/>`}

  // --- Nil ---
  s+=`<rect y="${U}" width="800" height="${384-U}" fill="url(#${uid}rs)"/><rect y="${U}" width="800" height="26" fill="${sun}" opacity=".14"/>`;
  for(let i=0;i<9;i++){const y=U+5+i*3.6,w=(70-i*4)*(.6+r()*.5);s+=`<rect x="${N(492-w/2+(r()-.5)*8)}" y="${N(y)}" width="${N(w)}" height="1.5" rx=".7" fill="${sun}" opacity="${(.62-i*.062).toFixed(2)}"/>`}
  for(let i=0;i<10;i++){const x=300+r()*480,y=U+6+r()*26;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(16+r()*34)}" height="1" fill="${sun}" opacity="${(.1+r()*.12).toFixed(2)}"/>`}

  // --- karşı kıyı: Reşid'in düz damlı evleri, hurmalıklar, kale ---
  s+=`<path d="M250 ${U+2} Q330 ${U-8} 430 ${U-5} Q520 ${U-3} 580 ${U-6} Q700 ${U-11} 800 ${U-5} L800 ${U+3} L250 ${U+3}z" fill="${I}"/>`;
  for(let x=300;x<446;){const w=9+r()*13,h=6+r()*13;s+=`<rect x="${N(x)}" y="${N(U-4-h)}" width="${N(w)}" height="${N(h+2)}" fill="${I}"/>`;if(h>10&&r()<.7)s+=`<rect x="${N(x+2+r()*(w-5))}" y="${N(U-h)}" width="1.6" height="2.6" fill="${sun}" opacity=".8"/>`;x+=w+r()*4}
  s+=ozHurma(318,U-4,34,I,5)+ozHurma(362,U-6,44,I,-6)+ozHurma(374,U-5,28,I,4)+ozHurma(438,U-4,38,I,7)+ozHurma(566,U-5,36,I,-5)+ozHurma(748,U-7,46,I,-8)+ozHurma(766,U-6,30,I,5)+ozHurma(790,U-5,38,I,-3);
  // kale: alçak sur, köşe tabyaları, orta kule, flama
  s+=`<path d="M596 ${U-4} L600 ${U-25} L618 ${U-25} L620 ${U-19} L706 ${U-19} L708 ${U-25} L726 ${U-25} L730 ${U-4}z" fill="${I}"/><rect x="646" y="${U-37}" width="34" height="20" fill="${I}"/>`;
  for(let x=624;x<704;x+=10)s+=`<rect x="${x}" y="${U-22}" width="5" height="3.4" fill="${I}"/>`;
  for(let x=647;x<680;x+=8)s+=`<rect x="${x}" y="${U-40}" width="4.6" height="3.4" fill="${I}"/>`;
  s+=`<rect x="662.2" y="${U-66}" width="1.6" height="30" fill="${I}"/><path d="M664 ${U-66} l17 3.4 l-5 3 l5 3 l-17 1.6z" fill="${sun}" opacity=".85"/>`;
  s+=`<path d="M655 ${U-4} L655 ${U-13} Q660 ${U-18} 665 ${U-13} L665 ${U-4}z" fill="${sun}" opacity=".5"/><rect x="606" y="${U-17}" width="2" height="4" fill="${sun}" opacity=".6"/><rect x="716" y="${U-17}" width="2" height="4" fill="${sun}" opacity=".6"/>`;
  s+=`<path d="M600 ${U-25} L618 ${U-25} M646 ${U-37} L680 ${U-37} M708 ${U-25} L726 ${U-25}" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/>`;

  // --- Nil yelkenlileri (üçgen yelken) ---
  const yelkenli=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${N(k*d)} ${k})"><path d="M-22 0 Q-25 -5 -28 -7 L-14 -4 L18 -4 L27 -9 Q25 2 16 4 L-14 4 Q-20 3 -22 0z" fill="${I}"/><path d="M2 -4 L4 -34" stroke="${I}" stroke-width="1.8"/><path d="M-20 -8 L22 -52 Q20 -24 9 -8z" fill="${sun}" opacity=".86"/><path d="M-20 -8 L22 -52" stroke="${I}" stroke-width="1.6"/><path d="M-4 -10 Q8 -24 18 -40" stroke="${I}" stroke-opacity=".25" stroke-width="1" fill="none"/><rect x="-24" y="5" width="50" height="1.6" rx=".8" fill="${sun}" opacity=".3"/></g>`;
  s+=yelkenli(388,256,.9,1)+yelkenli(726,246,.55,-1);

  // --- ön kıyı (solda): kazı alanı ---
  const KIYI=`M0 296 Q110 282 226 298 Q296 308 328 340 Q346 362 350 384`;
  s+=`<path d="${KIYI} L0 384z" fill="${f2}"/><path d="${KIYI} L0 384z" fill="${I}" opacity=".42"/><path d="${KIYI}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6"/>`;
  // eski duvar kalıntısı: iri kesme taşlar
  let duvar="";
  [[-6,214,50,36],[44,222,40,28],[-10,250,38,34],[28,250,44,34],[72,258,30,26],[-4,284,46,32],[42,284,48,32],[-12,316,40,30],[28,316,42,30],[70,316,34,30],[-6,346,52,26],[46,346,50,26]].forEach(([x,y,w,h])=>{
    const e=(r()-.5)*3;duvar+=`<path d="M${x} ${N(y+e)} L${x+w} ${N(y-e)} L${x+w} ${y+h} L${x} ${y+h}z" fill="${f2}" stroke="${I}" stroke-width="2.2"/><path d="M${x+2} ${N(y+e+1.6)} L${x+w-2} ${N(y-e+1.6)}" stroke="${sun}" stroke-opacity=".28" stroke-width="1.2"/>`});
  s+=duvar+`<path d="M0 206 L46 212 L50 222 L84 226 L86 256 L102 260 L104 384 L0 384z" fill="${I}" opacity=".3"/>`;
  // --- taşın arkasındaki ışık ---
  s+=`<circle cx="176" cy="226" r="210" fill="url(#${uid}rf)" opacity=".7"/>`;
  s+=`<ellipse cx="196" cy="${YER+3}" rx="150" ry="9" fill="${I}" opacity=".55"/>`;

  // --- TAŞ ---
  s+=`<g transform="translate(112 78) rotate(-3 98 288)">`;
  // kalınlık: sağ yan ve kırık üst yüzeyler (batan güneşle aydınlık)
  s+=`<path d="${YUZ}" transform="translate(19 -9)" fill="${f1}"/><path d="${YUZ}" transform="translate(19 -9)" fill="url(#${uid}ry)"/>`;
  s+=`<path d="M196 80 L215 71 M185 53 L204 44 M167 41 L186 32 M151 15 L170 6 M128 0 L147 -9 M103 5 L122 -4 M77 23 L96 14 M50 31 L69 22 M31 60 L50 51 M13 72 L32 63 M196 238 L215 229 M181 262 L200 253 M161 288 L180 279" stroke="${I}" stroke-opacity=".5" stroke-width="1.2"/>`;
  s+=`<path d="${YUZ}" transform="translate(19 -9)" fill="none" stroke="${I}" stroke-width="1.6" stroke-linejoin="round"/>`;
  // ön yüz
  s+=`<path d="${YUZ}" fill="url(#${uid}rt)"/><g clip-path="url(#${uid}rc)">`;
  s+=`<circle cx="-70" cy="280" r="250" fill="url(#${uid}rf)" opacity=".8"/>`;
  // granodiyorit benekleri + açık damar
  let ben="";for(let i=0;i<150;i++)ben+=`<circle cx="${N(r()*196)}" cy="${N(r()*288)}" r="${N(.4+r()*.8)}" fill="${i%3?sun:I}" opacity="${(i%3?.07+r()*.12:.5).toFixed(2)}"/>`;
  s+=ben+`<path d="M-4 150 Q40 118 70 60 Q84 34 100 0" stroke="${sun}" stroke-opacity=".09" stroke-width="7" fill="none"/>`;

  // 1) üst bant: soyut resim-işaretler
  let dolu="",cizgi="",halka="";
  const isaret=(x,y,q,tip)=>{const h=q/2;
    switch(tip){
      case 0:return [``,`M${N(x-h*.6)} ${N(y)} a${N(h*.6)} ${N(h*.6)} 0 1 0 ${N(h*1.2)} 0 a${N(h*.6)} ${N(h*.6)} 0 1 0 ${N(-h*1.2)} 0`];
      case 1:return [`M${N(x-h*.8)} ${N(y+h*.4)} A${N(h*.8)} ${N(h*.8)} 0 0 1 ${N(x+h*.8)} ${N(y+h*.4)}z`,``];
      case 2:return [`M${N(x-1)} ${N(y-h)} h2 v${N(q)} h-2z`,``];
      case 3:return [``,`M${N(x-h)} ${N(y+1)} l${N(h*.33)} -3 l${N(h*.33)} 3 l${N(h*.33)} -3 l${N(h*.33)} 3 l${N(h*.33)} -3 l${N(h*.33)} 3`];
      case 4:return [`M${N(x)} ${N(y-h*.8)} L${N(x+h*.7)} ${N(y+h*.7)} L${N(x-h*.7)} ${N(y+h*.7)}z`,``];
      case 5:return [``,`M${N(x-h*.6)} ${N(y-h*.6)} h${N(h*1.2)} v${N(h*1.2)} h${N(-h*1.2)}z`];
      case 6:return [``,`M${N(x-h*.8)} ${N(y-h*.5)} Q${N(x)} ${N(y+h*1.3)} ${N(x+h*.8)} ${N(y-h*.5)}`];
      case 7:return [`M${N(x-h*.9)} ${N(y)} Q${N(x-h*.2)} ${N(y-h*1.1)} ${N(x+h*.5)} ${N(y-h*.5)} L${N(x+h)} ${N(y-h*.7)} L${N(x+h*.6)} ${N(y-h*.1)} Q${N(x+h*.2)} ${N(y+h*.5)} ${N(x-h*.9)} ${N(y)}z`,`M${N(x-h*.1)} ${N(y+h*.2)} v${N(h*.8)} M${N(x+h*.3)} ${N(y+h*.1)} v${N(h*.9)}`];
      case 8:return [`M${N(x-h*.8)} ${N(y-h*.6)} h${N(h*1.6)} v1.6 h${N(-h*1.6)}z M${N(x-h*.8)} ${N(y+h*.3)} h${N(h*1.6)} v1.6 h${N(-h*1.6)}z`,``];
      case 9:return [`M${N(x-1.3)} ${N(y-h*.5)} a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 M${N(x-1.3)} ${N(y+h*.5)} a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0`,``];
      case 10:return [``,`M${N(x-h*.5)} ${N(y+h)} V${N(y-h*.4)} Q${N(x-h*.5)} ${N(y-h)} ${N(x+h*.5)} ${N(y-h)}`];
      default:return [``,`M${N(x-h*.8)} ${N(y+h*.7)} L${N(x)} ${N(y-h*.8)} L${N(x+h*.8)} ${N(y+h*.7)}`];
    }};
  for(let row=0;row<8;row++){const y=10+row*12.2;
    for(let x=9;x<192;){const q=8.4,tip=Math.floor(r()*12),[a,b]=isaret(x+4,y,q,tip);dolu+=a+" ";cizgi+=b+" ";x+=q+2.4+r()*1.6}
    cizgi+=`M4 ${N(y+6.1)} H194 `}
  s+=`<path d="${dolu.trim()}" fill="${sun}" opacity=".78"/><path d="${cizgi.trim()}" stroke="${sun}" stroke-opacity=".7" stroke-width="1.1" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  // iki halka (kral adını çevreleyen oval çerçeve): biri fenerle parlıyor
  const halkaCiz=(x,y,w,par)=>{let g=`<rect x="${x-2}" y="${y-6.4}" width="${w+4}" height="12.8" fill="${I}"/>`;
    g+=`<rect x="${x}" y="${y-5.4}" width="${w}" height="10.8" rx="5.4" fill="${par?sun:"none"}" fill-opacity=".16" stroke="${sun}" stroke-width="${par?1.8:1.2}" stroke-opacity="${par?1:.75}"/><path d="M${x+w+1.4} ${y-5.6} v11.2" stroke="${sun}" stroke-width="${par?1.8:1.2}" stroke-opacity="${par?1:.75}"/>`;
    let a="",b="";for(let k=0;k<Math.floor(w/9.5);k++){const [p,q2]=isaret(x+7.5+k*9.2,y,6.6,[7,1,5,3,9,0][k%6]);a+=p+" ";b+=q2+" "}
    return g+`<path d="${a.trim()}" fill="${sun}" opacity="${par?1:.8}"/><path d="${b.trim()}" stroke="${sun}" stroke-opacity="${par?1:.8}" stroke-width="1.1" fill="none"/>`};
  s+=halkaCiz(108,58.8,58,true)+halkaCiz(30,83.2,48,false);

  // 2) orta bant: akıcı el yazısı çizgileri
  let el="";
  for(let row=0;row<12;row++){const y=109+row*7.1;let x=6+r()*4;
    while(x<190){let d=`M${N(x)} ${N(y)}`;const n=2+Math.floor(r()*4);
      for(let k=0;k<n;k++){const w=2.6+r()*3.4,q=r();
        if(q<.3)d+=` q${N(w*.5)} ${N(-2.6-r()*1.6)} ${N(w)} 0`;
        else if(q<.55)d+=` q${N(w*.4)} ${N(2.4+r())} ${N(w)} ${N(-.6)}`;
        else if(q<.72)d+=` c${N(w*.2)} -4.4 ${N(w*1.1)} -3.6 ${N(w*.5)} -.6 q${N(w*.2)} 1.6 ${N(w*.6)} .6`;
        else if(q<.86)d+=` l${N(w*.3)} ${N(-3.4)} l${N(w*.5)} ${N(3.6)}`;
        else d+=` q${N(w)} .8 ${N(w*.6)} 3.2`;
        x+=w}
      el+=d+" ";x+=2.2+r()*3.4}}
  s+=`<path d="${el.trim()}" stroke="${sun}" stroke-opacity=".62" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  // 3) alt bant: düzenli, harf benzeri çentikler
  let cen="";
  for(let row=0;row<14;row++){const y=199+row*6.1;
    for(let x=6.5;x<191;x+=3.5){const q=r();
      if(q<.1){x+=1.2;continue}
      if(q<.36)cen+=`M${N(x)} ${N(y-1.7)} v3.4 `;
      else if(q<.5)cen+=`M${N(x-.9)} ${N(y+1.7)} l1.8 -3.4 `;
      else if(q<.64)cen+=`M${N(x-.9)} ${N(y-1.7)} l1.8 3.4 `;
      else if(q<.74)cen+=`M${N(x)} ${N(y-.2)} v1.9 `;
      else if(q<.83)cen+=`M${N(x-1.1)} ${N(y)} h2.2 `;
      else if(q<.92)cen+=`M${N(x+.9)} ${N(y-1.7)} l-1.8 1.7 l1.8 1.7 `;
      else cen+=`M${N(x)} ${N(y-1.3)} v.5 M${N(x)} ${N(y+.9)} v.5 `}}
  s+=`<path d="${cen.trim()}" stroke="${sun}" stroke-opacity=".6" stroke-width=".95" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // bant araları, aşınma ve kırık kenar kopukları
  s+=`<rect x="0" y="101" width="196" height="3.4" fill="${I}" opacity=".85"/><rect x="0" y="191.6" width="196" height="3.4" fill="${I}" opacity=".85"/>`;
  for(const [x,y,a,b,o] of [[4,150,10,22,.8],[192,128,8,26,.8],[176,274,26,16,.9],[70,286,30,6,.8],[150,196,16,5,.7],[20,236,12,7,.6],[96,170,14,5,.5],[58,26,12,8,.9],[170,48,9,10,.9],[8,98,12,9,.85]])s+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${I}" opacity="${o}"/>`;
  s+=`<path d="M196 150 L170 162 L152 158 L120 176" stroke="${I}" stroke-width="1.6" fill="none" opacity=".8"/>`;
  s+=`</g>`;
  // yüzün kenarı: koyu pah + ışık alan kırık hat
  s+=`<path d="${YUZ}" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;
  s+=`<path d="M13 72 L31 60 L50 31 L77 23 L103 5 L128 0 L151 15 L167 41 L185 53 L196 80 L196 238" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1.5" stroke-linejoin="round"/>`;
  s+=`</g>`;

  // taşın dibindeki molozlar
  for(const [x,y,w,h] of [[96,358,22,12],[286,356,24,13],[306,362,14,8],[156,362,16,8]])s+=`<path d="M${x} ${y+h} L${x+2} ${y+3} L${x+w*.5} ${y} L${x+w-2} ${y+4} L${x+w} ${y+h}z" fill="${f2}" stroke="${I}" stroke-width="1.6"/><path d="M${x+3} ${y+3.6} L${x+w*.5} ${y+1.4}" stroke="${sun}" stroke-opacity=".4" stroke-width="1"/>`;

  // --- fener ---
  const FX=66,FY=YER+4;
  s+=`<circle cx="${FX}" cy="${FY-24}" r="120" fill="url(#${uid}rf)"/>`;
  s+=`<rect x="${FX-13}" y="${FY-5}" width="26" height="5" rx="1.4" fill="${I}"/><rect x="${FX-10}" y="${FY-38}" width="20" height="33" fill="${sun}" fill-opacity=".22" stroke="${I}" stroke-width="2.4"/><path d="M${FX} ${FY-38} v33" stroke="${I}" stroke-width="1.2" opacity=".7"/>`;
  s+=`<path d="M${FX} ${FY-9} Q${FX-5.4} ${FY-17} ${FX} ${FY-29} Q${FX+5.4} ${FY-17} ${FX} ${FY-9}z" fill="${sun}"/><circle cx="${FX}" cy="${FY-16}" r="9" fill="${sun}" opacity=".35"/>`;
  s+=`<path d="M${FX-13} ${FY-38} L${FX-6} ${FY-47} L${FX+6} ${FY-47} L${FX+13} ${FY-38}z" fill="${I}"/><path d="M${FX-6} ${FY-47} Q${FX} ${FY-62} ${FX+6} ${FY-47}" stroke="${I}" stroke-width="2" fill="none"/>`;

  // --- halkadan kopup göğe süzülen işaretler: resim-işaret → el yazısı → sade çentik ---
  let ua="",ub="";
  const ucus=[[268,140,8,7,.98],[290,126,9,1,.95],[314,132,9,3,.92],[338,112,10,5,.88],[364,118,10,0,.84],[390,100,11,6,.8],[416,108,10,10,.74],[444,90,11,4,.68],[472,98,10,8,.62],[500,82,11,2,.56],[528,90,10,11,.5],[556,76,11,2,.44],[584,84,10,11,.38],[612,72,11,2,.32]];
  ucus.forEach(([x,y,q,tip,o])=>{const [a,b]=isaret(x,y+(r()-.5)*4,q,tip);
    if(a)ua+=`<path d="${a}" fill="${sun}" opacity="${o}"/>`;if(b)ub+=`<path d="${b}" stroke="${sun}" stroke-opacity="${o}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`});
  s+=`<circle cx="246" cy="146" r="30" fill="url(#${uid}rf)"/>`;
  s+=ua+ub;
  for(let i=0;i<22;i++){const t=r(),x=250+t*380+(r()-.5)*20,y=146-t*74+(r()-.5)*30;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.6+r()*1.1)}" fill="${sun}" opacity="${(.2+r()*.5).toFixed(2)}"/>`}
  return s;
},
"suveys-kanali-acilisi-1869":(P,r)=>{
  /* Port Said, 17 Kasım 1869 sabahı: kum çölün içinden ufka dümdüz uzanan kanal; ufuktaki parlak şerit Akdeniz, güneş tam kanalın denize kavuştuğu yerde.
     Geçit alayı tek sıra hâlinde bize doğru geliyor: en önde imparatorluk yatı L'Aigle (kara tekne, ak kuşak, üç direk, yandan çark davlumbazı, kıçta gölgelik),
     arkasında gittikçe küçülen buharlılar. Ön kıyıda bayrak direkleri ufka doğru sıralanır, kalabalık el sallar; karşı kıyıda çadırlar ve selam toplarının dumanı.
     Başlık ~2.3:1 kırpılır, "1869" sağ altta x≈320'den başlar: sağ alt yalnız düz kanal suyu. Portre, simge, okunur yazı yok. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N,U=172,VX=128;
  const xn=y=>VX+(y-U)*140/212, yf=x=>U+(x-VX)*64/672, kk=y=>(y-U)/212;
  let s=`<defs><radialGradient id="${uid}vg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".28" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}vp" cx="${VX}" cy="${U}" r="470" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".16" stop-color="${sun}" stop-opacity=".36"/><stop offset=".5" stop-color="${sun}" stop-opacity=".1"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}vs" x1="0" y1="${U}" x2="0" y2="384" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}vk" x1="0" y1="${U}" x2="0" y2="384" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${sun}" stop-opacity=".8"/><stop offset=".4" stop-color="${sun}" stop-opacity=".62"/><stop offset="1" stop-color="${sun}" stop-opacity=".4"/></linearGradient>`;
  s+=`<linearGradient id="${uid}vh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset="1" stop-color="${sun}" stop-opacity=".34"/></linearGradient>`;
  s+=`<linearGradient id="${uid}vd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".9"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient></defs>`;

  // --- sabah göğü: ufuk pusu, kanalın ucunda doğan güneş ---
  s+=`<rect y="70" width="800" height="${U-70}" fill="url(#${uid}vh)"/>`;
  s+=`<circle cx="150" cy="148" r="200" fill="url(#${uid}vg)"/><circle cx="150" cy="148" r="19" fill="${sun}" opacity=".96"/>`;
  for(const [x,y,w] of [[40,118,120],[210,132,170],[300,104,110],[10,150,70]])s+=`<rect x="${x}" y="${y}" width="${w}" height="2" rx="1" fill="${sun}" opacity=".17"/><rect x="${x+w*.25}" y="${y+5}" width="${w*.5}" height="1.3" rx=".6" fill="${sun}" opacity=".1"/>`;
  // martılar
  for(const [x,y,q] of [[640,84,7],[668,96,5],[700,78,6],[330,74,5],[362,86,6]])s+=`<path d="M${x-q} ${y-2} Q${x-q*.4} ${y-q*.8} ${x} ${y} Q${x+q*.4} ${y-q*.8} ${x+q} ${y-2}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;

  // --- ufuk: Akdeniz şeridi, uzak çöl ---
  s+=`<rect x="0" y="${U-7}" width="430" height="8" fill="url(#${uid}vd)" opacity=".8"/>`;
  s+=`<path d="M${VX} ${U} L800 ${U} L800 ${yf(800)}z" fill="${f1}"/><path d="M${VX} ${U} L800 ${U} L800 ${yf(800)}z" fill="${sun}" opacity=".66"/>`;
  // uzak kumullar
  s+=`<path d="M330 ${U} Q380 ${U-5} 430 ${U-1} Q500 ${U-8} 570 ${U-2} Q640 ${U-9} 700 ${U-3} Q760 ${U-8} 800 ${U-4} L800 ${U+1} L330 ${U+1}z" fill="${f1}"/><path d="M330 ${U} Q380 ${U-5} 430 ${U-1} Q500 ${U-8} 570 ${U-2} Q640 ${U-9} 700 ${U-3} Q760 ${U-8} 800 ${U-4} L800 ${U+1} L330 ${U+1}z" fill="${sun}" opacity=".3"/>`;
  for(const [x,y,w] of [[560,184,150],[660,196,140],[470,180,70],[730,186,70]])s+=`<path d="M${x} ${y} q${w*.5} -5 ${w} 0" stroke="${f2}" stroke-opacity=".3" stroke-width="1.4" fill="none"/>`;

  // --- kanal suyu: ufka doğru parlayan şerit ---
  const SU=`M${VX} ${U} L800 ${yf(800)} L800 384 L${xn(384)} 384z`;
  s+=`<path d="${SU}" fill="url(#${uid}vs)"/><path d="${SU}" fill="url(#${uid}vp)"/>`;
  s+=`<path d="M${VX} ${U} L800 ${yf(800)} L800 ${yf(800)+5} z" fill="${I}" opacity=".6"/><path d="M${VX+60} ${yf(VX+60)+2} L800 ${yf(800)+7}" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/>`;
  // ufka yakın pırıltılar (yıl bölgesine girmez)
  for(let i=0;i<16;i++){const y=U+6+r()*52,x0=xn(y)+8+r()*((y-U)*2.2);if(x0>316&&y>262)continue;s+=`<rect x="${N(x0)}" y="${N(y)}" width="${N(5+(y-U)*.3*r())}" height="1.1" rx=".5" fill="${sun}" opacity="${(.3+r()*.4).toFixed(2)}"/>`}

  // --- Port Said (ufukta, solda): alçak yapılar, fener kulesi, limandaki direkler ---
  s+=`<path d="M0 ${U-3} L0 ${U+1} L${VX-6} ${U+1} L${VX-8} ${U-2}z" fill="${I}"/>`;
  for(let x=2;x<100;){const w=6+r()*9,h=3+r()*7;s+=`<rect x="${N(x)}" y="${N(U-2-h)}" width="${N(w)}" height="${N(h+2)}" fill="${I}"/>`;x+=w+r()*3}
  s+=`<path d="M104 ${U} L106.4 ${U-40} L109.6 ${U-40} L112 ${U}z" fill="${I}"/><rect x="105" y="${U-46}" width="6" height="6" fill="${sun}" opacity=".9"/><path d="M104.4 ${U-46} h7.2 l-3.6 -5z" fill="${I}"/>`;
  for(const [x,h] of [[18,24],[26,30],[34,22],[62,28],[70,34],[78,26]])s+=`<path d="M${x} ${U-2} V${U-h} M${x-5} ${U-h*.62} H${x+5}" stroke="${I}" stroke-width="1.1"/>`;

  // --- karşı kıyı (sağda): çadırlar, küçük direkler, seyirciler, selam bataryası ---
  for(const x of [474,656,742]){const y=yf(x)-1,q=kk(yf(x))*60;s+=`<path d="M${N(x-q*.7)} ${N(y)} L${x} ${N(y-q)} L${N(x+q*.7)} ${N(y)}z" fill="${sun}" opacity=".85"/><path d="M${x} ${N(y-q)} L${N(x+q*.7)} ${N(y)} L${N(x+q*.25)} ${N(y)}z" fill="${I}" opacity=".35"/><path d="M${x} ${N(y-q)} v${N(-q*.45)} l${N(q*.5)} ${N(q*.12)} l${N(-q*.5)} ${N(q*.14)}" fill="${sun}" stroke="${I}" stroke-width=".8"/>`}
  for(let x=616;x<800;x+=3.2+r()*5){if(Math.abs(x-656)<10||Math.abs(x-742)<12)continue;const y=yf(x)-.5,h=kk(y)*62*(.85+r()*.3);s+=`<path d="M${N(x-h*.16)} ${N(y)} L${N(x-h*.1)} ${N(y-h*.74)} L${N(x+h*.1)} ${N(y-h*.74)} L${N(x+h*.16)} ${N(y)}z" fill="${I}"/><circle cx="${N(x)}" cy="${N(y-h*.86)}" r="${N(h*.13)}" fill="${I}"/>`}
  for(const x of [626,700,778]){const y=yf(x),h=kk(y)*150;s+=`<path d="M${x} ${N(y)} V${N(y-h)}" stroke="${I}" stroke-width="1.4"/><path d="M${x} ${N(y-h)} l${N(h*.42)} ${N(h*.05)} l${N(-h*.1)} ${N(h*.05)} l${N(h*.1)} ${N(h*.05)} l${N(-h*.42)} ${N(h*.03)}z" fill="${sun}" opacity=".9"/>`}
  // selam topları: namlu + beyaz duman
  for(const [x,n] of [[690,6],[722,7],[758,6]]){const y=yf(x)-3;s+=`<path d="M${x-7} ${N(y)} l11 -4" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${x-6}" cy="${N(y+1.4)}" r="2.6" fill="${I}"/>`;
    for(let i=0;i<n;i++)s+=`<circle cx="${N(x+8+i*7+r()*4)}" cy="${N(y-6-i*7.5-r()*3)}" r="${N(4+i*2.4)}" fill="${sun}" opacity="${(.5-i*.06).toFixed(2)}"/>`}

  // --- geçit alayı: arkadan gelen buharlılar (pruva sağda; rüzgâr dumanı sağa savurur) ---
  const duman=(fx,fy,k,n)=>{let g="";for(let i=0;i<n;i++)g+=`<circle cx="${N(fx+k*(5+i*15+r()*6))}" cy="${N(fy-k*(7+i*6+i*i*1.1+r()*4))}" r="${N(k*(5+i*3.1))}" fill="${I}" opacity="${(.42-i*.04).toFixed(2)}"/>`;return g};
  const vapur=(x,y,k,direk,baca,seren,cark)=>{
    let g=duman(x+k*(baca+5),y-k*52,k,7)+`<g transform="translate(${N(x)} ${N(y)}) scale(${k})">`;
    g+=`<path d="M5 0 L-5 -17 L180 -17 L206 -25 L186 0z" fill="${I}"/><path d="M-2 -10 L191 -10.6" stroke="${sun}" stroke-opacity=".9" stroke-width="3"/>`;
    g+=`<rect x="${baca}" y="-52" width="11" height="37" fill="${I}"/><rect x="${baca}" y="-46" width="11" height="4" fill="${sun}" opacity=".8"/><rect x="${baca-26}" y="-25" width="58" height="9" fill="${I}"/>`;
    if(cark)g+=`<path d="M${baca-26} -5 a17 17 0 0 1 34 0z" fill="${I}" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6"/>`;
    let d="",f="",ip2="";
    direk.forEach(([mx,mh])=>{d+=`M${mx} -17 L${mx-3} ${-mh} `;if(seren)d+=`M${mx-19} ${-mh*.56} h36 M${mx-14} ${-mh*.8} h26 `;else d+=`M${mx-2} ${-mh*.34} h-30 `});
    const uc=[[216,-29],...direk.slice().reverse().map(([mx,mh])=>[mx-3,-mh]),[-7,-22]];
    for(let j=0;j<uc.length-1;j++){const [ax,ay]=uc[j],[bx,by]=uc[j+1];ip2+=`M${ax} ${ay} L${bx} ${by} `;const n=Math.max(3,Math.round(Math.hypot(bx-ax,by-ay)/11));
      for(let q=1;q<n;q++){const t=q/n,px=ax+(bx-ax)*t,py=ay+(by-ay)*t;f+=`M${N(px-2.4)} ${N(py)} h4.8 l-2.4 6z `}}
    g+=`<path d="M190 -20 L216 -29 ${d.trim()}" stroke="${I}" stroke-width="2.6" fill="none"/><path d="${ip2.trim()}" stroke="${I}" stroke-opacity=".6" stroke-width="1" fill="none"/><path d="${f.trim()}" fill="${sun}" opacity=".9"/>`;
    g+=`<path d="M${direk[0][0]-3} ${-direk[0][1]} l22 3 l-22 4z" fill="${sun}"/>`;
    g+=`<path d="M186 0 q14 -5 24 1 M-30 1.5 H186" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6" fill="none"/></g>`;
    return g};
  s+=vapur(137,180.5,.085,[[150,70],[40,60]],92,false,false)+vapur(145,186,.14,[[152,74],[46,64]],96,true,false)+vapur(162,197,.25,[[150,78],[42,66]],98,false,true);
  s+=vapur(204,217,.5,[[160,92],[84,100],[46,84]],110,true,false);

  // --- L'AIGLE: kara tekne, ak kuşak, üç direk, çark davlumbazı, kıçta gölgelik ---
  const AX=334,AY=259;
  s+=duman(AX+96,AY-62,1,8)+duman(AX+152,AY-62,1,8);
  s+=`<path d="M${AX+2} ${AY} h238 l-14 8 h-212z" fill="${I}" opacity=".38"/>`;
  s+=`<g transform="translate(${AX} ${AY})">`;
  // direkler (hafif kıça yatık), bumbalar, sarılı yelkenler
  let arma="",ince="";
  const DIREK=[[202,118],[128,132],[46,108]];
  DIREK.forEach(([mx,mh])=>{const tx=mx-mh*.06;arma+=`M${mx} -15 L${N(tx)} ${-mh} `;ince+=`M${N(tx)} ${-mh} L${mx+17} -15 M${N(tx)} ${-mh} L${mx-15} -15 M${N(mx-mh*.036)} ${N(-mh*.6)} L${mx+13} -15 M${N(mx-mh*.036)} ${N(-mh*.6)} L${mx-11} -15 M${N(mx-mh*.045)} ${N(-mh*.72)} h-34 `});
  ince+=`M${N(202-118*.06)} -118 L286 -31 M${N(202-118*.036)} ${N(-118*.6)} L262 -24 M${N(128-132*.06)} -132 L${N(202-118*.06)} -118 M${N(46-108*.06)} -108 L${N(128-132*.06)} -132 `;
  s+=`<path d="${ince.trim()}" stroke="${I}" stroke-opacity=".8" stroke-width="1.1" fill="none"/><path d="${arma.trim()}" stroke="${I}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M200 -30 h-44 M126 -32 h-48 M44 -30 h-50" stroke="${I}" stroke-width="2.4" stroke-linecap="round"/><path d="M198 -32.6 h-40 M124 -34.6 h-44 M42 -32.6 h-46" stroke="${sun}" stroke-opacity=".9" stroke-width="2.6" stroke-linecap="round"/>`;
  // donanma süsü: cıvadradan direk tepelerinden kıça uzanan flama dizisi
  let fl="";const UC=[[286,-31],[194.9,-118],[120.1,-132],[39.5,-108],[-8,-24]];
  for(let j=0;j<UC.length-1;j++){const [ax,ay]=UC[j],[bx,by]=UC[j+1],n=Math.max(4,Math.round(Math.hypot(bx-ax,by-ay)/12));
    for(let q=1;q<n;q++){const t=q/n,px=ax+(bx-ax)*t,py=ay+(by-ay)*t;fl+=q%2?`M${N(px-3)} ${N(py)} h6 l-3 7.4z `:`M${N(px-2.6)} ${N(py)} h5.2 v5.6 h-5.2z `}}
  s+=`<path d="M-8 -24 L39.5 -108" stroke="${I}" stroke-opacity=".8" stroke-width="1.1"/><path d="${fl.trim()}" fill="${sun}" opacity=".95"/>`;
  // direk tepelerinde uzun flandralar, kıçta sancak (düz, yazısız)
  s+=`<path d="M120.1 -132 q24 -7 46 1 q-22 -1 -46 6z" fill="${sun}"/><path d="M194.9 -118 l22 3 l-22 4z M39.5 -108 l22 3 l-22 4z" fill="${sun}"/>`;
  s+=`<path d="M-7 -15 L-13 -46" stroke="${I}" stroke-width="1.6"/><path d="M-13 -46 q-16 4 -30 -1 l6 9 l-8 9 q16 4 35 -3z" fill="${sun}"/>`;
  // bacalar
  for(const bx of [92,148])s+=`<path d="M${bx} -15 L${bx-2} -62 L${bx+9} -62 L${bx+11} -15z" fill="${I}"/><path d="M${bx-1.6} -52 h11.2" stroke="${sun}" stroke-opacity=".85" stroke-width="3.4"/><path d="M${bx-2.6} -62 h12.2" stroke="${I}" stroke-width="2.4"/>`;
  // kıç gölgeliği (imparatoriçenin güvertesi), köprü, güverte evleri
  s+=`<path d="M0 -33 Q30 -39 62 -33 L62 -30 L0 -30z" fill="${sun}" opacity=".95"/><path d="M0 -30 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 h2" stroke="${sun}" stroke-width="1.3" fill="none"/><path d="M3 -30 V-15 M22 -30 V-15 M42 -30 V-15 M60 -30 V-15" stroke="${I}" stroke-width="1.3"/>`;
  s+=`<rect x="70" y="-23" width="20" height="9" fill="${I}"/><rect x="160" y="-24" width="34" height="10" fill="${I}"/><path d="M104 -38 H146 M108 -38 V-15 M142 -38 V-15" stroke="${I}" stroke-width="2"/>`;
  // güvertedekiler
  let kisi="";for(const x of [8,14,27,33,37,49,54,112,118,125,133,139,212,220,229,238])kisi+=`<path d="M${x-1.6} ${x>100&&x<146?-38:-15} v-6.4 h3.2 v6.4z"/><circle cx="${x}" cy="${x>100&&x<146?-46.6:-23.6}" r="1.9"/>`;
  s+=`<g fill="${I}">${kisi}</g>`;
  // tekne: kesme pruva, cıvadra, tornistan kıç
  s+=`<path d="M10 0 L-9 -16 L238 -16 Q250 -18 262 -24 L286 -31 L287 -29 L262 -19 L240 0z" fill="${I}"/>`;
  s+=`<path d="M-4 -10.4 L250 -10.8" stroke="${sun}" stroke-width="3.2" stroke-opacity=".95"/><path d="M4 -10.4 L246 -10.8" stroke="${I}" stroke-width="1.7" stroke-dasharray="3.2 4.6"/>`;
  s+=`<path d="M-9 -16 L238 -16 Q250 -18 262 -24" stroke="${sun}" stroke-opacity=".5" stroke-width="1" fill="none"/>`;
  // yandan çark davlumbazı
  s+=`<path d="M96 -3 A27 27 0 0 1 150 -3z" fill="${I}"/><path d="M99.5 -3 A23.5 23.5 0 0 1 146.5 -3" fill="none" stroke="${sun}" stroke-width="1.8" stroke-opacity=".9"/><path d="M123 -3 L123 -22 M123 -3 L109.6 -16.4 M123 -3 L136.4 -16.4 M123 -3 L105 -9 M123 -3 L141 -9" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2"/><circle cx="123" cy="-4" r="3" fill="${sun}"/>`;
  s+=`</g>`;
  // pruva köpüğü ve dümen suyu
  s+=`<path d="M${AX+226} ${AY} q16 -8 30 -1 q-10 1 -16 5 q-8 -3 -14 -4z" fill="${sun}" opacity=".9"/><path d="M${AX+96} ${AY+.5} h54" stroke="${sun}" stroke-opacity=".8" stroke-width="2.2" stroke-linecap="round"/>`;
  s+=`<path d="M${AX-70} ${AY+1} H${AX+226} M${AX-120} ${AY+6} H${AX-18} M${AX-96} ${AY-5} H${AX-20}" stroke="${sun}" stroke-opacity=".42" stroke-width="1.3" stroke-linecap="round"/>`;

  // --- ön kıyı (solda): kum rıhtım ---
  const KIYI=`M0 ${U} L${VX} ${U} L${xn(384)} 384 L0 384z`;
  s+=`<path d="${KIYI}" fill="${f2}"/><path d="${KIYI}" fill="url(#${uid}vk)"/>`;
  s+=`<path d="M${VX} ${U} L${xn(384)} 384" stroke="${I}" stroke-width="2.2" stroke-opacity=".8"/><path d="M${VX-3} ${U+1} L${xn(384)-9} 384" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/>`;
  // hurmalar ve tören çardağı (çizgili tente, sivri çatı)
  s+=ozHurma(22,214,40,I,5)+ozHurma(48,206,30,I,-4);
  s+=`<g transform="translate(8 268)"><rect x="-4" y="-5" width="96" height="6" fill="${I}"/><path d="M2 -5 V-38 M30 -5 V-38 M58 -5 V-38 M86 -5 V-38" stroke="${I}" stroke-width="2.6"/><path d="M-6 -38 L44 -66 L94 -38z" fill="${sun}"/><path d="M-6 -38 L44 -66 L8 -38z M44 -66 L36 -38 L22 -38z M44 -66 L64 -38 L50 -38z M44 -66 L94 -38 L78 -38z" fill="${I}" opacity=".5"/><path d="M-6 -38 l6.2 6 l6.3 -6 l6.2 6 l6.3 -6 l6.2 6 l6.3 -6 l6.2 6 l6.3 -6 l6.2 6 l6.3 -6 l6.2 6 l6.3 -6 l6.2 6 l6.3 -6 l6.2 6 l6.3 -6z" fill="${sun}"/><path d="M44 -66 V-84" stroke="${I}" stroke-width="1.8"/><path d="M44 -84 l20 3 l-5 3.4 l5 3.4 l-20 2z" fill="${sun}"/></g>`;
  // bayrak direkleri: ufka doğru küçülerek sıralanır, aralarında flama dizileri
  const DY=[366,316,281,255,236,222,211,203,197,192],tepe=[];
  let dir="",bay="",ip="",ucg="";
  DY.forEach(y=>{const k=kk(y),x=xn(y)-7*k,h=292*k;tepe.push([x,y-h,k]);
    dir+=`<path d="M${N(x)} ${N(y)} V${N(y-h)}" stroke="${I}" stroke-width="${N(Math.max(1,4.2*k))}" stroke-linecap="round"/><circle cx="${N(x)}" cy="${N(y-h)}" r="${N(Math.max(.9,3.4*k))}" fill="${sun}"/>`;
    bay+=`<path d="M${N(x)} ${N(y-h+4*k)} q${N(22*k)} ${N(-9*k)} ${N(44*k)} ${N(-1*k)} q${N(14*k)} ${N(5*k)} ${N(30*k)} ${N(1*k)} l${N(-12*k)} ${N(9*k)} l${N(11*k)} ${N(10*k)} q${N(-16*k)} ${N(5*k)} ${N(-30*k)} ${N(-1*k)} q${N(-20*k)} ${N(-7*k)} ${N(-43*k)} ${N(2*k)}z" fill="${sun}" opacity="${(.6+.4*Math.min(1,k*1.6)).toFixed(2)}"/>`});
  for(let j=0;j<tepe.length-1;j++){const [ax,ay,ka]=tepe[j],[bx,by]=tepe[j+1],mx=(ax+bx)/2,my=(ay+by)/2+30*ka;
    ip+=`M${N(ax)} ${N(ay+26*ka)} Q${N(mx)} ${N(my+26*ka)} ${N(bx)} ${N(by+20*ka)} `;
    const n=Math.max(3,Math.round(Math.hypot(bx-ax,by-ay)/(13*Math.max(ka,.35))));
    for(let q=1;q<n;q++){const t=q/n,px=(1-t)*(1-t)*ax+2*t*(1-t)*mx+t*t*bx,py=(1-t)*(1-t)*(ay+26*ka)+2*t*(1-t)*(my+26*ka)+t*t*(by+20*ka),w=4.6*Math.max(ka,.3);ucg+=`M${N(px-w)} ${N(py)} h${N(w*2)} l${N(-w)} ${N(w*2.5)}z `}}
  s+=`<path d="${ip.trim()}" stroke="${I}" stroke-opacity=".7" stroke-width="1" fill="none"/><path d="${ucg.trim()}" fill="${sun}" opacity=".9"/>`+dir+bay;
  // kalabalık: uzaktan yakına; el sallayanlar, şemsiyeler
  const kisiler=[];
  for(let i=0;i<96;i++){const y=198+Math.pow(r(),1.25)*196,k=kk(y);kisiler.push([xn(y)-k*(12+Math.pow(r(),1.6)*250),y,k,r(),r()])}
  kisiler.sort((a,b)=>a[1]-b[1]);
  let kal="",acik="";
  kisiler.forEach(([x,y,k,q,q2])=>{if(x<-6||(x>2&&x<106&&y>224&&y<270))return;const h=62*k*(.86+q2*.26),w=h*.17;
    kal+=`<path d="M${N(x-w)} ${N(y)} L${N(x-w*.72)} ${N(y-h*.74)} Q${N(x)} ${N(y-h*.82)} ${N(x+w*.72)} ${N(y-h*.74)} L${N(x+w)} ${N(y)}z"/><circle cx="${N(x)}" cy="${N(y-h*.87)}" r="${N(h*.105)}"/>`;
    if(q<.3){kal+=`<path d="M${N(x+w*.5)} ${N(y-h*.7)} L${N(x+w*1.9)} ${N(y-h*1.08)} l${N(w*.5)} ${N(h*.05)} L${N(x+w*.8)} ${N(y-h*.58)}z"/>`;acik+=`<circle cx="${N(x+w*2.3)} " cy="${N(y-h*1.12)}" r="${N(Math.max(1,h*.06))}"/>`}
    else if(q<.42){kal+=`<path d="M${N(x-w*.4)} ${N(y-h*.6)} L${N(x-w*1.2)} ${N(y-h*1.2)}" stroke="${I}" stroke-width="${N(Math.max(.8,h*.03))}"/>`;acik+=`<path d="M${N(x-w*3)} ${N(y-h*1.2)} Q${N(x-w*1.2)} ${N(y-h*1.52)} ${N(x+w*.6)} ${N(y-h*1.2)}z"/>`}
    else if(q<.6)kal+=`<path d="M${N(x-w*.9)} ${N(y-h*.93)} h${N(w*1.8)} v${N(-h*.1)} h${N(-w*1.8)}z"/>`});
  s+=`<g fill="${I}">${kal}</g><g fill="${sun}" opacity=".92">${acik}</g>`;
  return s;
},
"eniac-tanitimi-1946":(P,r)=>{
  /* Moore School, Şubat 1946: U biçimli salonu çeviren ENIAC panelleri alçak bir bakışla, tek kaçış noktalı perspektifte.
     Solda yakından geçen panel duvarı (neon gösterge ızgaraları, cam lambalar, kadranlar, fiş tahtaları, sarkan kablolar),
     dipte karşı duvar, sağda U'nun öbür kolu. Solda panellere kablo takan iki kadın programcı (arkadan, yüzsüz silüet);
     dipte fötr şapkalı gazeteci kalabalığı ve bir flaş patlaması. Başlık ~2.3:1 kırpılır, "1946" sağ altta x≈320'den başlar:
     sağ alt (x>320, y>270) yalnız düz döşeme. Portre, logo, okunur yazı yok; yalnız palet renkleri. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N,VX=430,VY=215;
  const SOL=(z,v)=>[VX-100/z,VY+v/z],SAG=(z,v)=>[VX+270/z,VY+v/z];
  const pt=a=>`${N(a[0])} ${N(a[1])}`,cok=(...a)=>"M"+a.map(pt).join(" L")+"z";
  const el=(x,y,rx,ry)=>`M${N(x-rx)} ${N(y)}a${N(rx)} ${N(ry)} 0 1 0 ${N(2*rx)} 0a${N(rx)} ${N(ry)} 0 1 0 ${N(-2*rx)} 0`;
  let s=`<defs><radialGradient id="${uid}ea"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".45" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}eb"><stop offset="0" stop-color="${sun}" stop-opacity="1"/><stop offset=".18" stop-color="${sun}" stop-opacity=".7"/><stop offset=".5" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ec" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ee" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${I}" stop-opacity=".1"/><stop offset=".7" stop-color="${I}" stop-opacity=".34"/><stop offset="1" stop-color="${I}" stop-opacity=".62"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ef" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs>`;

  // --- tavan: kirişler ve sarkıt lambalar ---
  s+=`<rect width="800" height="384" fill="url(#${uid}ef)"/>`;
  let kir="";for(let X=-60;X<=240;X+=50)kir+=`M${N(VX+X)} 115 L${N(VX+X*6)} ${VY-600}`;
  for(const z of [.9,.74,.6,.5])kir+=`M${pt(SOL(z,-100))} L${pt(SAG(z,-100))}`;
  s+=`<path d="${kir}" stroke="${f1}" stroke-opacity=".55" stroke-width="2" fill="none"/>`;
  for(const z of [.93,.72,.585]){const k=1/z,x=VX+85*k,y=VY-100*k;
    s+=`<circle cx="${N(x)}" cy="${N(y+13*k)}" r="${N(46*k)}" fill="url(#${uid}ea)" opacity=".7"/><path d="M${N(x)} ${N(y)} v${N(7*k)}" stroke="${I}" stroke-width="${N(.8*k)}"/><path d="M${N(x-6*k)} ${N(y+12*k)} Q${N(x)} ${N(y+3*k)} ${N(x+6*k)} ${N(y+12*k)}z" fill="${I}"/><ellipse cx="${N(x)}" cy="${N(y+12*k)}" rx="${N(5.4*k)}" ry="${N(1.5*k)}" fill="${sun}" opacity=".9"/>`}

  // --- döşeme: kaçış noktasına uzanan derzler ---
  s+=`<rect y="244" width="800" height="140" fill="url(#${uid}ec)"/><rect y="244" width="800" height="140" fill="${I}" opacity=".3"/>`;
  let derz="";for(let X=-63;X<=270;X+=37)derz+=`M${N(VX+X)} 250 L${N(VX+X*5)} ${VY+175}`;
  for(const k of [1.18,1.45,1.85,2.45,3.4])derz+=`M${N(VX-100*k)} ${N(VY+35*k)} L${N(VX+270*k)} ${N(VY+35*k)}`;
  s+=`<path d="${derz}" stroke="${I}" stroke-opacity=".34" stroke-width="1.2" fill="none"/>`;

  // --- pano: q(u,v) pano yüzeyini ekrana taşır; k düşey ölçek, kx pano genişliği (px), ince=yakın ayrıntı ---
  const pano=(q,k,kx,ince)=>{
    let o="",dolgu="",lit="",mid="",dim="",cam="",tel="",halka="",ibre="",priz="",izg="";
    const kut=(u0,v0,u1,v1)=>cok(q(u0,v0),q(u1,v0),q(u1,v1),q(u0,v1));
    const ry=q=>q*k,rx=(q,m)=>Math.min(q*k,kx*m);
    // havalandırma panjuru
    for(let v=-81;v<-73;v+=2.6)izg+=`M${pt(q(.14,v))} L${pt(q(.86,v))}`;
    // neon gösterge ızgarası
    dolgu+=kut(.1,-71,.9,-43);
    const nc=ince?5:4,nr=ince?7:5;
    for(let a=0;a<nc;a++)for(let b=0;b<nr;b++){const p=q(.2+a*.6/(nc-1),-67.5+b*21/(nr-1)),e=el(p[0],p[1],rx(1.25,.055),ry(1.25)),t=r();if(t<.42)lit+=e;else if(t<.72)mid+=e;else dim+=e}
    // cam lambalar (vakum tüpleri): ampul + parlayan flaman
    dolgu+=kut(.08,-39,.92,-17);
    const tc=ince?4:3;
    for(let a=0;a<tc;a++)for(let b=0;b<2;b++){const p=q(.2+a*.6/(tc-1),-33.6+b*10.6);const w=rx(2.1,.075),h=ry(4.4);cam+=`M${N(p[0]-w)} ${N(p[1]+h)} V${N(p[1]-h+w)} A${N(w)} ${N(w)} 0 0 1 ${N(p[0]+w)} ${N(p[1]-h+w)} V${N(p[1]+h)}z`;const e=el(p[0],p[1]+.4*k,rx(.6,.022),ry(2.5));if(r()<.82)lit+=e;else mid+=e;tel+=`M${N(p[0]-w*1.15)} ${N(p[1]+h+.5*k)} h${N(w*2.3)}`}
    // kadranlar
    for(let a=0;a<3;a++){const p=q(.24+a*.26,-8),w=rx(3.3,.1),h=ry(3.3),t=r()*6.28;halka+=el(p[0],p[1],w,h);ibre+=`M${N(p[0])} ${N(p[1])} l${N(Math.cos(t)*w*.8)} ${N(Math.sin(t)*h*.8)}`}
    // fiş tahtası
    dolgu+=kut(.08,1,.92,18);
    const pc=ince?6:4;
    for(let a=0;a<pc;a++)for(let b=0;b<3;b++){const p=q(.17+a*.66/(pc-1),4.5+b*5);priz+=el(p[0],p[1],rx(.95,.04),ry(.95))}
    o+=`<path d="${dolgu}" fill="${I}" opacity=".78"/><path d="${izg}" stroke="${I}" stroke-opacity=".8" stroke-width="${N(.8*k)}" fill="none"/>`;
    o+=`<path d="${cam}" fill="${sun}" fill-opacity=".17" stroke="${sun}" stroke-opacity=".5" stroke-width="${N(.32*k)}"/><path d="${tel}" stroke="${sun}" stroke-opacity=".45" stroke-width="${N(.9*k)}" fill="none"/>`;
    o+=`<path d="${kut(.1,-71,.9,-43)}" fill="${sun}" opacity=".07"/><path d="${dim}" fill="${sun}" opacity=".16"/><path d="${mid}" fill="${sun}" opacity=".5"/><path d="${lit}" fill="${sun}"/>`;
    o+=`<path d="${halka}" fill="${I}" stroke="${sun}" stroke-opacity=".5" stroke-width="${N(.45*k)}"/><path d="${ibre}" stroke="${sun}" stroke-opacity=".8" stroke-width="${N(.45*k)}" stroke-linecap="round" fill="none"/>`;
    o+=`<path d="${priz}" fill="${s2}" opacity=".75"/>`;
    return o};
  // fiş kabloları: pano yüzeyinde sarkan yaylar
  const kablo=(q,k,n)=>{let a="",b="";for(let i=0;i<n;i++){const u0=.15+r()*.5,v0=4.5+Math.floor(r()*3)*5,u1=u0+.35+r()*.9,v1=r()<.4?24.5:4.5+Math.floor(r()*3)*5,p0=q(u0,v0),p1=q(u1,v1),pm=q((u0+u1)/2,Math.max(v0,v1)+7+r()*9),d=`M${pt(p0)} Q${pt(pm)} ${pt(p1)}`;if(i%3==1)b+=d;else a+=d}
    return `<path d="${a}" stroke="${I}" stroke-width="${N(1.05*k)}" stroke-linecap="round" fill="none"/><path d="${b}" stroke="${s2}" stroke-opacity=".8" stroke-width="${N(.8*k)}" stroke-linecap="round" fill="none"/>`};
  // duvar gövdesi: davlumbaz bandı, pano gövdesi, taban rayları
  const duvar=(q,u0,u1,w)=>`<path d="${cok(q(u0,-100),q(u1,-100),q(u1,35),q(u0,35))}" fill="${f2}"/><path d="${cok(q(u0,-84),q(u1,-84),q(u1,20),q(u0,20))}" fill="${f1}" opacity=".5"/><path d="${cok(q(u0,-100),q(u1,-100),q(u1,-85),q(u0,-85))}" fill="${I}" opacity=".6"/><path d="M${pt(q(u0,-85))} L${pt(q(u1,-85))} M${pt(q(u0,24.5))} L${pt(q(u1,24.5))} M${pt(q(u0,29))} L${pt(q(u1,29))}" stroke="${sun}" stroke-opacity=".3" stroke-width="${w}" fill="none"/><path d="M${pt(q(u0,20))} L${pt(q(u1,20))}" stroke="${I}" stroke-opacity=".7" stroke-width="${w}" fill="none"/>`;

  // --- karşı duvar (dipte, cepheden) ---
  const KQ=(u,v)=>[330+u*370,VY+v],KW=370/12;
  s+=duvar(KQ,0,1,1);
  let ayr="";
  for(let i=0;i<12;i++){const q=(u,v)=>KQ((i+u)/12,v);s+=pano(q,1,KW,false);if(i<11)s+=kablo(q,1,2);ayr+=`M${N(330+i*KW)} ${VY-84} V${VY+35}`}
  s+=`<path d="${ayr}" stroke="${I}" stroke-width="1.3" fill="none"/>`;
  // --- sağ kol (U'nun öbür ucu) ---
  s+=duvar(SAG,1,.72,1);ayr="";
  for(let i=0;i<3;i++){const z0=1-i*.09,q=(u,v)=>SAG(z0-u*.09,v),k=1/(z0-.045);s+=pano(q,k,270*.09*k*k,false)+kablo(q,k,2);ayr+=`M${pt(SAG(z0,-84))} L${pt(SAG(z0,35))}`}
  s+=`<path d="${ayr}" stroke="${I}" stroke-width="1.4" fill="none"/><path d="${cok(SAG(1,-100),SAG(.72,-100),SAG(.72,35),SAG(1,35))}" fill="${I}" opacity=".28"/>`;
  // --- sol kol: yakından geçen pano duvarı ---
  s+=duvar(SOL,.2,1,1.4);
  for(let i=15;i>=0;i--){const z0=.232+i*.048,q=(u,v)=>SOL(z0+u*.048,v),k=1/(z0+.024);
    s+=pano(q,k,100*.048*k*k,k>1.5)+kablo(q,k,k>1.5?3:2);
    s+=`<path d="M${pt(SOL(z0,-84))} L${pt(SOL(z0,35))}" stroke="${I}" stroke-width="${N(1.2*k)}"/><path d="M${pt(SOL(z0,-84))} L${pt(SOL(z0,20))}" stroke="${sun}" stroke-opacity=".18" stroke-width="${N(.4*k)}" transform="translate(${N(1*k)} 0)"/>`}
  // duvarların döşemedeki yansıması + lamba ışığı
  s+=`<path d="${cok(SOL(.2,35),SOL(1,35),[700,250],[800,VY+35/.72],[800,VY+56/.72],[700,268],SOL(1,53),SOL(.2,58))}" fill="url(#${uid}ed)" opacity=".4"/>`;
  s+=`<path d="${cok(SOL(.2,-100),SOL(1,-100),SOL(1,35),SOL(.2,35))}" fill="url(#${uid}ee)"/>`;
  s+=`<circle cx="150" cy="196" r="270" fill="url(#${uid}ea)" opacity=".7"/><circle cx="520" cy="178" r="210" fill="url(#${uid}ea)" opacity=".32"/>`;

  // --- gazeteciler (dipte, fötr şapkalı silüetler) ---
  const adam=(x,y,h,tip)=>{const k=h/100;let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${N(k)})" fill="${I}">`;
    g+=`<path d="M-11 -80 Q0 -85.5 11 -80 L12.6 -40 L8.2 -38 L7 0 L1.4 0 L.5 -34 L-.5 -34 L-1.4 0 L-7 0 L-8.2 -38 L-12.6 -40z"/><ellipse cx="0" cy="-90" rx="5.3" ry="6"/>`;
    if(tip==1)g+=`<path d="M-6.4 -94 L6.4 -94 L7.4 -98.5 Q0 -102.5 -7.4 -98.5z"/><path d="M-6.4 -94 L-9.5 -92.6 L-6 -93z"/>`;
    else g+=`<ellipse cx="0" cy="-94.5" rx="9" ry="1.7"/><path d="M-5.6 -94.5 L-5 -101 Q0 -103.4 5 -101 L5.6 -94.5z"/>`;
    if(tip==2)g+=`<path d="M-10 -77 L-13 -90 L-5 -99 M10 -77 L13 -90 L5 -99" stroke="${I}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="-6.5" y="-108" width="13" height="10" rx="1"/><path d="M6.5 -105 L11 -112"  stroke="${I}" stroke-width="1.6"/><circle cx="12.5" cy="-114.5" r="4.6"/>`;
    if(tip==3)g+=`<path d="M10 -77 L15 -66 L7 -60" stroke="${I}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="2" y="-66" width="8" height="10" fill="${sun}" opacity=".7" transform="rotate(-14 6 -61)"/>`;
    return g+`</g>`};
  const KAL=[[446,253,60,0],[462,257,65,3],[481,254,62,1],[497,258,66,0],[516,254,61,0],[533,259,67,3],[584,255,63,0],[601,259,66,1],[619,254,61,0],[637,258,65,3],[656,254,62,0],[676,257,64,0],[744,258,63,0],[764,262,67,1]];
  s+=`<ellipse cx="560" cy="259" rx="140" ry="6" fill="${I}" opacity=".5"/><ellipse cx="754" cy="263" rx="30" ry="4" fill="${I}" opacity=".5"/>`;
  const FX=558+12.5*.66,FY=258-114.5*.66;
  s+=`<circle cx="${N(FX)}" cy="${N(FY)}" r="120" fill="url(#${uid}eb)"/>`;
  for(const [x,y,h,t] of KAL)s+=adam(x,y,h,t);
  s+=adam(558,258,66,2);
  // flaş patlaması
  s+=`<circle cx="${N(FX)}" cy="${N(FY)}" r="30" fill="url(#${uid}eb)"/>`;
  let isin="";for(let i=0;i<12;i++){const a=i*Math.PI/6+.2,l=i%2?30:58,w=.2;isin+=`M${N(FX+Math.cos(a-w)*7)} ${N(FY+Math.sin(a-w)*7)} L${N(FX+Math.cos(a)*l)} ${N(FY+Math.sin(a)*l)} L${N(FX+Math.cos(a+w)*7)} ${N(FY+Math.sin(a+w)*7)}z`}
  s+=`<path d="${isin}" fill="${sun}" opacity=".85"/><circle cx="${N(FX)}" cy="${N(FY)}" r="7" fill="${sun}"/>`;

  // --- iki programcı (arkadan; 1940'lar: omuz hizası bukleli saç, bluz, diz altı etek) ---
  const kadin=(x,y,h,poz)=>{const k=h/100;
    const govde=c=>{let g=`<g fill="${c}" stroke="${c}">`;
      g+=`<path d="M-7 -27 L-2 -27 Q-1.6 -17 -3 -6 L-5.6 -6 Q-8.2 -17 -7 -27z M2 -27 L7 -27 Q8.2 -17 5.6 -6 L3 -6 Q1.6 -17 2 -27z" stroke="none"/>`;
      g+=`<path d="M-6.2 -6.5 L-2.6 -6.5 L-2.2 -1.2 Q-2.2 0 -3.6 0 L-7.4 0 Q-7.6 -2 -6.2 -3z M2.6 -6.5 L6.2 -6.5 L6.2 -3 Q7.6 -2 7.4 0 L3.6 0 Q2.2 0 2.2 -1.2z" stroke="none"/>`;
      g+=`<path d="M-7 -59 L7 -59 C10 -51 12.6 -39 13 -27.5 Q0 -25 -13 -27.5 C-12.6 -39 -10 -51 -7 -59z" stroke="none"/>`;
      g+=`<path d="M-10.6 -78.6 C-8.6 -82.2 -4 -82.6 0 -82.6 C4 -82.6 8.6 -82.2 10.6 -78.6 C11.4 -73 9.4 -66 6.9 -58.4 L-6.9 -58.4 C-9.4 -66 -11.4 -73 -10.6 -78.6z" stroke="none"/>`;
      g+=`<path d="M-2.3 -86 L2.3 -86 L2.8 -81 L-2.8 -81z" stroke="none"/><ellipse cx="0" cy="-91.4" rx="5.5" ry="6.5" stroke="none"/>`;
      g+=`<path d="M-7.3 -92 C-8.6 -99.5 -3.4 -103.4 .6 -102.3 C5.8 -103.6 9 -98.4 7.9 -92.4 C9.8 -88.6 8.8 -83.6 5.4 -82.9 C3 -84.6 -3 -84.6 -5.4 -82.9 C-8.8 -83.6 -9.6 -88.4 -7.3 -92z" stroke="none"/>`;
      const kol=d=>`<path d="${d}" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      if(poz==0)g+=kol("M-9.4 -77.6 L-17 -85 L-22.5 -98.5")+kol("M9.4 -77.6 L12.4 -66 L10.6 -54.5");
      else g+=kol("M-9.4 -77.6 L-14.6 -66.4 L-24 -66.6")+kol("M9.4 -77.6 L13.4 -66.6 L8.6 -59.6");
      return g+`</g>`};
    let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${N(k)})">`;
    g+=`<ellipse cx="9" cy="1" rx="26" ry="3.4" fill="${I}" opacity=".5"/>`;
    g+=`<g transform="translate(-.8 -.25)" opacity=".42">${govde(sun)}</g>`+govde(I);
    if(poz==1)g+=`<rect x="4.5" y="-67" width="9.5" height="12.5" rx=".6" fill="${sun}" opacity=".8" transform="rotate(-12 9 -61)"/><path d="M6.2 -64.5 l6.4 -1.4" stroke="${I}" stroke-width="1.1" transform="rotate(-12 9 -61)"/>`;
    return g+`</g>`};
  // ellerindeki kablolar: panodaki prize uzanır
  const AX=212,AY=313,AH=160,BX=98,BY=369,BH=250;
  const ae=[AX-22.5*AH/100,AY-98.5*AH/100],be=[BX-24*BH/100,BY-66.6*BH/100];
  s+=`<path d="M${pt(ae)} Q${N(ae[0]-6)} ${N(ae[1]+62)} ${N(ae[0]-30)} ${N(ae[1]+58)} M${N(AX+10.6*1.6)} ${N(AY-54.5*1.6)} Q${N(AX+24)} ${N(AY-20)} ${N(AX+2)} ${N(AY-6)} Q${N(AX-30)} ${N(AY+8)} ${N(AX-64)} ${N(AY-22)}" stroke="${I}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M${pt(be)} Q${N(be[0]-4)} ${N(be[1]+50)} ${N(be[0]-34)} ${N(be[1]+44)}" stroke="${I}" stroke-width="3.6" stroke-linecap="round" fill="none"/>`;
  s+=`<circle cx="${N(ae[0])}" cy="${N(ae[1])}" r="16" fill="url(#${uid}eb)" opacity=".6"/>`;
  s+=kadin(AX,AY,AH,0)+kadin(BX,BY,BH,1);
  return s;
},
"agatha-christie-kayboluyor-1926":(P,r)=>{
  /* Newlands Corner (Surrey), 4 Aralık 1926 sabahı: otlu yamacın yarısında terk edilmiş, kaputu çalılara gömülü, farları hâlâ yanan
     körüklü Morris Cowley; çıplak kış ağaçları, sis, uzak sırtta fenerli arama ekibi (yüzsüz siluetler), sol altta tebeşir ocağının soluk yüzü.
     Kırpma: otomobil, ağaç ve çalılar x<350 ve y<300'de; sağ alt (x>320, y>270) yalnız sisli çimen. */
  const {f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  const gy=x=>222+.13*x-.00002*x*x, fr=x=>208-11*Math.sin((x-250)/150)+x*.012;
  let s=`<defs><radialGradient id="${uid}ag"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".45" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}al"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset=".5" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}az" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset=".5" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}as" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient></defs>`;

  // --- gök: puslu kış şafağı, alçak bulut şeritleri ---
  s+=`<circle cx="310" cy="214" r="300" fill="url(#${uid}ag)"/>`;
  for(const [x,y,w,h,o] of [[-30,96,300,7,.12],[230,122,330,6,.14],[520,104,300,8,.1],[90,150,260,5,.16],[430,160,300,5,.15]])s+=`<path d="M${x} ${y} Q${x+w/2} ${y-h*2.2} ${x+w} ${y} Q${x+w/2} ${y-h*.3} ${x} ${y}z" fill="${sun}" opacity="${o}"/>`;

  // --- North Downs: en uzak tepe, sonra arama ekibinin yürüdüğü sırt ---
  s+=`<path d="M0 196 Q130 172 270 190 Q420 208 560 182 Q690 162 800 180 L800 260 L0 260z" fill="${f1}" opacity=".4"/>`;
  let d=`M0 ${N(fr(0))}`;for(let x=25;x<=800;x+=25)d+=` L${x} ${N(fr(x)+(r()-.5)*1.6)}`;
  // sırttaki uzak çıplak ağaçlar ve çalı kümeleri
  const agac=(x,y,L,a0,op)=>{const k=[[],[],[],[],[]];
    const dal=(x,y,a,L,q)=>{const x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;k[q].push(`M${N(x)} ${N(y)}L${N(x2)} ${N(y2)}`);
      if(q<4){const n=q<2?3:2;for(let i=0;i<n;i++)dal(x+(x2-x)*(n>2&&i==2?.62:1),y+(y2-y)*(n>2&&i==2?.62:1),a+(i==0?-1:i==1?1:(r()<.5?-1:1)*1.5)*(.3+r()*.34)+(-1.57-a)*.12,L*(.6+r()*.16),q+1)}};
    dal(x,y,a0,L,0);
    let g=`<g stroke="${I}" fill="none" stroke-linecap="round" opacity="${op}">`;
    k.forEach((p,i)=>{g+=`<path d="${p.join("")}" stroke-width="${N(L*[.11,.062,.036,.022,.013][i])}"/>`});return g+`</g>`};
  for(const [x,L] of [[392,20],[561,26],[772,22]])s+=agac(x,fr(x)+2,L,-1.57+(r()-.5)*.2,.55);
  s+=`<path d="${d} L800 300 L0 300z" fill="${f1}" opacity=".85"/><path d="${d}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1"/>`;
  for(const [x,q] of [[430,7],[444,5],[606,6],[690,8],[704,5]])s+=`<ellipse cx="${x}" cy="${N(fr(x)+1)}" rx="${q*1.5}" ry="${q}" fill="${f1}"/>`;

  // --- arama ekibi: sırtta fenerli, sopalı küçük siluetler (miğferli polisler ve kasketli gönüllüler) ---
  const arayan=(x,h,polis,yon)=>{const y=fr(x)+1.5,k=h/22;
    let g=`<circle cx="${N(x+yon*9*k)}" cy="${N(y-9*k)}" r="${N(15*k)}" fill="url(#${uid}al)" opacity=".7"/><g transform="translate(${N(x)} ${N(y)}) scale(${N(k*yon)} ${N(k)})">`;
    g+=`<path d="M-3.4 0 L-4 -9 L-3 -16.5 Q0 -18.4 3 -16.5 L4.2 -8 L3.8 0 L1 0 L.4 -7 L-.8 0z" fill="${I}"/><circle cx=".3" cy="-19.6" r="2.3" fill="${I}"/>`;
    g+=polis?`<path d="M-2.4 -20.2 Q-2 -24.6 .4 -24.8 Q2.8 -24.6 3 -20.2z" fill="${I}"/>`:`<path d="M-2.4 -21 Q.2 -23.4 2.8 -21.4 L4.6 -20.8 L-2.4 -20.6z" fill="${I}"/>`;
    g+=`<path d="M2.6 -15 L7.4 -11.4 L9 -11" stroke="${I}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M-3 -14.6 L-6.6 -9 M-7.4 -12 L-5 1" stroke="${I}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
    return g+`<rect x="8" y="-10.6" width="2.4" height="3.4" rx=".6" fill="#fff"/></g>`};
  s+=arayan(472,21,1,-1)+arayan(516,23,0,-1)+arayan(588,22,1,1)+arayan(640,20,0,-1)+arayan(718,22,1,-1);
  // sırt ile yamaç arasına çöken sis
  s+=`<rect y="218" width="800" height="90" fill="url(#${uid}as)"/>`;
  for(let i=0;i<7;i++)s+=`<ellipse cx="${N(80+i*118+r()*50)}" cy="${N(236+r()*26)}" rx="${N(110+r()*70)}" ry="${N(5+r()*5)}" fill="#fff" opacity="${(.06+r()*.06).toFixed(2)}"/>`;

  // --- öndeki otlu yamaç (soldan sağa alçalır) ---
  d=`M0 ${gy(0)}`;for(let x=40;x<=800;x+=40)d+=` L${x} ${N(gy(x)+(r()-.5)*2)}`;
  s+=`<path d="${d} L800 384 L0 384z" fill="url(#${uid}az)"/><path d="${d}" fill="none" stroke="${sun}" stroke-opacity=".28" stroke-width="1.2"/>`;
  // tebeşir ocağı: sol altta soluk kesik yüz
  s+=`<path d="M0 334 Q70 326 150 338 Q214 348 262 384 L0 384z" fill="${sun}" opacity=".2"/><path d="M0 334 Q70 326 150 338 Q214 348 262 384" fill="none" stroke="${I}" stroke-width="3" opacity=".7"/>`;
  s+=`<path d="M8 350 Q70 344 128 354 M0 366 Q90 358 176 374 M40 380 Q110 374 190 384" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2" fill="none"/>`;
  // ot tutamları (yalnız solda ve ortada)
  let ot="";for(let i=0;i<60;i++){const x=r()*340,y=gy(x)+3+r()*r()*70,h=2.5+r()*4;ot+=`M${N(x)} ${N(y)}l${N(-1.4-r()*1.6)} ${N(-h*.8)}M${N(x+.8)} ${N(y)}l${N((r()-.5)*1.2)} ${N(-h*1.2)}M${N(x+1.6)} ${N(y)}l${N(.8+r()*2)} ${N(-h*.8)}`}
  s+=`<path d="${ot}" stroke="${sun}" stroke-opacity=".24" stroke-width=".8" fill="none" stroke-linecap="round"/>`;
  // tekerlek izleri: yukarıdan otomobile inen iki çizgi
  s+=`<path d="M0 ${N(gy(0)+8)} Q60 ${N(gy(60)+7)} 112 ${N(gy(112)+3)} M0 ${N(gy(0)+17)} Q70 ${N(gy(70)+14)} 132 ${N(gy(132)+7)}" stroke="${I}" stroke-opacity=".6" stroke-width="2.2" fill="none"/>`;

  // --- büyük çıplak ağaç (sol kenar) ---
  s+=agac(46,gy(46)+12,62,-1.5,1);
  s+=`<path d="M38 ${N(gy(46)+14)} Q44 ${N(gy(46)+2)} 43 ${N(gy(46)-30)} L50 ${N(gy(46)-30)} Q50 ${N(gy(46)+2)} 58 ${N(gy(46)+14)}z" fill="${I}"/>`;

  // --- Morris Cowley (1926, körüklü dört kişilik): (0,0)=iki tekerlek arası zemin; burun sağda, yokuş aşağı ---
  const CX=176,CY=gy(CX)+1;
  s+=`<ellipse cx="${CX+6}" cy="${N(CY+5)}" rx="120" ry="8" fill="${I}" opacity=".5" transform="rotate(7 ${CX} ${N(CY)})"/>`;
  s+=`<g transform="translate(${CX} ${N(CY)}) rotate(7) scale(1.25)" stroke-linejoin="round" stroke-linecap="round">`;
  // far ışığı: çalıların içinden sise vuran huzme
  s+=`<circle cx="80" cy="-51" r="30" fill="url(#${uid}al)" opacity=".8"/>`;
  // tekerlekler (telli jant)
  for(const x of [-52,52]){s+=`<circle cx="${x}" cy="-17" r="17" fill="${I}"/><circle cx="${x}" cy="-17" r="12" fill="${f2}" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/>`;
    let t="";for(let i=0;i<12;i++){const a=i*Math.PI/6;t+=`M${x} -17l${N(Math.cos(a)*12)} ${N(Math.sin(a)*12)}`}
    s+=`<path d="${t}" stroke="${sun}" stroke-opacity=".4" stroke-width=".7"/><circle cx="${x}" cy="-17" r="2.6" fill="${sun}" opacity=".7"/>`}
  // yedek tekerlek (arkada), gövde, kaput, yuvarlak "bullnose" radyatör
  s+=`<ellipse cx="-87" cy="-42" rx="3.4" ry="15" fill="${I}" stroke="${sun}" stroke-opacity=".35" stroke-width=".8"/>`;
  s+=`<path d="M-80 -24 L-83 -47 Q-83 -53 -77 -53 L22 -53 L25 -50 L68 -48 Q77 -48 77 -39 L77 -24z" fill="${I}"/>`;
  // körük (açık tavan bezi), ön cam, koltuk arkalıkları, direksiyon
  s+=`<path d="M18 -80 Q-30 -87 -68 -82 Q-86 -79 -85 -53 L-70 -53 Q-71 -72 -60 -75 L17 -75z" fill="${I}"/>`;
  s+=`<path d="M22 -53 L18 -80" stroke="${I}" stroke-width="2.6"/><path d="M20.4 -56 L17.6 -74" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>`;
  s+=`<path d="M-28 -53 L-30 -63 Q-25 -66 -20 -63 L-18 -53z M-64 -53 L-65 -62 Q-59 -65 -53 -62 L-52 -53z" fill="${I}"/><path d="M13 -53 L5 -61 M2.6 -67.5 L7 -55.5" stroke="${I}" stroke-width="2.2"/>`;
  // çamurluklar ve basamak
  s+=`<path d="M-76 -27 Q-72 -40 -52 -40 Q-33 -40 -28 -22 L30 -22 Q31 -41 52 -41 Q70 -41 79 -27" fill="none" stroke="${I}" stroke-width="4.4"/>`;
  s+=`<path d="M-74 -30 Q-70 -42 -52 -42 Q-34 -42 -29 -25 M-26 -24.4 L28 -24.4 M31 -27 Q33 -43 52 -43 Q69 -43 78 -30" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1"/>`;
  // ışık çizgileri: körük sırtı, bel hattı, kaput, radyatör kavsi, kapılar, kaput panjurları
  s+=`<path d="M17 -81 Q-30 -88 -68 -83 Q-84 -80 -86 -60" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.1"/>`;
  s+=`<path d="M-77 -53 L22 -53 M26 -50.4 L68 -48.4" stroke="${sun}" stroke-opacity=".6" stroke-width="1"/><path d="M69 -48 Q77 -48 77 -39 L77 -27" fill="none" stroke="${sun}" stroke-opacity=".9" stroke-width="1.3"/>`;
  s+=`<path d="M-8 -52 L-8 -27 M-41 -52 L-41 -36 M24 -50 L24 -27 M-12 -45 l-4 0 M-45 -45 l-4 0" stroke="${sun}" stroke-opacity=".3" stroke-width=".9"/>`;
  s+=`<path d="M34 -44 l0 12 M39 -44 l0 12 M44 -44 l0 12 M49 -43.6 l0 12 M54 -43.4 l0 12 M59 -43 l0 12" stroke="${sun}" stroke-opacity=".3" stroke-width=".9"/>`;
  // far: tambur gövde + parlak cam
  s+=`<path d="M66 -57 L74 -57.6 Q77 -52 74 -45.6 L66 -46 Q63.6 -51.6 66 -57z" fill="${I}" stroke="${sun}" stroke-opacity=".5" stroke-width=".8"/><ellipse cx="75.4" cy="-51.6" rx="1.8" ry="5.6" fill="#fff"/>`;
  s+=`</g>`;

  // --- kaputu yutan çalılık: koyu kümeler + çıplak dallar; arasından far ışığı sızar ---
  const BX=296,BY=gy(BX),LX=CX+103.6,LY=CY-51.5;
  s+=`<path d="M${N(LX)} ${N(LY-4)} L${N(LX+190)} ${N(LY-22)} L${N(LX+190)} ${N(LY+62)} L${N(LX)} ${N(LY+5)}z" fill="url(#${uid}ab)"/>`;
  for(const [x,y,q,c] of [[-30,-9,16,I],[-12,-20,21,f2],[10,-16,20,I],[30,-9,15,f2],[-22,-36,15,I],[2,-42,17,I],[22,-32,13,I],[-8,-56,10,I],[44,-2,9,I],[-42,0,9,f2]])s+=`<ellipse cx="${BX+x}" cy="${N(BY+y)}" rx="${q*1.15}" ry="${q}" fill="${c}" opacity=".93"/>`;
  let dl="";for(let i=0;i<34;i++){const x=BX-42+r()*88,a=-1.57+(r()-.5)*1.3,L=30+r()*48,x2=x+Math.cos(a)*L,y2=BY+Math.sin(a)*L;
    dl+=`M${N(x)} ${N(BY+2)}Q${N(x+(r()-.5)*8)} ${N(BY-L*.5)} ${N(x2)} ${N(y2)}l${N((r()-.5)*12)} ${N(-4-r()*7)}`}
  s+=`<path d="${dl}" stroke="${I}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  s+=`<circle cx="${N(LX)}" cy="${N(LY)}" r="34" fill="url(#${uid}al)" opacity=".6"/><circle cx="${N(LX)}" cy="${N(LY)}" r="3.4" fill="#fff" opacity=".95"/>`;
  for(let i=0;i<5;i++)s+=`<path d="M${N(LX+2)} ${N(LY)} l${N(50+r()*40)} ${N(-8+i*7+r()*4)}" stroke="#fff" stroke-opacity=".25" stroke-width="1"/>`;

  // --- yamaçta alçak sis şeritleri (sağ alt sakin kalır) ---
  for(const [x,y,w,h,o] of [[520,292,300,9,.1],[640,330,260,10,.08],[400,352,280,9,.07],[150,300,170,6,.08]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff" opacity="${o}"/>`;
  return s;
},
"attention-is-all-you-need-2017":(P,r)=>{
  /* 2017, bir araştırma ofisinde gece: boydan boya camın önündeki masada açık bir dizüstü bilgisayar, kâğıt yığını, kupa
     ve arkadan görünen yüzsüz iki araştırmacı silüeti (biri masada oturur, öteki camın önünde ağı gösterir). Ekrandan yükselen ışık, havada süzülen sekiz düğüme (cümlenin
     kelimeleri) dağılır; her düğüm ötekilere farklı kalınlıkta ışık yaylarıyla bağlıdır ("herkes herkese bakar": öz-dikkat
     ağırlıkları). Ağın uçları camın ardındaki yıldızlarla birleşip takımyıldıza dönüşür. Ekranda yalnız kare ısı haritası.
     Kırpma: başlık ~2.3:1 kırpılır, yıl sağ altta: x>320, y>270 yalnız düz masa yüzeyi ve gölge. Yazı, rakam, logo, yüz yok. */
  const {s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ta"><stop offset="0" stop-color="${sun}" stop-opacity=".95"/><stop offset=".25" stop-color="${sun}" stop-opacity=".45"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}tb"><stop offset="0" stop-color="${sun}" stop-opacity=".42"/><stop offset=".5" stop-color="${s2}" stop-opacity=".2"/><stop offset="1" stop-color="${s2}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}tc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}td" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}te" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset="1" stop-color="${I}" stop-opacity=".6"/></linearGradient></defs>`;

  // --- camın ardı: ufuk ışıltısı, alçak tepeler, ışıkları yanan alçak ofis yapıları ---
  s+=`<ellipse cx="300" cy="262" rx="520" ry="120" fill="url(#${uid}tb)"/>`;
  let tp="M0 262 L0 236";for(let x=0;x<=800;x+=40)tp+=` Q${x+20} ${N(226+r()*16)} ${x+40} ${N(234+r()*10)}`;
  s+=`<path d="${tp} L800 262z" fill="${f1}" opacity=".8"/>`;
  let bina="",isik="";
  for(let x=4;x<800;){const w=26+r()*44,h=8+r()*22;bina+=`M${N(x)} 264 v${N(-h)} h${N(w)} v${N(h)}z`;
    for(let a=x+4;a<x+w-4;a+=6)for(let b=262-h+4;b<259;b+=6)if(r()<.3)isik+=`M${N(a)} ${N(b)} h2.6 v2 h-2.6z`;
    x+=w+3+r()*26}
  s+=`<path d="${bina}" fill="${f2}"/><path d="${isik}" fill="${sun}" opacity=".5"/>`;

  // --- yıldızlar: ağın bağlanacağı parlak noktalar ---
  const Y=[[118,108],[214,76],[352,88],[468,72],[566,96],[668,80],[742,122],[62,158]];
  const pir=(x,y,k)=>`M${N(x)} ${N(y-k)} Q${N(x)} ${N(y)} ${N(x+k)} ${N(y)} Q${N(x)} ${N(y)} ${N(x)} ${N(y+k)} Q${N(x)} ${N(y)} ${N(x-k)} ${N(y)} Q${N(x)} ${N(y)} ${N(x)} ${N(y-k)}z`;

  // --- düğümler (kelimeler): ekranın üstünde süzülen yay ---
  const D=[];for(let i=0;i<8;i++)D.push([146+i*65+(r()-.5)*14,197-34*Math.sin(Math.PI*(i+.6)/8.2)-i*3+(r()-.5)*12,3.4+r()*2.6]);
  const EX=250,EY=250;
  // ekrandan düğümlere yükselen ışık hüzmesi
  s+=`<path d="M214 262 L${N(D[0][0]-26)} ${N(D[0][1])} L${N(D[7][0]+26)} ${N(D[7][1])} L286 262z" fill="url(#${uid}td)" opacity=".5"/>`;
  let akis="";for(const d of D)akis+=`M${EX} ${EY} Q${N((EX+d[0])/2-(d[0]-EX)*.12)} ${N((EY+d[1])/2+18)} ${N(d[0])} ${N(d[1])}`;
  s+=`<path d="${akis}" stroke="${sun}" stroke-opacity=".34" stroke-width=".9" stroke-dasharray="1.5 5" stroke-linecap="round" fill="none"/>`;

  // --- dikkat yayları: her çift bağlı, kalınlık = ağırlık ---
  const guc={"0-3":1,"1-6":.9,"2-4":.75,"3-7":.8,"1-2":.6,"5-6":.7,"0-7":.5,"4-7":.6};
  let ince="",orta="",kalin="",ak="";
  for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
    const a=D[i],b=D[j],u=b[0]-a[0],t=r(),w=guc[i+"-"+j]||t*t*.5;
    const yay=`M${N(a[0])} ${N(a[1])} Q${N((a[0]+b[0])/2)} ${N((a[1]+b[1])/2-u*.42-6)} ${N(b[0])} ${N(b[1])}`;
    if(w>.85){kalin+=yay;ak+=yay}else if(w>.55)kalin+=yay;else if(w>.2)orta+=yay;else ince+=yay}
  s+=`<path d="${ince}" stroke="${sun}" stroke-opacity=".22" stroke-width=".7" fill="none"/>`;
  s+=`<path d="${orta}" stroke="${sun}" stroke-opacity=".45" stroke-width="1.3" fill="none"/>`;
  s+=`<path d="${kalin}" stroke="${sun}" stroke-opacity=".28" stroke-width="6" stroke-linecap="round" fill="none"/><path d="${kalin}" stroke="${sun}" stroke-opacity=".85" stroke-width="2.3" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="${ak}" stroke="#fff" stroke-opacity=".8" stroke-width="1" fill="none"/>`;

  // --- ağın yıldızlara uzanan uçları + takımyıldız çizgileri ---
  const bag=[[0,7],[0,0],[1,1],[2,1],[2,2],[3,2],[4,3],[5,3],[5,4],[6,4],[6,5],[7,5],[7,6]];
  let uc="";for(const [d,y] of bag)uc+=`M${N(D[d][0])} ${N(D[d][1])} L${Y[y][0]} ${Y[y][1]}`;
  let tk="M"+Y.slice(0,7).map(p=>p[0]+" "+p[1]).join(" L")+`M${Y[7][0]} ${Y[7][1]} L${Y[0][0]} ${Y[0][1]}`;
  s+=`<path d="${uc}" stroke="${sun}" stroke-opacity=".34" stroke-width=".7" stroke-dasharray="7 4" fill="none"/><path d="${tk}" stroke="#fff" stroke-opacity=".3" stroke-width=".6" fill="none"/>`;
  let yp="";for(const [x,y] of Y){const k=5+r()*5;s+=`<circle cx="${x}" cy="${y}" r="${N(k*2.2)}" fill="url(#${uid}ta)" opacity=".45"/>`;yp+=pir(x,y,k)}
  s+=`<path d="${yp}" fill="#fff" opacity=".92"/>`;

  // --- düğümlerin kendisi ---
  for(const [x,y,k] of D)s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(k*4.2)}" fill="url(#${uid}ta)" opacity=".75"/><circle cx="${N(x)}" cy="${N(y)}" r="${N(k+2.4)}" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width=".8"/><circle cx="${N(x)}" cy="${N(y)}" r="${N(k)}" fill="${sun}"/><circle cx="${N(x-k*.3)}" cy="${N(y-k*.3)}" r="${N(k*.4)}" fill="#fff"/>`;

  // --- pencere doğramaları, denizlik, alt duvar ---
  s+=`<path d="M0 0h7v262h-7z M258 0h5v262h-5z M528 0h5v262h-5z M793 0h7v262h-7z" fill="${I}" opacity=".62"/><path d="M0 38h800" stroke="${I}" stroke-opacity=".45" stroke-width="3"/>`;
  s+=`<rect y="260" width="800" height="7" fill="${f1}"/><rect y="260" width="800" height="1.2" fill="${sun}" opacity=".3"/><rect y="267" width="800" height="36" fill="${I}"/><rect y="267" width="800" height="36" fill="${f2}" opacity=".45"/>`;

  // --- camın önünde ayakta, ağı gösteren yüzsüz araştırmacı (arkadan; beli masanın ardında) ---
  s+=`<g transform="translate(452 214)"><path d="M-20 100 L-21 32 Q-22 8 -6 3 L8 3 Q24 8 23 32 L21 100z" fill="${I}"/><path d="M-16 13 L-35 25 L-45 -9" stroke="${I}" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="-5" y="-8" width="11" height="14" fill="${I}"/><ellipse cx="1" cy="-17" rx="11.5" ry="13.5" fill="${I}"/><path d="M-10 -23 Q-13 -13 -8 -6 M-21.4 30 v40 M-45.6 -12 L-38 20" stroke="${sun}" stroke-opacity=".5" stroke-width="1.1" stroke-linecap="round" fill="none"/></g>`;
  // --- masa: düz, sakin yüzey (sağ alt boş) ---
  s+=`<rect y="300" width="800" height="84" fill="url(#${uid}tc)"/><rect y="300" width="800" height="1.6" fill="${sun}" opacity=".3"/><rect y="300" width="800" height="84" fill="url(#${uid}te)"/>`;
  s+=`<ellipse cx="252" cy="334" rx="210" ry="34" fill="${sun}" opacity=".1"/><ellipse cx="250" cy="322" rx="110" ry="15" fill="${sun}" opacity=".12"/>`;
  let ah="";for(const y of [318,341,368])ah+=`M0 ${y} h800`;
  s+=`<path d="${ah}" stroke="${I}" stroke-opacity=".16" stroke-width="1" fill="none"/>`;

  // --- kâğıt yığını (on beş sayfalık taslak), kalem ---
  for(let i=0;i<7;i++){const dx=(r()-.5)*9,dy=-i*2.3;s+=`<path d="M${N(98+dx)} ${N(326+dy)} l52 -17 l44 9 l-54 19z" fill="${i==6?"#fff":sun}" opacity="${i==6?.8:N(.3+i*.05)}" stroke="${I}" stroke-opacity=".5" stroke-width=".5"/>`}
  let cz="";for(let i=0;i<6;i++)cz+=`M${N(120+i*6.6)} ${N(308.4+i*1.6)} l${N(26+r()*14)} ${N(-8.5-r()*4)}`;
  s+=`<path d="${cz}" stroke="${I}" stroke-opacity=".3" stroke-width="1" fill="none"/><path d="M158 334 l40 -9" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/><path d="M158 334 l5 -1.1" stroke="${sun}" stroke-width="2.6" stroke-linecap="round"/>`;

  // --- dizüstü bilgisayar: ince gövde, ekranda dikkat ısı haritası ---
  s+=`<circle cx="250" cy="252" r="92" fill="url(#${uid}ta)" opacity=".34"/>`;
  s+=`<path d="M196 306 L304 306 L322 326 L178 326z" fill="${f1}" stroke="${sun}" stroke-opacity=".5" stroke-width=".8"/><path d="M178 326 h144 v3.4 q0 1.6 -2 1.6 h-140 q-2 0 -2 -1.6z" fill="${I}"/>`;
  let tus="";for(let b=0;b<4;b++)for(let a=0;a<12;a++)tus+=`M${N(201-b*3.2+a*(8.2+b*.55))} ${N(308.6+b*3.3)} h${N(5.6+b*.4)} v2 h${N(-5.6-b*.4)}z`;
  s+=`<path d="${tus}" fill="${I}" opacity=".7"/><path d="M234 321 h32 l1.4 3.6 h-34.8z" fill="${I}" opacity=".45"/>`;
  s+=`<path d="M190 212 h120 q4 0 4 4 v90 h-128 v-90 q0 -4 4 -4z" fill="${I}"/><rect x="191" y="217" width="118" height="84" fill="${f2}"/><rect x="191" y="217" width="118" height="84" fill="${sun}" opacity=".2"/>`;
  let h1="",h2="",h3="";for(let a=0;a<8;a++)for(let b=0;b<8;b++){const t=a==b?.6+r()*.4:r(),e=`M${N(205+a*8.6)} ${N(224+b*8.6)} h7.2 v7.2 h-7.2z`;if(t>.74)h1+=e;else if(t>.4)h2+=e;else h3+=e}
  s+=`<path d="${h3}" fill="${sun}" opacity=".18"/><path d="${h2}" fill="${sun}" opacity=".5"/><path d="${h1}" fill="#fff" opacity=".95"/>`;
  let yan="";for(let b=0;b<8;b++)yan+=`M279 ${N(226.4+b*8.6)} h${N(8+r()*18)}`;
  s+=`<path d="${yan}" stroke="${sun}" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;

  // --- kupa ve yükselen buhar ---
  s+=`<path d="M346 296 h20 l-2 21 q-8 3 -16 0z" fill="${I}"/><path d="M366 300 q9 1 6 8 q-2 5 -8 5" stroke="${I}" stroke-width="2.4" fill="none"/><ellipse cx="356" cy="296" rx="10" ry="2.4" fill="${f1}" stroke="${sun}" stroke-opacity=".5" stroke-width=".6"/><path d="M353 291 q-5 -7 0 -13 q4 -6 0 -12 M360 290 q4 -6 0 -11" stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;

  // --- önde, masada oturan yüzsüz araştırmacı (arkadan) ve koltuğu ---
  s+=`<g transform="translate(64 262) scale(1.3)"><path d="M-34 100 L-32 46 Q-32 14 -8 6 L10 6 Q34 14 36 46 L40 100z" fill="${I}"/><path d="M-44 100 v-38 q0 -8 8 -8 h74 q8 0 8 8 v38z" fill="${I}"/><path d="M-36 54 h74 q8 0 8 8" stroke="${sun}" stroke-opacity=".3" stroke-width="1" fill="none"/><rect x="-5" y="-8" width="11" height="14" fill="${I}"/><ellipse cx="1" cy="-17" rx="11.5" ry="13.5" fill="${I}"/><path d="M11.4 -23 Q14.5 -13 9.5 -5 M34 26 Q37 38 37.5 52" stroke="${sun}" stroke-opacity=".6" stroke-width="1.1" stroke-linecap="round" fill="none"/></g>`;
  return s;
},
"cumhuriyetin-ilani-1923":(P,r)=>{
  /* Çankaya, 28 Ekim 1923 gecesi: bağlar arasındaki iki katlı sade bağ evi (köşk), yemek odasının pencerelerinde lamba ışığı ve
     sofra başında yüzsüz siluetler; kavaklar, bağ sıraları; uzakta ovada seyrek ışıklı küçük Ankara ve kale tepesi.
     Kırpma: köşk solda (x<340, y<315); sağ alt (x>320, y>270) yalnız karanlık bayır ve soluk bağ çizgileri. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><linearGradient id="${uid}cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".78"/><stop offset=".62" stop-color="${I}" stop-opacity=".42"/><stop offset="1" stop-color="${I}" stop-opacity=".12"/></linearGradient>`;
  s+=`<radialGradient id="${uid}cg"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset=".35" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}cd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}cp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}"/><stop offset="1" stop-color="${sun}" stop-opacity=".55"/></linearGradient></defs>`;
  // gece: göğü koyulaştır, ufukta son kızıllık
  s+=`<rect width="800" height="260" fill="url(#${uid}cn)"/><ellipse cx="610" cy="246" rx="330" ry="46" fill="${s2}" opacity=".5"/><ellipse cx="640" cy="250" rx="190" ry="20" fill="${sun}" opacity=".1"/>`;
  // ince bulut şeritleri
  for(const [x,y,w,h,o] of [[380,96,260,7,.3],[560,128,300,9,.34],[300,150,200,5,.24],[650,170,190,5,.26],[-20,70,180,6,.22]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.25)}" y="${N(y-h*.6)}" width="${N(w*.4)}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/>`;
  // uzak dağ sıraları ve ova
  s+=`<path d="M300 244 Q360 222 420 232 Q470 214 530 228 Q600 236 680 220 Q740 210 800 224 L800 262 L300 262z" fill="${f1}" opacity=".7"/>`;
  s+=`<path d="M0 262 L330 250 Q520 244 800 248 L800 330 L0 330z" fill="${f2}"/><rect x="300" y="247" width="500" height="5" fill="${sun}" opacity=".06"/>`;
  // --- Ankara: kale tepesi, surlar, yamaçta küçük evler, seyrek ışıklar ---
  let k=`<g fill="${I}"><path d="M470 256 Q520 250 556 236 Q590 212 622 208 L668 208 Q700 214 726 236 Q756 250 800 252 L800 262 L470 262z"/>`;
  k+=`<rect x="596" y="205" width="76" height="6"/>`;for(let i=0;i<10;i++)k+=`<rect x="${596+i*8}" y="202.6" width="4" height="3"/>`;
  for(const [x,w,h] of [[592,8,13],[618,7,11],[640,9,15],[668,8,12]])k+=`<rect x="${x}" y="${N(211-h)}" width="${w}" height="${h}"/>`;
  k+=`<path d="M566 232 L600 220 L690 220 L716 232 L716 236 L566 236z" opacity=".9"/>`;
  // yamaç evleri: düz damlı, kırma çatılı küçük kutular
  let ev="",isik="";
  for(let i=0;i<46;i++){const x=490+r()*290,t=Math.max(0,1-Math.abs(x-634)/118),y=251-t*30*r()-r()*2,w=7+r()*7,h=4+r()*4;
    ev+=`<path d="M${N(x)} ${N(y)} l${N(w/2)} ${N(-2-r()*2)} l${N(w/2)} 2 v${N(h)} h${N(-w)}z" fill="${i%3?f2:f1}" opacity="${(.55+r()*.4).toFixed(2)}"/>`;
    if(r()<.6)isik+=`<rect x="${N(x+w*.3)}" y="${N(y+1.2)}" width="1.7" height="1.8" fill="${sun}" opacity="${(.5+r()*.5).toFixed(2)}"/>`}
  k+=ev+`</g>`+isik;
  // birkaç kavak (şehir kıyısı) ve ovada sis
  for(const [x,h] of [[500,13],[508,10],[748,12],[764,14],[772,10]])k+=`<ellipse cx="${x}" cy="${N(256-h/2)}" rx="2.2" ry="${N(h/2)}" fill="${I}"/>`;
  s+=k+`<path d="M596 211 L672 211" stroke="${sun}" stroke-opacity=".22" stroke-width=".8"/><rect x="430" y="256" width="370" height="9" rx="4.5" fill="${s2}" opacity=".3"/><rect x="330" y="262" width="330" height="5" rx="2.5" fill="${sun}" opacity=".05"/>`;
  // --- Çankaya sırtı (ön bayır) ---
  s+=`<path d="M0 296 Q150 290 330 306 Q470 320 620 318 Q720 316 800 306 L800 400 L0 400z" fill="url(#${uid}cb)"/><path d="M330 306 Q470 320 620 318 Q720 316 800 306" fill="none" stroke="${s2}" stroke-opacity=".35" stroke-width="1.2"/>`;
  // köşkün ardında ağaçlar: kavaklar ve yuvarlak taçlı meyve ağaçları
  const kavak=(x,y,h,o)=>`<path d="M${x} ${y} Q${N(x-h*.13)} ${N(y-h*.45)} ${x} ${N(y-h)} Q${N(x+h*.13)} ${N(y-h*.45)} ${x} ${y}z" fill="${I}" opacity="${o}"/>`;
  let ag="";
  for(const [x,h,o] of [[36,150,.9],[58,176,1],[78,138,.92],[334,168,1],[352,134,.94],[372,104,.85]])ag+=kavak(x,306,h,o);
  for(const [x,y,q] of [[20,268,26],[104,196,20],[316,238,24],[392,286,17],[424,296,12]])ag+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${I}"/><circle cx="${N(x+q*.7)}" cy="${N(y+q*.35)}" r="${N(q*.75)}" fill="${I}"/><circle cx="${N(x-q*.6)}" cy="${N(y+q*.4)}" r="${N(q*.7)}" fill="${I}"/>`;
  s+=ag;
  // pencere ışığının havaya ve yere yayılması
  s+=`<ellipse cx="150" cy="292" rx="150" ry="92" fill="url(#${uid}cg)"/>`;
  // --- köşk: iki katlı, kırma kiremit çatılı bağ evi; ortada sütunlu giriş ve üstünde çıkma ---
  let e=`<path d="M82 207 L122 170 L282 170 L322 207z" fill="${I}"/><path d="M82 207 L122 170 L282 170" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/>`;
  for(let i=0;i<9;i++)e+=`<path d="M${N(96+i*4.4)} ${N(203-i*3.9)} L${N(308-i*4.4)} ${N(203-i*3.9)}" stroke="${f1}" stroke-opacity=".5" stroke-width=".8"/>`;
  e+=`<rect x="134" y="152" width="13" height="26" fill="${I}"/><rect x="131" y="150" width="19" height="4" fill="${I}"/><rect x="256" y="156" width="12" height="22" fill="${I}"/><rect x="253" y="154" width="18" height="4" fill="${I}"/>`;
  // baca dumanı
  for(let i=0;i<6;i++){const t=i/5;e+=`<ellipse cx="${N(142+t*46+(r()-.5)*5)}" cy="${N(144-t*40)}" rx="${N(5+t*14)}" ry="${N(3.5+t*7)}" fill="#fff" opacity="${(.13*(1-t*.75)).toFixed(3)}"/>`}
  e+=`<rect x="90" y="207" width="224" height="105" fill="url(#${uid}cd)"/><rect x="90" y="207" width="224" height="105" fill="${I}" opacity=".3"/>`;
  e+=`<rect x="84" y="204" width="236" height="6" fill="${I}"/><rect x="90" y="257" width="224" height="2.4" fill="${I}" opacity=".7"/><rect x="88" y="308" width="228" height="6" fill="${I}" opacity=".85"/>`;
  // taş köşe örgüsü
  for(let i=0;i<10;i++)e+=`<rect x="${i%2?90:90}" y="${N(212+i*9.6)}" width="${i%2?7:11}" height="5" fill="${I}" opacity=".35"/><rect x="${i%2?307:303}" y="${N(212+i*9.6)}" width="${i%2?7:11}" height="5" fill="${I}" opacity=".35"/>`;
  // üst kat pencereleri (kepenkli; ikisi loş ışıklı)
  const ust=(x,o)=>`<rect x="${x-2}" y="218" width="22" height="33" fill="${I}"/><rect x="${x}" y="220" width="18" height="29" fill="${o?sun:f2}" opacity="${o||.9}"/><path d="M${x+9} 220 V249 M${x} 232 H${x+18}" stroke="${I}" stroke-width="1.5"/><rect x="${x-8}" y="219" width="6" height="31" fill="${I}" opacity=".75"/><rect x="${x+20}" y="219" width="6" height="31" fill="${I}" opacity=".75"/><rect x="${x-3}" y="251" width="24" height="2.6" fill="${I}"/>`;
  e+=ust(108,0)+ust(144,.32)+ust(244,0)+ust(280,.2);
  // ortadaki çıkma (üst kat) ve küçük üçgen çatısı
  e+=`<path d="M166 207 L201 180 L236 207z" fill="${I}"/><path d="M166 207 L201 180" stroke="${sun}" stroke-opacity=".3" stroke-width="1.1" fill="none"/><rect x="170" y="207" width="62" height="54" fill="${f1}"/><rect x="170" y="207" width="62" height="54" fill="${I}" opacity=".18"/><rect x="166" y="258" width="70" height="5" fill="${I}"/>`;
  for(const x of [178,194,210])e+=`<rect x="${x}" y="216" width="13" height="32" fill="${I}"/><rect x="${x+1.5}" y="218" width="10" height="28" fill="${sun}" opacity=".5"/><path d="M${x+1.5} 230 h10" stroke="${I}" stroke-width="1.2"/>`;
  e+=`<path d="M170 252 h62" stroke="${I}" stroke-width="2"/>`;
  // giriş sahanlığı: iki sütun, aydınlık kapı, basamaklar
  e+=`<rect x="172" y="263" width="58" height="49" fill="${I}" opacity=".55"/><rect x="189" y="270" width="24" height="42" fill="${I}"/><rect x="191" y="272" width="20" height="40" fill="url(#${uid}cp)" opacity=".8"/><path d="M201 272 V312 M191 284 H211" stroke="${I}" stroke-width="1.6"/>`;
  e+=`<rect x="171" y="263" width="6" height="49" fill="${f1}"/><rect x="225" y="263" width="6" height="49" fill="${f1}"/><path d="M171.6 263 V312 M225.6 263 V312" stroke="${sun}" stroke-opacity=".4" stroke-width="1"/>`;
  e+=`<path d="M166 312 H236 L240 317 H162z" fill="${f1}"/><path d="M160 317 H242 L247 322 H155z" fill="${f2}"/><path d="M166 312 H236 M160 317 H242" stroke="${sun}" stroke-opacity=".35" stroke-width=".9"/>`;
  // kapı üstünde asılı fener
  e+=`<circle cx="201" cy="266" r="9" fill="url(#${uid}cg)"/><circle cx="201" cy="266" r="1.8" fill="${sun}"/>`;
  // sağ alt kat pencereleri (perdeli, loş)
  for(const x of [244,278])e+=`<rect x="${x-2}" y="268" width="24" height="36" fill="${I}"/><rect x="${x}" y="270" width="20" height="32" fill="${sun}" opacity=".3"/><path d="M${x} 270 Q${x+7} 286 ${x} 302 M${x+20} 270 Q${x+13} 286 ${x+20} 302" fill="${I}" fill-opacity=".4" stroke="none"/><path d="M${x+10} 270 V302" stroke="${I}" stroke-width="1.5"/><rect x="${x-3}" y="304" width="26" height="2.6" fill="${I}"/>`;
  // --- yemek odası: iki geniş pencere, asılı lamba, sofra başında yüzsüz siluetler ---
  const yp=(x,kis)=>{let g=`<rect x="${x-3}" y="265" width="34" height="42" fill="${I}"/><rect x="${x}" y="268" width="28" height="36" fill="url(#${uid}cp)"/>`;
    g+=`<circle cx="${x+14}" cy="275" r="10" fill="#fff" opacity=".28"/><path d="M${x+14} 268 v4" stroke="${I}" stroke-width="1"/><path d="M${x+9.5} 276 Q${x+14} 269 ${x+18.5} 276z" fill="${I}"/><circle cx="${x+14}" cy="277" r="1.6" fill="#fff"/>`;
    for(const [dx,hy,w] of kis)g+=`<circle cx="${N(x+dx)}" cy="${hy}" r="2.9" fill="${I}"/><path d="M${N(x+dx-w)} 304 Q${N(x+dx-w)} ${hy+4.5} ${N(x+dx)} ${hy+3.6} Q${N(x+dx+w)} ${hy+4.5} ${N(x+dx+w)} 304z" fill="${I}"/>`;
    // sofra: örtü, sürahi, bardaklar
    g+=`<rect x="${x}" y="298.5" width="28" height="5.5" fill="${I}" opacity=".8"/><path d="M${x} 298.5 h28" stroke="#fff" stroke-opacity=".7" stroke-width="1"/><path d="M${x+12} 298 v-5 h2.4 v5z M${x+6} 298 v-2.6 h1.6 v2.6z M${x+20.5} 298 v-2.6 h1.6 v2.6z" fill="${I}" opacity=".85"/>`;
    return g+`<path d="M${x+14} 268 V304 M${x} 281 H${x+28}" stroke="${I}" stroke-width="1.5" opacity=".9"/><rect x="${x-4}" y="306" width="36" height="3" fill="${I}"/><path d="M${x-3} 265 h34" stroke="${sun}" stroke-opacity=".45" stroke-width="1"/>`};
  e+=`<g transform="translate(-34 -79.5) scale(1.26)">`+yp(102,[[5.5,287,4.6],[22,285.5,5]])+yp(135.5,[[7,286,4.8],[21.5,288,4.4]])+`</g>`;
  // yere düşen pencere ve kapı ışıkları
  e+=`<path d="M98 314 L168 314 L182 342 L74 344z" fill="${sun}" opacity=".13"/><path d="M190 322 L212 322 L232 350 L186 352z" fill="${sun}" opacity=".16"/><path d="M244 314 L300 314 L322 330 L250 332z" fill="${sun}" opacity=".06"/>`;
  s+=e;
  // köşkün önünde çalılar ve kapıdan bayıra inen patika
  for(const [x,y,q] of [[78,312,9],[92,315,6],[318,312,8],[332,316,6]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${I}"/>`;
  s+=`<path d="M186 352 Q196 372 170 400 L236 400 Q246 372 232 350z" fill="${f1}" opacity=".5"/>`;
  // --- bağ sıraları: solda herekli asmalar; sağda yalnız soluk sıra çizgileri ---
  for(let j=0;j<4;j++){const y=336+j*13,q=5+j*1.7,d=`M${N(-4+j*3)} ${y+4} L${N(172-j*9)} ${N(y-2+j)}`;
    s+=`<path d="${d}" stroke="${I}" stroke-width="${N(q*1.5)}" stroke-linecap="round" stroke-dasharray="${N(q*2.2)} ${N(q*2.4)}" fill="none"/><path d="${d}" transform="translate(${N(q*.6)} ${N(-q*.55)})" stroke="${I}" stroke-width="${N(q)}" stroke-linecap="round" stroke-dasharray="${N(q*1.1)} ${N(q*3.5)}" fill="none"/><path d="${d}" transform="translate(${N(q*.3)} ${N(-q*1.05)})" stroke="${sun}" stroke-opacity=".25" stroke-width="1" stroke-dasharray="${N(q*1.6)} ${N(q*3)}" fill="none"/><path d="${d}" transform="translate(${N(q*1.1)} ${N(q*.9)})" stroke="${I}" stroke-width="${N(q*1.3)}" stroke-dasharray="1.5 ${N(q*4.6-1.5)}" fill="none"/>`}
  for(let i=0;i<6;i++){const y=332+i*9;s+=`<path d="M${N(330+i*14)} ${y} Q560 ${N(y+8+i)} 800 ${N(y-3+i)}" fill="none" stroke="${I}" stroke-opacity=".45" stroke-width="${N(1.4+i*.5)}" stroke-dasharray="${N(5+i*2)} ${N(6+i*2)}"/>`}
  return s;
},
"erzurum-kongresi-1919":(P,r)=>{
  /* Erzurum, Temmuz 1919 akşamüstü: kongrenin toplandığı iki katlı taş okul binası (pencerelerinde lamba ışığı), ardında Palandöken sırtları ve batan günün ışıması;
     kapıya yürüyen kalpaklı/fesli, uzun paltolu yüzsüz sivil delegeler, solda yoldan gelmiş yaylı araba. Kırpma: bina ve figürler solda/ortada (y<330);
     sağ alt köşe yıl yazısı için sakin: yalnız toprak avlu ve soluk ışık çizgileri. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}eg"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".35" stop-color="${sun}" stop-opacity=".28"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}el"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ez" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset=".6" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ew" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${I}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f1}" stop-opacity=".25"/></linearGradient></defs>`;
  // batan günün ışıması (dağların ardında, binanın sağında)
  s+=`<circle cx="560" cy="205" r="270" fill="url(#${uid}eg)"/>`;
  // ince akşam bulutları, alt kenarları aydınlık
  for(const [x,y,w,h,o] of [[-30,74,260,9,.4],[300,62,300,8,.34],[600,90,240,10,.4],[420,118,250,6,.28],[80,112,200,6,.26],[640,140,200,5,.24]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.15)}" y="${y+h-1}" width="${N(w*.6)}" height="1.4" rx=".7" fill="${sun}" opacity="${(.2+x/2400).toFixed(2)}"/>`}
  // Palandöken: uzak yüksek sırt (yaz sonu kalmış kar çizgileriyle) ve öndeki alçak sırt
  const d1="M0 196 L60 170 L120 182 L190 142 L250 164 L320 128 L378 150 L440 116 L500 146 L560 132 L630 160 L700 138 L760 162 L800 152";
  s+=`<path d="${d1} L800 270 L0 270z" fill="url(#${uid}ed)"/><path d="${d1}" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/>`;
  for(const [x,y] of [[190,142],[320,128],[440,116],[560,132],[700,138]]){const a=9+r()*5;s+=`<path d="M${x} ${y+1} L${N(x-a)} ${N(y+a*.62)} l${N(a*.45)} -2 l${N(a*.3)} ${N(a*.6)} l${N(a*.4)} ${N(-a*.5)} l${N(a*.5)} ${N(a*.45)} l${N(a*.35)} -3z" fill="#fff" opacity=".17"/>`}
  s+=`<path d="M0 232 Q90 214 180 226 Q280 206 380 224 Q470 204 560 222 Q660 206 800 226 L800 272 L0 272z" fill="${f2}" opacity=".9"/>`;
  // avlu zemini
  s+=`<rect y="262" width="800" height="126" fill="url(#${uid}ez)"/><rect y="262" width="800" height="10" fill="${sun}" opacity=".1"/>`;
  // sağda uzak kasaba: düz damlı Erzurum evleri ve kavaklar (y<266)
  let k=`<g fill="${I}" opacity=".78">`;
  for(let x=452;x<800;){const w=20+r()*26,h=9+r()*12;k+=`<rect x="${N(x)}" y="${N(265-h)}" width="${N(w)}" height="${N(h)}"/><rect x="${N(x-1.5)}" y="${N(264-h)}" width="${N(w+3)}" height="1.8"/>`;x+=w+r()*9}
  for(const [x,h] of [[486,30],[498,38],[509,27],[590,34],[601,26],[684,38],[696,30],[760,34],[771,26]])k+=`<path d="M${x} 266 Q${x-9} ${N(266-h*.45)} ${x} ${266-h} Q${x+9} ${N(266-h*.45)} ${x} 266z"/>`;
  s+=k+`</g>`;
  for(const [x,y] of [[470,259],[531,257],[612,260],[655,256],[736,259]])s+=`<rect x="${x}" y="${y}" width="2.2" height="2.6" fill="${sun}" opacity=".7"/>`;

  // --- iki katlı taş okul binası ---
  // sağ yan yüz (ışığa dönük, hafif aydınlık) ve kırma çatı
  s+=`<path d="M430 290 L430 178 L474 186 L474 282z" fill="${f2}"/><path d="M430 290 L430 178 L474 186 L474 282z" fill="${sun}" opacity=".13"/>`;
  for(const y of [194,243])s+=`<path d="M441 ${y} l8 1.3 l0 26 l-8 -.8z M457 ${y+2.6} l8 1.3 l0 24 l-8 -.8z" fill="${sun}" opacity=".55"/>`;
  s+=`<path d="M102 180 L150 148 L400 148 L436 176 L480 185 L476 189 L434 181 L104 184z" fill="${I}"/>`;
  s+=`<path d="M400 148 L436 176 L480 185" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="1.5"/><path d="M150 148 L400 148" stroke="${sun}" stroke-opacity=".3" stroke-width="1.1"/>`;
  for(const x of [186,352])s+=`<rect x="${x}" y="132" width="11" height="20" fill="${I}"/><rect x="${x-1.5}" y="130" width="14" height="3.4" fill="${I}"/><rect x="${x+9.6}" y="133" width="1.4" height="16" fill="${sun}" opacity=".5"/>`;
  // ön yüz: kesme taş duvar
  s+=`<rect x="110" y="182" width="320" height="108" fill="url(#${uid}ew)"/>`;
  let t="";for(let y=190;y<290;y+=8.2){t+=`M110 ${N(y)}H430`;for(let x=118+(Math.round(y)%2)*11;x<430;x+=22)t+=`M${N(x)} ${N(y)}v8.2`}
  s+=`<path d="${t}" stroke="${sun}" stroke-opacity=".09" stroke-width=".8" fill="none"/>`;
  s+=`<rect x="108" y="228" width="324" height="3.4" fill="${I}"/><rect x="108" y="231.4" width="324" height="1" fill="${sun}" opacity=".22"/><rect x="106" y="286" width="328" height="5" fill="${I}"/>`;
  // orta çıkıntı ve alınlık
  s+=`<path d="M230 290 L230 176 L270 152 L310 176 L310 290z" fill="${I}" opacity=".55"/><path d="M226 178 L270 150 L314 178" fill="none" stroke="${I}" stroke-width="4.5" stroke-linejoin="round"/><path d="M270 150 L314 178" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2" fill="none"/><circle cx="270" cy="168" r="4.6" fill="${sun}" opacity=".5"/>`;
  // pencereler: kemerli, lamba ışıklı; kimi perdeli, kiminde içeride gölge
  const pen=(x,y,h,o)=>{let g=`<ellipse cx="${x+8}" cy="${y+h/2}" rx="20" ry="${N(h*.9)}" fill="url(#${uid}el)" opacity="${N(o*.7)}"/><path d="M${x-2.5} ${y+h+2.4} L${x-2.5} ${y+5} Q${x+8} ${y-7} ${x+18.5} ${y+5} L${x+18.5} ${y+h+2.4}z" fill="${I}"/>`;
    g+=`<path d="M${x} ${y+h} L${x} ${y+6} Q${x+8} ${y-3} ${x+16} ${y+6} L${x+16} ${y+h}z" fill="${sun}" opacity="${o}"/><path d="M${x+8} ${y}V${y+h}M${x} ${N(y+h*.42)}h16" stroke="${I}" stroke-width="1.5"/>`;
    if(r()<.4)g+=`<path d="M${x+2} ${y+h} v-9 q3 -6 6 0 v9z" fill="${I}" opacity=".6"/>`;
    return g+`<rect x="${x-3.5}" y="${y+h+1.4}" width="23" height="2.6" fill="${I}"/><rect x="${x-3}" y="${y+h+1.2}" width="22" height=".9" fill="${sun}" opacity=".3"/>`};
  for(const x of [124,150,176,202,322,348,374,400]){s+=pen(x,193,26,(.62+r()*.33).toFixed(2))+pen(x,243,28,(.55+r()*.4).toFixed(2))}
  s+=pen(244,193,26,.9)+pen(280,193,26,.85);
  // kapı: çift kanatlı, açık kanattan dökülen ışık; taş basamaklar
  s+=`<ellipse cx="270" cy="270" rx="46" ry="38" fill="url(#${uid}el)"/><path d="M250 290 L250 252 Q270 232 290 252 L290 290z" fill="${I}"/><path d="M254 290 L254 254 Q270 239 286 254 L286 290z" fill="${sun}" opacity=".92"/><path d="M254 290 L254 254 Q259 248 266 245 L266 290z" fill="${I}" opacity=".8"/><path d="M254 258 H286" stroke="${I}" stroke-width="1.4"/>`;
  s+=`<path d="M240 290 h60 l5 5 h-70z" fill="${f1}"/><path d="M233 295 h74 l6 6 h-86z" fill="${f2}"/><path d="M240 290 h60 M233 295 h74" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/>`;
  // kapı yanında fenerler
  for(const x of [238,302])s+=`<rect x="${x-.8}" y="262" width="1.6" height="28" fill="${I}"/><circle cx="${x}" cy="259" r="9" fill="url(#${uid}el)"/><rect x="${x-2.4}" y="255" width="4.8" height="7" fill="${sun}"/><path d="M${x-3.6} 255 l3.6 -4 l3.6 4z" fill="${I}"/>`;
  // yere düşen ışık: kapıdan uzanan yelpaze ve pencere altı solukluklar
  s+=`<path d="M250 301 L290 301 L338 384 L166 384z" fill="${sun}" opacity=".07"/><path d="M260 301 L282 301 L306 384 L220 384z" fill="${sun}" opacity=".07"/><ellipse cx="268" cy="322" rx="96" ry="34" fill="url(#${uid}el)" opacity=".45"/>`;
  s+=`<ellipse cx="270" cy="296" rx="170" ry="9" fill="${sun}" opacity=".08"/><ellipse cx="452" cy="290" rx="40" ry="4" fill="${I}" opacity=".3"/>`;

  // --- solda yaylı araba (yoldan gelen delegeler) ---
  let a=`<ellipse cx="62" cy="322" rx="62" ry="5" fill="${I}" opacity=".4"/><g fill="${I}"><path d="M8 300 L10 276 Q30 262 52 276 L54 300z"/><rect x="2" y="298" width="62" height="4.5"/><path d="M92 297 Q84 282 96 277 Q112 273 122 280 L131 268 L139 266 L143 276 L135 286 Q130 300 118 300z"/><path d="M132 266 l2 -7 l4 6z"/></g>`;
  a+=`<g stroke="${I}" fill="none" stroke-linecap="round"><circle cx="18" cy="309" r="12" stroke-width="2.6"/><circle cx="52" cy="311" r="10" stroke-width="2.4"/><path d="M6 309 h24 M18 297 v24 M9.5 300.5 l17 17 M26.5 300.5 l-17 17 M42 311 h20 M52 301 v20" stroke-width="1.1"/><path d="M64 300 L100 292" stroke-width="2"/><path d="M98 298 L96 321 M106 299 L109 321 M122 298 L120 321 M128 296 L133 320" stroke-width="3.2"/><path d="M94 282 Q86 292 88 304" stroke-width="2.4"/></g>`;
  s+=a+`<path d="M10 276 Q30 262 52 276" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.1"/><path d="M122 280 L131 268" stroke="${sun}" stroke-opacity=".4" stroke-width="1"/>`;

  // --- delegeler: uzun paltolu, kalpaklı/fesli yüzsüz siluetler (kapıya doğru) ---
  const fig=(x,y,h,tip,yon,ex)=>{const q=h/100;
    let g=`<path d="M${N(x)} ${N(y)} L${N(x+(x-270)*.5-5*q)} ${N(y+h*.5)} L${N(x+(x-270)*.5+9*q)} ${N(y+h*.5)}z" fill="${I}" opacity=".24"/><g transform="translate(${N(x)} ${N(y)}) scale(${N(q*yon)} ${N(q)})" fill="${I}">`;
    g+=`<path d="M-8 -22 L-10 1 L-2 1 L0 -20 L5 1 L13 1 L8 -24z"/><path d="M-10 -77 Q0 -85 10 -77 Q13 -50 13 -20 L-13 -20 Q-13 -50 -10 -77z"/><circle cx="0" cy="-88" r="6.8"/>`;
    g+=tip?`<path d="M-6.4 -92 L-5.4 -102 L5.4 -102 L6.4 -92z"/><path d="M0 -102 q6 0 7 7" stroke="${I}" stroke-width="1.3" fill="none"/>`:`<path d="M-7.8 -91 L-6.6 -105 Q0 -109 6.6 -105 L7.8 -91z"/>`;
    g+=`<path d="M9 -74 Q15 -58 12 -44" stroke="${I}" stroke-width="5.4" stroke-linecap="round" fill="none"/>`;
    if(ex===1)g+=`<path d="M13 -44 L18 0" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/>`;
    if(ex===2)g+=`<path d="M6 -42 h13 v13 h-13z M9 -42 q3.5 -6 7 0" stroke="${I}" stroke-width="1.6"/>`;
    return g+`<path d="M10 -77 Q13 -50 13 -21" stroke="${sun}" stroke-opacity=".55" stroke-width="1.5" fill="none"/><path d="M4 -96 L6 -89" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3"/></g>`};
  s+=fig(263,297,37,0,1,0)+fig(280,304,42,1,-1,0);
  s+=fig(226,314,52,0,1,2)+fig(332,310,50,1,-1,1);
  s+=fig(150,327,62,1,1,0)+fig(190,333,68,0,1,1)+fig(304,338,72,0,-1,2);
  // sağ alt: sakin toprak avlu — yalnız soluk yatay ışık çizgileri
  for(let i=0;i<8;i++){const w=40+r()*90;s+=`<rect x="${N(420+r()*300)}" y="${N(300+i*10+r()*4)}" width="${N(w)}" height="1.1" rx=".5" fill="${sun}" opacity="${(.05+r()*.05).toFixed(2)}"/>`}
  return s;
},
"kore-turk-tugayi-kunuri-1950":(P,r)=>{
  /* Kunuri çevresi, Kasım 1950 sonu, ay ışıklı dondurucu gece: karlı dağların arasındaki dar vadi yolunda kaputlu, miğferli yüzsüz asker kolu,
     branda kasalı askerî kamyon (arkasında çekili top) ve önde cip; sağdaki sırtın ardında işaret fişekleri. Rüzgârla savrulan kar.
     Kırpma: kol ve araçlar solda/ortada, y<384; sağ alt (x>320, y>270) yalnız karlı düzlük ve soluk rüzgâr izleri. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ka"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".35" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}kf"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".3" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}kz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".46"/><stop offset=".5" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>`;
  s+=`<linearGradient id="${uid}kd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".6" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  // gökyüzünü geceye çevir, ay ve halesi
  s+=`<rect width="800" height="300" fill="${I}" opacity=".5"/>`;
  s+=`<circle cx="236" cy="104" r="150" fill="url(#${uid}ka)"/><circle cx="236" cy="104" r="23" fill="#fff" opacity=".9"/><circle cx="244" cy="98" r="5" fill="${f1}" opacity=".16"/><circle cx="228" cy="112" r="3.4" fill="${f1}" opacity=".14"/>`;
  // ince, yırtık gece bulutları
  for(const [x,y,w,h,o] of [[-30,70,190,9,.5],[300,58,240,8,.45],[560,84,260,10,.5],[120,136,210,6,.34],[430,150,200,5,.3]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.15)}" y="${y-1}" width="${N(w*.5)}" height="1.2" rx=".6" fill="#fff" opacity=".2"/>`;
  // işaret fişekleri: sağdaki sırtın ardından yükselen iki ışık, duman izleri
  for(const [x,y,q,bx] of [[628,112,1,668],[512,150,.6,540]]){
    s+=`<circle cx="${x}" cy="${y}" r="${N(120*q)}" fill="url(#${uid}kf)"/><path d="M${bx} 232 Q${N(bx-8*q)} ${N(y+50*q)} ${x} ${y}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="${N(2.4*q)}" stroke-linecap="round"/>`;
    for(let i=0;i<5;i++)s+=`<circle cx="${N(x+(4+i*5)*q+r()*3)}" cy="${N(y+(8+i*9)*q)}" r="${N((3+i*1.6)*q)}" fill="#fff" opacity="${(.2-i*.035).toFixed(2)}"/>`;
    s+=`<circle cx="${x}" cy="${y}" r="${N(5.5*q)}" fill="${sun}"/><circle cx="${x}" cy="${y}" r="${N(2.4*q)}" fill="#fff"/>`}
  // uzak karlı dağlar
  const uz="M0 214 L46 186 L84 204 L130 168 L170 196 L214 180 L262 208 L312 190 L356 214 L410 184 L452 206 L506 172 L548 200 L600 178 L650 204 L704 170 L752 196 L800 180";
  s+=`<path d="${uz} L800 280 L0 280z" fill="${f1}"/><path d="${uz} L800 280 L0 280z" fill="url(#${uid}kd)"/>`;
  s+=`<path d="M130 168 L112 190 L128 186 L136 198 L150 184z M506 172 L490 192 L504 188 L512 200 L524 186z M704 170 L688 190 L702 187 L712 198 L722 184z M410 184 L398 198 L410 196 L420 202z M46 186 L34 198 L46 196 L56 200z" fill="#fff" opacity=".28"/>`;
  // yakın sırtlar: solda dik yamaç, sağda fişeklerle aydınlanan sırt; aralarında vadi boğazı
  const sol="M0 150 L38 134 L72 160 L112 172 L150 204 L204 222 L262 246 L330 262",sag="M352 262 L420 246 L476 226 L540 232 L600 204 L664 214 L724 190 L800 206";
  s+=`<path d="${sol} L330 290 L0 300z" fill="${f2}"/><path d="${sol} L330 290 L0 300z" fill="url(#${uid}kd)"/><path d="${sol}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>`;
  s+=`<path d="${sag} L800 290 L352 290z" fill="${f2}"/><path d="${sag} L800 290 L352 290z" fill="url(#${uid}kd)" opacity=".7"/><path d="${sag}" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1.5"/>`;
  // yamaçlarda kar olukları ve çıplak kaya çizgileri
  let ol="";for(let i=0;i<16;i++){const x=20+i*19+r()*8,y=168+i*5.2+r()*8;ol+=`M${N(x)} ${N(y)}l${N(6+r()*8)} ${N(16+r()*18)}`}
  for(let i=0;i<12;i++){const x=440+i*30+r()*10,y=238-i*2+r()*10;ol+=`M${N(x)} ${N(y)}l${N(-5-r()*8)} ${N(12+r()*14)}`}
  s+=`<path d="${ol}" stroke="${I}" stroke-opacity=".4" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // sırt hattında uzak, minik karaltılar (dağlardan dolaşan piyade)
  for(let i=0;i<9;i++){const t=i/8,x=612+t*44,y=202.5+t*8;s+=`<rect x="${N(x)}" y="${N(y-4.4)}" width="1.5" height="4.6" fill="${I}"/>`}
  // seyrek çamlar (sol yamaç)
  const cam=(x,y,k)=>{let g=`<rect x="${N(x-.8*k)}" y="${N(y-6*k)}" width="${N(1.6*k)}" height="${N(6*k)}" fill="${I}"/>`;for(let j=0;j<3;j++)g+=`<path d="M${N(x)} ${N(y-(30-j*7)*k)} L${N(x+(5+j*2.6)*k)} ${N(y-(15-j*6)*k)} L${N(x-(5+j*2.6)*k)} ${N(y-(15-j*6)*k)}z" fill="${I}"/>`;return g+`<path d="M${N(x)} ${N(y-30*k)} L${N(x-7*k)} ${N(y-12*k)}" stroke="#fff" stroke-opacity=".4" stroke-width="${N(1.1*k)}"/>`};
  for(const [x,y,k] of [[22,262,1.5],[50,258,1.1],[96,252,.9],[124,256,1.2],[168,254,.7],[196,258,.8],[8,246,.9]])s+=cam(x,y,k);
  // vadi tabanı: ay ışığında kar
  s+=`<rect y="262" width="800" height="140" fill="${f1}"/><rect y="262" width="800" height="140" fill="url(#${uid}kz)"/>`;
  s+=`<ellipse cx="230" cy="300" rx="300" ry="40" fill="#fff" opacity=".1"/><ellipse cx="640" cy="282" rx="190" ry="16" fill="${sun}" opacity=".12"/>`;
  // sağ alt: yalnız soluk rüzgâr izleri (sakin bölge)
  for(let i=0;i<9;i++){const y=280+i*12+r()*5,x=380+r()*300,w=50+r()*90;s+=`<path d="M${N(x)} ${N(y)} q${N(w/2)} -2.4 ${N(w)} 0" fill="none" stroke="${I}" stroke-opacity=".13" stroke-width="1.2"/>`}
  // dar toprak yol: sol alttan vadi boğazına kıvrılır; donmuş teker izleri
  s+=`<path d="M0 312 Q150 304 262 284 Q320 272 348 262 L360 262 Q344 284 300 310 Q250 344 236 388 L0 388z" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M0 334 Q160 322 280 290 Q326 276 352 264 M0 366 Q170 344 292 298" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.6" stroke-dasharray="14 6"/>`;
  s+=`<path d="M0 312 Q150 304 262 284 Q320 272 348 262" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>`;

  // --- asker: kaputlu, miğferli, sırt çantalı; tüfek omuzda asılı; rüzgâra karşı öne eğik ---
  const asker=(x,y,k,f)=>{const a=f?10:-4,b=f?-9:7;
    let g=`<path d="M${N(x)} ${N(y)} l${N(46*k)} ${N(7*k)} l${N(4*k)} ${N(-5*k)}z" fill="${I}" opacity=".28"/><g transform="translate(${N(x)} ${N(y)}) scale(${N(k)}) rotate(5)">`;
    g+=`<path d="M-4 -40 L${b} -2 M3 -40 L${a} -2" stroke="${I}" stroke-width="7.5" stroke-linecap="round" fill="none"/><path d="M${b-3} -2 l11 0 M${a-3} -2 l11 0" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
    g+=`<path d="M-10 -78 Q0 -84 9 -79 L13 -52 L17 -27 L-15 -27 L-12 -52z" fill="${I}"/><rect x="-19" y="-77" width="10" height="20" rx="3" fill="${I}"/><rect x="-20" y="-82" width="13" height="5.4" rx="2.7" fill="${I}"/>`;
    g+=`<path d="M3 -74 L10 -56 L15 -50" stroke="${I}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    g+=`<circle cx="3" cy="-88" r="6.6" fill="${I}"/><path d="M-6.5 -88 Q-5 -99 4 -99 Q12 -99 13 -88 L14.5 -86 L-7.5 -86z" fill="${I}"/>`;
    g+=`<path d="M-12 -52 L-4 -112" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/>`;
    return g+`<path d="M-6 -90 Q-4 -99 4 -99.4 M-19.6 -80 L-19.6 -60 M-15 -29 L-12.6 -52" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/></g>`};
  // --- cip (açık, ön camı dik) ---
  const cip=(x,y,k)=>{
    let g=`<path d="M${N(x-20*k)} ${N(y)} l${N(60*k)} ${N(8*k)} l${N(-16*k)} ${N(-8*k)}z" fill="${I}" opacity=".3"/><g transform="translate(${N(x)} ${N(y)}) scale(${N(k)}) rotate(-12)">`;
    g+=`<path d="M26 -17 L64 -22 L64 -8 L26 -10z" fill="${sun}" opacity=".16"/>`;
    g+=`<g fill="${I}"><path d="M-24 -7 L-24 -19 L-5 -19 L-3 -22 L22 -20 L26 -15 L26 -7z"/><circle cx="-13" cy="-6" r="6.6"/><circle cx="15" cy="-6" r="6.6"/><circle cx="-27" cy="-15" r="5.6"/><circle cx="-8" cy="-27" r="4.4"/><path d="M-13 -27 Q-8 -35 -3 -27z"/><path d="M-13 -19 L-12 -27 L-4 -27 L-3 -19z"/></g>`;
    g+=`<path d="M3 -21 L1 -33 M-24 -19 L-5 -19" stroke="${I}" stroke-width="1.8" fill="none"/><path d="M-3 -22.4 L22 -20.4" stroke="#fff" stroke-opacity=".5" stroke-width="1.3"/>`;
    return g+`<circle cx="25.6" cy="-15.6" r="1.7" fill="${sun}"/></g>`};
  // --- 2,5 tonluk branda kasalı kamyon ve arkasında çekili sahra topu ---
  const kamyon=(x,y,k)=>{
    let g=`<path d="M${N(x-104*k)} ${N(y+12*k)} L${N(x+70*k)} ${N(y-6*k)} L${N(x+120*k)} ${N(y+6*k)} L${N(x-60*k)} ${N(y+26*k)}z" fill="${I}" opacity=".3"/><g transform="translate(${N(x)} ${N(y)}) scale(${N(k)}) rotate(-8)">`;
    g+=`<path d="M60 -33 L132 -42 L132 -10 L60 -22z" fill="${sun}" opacity=".15"/>`;
    // top: namlu geriye bakar, kundak kamyona bağlı
    g+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M-80 -15 L-116 -24" stroke-width="4"/><path d="M-80 -10 L-52 -17" stroke-width="3"/></g><path d="M-86 -24 L-76 -25 L-74 -8 L-84 -8z" fill="${I}"/><circle cx="-80" cy="-8" r="8.4" fill="${I}"/><circle cx="-80" cy="-8" r="2.6" fill="${f1}"/><path d="M-80 -15.4 L-116 -24.4" stroke="#fff" stroke-opacity=".4" stroke-width="1.1"/>`;
    g+=`<g fill="${I}"><rect x="-54" y="-21" width="114" height="6"/><path d="M-54 -19 L-54 -53 Q-53 -62 -43 -63 L-1 -63 Q8 -62 8 -53 L8 -19z"/><path d="M11 -19 L11 -51 Q11 -55 15 -55 L29 -55 L35 -41 L35 -19z"/><path d="M35 -19 L35 -41 L57 -39 L60 -19z"/><rect x="57" y="-22" width="7" height="6" rx="1"/><path d="M27 -20 Q39 -34 51 -20z"/><circle cx="-36" cy="-9" r="9.4"/><circle cx="-15" cy="-9" r="9.4"/><circle cx="39" cy="-9" r="9.4"/></g>`;
    g+=`<g fill="${f1}"><circle cx="-36" cy="-9" r="3"/><circle cx="-15" cy="-9" r="3"/><circle cx="39" cy="-9" r="3"/></g>`;
    g+=`<path d="M19 -51 L28 -51 L32 -42 L19 -42z" fill="${sun}" opacity=".3"/><path d="M-40 -62 L-40 -21 M-26 -63 L-26 -21 M-12 -63 L-12 -21" stroke="${f1}" stroke-opacity=".7" stroke-width="1.2"/>`;
    // branda ve kaputta kar, ay ışığı
    g+=`<path d="M-53 -54 Q-52 -62.6 -43 -63.6 L-1 -63.6 Q7 -63 7.6 -55" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/><path d="M13 -55.6 L29 -55.6 M36 -41.6 L56 -39.8" stroke="#fff" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/>`;
    return g+`<circle cx="59.6" cy="-31" r="2.6" fill="${sun}"/><circle cx="59.6" cy="-31" r="1" fill="#fff"/></g>`};
  // kol: uzaktan yakına
  for(let i=0;i<7;i++){const t=i/6;s+=`<rect x="${N(338-t*30)}" y="${N(259+t*7)}" width="${N(1.6+t)}" height="${N(5+t*3.4)}" rx=".8" fill="${I}"/>`}
  s+=cip(302,279,.56);
  s+=asker(268,297,.3,0)+asker(254,302,.33,1)+asker(280,292,.27,1);
  s+=kamyon(150,326,.95);
  s+=asker(262,322,.44,1)+asker(240,334,.52,0);
  s+=asker(24,384,.74,0)+asker(176,384,.8,1)+asker(222,372,.68,0);
  // savrulan kar
  let kr="";for(let i=0;i<70;i++){const x=r()*800,y=40+r()*340,L=3+r()*5;kr+=`M${N(x)} ${N(y)}l${N(L)} ${N(L*.45)}`}
  s+=`<path d="${kr}" stroke="#fff" stroke-opacity=".5" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;
  return s;
},
"opportunity-mars-2004":(P,r)=>{
  /* Meridiani düzlüğü: küçük bir çarpma kraterinin kenarında duran altı tekerlekli, güneş panelli Opportunity; kamera direği,
     çanak anten, öne uzanmış kol; krater duvarında açık renkli katmanlı kaya, geride ufka uzanan tekerlek izleri, tozlu gökte küçük soluk güneş.
     Sitede başlık ~2.3:1 kırpılır ve yıl yazısı sağ altta x≈320'den başlar: araç ve krater x<340'ta; sağ alt yalnız düz kumlu ova. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, UF=256;
  let s=`<defs><radialGradient id="${uid}gh"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset=".3" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}gz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset=".22" stop-color="${f1}"/><stop offset=".7" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset="1" stop-color="${sun}" stop-opacity=".34"/></linearGradient>`;
  s+=`<linearGradient id="${uid}gc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset=".3" stop-color="${I}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}gp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs>`;

  // --- tozlu gök: ufka doğru açılan pus, küçük ve soluk güneş, ince toz şeritleri ---
  s+=`<rect y="${UF-150}" width="800" height="150" fill="url(#${uid}gt)"/>`;
  s+=`<circle cx="586" cy="136" r="120" fill="url(#${uid}gh)"/><circle cx="586" cy="136" r="17" fill="${sun}" opacity=".3"/><circle cx="586" cy="136" r="8.5" fill="${sun}"/>`;
  for(const [x,y,w,h,o] of [[380,214,300,5,.2],[40,196,230,4,.13],[560,232,260,4,.24],[250,170,180,3,.1],[640,182,170,3,.12],[-20,236,260,4,.16]])s+=`<path d="M${x} ${y} Q${x+w/2} ${y-h*2.6} ${x+w} ${y} Q${x+w/2} ${y-h*.3} ${x} ${y}z" fill="${sun}" opacity="${o}"/>`;

  // --- ufuk: uzak alçak sırtlar (bir başka kraterin kenarı), toz şeytanı ---
  s+=`<path d="M0 ${UF} L0 ${UF-7} Q50 ${UF-13} 96 ${UF-8} Q140 ${UF-3} 190 ${UF-5} L320 ${UF-2} Q420 ${UF-9} 500 ${UF-6} Q560 ${UF-3} 640 ${UF-10} Q720 ${UF-15} 800 ${UF-8} L800 ${UF}z" fill="${f1}" opacity=".75"/>`;
  s+=`<path d="M466 ${UF-3} Q460 ${UF-30} 470 ${UF-52} Q462 ${UF-66} 480 ${UF-78} Q474 ${UF-60} 480 ${UF-48} Q472 ${UF-28} 474 ${UF-3}z" fill="${sun}" opacity=".3"/><ellipse cx="470" cy="${UF-2}" rx="16" ry="3" fill="${sun}" opacity=".3"/>`;

  // --- ova: düz, kumlu zemin; ufukta ışık çizgisi, seyrek kum dalgaları ---
  s+=`<rect y="${UF}" width="800" height="${384-UF}" fill="url(#${uid}gz)"/>`;
  s+=`<path d="M0 ${UF} L800 ${UF}" stroke="${sun}" stroke-opacity=".45" stroke-width="1.2"/><path d="M440 ${UF+1} L760 ${UF+1}" stroke="${sun}" stroke-opacity=".4" stroke-width="2"/>`;
  for(let i=0;i<26;i++){const t=r(),y=UF+5+t*t*118,x=r()*800,w=(20+r()*60)*(.4+t),sag=x>300&&y>268;
    s+=`<path d="M${N(x)} ${N(y)} q${N(w/2)} ${N(-1.5-t*2)} ${N(w)} 0" stroke="${sun}" stroke-opacity="${((sag?.06:.16)+r()*.08).toFixed(2)}" stroke-width="${N(.8+t)}" fill="none"/>`}

  // --- tekerlek izleri: aracın arkasından ufka doğru incelerek uzanır ---
  s+=`<path d="M270 296 Q420 278 648 ${UF+2} Q420 283 272 301z M300 303 Q450 285 676 ${UF+3} Q450 291 304 308z" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M272 295.4 Q420 277.4 648 ${UF+1.4} M302 302.4 Q450 284.4 676 ${UF+2.4}" stroke="${sun}" stroke-opacity=".3" stroke-width=".9" fill="none"/>`;

  // --- krater: sol önde çanak; kenarın altında açık renkli, çatlaklı kaya katmanı ---
  const kenar=d=>`M-10 ${322+d} Q60 ${300+d} 150 ${303+d} L296 ${305+d} Q${332-d*.5} ${312+d} ${338-d*.7} ${340+d*.6}`;
  s+=`<path d="${kenar(0)} Q342 364 322 384 L-10 384z" fill="url(#${uid}gc)"/>`;
  for(const [d,w,o] of [[5.5,6,.62],[13,2.4,.3],[19,1.6,.16]])s+=`<path d="${kenar(d)}" stroke="${sun}" stroke-opacity="${o}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<22;i++){const x=6+i*14.2+r()*6,y=x<150?321-(x/150)*18+(x/150)*(x/150)*0+3:306;
    s+=`<path d="M${N(x)} ${N(y+2)} l${N(r()*3-1.5)} ${N(6+r()*5)}" stroke="${I}" stroke-opacity=".8" stroke-width="1.3"/>`}
  s+=`<path d="${kenar(0)}" stroke="${sun}" stroke-opacity=".75" stroke-width="1.5" fill="none"/>`;
  // krater tabanı: gölge ve birkaç kum dalgası, dökülmüş taşlar
  s+=`<ellipse cx="150" cy="376" rx="130" ry="12" fill="${f1}" opacity=".4"/>`;
  for(const [x,y,w] of [[40,362,90],[150,372,110],[90,350,60],[220,358,70]])s+=`<path d="M${x} ${y} q${w/2} -4 ${w} 0" stroke="${sun}" stroke-opacity=".13" stroke-width="1.4" fill="none"/>`;
  for(const [x,y,q] of [[28,338,5],[112,342,3.6],[196,340,4.4],[262,346,3.2],[70,372,4]])s+=`<path d="M${x-q} ${y} l${q*.5} ${-q*.9} l${q} ${q*.1} l${q*.5} ${q*.8}z" fill="${I}"/><path d="M${x-q*.5} ${y-q*.9} l${q} ${q*.1}" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/>`;
  // kenar üstünde taşlar ve "yaban mersini" kürecikleri
  for(const [x,y,q] of [[60,300,4],[104,297,2.6],[318,300,3.4],[352,292,2.4],[20,306,3]])s+=`<path d="M${x-q} ${y} l${q*.5} ${-q} l${q} ${q*.2} l${q*.5} ${q*.8}z" fill="${I}"/><path d="M${x-q*.5} ${y-q} l${q} ${q*.2}" stroke="${sun}" stroke-opacity=".6" stroke-width="1"/>`;
  for(let i=0;i<16;i++)s+=`<circle cx="${N(40+r()*80)}" cy="${N(296+r()*5)}" r="${N(.9+r()*.7)}" fill="${I}" opacity=".7"/>`;

  // --- Opportunity: (0,0)=tekerleklerin bastığı zemin; araç sola (kratere) bakar ---
  s+=`<ellipse cx="200" cy="302" rx="104" ry="5.5" fill="${I}" opacity=".55"/>`;
  s+=`<g transform="translate(208 301) scale(1.3)" stroke-linejoin="round" stroke-linecap="round">`;
  const teker=(x,o)=>{let g=`<circle cx="${x}" cy="-11" r="11" fill="${I}" opacity="${o}"/>`;
    if(o===1){g+=`<circle cx="${x}" cy="-11" r="10.2" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.1"/><circle cx="${x}" cy="-11" r="5.6" fill="${f1}"/><circle cx="${x}" cy="-11" r="1.8" fill="${sun}"/>`;
      for(let i=0;i<3;i++){const a=i*2.094+x;g+=`<path d="M${N(x+Math.cos(a)*2)} ${N(-11+Math.sin(a)*2)} Q${N(x+Math.cos(a+.7)*5)} ${N(-11+Math.sin(a+.7)*5)} ${N(x+Math.cos(a+.5)*9)} ${N(-11+Math.sin(a+.5)*9)}" stroke="${sun}" stroke-opacity=".5" stroke-width="1" fill="none"/>`}}
    return g};
  // uzak taraftaki tekerlekler ve askı
  s+=teker(-44,.6)+teker(4,.6)+teker(52,.6)+`<path d="M-44 -11 L10 -36 L30 -22 L4 -11 M30 -22 L52 -11" stroke="${I}" stroke-opacity=".6" stroke-width="3" fill="none"/>`;
  // gövde (sıcak elektronik kutusu) + robot kol
  s+=`<path d="M-30 -52 L34 -52 L30 -34 L-26 -34z" fill="${I}"/><path d="M-26 -34 L30 -34" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/>`;
  s+=`<path d="M-28 -40 L-58 -46 L-76 -24" stroke="${I}" stroke-width="3" fill="none"/><path d="M-28 -41 L-58 -47" stroke="${sun}" stroke-opacity=".5" stroke-width="1" fill="none"/><circle cx="-58" cy="-46" r="2.6" fill="${I}"/><path d="M-81 -27 l8 -2 l3 7 l-8 3z" fill="${I}"/><circle cx="-76" cy="-24" r="1.6" fill="${sun}" opacity=".8"/>`;
  // salıncak-boji askı (yakın taraf) + tekerlekler
  s+=`<path d="M-52 -11 L2 -38 L24 -23 L-4 -11 M24 -23 L44 -11" stroke="${I}" stroke-width="3.6" fill="none"/><path d="M-51 -13 L2 -40 L24 -25" stroke="${sun}" stroke-opacity=".5" stroke-width="1" fill="none"/><circle cx="2" cy="-38" r="3" fill="${I}"/><circle cx="24" cy="-23" r="2.4" fill="${I}"/>`;
  s+=teker(-52,1)+teker(-4,1)+teker(44,1);
  // güneş paneli güvertesi: ortada gövde, iki yana ve arkaya açılan kanatlar
  s+=`<path d="M-74 -55 L-30 -55 L-18 -51 L44 -51 L66 -55 L92 -57 L70 -68 L40 -66 L26 -72 L-36 -72 L-46 -66 L-62 -66z" fill="url(#${uid}gp)" stroke="${I}" stroke-width="1.6"/>`;
  s+=`<path d="M-66 -60 L80 -62 M-52 -66 L-62 -55 M-38 -72 L-44 -55 M-18 -72 L-22 -53 M4 -72 L2 -51 M26 -72 L26 -51 M44 -66 L48 -52 M66 -67 L74 -56" stroke="${sun}" stroke-opacity=".6" stroke-width=".9" fill="none"/>`;
  s+=`<path d="M-62 -66 L-46 -66 L-36 -72 L26 -72 L40 -66 L70 -68" stroke="#fff" stroke-opacity=".8" stroke-width="1.2" fill="none"/><path d="M-74 -55 L-30 -55 L-18 -51 L44 -51 L66 -55 L92 -57" stroke="${I}" stroke-width="2.6" fill="none"/>`;
  // kamera direği (T biçimli baş, iki göz), çanak anten, çubuk anten
  s+=`<path d="M-40 -64 L-40 -120" stroke="${I}" stroke-width="3.4"/><path d="M-38.6 -66 L-38.6 -116" stroke="${sun}" stroke-opacity=".6" stroke-width=".9"/>`;
  s+=`<path d="M-53 -128 L-27 -128 L-27 -119 L-53 -119z" fill="${I}"/><path d="M-57 -130 l6 0 l0 9 l-6 0z M-29 -130 l6 0 l0 9 l-6 0z" fill="${I}"/><circle cx="-56.4" cy="-125.5" r="1.7" fill="${sun}"/><circle cx="-46" cy="-123.5" r="1.3" fill="${sun}" opacity=".7"/><path d="M-53 -128 L-27 -128" stroke="${sun}" stroke-opacity=".7" stroke-width="1"/>`;
  s+=`<path d="M28 -70 L28 -88" stroke="${I}" stroke-width="2.6"/><ellipse cx="29" cy="-98" rx="8" ry="12" transform="rotate(-18 29 -98)" fill="${f1}" stroke="${I}" stroke-width="1.8"/><ellipse cx="27.6" cy="-98.4" rx="4.4" ry="8" transform="rotate(-18 29 -98)" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width=".9"/><circle cx="26" cy="-99" r="1.5" fill="${sun}"/>`;
  s+=`<path d="M52 -66 L52 -100" stroke="${I}" stroke-width="1.8"/><circle cx="52" cy="-101" r="1.8" fill="${I}"/>`;
  s+=`</g>`;
  // ön tekerleğin kenardan döktüğü toz
  for(let i=0;i<7;i++)s+=`<circle cx="${N(128+r()*30)}" cy="${N(298+r()*6)}" r="${N(3+r()*5)}" fill="${sun}" opacity="${(.06+r()*.08).toFixed(2)}"/>`;
  return s;
},
"selanikte-bir-cocuk-1881":(P,r)=>{
  /* Selanik 1880'ler, akşamüstü: Islahhane Caddesi'ndeki üç katlı pembe ev (kâgir zemin, ahşap cumbalı iki kat, kiremit çatı), bitişik komşu ev,
     arnavut kaldırımı, kapı önünde fesli baba ile çocuk (yüzsüz siluet). Sağda bahçe duvarı, serviler, körfez, batan güneş, mazgallı kıyı kulesi, vapur.
     Kırpma: ev solda ve y<325; sağ alt (x>340, y>270) yalnız duvar gölgesi ve kaldırım. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}pg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".25" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset="1" stop-color="${f1}"/></linearGradient>`;
  s+=`</defs>`;
  s+=`<circle cx="585" cy="218" r="240" fill="url(#${uid}pg)"/><circle cx="585" cy="218" r="24" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w,h,o] of [[330,74,250,9,.34],[560,96,260,11,.38],[400,128,200,7,.28],[640,146,190,6,.26]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.15)}" y="${y+h-1}" width="${N(w*.6)}" height="1.4" rx=".7" fill="${sun}" opacity=".4"/>`}
  for(const [x,y,k] of [[452,150,1],[486,134,.8],[536,162,.7],[690,118,.9]])s+=`<path d="M${x-7*k} ${y-2*k} Q${x-3*k} ${y-5*k} ${x} ${y} Q${x+3*k} ${y-5*k} ${x+7*k} ${y-2*k}" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="1.2" stroke-linecap="round"/>`;
  s+=`<path d="M330 222 L330 212 Q400 200 470 210 Q540 198 620 207 Q700 196 800 204 L800 222z" fill="${f1}" opacity=".7"/>`;
  s+=`<rect x="330" y="221" width="470" height="50" fill="url(#${uid}pd)"/><rect x="330" y="221" width="470" height="1.4" fill="${sun}" opacity=".5"/>`;
  for(let i=0;i<11;i++){const t=i/10,w=(70-t*30)*(.6+r()*.6);s+=`<rect x="${N(585-w/2+(r()-.5)*26)}" y="${N(224+t*30)}" width="${N(w)}" height="${N(1.2+t)}" rx=".8" fill="${sun}" opacity="${(.62-t*.3).toFixed(2)}"/>`}
  for(let i=0;i<5;i++)s+=`<ellipse cx="${N(498-i*13)}" cy="${N(218-i*5)}" rx="${N(5+i*4)}" ry="${N(3+i*2)}" fill="${I}" opacity="${(.4-i*.07).toFixed(2)}"/>`;
  s+=`<path d="M478 231 L483 236 L520 236 L526 230z M496 230 L496 224 L512 224 L512 230z M501 224 L501 216 L506 216 L506 224z" fill="${I}"/><path d="M486 230 L486 220 M518 230 L518 221" stroke="${I}" stroke-width="1"/>`;
  for(const [x,y,k] of [[428,232,1],[742,229,.8],[772,238,1.2]])s+=`<path d="M${x} ${y} L${x} ${y-18*k} L${x+10*k} ${y-2*k}z M${x-2*k} ${y} L${x-2*k} ${y-13*k} L${x-9*k} ${y-2*k}z" fill="${sun}" opacity=".75"/><path d="M${x-11*k} ${y} L${x+12*k} ${y} L${x+8*k} ${y+3.5*k} L${x-8*k} ${y+3.5*k}z" fill="${I}"/>`;
  // kıyıdaki mazgallı kule (sur kulesi; üstünde küçük ikinci kat)
  let ku=`<path d="M664 262 L666 204 H693 L695 262z M671 204 V186 H688 V204z" fill="${I}"/><path d="M662 202 H697" stroke="${I}" stroke-width="8" stroke-dasharray="5 5"/><path d="M669 184 H690" stroke="${I}" stroke-width="6" stroke-dasharray="5 3"/>`;
  ku+=`<path d="M666 207 L664.4 260 M671 187 V197" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3" fill="none"/><rect x="678" y="216" width="2.6" height="5" fill="${sun}" opacity=".7"/>`;
  s+=ku+`<path d="M610 262 L610 252 L664 250 L664 262z M695 262 L695 250 L800 247 L800 262z" fill="${I}" opacity=".85"/>`;
  let dm="";
  for(let i=0;i<13;i++){const x=336+i*37+r()*8,w=34+r()*16,y=262+r()*10-i*.5,h=9+r()*6;
    dm+=`<path d="M${N(x-3)} ${N(y)} L${N(x+w*.22)} ${N(y-h)} L${N(x+w*.78)} ${N(y-h)} L${N(x+w+3)} ${N(y)} L${N(x+w)} ${N(y+34)} L${N(x)} ${N(y+34)}z" fill="${i%2?f2:f1}"/><path d="M${N(x+w*.22)} ${N(y-h)} L${N(x+w*.78)} ${N(y-h)}" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/>`;
    dm+=`<rect x="${N(x+w*.6)}" y="${N(y-h-5)}" width="3" height="6" fill="${I}"/>`;
    if(r()<.5)dm+=`<rect x="${N(x+w*.3)}" y="${N(y+4)}" width="2.6" height="3.6" fill="${sun}" opacity=".6"/>`}
  s+=dm;
  for(const [x,h,w] of [[372,112,9],[394,84,7.5],[452,66,6.5]])s+=`<path d="M${x} ${296-h} Q${x+w} ${296-h*.55} ${x+w*.8} 296 L${x-w*.8} 296 Q${x-w} ${296-h*.55} ${x} ${296-h}z" fill="${I}"/><path d="M${x+1} ${296-h+6} Q${x+w-1} ${296-h*.55} ${x+w*.8-1} 290" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/>`;
  for(const [x,y,q] of [[520,278,15],[540,272,13],[556,282,12],[502,284,10]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${I}"/>`;
  s+=`<path d="M336 290 L800 282 L800 330 L336 330z" fill="${f2}"/><path d="M336 290 L800 282 L800 286 L336 294z" fill="${I}" opacity=".6"/><path d="M336 290 L800 282" stroke="${sun}" stroke-opacity=".45" stroke-width="1.2"/>`;
  s+=`<rect y="322" width="800" height="70" fill="url(#${uid}pk)"/>`;

  // --- komşu ev (solda, bitişik; gölgede) ---
  let km=`<path d="M-10 160 L8 136 L84 136 L108 160z" fill="${f2}"/><rect x="60" y="118" width="9" height="20" fill="${f2}"/><rect x="-10" y="158" width="118" height="5" fill="${I}"/><rect x="-10" y="163" width="112" height="162" fill="${f1}"/><rect x="-10" y="246" width="116" height="4" fill="${I}" opacity=".6"/><rect x="-10" y="250" width="108" height="75" fill="${I}" opacity=".3"/>`;
  for(const [x,y,l] of [[14,180,0],[58,180,.7],[14,262,0],[58,262,0]])km+=`<rect x="${x}" y="${y}" width="22" height="38" fill="${I}" opacity=".7"/><rect x="${x+2}" y="${y+2}" width="18" height="34" fill="${sun}" opacity="${l}"/><path d="M${x+11} ${y} v38 M${x} ${y+19} h22" stroke="${l?I:f1}" stroke-width="1.2"/>`;
  s+=km;

  // --- pembe ev ---
  const pembe=(d,o)=>`<path d="${d}" fill="${s2}"/><path d="${d}" fill="${sun}" opacity="${o}"/>`;
  const pencere=(x,y,w,h,l,k)=>{
    let g=`<rect x="${x-2.5}" y="${y-2.5}" width="${w+5}" height="${h+5}" fill="${sun}" opacity=".55"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${I}" opacity=".85"/>`;
    if(l)g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sun}" opacity="${l}"/><rect x="${x}" y="${y}" width="${w}" height="${N(h*.34)}" fill="${s2}" opacity=".3"/>`;
    g+=`<path d="M${x+w/2} ${y} v${h} M${x} ${N(y+h*.34)} h${w} M${x} ${N(y+h*.67)} h${w}" stroke="${l?I:f1}" stroke-width="1.3" opacity=".8"/>`;
    if(k)g+=`<rect x="${x-11}" y="${y-1}" width="8.5" height="${h+2}" fill="${f2}"/><rect x="${x+w+2.5}" y="${y-1}" width="8.5" height="${h+2}" fill="${f2}"/>`;
    return g+`<rect x="${x-5}" y="${y+h+2.5}" width="${w+10}" height="3" fill="${I}" opacity=".55"/>`};
  let ev=`<ellipse cx="220" cy="327" rx="150" ry="6" fill="${I}" opacity=".45"/>`;
  ev+=pembe("M300 126 L338 142 L338 262 L300 264z",.5)+`<path d="M292 264 L332 262 L332 312 L292 324z" fill="${f1}"/><path d="M292 264 L332 262 L332 312 L292 324z" fill="${sun}" opacity=".3"/>`;
  for(const y of [140,208]){const d=`<path d="M312 ${y+4} L326 ${y+9} V${y+45} L312 ${y+44}z" fill="`;ev+=d+`${I}" opacity=".8"/>`+d+`${sun}" opacity="${y<200?.75:0}"/>`}
  // zemin kat: kâgir (taş) duvar
  ev+=`<rect x="118" y="262" width="174" height="62" fill="${f1}"/><rect x="118" y="262" width="174" height="62" fill="${sun}" opacity=".16"/>`;
  let tas="";for(let j=0;j<5;j++){const y=274+j*12;tas+=`M118 ${y} h174`;for(let i=0;i<8;i++)tas+=`M${N(126+i*22+(j%2)*11)} ${y-12} v12`}
  ev+=`<path d="${tas}" stroke="${I}" stroke-opacity=".3" stroke-width="1" fill="none"/>`;
  ev+=pembe("M110 126 L300 126 L300 264 L110 264z",.3);
  let th="";for(let y=132;y<264;y+=6.5)th+=`M110 ${N(y)} h190`;
  ev+=`<path d="${th}" stroke="${I}" stroke-opacity=".13" stroke-width="1" fill="none"/>`;
  ev+=`<rect x="238" y="130" width="7" height="134" fill="${I}" opacity=".25"/>`+pembe("M170 124 L238 124 L238 268 L170 268z",.42);
  ev+=`<path d="${th.replace(/M110/g,"M170").replace(/h190/g,"h68")}" stroke="${I}" stroke-opacity=".12" stroke-width="1" fill="none"/><path d="M170 124 V268 M238 124 V268" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/>`;
  ev+=`<rect x="106" y="192" width="198" height="4.5" fill="${sun}" opacity=".6"/><rect x="106" y="196.5" width="198" height="2.5" fill="${I}" opacity=".3"/>`;
  ev+=`<rect x="110" y="126" width="4.5" height="138" fill="${sun}" opacity=".45"/><rect x="295.5" y="126" width="4.5" height="138" fill="${sun}" opacity=".6"/>`;
  ev+=`<rect x="106" y="262" width="198" height="6" fill="${I}" opacity=".75"/><rect x="166" y="266" width="76" height="5" fill="${I}" opacity=".85"/>`;
  for(const x of [172,194,216,236])ev+=`<path d="M${x} 270 L${x+(x<205?9:-9)} 286" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`;
  for(const x of [124,286])ev+=`<path d="M${x} 268 L${x} 282" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`;
  const ls=[[124,138,0],[262,138,.85],[124,208,.9],[262,208,0]];
  for(const [x,y,l] of ls){if(l)ev+=`<circle cx="${x+10}" cy="${y+22}" r="34" fill="url(#${uid}pg)" opacity=".5"/>`;ev+=pencere(x,y,20,44,l,1)}
  ev+=`<circle cx="204" cy="230" r="46" fill="url(#${uid}pg)" opacity=".5"/>`;
  for(const [x,y,l] of [[178,138,0],[210,138,.3],[178,208,.95],[210,208,.95]])ev+=pencere(x,y,20,44,l);
  ev+=`<path d="M178 208 Q186 226 178 252z M230 208 Q222 226 230 252z" fill="${s2}" opacity=".55"/>`;
  ev+=`<rect x="258" y="76" width="18" height="26" fill="${f1}"/><rect x="255" y="73" width="24" height="4.5" fill="${I}"/><rect x="258" y="76" width="18" height="26" fill="${sun}" opacity=".2"/>`;
  for(let i=0;i<4;i++)ev+=`<ellipse cx="${N(272+i*12)}" cy="${N(62-i*11)}" rx="${N(6+i*5)}" ry="${N(4+i*3)}" fill="#fff" opacity="${(.16-i*.035).toFixed(2)}"/>`;
  ev+=`<path d="M92 124 L134 94 L272 94 L316 124z" fill="${f2}"/><path d="M272 94 L316 124 L352 140 L296 104z" fill="${f1}"/><path d="M272 94 L316 124 L352 140 L296 104z" fill="${sun}" opacity=".22"/>`;
  let kr="";for(let i=0;i<=22;i++){const t=i/22;kr+=`M${N(134+t*138)} 94 L${N(92+t*224)} 124`}
  ev+=`<path d="${kr}" stroke="${I}" stroke-opacity=".45" stroke-width="1.2" fill="none"/>`;
  ev+=`<path d="M134 94 L272 94 L296 104" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6"/><path d="M92 124 L316 124 L352 140 L338 142 L304 129 L104 129z" fill="${I}"/><path d="M316 124 L352 140" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3"/>`;
  ev+=`<path d="M184 324 L184 290 Q204 270 224 290 L224 324z" fill="${I}"/><path d="M188 324 L188 292 Q204 276 220 292 L220 324z" fill="${f2}"/><path d="M204 280 V324 M188 300 H220" stroke="${I}" stroke-width="1.6"/><circle cx="200" cy="306" r="1.4" fill="${sun}"/><circle cx="208" cy="306" r="1.4" fill="${sun}"/>`;
  for(const x of [134,254])ev+=`<rect x="${x-2}" y="282" width="26" height="24" fill="${I}" opacity=".5"/><rect x="${x}" y="284" width="22" height="20" fill="${I}"/><path d="M${x+5.5} 284 v20 M${x+11} 284 v20 M${x+16.5} 284 v20 M${x} 294 h22" stroke="${f1}" stroke-width="1.2"/>`;
  ev+=`<rect x="176" y="322" width="56" height="5" fill="${f1}"/>`;
  ev+=`<circle cx="236" cy="290" r="40" fill="url(#${uid}pg)" opacity=".7"/><path d="M229 284 H236 V287" stroke="${I}" stroke-width="1.6" fill="none"/><path d="M232.5 287 H239.5 L238.4 296 H233.6z" fill="${sun}"/><path d="M231.5 287 H240.5 M233 296.5 H239" stroke="${I}" stroke-width="1.4"/>`;
  s+=ev;

  // --- arnavut kaldırımı: sıra sıra taşlar; ışık kapı önünde, sağ alt sakin ---
  s+=`<ellipse cx="216" cy="338" rx="120" ry="15" fill="${sun}" opacity=".13"/>`;
  for(let j=0;j<8;j++){const y=331+j*j*.55+j*5,q=5+j*1.1;
    s+=`<path d="M${N(-r()*q*2)} ${N(y)} H800" stroke="${I}" stroke-opacity="${(.5-j*.02).toFixed(2)}" stroke-width="${N(q*.62)}" stroke-dasharray="${N(q*1.5)} ${N(q*.55)}" stroke-linecap="round" fill="none"/>`;
    s+=`<path d="M${N(60+r()*30)} ${N(y-q*.34)} H330" stroke="${sun}" stroke-opacity="${(.3-j*.03).toFixed(2)}" stroke-width="1" stroke-dasharray="${N(q*1.1)} ${N(q*.95)}" fill="none"/>`}

  // --- kapı önünde baba (fes, setre) ile çocuk (omzunda cüz kesesi): yüzsüz siluet ---
  let fg=`<ellipse cx="282" cy="345" rx="34" ry="3.4" fill="${I}" opacity=".5"/><g fill="${I}">`;
  fg+=`<path d="M266 344 L267.5 316 Q265 304 268.5 297 Q274 293 279.5 297 Q283 304 281 316 L283 344 L276.5 344 L274.8 324 L273 344z"/><circle cx="274" cy="289.6" r="4.6"/><path d="M270 287 L270.8 283.2 L277.2 283.2 L278 287z"/>`;
  fg+=`<path d="M291.5 344 L292.5 329 Q291 322 293.5 319 Q297 317 300.5 319 Q303 322 301.5 329 L302.5 344 L298.4 344 L297 334 L295.6 344z"/><circle cx="297" cy="314.4" r="3.7"/><path d="M294 312.4 L294.6 309.6 L299.4 309.6 L300 312.4z"/></g>`;
  fg+=`<path d="M280 303 L286 313 L293.5 322" stroke="${I}" stroke-width="2.6" stroke-linecap="round" fill="none"/><rect x="299.6" y="327" width="5" height="6" rx="1" fill="${sun}" opacity=".8"/>`;
  fg+=`<path d="M280.6 298 Q283.4 305 281.6 316 L283 340 M301.4 320 Q303.2 323 302 329" stroke="${sun}" stroke-opacity=".55" stroke-width="1.1" fill="none"/>`;
  s+=fg;
  return s;
},
"spyridon-louis-atina-maratonu-1896":(P,r)=>{
  // Atina, 10 Nisan 1896 öğleden sonrası: Panathinaiko mermer stadyumunun içinden açık uca bakış. Solda güneş alan, ağzına kadar dolu tribün
  // (hasır şapkalar havada), ortada giriş boşluğundan toz içinde koşup gelen tek koşucu (beyaz gömlek, dize kadar pantolon; yüzsüz siluet),
  // sağda gölgedeki karşı tribün ve üstünde seyircilerin tırmandığı çamlı tepe. Kırpma: koşucu ve kalabalık sol/orta, y<300; sağ alt yalnız düz pist zemini.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, L=(a,b,t)=>a+(b-a)*t;
  let s=`<defs><radialGradient id="${uid}mg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".35" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}mz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".5" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity=".05"/></linearGradient>`;
  s+=`<linearGradient id="${uid}mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity=".55"/></linearGradient></defs>`;
  // gündüz göğü (yıldızları örter), güneş ve ışıması
  s+=`<rect width="800" height="250" fill="${s2}"/><rect width="800" height="250" fill="url(#${uid}mz)" transform="matrix(1 0 0 -1 0 250)"/>`;
  s+=`<circle cx="566" cy="74" r="230" fill="url(#${uid}mg)"/><circle cx="566" cy="74" r="25" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w] of [[60,48,170],[250,30,120],[330,96,150],[640,40,130],[-20,104,110]])s+=`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#fff" opacity=".2"/><rect x="${x+w*.2}" y="${y+7}" width="${w*.5}" height="3" rx="1.5" fill="#fff" opacity=".13"/>`;
  // uzak dağ sırası ve girişin ardındaki sivri tepe
  s+=`<path d="M120 216 L120 186 Q170 170 215 178 Q262 150 290 141 Q312 150 336 172 Q380 160 430 170 Q470 176 520 168 L520 216z" fill="${f1}" opacity=".55"/>`;
  s+=`<path d="M236 216 L236 200 Q268 190 300 194 Q340 186 380 198 L380 216z" fill="${f2}" opacity=".7"/>`;
  // sağ tribünün üstündeki çamlı tepe: yamaçta seyirciler
  s+=`<path d="M392 216 Q450 190 520 160 Q590 128 660 118 Q740 106 800 110 L800 216z" fill="${f2}"/><path d="M392 216 Q450 190 520 160 Q590 128 660 118 Q740 106 800 110" fill="none" stroke="${sun}" stroke-opacity=".35" stroke-width="1.2"/>`;
  for(let i=0;i<13;i++){const t=(i+r()*.6)/13,x=440+t*360,y=197-t*t*20-t*74+r()*4,k=.6+t*.7+r()*.3;
    s+=`<path d="M${N(x)} ${N(y+4)} l0 ${N(-9*k)}" stroke="${I}" stroke-width="1.4"/><ellipse cx="${N(x)}" cy="${N(y-9*k)}" rx="${N(6*k)}" ry="${N(3.6*k)}" fill="${I}"/><ellipse cx="${N(x+3*k)}" cy="${N(y-12*k)}" rx="${N(4*k)}" ry="${N(2.4*k)}" fill="${I}"/>`}
  for(let i=0;i<46;i++){const t=r(),x=470+t*330,y=L(186,116,t)+6+r()*L(14,40,t);s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.8+t*.8)}" fill="${r()<.5?sun:I}" opacity="${r()<.5?.7:.9}"/>`}
  // giriş: iki direk, sade flamalar, kapıya dizilmiş kalabalık ve toz/ışık pusu
  s+=`<ellipse cx="302" cy="214" rx="96" ry="34" fill="url(#${uid}mg)" opacity=".8"/>`;
  for(const x of [262,348])s+=`<rect x="${x}" y="176" width="2" height="42" fill="${I}"/><path d="M${x+2} 177 l15 3.5 l-15 4z" fill="${sun}" opacity=".9"/>`;
  s+=`<path d="M246 214 L372 214" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 4.2"/><path d="M248 210.6 L370 210.6" stroke="${sun}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0 4.2" opacity=".8"/>`;
  // pist zemini: sıcak ışık, kulvar çizgileri (kaçış noktasına), sağda çim orta saha
  s+=`<path d="M0 352 L246 240 L246 216 L372 216 L372 222 L800 262 L800 400 L0 400z" fill="${f1}"/><path d="M0 352 L246 240 L246 216 L372 216 L372 222 L800 262 L800 400 L0 400z" fill="url(#${uid}mz)"/>`;
  s+=`<path d="M318 221 L330 400 L800 400 L800 262 L372 222z" fill="${f2}" opacity=".3"/>`;
  s+=`<path d="M300 220 L90 400 M306 220 L210 400 M318 221 L330 400" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2" fill="none"/>`;
  // --- tribün: sıra sıra oturan kalabalık (koyu gövde + açık hasır şapka), merdiven aralıkları, üst kenarda flamalar ---
  const trib=(x0,ya,yb,x1,yc,yd,n,isik)=>{
    let g=`<path d="M${x0} ${ya} L${x1} ${yc} L${x1} ${yd} L${x0} ${yb}z" fill="${isik?f1:f2}"/>`;
    if(isik)g+=`<path d="M${x0} ${ya} L${x1} ${yc} L${x1} ${yd} L${x0} ${yb}z" fill="url(#${uid}mt)"/>`;
    const U=[0,.26,.48,.66,.8,.91,1];
    for(let i=0;i<n;i++){const t=(i+.6)/n;
      for(let j=0;j<6;j++){const u=U[j],v=U[j+1],m=(u+v)/2,k=L((yb-ya)/n,(yd-yc)/n,m),xa=L(x0,x1,u),xb=L(x0,x1,v),y1=L(L(ya,yb,t),L(yc,yd,t),u),y2=L(L(ya,yb,t),L(yc,yd,t),v),o=N(r()*k);
        g+=`<path d="M${N(xa)} ${N(y1)} L${N(xb)} ${N(y2)}" stroke="${I}" stroke-width="${N(k*.7)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*.86)}" stroke-dashoffset="${o}"${isik?"":` opacity=".8"`}/>`;
        g+=`<path d="M${N(xa)} ${N(y1-k*.42)} L${N(xb)} ${N(y2-k*.42)}" stroke="${r()<.22?"#fff":sun}" stroke-width="${N(k*.36)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*(r()<.5?.86:1.72))}" stroke-dashoffset="${o}" opacity="${isik?.92:.4}"/>`}}
    for(const u of [.2,.45,.64,.79,.9])g+=`<path d="M${N(L(x0,x1,u))} ${N(L(ya,yc,u))} L${N(L(x0,x1,u)+(isik?5:-4)*(1-u))} ${N(L(yb,yd,u))}" stroke="${isik?sun:f1}" stroke-opacity="${isik?.55:.5}" stroke-width="${N(3.4*(1-u)+.8)}"/>`;
    g+=`<path d="M${x0} ${ya} L${x1} ${yc}" stroke="${sun}" stroke-opacity="${isik?.9:.4}" stroke-width="${isik?2.4:1.4}"/><path d="M${x0} ${yb} L${x1} ${yd}" stroke="${isik?sun:I}" stroke-opacity=".6" stroke-width="${isik?3:2}"/>`;
    for(const u of [.08,.34,.56,.73,.86]){const x=L(x0,x1,u),y=L(ya,yc,u),k=1-u*.72,d=isik?1:-1;
      g+=`<rect x="${N(x-.9*k)}" y="${N(y-34*k)}" width="${N(1.8*k)}" height="${N(34*k)}" fill="${I}"/><path d="M${N(x+d*k)} ${N(y-33.5*k)} l${N(d*17*k)} ${N(4*k)} l${N(-d*17*k)} ${N(4.5*k)}z" fill="${isik?"#fff":sun}" opacity="${isik?.85:.6}"/>`}
    return g};
  s+=trib(800,138,262,372,201,222,7,0);
  s+=trib(0,84,352,246,192,240,13,1);
  // mermer korkuluk (ön sıra duvarı) ve tribün ucu
  s+=`<path d="M0 352 L246 240 L246 245 L0 368z" fill="${sun}" opacity=".85"/><path d="M0 368 L246 245" stroke="${I}" stroke-opacity=".35" stroke-width="1.5"/><path d="M800 262 L372 222 L372 224.5 L800 269z" fill="${f1}"/>`;
  s+=`<path d="M246 192 L246 245" stroke="${sun}" stroke-opacity=".8" stroke-width="2.4"/>`;
  // havaya atılan hasır şapkalar ve sallanan mendiller (sol tribünün üstünde)
  for(let i=0;i<19;i++){const x=10+r()*226,rim=84+x*.44,k=1.5-x/260+r()*.3,y=rim-8-r()*(70-x*.2)+(i%4==0?40*k:0),c=i%3==0?I:(i%3==1?sun:"#fff");
    s+=`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(r()*90-45)}) scale(${N(k*1.25)})" fill="${c}"><ellipse rx="5.6" ry="1.5"/><rect x="-3" y="-3.4" width="6" height="3.4" rx=".6"/></g>`}
  for(let i=0;i<12;i++){const x=6+r()*170,y=110+x*.44+r()*150*(1-x/260);s+=`<path d="M${N(x)} ${N(y)} l${N(r()*8-4)} -9" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/><circle cx="${N(x)}" cy="${N(y-11)}" r="2.2" fill="#fff" opacity=".9"/>`}
  // --- koşucu: yüzsüz siluet; beyaz uzun kollu gömlek, dize kadar koyu pantolon; uzun gölge ve arkasında toz ---
  const KX=300,KY=293,k=1.08;
  s+=`<path d="M${KX+4} ${KY+2} L${KX-112} ${KY+36} L${KX-90} ${KY+43} L${KX+14} ${KY+6}z" fill="${I}" opacity=".3"/>`;
  for(let i=0;i<7;i++)s+=`<ellipse cx="${N(KX-16-i*9+r()*6)}" cy="${N(KY-2-i*2.6-r()*5)}" rx="${N(6+i*2.4)}" ry="${N(3.4+i*1.4)}" fill="#fff" opacity="${(.3-i*.036).toFixed(2)}"/>`;
  s+=`<g transform="translate(${KX} ${KY}) scale(${k})" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  s+=`<path d="M-3 -80 L-13 -66 L-22 -56" stroke="${I}" stroke-width="6.4"/>`;
  s+=`<path d="M-5 -50 L-17 -29 L-37 -23 L-40 -16" stroke="${I}" stroke-width="6.6"/><path d="M-5 -50 L-17 -29" stroke="${I}" stroke-width="10.5"/>`;
  s+=`<path d="M-3 -50 L15 -36 L12 -9 L21 -7" stroke="${I}" stroke-width="6.6"/><path d="M-3 -50 L15 -36" stroke="${I}" stroke-width="10.5"/>`;
  s+=`<path d="M4 -80 L-4 -52" stroke="${I}" stroke-width="16"/><path d="M4 -79 L-3 -55" stroke="${sun}" stroke-width="12"/><path d="M-5 -51 L-2 -51" stroke="${I}" stroke-width="13"/>`;
  s+=`<path d="M5 -80 L15 -66 L26 -75" stroke="${I}" stroke-width="7.6"/><path d="M5 -80 L15 -66 L24 -73.4" stroke="${sun}" stroke-width="4.4"/><circle cx="27.4" cy="-76" r="2.6" fill="${I}" stroke="none"/>`;
  s+=`<path d="M6 -86 L7.4 -89" stroke="${I}" stroke-width="5"/><circle cx="9.5" cy="-95" r="7.6" fill="${I}" stroke="none"/><path d="M7 -74 L1 -56" stroke="#fff" stroke-opacity=".7" stroke-width="2.4"/></g>`;
  // pist kenarında şapkalı görevliler (küçük, solda)
  for(const [x,y,q] of [[204,264,.5],[222,256,.42]])s+=`<g transform="translate(${x} ${y}) scale(${q})" fill="${I}"><ellipse cx="2" cy="1" rx="12" ry="2.4" opacity=".35"/><path d="M-6 0 L-5 -40 Q0 -47 6 -40 L7 0z"/><circle cy="-50" r="5.6"/><rect x="-5" y="-62" width="10" height="8"/><rect x="-8.5" y="-55" width="17" height="2"/><path d="M5 -40 L15 -56" stroke="${I}" stroke-width="3.6" stroke-linecap="round"/></g>`;
  // ön plan (sol alt): ayağa kalkmış seyirciler, biri şapkasını sallıyor
  let o=`<g fill="${I}">`;
  for(const [x,y,q,h] of [[30,334,1,1],[92,352,1.1,0],[152,346,.9,1],[212,360,.95,1],[-8,366,1.2,0]]){
    o+=`<path d="M${x-26*q} 410 Q${x-26*q} ${y+22*q} ${x} ${y+17*q} Q${x+26*q} ${y+22*q} ${x+26*q} 410z"/><circle cx="${x}" cy="${y}" r="${12*q}"/>`;
    if(h)o+=`<ellipse cx="${x}" cy="${N(y-8*q)}" rx="${19*q}" ry="${3.2*q}"/><rect x="${N(x-10.5*q)}" y="${N(y-19*q)}" width="${21*q}" height="${11*q}" rx="1.5"/><rect x="${N(x-10.5*q)}" y="${N(y-13*q)}" width="${21*q}" height="${2.4*q}" fill="${sun}" opacity=".5"/>`}
  o+=`<path d="M110 372 L128 320 L122 286" stroke="${I}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g transform="translate(121 278) rotate(-24)"><ellipse rx="19" ry="3.4"/><rect x="-10" y="-11.5" width="20" height="11" rx="1.5"/></g></g>`;
  return s+o;
},
"takiyuddin-istanbul-rasathanesi-1577":(P,r)=>{
  /* Kasım 1577 gecesi, Tophane sırtındaki İstanbul Rasathanesi'nin düz damı: solda halkalı küre (zatü'l-halak), ortada gözlem saati ve
     not tutan gözlemci, yanında kolu kuyruklu yıldıza çevrilmiş dev ahşap çeyrek daire (rub') ve iki gözlemci (yüzsüz siluet).
     Gökte 1577 kuyruklu yıldızı; aşağıda Boğaz'ın karanlık suyu ve karşı kıyının tepeleri. Başlık ~2.3:1 kırpılır, yıl sağ altta:
     x>320, y>270 yalnız düz taş duvar, yamaç gölgesi ve su. Kubbe, minare, yazı, portre yok; yalnız palet renkleri. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, DY=262, KX=600, KY=118;
  let s=`<defs><radialGradient id="${uid}kg"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".25" stop-color="${sun}" stop-opacity=".26"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}kk" gradientUnits="userSpaceOnUse" x1="${KX}" y1="${KY}" x2="775" y2="24"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".35" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}dv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient></defs>`;
  // yıldızlar
  for(let i=0;i<78;i++){const x=r()*800,y=r()*236,q=r();s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(q*q*1.5+.35)}" fill="#fff" opacity="${(.22+r()*.6).toFixed(2)}"/>`}
  // kuyruklu yıldız: ışıma, yelpaze kuyruk (ufkun altındaki güneşten uzağa), ince toz çizgileri, parlak baş
  s+=`<circle cx="${KX}" cy="${KY}" r="120" fill="url(#${uid}kg)"/>`;
  s+=`<path d="M${KX-3} ${KY-3} Q668 60 742 4 L800 18 L800 52 Q700 76 ${KX+4} ${KY+3}z" fill="url(#${uid}kk)"/>`;
  s+=`<path d="M${KX} ${KY} Q690 62 790 22" stroke="url(#${uid}kk)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<7;i++){const t=i/6;s+=`<path d="M${N(KX+6+t*3)} ${N(KY-5+t*8)} Q${N(672+t*12)} ${N(54+t*26)} ${N(756+t*40)} ${N(6+t*44)}" stroke="${sun}" stroke-opacity="${(.2-Math.abs(t-.5)*.2).toFixed(2)}" stroke-width="1" fill="none"/>`}
  s+=`<circle cx="${KX}" cy="${KY}" r="9" fill="${sun}" opacity=".5"/><circle cx="${KX}" cy="${KY}" r="5" fill="${sun}"/><circle cx="${KX}" cy="${KY}" r="2.4" fill="#fff"/>`;
  // karşı kıyı: iki kat tepe, kıyıda düz çatılı evlerin soluk ışıkları
  s+=`<path d="M250 268 Q330 232 420 246 Q500 216 590 238 Q670 208 740 230 Q780 220 800 226 L800 272 L250 272z" fill="${f1}" opacity=".6"/>`;
  s+=`<path d="M250 270 Q360 250 450 260 Q560 244 650 257 Q730 244 800 252 L800 276 L250 276z" fill="${f2}" opacity=".9"/>`;
  for(let i=0;i<16;i++){const x=440+r()*350;s+=`<rect x="${N(x)}" y="${N(263+r()*6)}" width="${N(4+r()*5)}" height="2.6" fill="${I}" opacity=".7"/>`;if(i%3==0)s+=`<rect x="${N(x+1)}" y="266.5" width="1.3" height="1.3" fill="${sun}" opacity=".6"/>`}
  // Boğaz: karanlık su, ufukta ince parıltı, kuyruklu yıldızın kırık yansıması ve hafif dalga çizgileri
  s+=`<rect y="270" width="800" height="120" fill="url(#${uid}su)"/><rect x="250" y="270" width="550" height="1.4" fill="${sun}" opacity=".22"/>`;
  for(let i=0;i<9;i++){const t=i/8,w=(34-t*16)*(.6+r()*.6);s+=`<rect x="${N(KX-w/2+(r()-.5)*14)}" y="${N(275+t*26)}" width="${N(w)}" height="1.2" rx=".6" fill="${sun}" opacity="${(.3-t*.22).toFixed(2)}"/>`}
  for(let i=0;i<14;i++){const y=280+r()*96,w=30+r()*70;s+=`<rect x="${N(430+r()*340)}" y="${N(y)}" width="${N(w)}" height="1" rx=".5" fill="#fff" opacity="${(.03+r()*.05).toFixed(2)}"/>`}
  // yamaç: rasathanenin altından suya inen sırt, serviler ve düz çatılı birkaç ev (koyu, sakin)
  s+=`<path d="M390 300 Q480 300 548 332 Q610 362 700 384 L700 392 L380 392z" fill="${I}" opacity=".92"/>`;
  for(const [x,y,w,h] of [[480,311,26,12],[512,325,30,13]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f2}" opacity=".8"/><rect x="${x-1.5}" y="${y-1.6}" width="${w+3}" height="2.2" fill="${f1}" opacity=".8"/>`;
  for(const [x,y,h] of [[466,312,40],[475,318,30],[548,342,34],[600,364,26]])s+=`<path d="M${x} ${y-h} Q${x+5.5} ${N(y-h*.4)} ${x+3.6} ${y} L${x-3.6} ${y} Q${x-5.5} ${N(y-h*.4)} ${x} ${y-h}z" fill="${I}"/>`;
  // rasathane: kesme taş gövde, düz dam ve korkuluk, soldaki alçak ek yapı (kütüphane), kemerli ışıklı pencereler
  s+=`<rect x="-4" y="${DY+40}" width="60" height="130" fill="${I}"/><rect x="-4" y="${DY+37}" width="64" height="4" fill="${f1}"/>`;
  s+=`<rect x="34" y="${DY}" width="418" height="134" fill="url(#${uid}dv)"/>`;
  let ts="";for(let j=0;j<8;j++){const y=DY+14+j*15;ts+=`M34 ${y}H452`;for(let x=50+(j%2)*17;x<450;x+=34)ts+=`M${x} ${y}v15`}
  s+=`<path d="${ts}" stroke="${I}" stroke-opacity=".5" stroke-width="1" fill="none"/>`;
  s+=`<rect x="28" y="${DY-3}" width="430" height="7" fill="${f1}"/><rect x="28" y="${DY-3}" width="430" height="1.5" fill="${sun}" opacity=".5"/><rect x="28" y="${DY+4}" width="430" height="3" fill="${I}" opacity=".6"/>`;
  for(const [x,o] of [[78,.9],[132,.75],[186,.85],[258,.5]]){s+=`<path d="M${x} ${DY+62} V${DY+38} Q${x+8} ${DY+26} ${x+16} ${DY+38} V${DY+62}z" fill="${sun}" opacity="${o}"/><path d="M${x+8} ${DY+30}V${DY+62}" stroke="${I}" stroke-width="1.6"/><ellipse cx="${x+8}" cy="${DY+48}" rx="24" ry="26" fill="url(#${uid}kg)" opacity=".35"/>`}
  s+=`<path d="M10 ${DY+84} V${DY+66} Q17 ${DY+57} 24 ${DY+66} V${DY+84}z" fill="${sun}" opacity=".6"/>`;
  // dama çıkan ahşap merdiven (sol kenar)
  s+=`<path d="M40 ${DY+38} L58 ${DY-2} M50 ${DY+38} L68 ${DY-2} M44 ${DY+29}h10 M48 ${DY+20}h10 M52 ${DY+11}h10 M56 ${DY+2}h10" stroke="${I}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;

  // --- yüzsüz gözlemci silueti: sarık, uzun kaftan, tek kol (ex,ey = elin ucu) ---
  const adam=(x,h,ex,ey,otur)=>{const k=h/46,y=DY-3,b=otur?y-26*k:y-37*k;
    let g=`<path d="M${N(x-8*k)} ${N(y)} L${N(x-6.5*k)} ${N(b+3*k)} Q${N(x)} ${N(b-3*k)} ${N(x+6.5*k)} ${N(b+3*k)} L${N(x+(otur?15:9)*k)} ${N(y)}z" fill="${I}"/>`;
    g+=`<circle cx="${N(x)}" cy="${N(b-5*k)}" r="${N(4.3*k)}" fill="${I}"/><ellipse cx="${N(x)}" cy="${N(b-8.4*k)}" rx="${N(6.4*k)}" ry="${N(4.3*k)}" fill="${I}"/>`;
    g+=`<path d="M${N(x)} ${N(b+5*k)} Q${N((x+ex)/2)} ${N((b+5*k+ey)/2+5*k)} ${N(ex)} ${N(ey)}" stroke="${I}" stroke-width="${N(4.2*k)}" stroke-linecap="round" fill="none"/>`;
    return g+`<path d="M${N(x+3*k)} ${N(b-11.6*k)} Q${N(x+6.6*k)} ${N(b-9*k)} ${N(x+5.6*k)} ${N(b-5.6*k)}" stroke="${sun}" stroke-opacity=".7" stroke-width="1.1" fill="none" stroke-linecap="round"/>`};

  // --- halkalı küre (zatü'l-halak): ahşap sehpa üstünde iç içe pirinç halkalar ve eğik eksen ---
  const HX=128,HY=176,HR=60;
  s+=`<circle cx="${HX}" cy="${HY}" r="92" fill="url(#${uid}kg)" opacity=".22"/>`;
  s+=`<path d="M${HX-44} ${DY-3} L${HX-8} ${HY+HR-2} M${HX+44} ${DY-3} L${HX+8} ${HY+HR-2} M${HX-34} ${DY-22} H${HX+34} M${HX-52} ${DY-3}h104" stroke="${I}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  s+=`<g fill="none" stroke="${I}"><circle cx="${HX}" cy="${HY}" r="${HR}" stroke-width="5.5"/><ellipse cx="${HX}" cy="${HY}" rx="${HR}" ry="15" stroke-width="4"/><ellipse cx="${HX}" cy="${HY}" rx="20" ry="${HR}" stroke-width="3.6" transform="rotate(24 ${HX} ${HY})"/><ellipse cx="${HX}" cy="${HY}" rx="${HR-9}" ry="24" stroke-width="3.2" transform="rotate(-49 ${HX} ${HY})"/><circle cx="${HX}" cy="${HY}" r="${HR-17}" stroke-width="2.6"/><path d="M${HX-30} ${HY+66} L${HX+30} ${HY-66}" stroke-width="2.6" stroke-linecap="round"/></g>`;
  s+=`<g fill="none" stroke="${sun}" stroke-linecap="round"><path d="M${N(HX+HR*.34)} ${N(HY-HR*.94)} A${HR} ${HR} 0 0 1 ${N(HX+HR*.98)} ${N(HY+HR*.17)}" stroke-width="1.5" stroke-opacity=".8"/><path d="M${HX+8} ${HY-15} A${HR} 15 0 0 1 ${HX+HR-1} ${HY-3}" stroke-width="1.1" stroke-opacity=".55"/><path d="M${N(HX+HR*.3)} ${N(HY-HR*.64)} A${HR-17} ${HR-17} 0 0 1 ${N(HX+HR*.7)} ${HY+6}" stroke-width="1" stroke-opacity=".45"/></g>`;
  let hc="";for(let i=0;i<36;i++){const a=i*Math.PI/18,c=Math.cos(a),q=Math.sin(a);hc+=`M${N(HX+c*(HR-2.6))} ${N(HY+q*(HR-2.6))}L${N(HX+c*(HR+2.6))} ${N(HY+q*(HR+2.6))}`}
  s+=`<path d="${hc}" stroke="${f1}" stroke-width=".9"/><circle cx="${HX}" cy="${HY}" r="3.4" fill="${sun}" opacity=".85"/>`;
  s+=adam(58,44,HX-56,HY+22,0);

  // --- gözlem saati ve not tutan gözlemci: sehpa, ağırlıklı kule saat, fener ışığı ---
  s+=`<circle cx="232" cy="${DY-34}" r="46" fill="url(#${uid}kg)" opacity=".6"/>`;
  s+=`<path d="M206 ${DY-3}v-20 M252 ${DY-3}v-20 M200 ${DY-24}h58" stroke="${I}" stroke-width="3.6" stroke-linecap="round"/>`;
  s+=`<path d="M210 ${DY-25} V${DY-58} L221 ${DY-68} L232 ${DY-58} V${DY-25}z" fill="${I}"/><circle cx="221" cy="${DY-47}" r="7.6" fill="${sun}" opacity=".85"/><path d="M221 ${DY-47}v-5.4 M221 ${DY-47}l4 2.4" stroke="${I}" stroke-width="1.3" stroke-linecap="round"/><circle cx="221" cy="${DY-47}" r="7.6" fill="none" stroke="${I}" stroke-width="1" stroke-dasharray=".8 3.18"/><path d="M215 ${DY-25}v10 M227 ${DY-25}v15" stroke="${I}" stroke-width="1"/><rect x="213" y="${DY-16}" width="4" height="6" fill="${I}"/><rect x="225" y="${DY-11}" width="4" height="6" fill="${I}"/>`;
  s+=`<rect x="242" y="${DY-35}" width="7" height="10" rx="1.6" fill="${sun}"/><path d="M241 ${DY-35}h9l-4.5 -5z M240.5 ${DY-25}h10" stroke="${I}" stroke-width="1.4" fill="${I}"/>`;
  s+=adam(276,42,255,DY-27,1);
  s+=`<path d="M250 ${DY-27}l10 -2l1 3l-10 2z" fill="${sun}" opacity=".9"/>`;

  // --- dev ahşap çeyrek daire (rub'): çatkı üstünde, dereceli yay, kuyruklu yıldıza çevrilmiş nişan kolu ---
  const QX=332,QY=DY-14,QR=104,ac=Math.atan2(QY-KY,KX-QX),cx=Math.cos(ac),sy=Math.sin(ac);
  s+=`<path d="M${QX-10} ${DY-3}H${QX+QR+10} M${QX} ${DY-3}V${QY-QR-8} M${QX+QR} ${DY-3}V${QY-4} M${QX} ${QY}H${QX+QR+4}" stroke="${I}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M${QX} ${QY-QR} A${QR} ${QR} 0 0 1 ${QX+QR} ${QY}" stroke="${I}" stroke-width="11" fill="none"/><path d="M${QX} ${QY-QR+16} A${QR-16} ${QR-16} 0 0 1 ${QX+QR-16} ${QY}" stroke="${I}" stroke-width="2.4" fill="none"/>`;
  s+=`<path d="M${QX} ${QY} L${N(QX+QR*.5)} ${N(QY-QR*.866)} M${QX} ${QY} L${N(QX+QR*.866)} ${N(QY-QR*.5)} M${QX} ${QY-52} L${QX+52} ${QY}" stroke="${I}" stroke-width="2.6" fill="none"/>`;
  let qc="";for(let i=1;i<18;i++){const a=i*Math.PI/36,L=i%3?3:5.4;qc+=`M${N(QX+Math.cos(a)*(QR+4))} ${N(QY-Math.sin(a)*(QR+4))}L${N(QX+Math.cos(a)*(QR+4-L))} ${N(QY-Math.sin(a)*(QR+4-L))}`}
  s+=`<path d="${qc}" stroke="${sun}" stroke-opacity=".75" stroke-width="1"/><path d="M${N(QX+6)} ${N(QY-QR-5.4)} A${QR+5.5} ${QR+5.5} 0 0 1 ${N(QX+(QR+5.5)*.72)} ${N(QY-(QR+5.5)*.69)}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3" fill="none"/>`;
  s+=`<path d="M${QX+3} ${QY-QR-8}V${QY-12}" stroke="${sun}" stroke-opacity=".35" stroke-width="1.2"/>`;
  // nişan kolu (alidad) ve iki ucundaki nişangâhlar; görüş çizgisi kuyruklu yıldıza uzanır
  s+=`<path d="M${N(QX-cx*14)} ${N(QY+sy*14)} L${N(QX+cx*(QR+26))} ${N(QY-sy*(QR+26))}" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M${N(QX+cx*8)} ${N(QY-sy*8-2)} L${N(QX+cx*(QR+24))} ${N(QY-sy*(QR+24)-2)}" stroke="${sun}" stroke-opacity=".7" stroke-width="1.1"/>`;
  for(const d of [20,QR+20])s+=`<rect x="${N(QX+cx*d-2)}" y="${N(QY-sy*d-10)}" width="4" height="9" fill="${I}"/>`;
  s+=`<path d="M${N(QX+cx*(QR+34))} ${N(QY-sy*(QR+34))} L${N(KX-cx*22)} ${N(KY+sy*22)}" stroke="${sun}" stroke-opacity=".22" stroke-width="1" stroke-dasharray="2 7"/>`;
  s+=`<circle cx="${QX}" cy="${QY}" r="4.6" fill="${I}"/><circle cx="${QX}" cy="${QY}" r="1.8" fill="${sun}"/>`;
  // kolu çeviren gözlemci (sağda) ve nişangâhtan bakan gözlemci (solda, eğilmiş)
  s+=adam(QX+QR+19,45,QX+cx*(QR+22),QY-sy*(QR+22)+3,0);
  s+=adam(QX-18,38,QX-cx*8,QY+sy*8-2,0);
  return s;
},
"trablusgarp-derne-1911":(P,r)=>{
  /* 1911 sonu, Mısır'ın batısındaki çöl: batan güneşin önünde kum tepesinin sırtında ilerleyen küçük deve kervanı; önde yaya rehber,
     develerde yerel kılığa bürünmüş yüzsüz yolcular ve bir yük devesi. Sağ uzakta Akdeniz şeridi, alçak kıyı yaylası ve ablukadaki savaş gemisi.
     Sitede başlık ~2.3:1 kırpılır, yıl yazısı sağ altta: kervan x<490 ve y<290'da; sağ alt yalnız düz, dalgalı kum. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, GX=112, GY=222;
  let s=`<defs><radialGradient id="${uid}tg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".28" stop-color="${sun}" stop-opacity=".32"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}td" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}to" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ti" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset=".6" stop-color="${sun}" stop-opacity=".06"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity=".12"/></linearGradient></defs>`;
  // ufka inen güneş ve ışıması
  s+=`<circle cx="${GX}" cy="${GY}" r="270" fill="url(#${uid}tg)"/><circle cx="${GX}" cy="${GY}" r="31" fill="${sun}" opacity=".95"/>`;
  // ince akşam bulutları (alt kenarları ışıklı)
  for(const [x,y,w,h,o] of [[-30,96,250,7,.34],[190,122,300,6,.3],[470,104,280,8,.32],[60,150,190,5,.26],[330,164,230,4,.22],[600,150,220,5,.26],[230,74,210,5,.2]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.12)}" y="${N(y+h-.6)}" width="${N(w*.6)}" height="1.3" rx=".6" fill="${sun}" opacity="${(.5-x/1700).toFixed(2)}"/>`}

  // --- Akdeniz şeridi (sağ uzak), kıyı yaylası ve savaş gemisi ---
  s+=`<rect x="300" y="219" width="500" height="16" fill="${s2}"/><rect x="300" y="219" width="500" height="16" fill="${I}" opacity=".38"/><rect x="300" y="219" width="500" height="16" fill="url(#${uid}tw)" opacity=".5"/>`;
  s+=`<rect x="300" y="218.6" width="500" height="1.1" fill="${sun}" opacity=".5"/>`;
  let pr="";for(let i=0;i<34;i++){const x=320+r()*470,y=221+r()*12;pr+=`M${N(x)} ${N(y)}h${N(5+r()*16)}`}
  s+=`<path d="${pr}" stroke="${sun}" stroke-opacity=".4" stroke-width=".8" stroke-linecap="round"/>`;
  // alçak, basamaklı kıyı yaylası (Derne yönü)
  s+=`<path d="M800 204 L768 204 Q760 205 754 211 L728 212 Q720 213 714 218 L690 219.5 L800 220z" fill="${f2}"/><path d="M800 204 L768 204 Q760 205 754 211 L728 212 Q720 213 714 218" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1"/>`;
  // savaş gemisi: alçak gövde, iki baca, iki direk, taret; bacadan yatık duman
  for(let i=0;i<7;i++){const t=i/6;s+=`<ellipse cx="${N(566+t*74)}" cy="${N(206-t*13+(r()-.5)*2)}" rx="${N(4+t*13)}" ry="${N(1.8+t*3.6)}" fill="${I}" opacity="${(.4*(1-t*.75)).toFixed(2)}"/>`}
  s+=`<g fill="${I}"><path d="M524 219.4 L528 215.6 L600 215.6 L606 213.6 L610 219.4z"/><rect x="545" y="212.4" width="34" height="3.4"/><rect x="553" y="206.6" width="4.2" height="6.4"/><rect x="565" y="206.6" width="4.2" height="6.4"/><rect x="535" y="213.6" width="7" height="2.2"/><rect x="584" y="213.6" width="7" height="2.2"/></g>`;
  s+=`<path d="M547 212.6V200 M576 212.6V201.4 M547 200.6L553 206.6 M576 202L582 213 M528 214.5h9 M589 214.5h10" stroke="${I}" stroke-width="1" fill="none"/><path d="M528 215.4h72" stroke="${sun}" stroke-opacity=".3" stroke-width=".6"/>`;
  s+=`<path d="M516 221.6h100 M530 224h70" stroke="${I}" stroke-opacity=".4" stroke-width="1"/>`;

  // --- uzak kum tepeleri ---
  s+=`<path d="M0 226 Q60 214 130 224 Q200 233 262 221 Q318 211 372 226 Q420 238 470 232 Q560 222 640 234 Q720 242 800 233 L800 300 L0 300z" fill="${f1}"/>`;
  s+=`<path d="M0 226 Q60 214 130 224 Q200 233 262 221 Q318 211 372 226 Q420 238 470 232" fill="none" stroke="${sun}" stroke-opacity=".55" stroke-width="1.3"/>`;
  s+=`<path d="M262 221 Q300 240 296 262 L420 262 Q400 240 372 226 Q318 211 262 221z" fill="${f2}" opacity=".45"/>`;
  s+=`<path d="M0 252 Q110 238 220 250 Q330 262 450 248 Q600 236 800 256 L800 320 L0 320z" fill="url(#${uid}td)"/><path d="M0 252 Q110 238 220 250 Q330 262 450 248 Q600 236 800 256" fill="none" stroke="${sun}" stroke-opacity=".28" stroke-width="1"/>`;
  s+=`<ellipse cx="${GX}" cy="262" rx="300" ry="44" fill="url(#${uid}tg)" opacity=".35"/>`;

  // --- kervanın yürüdüğü tepe: sırt çizgisi soldan yükselir, sağa doğru düzleşir ---
  const sy=x=>299-36*Math.sin(Math.min(1,(x+70)/560)*Math.PI*.62)-(x>380?(x-380)*-.045:0);
  let sd=`M0 ${N(sy(0))}`;for(let x=20;x<=800;x+=20)sd+=` L${x} ${N(sy(x))}`;
  s+=`<path d="${sd} L800 400 L0 400z" fill="url(#${uid}to)"/><path d="${sd} L800 400 L0 400z" fill="url(#${uid}ti)"/>`;
  s+=`<path d="${sd}" fill="none" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6"/>`;
  // sırtın önündeki kayma yüzü: yumuşak gölge ve rüzgâr dalgaları (sağ alt sakin)
  s+=`<path d="M0 ${N(sy(0)+3)} Q150 ${N(sy(150)+10)} 300 ${N(sy(300)+16)} Q470 ${N(sy(470)+30)} 640 ${N(sy(640)+50)} L800 392 L0 392z" fill="${I}" opacity=".3"/>`;
  let dl="";for(let i=0;i<13;i++){const y=306+i*6.4,x=-20+r()*60;dl+=`M${N(x)} ${N(y)} q${N(90+r()*40)} ${N(-5-r()*3)} ${N(200+r()*60)} ${N(2+r()*3)} t${N(210+r()*70)} ${N(5+r()*4)} t${N(230+r()*60)} ${N(4+r()*3)}`}
  s+=`<path d="${dl}" fill="none" stroke="${sun}" stroke-opacity=".1" stroke-width="1"/>`;
  // ayak izleri (kervanın ardında, sırt boyunca)
  let iz="";for(let x=6;x<92;x+=7)iz+=`<ellipse cx="${x}" cy="${N(sy(x)+2.2+(x%2))}" rx="2" ry=".8" fill="${I}" opacity=".5"/>`;
  s+=iz;

  // --- deve + yolcu (yerel kılık: bol entari, başörtüsü; yüz yok) ---
  const deve=(x,k,faz,tip)=>{const y=sy(x)+1.5;
    const govde=c=>{const a=faz?3.4:1.5,b=faz?-3:-4;
      let g=`<g fill="${c}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">`;
      g+=`<path d="M-15 -31 Q-15 -39 -7 -39 Q-2 -51 6 -39 Q15 -39 15 -31 Q15 -24 6 -23.4 L-8 -23.4 Q-15 -24 -15 -31z" stroke-width="1"/>`;
      g+=`<path d="M12 -32 Q21 -31 21.6 -42 Q22 -50 24.6 -53.6" stroke-width="5" fill="none"/><path d="M22.4 -55.6 Q27 -57.6 32.6 -53.6 Q33.4 -51.6 31 -51 L24 -51z" stroke-width="1"/><path d="M23.6 -56 l-1.6 -2.8" stroke-width="1.4"/>`;
      g+=`<path d="M10 -25 L${11+a} -12 L${11+a*1.6} 0 M7 -25 L${5+b} -12 L${4+b*1.6} 0 M-10 -26 L${-12+b} -13 L${-12+b*1.7} 0 M-7.6 -26 L${-6+a} -13 L${-6+a*1.6} 0" stroke-width="2.5" fill="none"/>`;
      g+=`<path d="M-15 -33 q-3.6 5 -2.4 12" stroke-width="1.3" fill="none"/>`;
      if(tip==2){ // yük devesi: iki yanda denk, üstte sarılı çadır bezi
        g+=`<rect x="-10" y="-41" width="19" height="13" rx="3" stroke-width="1"/><rect x="-7" y="-47" width="14" height="7" rx="3.4" stroke-width="1"/><path d="M-12 -44 L11 -45" stroke-width="2"/>`;
      }else{ // binici
        g+=`<path d="M-7 -37 Q-9 -52 -3 -59 Q3 -62 6 -55 Q8 -47 9 -37 Q2 -33 -7 -37z" stroke-width="1"/><circle cx="1.4" cy="-63" r="3.5"/>`;
        g+=`<path d="M-2.6 -64.4 Q1.4 -69.6 5.4 -64.6 L5 -61.6 Q1 -64 -2.4 -61 Q${tip?-9:-7} ${tip?-55:-56} ${tip?-8.6:-6.6} ${tip?-49:-52} L-2 -57z" stroke-width=".8"/>`;
        g+=`<path d="M4 -52 L12 -46 L21 -46" stroke-width="1.5" fill="none"/><path d="M-6 -38 l-3 10 M8 -38 l2 9" stroke-width="2.2"/>`}
      return g+`</g>`};
    let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${N(k)})">`;
    g+=`<path d="M-14 0 L16 0 L74 9 L40 10z" fill="${I}" opacity=".34"/>`;
    g+=`<g transform="translate(-1.1 -.7)" opacity=".5">${govde(sun)}</g>`+govde(I);
    if(tip!=2)g+=`<path d="M12 -46 L27 -52.6" stroke="${I}" stroke-width=".6"/>`;
    return g+`</g>`};
  // develeri birbirine bağlayan ip
  const DV=[[92,1.3,0,0],[194,1.36,1,1],[296,1.3,0,2],[394,1.38,1,0]];
  for(let i=0;i<DV.length-1;i++){const [x,k]=DV[i],[x2,k2]=DV[i+1];
    s+=`<path d="M${N(x+26*k)} ${N(sy(x)-51*k)} Q${N((x+x2)/2+4)} ${N(sy((x+x2)/2)-22)} ${N(x2-15*k2)} ${N(sy(x2)-31*k2)}" stroke="${I}" stroke-width=".8" fill="none" opacity=".8"/>`}
  for(const d of DV)s+=deve(...d);
  // önde yaya rehber: uzun entari, başörtüsü, elinde değnek; devenin yularını tutar
  const RX=468,RY=sy(468)+1.5;
  const reh=c=>`<g fill="${c}" stroke="${c}" stroke-linejoin="round" stroke-linecap="round"><path d="M-5 0 L-4 -22 Q-5 -31 0 -33 Q5 -31 5.4 -22 L8 0z" stroke-width="1"/><circle cx=".6" cy="-37" r="3.5"/><path d="M-3.4 -38.4 Q.6 -43.4 4.6 -38.6 L4.2 -35.6 Q0 -38 -3 -35 L-7 -27 L-3 -30z" stroke-width=".8"/><path d="M4 -28 L11 -22 M-3 -28 L-10 -24" stroke-width="2" fill="none"/><path d="M12.4 -38 L10.6 0" stroke-width="1.2" fill="none"/></g>`;
  s+=`<path d="M${N(394+27*1.38)} ${N(sy(394)-52*1.38)} Q${N(448)} ${N(RY-36)} ${N(RX-14)} ${N(RY-33)}" stroke="${I}" stroke-width=".8" fill="none"/>`;
  s+=`<g transform="translate(${RX} ${N(RY)}) scale(1.4)"><path d="M-5 0 L8 0 L58 8 L34 9z" fill="${I}" opacity=".34"/><g transform="translate(-1 -.6)" opacity=".5">${reh(sun)}</g>${reh(I)}</g>`;
  // ön planda sol köşede kuru çalı ve taşlar (derinlik)
  let ot="";for(let i=0;i<9;i++){const a=-1.3+i*.3+r()*.1,L=13+r()*10;ot+=`M38 372 q${N(Math.sin(a)*L*.4)} ${N(-L*.6)} ${N(Math.sin(a)*L)} ${N(-L)}`}
  s+=`<path d="${ot}" stroke="${I}" stroke-width="1.2" fill="none" stroke-linecap="round"/><ellipse cx="72" cy="375" rx="9" ry="3.6" fill="${I}" opacity=".8"/><ellipse cx="18" cy="377" rx="12" ry="4" fill="${I}" opacity=".8"/>`;
  return s;
},
"arpanet-ilk-mesaj-lo-1969":(P,r)=>{
  /* UCLA, 29 Ekim 1969 gecesi: solda bant üniteli ana bilgisayar, yanında buzdolabı boyunda IMP dolabı, önünde teleks başında
     ahizeyi kulağına tutan yüzsüz öğrenci. IMP'den çıkan ışıklı tek hat duvardan pencereye, direklerle ufka (SRI) uzanır; hatta
     iki ışık darbesi. Saat rakamsız. Kırpma ~2.3:1, yıl sağ altta: x>320, y>270 yalnız döşeme ve gölge. Yalnız palet renkleri. */
  const {s1,s2,f1,f2,ink:I,sun,uid}=P,N=OZ_N;
  let s=`<defs><linearGradient id="${uid}wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${f1}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}"/><stop offset=".4" stop-color="${s1}"/><stop offset=".85" stop-color="${s2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}im" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<radialGradient id="${uid}gl"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".4" stop-color="${s2}" stop-opacity=".3"/><stop offset="1" stop-color="${s2}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}pt"><stop offset="0" stop-color="${sun}"/><stop offset=".3" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<clipPath id="${uid}cw"><rect x="372" y="78" width="400" height="154"/></clipPath></defs>`;

  // --- duvar, döşeme ---
  s+=`<rect width="800" height="296" fill="url(#${uid}wa)"/><ellipse cx="250" cy="200" rx="330" ry="210" fill="url(#${uid}gl)"/><ellipse cx="270" cy="215" rx="120" ry="100" fill="url(#${uid}gl)" opacity=".6"/>`;
  s+=`<rect y="296" width="800" height="88" fill="url(#${uid}fl)"/><rect y="290" width="800" height="6" fill="${I}" opacity=".55"/>`;
  let dz="";for(let x=-200;x<=1000;x+=75)dz+=`M${N(400+(x-400)*.8)} 296 L${N(400+(x-400)*1.5)} 384`;
  for(const y of [309,327,352])dz+=`M0 ${y} H800`;
  s+=`<path d="${dz}" stroke="${I}" stroke-opacity=".3" stroke-width="1" fill="none"/>`;
  // camdan döşemeye düşen soluk gece ışığı
  s+=`<path d="M430 304 L742 304 L800 366 L800 384 L476 384z" fill="${s2}" opacity=".1"/>`;

  // --- pencere: gece, tepeler, şehir ışıkları, ufka giden direkler ---
  s+=`<rect x="372" y="78" width="400" height="154" fill="url(#${uid}sk)"/><g clip-path="url(#${uid}cw)">`;
  for(let i=0;i<26;i++)s+=`<circle cx="${N(376+r()*392)}" cy="${N(82+r()*84)}" r="${N(.4+r()*.8)}" fill="#fff" opacity="${N(.25+r()*.6)}"/>`;
  s+=`<circle cx="720" cy="196" r="60" fill="url(#${uid}gl)" opacity=".8"/>`;
  s+=`<path d="M372 190 Q420 168 470 184 Q520 160 585 180 Q640 166 690 184 Q735 172 772 186 V232 H372z" fill="${f2}"/>`;
  s+=`<path d="M372 204 Q470 194 560 200 Q680 192 772 202 V232 H372z" fill="${I}"/>`;
  let lit="";for(let i=0;i<46;i++){const x=376+r()*392,y=199+r()*26;lit+=`M${N(x)} ${N(y)}h${N(.8+r()*1.6)}`}
  s+=`<path d="${lit}" stroke="${sun}" stroke-opacity=".6" stroke-width="1.1" fill="none"/>`;
  let dir="",tel="",px=372,py=96;
  for(let i=0;i<8;i++){const k=Math.pow(.62,i),x=720-300*k,y=196-91*k,w=15*k;
    dir+=`<path d="M${N(x)} ${N(198+40*k)} V${N(y-5*k)} M${N(x-w)} ${N(y)} H${N(x+w)} M${N(x-w*.7)} ${N(y+9*k)} H${N(x+w*.7)}" stroke-width="${N(.8+3*k)}"/>`;
    tel+=` Q${N((px+x)/2)} ${N((py+y)/2+(x-px)*.06)} ${N(x)} ${N(y)}`;px=x;py=y}
  s+=`<g stroke="${I}" fill="none" stroke-linecap="round">${dir}</g></g>`;

  // --- ışıklı tek hat: IMP'den duvara, pencereden ufka ---
  const hat=`M190 126 V98 Q190 92 196 92 H366 Q372 92 372 96${tel} L720 196`;
  s+=`<path d="${hat}" stroke="${sun}" stroke-opacity=".22" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=`<path d="${hat}" stroke="${sun}" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  let kl="";for(let x=214;x<366;x+=38)kl+=`M${x} 88 v8`;
  s+=`<path d="${kl}" stroke="${I}" stroke-width="2" stroke-opacity=".7" fill="none"/>`;
  for(const [x,y,q] of [[286,92,13],[468,131,11],[720,196,9]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="url(#${uid}pt)"/>`;

  // pencere kasası, kayıtlar, denizlik
  s+=`<path d="M372 78 H772 V232 H372z M472 78 V232 M572 78 V232 M672 78 V232 M372 150 H772" stroke="${I}" stroke-width="4" fill="none"/>`;
  s+=`<path d="M372 78 H772 V232 H372z" stroke="${f1}" stroke-width="1" fill="none" opacity=".8"/><rect x="364" y="232" width="416" height="7" fill="${I}"/><rect x="364" y="232" width="416" height="1.6" fill="${s2}" opacity=".7"/>`;

  // --- duvar saati: rakamsız, 22.30 ---
  let cz="";for(let i=0;i<12;i++){const a=i*Math.PI/6;cz+=`M${N(322+Math.sin(a)*11)} ${N(134-Math.cos(a)*11)} L${N(322+Math.sin(a)*(i%3?12.6:13.4))} ${N(134-Math.cos(a)*(i%3?12.6:13.4))}`}
  s+=`<circle cx="322" cy="134" r="16.5" fill="${I}"/><circle cx="322" cy="134" r="14.6" fill="${sun}" opacity=".82"/><path d="${cz}" stroke="${I}" stroke-width="1" fill="none"/>`;
  s+=`<path d="M322 134 L316.2 128.6 M322 134 V144.6" stroke="${I}" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="322" cy="134" r="1.4" fill="${I}"/>`;

  // --- döşeme gölgeleri (sağa doğru) ---
  s+=`<path d="M14 296 H228 L330 330 L360 330 L372 318 L300 296 H344 L430 324 L404 342 L120 342z" fill="${I}" opacity=".42"/>`;

  // --- ana bilgisayar: üç dolap, ikisi bant üniteli ---
  s+=`<path d="M14 152 L22 144 H142 L134 152z" fill="${s2}" opacity=".55"/><rect x="14" y="152" width="120" height="144" fill="${f2}"/><path d="M134 152 L142 144 V290 L134 296z" fill="${I}" opacity=".8"/>`;
  s+=`<rect x="14" y="152" width="120" height="144" fill="${I}" opacity=".25"/><path d="M14 152 H134 M54 152 V296 M94 152 V296 M14 236 H94" stroke="${I}" stroke-width="1.6" fill="none"/><path d="M14 152.8 H134" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/>`;
  for(const x of [34,74]){
    s+=`<rect x="${x-15}" y="160" width="30" height="68" rx="2" fill="${I}" opacity=".85"/><rect x="${x-15}" y="160" width="30" height="68" rx="2" fill="${s2}" opacity=".12"/>`;
    for(const y of [176,211]){const a=r()*3.14;let k="";for(let j=0;j<3;j++){const b=a+j*2.094;k+=`M${N(x+Math.cos(b)*3.4)} ${N(y+Math.sin(b)*3.4)} L${N(x+Math.cos(b)*9.6)} ${N(y+Math.sin(b)*9.6)}`}
      s+=`<circle cx="${x}" cy="${y}" r="11.5" fill="${f1}" stroke="${sun}" stroke-opacity=".7" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${y<200?8.6:6}" fill="${I}" opacity=".6"/><path d="${k}" stroke="${sun}" stroke-opacity=".55" stroke-width="1.6" fill="none"/><circle cx="${x}" cy="${y}" r="2.6" fill="${sun}" opacity=".9"/>`}
    let pj="";for(let y=246;y<288;y+=6)pj+=`M${x-13} ${y} h26`;s+=`<path d="${pj}" stroke="${I}" stroke-opacity=".8" stroke-width="1.6" fill="none"/>`}
  s+=`<rect x="99" y="160" width="30" height="34" fill="${I}" opacity=".85"/>`;
  let a1="",a2="";for(let i=0;i<5;i++)for(let j=0;j<5;j++){const d=`M${102.6+i*5.6} ${164.5+j*6}h2.4`;if(r()<.5)a1+=d;else a2+=d}
  s+=`<path d="${a1}" stroke="${sun}" stroke-width="2.2" fill="none"/><path d="${a2}" stroke="${sun}" stroke-opacity=".25" stroke-width="2.2" fill="none"/>`;
  let pj2="";for(let y=206;y<288;y+=6)pj2+=`M100 ${y} h28`;s+=`<path d="${pj2}" stroke="${I}" stroke-opacity=".7" stroke-width="1.6" fill="none"/>`;

  // --- IMP: buzdolabı boyunda çelik dolap ---
  s+=`<circle cx="186" cy="170" r="74" fill="url(#${uid}gl)" opacity=".75"/>`;
  s+=`<path d="M152 126 L160 117 H232 L224 126z" fill="${sun}" opacity=".55"/><path d="M224 126 L232 117 V288 L224 298z" fill="${f2}"/><path d="M224 126 L232 117 V288 L224 298z" fill="${I}" opacity=".45"/>`;
  s+=`<rect x="152" y="126" width="72" height="172" fill="url(#${uid}im)"/><rect x="152" y="126" width="72" height="172" fill="none" stroke="${I}" stroke-width="1.6"/><path d="M152.8 127 H223" stroke="${sun}" stroke-width="1.2" opacity=".8"/>`;
  for(const x of [162,214])s+=`<path d="M${x} 126 v-5" stroke="${I}" stroke-width="2"/><circle cx="${x}" cy="118.4" r="3.2" fill="none" stroke="${I}" stroke-width="1.8"/>`;
  s+=`<rect x="158" y="134" width="60" height="50" rx="1.5" fill="${I}"/><rect x="158" y="134" width="60" height="50" rx="1.5" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width=".8"/>`;
  let l1="",l2="",an="";
  for(let j=0;j<3;j++)for(let i=0;i<10;i++){const d=`M${N(162.6+i*5.5)} ${N(140+j*7)}h.01`;if(r()<.55)l1+=d;else l2+=d}
  for(let i=0;i<10;i++)an+=`M${N(162.6+i*5.5)} 167 v${r()<.5?-5:5}`;
  s+=`<path d="${l2}" stroke="${sun}" stroke-opacity=".28" stroke-width="3" stroke-linecap="round" fill="none"/><path d="${l1}" stroke="${sun}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M160 161.5 H216" stroke="${f1}" stroke-width="1"/><path d="${an}" stroke="${sun}" stroke-opacity=".8" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="165" cy="178" r="2.2" fill="${sun}"/><circle cx="211" cy="178" r="2.4" fill="none" stroke="${sun}" stroke-opacity=".7"/>`;
  s+=`<path d="M158 190 H218 V240 H158z M158 246 H218 V292 H158z" fill="${I}" fill-opacity=".14" stroke="${I}" stroke-width="1.2"/>`;
  let pj3="";for(let y=197;y<238;y+=5.5)pj3+=`M163 ${N(y)} h50`;for(let y=253;y<290;y+=5.5)pj3+=`M163 ${N(y)} h50`;
  s+=`<path d="${pj3}" stroke="${I}" stroke-opacity=".6" stroke-width="1.8" fill="none"/><path d="M214 208 v14 M214 262 v14" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>`;
  s+=`<rect x="186" y="122" width="8" height="5" fill="${I}"/>`;
  // döşemede kablolar
  s+=`<path d="M134 290 Q144 304 152 296 M224 294 Q236 306 250 297" stroke="${I}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;

  // --- teleks: ayaklı gövde, klavye, üstte boş kâğıt ---
  s+=`<path d="M246 262 L242 298 H276 L272 262z" fill="${I}"/><path d="M236 234 Q236 229 242 229 H280 Q286 229 286 236 V262 H236z" fill="${f2}" stroke="${I}" stroke-width="1.4"/>`;
  s+=`<path d="M238 231 H283" stroke="${sun}" stroke-opacity=".7" stroke-width="1.2"/><path d="M286 238 L301 243 V248 L286 252z" fill="${I}"/><path d="M287 239.4 L300 243.8" stroke="${sun}" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="1.6 1.4"/>`;
  s+=`<circle cx="262" cy="212" r="26" fill="url(#${uid}gl)"/><path d="M250 230 L252 201 Q260 197 270 201 L271 230z" fill="${sun}" opacity=".94"/><path d="M252 201 Q260 197 270 201 Q262 205 252 201z" fill="#fff" opacity=".7"/><rect x="246" y="226" width="29" height="5" rx="2" fill="${I}"/>`;
  // telefon gövdesi (teleksin üstünde)
  s+=`<path d="M277 229 L279 223 H287 L289 229z" fill="${I}"/>`;

  // --- sandalye ve öğrenci (yüzsüz, yandan; ahize kulakta, öbür el klavyede) ---
  s+=`<path d="M302 263 H340 M321 265 V286 M306 298 L321 286 L338 298 M340 263 Q346 240 342 212" stroke="${I}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=`<g fill="${I}" stroke="${I}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M304 203 Q314 199 323 205 Q332 228 334 260 L308 260 L302 224z"/><path d="M334 263 L287 263 Q281 262 282 255 Q283 249 290 249 L312 248z"/><path d="M283 254 L294 258 L291 294 L292 298 H274 Q276 293 284 292z"/><circle cx="305" cy="186" r="10.4"/><path d="M295.6 183 Q297 174.6 307 175 Q316.6 175.6 316.6 188 Q310 180 302 182.6z"/><path d="M307 194 h7 v10 h-7z"/>`;
  s+=`<path d="M316 210 L297 227 L302 199" stroke-width="6.4" fill="none"/><path d="M313 228 L301 238 L295 242" stroke-width="5.4" fill="none"/></g>`;
  // ahize ve kıvrımlı kordon
  let kd="M300 200";for(let i=1;i<=14;i++){const t=i/14;kd+=` L${N(300-15*t*t+(i%2?1.7:-1.7))} ${N(200+26*t-9*Math.sin(t*3.14))}`}
  s+=`<path d="M309 183 Q303 190 300 199" stroke="${s2}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="${kd}" stroke="${s2}" stroke-width="1.1" fill="none"/>`;
  // kenar ışıkları: teleks kâğıdından ve panodan vuran soğuk ışık
  s+=`<path d="M295 189 Q294.4 180 299 176.6 M299.6 203 L294.6 226 M284.6 257 L277.4 294 M290 249.2 L310 248.6" stroke="${sun}" stroke-opacity=".6" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  return s;
},
"canossa-yolu-1077":(P,r)=>{
  /* Canossa, Ocak 1077: Apenin sırtında, kayalık tepede taş surlu kale (burç, kapı kulesi, kapalı ağır ahşap kapı); tipi.
     Kapının önünde karda yalın ayak, kaba yün giysili, başı açık tek bir yüzsüz siluet; solda uzakta küçük maiyet ve atlar.
     Dinî simge yok. Kırpma: kale ve figür solda/ortada, y<330; sağ alt yalnız gölgeli karlı yamaç (yıl yazısı için sakin). */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}cg"><stop offset="0" stop-color="${sun}" stop-opacity=".6"/><stop offset=".35" stop-color="${sun}" stop-opacity=".22"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ck" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".92"/><stop offset=".42" stop-color="${sun}" stop-opacity=".5"/><stop offset=".8" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}cd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f2}"/><stop offset=".62" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient><linearGradient id="${uid}cw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${I}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}" stop-opacity="0"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs>`;
  // bulutların ardında soluk kış güneşi
  s+=`<circle cx="520" cy="132" r="230" fill="url(#${uid}cg)"/><circle cx="520" cy="132" r="19" fill="${sun}" opacity=".55"/>`;
  // tipi bulutları: yırtık yatay şeritler
  for(const [x,y,w,h,o] of [[-60,34,420,26,.5],[300,22,380,20,.42],[600,58,280,24,.45],[380,92,300,13,.3],[-40,96,200,14,.34],[560,150,300,9,.22],[440,118,170,7,.2]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.25+r()*30)}" y="${N(y-h*.5)}" width="${N(w*.45)}" height="${N(h*.9)}" rx="${N(h*.45)}" fill="${I}" opacity="${o}"/>`}
  // uzak Apenin sırtları (karlı tepeler)
  s+=`<path d="M380 262 L452 214 L500 240 L566 196 L640 236 L706 206 L800 248 L800 330 L380 330z" fill="${f1}" opacity=".75"/>`;
  s+=`<path d="M452 214 L474 226 L462 228 L456 236 L446 226 L434 232z M566 196 L594 213 L580 215 L572 226 L560 214 L544 220z M706 206 L734 220 L720 222 L712 232 L700 220 L686 224z" fill="${sun}" opacity=".5"/>`;
  s+=`<path d="M430 290 L520 250 L600 276 L690 244 L800 280 L800 340 L430 340z" fill="${f2}" opacity=".8"/><path d="M520 250 L546 259 L532 261 L522 268 L512 260 L498 264z M690 244 L718 255 L704 257 L694 264 L682 255 L668 258z" fill="${sun}" opacity=".3"/>`;

  // --- kale: arkada ana burç (donjon), sur, köşe kulesi, kapı kulesi ---
  const dis=(x,y,w,n,h)=>{let d="";const a=w/(2*n-1);for(let i=0;i<n;i++)d+=`M${N(x+i*2*a)} ${y}v${-h}h${N(a)}v${h}z`;return d};
  const kar=(x,y,w,n)=>{let d="";const a=w/(2*n-1);for(let i=0;i<n;i++)d+=`M${N(x+i*2*a-.5)} ${y}h${N(a+1)}`;return d};
  let k=`<g fill="url(#${uid}cd)">`;
  k+=`<rect x="146" y="74" width="62" height="216"/><path d="${dis(142,74,70,5,9)}"/>`; // ana burç
  k+=`<rect x="388" y="150" width="46" height="140"/><path d="${dis(385,150,52,4,8)}"/>`; // köşe kulesi
  k+=`<g fill="url(#${uid}cw)"><rect x="118" y="174" width="282" height="116"/><path d="${dis(118,174,282,19,8)}"/></g>`; // sur
  k+=`<rect x="252" y="116" width="76" height="174"/><path d="${dis(248,116,84,6,9)}"/></g>`; // kapı kulesi
  // taş dokusu: seyrek derz çizgileri
  let dz="";for(let i=0;i<46;i++){const x=122+r()*300,y=186+r()*96;dz+=`M${N(x)} ${N(y)}h${N(6+r()*9)}`}
  for(let i=0;i<16;i++){const x=(i%2?256:150)+r()*(i%2?62:50),y=(i%2?130:88)+r()*150;dz+=`M${N(x)} ${N(y)}h${N(5+r()*8)}`}
  k+=`<path d="${dz}" stroke="${s2}" stroke-opacity=".4" stroke-width="1" fill="none"/>`;
  // güneşe bakan (sağ) kenarlarda soluk ışık
  k+=`<path d="M208 74 V174 M328 116 V290 M434 150 V290" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6"/>`;
  // mazgal üstlerinde kar
  k+=`<path d="${kar(142,64.5,70,5)}${kar(248,106.5,84,6)}${kar(385,141.5,52,4)}${kar(118,165.5,282,19)}" stroke="${sun}" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>`;
  // ok mazgalları ve içeride yanan ışık (dışarısı soğuk, içerisi sıcak)
  for(const [x,y] of [[162,104],[188,132],[168,160],[276,146],[302,146],[408,180],[136,214],[222,220],[362,216],[408,226]])k+=`<rect x="${x}" y="${y}" width="3" height="11" rx="1.5" fill="${I}"/>`;
  k+=`<rect x="174" y="118" width="6" height="12" rx="3" fill="${sun}" opacity=".95"/><circle cx="177" cy="124" r="12" fill="${sun}" opacity=".16"/><rect x="286" y="172" width="7" height="13" rx="3.5" fill="${sun}" opacity=".9"/><circle cx="289.5" cy="178" r="13" fill="${sun}" opacity=".15"/>`;
  // kapı: yuvarlak kemer, demir kuşaklı kapalı ahşap kanatlar
  k+=`<path d="M266 290 V250 Q290 222 314 250 V290z" fill="${I}"/><path d="M270 290 V252 Q290 229 310 252 V290z" fill="${f2}"/>`;
  k+=`<path d="M290 232 V290 M277 243 V290 M283.5 236 V290 M296.5 236 V290 M303 243 V290" stroke="${I}" stroke-width="1" opacity=".8"/><path d="M270 256 H310 M270 276 H310" stroke="${I}" stroke-width="2.6"/>`;
  k+=`<path d="M266 250 Q290 222 314 250" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="1.4"/>`;
  // surda nöbetçiler (mızraklı, küçük siluet)
  for(const [x,y] of [[236,174],[350,174]])k+=`<path d="M${x-3} ${y} v-9 q3 -4 6 0 v9z" fill="${I}"/><circle cx="${x}" cy="${y-14}" r="2.6" fill="${I}"/><path d="M${x+5} ${y} v-24" stroke="${I}" stroke-width="1"/>`;
  // bacadan rüzgârla yatan duman
  for(let i=0;i<6;i++){const t=i/5;s+=`<ellipse cx="${N(196-t*70)}" cy="${N(60-t*16+r()*4)}" rx="${N(6+t*16)}" ry="${N(3+t*6)}" fill="${sun}" opacity="${(.24*(1-t*.75)).toFixed(2)}"/>`}
  s+=k;

  // --- kayalık tepe ve karlı zemin ---
  s+=`<path d="M392 290 L452 286 L486 300 L530 304 L556 326 L500 340 L400 330z" fill="${I}"/><path d="M452 286 L486 300 L530 304 M470 306 L492 324 M430 300 L446 322" stroke="${f1}" stroke-width="1.4" fill="none"/>`;
  s+=`<path d="M446 285 Q470 283 490 298 Q512 300 532 303" stroke="${sun}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>`;
  const zemin="M0 300 Q50 288 100 290 L420 290 Q470 300 520 322 Q640 352 800 350 L800 400 L0 400z";
  s+=`<path d="${zemin}" fill="${s2}"/><path d="${zemin}" fill="url(#${uid}ck)"/><path d="${zemin}" fill="url(#${uid}cs)"/>`;
  // surun oturduğu kaya: kapı önü hariç, kar tutmuş çıkıntılar
  s+=`<path d="M112 288 L130 284 L160 290 L196 285 L250 291 L250 296 L214 301 L176 297 L140 302 L108 297z M330 291 L372 285 L400 290 L412 298 L380 303 L346 298z" fill="${I}"/><path d="M114 287 L130 283 L160 289 L196 284 L246 290 M334 290 L372 284 L400 289" stroke="${sun}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  // sur dibinde kar yığını, zeminde rüzgâr izleri
  s+=`<path d="M252 291 Q290 286 330 291 Q292 296 252 291z" fill="${sun}" opacity=".9"/>`;
  for(let i=0;i<12;i++){const x=r()*330,y=302+r()*58;s+=`<path d="M${N(x)} ${N(y)} q${N(22+r()*26)} -4 ${N(52+r()*50)} 1" stroke="${i%3?f1:"#fff"}" stroke-opacity="${i%3?.3:.5}" stroke-width="1.2" fill="none"/>`}
  for(let i=0;i<5;i++)s+=`<path d="M${N(430+i*70+r()*20)} ${N(346+i*5+r()*10)} q30 -3 ${N(60+r()*30)} 2" stroke="${sun}" stroke-opacity=".12" stroke-width="1.2" fill="none"/>`;

  // --- uzakta maiyet: pelerinli küçük figürler ve iki at ---
  let m=`<g fill="${I}">`;
  for(const [x,h] of [[14,19],[24,21],[35,18],[66,20],[76,19]])m+=`<path d="M${x-4} 298 L${x-2.6} ${N(298-h*.72)} Q${x} ${N(298-h*.86)} ${x+2.6} ${N(298-h*.72)} L${x+4.4} 298z"/><circle cx="${x}" cy="${N(298-h*.9)}" r="2.5"/>`;
  for(const x of [49,92])m+=`<ellipse cx="${x}" cy="285" rx="10" ry="4.6"/><path d="M${x+7} 284 L${x+13} 276 L${x+17} 278 L${x+15.6} 281 L${x+11} 287z"/><path d="M${x-7} 286 v12 M${x-4} 287 v11 M${x+5} 287 v11 M${x+8} 286 v12 M${x-10} 284 q-3 5 -2 10" stroke="${I}" stroke-width="1.5" fill="none"/>`;
  s+=m+`</g><ellipse cx="56" cy="299" rx="56" ry="3" fill="${I}" opacity=".25"/>`;

  // --- kapının önündeki ayak izleri ve bekleyen adam ---
  let iz="";for(let i=0;i<13;i++){const t=i/12;iz+=`<ellipse cx="${N(190+t*160+(i%2)*3)}" cy="${N(374-t*43-(i%2)*2.4)}" rx="${N(3.4-t)}" ry="${N(1.5-t*.4)}" fill="${f2}" opacity="${(.6-t*.15).toFixed(2)}"/>`}
  s+=iz;
  const adam=c=>`<g fill="${c}" stroke="${c}" stroke-linejoin="round" stroke-linecap="round"><path d="M-3.6 -8 L-3.2 -.6 L-7 -.2 M2.6 -8 L3 -.6 L-.6 -.2" stroke-width="2.2" fill="none"/><path d="M-8.6 -8 Q-7.4 -24 -6.4 -32 Q-5 -38.6 0 -39 Q5.6 -38.4 6.6 -31 Q8 -20 7.4 -8 Q0 -5.6 -8.6 -8z" stroke-width="1"/><path d="M-6 -32 Q-10 -27 -7.6 -22 L-2 -24 M6 -32 Q7 -27 3 -23 L-3 -24" stroke-width="2.6" fill="none"/><circle cx="-1.6" cy="-43.6" r="4.3"/><path d="M-2.4 -40 L-1 -37 L1.6 -38.4z" stroke-width="1.6"/></g>`;
  s+=`<g transform="translate(356 331) scale(1.4)"><path d="M-7 0 L5 .4 L-58 13 L-76 11z" fill="${I}" opacity=".3"/><g transform="translate(1.2 -.5)" opacity=".75">${adam(sun)}</g>${adam(I)}<path d="M-8.4 -9.6 Q0 -7 7.2 -9.4" stroke="${f1}" stroke-width=".8" fill="none"/><path d="M-6.6 -25 Q0 -23 6.6 -25.4" stroke="${f1}" stroke-width=".9" fill="none"/></g>`;

  // --- ön planda sol köşe: karlı kaya ve çıplak çalı ---
  s+=`<path d="M0 384 L0 352 L26 344 L58 356 L84 384z" fill="${I}"/><path d="M0 352 L26 344 L58 356" stroke="${sun}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  let ot="";for(let i=0;i<8;i++){const a=-1.1+i*.3,L=16+r()*14;ot+=`M106 384 q${N(Math.sin(a)*L*.3)} ${N(-L*.6)} ${N(Math.sin(a)*L)} ${N(-L)}`}
  s+=`<path d="${ot}" stroke="${I}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  // --- tipi: rüzgârla savrulan kar (sağ altta seyrek) ---
  let t1="",t2="";
  for(let i=0;i<120;i++){const x=r()*820-10,y=40+r()*340,L=3+r()*8;if(x>330&&y>280&&i%3)continue;if(i%4)t1+=`M${N(x)} ${N(y)}l${N(-L)} ${N(L*.42)}`;else t2+=`M${N(x)} ${N(y)}l${N(-L*1.5)} ${N(L*.6)}`}
  s+=`<path d="${t1}" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="${t2}" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  for(const [x,y,w,h,o] of [[250,342,220,6,.12],[120,316,150,4,.1],[560,236,170,5,.06]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(-4 ${x} ${y})" fill="#fff" opacity="${o}"/>`;
  return s;
},
"elizabeth-ispanyol-armadasi-1588":(P,r)=>{
  /* Manş Denizi, 1588 yazı, akşamüstü: solda tebeşir yalıyarın tepesinde yanan uyarı ateşi (direk üstünde demir sepet) ve yüzsüz gözcüler;
     denizde hilal düzeninde ilerleyen yüksek kasaralı İspanyol kalyonları, peşlerinde ve önde daha alçak, çevik İngiliz gemileri.
     Yelken ve flamalar düz (simge yok). Kırpma: yalıyar x<215, hilal y 225–305 (x<470); sağ alt yalnız dalgalı deniz. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ag"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".3" stop-color="${sun}" stop-opacity=".26"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset=".3" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f2}"/><stop offset=".7" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<radialGradient id="${uid}af"><stop offset="0" stop-color="${sun}" stop-opacity=".7"/><stop offset=".4" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // batıya inen güneş (sağda, ufukta) ve ışıması
  s+=`<circle cx="648" cy="222" r="250" fill="url(#${uid}ag)"/><circle cx="648" cy="222" r="27" fill="${sun}" opacity=".95"/>`;
  // yaz akşamı bulutları: yatay şeritler, altları ışıklı
  for(const [x,y,w,h,o] of [[240,60,300,16,.4],[520,84,330,18,.42],[330,118,260,11,.32],[560,146,280,10,.3],[250,160,170,7,.24],[690,182,160,6,.26],[430,192,150,5,.2]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.2+r()*30)}" y="${N(y-h*.5)}" width="${N(w*.5)}" height="${N(h*.9)}" rx="${N(h*.45)}" fill="${I}" opacity="${o}"/>`;
    s+=`<rect x="${N(x+w*.25)}" y="${N(y+h-1)}" width="${N(w*.62)}" height="1.5" rx=".8" fill="${sun}" opacity="${(.2+x/1900).toFixed(2)}"/>`}
  // deniz
  s+=`<rect y="226" width="800" height="174" fill="url(#${uid}ad)"/><rect y="226" width="800" height="2" fill="${sun}" opacity=".3"/>`;
  s+=`<ellipse cx="648" cy="228" rx="300" ry="34" fill="url(#${uid}ag)" opacity=".5"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${N(626+(r()-.5)*36-i*2)}" y="${N(230+i*3.6)}" width="${N(22+r()*30+i*3)}" height="1.4" rx=".7" fill="${sun}" opacity="${(.5-i*.045).toFixed(2)}"/>`;
  // uzak burun ve ikinci uyarı ateşi (ateş zinciri kıyı boyunca sürer)
  s+=`<path d="M196 227 Q232 213 270 218 Q300 221 326 227z" fill="${f2}" opacity=".9"/><circle cx="262" cy="214" r="13" fill="url(#${uid}af)"/><circle cx="262" cy="215" r="1.7" fill="${sun}"/>`;
  // dalgalar: uzun, yumuşak çizgiler + kısa köpük izleri
  for(let i=0;i<10;i++){const y=240+i*14+r()*4,o=r()*160;let d=`M-20 ${N(y)}`;
    for(let x=-20+o*.2;x<820;x+=120+i*16)d+=` q${N(30+i*4)} ${N(-2.4-i*.45)} ${N(60+i*8)} 0 t${N(60+i*8)} 0`;
    s+=`<path d="${d}" fill="none" stroke="${sun}" stroke-opacity="${(.09+i*.008).toFixed(3)}" stroke-width="${N(1+i*.12)}"/>`}
  for(let i=0;i<30;i++){const y=236+r()*145,x=200+r()*600,w=8+r()*26;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="1.1" rx=".5" fill="#fff" opacity="${(.04+r()*.07).toFixed(2)}"/>`}

  // --- gemi: t=0 İspanyol kalyonu (yüksek baş ve kıç kasarası), t=1 İngiliz gemisi (alçak, uzun); pruva solda ---
  const yel=(c,a,b,w)=>`M${N(c-w*.45)} ${N(a)} L${N(c+w*.45)} ${N(a)} Q${N(c+w*.28)} ${N((a+b)/2)} ${N(c+w*.5)} ${N(b)} L${N(c-w*.5)} ${N(b)} Q${N(c-w*.9)} ${N((a+b)/2)} ${N(c-w*.45)} ${N(a)}z`;
  const gemi=(x,y,k,t,o)=>{const v=t?.86:1,u=t?-6:0;
    let g=`<ellipse cx="${N(x)}" cy="${N(y+1.5*k)}" rx="${N(56*k)}" ry="${N(3.4*k)}" fill="${I}" opacity="${(.34*o).toFixed(2)}"/><g transform="translate(${N(x)} ${N(y)}) scale(${N(k*100)/100})" opacity="${o}">`;
    g+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M-30 -14 L-30 ${N(-86*v)} M-2 -14 L-2 ${N(-106*v)} M30 -20 L30 ${N(-80*v)}" stroke-width="2.4"/><path d="M-42 ${-17-u*.5} L-77 ${-37-u}" stroke-width="2.2"/><path d="M19 ${N(-76*v)} L46 ${N(-34*v)}" stroke-width="1.6"/>`;
    g+=`<path d="M-77 ${-37-u} L-30 ${N(-84*v)} M-30 ${N(-84*v)} L-2 ${N(-104*v)} L30 ${N(-78*v)} L49 ${t?-28:-44}" stroke-width=".6" opacity=".7"/></g>`;
    g+=`<g fill="${sun}" fill-opacity=".86" stroke="${I}" stroke-opacity=".4" stroke-width=".9"><path d="${yel(-33,-58*v,-30*v,23)}"/><path d="${yel(-32,-81*v,-61*v,15)}"/><path d="${yel(-6,-66*v,-33*v,29)}"/><path d="${yel(-5,-99*v,-69*v,20)}"/><path d="M19 ${N(-76*v)} L46 ${N(-34*v)} L27 ${N(-33*v)}z"/><path d="M-57 ${-24-u*.6} L-70 ${-32-u} L-75 ${-21-u} L-62 ${-13-u*.6}z"/></g>`;
    // yelkenlerde gölge (rüzgâr üstü yan) ve bez dikişleri
    g+=`<path d="${yel(-36,-58*v,-30*v,12)} ${yel(-10,-66*v,-33*v,15)}" fill="${I}" opacity=".16"/><path d="M-33 ${N(-58*v)} L-34 ${N(-30*v)} M-6 ${N(-66*v)} L-7 ${N(-33*v)} M-5 ${N(-99*v)} L-6 ${N(-69*v)}" stroke="${I}" stroke-opacity=".25" stroke-width=".7"/>`;
    // düz flamalar (simgesiz), rüzgâr yönünde
    for(const [fx,fy,L] of [[-30,-86*v,16],[-2,-106*v,22],[30,-80*v,14]])g+=`<path d="M${fx} ${N(fy)} q${-L*.3} -3 ${-L*.6} -.6 t${-L*.5} -.6 l${L*.2} 3 q${L*.35} 2.4 ${L*.9} 1.6z" fill="${t?s2:sun}" opacity=".9"/>`;
    // tekne
    g+=t?`<path d="M-50 0 L-72 -12 L-49 -10 L-47 -18 L-26 -18 L-25 -11 L13 -11 L14 -20 L31 -20 L32 -28 L51 -30 L49 0z" fill="${I}"/><path d="M-47 -18 L-26 -18 M14 -20 L31 -20 M32 -28 L51 -30" stroke="${sun}" stroke-opacity=".55" stroke-width="1"/>`
       :`<path d="M-44 0 L-59 -15 L-42 -13 L-41 -27 L-22 -27 L-21 -15 L6 -15 L7 -29 L24 -29 L25 -41 L45 -43 L51 -49 L48 0z" fill="${I}"/><path d="M-41 -27 L-22 -27 M7 -29 L24 -29 M25 -41 L45 -43 L51 -49" stroke="${sun}" stroke-opacity=".55" stroke-width="1"/><rect x="38" y="-37" width="5" height="5" fill="${sun}" opacity=".7"/><rect x="29" y="-36" width="4" height="4" fill="${sun}" opacity=".45"/><circle cx="52" cy="-52" r="2" fill="${sun}"/>`;
    g+=`<path d="M-36 -6.5 L42 -6.5" stroke="${sun}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="2.4 6.6"/><path d="M-40 -11 L46 -11" stroke="${sun}" stroke-opacity=".2" stroke-width=".8"/>`;
    return g+`<path d="M-62 0 Q-52 -4 -44 -.5 L46 -.5 Q58 -2 68 1" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`};
  const duman=(x,y,k,dx,dy,o)=>{let g="";for(let i=0;i<6;i++){const q=i/5;g+=`<ellipse cx="${N(x+q*dx+(r()-.5)*7*k)}" cy="${N(y+q*dy+(r()-.5)*4*k)}" rx="${N((4+q*11)*k)}" ry="${N((3+q*7)*k)}" fill="${sun}" opacity="${(o*(1-q*.72)).toFixed(2)}"/>`}return g};

  // --- hilal: iki sıra kalyon, ucu batıya (sağa) açık yay; uzak boynuz ufukta, yakın boynuz önde ---
  const fl=[],hk=(a,rx,ry)=>{const y=266+ry*Math.sin(a)+(r()-.5)*1.6;fl.push([498-rx*Math.cos(a)+(r()-.5)*5,y,.17+(y-227)*.0031,0,Math.min(1,.6+(y-227)*.012)])};
  for(let i=0;i<18;i++){const u=i/8.5-1;hk(1.34*Math.sign(u)*Math.pow(Math.abs(u),.72),200,38)}
  for(let i=0;i<4;i++)hk(-.45+i*.3,174,26);
  // arkadan (rüzgâr üstünden) izleyen İngiliz gemileri
  fl.push([668,236,.2,1,.7],[716,243,.25,1,.8],[762,236,.2,1,.7],[640,252,.3,1,.9]);
  fl.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,k,t,o] of fl){s+=gemi(x,y,k,t,Math.min(1,o));if(t)s+=duman(x-22*k*2,y-9*k,k*1.6,-26,-20,.4)+`<circle cx="${N(x-50*k)}" cy="${N(y-8*k)}" r="${N(4*k)}" fill="${sun}"/>`}

  // --- tebeşir yalıyar: yüzü akşam ışığında, tepesi koyu ot ---
  const yz="M0 172 Q50 163 104 166 Q150 168 178 174 L190 181 L184 206 L197 232 L190 262 L205 296 L199 330 L216 362 L212 400 L0 400z";
  s+=`<path d="${yz}" fill="url(#${uid}ay)"/><path d="M190 181 L184 206 L197 232 L190 262 L205 296 L199 330 L216 362 L212 400 L150 400 L158 340 L146 290 L160 240 L150 200 L166 178z" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="M156 214 L190 210 M150 246 L194 240 M152 278 L197 276 M150 312 L201 310 M156 346 L208 346 M110 230 L140 226 M96 290 L138 284 M60 250 L100 246" stroke="${I}" stroke-opacity=".3" stroke-width="1.2" fill="none"/>`;
  s+=`<path d="M0 172 Q50 163 104 166 Q150 168 178 174 L190 181 L176 186 Q120 178 60 182 Q24 185 0 196z" fill="${I}"/><path d="M104 166 Q150 168 178 174 L190 181" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1.3"/>`;
  // yalıyar dibi: kaya ve köpük
  s+=`<path d="M204 384 L214 356 L230 362 L238 384z M236 384 L246 370 L258 384z" fill="${I}" opacity=".85"/><path d="M212 366 q14 -6 26 0 M240 374 q12 -5 24 1 M206 340 q8 -3 14 0" stroke="#fff" stroke-opacity=".4" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  // --- uyarı ateşi: uzun direk, basamaklı merdiven, demir sepet, alev ve duman ---
  s+=`<g transform="translate(0 14)"><circle cx="118" cy="92" r="74" fill="url(#${uid}af)"/>`+duman(112,74,1.5,-78,-30,.34)+duman(106,64,1,-52,-8,.22);
  let mr="";for(let i=1;i<6;i++)mr+=`M${N(134-i*2.2)} ${N(158-i*8.4)} l${N(-15+i*2.3)} 1.4`;
  s+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M118 158 L118 100" stroke-width="4"/><path d="M118 138 L104 158 M118 138 L133 158" stroke-width="2.4"/><path d="M134 158 L121 108" stroke-width="1.8"/><path d="${mr}" stroke-width="1.5"/><path d="M106 100 L130 100 M107 100 L104 86 M129 100 L132 86 M118 100 L118 87 M112.5 100 L111 86 M123.5 100 L125 86 M103 86 L133 86" stroke-width="2"/></g>`;
  s+=`<path d="M105 88 Q102 72 110 64 Q110 74 115 70 Q113 54 121 44 Q121 58 127 62 Q129 54 127 50 Q137 66 131 88z" fill="${sun}"/><path d="M111 88 Q110 78 115 74 Q116 80 119 76 Q119 66 122 62 Q123 74 126 88z" fill="#fff" opacity=".8"/>`;
  for(let i=0;i<7;i++)s+=`<circle cx="${N(108-r()*40)}" cy="${N(60-r()*30)}" r="${N(.7+r()*.8)}" fill="${sun}" opacity="${(.5+r()*.4).toFixed(2)}"/>`;
  s+=`</g>`;
  s+=`<path d="M92 176 Q118 172 150 177" stroke="${sun}" stroke-opacity=".35" stroke-width="2" fill="none"/>`;
  // --- gözcüler: pelerinli, şapkalı, yüzsüz; biri denizi gösteriyor, biri mızraklı, biri ateşi besliyor ---
  const goz=(x,y,k,p)=>{let g=`<g transform="translate(${x} ${y}) scale(${k})" fill="${I}"><path d="M-5 0 L-6 -20 Q-5 -29 0 -30 Q6 -29 7 -19 L8 0z"/><circle cx="1" cy="-34" r="4"/><path d="M-5 -35.5 L7 -35.5 L4.6 -37 L3.6 -41.5 L-1.6 -41.5 L-2.6 -37z"/>`;
    if(p==1)g+=`<path d="M4 -26 L19 -30" stroke="${I}" stroke-width="2.8" stroke-linecap="round"/>`;
    if(p==2)g+=`<path d="M11 0 L11 -52 M11 -52 l-1.6 -7 l3.2 0z" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/><path d="M4 -24 L11 -26" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/>`;
    if(p==3)g+=`<path d="M3 -24 L14 -17 L24 -21" stroke="${I}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
    return g+`<path d="M6.4 -21 L7.4 -3" stroke="${sun}" stroke-opacity=".6" stroke-width="1.1"/></g>`};
  s+=goz(160,176,.92,1)+goz(174,179,.82,2)+goz(84,175,.9,3);
  s+=`<path d="M96 173 l14 -5 M98 169 l12 -1 M100 175 l10 -1" stroke="${I}" stroke-width="2" stroke-linecap="round"/>`;
  // ön planda İngiliz gemileri: limandan çıkıp hilale doğru
  s+=gemi(250,306,.42,1,1)+gemi(268,344,.6,1,1);
  // ön planda otlar (derinlik)
  let ot="";for(let i=0;i<16;i++){const x=6+i*11+r()*5,L=7+r()*8;ot+=`M${N(x)} ${N(180+r()*8)} q${N((r()-.5)*5)} ${N(-L*.6)} ${N((r()-.3)*7)} ${N(-L)}`}
  s+=`<path d="${ot}" stroke="${I}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  return s;
},
"ibn-battuta-yolculugu-1325":(P,r)=>{
  // Tanca, 14 Haziran 1325 şafağı: solda denize inen yamaçta düz damlı beyaz evler ve mazgallı sur (at nalı kemerli kapı), ardında Boğaz ve karşı kıyı;
  // kapıdan çıkıp doğuya, doğan güneşe kıvrılan toprak yolda tek başına sarıklı, pelerinli genç yolcu ve yüklü eşeği. Sağ alt köşe yıl yazısı için boş: yalnız toprak.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}tg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".28" stop-color="${sun}" stop-opacity=".32"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}tz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}td" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ty" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset=".45" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity=".85"/></linearGradient></defs>`;
  // doğan güneş (doğudaki sırtın ardında) ve ışıması
  s+=`<circle cx="606" cy="214" r="270" fill="url(#${uid}tg)"/><circle cx="606" cy="214" r="31" fill="${sun}" opacity=".96"/>`;
  // şafak bulutları: ince yatay şeritler, altları aydınlık
  for(const [x,y,w,h,o] of [[-30,62,260,13,.4],[300,44,300,11,.34],[610,78,230,13,.36],[120,112,250,9,.3],[440,124,300,8,.26],[-20,150,190,7,.24],[640,150,200,6,.22]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.15)}" y="${N(y+h-1)}" width="${N(w*.6)}" height="1.5" rx=".7" fill="${sun}" opacity="${(.2+x/2000).toFixed(2)}"/>`}
  // Boğaz: deniz, karşı kıyının soluk dağları, sabah pusu
  s+=`<path d="M0 214 L0 202 Q44 193 92 200 Q128 205 160 197 Q204 188 240 203 Q290 211 370 212 L470 214z" fill="${f1}" opacity=".6"/>`;
  s+=`<rect y="213" width="640" height="52" fill="url(#${uid}td)"/><rect y="209" width="800" height="9" fill="#fff" opacity=".1"/>`;
  for(let i=0;i<16;i++){const x=300+r()*190,y=217+r()*42,w=8+r()*26;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="1.2" rx=".6" fill="${sun}" opacity="${(.25+(x-300)/420).toFixed(2)}"/>`}
  // koyda üçgen yelkenli iki tekne
  for(const [x,y,k] of [[432,240,1],[470,227,.62]])s+=`<path d="M${x-9*k} ${y} L${x+9*k} ${y} L${x+6*k} ${N(y+3*k)} L${x-6*k} ${N(y+3*k)}z" fill="${I}"/><path d="M${x-7*k} ${N(y-1.5*k)} L${N(x+3*k)} ${N(y-17*k)} L${N(x+5*k)} ${N(y-1.5*k)}z" fill="${sun}" opacity=".85"/>`;
  // doğudaki sırt (yolun aştığı bel) ve üstünde ağaç kümeleri
  const sirt="M392 265 Q450 234 520 233 Q566 232 600 220 Q680 193 800 207";
  s+=`<path d="${sirt} L800 276 L392 276z" fill="${f1}"/><path d="${sirt}" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/>`;
  for(const [x,y,q] of [[470,236,5],[481,235,6.5],[538,231,5],[650,201,6],[662,199,7.5],[742,199,5.5],[690,197,4]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${f2}"/><circle cx="${N(x+q*.5)}" cy="${N(y+q*.3)}" r="${N(q*.8)}" fill="${f2}"/>`;
  // zemin
  s+=`<rect y="262" width="800" height="130" fill="url(#${uid}tz)"/><rect x="338" y="261.4" width="70" height="1.4" fill="${sun}" opacity=".5"/>`;
  s+=`<ellipse cx="606" cy="280" rx="300" ry="50" fill="url(#${uid}tg)" opacity=".3"/>`;
  s+=`<path d="M500 276 Q610 244 700 247 Q760 249 800 240 L800 306 Q640 306 500 276z" fill="${f2}" opacity=".55"/><path d="M500 276 Q610 244 700 247 Q760 249 800 240" fill="none" stroke="${sun}" stroke-opacity=".28" stroke-width="1.2"/>`;

  // --- Tanca: denize inen yamaçta düz damlı küp evler (güneş sağdan vurur) ---
  s+=`<path d="M0 266 L0 220 Q30 199 80 189 Q150 177 210 191 Q262 205 300 232 Q324 249 338 266z" fill="${f2}"/>`;
  const ev=["","",""];let golge="",pen="";
  for(const [y,x0,x1] of [[199,98,194],[210,66,232],[221,40,262],[232,22,288],[243,12,308],[254,6,326]]){
    for(let x=x0;x<x1;){const w=13+r()*12,h=9+r()*8,t=y-h;
      ev[Math.floor(r()*3)]+=`M${N(x)} ${N(t)}h${N(w)}v${N(h+3)}h${N(-w)}z`;golge+=`M${N(x)} ${N(t)}h${N(w*.38)}v${N(h+3)}h${N(-w*.38)}z`;
      if(r()<.75)pen+=`M${N(x+w*.55+r()*w*.2)} ${N(t+3+r()*2)}h1.8v3h-1.8z`;if(r()<.3)pen+=`M${N(x+w*.12)} ${N(t+4)}h1.5v2.4h-1.5z`;
      x+=w+r()*1.5}}
  // tepedeki iç kale: mazgallı duvar ve basık burç
  s+=`<path d="M112 192 L112 180 L138 180 L138 172 L158 172 L158 180 L184 180 L184 192z" fill="${sun}" opacity=".7"/><path d="M112 192 L112 180 L138 180 L138 172 L146 172 L146 192z" fill="${I}" opacity=".3"/><path d="M113 179.4 H184 M139 171.4 H158" stroke="${sun}" stroke-opacity=".8" stroke-width="2.4" stroke-dasharray="2.6 2.2"/>`;
  s+=`<path d="${ev[0]}" fill="${sun}" opacity=".95"/><path d="${ev[1]}" fill="${sun}" opacity=".8"/><path d="${ev[2]}" fill="${sun}" opacity=".64"/><path d="${golge}" fill="${I}" opacity=".3"/><path d="${pen}" fill="${I}" opacity=".7"/>`;
  // sur: mazgallar, basık burçlar ve at nalı kemerli kapı
  let sur=`<rect x="0" y="254" width="338" height="12" fill="${I}"/><rect x="0" y="254" width="338" height="12" fill="${sun}" opacity=".5"/><path d="M0 253 H338" stroke="${sun}" stroke-opacity=".62" stroke-width="3" stroke-dasharray="3 2.4"/>`;
  for(const [x,w,h] of [[52,13,19],[128,13,19],[203,24,23],[278,13,19],[326,13,20]]){
    sur+=`<rect x="${x}" y="${266-h}" width="${w}" height="${h}" fill="${I}"/><rect x="${x}" y="${266-h}" width="${w}" height="${h}" fill="${sun}" opacity=".58"/><rect x="${x}" y="${266-h}" width="${N(w*.36)}" height="${h}" fill="${I}" opacity=".32"/><path d="M${x} ${265-h} h${w}" stroke="${sun}" stroke-opacity=".8" stroke-width="3" stroke-dasharray="2.6 2.2"/>`}
  sur+=`<circle cx="215" cy="255" r="5.6" fill="${I}"/><rect x="210.4" y="255" width="9.2" height="11" fill="${I}"/>`;
  s+=sur+`<rect x="0" y="264.6" width="345" height="3" fill="${I}" opacity=".4"/>`;
  // sur dibinde hurma ağaçları
  for(const [x,h] of [[390,25],[402,18],[92,22]]){let g=`M${x} 266 q-2 ${N(-h*.5)} 1.5 ${-h}`;for(let i=0;i<8;i++){const a=-1.45+i*.41+r()*.1,L=9+r()*4;g+=`M${N(x+1.5)} ${266-h} q${N(Math.sin(a)*L*.55)} ${N(-L*.5)} ${N(Math.sin(a)*L)} ${N(-Math.cos(a)*L*.5+3)}`}
    s+=`<path d="${g}" stroke="${I}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`}

  // --- toprak yol: kapıdan çıkar, öne gelir, doğudaki bele kıvrılıp güneşe uzanır ---
  s+=`<path d="M211 266 C210 282 250 294 314 294 C372 294 416 276 468 259 C508 246 548 237 590 223.4 L591 225 C552 240 514 251 476 266 C424 287 380 310 310 310 C238 310 218 286 219 266z" fill="url(#${uid}ty)"/>`;
  s+=`<path d="M214 270 Q222 300 310 307 Q380 307 440 281" stroke="${I}" stroke-opacity=".16" stroke-width="2.4" fill="none"/>`;
  for(let i=0;i<12;i++){const x=226+r()*220,y=312+r()*5-(x-226)*.08;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(1.5+r()*2)}" ry="1" fill="${I}" opacity=".4"/>`}

  // --- yüklü eşek ve yolcu (yüzsüz siluet; sarık, pelerin, asa) ---
  const k=1.26, ex=296, ey=306, yx=360, yy=304;
  // uzun sabah gölgeleri (güneş karşıda, gölge sola-öne düşer)
  s+=`<path d="M${yx-7} ${yy-1} L${yx+10} ${yy} L${yx-84} ${yy+20}z" fill="${I}" opacity=".26"/><path d="M${ex-17} ${ey-1} L${ex+19} ${ey} L${ex-52} ${ey+15} L${ex-78} ${ey+12}z" fill="${I}" opacity=".24"/>`;
  let e=`<g transform="translate(${ex} ${ey}) scale(${k})"><g stroke="${I}" stroke-width="2.7" stroke-linecap="round" fill="none"><path d="M-11 -17 L-13 -1 M-7 -16 L-5 -1 M8 -16 L6 -1 M12 -17 L14 -1"/><path d="M-14 -24 Q-19 -18 -17 -10" stroke-width="2"/></g>`;
  e+=`<g fill="${I}"><ellipse cx="0" cy="-21" rx="15.5" ry="7.6"/><path d="M9 -26 L19 -35 L27 -34 L30 -29.5 L22 -27 L15 -18z"/><path d="M19 -35 l-1.6 -9 l4 7z M22.5 -35 l2 -8.4 l2.2 8z"/><path d="M-11 -30 Q0 -37 10 -30 L11 -18 Q0 -14 -12 -18z"/><rect x="-9" y="-38" width="18" height="6" rx="3"/><ellipse cx="-13" cy="-22" rx="3.4" ry="5"/></g>`;
  e+=`<path d="M-8 -38 H8 M10 -30 L11 -19 M27 -34 L30 -29.5" stroke="${sun}" stroke-opacity=".75" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M-4 -31 v12 M3 -31 v12" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/></g>`;
  let y=`<g transform="translate(${yx} ${yy}) scale(${k})"><path d="M12 -57 L13.5 0" stroke="${I}" stroke-width="1.7" stroke-linecap="round"/><path d="M-3 -9 L-6 -1 L-1 -1 M4 -9 L7 -1 L12 -1" stroke="${I}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  y+=`<g fill="${I}"><path d="M-4 -48 Q-15 -30 -16 -10 L-7 -8 L-6 -5 L8 -5 L8.5 -10 Q10.5 -29 5 -48z"/><circle cx="0.6" cy="-52.6" r="5"/><ellipse cx="-9" cy="-27" rx="4.6" ry="6"/></g>`;
  y+=`<path d="M3 -42 L12 -33 M-5 -41 L-11 -31" stroke="${I}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  y+=`<path d="M-5.6 -55 Q-10.5 -50 -9 -43" stroke="${sun}" stroke-opacity=".8" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M5.4 -47 Q10 -29 8.2 -9" stroke="${sun}" stroke-opacity=".85" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="0.4" cy="-57.4" rx="7" ry="4.4" fill="${sun}" opacity=".92"/><path d="M-6 -57 Q0 -55.4 6.6 -58 M-5 -59.6 Q0 -58 5.4 -60.4" stroke="${I}" stroke-opacity=".45" stroke-width=".8" fill="none"/><path d="M-4 -46 Q-2 -30 -7 -9" stroke="${sun}" stroke-opacity=".22" stroke-width="1" fill="none"/></g>`;
  // yular
  s+=`<path d="M${N(ex+29*k)} ${N(ey-30*k)} Q${N((ex+yx)/2+10)} ${N(ey-24*k)} ${N(yx-11*k)} ${N(yy-31*k)}" stroke="${I}" stroke-width="1" fill="none"/>`+e+y;

  // yuvasından ayrılan kuş: kentten doğuya uçan tek kuş; denizde martılar
  s+=`<path d="M396 150 q8 -9 15 -1 q8 -6 17 2" stroke="${I}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  for(const [x,yq] of [[60,168],[82,160],[300,180]])s+=`<path d="M${x} ${yq} q4 -4 7 0 q4 -3 8 1" stroke="${I}" stroke-width="1.1" fill="none" opacity=".6"/>`;
  // ön planda sol köşe: koyu tümsek, cüce palmiye yelpazeleri ve taşlar (derinlik)
  s+=`<path d="M0 346 Q56 328 122 344 Q172 356 206 392 L0 392z" fill="${I}" opacity=".88"/><path d="M0 346 Q56 328 122 344" stroke="${sun}" stroke-opacity=".2" stroke-width="1.2" fill="none"/>`;
  let ot="";for(const [x,yq,L0] of [[46,338,22],[104,344,16],[16,346,14]])for(let i=0;i<9;i++){const a=-1.3+i*.32+r()*.1,L=L0*(.75+r()*.4);ot+=`M${x} ${yq} q${N(Math.sin(a)*L*.4)} ${N(-L*.6)} ${N(Math.sin(a)*L)} ${N(-Math.cos(a)*L)}`}
  s+=`<path d="${ot}" stroke="${I}" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="160" cy="357" rx="10" ry="4" fill="${I}" opacity=".85"/><ellipse cx="236" cy="352" rx="5" ry="2" fill="${I}" opacity=".5"/>`;
  return s;
},
"jesse-owens-berlin-1936":(P,r)=>{
  /* Berlin Olimpiyat Stadyumu, Ağustos 1936, gündüz: iki katlı dev oval tribünler ağzına kadar dolu; dipte iki kuleli Maraton Kapısı, ardında çan kulesi.
     Önde uzun atlama: tahtadan sıçramış, kum havuzunun üstünde havada süzülen tek yüzsüz atlet (beyaz atlet ve şort), arkasında cüruf tozu; kenarda beyaz ceketli hakemler.
     Hiçbir bayrak simgesi, arma, halka, yazı yok (yalnız düz flamalar). Kırpma: atlet ve hakemler x<320; sağ alt yalnız düz çim. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, L=(a,b,t)=>a+(b-a)*t;
  let s=`<defs><radialGradient id="${uid}jg"><stop offset="0" stop-color="${sun}" stop-opacity=".8"/><stop offset=".4" stop-color="${sun}" stop-opacity=".28"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}jz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".08"/><stop offset="1" stop-color="${sun}" stop-opacity=".62"/></linearGradient>`;
  s+=`<linearGradient id="${uid}jt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".12"/><stop offset="1" stop-color="${sun}" stop-opacity=".42"/></linearGradient>`;
  s+=`<linearGradient id="${uid}jc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset="1" stop-color="${I}" stop-opacity=".42"/></linearGradient></defs>`;
  // gündüz göğü (yıldızları örter), yaz güneşi ve ince bulutlar
  s+=`<rect width="800" height="240" fill="${s2}"/><rect width="800" height="240" fill="url(#${uid}jz)"/>`;
  s+=`<circle cx="704" cy="66" r="210" fill="url(#${uid}jg)"/><circle cx="704" cy="66" r="21" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w] of [[300,40,190],[452,84,150],[130,22,120],[560,26,90],[380,118,120]])s+=`<rect x="${x}" y="${y}" width="${w}" height="6" rx="3" fill="#fff" opacity=".26"/><rect x="${x+w*.25}" y="${y+8}" width="${w*.5}" height="3.4" rx="1.7" fill="#fff" opacity=".16"/>`;
  // kapının ardı: ağaç hattı ve uzakta ince çan kulesi
  s+=`<path d="M560 214 L560 196 Q574 186 588 192 Q600 184 614 191 Q628 185 642 196 L642 214z" fill="${f1}" opacity=".6"/>`;
  s+=`<rect x="597" y="112" width="7" height="90" fill="${f1}" opacity=".75"/><rect x="595.6" y="124" width="9.8" height="2" fill="${f1}" opacity=".75"/><rect x="598.6" y="115" width="3.8" height="7" fill="${sun}" opacity=".5"/>`;
  // zemin: çim orta saha (biçme şeritleri), tribün dibinde koyu cüruf pist ve kulvar çizgileri
  s+=`<rect y="206" width="800" height="194" fill="${s2}"/><rect y="206" width="800" height="194" fill="url(#${uid}jc)"/>`;
  for(let i=0;i<7;i++){const y=228+i*i*3.4+i*6;s+=`<rect y="${N(y)}" width="800" height="${N(5+i*3.6)}" fill="${sun}" opacity=".06"/>`}
  s+=`<path d="M0 272 L560 212 L640 213 L800 236 L800 266 L640 222 L560 221 L0 314z" fill="${f2}"/>`;
  for(const t of [.25,.5,.75,1])s+=`<path d="M0 ${N(L(272,314,t))} L560 ${N(L(212,221,t))} L640 ${N(L(213,222,t))} L800 ${N(L(236,266,t))}" fill="none" stroke="${sun}" stroke-opacity="${t==1?.6:.3}" stroke-width="${t==1?1.6:1}"/>`;
  // Maraton Kapısı: basamaklar, iki köşeli kule, basamak başında ateş çanağı
  s+=`<path d="M566 213 L572 198 L630 198 L636 213z" fill="${f1}"/><path d="M569 208 L633 208 M571 203 L631 203 M572 198 L630 198" stroke="${sun}" stroke-opacity=".45" stroke-width="1"/>`;
  s+=`<path d="M601 198 L597 186 L605 186z M594 184 Q601 190 608 184z" fill="${I}"/><path d="M598 184 Q597 178 601 173 Q605 179 604 184z" fill="${sun}"/><circle cx="601" cy="178" r="9" fill="url(#${uid}jg)"/>`;
  for(const x of [548,634])s+=`<rect x="${x}" y="130" width="18" height="84" fill="${f2}"/><rect x="${x}" y="130" width="6" height="84" fill="${sun}" opacity=".3"/><rect x="${x-1.5}" y="128" width="21" height="3.4" fill="${I}"/><rect x="${x+8}" y="140" width="2.4" height="60" fill="${I}" opacity=".45"/>`;
  // --- tribün katı: sıra sıra oturan kalabalık (koyu gövde + açık şapka/yüz noktası), merdiven aralıkları ---
  const kat=(x0,x1,ya,yb,yc,yd,n,isik)=>{
    const q=`M${x0} ${N(ya)} L${x1} ${N(yc)} L${x1} ${N(yd)} L${x0} ${N(yb)}z`;
    let g=`<path d="${q}" fill="${isik?f1:f2}"/>`;if(isik)g+=`<path d="${q}" fill="url(#${uid}jt)"/>`;
    const U=[0,.24,.45,.63,.78,.9,1];
    for(let i=0;i<n;i++){const t=(i+.6)/n;
      for(let j=0;j<6;j++){const u=U[j],v=U[j+1],m=(u+v)/2,k=L((yb-ya)/n,(yd-yc)/n,m),xa=L(x0,x1,u),xb=L(x0,x1,v),y1=L(L(ya,yb,t),L(yc,yd,t),u),y2=L(L(ya,yb,t),L(yc,yd,t),v),o=N(r()*k);
        g+=`<path d="M${N(xa)} ${N(y1)} L${N(xb)} ${N(y2)}" stroke="${I}" stroke-width="${N(k*.7)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*.88)}" stroke-dashoffset="${o}"${isik?"":` opacity=".8"`}/>`;
        g+=`<path d="M${N(xa)} ${N(y1-k*.42)} L${N(xb)} ${N(y2-k*.42)}" stroke="${r()<.3?"#fff":sun}" stroke-width="${N(k*.36)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*(r()<.5?.88:1.76))}" stroke-dashoffset="${o}" opacity="${isik?.85:.36}"/>`}}
    for(const u of [.13,.36,.55,.71,.84,.94])g+=`<path d="M${N(L(x0,x1,u))} ${N(L(ya,yc,u))} L${N(L(x0,x1,u))} ${N(L(yb,yd,u))}" stroke="${isik?sun:f1}" stroke-opacity=".5" stroke-width="${N(3*(1-u)+.8)}"/>`;
    return g};
  // iki katlı oval: üst kat, ara gezinti yolu, alt kat; üst kenarda düz flamalı direkler
  const trib=(x0,x1,ya,yb,yc,yd,isik)=>{const a=.47,b=.53,d=x1>x0?1:-1;
    let g=`<path d="M${x0} ${ya} L${x1} ${yc} L${x1} ${yd} L${x0} ${yb}z" fill="${isik?f2:I}"/>`+kat(x0,x1,ya,L(ya,yb,a),yc,L(yc,yd,a),isik?8:5,isik)+kat(x0,x1,L(ya,yb,b),yb,L(yc,yd,b),yd,isik?8:5,isik);
    g+=`<path d="M${x0} ${N(L(ya,yb,b))} L${x1} ${N(L(yc,yd,b))}" stroke="${sun}" stroke-opacity="${isik?.6:.3}" stroke-width="1.4"/>`;
    g+=`<path d="M${x0} ${ya-3} L${x1} ${yc-1}" stroke="${sun}" stroke-opacity="${isik?.95:.45}" stroke-width="${isik?4:2.6}"/><path d="M${x0} ${yb} L${x1} ${yd}" stroke="${isik?sun:I}" stroke-opacity=".7" stroke-width="${isik?2.6:2}"/>`;
    for(const u of [.05,.2,.34,.47,.59,.7,.8,.89]){const x=L(x0,x1,u),y=L(ya,yc,u)-3,k=1-u*.74;
      g+=`<rect x="${N(x-.8*k)}" y="${N(y-30*k)}" width="${N(1.6*k)}" height="${N(30*k)}" fill="${I}"/><path d="M${N(x+d*k)} ${N(y-29.6*k)} q${N(d*7*k)} ${N(-2*k)} ${N(d*15*k)} ${N(1.4*k)} l0 ${N(8*k)} q${N(-d*8*k)} ${N(-3*k)} ${N(-d*15*k)} ${N(-1*k)}z" fill="${isik?"#fff":sun}" opacity="${isik?.8:.55}"/>`}
    return g};
  s+=trib(800,652,116,236,152,214,0)+trib(0,548,58,272,152,212,1);
  // --- uzun atlama: cüruf koşu yolu, beyaz sıçrama tahtası, kum havuzu ---
  s+=`<path d="M0 326 L132 324 L130 341 L0 345z" fill="${f2}"/><path d="M0 326 L132 324 M0 345 L130 341" stroke="${sun}" stroke-opacity=".45" stroke-width="1.2" fill="none"/>`;
  s+=`<path d="M146 321 L362 319 L372 344 L140 347z" fill="${f1}"/><path d="M146 321 L362 319 L372 344 L140 347z" fill="${sun}" opacity=".58"/><path d="M146 321 L362 319 L372 344 L140 347z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-linejoin="round"/>`;
  for(let i=0;i<26;i++)s+=`<rect x="${N(152+r()*200)}" y="${N(323+r()*20)}" width="${N(5+r()*12)}" height="1.2" rx=".6" fill="${r()<.5?I:"#fff"}" opacity="${r()<.5?.16:.4}"/>`;
  s+=`<path d="M132 324 L139.6 323.8 L137.6 341 L130 341z" fill="#fff" opacity=".95"/>`;
  // karşı kenarda ayakta hakem (beyaz ceket, şapka), elinde ölçü çubuğu
  s+=`<g transform="translate(304 317) scale(.62)"><ellipse cx="3" cy="0" rx="13" ry="2.6" fill="${I}" opacity=".35"/><path d="M-5 0 L-4 -22 L5 -22 L6 0z" fill="${I}"/><path d="M-6.4 -20 L-5 -42 Q0 -46 5.6 -42 L7 -20z" fill="#fff" opacity=".92"/><circle cy="-50" r="5" fill="${I}"/><path d="M-8 -53 L8 -53 M-4.6 -56 L4.6 -56" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M6 -38 L15 -28 M15 -44 L15 0" stroke="${I}" stroke-width="2.2" stroke-linecap="round"/></g>`;
  // sıçrama anının tozu ve atletin ardındaki ışık pusu
  for(let i=0;i<9;i++)s+=`<ellipse cx="${N(140+i*5.6+r()*7)}" cy="${N(318-i*4.6-r()*6)}" rx="${N(6+i*2.6)}" ry="${N(3.6+i*1.5)}" fill="#fff" opacity="${(.36-i*.034).toFixed(2)}"/>`;
  for(let i=0;i<14;i++)s+=`<circle cx="${N(138+r()*44)}" cy="${N(322-r()*34)}" r="${N(.7+r()*.9)}" fill="${r()<.5?I:sun}" opacity=".7"/>`;
  s+=`<ellipse cx="250" cy="222" rx="128" ry="92" fill="url(#${uid}jg)"/><ellipse cx="252" cy="214" rx="74" ry="60" fill="url(#${uid}jg)" opacity=".8"/>`;
  // --- atlet: yüzsüz siluet, havada "asılı" duruş; kollar yukarıda, öndeki bacak ileride; kumda gölgesi ---
  s+=`<ellipse cx="262" cy="335" rx="34" ry="4.6" fill="${I}" opacity=".34"/>`;
  const uz=[["M6 -33 L-7 -43 L-12 -58",5.6],["M-2 0 L-15 16 L-35 11 L-41 14",5.8],["M-2 0 L-15 16",8],["M1 -2 L8 -34",15],["M1 0 L25 -5 L40 12 L47 9.6",6],["M1 0 L25 -5",8.4],["M9 -33 L23 -43 L32 -58",5.8],["M10 -38 L11.6 -43",5.4],["M13.6 -49 l0 0",14.8]];
  s+=`<g transform="translate(244 254) scale(1.55) rotate(-6)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  for(const [d,w] of uz)s+=`<path d="${d}" stroke="${sun}" stroke-width="${w+2.6}" opacity=".85"/>`;
  for(const [d,w] of uz)s+=`<path d="${d}" stroke="${I}" stroke-width="${w}"/>`;
  s+=`<path d="M1.6 -4 L7.6 -31" stroke="#fff" stroke-width="11.6"/><path d="M-3 2 L-9 9 M-1 1 L3 1 M3 0 L14 -2.6" stroke="#fff" stroke-width="10.6"/><path d="M11 -30 L6 -8" stroke="${sun}" stroke-opacity=".6" stroke-width="2"/></g>`;
  // ön plan (sol alt): tabureye oturmuş iki hakem, sırtları dönük; beyaz ceket ve hasır şapka
  for(const [x,k] of [[44,1.1],[104,.96]])s+=`<g transform="translate(${x} 384) scale(${k})"><path d="M-13 0 L-10 -18 L11 -18 L14 0z" fill="${I}"/><path d="M-12 -16 Q-13 -40 -6 -45 Q0 -48 7 -45 Q14 -40 13 -16z" fill="#fff" opacity=".9"/><path d="M0 -44 L0 -18" stroke="${I}" stroke-opacity=".3" stroke-width="1"/><circle cy="-53" r="6.4" fill="${I}"/><ellipse cy="-57" rx="11.4" ry="2.6" fill="${sun}"/><rect x="-5.6" y="-63" width="11.2" height="6" rx="1.4" fill="${sun}"/><rect x="-5.6" y="-59.4" width="11.2" height="1.8" fill="${I}"/></g>`;
  return s;
},
"kirkpinar-yagli-gures-1361":(P,r)=>{
  // Edirne yakını, yaz günü, Kırkpınar çayırı: ortada tepeden tırnağa yağlı, kıspetli iki yüzsüz pehlivan kapışmış (ense-kıspet tutuşu);
  // solda efsanedeki incir ağacı ve dibinden fışkıran pınar, altında davulcu ile zurnacı; arkada çimene oturmuş kalabalık, kavak-söğüt sırası,
  // çayırda parlayan pınar gözleri. Kırpma: pehlivanlar ve çalgıcılar sol/orta, y<300; sağ alt yalnız güneşli çimen ve uzun gölge.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}kg"><stop offset="0" stop-color="${sun}" stop-opacity=".8"/><stop offset=".4" stop-color="${sun}" stop-opacity=".28"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}kz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".45" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<g id="${uid}ky">`;for(const a of [-76,-38,0,38,76])s+=`<ellipse rx="2.7" ry="${a?6.4:7.6}" cy="${a?-6.4:-7.6}" transform="rotate(${a})"/>`;s+=`</g></defs>`;
  // gündüz göğü (yıldızları örter), güneş, ince bulutlar
  s+=`<rect width="800" height="232" fill="${s2}"/><rect width="800" height="232" fill="url(#${uid}kz)" transform="matrix(1 0 0 -1 0 232)"/>`;
  s+=`<circle cx="628" cy="96" r="220" fill="url(#${uid}kg)"/><circle cx="628" cy="96" r="23" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w] of [[236,74,150],[420,118,120],[690,150,130],[300,150,90]])s+=`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#fff" opacity=".2"/><rect x="${x+w*.25}" y="${y+7}" width="${w*.5}" height="3" rx="1.5" fill="#fff" opacity=".13"/>`;
  // uzak sırt ve nehir boyu ağaç sırası: sivri kavaklar, salkım söğütler
  s+=`<path d="M0 214 Q120 186 260 200 Q400 180 540 198 Q680 184 800 196 L800 232 L0 232z" fill="${f1}" opacity=".6"/>`;
  for(let i=0;i<30;i++){const x=150+i*22+r()*12,b=226+r()*3;
    if(i%3==1){const w=14+r()*8,h=26+r()*10;s+=`<path d="M${N(x)} ${N(b)} l0 ${N(-h*.6)}" stroke="${I}" stroke-width="2"/><ellipse cx="${N(x)}" cy="${N(b-h*.72)}" rx="${N(w)}" ry="${N(h*.42)}" fill="${f2}"/>`;
      for(let j=-2;j<3;j++)s+=`<path d="M${N(x+j*w*.42)} ${N(b-h*.8)} q${N(j*2.4)} ${N(h*.4)} ${N(j*1.2)} ${N(h*.74)}" stroke="${f2}" stroke-width="${N(w*.34)}" stroke-linecap="round" fill="none"/>`;
      s+=`<path d="M${N(x+w*.2)} ${N(b-h*1.1)} q${N(w*.7)} ${N(h*.14)} ${N(w*.86)} ${N(h*.5)}" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4" fill="none"/>`}
    else{const h=40+r()*30,w=4.4+r()*2.4;s+=`<ellipse cx="${N(x)}" cy="${N(b-h/2)}" rx="${N(w)}" ry="${N(h/2)}" fill="${i%2?f2:I}" opacity="${i%2?1:.8}"/><path d="M${N(x+w*.5)} ${N(b-h*.9)} l${N(w*.3)} ${N(h*.6)}" stroke="${sun}" stroke-opacity=".28" stroke-width="1.2"/>`}}
  // çayır: güneşli çimen, arkada nehir parıltısı
  s+=`<rect y="226" width="800" height="174" fill="${f1}"/><rect y="226" width="800" height="174" fill="url(#${uid}kz)"/>`;
  s+=`<path d="M330 229 L800 229" stroke="${sun}" stroke-opacity=".55" stroke-width="2.2"/><path d="M420 232.5 L720 232.5" stroke="#fff" stroke-opacity=".3" stroke-width="1" stroke-dasharray="26 14"/>`;
  // çimene oturmuş seyirci halkası (koyu gövde + açık başlık), aralarda ayakta duranlar
  for(let j=0;j<4;j++){const y=239+j*7,k=5+j*1.6,x0=j<2?96:(j==2?150:210),x1=j<2?800:(j==2?640:330),o=N(r()*k);
    s+=`<path d="M${x0} ${N(y)} L${x1} ${N(y)}" stroke="${I}" stroke-width="${N(k)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*1.2)}" stroke-dashoffset="${o}"/>`;
    s+=`<path d="M${x0} ${N(y-k*.62)} L${x1} ${N(y-k*.62)}" stroke="${sun}" stroke-width="${N(k*.5)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*(j%2?2.4:1.2))}" stroke-dashoffset="${o}" opacity=".85"/>`}
  for(let i=0;i<15;i++){const x=110+r()*680,q=.8+r()*.3;s+=`<g transform="translate(${N(x)} 243) scale(${N(q)})" fill="${I}"><path d="M-3 0 L-2.6 -13 Q0 -16 2.6 -13 L3 0z"/><circle cy="-17.4" r="2.5"/><ellipse cy="-19.6" rx="3" ry="1.5" fill="${i%3?sun:"#fff"}" opacity=".9"/></g>`}
  // çayırda parlayan pınar gözleri ("kırk pınar") ve incirin dibinden gelen su
  for(let i=0;i<9;i++){const x=400+i*44+r()*20,y=262+(i%3)*3+r()*2;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(7+r()*6)}" ry="1.5" fill="${sun}" opacity=".6"/><ellipse cx="${N(x-1)}" cy="${N(y-.3)}" rx="2.4" ry=".6" fill="#fff" opacity=".8"/>`}
  s+=`<path d="M74 306 Q110 316 104 334 Q98 352 150 362 Q200 372 190 400 L128 400 Q150 376 104 366 Q58 356 66 334 Q70 320 52 312z" fill="${sun}" opacity=".62"/>`;
  s+=`<path d="M82 311 Q100 318 96 332 M110 358 Q150 366 160 384" stroke="#fff" stroke-opacity=".7" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="68" cy="306" rx="22" ry="5.4" fill="${sun}" opacity=".8"/><ellipse cx="64" cy="305" rx="9" ry="2" fill="#fff" opacity=".8"/>`;
  for(const [x,y,w] of [[40,309,12],[92,303,9],[60,298,8]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${N(w*.45)}" fill="${I}" opacity=".85"/>`;
  // sağda uzun, sakin ağaç gölgeleri ve seyrek ot
  s+=`<path d="M800 300 L470 318 L800 332z M800 352 L560 362 L800 374z" fill="${I}" opacity=".12"/>`;
  for(let i=0;i<26;i++){const x=300+r()*500,y=286+r()*96;s+=`<path d="M${N(x)} ${N(y)} l-2 -5 M${N(x+2)} ${N(y)} l1 -6" stroke="${f2}" stroke-width="1" opacity=".55"/>`}
  // --- incir ağacı (efsane: iki kardeş incir dibine gömülür): eğri gövde, geniş loplu yapraklar ---
  s+=`<path d="M16 384 Q34 330 30 290 Q22 250 44 208 L58 212 Q46 252 54 290 Q60 330 76 384z" fill="${I}"/><path d="M44 250 Q84 222 118 184 M40 228 Q20 190 6 172 M52 212 Q70 170 62 128 M96 204 Q150 196 186 168" stroke="${I}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M52 380 Q62 330 56 292" stroke="${sun}" stroke-opacity=".3" stroke-width="2" fill="none"/>`;
  for(const [x,y,w] of [[40,120,70],[120,136,62],[-4,170,50],[180,156,40],[86,176,44],[150,104,44]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${N(w*.62)}" fill="${f2}"/>`;
  for(let i=0;i<46;i++){const a=r()*6.28,d=.5+r()*.62,c=[[40,120,70],[120,136,62],[180,156,40],[150,104,44],[86,176,44]][i%5],x=c[0]+Math.cos(a)*c[2]*d,y=c[1]+Math.sin(a)*c[2]*.62*d;
    s+=`<use href="#${uid}ky" transform="translate(${N(x)} ${N(y)}) rotate(${N(Math.cos(a)*70+r()*40-20+(Math.sin(a)>0?180:0))}) scale(${N(1.1+r()*.7)})" fill="${i%5==0?sun:(i%5==1?I:f1)}" opacity="${i%5==0?.5:(i%5==1?.9:1)}"/>`}
  for(let i=0;i<7;i++)s+=`<ellipse cx="${N(60+r()*130)}" cy="${N(150+r()*40)}" rx="3" ry="3.8" fill="${I}"/>`;
  // --- çalgıcılar: davulcu (omuz askılı büyük davul, tokmak havada) ve zurnacı; şalvar, yelek, sarık ---
  const adam=(x,y,q,ic)=>`<g transform="translate(${x} ${y}) scale(${q})" fill="${I}" stroke-linecap="round"><ellipse cx="-12" cy="1" rx="26" ry="4" opacity=".3"/><path d="M-9 0 L-11 -24 Q-13 -40 -7 -46 L7 -46 Q13 -40 10 -24 L8 0 L1 0 L0 -22 L-2 0z"/><path d="M-8 -44 Q-10 -62 -6 -72 L6 -72 Q10 -62 8 -44z"/><path d="M-5 -70 L-3 -46 M5 -70 L3 -46" stroke="${sun}" stroke-opacity=".5" stroke-width="1.6"/><path d="M-8 -46 L8 -46" stroke="${sun}" stroke-width="2.4" opacity=".8"/><circle cy="-79" r="6"/><ellipse cy="-84" rx="7.6" ry="4.4" fill="${sun}"/><path d="M-9 0 l-5 0 M8 0 l6 0" stroke="${I}" stroke-width="3"/>${ic}</g>`;
  s+=adam(150,281,.84,`<path d="M-6 -70 L24 -44" stroke="${sun}" stroke-width="2" opacity=".7"/><ellipse cx="20" cy="-44" rx="9" ry="20" fill="${I}"/><ellipse cx="24" cy="-44" rx="8" ry="19" fill="${sun}"/><ellipse cx="24" cy="-44" rx="5.6" ry="15" fill="none" stroke="${I}" stroke-opacity=".35" stroke-width="1"/><path d="M5 -68 L20 -78 L30 -92" stroke="${I}" stroke-width="5" fill="none"/><path d="M30 -92 L37 -72" stroke="${I}" stroke-width="2.2"/><circle cx="37.6" cy="-71" r="3.2"/><path d="M-5 -66 L6 -52 L16 -30" stroke="${I}" stroke-width="4.6" fill="none"/>`);
  s+=adam(204,277,.8,`<path d="M4 -68 L16 -66 L24 -72 M-4 -66 L10 -60 L22 -68" stroke="${I}" stroke-width="4.6" fill="none"/><path d="M6 -78 L36 -62" stroke="${I}" stroke-width="3"/><path d="M30 -67 L44 -64 L40 -52z" fill="${sun}" stroke="${I}" stroke-width="1"/>`);
  // --- yağ kazanı ve ibrik (pehlivanların arkasında, küçük) ---
  s+=`<ellipse cx="412" cy="263" rx="15" ry="3" fill="${I}" opacity=".3"/><path d="M398 250 Q398 263 412 263 Q426 263 426 250z" fill="${I}"/><ellipse cx="412" cy="250" rx="14" ry="3.4" fill="${sun}" opacity=".85"/><path d="M436 263 q-5 -7 0 -12 l0 -4 l5 0 l0 4 q5 5 0 12z M441 254 q7 -1 8 -8" fill="${I}" stroke="${I}" stroke-width="1.6"/>`;
  // --- iki pehlivan: yağdan parlayan çıplak gövde (açık), diz altına inen koyu kıspet; başlar omuzda, eller ensede ve kıspet belinde ---
  const KX=318,KY=302,k=1.22;
  s+=`<ellipse cx="${KX-6}" cy="${KY+3}" rx="92" ry="9" fill="${I}" opacity=".3"/><path d="M${KX-40} ${KY+2} L${KX-150} ${KY+34} L${KX-60} ${KY+34} L${KX+50} ${KY+4}z" fill="${I}" opacity=".2"/>`;
  const uz=(d,w,c,o)=>`<path d="${d}" stroke="${I}" stroke-width="${w+3}"/><path d="${d}" stroke="${c||sun}" stroke-width="${w}"${o?` opacity="${o}"`:""}/>`;
  const kis=(d,w)=>`<path d="${d}" stroke="${I}" stroke-width="${w}"/>`;
  s+=`<g transform="translate(${KX} ${KY}) scale(${k})" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  // uzak bacaklar (iç tarafta) ve soldakinin uzak kolu
  s+=uz("M-36 -50 L-18 -28 L-20 -3 L-13 -1",8,sun,.78)+kis("M-37 -51 L-18 -28 L-18.6 -23",12.6);
  s+=uz("M38 -46 L20 -26 L24 -3 L17 -1",8,sun,.78)+kis("M39 -47 L20 -26 L21 -21",12.6);
  s+=uz("M-6 -78 L6 -58 L24 -46",6.6,sun,.78);
  // sağdaki pehlivan: gövde, kıspet beli, rakibin koltuğu altındaki baş
  s+=uz("M42 -50 L15 -77",17.6)+`<path d="M43 -58 L24 -78" stroke="#fff" stroke-opacity=".8" stroke-width="2.8"/><path d="M47 -44 L38 -52" stroke="${I}" stroke-width="20"/>`;
  s+=`<circle cx="-3" cy="-68" r="8.6" fill="${I}" stroke="none"/><circle cx="-2.6" cy="-67.4" r="6.6" fill="${sun}" stroke="none"/><path d="M-9 -70 Q-6 -78 3 -74" stroke="${I}" stroke-width="3.6"/>`;
  // soldaki pehlivan: gövde, kıspet beli; sağdakinin uzak eli sırtında
  s+=uz("M-40 -54 L-9 -85",18.4)+`<path d="M-40 -63 L-17 -88" stroke="#fff" stroke-opacity=".85" stroke-width="3"/><path d="M-45 -47 L-35 -57" stroke="${I}" stroke-width="21"/>`;
  s+=uz("M12 -82 L-12 -92 L-26 -78",6.6,sun,.8);
  s+=`<circle cx="7" cy="-94" r="8.8" fill="${I}" stroke="none"/><circle cx="6.4" cy="-93.4" r="6.8" fill="${sun}" stroke="none"/><path d="M0 -97 Q6 -104 13 -98" stroke="${I}" stroke-width="3.6"/>`;
  // yakın bacaklar: diz altına inen kıspet, çıplak baldır, yalın ayak
  s+=uz("M-47 -47 L-60 -25 L-76 -3 L-69 -1",8.6)+kis("M-46 -49 L-60 -25 L-64 -20",14)+`<path d="M-50 -44 L-60 -28" stroke="${sun}" stroke-opacity=".35" stroke-width="1.8"/><path d="M-61 -18 L-67 -22" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6"/>`;
  s+=uz("M49 -43 L62 -23 L73 -3 L66 -1",8.6)+kis("M48 -45 L62 -23 L65 -18",14)+`<path d="M53 -40 L63 -25" stroke="${sun}" stroke-opacity=".35" stroke-width="1.8"/><path d="M62 -16 L68 -20" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6"/>`;
  // yakın kollar: soldakinin kolu rakibin ensesinde/sırtında, sağdakinin eli rakibin kıspet belinde
  s+=uz("M-7 -83 L15 -71 L31 -61",8)+`<path d="M-3 -84 L13 -75" stroke="#fff" stroke-opacity=".75" stroke-width="1.8"/>`;
  s+=uz("M17 -73 L3 -51 L-25 -47",8)+`<path d="M14 -66 L4 -53" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/></g>`;
  // ön planda (sol alt) oturan seyirciler: sırtları bize dönük koyu siluetler; çimen tutamları
  for(const [x,q] of [[196,1],[246,1.12],[300,.94]])s+=`<g transform="translate(${x} 386) scale(${q})" fill="${I}"><path d="M-17 2 Q-18 -20 -9 -27 L9 -27 Q18 -20 17 2z"/><circle cy="-34" r="7.4"/><ellipse cy="-38.6" rx="9" ry="5" fill="${f2}"/><path d="M-9 -26 Q0 -22 9 -26" stroke="${sun}" stroke-opacity=".35" stroke-width="1.4" fill="none"/></g>`;
  let ot="";for(let i=0;i<22;i++){const x=6+r()*160+(i%2)*330,y=384-r()*6;ot+=`M${N(x)} ${N(y)} q${N(r()*6-3)} -7 ${N(r()*10-5)} ${N(-10-r()*8)}`}
  s+=`<path d="${ot}" stroke="${I}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>`;
  return s;
},
"londranin-buyuk-kokusu-1858":(P,r)=>{
  // Büyük Koku, Haziran 1858: puslu sıcak güneş altında Thames; karşı kıyıda yeni Parlamento (iskeleli büyük kule, rakamsız saat kulesi, perdeli pencereler),
  // çekilmiş suyun bıraktığı kara çamur, çarkı suyu köpürten yolcu vapuru, kürekli kayık, nehirden yükselen dalgalı koku buharları;
  // sol önde rıhtımda mendilini burnuna bastıran yüzsüz iki figür. Sağ alt köşe yıl yazısı için boş: yalnız bulanık su.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}lg"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".35" stop-color="${sun}" stop-opacity=".28"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset=".3" stop-color="${f1}"/><stop offset=".75" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}lp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset="1" stop-color="${sun}" stop-opacity=".34"/></linearGradient></defs>`;
  // puslu gündüz göğü (yıldızları örter), bunaltıcı güneş ve önünden geçen pus şeritleri
  s+=`<rect width="800" height="270" fill="url(#${uid})"/><circle cx="262" cy="104" r="240" fill="url(#${uid}lg)"/><circle cx="262" cy="104" r="31" fill="${sun}" opacity=".9"/>`;
  for(const [x,y,w,h,o] of [[150,92,250,7,.5],[60,118,330,9,.4],[420,70,300,10,.3],[520,128,320,12,.32],[-30,60,240,10,.3],[300,150,380,8,.25]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${f1}" opacity="${o}"/>`;
  // uzak kıyı: çatılar ve tüten fabrika bacaları (köprünün ardında)
  let uz=`M400 262 L400 236`;for(let x=400;x<800;){const w=10+r()*22,y=228+r()*12;uz+=` L${N(x)} ${N(y)} L${N(x+w)} ${N(y)}`;x+=w}
  s+=`<path d="${uz} L800 262z" fill="${f1}" opacity=".55"/>`;
  for(const [x,h] of [[468,34],[556,42],[640,30],[722,38]]){s+=`<rect x="${x}" y="${232-h}" width="3.4" height="${h}" fill="${f1}" opacity=".6"/>`;
    for(let i=0;i<4;i++)s+=`<ellipse cx="${N(x+6+i*13)}" cy="${N(230-h-i*5)}" rx="${7+i*4}" ry="${3+i*1.6}" fill="${f1}" opacity="${(.4-i*.08).toFixed(2)}"/>`}

  // --- Parlamento binası (karşı kıyı, pusun içinde siluet) ---
  let pb=`<g fill="${f2}">`, kn="";
  for(let x=44;x<=398;x+=11.8){const t=Math.round((x-44)/11.8)%5==0;kn+=`M${N(x-2)} 224 L${N(x-2)} ${t?206:214} L${N(x)} ${t?198:209} L${N(x+2)} ${t?206:214} L${N(x+2)} 224z`}
  pb+=`<rect x="40" y="220" width="364" height="44"/><path d="${kn}"/><path d="M40 222 L52 208 L392 208 L404 222z" opacity=".9"/>`;
  // büyük kule (solda): köşe kuleleri; tepesi henüz iskeleli
  pb+=`<rect x="60" y="138" width="46" height="126"/>`;
  for(const x of [58,73,93,108])pb+=`<path d="M${x-3.5} 146 L${x-3.5} 126 L${x} 114 L${x+3.5} 126 L${x+3.5} 146z"/>`;
  // orta fener kulesi (ince sivri külah) ve yan kuleler
  pb+=`<path d="M224 222 L227 196 L232 190 L236 150 L240 190 L245 196 L248 222z"/><path d="M150 222 L152 192 L156 178 L160 192 L162 222z"/><path d="M318 222 L320 192 L324 178 L328 192 L330 222z"/>`;
  // saat kulesi (sağda): gövde, saat katı, kademeli çatı ve sade sivri tepe
  pb+=`<rect x="387" y="164" width="19" height="100"/><rect x="383.5" y="140" width="26" height="26"/><path d="M383.5 140 L388 127 L391 127 L391 120 L402 120 L402 127 L405 127 L409.5 140z"/><path d="M391 120 L396.5 98 L402 120z"/></g>`;
  // iskele ve vinç kolu (büyük kulenin tepesi)
  let isk="";for(let i=0;i<5;i++)isk+=`M${62+i*10.5} 138 L${62+i*10.5} 112`;
  pb+=`<path d="${isk} M60 130 L106 130 M60 120 L106 120 M62 112 L104 112 M84 112 L84 96 L112 104" stroke="${f2}" stroke-width="1.2" fill="none"/>`;
  // rakamsız saat kadranı (akrep ve yelkovan yalnız iki çizgi)
  pb+=`<circle cx="396.5" cy="153" r="8.6" fill="${sun}" opacity=".85"/><path d="M396.5 153 L396.5 147.5 M396.5 153 L400.6 155" stroke="${f2}" stroke-width="1.3" stroke-linecap="round"/>`;
  // pencereler: birçoğunda kireçli (soluk beyaz) perdeler asılı
  for(let x=47.4;x<396;x+=11.8){if(x>58&&x<108)continue;const p=r()<.62;
    pb+=`<rect x="${N(x)}" y="228" width="4.6" height="11" rx="2.3" fill="${p?"#fff":sun}" opacity="${p?".6":".28"}"/><rect x="${N(x)}" y="244" width="4.6" height="9" fill="${r()<.5?"#fff":sun}" opacity=".34"/>`}
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)pb+=`<rect x="${68+i*12.4}" y="${154+j*24}" width="5.4" height="15" rx="2.7" fill="${j>1&&r()<.6?"#fff":sun}" opacity="${j>1?".5":".24"}"/>`;
  for(let j=0;j<4;j++)pb+=`<rect x="393.6" y="${174+j*20}" width="5.8" height="11" rx="2.9" fill="${sun}" opacity=".26"/>`;
  s+=pb;
  // köprü: taş kemerler, lambalar, mendilli minik yayalar
  let kp=`M406 229 L800 229 L800 264`;for(let i=5;i>=0;i--)kp+=` L${466+i*66} 264 A27 23 0 0 0 ${412+i*66} 264`;
  s+=`<path d="${kp} L406 264z" fill="${f2}"/><path d="M406 229 L800 229" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/>`;
  for(let i=0;i<6;i++)s+=`<path d="M${439+i*66} 229 L${439+i*66} 216" stroke="${f2}" stroke-width="1.4"/><circle cx="${439+i*66}" cy="215" r="2.2" fill="${sun}" opacity=".7"/>`;
  for(const x of [418,427,452,460,481,497,522,531,560,588,597,628,655,690,731,770]){const k=.8+r()*.3;
    s+=`<path d="M${x} 229 L${x} ${N(229-7*k)}" stroke="${I}" stroke-width="${N(3*k)}" stroke-linecap="round"/><rect x="${N(x-1.6*k)}" y="${N(229-12.5*k)}" width="${N(3.2*k)}" height="${N(3*k)}" fill="${I}"/><circle cx="${N(x+1.4)}" cy="${N(229-7.6*k)}" r="1.1" fill="#fff" opacity=".85"/>`}
  // kıyı pusu: binanın eteğini yutan sıcak buğu
  s+=`<rect x="0" y="176" width="800" height="90" fill="url(#${uid}lp)"/>`;

  // --- nehir: bulanık su, güneşin kırık yansıması ---
  s+=`<rect y="262" width="800" height="124" fill="url(#${uid}lw)"/><ellipse cx="262" cy="300" rx="250" ry="52" fill="url(#${uid}lg)" opacity=".5"/>`;
  for(let i=0;i<11;i++){const t=i/10,w=(20+t*70)*(.6+r()*.5);s+=`<rect x="${N(262-w/2+(r()-.5)*26)}" y="${N(268+t*82)}" width="${N(w)}" height="${N(1.2+t*1.4)}" rx="1" fill="${sun}" opacity="${(.5-t*.25).toFixed(2)}"/>`}
  // çekilmiş suyun bıraktığı kara çamur şeridi
  let cm=`M0 268`;for(let x=0;x<=470;x+=26)cm+=` Q${x+13} ${N(259+r()*4)} ${x+26} ${N(264+r()*3)}`;
  s+=`<path d="${cm} L520 269 Q300 279 0 276z" fill="${I}" opacity=".8"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${N(20+r()*440)}" y="${N(267+r()*5)}" width="${N(8+r()*16)}" height="1" fill="${sun}" opacity=".3"/>`;
  // yüzeyde pislik lekeleri; sağ altta yalnız soluk dalga çizgileri
  for(let i=0;i<14;i++){const x=20+r()*520,y=284+r()*84;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(7+r()*15)}" ry="${N(1.2+r()*1.4)}" fill="${I}" opacity="${(.2+r()*.2).toFixed(2)}"/>`}
  for(let i=0;i<9;i++)s+=`<rect x="${N(430+r()*330)}" y="${N(282+i*11)}" width="${N(22+r()*40)}" height="1" rx=".5" fill="${sun}" opacity=".12"/>`;

  // --- buharlı yolcu vapuru: çarkı dipteki pisliği köpürtür ---
  s+=`<ellipse cx="388" cy="289" rx="70" ry="4.4" fill="${I}" opacity=".4"/>`;
  for(let i=0;i<6;i++)s+=`<ellipse cx="${N(369+i*18+r()*6)}" cy="${N(228-i*10)}" rx="${N(6+i*7)}" ry="${N(4+i*3.2)}" fill="${I}" opacity="${(.5-i*.075).toFixed(2)}"/>`;
  let vp=`<g transform="translate(388 287)"><g fill="${I}"><path d="M-64 0 L-58 -10 L50 -10 L66 -15 L59 0z"/><path d="M-17 -10 A17 17 0 0 1 17 -10z"/><path d="M-27 -10 L-26 -50 L-18 -50 L-17 -10z"/><rect x="-28" y="-53" width="12" height="3.4"/><rect x="22" y="-23" width="34" height="2"/><path d="M24 -22 L24 -10 M54 -22 L54 -10 M-56 -10 L-56 -27" stroke="${I}" stroke-width="1.2"/><path d="M-56 -27 L-46 -24.5 L-56 -22z"/></g>`;
  vp+=`<path d="M-54 -13 L-32 -13 M24 -13 L52 -13 M-10 -13 L-8 -13" stroke="${I}" stroke-width="4.4" stroke-linecap="round" stroke-dasharray="0 5.4"/>`;
  let ck="";for(let i=0;i<7;i++){const a=Math.PI*i/6;ck+=`M0 -10 L${N(-Math.cos(a)*14)} ${N(-10-Math.sin(a)*14)}`}
  vp+=`<path d="${ck} M-14 -10 A14 14 0 0 1 14 -10" stroke="${sun}" stroke-opacity=".55" stroke-width="1" fill="none"/><path d="M-58 -10 L50 -10 L66 -15" stroke="${sun}" stroke-opacity=".5" stroke-width="1" fill="none"/><path d="M-18.6 -49 L-17.6 -11" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/>`;
  for(let i=0;i<9;i++)vp+=`<ellipse cx="${N(-20-i*9+r()*5)}" cy="${N(-1+r()*3)}" rx="${N(7-i*.4)}" ry="${N(2.6-i*.16)}" fill="#fff" opacity="${(.6-i*.055).toFixed(2)}"/>`;
  s+=vp+`</g>`;
  // kürekli kayık (güneş yansımasının içinde): kayıkçı ve iki kürek
  s+=`<g transform="translate(246 322)"><ellipse cx="2" cy="3" rx="34" ry="3" fill="${I}" opacity=".4"/><g fill="${I}" stroke="${I}" stroke-linecap="round"><path d="M-28 -5 Q0 8 27 -1 L32 -7 L-30 -6z" stroke-width="1"/><path d="M-4 -5 L-2 -19 Q2 -23 6 -18 L5 -5z" stroke-width="1"/><circle cx="3" cy="-25" r="3.6"/><path d="M-2 -27.6 L8.4 -27.6" stroke-width="1.8"/><path d="M4 -16 L13 -11 M13 -11 L-13 5 M12 -10 L34 6" stroke-width="1.7" fill="none"/></g><path d="M-28 -6 L32 -7" stroke="${sun}" stroke-opacity=".6" stroke-width="1"/></g>`;

  // --- koku: nehirden kıvrıla kıvrıla yükselen buhar şeritleri ---
  const bh=(x,y,d,n,a,o,w)=>{let p=`M${N(x)} ${N(y)} q${N(a)} ${N(-d/2)} 0 ${N(-d)}`;for(let i=1;i<n;i++)p+=` t${N((r()-.5)*5)} ${N(-d)}`;return `<path d="${p}" stroke="${sun}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${o}"/>`};
  for(const [x,y,n,o] of [[36,300,5,.36],[118,286,6,.4],[166,304,4,.3],[204,278,6,.44],[292,290,5,.38],[330,274,5,.3],[474,276,4,.24],[520,290,3,.16],[590,272,3,.14],[676,274,3,.12]]){
    s+=bh(x,y,20+r()*5,n,8+r()*3,o,3)+bh(x+9,y-8,17+r()*4,n-1,-7,(o*.6).toFixed(2),1.5)}

  // --- sol önde rıhtım: gaz lambası, babalar ve mendilli iki figür ---
  s+=`<path d="M0 384 L0 352 Q110 344 214 358 Q282 368 306 384z" fill="${I}" opacity=".7"/>`;
  s+=`<path d="M0 384 L0 331 L176 337 L176 348 L196 349 L196 361 L216 362 L216 374 L236 375 L236 386 L0 386z" fill="${I}"/><path d="M0 331 L176 337 M176 348 L196 349 M196 361 L216 362" stroke="${sun}" stroke-opacity=".35" stroke-width="1.2" fill="none"/>`;
  s+=`<g fill="${I}"><path d="M150 337 L151.4 258 L154.6 258 L156 337z"/><path d="M146 258 L148.6 244 L157.4 244 L160 258z"/><path d="M147.6 244 L153 238 L158.4 244z"/><rect x="147" y="330" width="12" height="7"/><rect x="18" y="318" width="9" height="15" rx="2"/><rect x="262" y="366" width="7" height="20" rx="2"/></g><path d="M149.4 256 L150.8 246 L155.2 246 L156.6 256z" fill="${sun}" opacity=".5"/>`;
  const adam=c=>`<g fill="${c}" stroke="${c}" stroke-linejoin="round" stroke-linecap="round"><path d="M-9 0 L-8 -40 L-12 -43 L-11 -74 Q-9 -84 0 -85 Q9 -84 10 -74 L11 -43 L8 -40 L9 0 L2 0 L1 -34 L-1 -34 L-2 0z" stroke-width="1"/><circle cx="2" cy="-92" r="6.6"/><rect x="-4.6" y="-113" width="13.4" height="16"/><path d="M-9 -98 L13.4 -98" stroke-width="2.6"/><path d="M7 -78 L17 -67 L10 -88" stroke-width="5.6" fill="none"/><path d="M-10 -72 L-14 -50 M-14 -52 L-17 0" stroke-width="1.6" fill="none"/></g>`;
  const kadin=c=>`<g fill="${c}" stroke="${c}" stroke-linejoin="round" stroke-linecap="round"><path d="M-27 0 Q-25 -32 -8 -53 L8 -53 Q25 -32 27 0z" stroke-width="1"/><path d="M-8 -52 L-12 -70 Q0 -82 12 -70 L9 -52z" stroke-width="1"/><path d="M-13 -68 Q0 -80 13 -68 L16 -50 L0 -60 L-16 -50z" stroke-width="1"/><circle cx="1.6" cy="-85" r="5.8"/><path d="M-6.6 -82 Q-8 -93 1 -93.4 Q7 -93 8.6 -89 L4 -88 Q-1 -89 -2 -80z" stroke-width="1.4"/><path d="M8 -68 L15 -61 L9.4 -80" stroke-width="4.6" fill="none"/></g>`;
  const mendil=(x,y)=>`<path d="M${x} ${y} l8 -2 l3 7 l-3 7 l-3 -4 l-4 2z" fill="#fff" opacity=".92"/>`;
  s+=`<g transform="translate(106 334)"><g transform="translate(1.4 -.6)" opacity=".5">${adam(sun)}</g>${adam(I)}${mendil(6,-94)}</g>`;
  s+=`<g transform="translate(54 333)"><g transform="translate(1.4 -.6)" opacity=".5">${kadin(sun)}</g>${kadin(I)}${mendil(5,-85)}</g>`;
  return s;
},
"olympia-ilk-olimpiyat-mo776":(P,r)=>{
  // Olympia, MÖ 776 yazı: toprağı düzlenmiş stadion pistinde çıplak ayaklı koşucular (yüzsüz siluet) bitişe doğru koşuyor; karşı toprak yamaçta oturan
  // seyirciler, arkada zeytinlik ve ormanlı Kronos tepesi, solda yaz güneşi. Tribün, yapı yok. Sağ alt köşe yıl yazısı için boş: yalnız pist toprağı.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}og"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".3" stop-color="${sun}" stop-opacity=".28"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}op" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".62"/><stop offset="1" stop-color="${sun}" stop-opacity=".2"/></linearGradient>`;
  s+=`<linearGradient id="${uid}oy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset="1" stop-color="${f1}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ok" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset=".55" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}oh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity="0"/><stop offset="1" stop-color="${sun}" stop-opacity=".5"/></linearGradient><clipPath id="${uid}oc"><path d="M214 232 Q262 196 304 150 Q334 116 366 120 Q398 126 432 164 Q474 206 532 232z"/></clipPath></defs>`;
  // gündüz göğü (yıldızları örter): açık, ufka doğru daha da aydınlık
  s+=`<rect width="800" height="240" fill="${s2}"/><rect width="800" height="240" fill="${sun}" opacity=".3"/><rect width="800" height="240" fill="url(#${uid}oh)"/>`;
  // yaz güneşi ve ışıması
  s+=`<circle cx="118" cy="92" r="300" fill="url(#${uid}og)"/><circle cx="118" cy="92" r="24" fill="#fff" opacity=".5"/><circle cx="118" cy="92" r="21" fill="${sun}"/>`;
  // ince yaz bulutları
  for(const [x,y,w,h,o] of [[250,58,190,7,.34],[520,80,220,8,.3],[610,46,150,6,.26],[330,104,120,5,.22]])s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="#fff" opacity="${o}"/><rect x="${x+w*.25}" y="${y-h*.7}" width="${w*.4}" height="${h}" rx="${h/2}" fill="#fff" opacity="${o*.8}"/>`;
  // uzak Arkadya sırtları
  s+=`<path d="M0 196 Q60 168 130 182 Q190 160 250 186 L250 232 L0 232z" fill="${f1}" opacity=".45"/><path d="M470 232 L470 190 Q540 158 610 176 Q690 150 760 170 L800 164 L800 232z" fill="${f1}" opacity=".5"/>`;
  // Kronos tepesi: konik, ormanlı; güneşe bakan yamacı aydınlık
  const kr="M214 232 Q262 196 304 150 Q334 116 366 120 Q398 126 432 164 Q474 206 532 232z";
  s+=`<path d="${kr}" fill="${f2}"/><path d="${kr}" fill="url(#${uid}ok)"/>`;
  s+=`<g clip-path="url(#${uid}oc)">`;
  for(let i=0;i<120;i++){const x=220+r()*310,y=122+r()*112,q=4+(y-120)/26+r()*2.4,t=(x-220)/310;
    s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(q)}" fill="${I}" opacity="${(.16+r()*.2).toFixed(2)}"/><path d="M${N(x-q*.9)} ${N(y-q*.3)} Q${N(x-q*.4)} ${N(y-q*1.1)} ${N(x+q*.4)} ${N(y-q*.9)}" stroke="${sun}" stroke-opacity="${(.5*(1-t)).toFixed(2)}" stroke-width="1" fill="none"/>`}
  s+=`</g><path d="M262 196 Q282 176 304 150 Q334 116 366 120" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`;
  // zeytinlik: boğumlu gövde, gümüşi tepeler
  const zey=(x,y,k)=>{let g=`<path d="M${N(x-1.5*k)} ${N(y)} Q${N(x-3*k)} ${N(y-6*k)} ${N(x)} ${N(y-10*k)} Q${N(x+3*k)} ${N(y-5*k)} ${N(x+2*k)} ${N(y)}z" fill="${I}"/>`;
    for(const [dx,dy,q] of [[-6,-13,6.5],[4,-15,7.5],[10,-10,5.5],[-1,-19,6],[-11,-9,4.6]])g+=`<circle cx="${N(x+dx*k)}" cy="${N(y+dy*k)}" r="${N(q*k)}" fill="${f2}"/><circle cx="${N(x+(dx-1.6)*k)}" cy="${N(y+(dy-1.8)*k)}" r="${N(q*k*.62)}" fill="${sun}" opacity=".22"/>`;
    return g};
  s+=`<rect y="222" width="800" height="14" fill="${f2}"/>`;
  for(let x=-6;x<810;x+=24+r()*16)s+=zey(x,226+r()*3,.95+r()*.5);
  // karşı toprak yamaç (seyir yeri): tribün yok, yalnız eğimli toprak
  s+=`<path d="M0 232 Q200 224 400 228 Q600 224 800 230 L800 272 L0 272z" fill="url(#${uid}oy)"/><path d="M0 232 Q200 224 400 228 Q600 224 800 230" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`;
  // seyirciler: yamaçta sıra sıra oturanlar (baş + gövde noktaları), aralarda ayakta olanlar
  for(let j=0;j<4;j++){const y=239+j*8.4,k=1+j*.16;let b="",h="";
    for(let x=-4+r()*8;x<806;x+=(6.4+r()*5)*k){if(r()<.1){x+=14*k;continue}const yy=y+(r()-.5)*2.2,st=r()<.12?4.5*k:0;
      b+=`M${N(x)} ${N(yy+1.5*k)}v${N(-3.2*k-st)}`;h+=`M${N(x)} ${N(yy-4.6*k-st)}h.01`;
      if(r()<.07)b+=`M${N(x)} ${N(yy-2*k-st)}l${N(3.4*k)} ${N(-5*k)}`}
    s+=`<path d="${b}" stroke="${f2}" stroke-width="${N(3.6*k)}" stroke-linecap="round" fill="none"/><path d="${h}" stroke="${I}" stroke-opacity=".62" stroke-width="${N(3.2*k)}" stroke-linecap="round" fill="none"/>`;
    s+=`<path d="M0 ${N(y-6.4*k)} H800" stroke="${sun}" stroke-opacity=".16" stroke-width="${N(1.1*k)}" stroke-dasharray="${N(2.4*k)} ${N(5.2*k)}"/>`}
  // pist: düzlenmiş açık renk toprak
  s+=`<rect y="270" width="800" height="116" fill="${f1}"/><rect y="270" width="800" height="116" fill="url(#${uid}op)"/><rect y="270" width="800" height="5" fill="${I}" opacity=".3"/>`;
  s+=`<ellipse cx="150" cy="306" rx="300" ry="40" fill="url(#${uid}og)" opacity=".5"/>`;
  for(let i=0;i<26;i++){const y=280+r()*100,w=30+r()*90;s+=`<rect x="${N(r()*800-40)}" y="${N(y)}" width="${N(w)}" height="${N(.8+(y-280)/90)}" rx="1" fill="${i%3?I:sun}" opacity="${(i%3?.1:.3).toFixed(2)}"/>`}
  // toprağa çizilmiş başlangıç çizgisi (solda, geride kalmış)
  s+=`<path d="M60 276 L40 384" stroke="${I}" stroke-opacity=".5" stroke-width="3"/><path d="M63 276 L44 384" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2"/>`;
  // karşı kenarda hakem: uzun giysili, elinde değnek
  s+=`<g transform="translate(588 277)"><path d="M-4 0 L18 2 L44 5 L20 5z" fill="${I}" opacity=".3"/><g fill="${I}" stroke="${I}" stroke-linecap="round" stroke-linejoin="round"><path d="M-4.4 0 L-3.4 -19 Q-4 -27 0 -28 Q4.6 -27 4.6 -19 L6.4 0z"/><circle cx=".4" cy="-32" r="3.4"/><path d="M-3 -24 L-10 -20" stroke-width="2.2" fill="none"/><path d="M-10.6 -34 L-10 0" stroke-width="1.3" fill="none"/></g><path d="M-3.6 -19 L-4.6 -1" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/></g>`;
  // --- koşucular: çıplak ayaklı, yüzsüz sprinter siluetleri (vazo resimlerindeki gibi açık el, geniş adım) ---
  const uz=(...p)=>{let d="";for(let i=0;i<p.length;i++){const [a,b,w]=p[i];d+=`M${N(a-w/2)} ${b}a${N(w/2)} ${N(w/2)} 0 1 1 ${w} 0a${N(w/2)} ${N(w/2)} 0 1 1 ${-w} 0z`;if(i==p.length-1)break;
    const [c,e,v]=p[i+1],L=Math.hypot(c-a,e-b),nx=(e-b)/L/2,ny=(a-c)/L/2;d+=`M${N(a+nx*w)} ${N(b+ny*w)}L${N(c+nx*v)} ${N(e+ny*v)}L${N(c-nx*v)} ${N(e-ny*v)}L${N(a-nx*w)} ${N(b-ny*w)}z`}return d};
  // gövde: geniş göğüs, ince bel, kalça; küçük baş
  const GV="M-4.6 -34 Q-5 -44 1 -55 Q5 -59 11 -57 Q14.4 -52 12 -45 Q9 -38 5.4 -33 Q2 -28 -2 -29 Q-4.6 -30 -4.6 -34z"+uz([8.6,-57,3.6],[10.6,-61,3.2])+uz([12.2,-63.6,7.6]);
  const POZ=[
    GV+uz([1.6,-33,8.6],[10,-29.6,7.6],[17.6,-26.4,5.4],[19,-19,5.6],[20.4,-10.6,3],[26.4,-8.8,2.2])+uz([-1.6,-33,8.6],[-8,-26.6,7.4],[-13.6,-20.4,5.2],[-20,-14.6,5.2],[-26.6,-7,2.8],[-22.6,-1.6,2.2])+uz([9.6,-54,5],[19.4,-50,3.8],[27.4,-57.6,2.6],[31,-62,1.6])+uz([5,-54,5],[-5.4,-47.6,3.8],[-14.6,-42.4,2.6],[-19.6,-40.6,1.6]),
    GV+uz([1.6,-33,8.6],[8.6,-27,7.6],[14,-21.6,5.4],[19.4,-15.4,5.4],[25,-7.6,2.8],[31,-9.6,2.2])+uz([-1.6,-33,8.6],[-7,-27.6,7.4],[-11.6,-23,5.2],[-18.6,-25.4,5.2],[-26,-28.4,2.8],[-29.6,-23.6,2.2])+uz([9.6,-54,5],[18.4,-46.4,3.8],[27.6,-48.6,2.6],[32.6,-50.4,1.6])+uz([5,-54,5],[-4.6,-50.6,3.8],[-11.6,-57.6,2.6],[-14.6,-62,1.6])];
  const kosucu=(x,y,k,p)=>{const gv=(c,w)=>`<path d="${POZ[p]}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
    let g="";for(let i=0;i<4;i++)g+=`<circle cx="${N(x-(22+i*11)*k+r()*5)}" cy="${N(y-(3+i*3.4)*k)}" r="${N((4+i*3)*k)}" fill="${sun}" opacity="${(.2-i*.045).toFixed(2)}"/>`;
    g+=`<g transform="translate(${N(x)} ${N(y)}) scale(${N(k)})"><path d="M-14 0 L16 0 L96 13 L62 14z" fill="${I}" opacity=".36"/>`;
    return g+`<g transform="translate(-1.3 -.9)">${gv(sun,1.2)}</g>${gv(I,.8)}</g>`};
  for(const [x,y,k,p] of [[330,292,1,1],[246,296,1.06,0],[158,299,1.1,1],[292,308,1.28,0],[196,314,1.36,1],[92,318,1.42,0]])s+=kosucu(x,y,k,p);
  // ön planda yakın yamaç ve sırtı dönük seyirciler (derinlik)
  s+=`<path d="M0 338 Q80 342 170 362 Q250 378 320 386 L0 386z" fill="${I}"/><path d="M0 338 Q80 342 170 362 Q250 378 320 386" stroke="${sun}" stroke-opacity=".35" stroke-width="1.2" fill="none"/>`;
  for(const [x,y,k,kol] of [[24,338,1.7,0],[84,348,1.55,1],[146,362,1.45,0],[204,376,1.35,0]]){
    s+=`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-11 12 Q-12 -6 0 -8 Q12 -6 11 12z" fill="${I}"/><circle cx="0" cy="-14" r="6" fill="${I}"/>${kol?`<path d="M8 -4 L17 -19" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`:""}<path d="M-5 -18.4 Q-1 -21 3 -19.4" stroke="${sun}" stroke-opacity=".6" stroke-width="1.1" fill="none"/><path d="M-10.4 2 Q-10.6 -5 -4 -7.4" stroke="${sun}" stroke-opacity=".4" stroke-width="1" fill="none"/></g>`}
  return s;
},
"romanovlar-anastasia-1918":(P,r)=>{
  /* Yekaterinburg yakını Koptyaki ormanı, yaz gecesi (Temmuz): sisli çam-huş ormanında bataklık çukurunu aşan travers/kütük yol;
     yolun ucundaki sisten soluk, ışıklı bir DNA sarmalı yükselip yıldızlara karışır (gizem + bilimsel çözüm). İnsan, mezar, simge yok.
     Kırpma: orman ve kütük yol x<320'de, sarmal ortada ve y<300'de; sağ alt (x>320, y>270) yalnız sisli düz çayır. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}rg"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset=".45" stop-color="${s2}" stop-opacity=".22"/><stop offset="1" stop-color="${s2}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}rb"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}rz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset=".55" stop-color="${f2}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<radialGradient id="${uid}rs"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset=".6" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;

  // --- gök: sarmalın ışığı ve ek yıldızlar ---
  s+=`<ellipse cx="452" cy="170" rx="300" ry="200" fill="url(#${uid}rg)"/>`;
  for(let i=0;i<40;i++){const x=r()*800,y=r()*200;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(r()*1+.3)}" fill="#fff" opacity="${(.12+r()*.45*(1-y/240)).toFixed(2)}"/>`}

  // --- uzak orman: iki kat ladin/çam ucu şeridi (sağa doğru alçalır) ---
  const serit=(y0,h,adim,dus)=>{let d=`M-5 400 L-5 ${y0}`;for(let x=-5;x<810;){const w=adim*(.6+r()*.8),t=x/800,y=y0+dus*t*t,k=h*(.5+r()*.6)*(1-t*.45);d+=` L${N(x+w*.5)} ${N(y-k)} L${N(x+w)} ${N(y+r()*3)}`;x+=w}return d+` L805 400z`};
  s+=`<path d="${serit(262,34,13,34)}" fill="${f1}" opacity=".55"/>`;
  s+=`<ellipse cx="420" cy="266" rx="520" ry="26" fill="url(#${uid}rs)"/>`;
  s+=`<path d="${serit(288,44,17,22)}" fill="${f2}"/>`;

  // --- zemin: orman açıklığı, sisli çayır ---
  s+=`<path d="M0 312 Q160 300 330 310 Q560 322 800 312 L800 386 L0 386z" fill="url(#${uid}rz)"/>`;
  s+=`<path d="M0 312 Q160 300 330 310 Q560 322 800 312" stroke="${sun}" stroke-opacity=".16" stroke-width="1" fill="none"/>`;

  // --- orta plan: sarıçamlar (uzun çıplak gövde, tepede taç) ve huşlar; hepsi solda ---
  const cam=(x,y,h,w,o)=>{const n=7;let L="",R="";
    for(let i=1;i<=n;i++){const q=i/n,yy=y-h+h*.8*q,ww=w*(.16+q*.84)*(.8+r()*.4);L+=` L${N(x-ww)} ${N(yy+5)} L${N(x-ww*.42)} ${N(yy-2)}`;R=` L${N(x+ww*.42)} ${N(yy-2)} L${N(x+ww)} ${N(yy+5)}`+R}
    return `<path d="M${N(x)} ${N(y-h)}${L} L${N(x-2.4)} ${N(y-h*.2)} L${N(x-3)} ${y} L${N(x+3)} ${y} L${N(x+2.4)} ${N(y-h*.2)}${R}z" fill="${I}" opacity="${o}"/>`};
  for(const [x,y,h,w,o] of [[262,312,112,20,.5],[214,314,150,25,.62],[150,312,128,23,.5],[100,316,182,30,.7],[238,318,84,16,.72],[336,312,70,13,.4]])s+=cam(x,y,h,w,o);
  // sis şeritleri (gövdelerin arasından)
  for(const [x,y,w,h,o] of [[150,296,330,13,.5],[470,304,420,10,.4],[60,270,260,9,.3],[640,286,330,8,.28]])s+=`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${h*1.6}" fill="url(#${uid}rs)" opacity="${o*2}"/>`;
  // huşlar: soluk gövde, koyu çentikler, seyrek sarkık dallar
  const hus=(x,y,h,w,e)=>{let g=`<path d="M${N(x-w)} ${y} Q${N(x-w*.6+e*.4)} ${N(y-h*.5)} ${N(x+e-w*.25)} ${N(y-h)} L${N(x+e+w*.25)} ${N(y-h)} Q${N(x+w*.6+e*.4)} ${N(y-h*.5)} ${N(x+w)} ${y}z" fill="${sun}" opacity=".5"/>`,d="",b="";
    for(let i=0;i<9;i++){const t=.06+i*.1+r()*.04,xx=x+e*t*t*.9,k=i%2?1:-1;d+=`M${N(xx-w*k)} ${N(y-h*t)} l${N(w*k*1.1)} ${N(1.6)} `;
      if(t>.42){const L=h*(.3-t*.2)*(.7+r()*.6);b+=`M${N(xx)} ${N(y-h*t)} q${N(k*L*.5)} ${N(-L*.5)} ${N(k*L)} ${N(-L*.2)} q${N(k*L*.2)} ${N(L*.2)} ${N(k*L*.25)} ${N(L*.6)} `}}
    return g+`<path d="${d}" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/><path d="${b}" stroke="${I}" stroke-width="1" fill="none" opacity=".75"/>`};
  s+=hus(292,320,128,3,10)+hus(182,326,160,3.6,-8)+hus(58,330,150,3.4,6);

  // --- bataklık çukuru: durgun su, sarmalın ışığını yansıtır ---
  s+=`<path d="M150 344 Q210 332 300 336 Q352 340 330 350 Q250 364 168 358 Q132 352 150 344z" fill="${I}" opacity=".7"/>`;
  s+=`<path d="M232 342 l62 -1 M214 348 l96 1 M206 354 l70 0" stroke="${sun}" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/>`;

  // --- kütük/travers yol: sol önden çukurun üstünden açıklığa uzanır ---
  s+=`<path d="M-10 392 L142 392 L318 322 L282 318z" fill="${I}"/>`;
  for(let i=0;i<15;i++){const t=i/14,q=t*t*.55+t*.45,xl=282-q*296,xr=318-q*190,y=319+q*66,k=2.2+q*7.5;
    s+=`<path d="M${N(xl-k)} ${N(y+k*.25)} L${N(xr+k)} ${N(y+k*.5)}" stroke="${f1}" stroke-width="${N(k)}" stroke-linecap="round"/><path d="M${N(xl-k)} ${N(y-k*.2)} L${N(xr+k*.7)} ${N(y+k*.06)}" stroke="${sun}" stroke-opacity="${(.5-q*.3).toFixed(2)}" stroke-width="${N(.7+q*.9)}" stroke-linecap="round"/>`;
    if(i%2)s+=`<circle cx="${N(xr+k)}" cy="${N(y+k*.5)}" r="${N(k*.42)}" fill="${I}" stroke="${sun}" stroke-opacity=".35" stroke-width=".7"/>`}

  // --- DNA sarmalı: yolun ucundaki sisten çıkar, yukarı-sağa kıvrılıp yıldızlara dağılır ---
  s+=`<ellipse cx="312" cy="306" rx="74" ry="20" fill="url(#${uid}rb)"/>`;
  const nokta=t=>{const u=1-t,x=304*u*u+2*u*t*356+t*t*540,y=306*u*u+2*u*t*170+t*t*96,dx=2*u*52+2*t*184,dy=-2*u*136-2*t*74,L=Math.hypot(dx,dy);return [x,y,-dy/L,dx/L]};
  for(let i=0;i<9;i++){const a=nokta(i/8);s+=`<circle cx="${N(a[0])}" cy="${N(a[1])}" r="${N(40+i*5)}" fill="url(#${uid}rb)" opacity=".2"/>`}
  let arka="",on="",bas="";const M=132;
  for(let i=0;i<M;i++){const t=i/M,t2=(i+1)/M,f=Math.min(1,t*5)*(t>.9?(1-t)*8+.2:1),ph=t*Math.PI*11;
    for(const k of [1,-1]){const a=nokta(t),b=nokta(t2),o1=k*(9+19*t)*Math.sin(ph),o2=k*(9+19*t2)*Math.sin(t2*Math.PI*11),z=k*Math.cos(ph);
      const el=`<path d="M${N(a[0]+a[2]*o1)} ${N(a[1]+a[3]*o1)} L${N(b[0]+b[2]*o2)} ${N(b[1]+b[3]*o2)}" stroke="${z>0?"#fff":sun}" stroke-opacity="${(f*(z>0?.95:.4)).toFixed(2)}" stroke-width="${N(z>0?2.2+z*1.6:1.5)}" stroke-linecap="round"/>`;
      if(z>0)on+=el;else arka+=el}
    if(i%3===1){const a=nokta(t),o=(9+19*t)*Math.sin(ph);if(Math.abs(o)>4){const x1=a[0]+a[2]*o,y1=a[1]+a[3]*o,x2=a[0]-a[2]*o,y2=a[1]-a[3]*o;
      bas+=`<path d="M${N(x1)} ${N(y1)} L${N(x2)} ${N(y2)}" stroke="${sun}" stroke-opacity="${(f*.5).toFixed(2)}" stroke-width="1.5"/><circle cx="${N(x1)}" cy="${N(y1)}" r="2" fill="#fff" opacity="${(f*.9).toFixed(2)}"/><circle cx="${N(x2)}" cy="${N(y2)}" r="2" fill="#fff" opacity="${(f*.9).toFixed(2)}"/>`}}}
  s+=arka+bas+on;
  // sarmalın ucu: boncuklar yıldıza dönüşür
  for(let i=0;i<20;i++){const t=i/19,x=536+t*170+(r()-.5)*(28+t*120),y=98-t*26+(r()-.5)*(26+t*60),q=2.6-t*1.4+r()*.8;
    s+=`<circle cx="${N(x)}" cy="${N(Math.max(60,y))}" r="${N(q)}" fill="#fff" opacity="${(.95-t*.45).toFixed(2)}"/>`;
    if(i%4===0)s+=`<path d="M${N(x-q*4)} ${N(Math.max(60,y))} l${N(q*8)} 0 M${N(x)} ${N(Math.max(60,y)-q*4)} l0 ${N(q*8)}" stroke="#fff" stroke-opacity=".6" stroke-width=".8" stroke-linecap="round"/>`}

  // --- ön plan: sol kenarda koyu çam gövdeleri, dallar, eğrelti ve otlar ---
  s+=`<path d="M-6 392 L4 40 L30 40 L44 392z" fill="${I}"/><path d="M27 60 L38 384" stroke="${sun}" stroke-opacity=".22" stroke-width="2"/>`;
  for(const [x,y,L,e] of [[24,96,96,-16],[26,150,112,8],[22,206,70,22]]){s+=`<path d="M${x} ${y} Q${x+L*.5} ${y+e*.3-8} ${x+L} ${y+e}" stroke="${I}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    for(let i=0;i<8;i++){const q=.25+i*.1,xx=x+L*q,yy=y+e*q*q-8*Math.sin(q*3)+(i%2?5:-5);s+=`<ellipse cx="${N(xx)}" cy="${N(yy)}" rx="${N(15+r()*9)}" ry="${N(6+r()*3)}" fill="${I}" transform="rotate(${N(-14+r()*28)} ${N(xx)} ${N(yy)})"/>`}}
  s+=`<path d="M330 392 L333 372 Q322 366 300 370 Q260 376 236 392z" fill="${I}" opacity=".85"/>`;
  let ot="";for(let i=0;i<34;i++){const x=40+r()*290,L=7+r()*13,e=(r()-.5)*12;ot+=`M${N(x)} 388 q${N(e*.3)} ${N(-L*.6)} ${N(e)} ${N(-L)}`}
  s+=`<path d="${ot}" stroke="${I}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  return s;
},
"terrakota-ordusu-mo-210":(P,r)=>{
  /* Lintong'daki 1 numaralı çukur: sıkıştırılmış toprak sırtlarla ayrılmış koridorlarda dörder dörder dizilmiş, yüzü bize dönük
     pişmiş toprak askerler ve bir araba koşumunun dört atı; üstte kazı alanını örten kemerli çatı, dipte ışıklı cephe.
     Önde sırtın üstünde topraktan yeni çıkan bir baş, mala ve fırça.
     Sitede başlık ~2.3:1 kırpılır, yıl yazısı sağ altta: koridorlar solda/ortada; sağ alt (x>320, y>270) kazılmamış düz toprak. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, VX=300, VY=168, YT=128, YF=230, K0=.14, K9=2.2, W=760;
  const p=(X,Y,k)=>N(VX+X*k)+" "+N(VY+Y*k);
  const dort=(a,Ya,b,Yb,k0,k1)=>`M${p(a,Ya,k0)}L${p(b,Yb,k0)}L${p(b,Yb,k1)}L${p(a,Ya,k1)}z`;
  let s=`<defs><linearGradient id="${uid}gt" gradientUnits="userSpaceOnUse" x1="0" y1="186" x2="0" y2="384"><stop offset="0" stop-color="${s2}"/><stop offset=".45" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<radialGradient id="${uid}gg"><stop offset="0" stop-color="${sun}" stop-opacity=".75"/><stop offset=".4" stop-color="${sun}" stop-opacity=".25"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  // asker: (0,0)=ayak, baş tepesi −92; saç topuzu, boyun atkısı, levha zırh, dize kadar etek, sargılı bacak
  s+=`<g id="${uid}a"><path d="M-5-84a5 6.5 0 1 0 10 0a5 6.5 0 1 0-10 0zM0-91.5a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0-5.4 0zM-4-80L4-80L7-74L-7-74zM-10-75Q-17-74-17-64L-16-45Q-14-40-12-45L-13-27L13-27L12-45Q14-40 16-45L17-64Q17-74 10-75zM-8-27V-3H-1V-27zM1-27V-3H8V-27zM-11-4H11V0H-11z" fill="${s2}" stroke="${I}" stroke-width="1.3" stroke-linejoin="round"/>`;
  s+=`<path d="M5-75Q17-74 17-64L16-45Q14-40 12-45L13-27H4zM1-90.5a5 6.5 0 0 1 0 13zM4.5-27V-3H8V-27z" fill="${I}" opacity=".3"/>`;
  s+=`<path d="M-9-70H9M-10-63H10M-10-56H10M-10-49H10M-4-74V-49M4-74V-49M-11-66V-46M11-66V-46M0-45V-28M-8-18H-1M1-18H8" stroke="${I}" stroke-opacity=".55" fill="none"/>`;
  s+=`<path d="M-4.7-86a5 6.5 0 0 1 3.2-4.6M-16.3-65Q-16.6-73-10.5-74.4M-15.6-62V-48" stroke="${sun}" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;
  // at (önden): dik kulaklar, uzun yüz, geniş göğüs, koşum kayışı
  s+=`<g id="${uid}h"><path d="M-10 0V-40H-5V0zM5 0V-40H10V0zM-12-38Q-15-58-7-66L7-66Q15-58 12-38Q0-32-12-38zM-6-64L-5.5-78L-5-86L-2.5-80H2.5L5-86L5.5-78L6-64z" fill="${s2}" stroke="${I}" stroke-width="1.3" stroke-linejoin="round"/>`;
  s+=`<path d="M-4-79L-3.2-57Q0-53 3.2-57L4-79z" fill="${s2}" stroke="${I}" stroke-width="1.1"/><path d="M1-79V-55Q3-55 3.2-57L4-79zM4-66Q15-58 12-38Q8-35 4-35zM6.5 0V-36H10V0z" fill="${I}" opacity=".3"/>`;
  s+=`<path d="M-2-80L0-73L2-80M-12-52Q0-45 12-52M-3.6-63H3.6" stroke="${I}" stroke-opacity=".6" fill="none"/><path d="M-13-52Q-13.4-59-7.4-65" stroke="${sun}" stroke-width="1.4" fill="none" stroke-linecap="round"/></g></defs>`;

  // --- kazı salonu: loş çatı, dipte ışık alan cephe, tepe ışıklığı, kemerler ve aşıklar ---
  s+=`<rect width="800" height="190" fill="${I}" opacity=".5"/><rect y="183" width="800" height="202" fill="${I}"/><circle cx="${VX}" cy="${VY-12}" r="250" fill="url(#${uid}gg)"/>`;
  const kem=k=>`M${p(-W,-20,k)}Q${p(0,-580,k)} ${p(W,-20,k)}`;
  s+=`<path d="M${p(-W,YT,.11)}L${kem(.11).slice(1)}L${p(W,YT,.11)}z" fill="${sun}" opacity=".5"/>`;
  s+=`<path d="M${p(-110,-300,K0)}L${p(110,-300,K0)}L${p(110,-300,.7)}L${p(-110,-300,.7)}z" fill="url(#${uid}gl)"/>`;
  s+=`<path d="${dort(-W,-20,-W,YT,.11,K9)}${dort(W,-20,W,YT,.11,K9)}" fill="${f2}" opacity=".9"/>`;
  const KK=[.14,.19,.26,.36,.5,.7,.98,1.4];
  // sağ duvarda pencere şeridi ve payeler
  for(let i=0;i<5;i++)s+=`<path d="${dort(W,12,W,74,KK[i]*1.1,KK[i+1]*.93)}" fill="${sun}" opacity="${(.34-i*.03).toFixed(2)}"/>`;
  let d="";for(const k of KK)d+=kem(k)+`M${p(-W,-20,k)}L${p(-W,YT,k)}M${p(W,-20,k)}L${p(W,YT,k)}`;
  KK.forEach((k,i)=>{s+=`<path d="${kem(k)}" stroke="${I}" stroke-width="${N(1.2+k*7)}" fill="none"/>`});
  s+=`<path d="${d}" stroke="${sun}" stroke-opacity=".16" stroke-width="1" fill="none"/>`;
  d="";for(const t of [.1,.22,.34,.44,.56,.66,.78,.9]){const u=1-t,X=W*(t*t-u*u),Y=-20*(u*u+t*t)-1160*u*t;d+=`M${p(X,Y,.11)}L${p(X,Y,K9)}`}
  s+=`<path d="${d}M${p(-W,-20,.11)}L${p(-W,-20,K9)}M${p(W,-20,.11)}L${p(W,-20,K9)}" stroke="${I}" stroke-opacity=".6" stroke-width="1.3" fill="none"/>`;
  // dip cephenin dikmeleri
  d="";for(let i=-3;i<=3;i++)d+=`M${N(VX+i*21)} ${N(VY+14)}V${N(VY-30+Math.abs(i)*3)}`;
  s+=`<path d="${d}" stroke="${f2}" stroke-opacity=".6" stroke-width="1" fill="none"/>`;

  // --- çukur: koridor tabanları ve görünen yan duvarlar ---
  const KOR=[[-700,-580,.62],[-520,-400,.82],[-340,-220,1.3],[-160,-40,1.6],[20,140,.42],[200,320,.36]];
  for(const [a,b] of KOR){const w=a<0?a:b;
    s+=`<path d="${dort(a,YF,b,YF,K0,K9)}" fill="${f2}" opacity=".55"/><path d="${dort(w,YT,w,YF,K0,K9)}" fill="${f1}" opacity=".75"/><path d="M${p(a,YT,K0)}L${p(b,YT,K0)}L${p(b,YF,K0)}L${p(a,YF,K0)}z" fill="${f1}"/>`}

  // --- ordu: uzak sıralar sade, yakın sıralar ayrıntılı; koridor başına dörder asker ---
  let k=.165;
  for(let j=0;j<18;j++,k*=1.15){
    let g="",u="";
    KOR.forEach(([a,,km],c)=>{if(k>km)return;
      const at=(c===3&&j===9)||(c===2&&j===11), bos=(c===3&&(j===10||j===11))||(c===2&&j===12);
      if(bos)return;
      for(let i=0;i<4;i++){const X=N(a+18+i*28+(r()-.5)*4);
        if(k<.33)g+=`M${X} 156V222`;else u+=`<use href="#${uid}${at?"h":"a"}" x="${X}" y="${YF}"/>`}});
    s+=`<g transform="translate(${VX} ${VY}) scale(${k.toFixed(3)})">`+(g?`<path d="${g}" stroke="${s2}" stroke-width="19" stroke-linecap="round" opacity="${(.5+k).toFixed(2)}"/><path d="${g.replace(/V222/g,"v1")}" stroke="${sun}" stroke-width="9" stroke-linecap="round" opacity=".5" transform="translate(-3 0)"/>`:u)+`</g>`;
  }

  // --- toprak sırtlar ve sağdaki kazılmamış kütle (askerlerin önünü keser) ---
  d="";for(const a of [-W,-580,-400,-220])d+=dort(a,YT,a+60,YT,K0,K9);
  d+=`M${p(-40,YT,K0)}`+[[20,K0],[20,.5],[140,.5],[140,K0],[200,K0],[200,.42],[320,.42],[320,K0],[W,K0],[W,K9],[-40,K9]].map(([X,q])=>"L"+p(X,YT,q)).join("")+"z";
  s+=`<path d="${dort(-W,YT,W,YT,.11,K0)}" fill="${s2}"/><path d="${d}" fill="url(#${uid}gt)"/>`;
  // kenar ışıkları, çatı kirişi izleri (enine oluklar)
  d="";for(const a of [-700,-580,-520,-400,-340,-220,-160,-40])d+=`M${p(a,YT,K0)}L${p(a,YT,K9)}`;
  d+=`M${p(20,YT,.5)}L${p(20,YT,K9)}M${p(20,YT,.5)}L${p(140,YT,.5)}M${p(200,YT,.42)}L${p(320,YT,.42)}`;
  s+=`<path d="${d}" stroke="${sun}" stroke-opacity=".5" stroke-width="1.1" fill="none"/>`;
  d="";for(let q=.2;q<1.9;q*=1.21){for(const a of [-580,-400,-220,-40])d+=`M${p(a+7,YT,q)}L${p(a+53,YT,q)}`;if(q<.7)d+=`M${p(340,YT,q)}L${p(700,YT,q)}`}
  s+=`<path d="${d}" stroke="${I}" stroke-opacity=".28" stroke-width="1.2" fill="none"/>`;
  // sağ yürüyüş yolu korkuluğu (uzakta, ince)
  d=`M${p(640,96,K0)}L${p(640,96,.72)}M${p(640,110,K0)}L${p(640,110,.72)}`;for(let q=.2;q<.73;q*=1.2)d+=`M${p(640,96,q)}L${p(640,YT,q)}`;
  s+=`<path d="${d}" stroke="${I}" stroke-opacity=".7" stroke-width="1.2" fill="none"/>`;

  // --- ışıklıktan askerlerin üstüne düşen toz huzmesi ---
  s+=`<path d="M258 0L346 0L286 384L10 384z" fill="url(#${uid}gl)" opacity=".6"/>`;

  // --- önde: sırtın üstünde topraktan çıkan baş ve omuz, mala, fırça ---
  s+=`<g transform="translate(283 327)"><ellipse cx="0" cy="1" rx="33" ry="9" fill="${I}" opacity=".5"/>`;
  s+=`<path d="M-19 4Q-19-9-8-12L-5-17L5-17L8-12Q19-9 19 4z" fill="${s2}" stroke="${I}" stroke-width="1.4"/><path d="M-6.4-23a6.4 8 0 1 0 12.8 0a6.4 8 0 1 0-12.8 0zM0-32.5a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0z" fill="${s2}" stroke="${I}" stroke-width="1.4"/>`;
  s+=`<path d="M1-31a6.4 8 0 0 1 0 16zM6-12Q19-9 19 4H7z" fill="${I}" opacity=".3"/><path d="M-12-6H12M-14 0H14M-5-11V4M5-11V4" stroke="${I}" stroke-opacity=".5" fill="none"/>`;
  s+=`<path d="M-6-26a6.4 8 0 0 1 4-4.6M-18-2Q-17-8.6-9-11" stroke="${sun}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M-33 2Q-16 9 0 6Q18 10 33 2Q20 13 0 12Q-20 13-33 2z" fill="${f1}"/><path d="M-30 3Q-16 9 0 6.4Q16 9.6 30 3.4" stroke="${sun}" stroke-opacity=".45" fill="none"/></g>`;
  // mala
  s+=`<g transform="translate(252 356) rotate(-24)"><path d="M0 0L17-5L17 5z" fill="${sun}" opacity=".85"/><path d="M17 0H23" stroke="${I}" stroke-width="2"/><path d="M22-2.4H35V2.4H22z" fill="${I}"/><path d="M2-.4L16-4" stroke="#fff" stroke-opacity=".7"/></g>`;
  // fırça
  s+=`<g transform="translate(298 366) rotate(14)"><path d="M0-3H16V3H0z" fill="${I}"/><path d="M-9-4.4H0V4.4H-9z" fill="${sun}" opacity=".8"/><path d="M-7-4V4M-4.6-4V4M-2.2-4V4" stroke="${f2}" stroke-width=".8"/></g>`;
  return s;
},
"anafartalar-grup-komutani-1915":(P,r)=>{
  // 8 Ağustos 1915 gecesi, Gelibolu: önde fenerle aydınlanan karargâh çadırı; içeride sahra masası, sahra telefonu ve katlanmış (yazısız) emir kâğıdı.
  // Telefon teli direklerle Anafartalar sırtı boyunca uzaklaşır; sırtta yürüyerek gelen birlikler (çok küçük silüetler), geride ova, Tuz Gölü pırıltısı
  // ve Suvla koyunda ışıkları yanan gemiler. Solda nöbetçi ve yola çıkmaya hazır eyerli at. Kırpma: çadır x 100–336, y 160–292; sağ alt yalnız karanlık yamaç.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}ni" cx="256" cy="214" r="118" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".16" stop-color="${sun}"/><stop offset="1" stop-color="${sun}" stop-opacity=".5"/></radialGradient>`;
  s+=`<radialGradient id="${uid}nh"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ny" x1="0" y1="292" x2="0" y2="348" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient></defs>`;
  // ufukta deniz üstü hafif aydınlık, koyun öte yakası (Kireçtepe sırtı)
  s+=`<ellipse cx="590" cy="190" rx="340" ry="50" fill="url(#${uid}nh)" opacity=".4"/>`;
  s+=`<path d="M330 191 Q410 172 490 180 Q570 164 650 176 Q730 168 800 180 L800 192 L330 192z" fill="${f2}"/>`;
  // Suvla koyu: gece denizi + pırıltılar
  s+=`<rect x="270" y="189" width="530" height="40" fill="${s2}"/><rect x="270" y="189" width="530" height="40" fill="${I}" opacity=".2"/>`;
  for(let i=0;i<22;i++){const x=350+r()*440,y=192+r()*20;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(8+r()*16)}" height="1" fill="${sun}" opacity="${N(.1+r()*.16)}"/>`}
  // koyda demirli gemiler: gövde, baca, direk, ışıklar ve sudaki yansıma; birinden göğe ince ışıldak
  s+=`<path d="M612 196 L742 96 L770 104z" fill="${sun}" opacity=".07"/>`;
  for(const [x,y,k] of [[402,196,.62],[468,200,.95],[536,195,.72],[610,202,1.2],[688,197,.85],[750,204,1.05]]){
    s+=`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 0 L-19 -5 L17 -5 L24 -1 L21 2 L-20 2z M-8 -5 L-8 -12 L-4 -12 L-4 -5z M2 -5 L2 -13 L6 -13 L6 -5z M-15 -5 L-15 -17 L-14 -17 L-14 -5z M12 -5 L12 -15 L13 -15 L13 -5z" fill="${I}"/>`;
    for(let i=0;i<5;i++)s+=`<circle cx="${-14+i*7}" cy="-2.2" r="1" fill="${i%2?sun:"#fff"}" opacity=".9"/>`;
    s+=`<circle cx="-14.5" cy="-18" r="1.2" fill="${sun}"/><path d="M-14 4 L14 4 M-9 7 L8 7 M-4 10 L5 10" stroke="${sun}" stroke-opacity=".4" stroke-width="1"/></g>`}
  // Anafartalar ovası, kıyı çizgisi, Tuz Gölü, kıyıdaki ordugâh ateşleri
  s+=`<path d="M270 400 L270 217 Q400 225 500 213 Q600 203 700 211 Q760 216 800 212 L800 400z" fill="${f1}"/>`;
  s+=`<path d="M300 219 Q400 225 500 213 Q600 203 700 211 Q760 216 800 212" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/>`;
  s+=`<ellipse cx="640" cy="224" rx="66" ry="3.6" fill="${s2}" opacity=".75"/><ellipse cx="628" cy="223.4" rx="30" ry="1" fill="${sun}" opacity=".3"/>`;
  for(let i=0;i<18;i++){const x=500+r()*295,y=214+r()*5+(x>580&&x<700?-3:0);s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.7+r()*.8)}" fill="${sun}" opacity="${N(.45+r()*.4)}"/>`}
  // Anafartalar sırtı (orta plan)
  const KP=[[0,198],[70,178],[140,190],[220,208],[320,226],[440,238],[560,235],[680,236],[800,246]];
  const yr=x=>{let i=0;while(i<KP.length-2&&x>KP[i+1][0])i++;const [a,b]=KP[i],[c,d]=KP[i+1],t=(1-Math.cos(Math.PI*(x-a)/(c-a)))/2;return b+(d-b)*t};
  let d="M0 "+N(yr(0));for(let x=16;x<=800;x+=16)d+=`L${x} ${N(yr(x))}`;
  s+=`<path d="${d}L800 400L0 400z" fill="${f2}"/><path d="${d}" fill="none" stroke="${sun}" stroke-opacity=".2" stroke-width="1.4"/>`;
  for(let i=0;i<60;i++){const x=r()*800,y=yr(x)+5+r()*70,w=5+r()*10;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(w)}" ry="${N(w*.4)}" fill="${I}" opacity="${N(.25+r()*.3)}"/>`}
  // sırt boyunca yürüyerek gelen birlik: çok küçük, yüzsüz silüetler
  for(let i=0;i<30;i++){const x=642+i*5.2+r()*2,y=yr(x)+1.5;s+=`<path d="M${N(x)} ${N(y)} l0 -6.4 M${N(x+.6)} ${N(y-5)} l2.6 -6" stroke="${I}" stroke-width="${i%2?2:1.7}" stroke-linecap="round"/><circle cx="${N(x)}" cy="${N(y-8)}" r="1.3" fill="${I}"/>`}
  // sahra telefonu hattı: direkler ve sarkan tel (çadırdan sırt boyunca)
  let tel="M336 232",px=336,py=232;
  for(const [x,h] of [[410,31],[488,26],[558,21],[614,17]]){const b=yr(x)+2,t=b-h;
    s+=`<path d="M${x} ${N(b)} L${x} ${N(t)} M${x-h*.17} ${N(t+h*.14)} L${x+h*.17} ${N(t+h*.14)}" stroke="${I}" stroke-width="${N(1+h*.045)}" stroke-linecap="round"/><path d="M${x+.9} ${N(b)} L${x+.9} ${N(t)}" stroke="${sun}" stroke-opacity=".3" stroke-width=".7"/>`;
    tel+=`Q${N((px+x)/2)} ${N((py+t)/2+h*.32+3)} ${x} ${N(t+h*.14)}`;px=x;py=t+h*.14}
  s+=`<path d="${tel}" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width=".9"/>`;
  // ön yamaç (koyu) ve seyrek maki öbekleri
  const on=`M0 264 Q60 262 110 282 Q200 296 340 294 Q470 296 600 326 Q710 350 800 352`;
  s+=`<path d="${on} L800 400 L0 400z" fill="${I}"/><path d="${on}" fill="none" stroke="${sun}" stroke-opacity=".13" stroke-width="1.4"/>`;
  for(const [x,y,w] of [[396,294,13],[452,298,9],[530,310,12],[610,327,8],[694,344,11],[764,350,8]])s+=`<path d="M${x-w} ${y+3} Q${x-w*.7} ${y-w*.7} ${x-w*.2} ${y-w*.45} Q${x+w*.2} ${y-w} ${x+w*.6} ${y-w*.3} Q${x+w} ${y-w*.2} ${x+w} ${y+4}z" fill="${I}"/>`;
  for(let i=0;i<30;i++){const x=360+r()*440,y=330+(x-360)*.06+r()*50;s+=`<path d="M${N(x)} ${N(y)} l-2 -4 M${N(x+2)} ${N(y)} l1 -5" stroke="${f2}" stroke-width="1" opacity=".6"/>`}
  // --- eyerli at ve seyis (solda, yola çıkmaya hazır) ---
  s+=`<ellipse cx="44" cy="250" rx="62" ry="34" fill="url(#${uid}nh)" opacity=".5"/><g transform="translate(40 272)" fill="${I}" stroke="${I}" stroke-linecap="round"><path d="M-22 -22 Q-25 -31 -14 -31 L7 -31 Q13 -32 16 -39 L21 -46 L24 -45 L24 -41 L30 -34 L27 -31 L21 -34 Q19 -24 13 -21 L-15 -20z" stroke="none"/><path d="M-18 -22 L-20 -10 L-18 0 M-11 -21 L-11 0 M8 -21 L9 -10 L7 0 M13 -22 L15 0" stroke-width="2.6" fill="none"/><path d="M-22 -29 Q-30 -22 -27 -8" stroke-width="2.4" fill="none"/><path d="M-9 -32 Q-3 -37 4 -32z" stroke="none"/><path d="M-21 -30 Q-10 -33 6 -31 Q13 -33 17 -41" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
  s+=`<path d="M36 0 L36 -14 Q35 -26 39 -27 Q43 -26 42 -14 L42 0 M39 -24 L31 -31" stroke-width="3" fill="none"/><circle cx="39" cy="-31" r="3" stroke="none"/><path d="M36.6 -34.6 L41.6 -34.6 L41 -37.4 L37.2 -37.4z" stroke="none"/></g>`;
  // --- karargâh çadırı ---
  s+=`<path d="M176 232 L150 298 M336 232 L364 297 M256 166 L256 157" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  s+=`<path d="M256 166 L160 172 L100 228 L176 232z" fill="${f1}"/><path d="M256 166 L160 172 L100 228 L176 232z" fill="${sun}" opacity=".13"/>`;
  s+=`<path d="M100 228 L176 232 L176 292 L100 284z" fill="${f2}"/><path d="M100 228 L176 232 L176 292 L100 284z" fill="${sun}" opacity=".09"/>`;
  s+=`<path d="M176 293 L176 232 L256 166 L336 232 L336 293z" fill="${f1}"/><path d="M176 293 L176 232 L256 166 L336 232 L336 293z" fill="${sun}" opacity=".3"/>`;
  s+=`<circle cx="256" cy="222" r="92" fill="url(#${uid}nh)" opacity=".5"/>`;
  s+=`<path d="M256 166 L160 172 M100 228 L176 232 L336 232 M176 232 L176 292 M128 229 L128 287 M208 169 L138 230" stroke="${I}" stroke-opacity=".45" stroke-width="1.2" fill="none"/>`;
  s+=`<path d="M176 232 L256 166 L336 232" stroke="${sun}" stroke-opacity=".55" stroke-width="1.6" fill="none" stroke-linejoin="round"/>`;
  // açık kapı: fener ışığıyla dolu iç
  s+=`<path d="M256 184 L196 293 L316 293z" fill="url(#${uid}ni)"/>`;
  s+=`<path d="M256 184 L196 293 L184 293 Q206 246 256 184z M256 184 L316 293 L328 293 Q306 246 256 184z" fill="${f2}"/><path d="M256 184 Q206 246 184 293 M256 184 Q306 246 328 293" stroke="${I}" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
  // asılı gemici feneri
  s+=`<path d="M256 184 L256 202" stroke="${I}" stroke-width="1.4"/><path d="M251 202 L261 202 L262.6 205 L262.6 218 L249.4 218 L249.4 205z M252 218 L260 218 L259 221 L253 221z" fill="${I}"/><rect x="251.4" y="205.6" width="9.2" height="11" rx="2" fill="#fff"/><path d="M256 205.6 L256 216.6" stroke="${I}" stroke-opacity=".5" stroke-width=".8"/>`;
  // sahra masası (çapraz ayaklı)
  s+=`<rect x="219" y="262" width="74" height="4" rx="1" fill="${I}"/><path d="M226 266 L284 293 M286 266 L228 293" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`;
  // sahra telefonu: kutu, mandal kolu, çatalda ahize, yere inen kablo
  s+=`<rect x="225" y="246" width="26" height="16" rx="2" fill="${I}"/><path d="M229 250 L247 250 M229 254 L247 254" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/><path d="M230 246 L230 241 M246 246 L246 241" stroke="${I}" stroke-width="2.2"/>`;
  s+=`<path d="M224 240 Q238 232 252 240" stroke="${I}" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="223.6" cy="241" r="3.4" fill="${I}"/><circle cx="252.4" cy="241" r="3.4" fill="${I}"/>`;
  s+=`<path d="M251 254 L256.4 254 L256.4 249.4" stroke="${I}" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="256.4" cy="248.6" r="1.7" fill="${I}"/><path d="M228 262 Q214 272 222 281 Q230 288 212 293" stroke="${I}" stroke-width="1.3" fill="none"/>`;
  // katlanmış emir kâğıdı (yazısız) ve kalem
  s+=`<path d="M262 261.6 L269 254 L291 254 L285 261.6z" fill="#fff"/><path d="M269 254 L291 254 L288.4 249.4 L271.4 250.4z" fill="${sun}" stroke="${I}" stroke-opacity=".35" stroke-width=".6"/><path d="M277.4 254 L273 261.6" stroke="${I}" stroke-opacity=".4" stroke-width=".8"/><path d="M280 259.6 L290 257.2" stroke="${I}" stroke-width="1.3" stroke-linecap="round"/>`;
  // kapıdan yere düşen ışık
  s+=`<path d="M196 293 L316 293 L366 346 L150 346z" fill="url(#${uid}ny)"/>`;
  // nöbetçi: tüfeği omzunda, çadırın ışıklı bezine karşı küçük silüet
  s+=`<g transform="translate(190 294)" fill="${I}"><path d="M-5 0 L-4.6 -17 Q-6.4 -30 -1 -31 L2 -31 Q6.6 -30 5 -17 L5 0 L1 0 L0 -15 L-1 0z"/><circle cy="-35.4" r="3.6"/><path d="M-3.6 -38.6 L3.4 -38.6 L2.6 -42.4 L-2.8 -42.4z"/><path d="M4 -8 L7.4 -52" stroke="${I}" stroke-width="1.7" stroke-linecap="round"/><path d="M-5 0 l-3 0 M5 0 l3 0" stroke="${I}" stroke-width="2"/></g>`;
  // kum torbaları (çadırın sol önünde alçak siper)
  for(let j=0;j<3;j++)for(let i=0;i<5-j;i++){const x=62+i*19+j*9.5+(r()-.5)*2,y=314-j*7.6;s+=`<rect x="${N(x)}" y="${N(y)}" width="18" height="7.6" rx="3.6" fill="${j==2?f1:f2}" stroke="${I}" stroke-width="1.1"/><path d="M${N(x+3)} ${N(y+1.6)} l10 0" stroke="${sun}" stroke-opacity="${j==2?.4:.2}" stroke-width="1"/>`}
  return s;
},
"evliya-celebi-seyahatname-1640":(P,r)=>{
  // 1640, ilk yolculuk (İstanbul'dan Bursa'ya): gün doğarken solda deniz kıyısında kiremit çatılı evleriyle uzakta kalan şehir, şehir kapısından çıkıp
  // doğan güneşe ve karlı dağa kıvrılan toprak yolda tek atlı, kavuklu küçük yolcu ile yedekteki yük atı. Önde (sol alt) yere serili yaygının üstünde açık defter
  // (satırlar çizgi; sağ sayfanın çoğu boş), kamış kalem, divit ve yarı açık yol haritası. Sağ alt köşe yıl yazısı için boş: yalnız toprak.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}eg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".28" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ez" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ed" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ey" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset=".5" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity=".9"/></linearGradient></defs>`;
  // doğan güneş (yolun aştığı sırtın ardında) ve ışıması
  s+=`<circle cx="610" cy="214" r="280" fill="url(#${uid}eg)"/><circle cx="610" cy="214" r="30" fill="${sun}" opacity=".96"/>`;
  // şafak bulutları
  for(const [x,y,w,h,o] of [[-40,70,250,12,.38],[250,52,280,10,.32],[600,84,240,12,.34],[90,118,230,8,.28],[420,130,260,7,.24],[660,140,180,6,.2]]){
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${I}" opacity="${o}"/><rect x="${N(x+w*.2)}" y="${N(y+h-1)}" width="${N(w*.6)}" height="1.5" rx=".7" fill="${sun}" opacity="${(.18+x/2200).toFixed(2)}"/>`}
  // uzaktaki karlı dağ (yolun vardığı yer)
  s+=`<path d="M648 222 Q690 196 716 168 Q734 150 748 152 Q764 154 784 176 L800 190 L800 226z" fill="${f1}" opacity=".85"/>`;
  s+=`<path d="M716 168 Q734 150 748 152 Q764 154 784 176 L772 172 L764 180 L752 168 L742 178 L732 166 L724 174z" fill="${sun}" opacity=".6"/><path d="M648 222 Q690 196 716 168 Q734 150 748 152" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/>`;
  // deniz, karşı kıyı, sabah pırıltısı
  s+=`<path d="M150 214 Q200 201 250 206 Q300 196 350 205 Q410 212 480 213 L480 216 L150 216z" fill="${f1}" opacity=".6"/>`;
  s+=`<rect y="213" width="524" height="48" fill="url(#${uid}ed)"/><rect y="210" width="800" height="8" fill="#fff" opacity=".09"/>`;
  for(let i=0;i<18;i++){const x=250+r()*230,y=217+r()*36,w=7+r()*24;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="1.2" rx=".6" fill="${sun}" opacity="${(.2+(x-250)/460).toFixed(2)}"/>`}
  // yelkenli ve kayık
  for(const [x,y,k] of [[318,236,1],[372,224,.6]])s+=`<path d="M${x-10*k} ${y} L${x+11*k} ${y} L${x+7*k} ${N(y+3.4*k)} L${x-7*k} ${N(y+3.4*k)}z" fill="${I}"/><path d="M${x-1*k} ${N(y-1.5*k)} L${x-1*k} ${N(y-19*k)} L${N(x+9*k)} ${N(y-1.5*k)}z" fill="${sun}" opacity=".85"/><path d="M${x-2.4*k} ${N(y-1.5*k)} L${x-2.4*k} ${N(y-14*k)} L${N(x-8*k)} ${N(y-1.5*k)}z" fill="${sun}" opacity=".6"/>`;
  // doğudaki sırtlar: denizi kapatan uzak burun, ardından yolun aştığı bel
  s+=`<path d="M436 262 Q478 232 516 218 Q540 211 562 217 Q582 223 598 224 L598 262z" fill="${f1}" opacity=".8"/><path d="M470 237 Q496 224 516 218 Q540 211 562 217" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.1"/>`;
  const sirt="M430 262 Q510 252 556 237 Q600 222 660 217 Q730 211 800 219";
  s+=`<path d="${sirt} L800 276 L430 276z" fill="${f1}"/><path d="${sirt}" fill="none" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/>`;
  for(const [x,y,q] of [[500,251,5],[511,249,6.5],[672,214,5.5],[684,212,7],[740,211,5],[778,214,6]])s+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${f2}"/><circle cx="${N(x+q*.5)}" cy="${N(y+q*.3)}" r="${N(q*.8)}" fill="${f2}"/>`;
  // zemin
  s+=`<rect y="258" width="800" height="134" fill="url(#${uid}ez)"/><ellipse cx="610" cy="276" rx="300" ry="46" fill="url(#${uid}eg)" opacity=".28"/>`;
  s+=`<path d="M520 272 Q620 246 700 248 Q760 249 800 242 L800 300 Q650 300 520 272z" fill="${f2}" opacity=".5"/><path d="M520 272 Q620 246 700 248 Q760 249 800 242" fill="none" stroke="${sun}" stroke-opacity=".26" stroke-width="1.2"/>`;

  // --- geride kalan şehir: kıyıdaki burunda kiremit çatılı evler, deniz suru (güneş sağdan vurur) ---
  s+=`<path d="M0 260 L0 212 Q36 196 96 192 Q168 190 212 213 Q232 226 240 260z" fill="${f2}"/>`;
  const ev=["","",""];let cati="",golge="",pen="",agac="";
  for(const [y,x0,x1] of [[205,60,150],[214,30,196],[223,10,214],[232,2,224],[241,0,230],[250,0,234]]){
    for(let x=x0;x<x1;){const w=9+r()*7,h=5+r()*3.5,t=y-h,c=3.4+r()*2;
      if(r()<.12){agac+=`<circle cx="${N(x+4)}" cy="${N(y-5)}" r="${N(4+r()*2)}" fill="${f1}"/>`;x+=9;continue}
      ev[Math.floor(r()*3)]+=`M${N(x)} ${N(t)}h${N(w)}v${N(h+2)}h${N(-w)}z`;golge+=`M${N(x)} ${N(t)}h${N(w*.36)}v${N(h+2)}h${N(-w*.36)}z`;
      cati+=`M${N(x-1.2)} ${N(t+.4)}L${N(x+w/2)} ${N(t-c)}L${N(x+w+1.2)} ${N(t+.4)}z`;
      if(r()<.7)pen+=`M${N(x+w*.55+r()*w*.15)} ${N(t+2)}h1.6v2.2h-1.6z`;
      x+=w+1+r()*2}}
  s+=`<path d="${ev[0]}" fill="${sun}" opacity=".92"/><path d="${ev[1]}" fill="${sun}" opacity=".76"/><path d="${ev[2]}" fill="${sun}" opacity=".6"/><path d="${golge}" fill="${I}" opacity=".3"/><path d="${pen}" fill="${I}" opacity=".7"/><path d="${cati}" fill="${I}" opacity=".88"/>`+agac;
  // deniz suru: mazgallar, basık burçlar ve yolun çıktığı kemerli kapı
  let sur=`<rect x="0" y="251" width="246" height="11" fill="${I}"/><rect x="0" y="251" width="246" height="11" fill="${sun}" opacity=".46"/><path d="M0 250 H246" stroke="${sun}" stroke-opacity=".6" stroke-width="3" stroke-dasharray="3 2.4"/>`;
  for(const [x,w,h] of [[44,14,17],[122,14,17],[196,14,17],[226,22,21]]){
    sur+=`<rect x="${x}" y="${262-h}" width="${w}" height="${h}" fill="${I}"/><rect x="${x}" y="${262-h}" width="${w}" height="${h}" fill="${sun}" opacity=".55"/><rect x="${x}" y="${262-h}" width="${N(w*.36)}" height="${h}" fill="${I}" opacity=".32"/><path d="M${x} ${261-h} h${w}" stroke="${sun}" stroke-opacity=".8" stroke-width="3" stroke-dasharray="2.6 2.2"/>`}
  sur+=`<path d="M232.4 262 V254.6 Q237 249 241.6 254.6 V262z" fill="${I}"/>`;
  s+=sur+`<rect x="0" y="260.6" width="252" height="3" fill="${I}" opacity=".4"/>`;
  // sur dışında çınarlar
  for(const [x,y,q] of [[270,262,9],[286,264,6.5],[20,276,10],[40,279,7]])s+=`<path d="M${x} ${y+2} v${-q}" stroke="${I}" stroke-width="2"/><circle cx="${x}" cy="${N(y-q*1.3)}" r="${q}" fill="${f2}"/><circle cx="${N(x+q*.6)}" cy="${N(y-q)}" r="${N(q*.75)}" fill="${f2}"/><path d="M${N(x+q*.5)} ${N(y-q*2.1)} q${N(q*.9)} ${N(q*.5)} ${N(q*.8)} ${N(q*1.2)}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.1" fill="none"/>`;

  // --- toprak yol: kapıdan çıkar, kıyı boyunca doğuya, sırtın ardındaki güneşe kıvrılır ---
  s+=`<path d="M233 262 C262 262 330 266 400 260 C470 254 530 238 600 221.4 L601 223 C540 242 480 262 404 273 C330 282 268 280 241 262z" fill="url(#${uid}ey)"/>`;
  s+=`<path d="M246 268 Q300 281 404 274 Q470 265 520 250" stroke="${I}" stroke-opacity=".18" stroke-width="2.2" fill="none"/>`;
  for(let i=0;i<14;i++){const x=250+r()*250,y=280-(x-250)*.085+r()*4;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(1.4+r()*2)}" ry="1" fill="${I}" opacity=".38"/>`}
  // ot öbekleri (sağ alt sakin: yalnız seyrek, silik doku)
  for(let i=0;i<26;i++){const x=r()*800,y=284+r()*92,sag=x>300,o=sag?.1:.3;if(x<326&&y>280)continue;
    s+=`<path d="M${N(x)} ${N(y)} l-2 -5 M${N(x)} ${N(y)} l.4 -6.4 M${N(x)} ${N(y)} l2.6 -4.6" stroke="${sag?I:sun}" stroke-opacity="${o}" stroke-width="1" fill="none" stroke-linecap="round"/>`}

  // --- atlı yolcu ve yedekteki yük atı (yüzsüz siluet) ---
  const at=(x,y,k,ust)=>`<g transform="translate(${x} ${y}) scale(${k})"><g stroke="${I}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-10 -15 L-13 -1 M-6 -14 L-4 -1 M8 -14 L6 -1 M12 -15 L17 -9 L15 -3"/><path d="M-14.6 -22 Q-21 -17 -19 -6" stroke-width="2.6"/></g>`
    +`<g fill="${I}"><ellipse cx="0" cy="-19" rx="15.4" ry="6.8"/><path d="M8 -24 L18 -36 L22 -38.4 L29.4 -33 L28.4 -29.6 L22.4 -31 L15.4 -15z"/><path d="M18.6 -37 l1 -5 l3 3.6z"/></g>`
    +`<path d="M10.6 -26.6 L18 -36" stroke="${sun}" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/><path d="M-12 -24.4 Q0 -27.4 9 -24.4" stroke="${sun}" stroke-opacity=".35" stroke-width="1" fill="none"/>`+ust+`</g>`;
  // gölgeler (güneş karşıda; gölge sola-öne düşer)
  s+=`<path d="M440 261 L474 259 L392 277 L372 276z" fill="${I}" opacity=".22"/><path d="M374 266 L404 264 L332 280 L316 279z" fill="${I}" opacity=".2"/>`;
  // yük atı: iki denk, üstte sarılı kilim, urganlar
  let yuk=`<g fill="${I}"><rect x="-11" y="-31" width="19" height="13" rx="4"/><rect x="-9" y="-35.4" width="15" height="5.4" rx="2.7"/></g><path d="M-9 -33 H6" stroke="${sun}" stroke-opacity=".8" stroke-width="2.2" stroke-dasharray="2.4 1.8"/><path d="M-5 -30 V-18 M2.4 -30 V-18 M-11 -24 H8" stroke="${sun}" stroke-opacity=".5" stroke-width="1"/>`;
  s+=at(388,266,.92,yuk);
  // binek atı: eyer örtüsü, heybe, kaftanlı ve kavuklu binici
  let bin=`<path d="M-8 -26 H6 L7 -18 H-9z" fill="${sun}" opacity=".7"/><rect x="-13.4" y="-25" width="6.4" height="9" rx="2" fill="${I}"/><path d="M-13 -21.6 H-7.4 M-13 -19 H-7.4" stroke="${sun}" stroke-opacity=".7" stroke-width=".9"/>`;
  bin+=`<g fill="${I}"><path d="M-5.4 -25 Q-7 -34 -4.6 -40 L3 -40 Q5.4 -33 4.4 -25z"/><circle cx="-.6" cy="-43.6" r="3.5"/><path d="M-5 -38 Q-10 -33 -8.6 -26 L-4 -27z"/></g>`;
  bin+=`<path d="M0 -26 L3.4 -15.4 L6.4 -15.4" stroke="${I}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M2 -37 L9.4 -30.4" stroke="${I}" stroke-width="2.3" stroke-linecap="round"/><path d="M9.4 -30.4 L27.6 -32" stroke="${I}" stroke-width=".8"/>`;
  bin+=`<ellipse cx="-.6" cy="-47" rx="5" ry="3.5" fill="${sun}" opacity=".94"/><path d="M-5 -46.6 Q-.6 -45 4 -47.4" stroke="${I}" stroke-opacity=".45" stroke-width=".8" fill="none"/><path d="M3.6 -39 Q5.4 -33 4.4 -26" stroke="${sun}" stroke-opacity=".85" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M414.6 235.6 Q424 246 436 240" stroke="${I}" stroke-width="1" fill="none"/>`+at(452,261,1.02,bin);
  // güneşe doğru uçan kuşlar
  for(const [x,y,k] of [[486,150,1],[508,140,.8],[470,134,.7],[300,170,.7],[330,162,.55]])s+=`<path d="M${x-6*k} ${N(y-2*k)} Q${x-3*k} ${N(y-4*k)} ${x} ${y} Q${x+3*k} ${N(y-4*k)} ${x+6.4*k} ${N(y-2.6*k)}" stroke="${I}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;

  // --- önde (sol alt): yere serili yaygının üstünde yol haritası, açık defter, kamış kalem ve divit ---
  s+=`<path d="M24 298 L302 288 L320 381 L6 384z" fill="${f2}"/><path d="M24 298 L302 288 L320 381" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.3"/><path d="M33 305 L295 295.6 L310 375 M33 305 L18 378" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6" stroke-dasharray="5 3.4"/>`;
  for(let i=0;i<19;i++){const t=i/18,x=24+278*t,y=298-10*t;s+=`<path d="M${N(x)} ${N(y)} l${N(-1+r()*2)} -5" stroke="${sun}" stroke-opacity=".45" stroke-width="1.1" stroke-linecap="round"/>`}
  // harita: katlanmış, bir ucu açık; kıyı çizgisi, kesik çizgili yol, küçük tepeler (yazı yok)
  s+=`<g transform="translate(28 306) rotate(-9)"><path d="M2 3 L74 3 L74 50 L2 50z" fill="${I}" opacity=".3"/><path d="M0 0 L24 2 L48 0 L72 2 L72 46 L48 44 L24 46 L0 44z" fill="${sun}" opacity=".78"/><path d="M24 2 V46 M48 0 V44" stroke="${I}" stroke-opacity=".3" stroke-width="1"/><path d="M0 0 L24 2 V46 L0 44z M48 0 L72 2 V46 L48 44z" fill="${I}" opacity=".1"/>`;
  s+=`<path d="M4 14 Q14 8 22 15 Q32 22 42 14 Q54 8 68 13" stroke="${I}" stroke-opacity=".6" stroke-width="1.2" fill="none"/><path d="M8 34 Q22 24 36 30 Q50 36 64 26" stroke="${I}" stroke-opacity=".75" stroke-width="1.3" stroke-dasharray="3 2.4" fill="none"/><circle cx="8" cy="34" r="2" fill="${I}" opacity=".7"/><circle cx="64" cy="26" r="2" fill="${I}" opacity=".7"/><path d="M40 40 l3 -5 l3 5 M47 40 l3.4 -6 l3.4 6 M12 24 l2.6 -4 l2.6 4" stroke="${I}" stroke-opacity=".5" stroke-width="1" fill="none"/></g>`;
  // defter: deri kapak, iki açık sayfa, satır çizgileri (sağ sayfa yeni başlamış)
  const A=[92,318],B=[176,304],C=[262,314],D=[270,364],E=[182,353],F=[88,368];
  const L=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  s+=`<path d="M${A[0]-5} ${A[1]+4} L${B[0]} ${B[1]-3} L${C[0]+5} ${C[1]+2} L${D[0]+6} ${D[1]+6} L${E[0]} ${E[1]+7} L${F[0]-6} ${F[1]+6}z" fill="${I}"/><path d="M${F[0]-6} ${F[1]+6} L${E[0]} ${E[1]+7} L${D[0]+6} ${D[1]+6}" stroke="${sun}" stroke-opacity=".35" stroke-width="1" fill="none"/>`;
  s+=`<path d="M${A} L${B} L${E} L${F}z" fill="${sun}" opacity=".84"/><path d="M${B} L${C} L${D} L${E}z" fill="${sun}" opacity=".97"/>`;
  s+=`<path d="M${B} L${E} L${L(E,F,.16).map(N)} L${L(B,A,.16).map(N)}z" fill="${I}" opacity=".16"/><path d="M${B} L${E}" stroke="${I}" stroke-opacity=".55" stroke-width="1.4"/>`;
  let satir="";
  for(let i=0;i<8;i++){const t=(i+1.2)/9.4,p=L(A,F,t),q=L(B,E,t),a=L(p,q,.1),b=L(p,q,(i==7?.4:.74)+r()*.14);satir+=`M${N(a[0])} ${N(a[1])}L${N(b[0])} ${N(b[1])}`}
  for(let i=0;i<3;i++){const t=(i+1.2)/9.4,p=L(B,E,t),q=L(C,D,t),a=L(p,q,.12),b=L(p,q,(i==2?.36:.76)+r()*.12);satir+=`M${N(a[0])} ${N(a[1])}L${N(b[0])} ${N(b[1])}`}
  s+=`<path d="${satir}" stroke="${I}" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round" fill="none"/>`;
  // kamış kalem (sağ sayfanın boş yerinde, ucu son satırda)
  s+=`<path d="M214 332 L286 350" stroke="${I}" stroke-width="3.4" stroke-linecap="round"/><path d="M214 332 L207 329.6 L212 334.6z" fill="${I}"/><path d="M272 345.4 L286 349" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>`;
  // divit: kalem kutusu ve ucundaki hokka
  s+=`<g transform="translate(232 376) rotate(-7)"><rect x="0" y="-5" width="58" height="10" rx="4" fill="${sun}" opacity=".8"/><path d="M12 -5 V5 M46 -5 V5" stroke="${I}" stroke-opacity=".5" stroke-width="1.2"/><path d="M4 0 H54" stroke="${I}" stroke-opacity=".2" stroke-width="1"/><rect x="56" y="-9" width="15" height="14" rx="4" fill="${sun}" opacity=".92"/><ellipse cx="63.5" cy="-9" rx="5" ry="2" fill="${I}"/><path d="M58 -3 H69" stroke="${I}" stroke-opacity=".4" stroke-width="1"/></g>`;
  return s;
},
"hammurabi-kanunlari-mo-1754":(P,r)=>{
  // Babil, öğle sıcağı: herkesin görebileceği açık alanda parmak biçimli koyu bazalt dikilitaş; yüzü sıra sıra soyut çivi çentikleriyle dolu,
  // tepedeki kabartma alanı aşınmış (figür yok), altta antik çağda silinmiş düz bölüm. Solda okuma bilmeyen çiftçi ile işaretleri gösteren kâtip (yüzsüz).
  // Arkada Fırat ve kıyısında kerpiç surlar, düz damlı evler, hurmalar. Sağ alt: yalnız güneşli toprak avlu.
  const {s1,s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><linearGradient id="${uid}hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".1"/><stop offset="1" stop-color="${sun}" stop-opacity=".62"/></linearGradient>`;
  s+=`<radialGradient id="${uid}hs"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".35" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}ht" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f2}" stop-opacity=".55"/><stop offset=".5" stop-color="${f2}" stop-opacity="0"/><stop offset=".8" stop-color="${sun}" stop-opacity=".0"/><stop offset="1" stop-color="${sun}" stop-opacity=".34"/></linearGradient>`;
  const TAS="M206 330 Q200 250 206 170 Q209 112 228 92 Q250 74 274 88 Q296 104 300 168 Q306 250 304 330z";
  s+=`<clipPath id="${uid}hc"><path d="${TAS}"/></clipPath></defs>`;
  // öğle göğü (yıldızları örter), tepede güneş parlaması, sıcak pusu
  s+=`<rect width="800" height="240" fill="${s2}"/><rect width="800" height="240" fill="url(#${uid}hg)"/>`;
  s+=`<circle cx="560" cy="-10" r="230" fill="url(#${uid}hs)"/>`;
  for(const [x,y,w] of [[40,70,130],[380,104,170],[640,138,120]])s+=`<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="#fff" opacity=".16"/>`;
  // uzak karşı kıyı: alçak düzlük ve hurma sırası
  s+=`<path d="M0 204 Q200 196 420 202 Q620 196 800 203 L800 236 L0 236z" fill="${f1}" opacity=".55"/>`;
  // --- kerpiç şehir: düz damlı evler kümesi, önünde dişli sur ve kare burçlar (tapınak/zigurat yok) ---
  for(let i=0;i<34;i++){const x=20+i*23+r()*10,w=20+r()*22,h=14+r()*26,y=214-h;
    s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" fill="${f1}"/><rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" fill="${sun}" opacity="${N(.1+r()*.22)}"/><rect x="${N(x+w*.62)}" y="${N(y)}" width="${N(w*.38)}" height="${N(h)}" fill="${I}" opacity=".16"/>`;
    if(r()<.6)s+=`<rect x="${N(x+3+r()*(w-9))}" y="${N(y+4+r()*4)}" width="2.2" height="4" fill="${I}" opacity=".6"/>`;
    if(r()<.3)s+=`<path d="M${N(x)} ${N(y)} l0 -3 l${N(w*.4)} 0 l0 3" fill="${f1}"/>`}
  let dis="";for(let x=0;x<800;x+=9)dis+=`M${x} 207 l0 -4 l2 0 l0 -2 l2 0 l0 2 l2 0 l0 4z`;
  s+=`<rect y="206" width="800" height="26" fill="${f2}"/><path d="${dis}" fill="${f2}"/><rect y="206" width="800" height="26" fill="${sun}" opacity=".2"/>`;
  for(let j=0;j<4;j++)s+=`<path d="M0 ${212+j*5} H800" stroke="${I}" stroke-opacity=".18" stroke-width=".7" stroke-dasharray="11 2" stroke-dashoffset="${j%2*6}"/>`;
  for(const x of [18,128,348,452,560,668,772]){
    s+=`<path d="M${x-13} 232 L${x-11} 192 l0 -5 l4 0 l0 3 l4 0 l0 -3 l6 0 l0 3 l4 0 l0 -3 l4 0 l0 5 L${x+13} 232z" fill="${f2}"/><path d="M${x+3} 190 l8 0 L${x+13} 232 l-10 0z" fill="${I}" opacity=".3"/><path d="M${x-11} 192 L${x-13} 232" stroke="${sun}" stroke-opacity=".5" stroke-width="1.4"/><rect x="${x-2}" y="200" width="2.4" height="6" fill="${I}" opacity=".7"/>`}
  // kemerli şehir kapısı
  s+=`<path d="M398 232 L398 216 Q405 206 412 216 L412 232z" fill="${I}" opacity=".8"/>`;
  // hurmalar (sur dibi ve kıyı)
  const hurma=(x,y,h,q)=>{let p=`<path d="M${N(x)} ${N(y)} q${N(q*3)} ${N(-h*.5)} ${N(q)} ${N(-h)}" stroke="${I}" stroke-width="${N(h*.07+.8)}" fill="none"/>`;
    for(let k=0;k<7;k++){const a=-2.9+k*.45+r()*.12,l=h*.42;p+=`<path d="M${N(x+q)} ${N(y-h)} q${N(Math.cos(a)*l*.6)} ${N(Math.sin(a)*l*.6-l*.3)} ${N(Math.cos(a)*l)} ${N(Math.sin(a)*l*.5+l*.22)}" stroke="${k%3?I:f2}" stroke-width="${N(h*.06+.6)}" fill="none" stroke-linecap="round"/>`}return p};
  for(let i=0;i<13;i++){const x=40+i*60+r()*34;if(x>180&&x<330)continue;s+=hurma(x,236+r()*3,22+r()*20,(r()-.5)*8)}
  // --- Fırat: sıcak ışıkta parlayan geniş su, karşı kıyı gölgesi ---
  s+=`<rect y="232" width="800" height="34" fill="${f1}"/><rect y="232" width="800" height="34" fill="${sun}" opacity=".62"/><rect y="232" width="800" height="5" fill="${I}" opacity=".22"/>`;
  for(let i=0;i<26;i++){const x=r()*800,y=239+r()*24,w=14+r()*46;s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="1.2" rx=".6" fill="${i%3?"#fff":f2}" opacity="${i%3?.5:.3}"/>`}
  // suda yuvarlak sepet kayık ve küreği olan kayıkçı; uzakta ikinci kayık
  s+=`<g fill="${I}"><path d="M556 250 Q556 259 570 259 Q584 259 584 250z"/><path d="M567 250 l1 -10 l4 0 l1 10z"/><circle cx="570" cy="237.6" r="2.4"/><path d="M572 243 L590 258" stroke="${I}" stroke-width="1.3"/><path d="M700 243 Q700 248 708 248 Q716 248 716 243z" opacity=".8"/><rect x="552" y="260" width="36" height="1.6" rx=".8" opacity=".3"/></g>`;
  // --- avlu/meydan: güneşli sıkıştırılmış toprak, kıyı çizgisi, sazlar ---
  s+=`<rect y="264" width="800" height="136" fill="${f1}"/><rect y="264" width="800" height="136" fill="${sun}" opacity=".34"/><rect y="264" width="800" height="136" fill="url(#${uid}hg)" opacity=".5" transform="matrix(1 0 0 -1 0 664)"/>`;
  s+=`<path d="M0 265 Q200 262 400 266 Q600 263 800 266" stroke="${f2}" stroke-width="2.4" fill="none" opacity=".7"/>`;
  for(let i=0;i<40;i++){const x=r()*800,h=5+r()*9;if(x>190&&x<320)continue;s+=`<path d="M${N(x)} 266 q${N((r()-.5)*5)} ${N(-h*.6)} ${N((r()-.5)*6)} ${N(-h)}" stroke="${f2}" stroke-width="1.2" fill="none"/>`}
  // kıyıda küçük, yüzsüz silüetler: su taşıyan ve yürüyenler
  for(const [x,k,t] of [[452,.5,1],[476,.48,0],[640,.44,0],[72,.5,1]])s+=`<g transform="translate(${x} 276) scale(${k})" fill="${I}"><path d="M-6 0 L-5 -30 Q0 -36 5 -30 L6 0z"/><circle cy="-40" r="5"/>${t?`<path d="M-5 -52 Q0 -56 5 -52 L4 -45 L-4 -45z"/>`:""}<ellipse cx="6" cy="1" rx="14" ry="2" opacity=".3"/></g>`;
  // toprakta hafif doku: seyrek taşlar, ince çatlaklar (sağ alt sakin)
  for(let i=0;i<34;i++){const x=r()*800,y=280+r()*100;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(2+r()*5)}" ry="${N(.6+r()*.8)}" fill="${I}" opacity=".1"/>`}
  for(let i=0;i<5;i++){const y=296+i*19;s+=`<path d="M0 ${y} H800" stroke="${I}" stroke-opacity=".06" stroke-width="1"/>`}
  // --- kerpiç kaide (iki basamak) ve kısa öğle gölgesi ---
  s+=`<path d="M180 352 L330 352 L338 359 L192 361z" fill="${I}" opacity=".3"/>`;
  s+=`<rect x="176" y="338" width="156" height="14" fill="${f2}"/><rect x="176" y="338" width="156" height="3" fill="${sun}" opacity=".45"/><rect x="190" y="326" width="128" height="12" fill="${f2}"/><rect x="190" y="326" width="128" height="3" fill="${sun}" opacity=".55"/>`;
  for(let x=176;x<332;x+=19.5)s+=`<path d="M${N(x+(x%2?4:0))} 341 v11" stroke="${I}" stroke-opacity=".4" stroke-width=".9"/>`;
  for(let x=190;x<318;x+=16)s+=`<path d="M${x} 329 v9" stroke="${I}" stroke-opacity=".4" stroke-width=".9"/>`;
  s+=`<path d="M176 345 H332 M190 338 H318" stroke="${I}" stroke-opacity=".45" stroke-width=".9"/>`;
  // --- bazalt dikilitaş: parmak biçimi, koyu ve hafif parlak ---
  s+=`<path d="${TAS}" fill="${I}"/><g clip-path="url(#${uid}hc)">`;
  s+=`<rect x="196" y="70" width="114" height="264" fill="${s1}" opacity=".7"/><rect x="196" y="70" width="114" height="264" fill="url(#${uid}ht)"/>`;
  // bazaltın benekli dokusu
  for(let i=0;i<90;i++)s+=`<circle cx="${N(200+r()*106)}" cy="${N(80+r()*250)}" r="${N(.4+r()*.9)}" fill="${i%2?sun:"#000"}" opacity="${i%2?.13:.3}"/>`;
  // tepedeki kabartma alanı: aşınmış, figürsüz; yalnız oyuk çerçeve ve silik doku
  s+=`<path d="M218 150 L218 124 Q222 98 252 94 Q282 98 288 124 L288 150z" fill="#000" opacity=".28"/><path d="M218 150 L218 124 Q222 98 252 94 Q282 98 288 124 L288 150" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/>`;
  for(let i=0;i<26;i++){const x=224+r()*58,y=106+r()*40;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(2+r()*6)}" ry="${N(1.4+r()*4)}" fill="${i%3?sun:"#000"}" opacity="${i%3?.07:.25}"/>`}
  s+=`<path d="M216 152 H292" stroke="${sun}" stroke-opacity=".35" stroke-width="1"/>`;
  // çivi çentikleri: yatay kuşaklar halinde kısa kama izleri (okunur yazı yok); altta silinmiş düz bölüm
  let cen="",cg="";
  for(let j=0;j<27;j++){const y=159+j*6.2,xa=211-(j>20?1:0),xb=298;
    cg+=`M${xa} ${N(y+3.2)} H${xb}`;
    for(let x=xa+2;x<xb-2;x+=2.6+r()*2.2){
      if(y>268&&y<312&&x>232&&x<282&&r()<.93)continue; // antik çağda silinen sütunlar
      const t=r(),l=1.6+r()*1.8;
      cen+=t<.4?`M${N(x)} ${N(y-1.6)} l1.1 0 l-.55 ${N(l+1.4)}z`:t<.72?`M${N(x)} ${N(y-.6)} l0 1.2 l${N(l+1)} -.6z`:t<.9?`M${N(x)} ${N(y+1.6)} l.9 .5 l${N(l)} ${N(-l)}z`:`M${N(x)} ${N(y-.8)} l1.6 .8 l-1.6 .8z`;
    }}
  s+=`<path d="${cg}" stroke="${sun}" stroke-opacity=".12" stroke-width=".6" fill="none"/><path d="${cen}" fill="${sun}" opacity=".72"/>`;
  s+=`<rect x="232" y="266" width="50" height="46" fill="${sun}" opacity=".05"/>`;
  // yüzeyde ışık: sağ kenar parlaması, soldan düşen cila yansıması
  s+=`<path d="M214 100 Q208 200 211 330" stroke="#000" stroke-opacity=".35" stroke-width="7" fill="none"/></g>`;
  s+=`<path d="M276 90 Q296 106 300 168 Q306 250 304 330" stroke="${sun}" stroke-opacity=".6" stroke-width="1.8" fill="none"/><path d="M232 88 Q252 76 272 87" stroke="${sun}" stroke-opacity=".75" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // --- çiftçi ve kâtip: taşın solunda, uzun etekli, yüzsüz; kâtibin parmağı işaretlerde ---
  s+=`<ellipse cx="150" cy="345" rx="52" ry="5" fill="${I}" opacity=".28"/>`;
  s+=`<g fill="${I}" stroke-linecap="round" stroke-linejoin="round">`;
  // çiftçi: önde eğik durur, omzunda çapa, hasır başlık
  s+=`<path d="M100 343 L104 290 Q102 268 112 262 L124 262 Q133 268 131 290 L134 343z"/><circle cx="118" cy="252" r="7.4"/><path d="M106 249 Q118 238 130 249z"/><path d="M110 268 L98 296 L104 312" stroke="${I}" stroke-width="5.4" fill="none"/><path d="M96 316 L132 232" stroke="${I}" stroke-width="2.2"/><path d="M132 232 l11 3 l-3 6z"/>`;
  s+=`<path d="M104 300 L133 300 M103 322 L134 322" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/><path d="M131 290 L134 343" stroke="${sun}" stroke-opacity=".35" stroke-width="1.2"/>`;
  // kâtip: saçaklı uzun giysi, bir elde kil tablet, öbür kol taşa uzanmış
  s+=`<path d="M146 343 L150 284 Q148 262 158 256 L172 256 Q182 262 180 284 L184 343z"/><circle cx="165" cy="245" r="7.6"/><path d="M158 240 Q165 233 173 240" stroke="${I}" stroke-width="3.4" fill="none"/>`;
  s+=`<path d="M176 262 L196 250 L214 240" stroke="${I}" stroke-width="5.6" fill="none"/><path d="M176 262 L196 250 L213 240.6" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3" fill="none"/>`;
  s+=`<path d="M156 266 L150 290 L160 298" stroke="${I}" stroke-width="5.4" fill="none"/><rect x="156" y="291" width="13" height="10" rx="1.6" fill="${sun}" opacity=".85" transform="rotate(-14 162 296)"/>`;
  s+=`<path d="M149 300 L183 300 M148 314 L184 314 M147 328 L184 328" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M152 258 L182 296" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4"/></g>`;
  // yerde su testisi ve sepet (solda, küçük)
  s+=`<path d="M52 346 q-9 -12 0 -22 l-2 -5 l10 0 l-2 5 q9 10 0 22z" fill="${f2}" stroke="${I}" stroke-width="1.2"/><path d="M50 330 q-3 6 0 12" stroke="${sun}" stroke-opacity=".6" stroke-width="1.4" fill="none"/><ellipse cx="56" cy="347" rx="14" ry="2.4" fill="${I}" opacity=".3"/>`;
  return s;
},
"kannai-muharebesi-mo-216":(P,r)=>{
  // Puglia ovası, Aufidus ırmağı kıyısı, tozlu bir Ağustos sabahı; yüksekten eğik bakış. Soldan sağa ilerleyen sık kare Roma blokları
  // (koyu gövde, düz açık kalkan) içe bükülmüş Kartaca yayının (açık renk gömlekli İberyalı-Galyalılar) cebine girmiş; yayın iki ucunda
  // içe dönen Afrikalı ağır piyade blokları, Roma'nın gerisinden kapanan süvariler. Rüzgâr tozu Romalıların yüzüne (sola) savuruyor.
  // Kırpma: düzen x 60–620, y 140–262; yakın süvariler solda (x<300). Sağ alt yalnız tozlu ova.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  const p=(X,Z)=>[120+X*640-Z*90,146+Z*108-X*6], K=Z=>1.15+Z*.75, L=(a,b)=>`M${N(a[0])} ${N(a[1])}L${N(b[0])} ${N(b[1])}`;
  let s=`<defs><linearGradient id="${uid}kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".08"/><stop offset="1" stop-color="${sun}" stop-opacity=".62"/></linearGradient>`;
  s+=`<linearGradient id="${uid}ko" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".5" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity=".14"/></linearGradient>`;
  s+=`<radialGradient id="${uid}kt"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  // atlı (sağa dörtnal): gövde, boyun-baş, kuyruk, bacaklar, binici ve mızrak
  s+=`<g id="${uid}ka" fill="${I}" stroke="${I}" stroke-linecap="round"><path d="M-12 -3Q-13 -9-6 -9L5 -9L10 -17L15.5 -15L13 -12L10 -6Q10 -1 6 -1L-9 -1z" stroke="none"/><path d="M6 -3L13 2M4 -2L8 5M-9 -3L-16 2M-7 -2L-11 5M-12 -8Q-18 -8-19 -3" stroke-width="1.8" fill="none"/><path d="M-2 -9L-.4 -18L4 -18L4.6 -9z" stroke="none"/><circle cx="2.4" cy="-21" r="2.6" stroke="none"/><path d="M-9 -21L17 -12" stroke-width="1.1"/><circle cx="1" cy="-13" r="3" fill="${sun}" stroke-width=".8"/></g></defs>`;
  // tozlu yaz göğü (yıldızları örter), tozun ardında soluk sabah güneşi
  s+=`<rect width="800" height="150" fill="${s2}"/><rect width="800" height="150" fill="url(#${uid}kg)"/>`;
  s+=`<circle cx="146" cy="66" r="150" fill="url(#${uid}kt)"/><circle cx="146" cy="66" r="24" fill="${sun}" opacity=".85"/>`;
  for(const [x,y,w] of [[250,58,170],[470,84,210],[40,100,150],[610,46,130]])s+=`<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="#fff" opacity=".13"/>`;
  // uzak sırtlar ve tepedeki küçük Kannai yerleşimi (düz damlı evler, alçak duvar)
  s+=`<path d="M0 124Q90 104 190 118Q300 100 420 116Q540 96 640 104Q720 92 800 110L800 136L0 136z" fill="${f1}" opacity=".55"/>`;
  s+=`<path d="M560 130Q640 96 700 100Q760 104 800 124L800 136L560 136z" fill="${f2}" opacity=".7"/>`;
  for(let i=0;i<9;i++){const x=640+i*11+r()*4,h=5+r()*6,w=7+r()*5;s+=`<rect x="${N(x)}" y="${N(103-h+Math.abs(i-4)*.9)}" width="${N(w)}" height="${N(h+3)}" fill="${I}" opacity=".8"/><rect x="${N(x)}" y="${N(103-h+Math.abs(i-4)*.9)}" width="${N(w)}" height="1.2" fill="${sun}" opacity=".5"/>`}
  // ova: güneşte kavrulmuş toprak
  s+=`<rect y="128" width="800" height="272" fill="${f1}"/><rect y="128" width="800" height="272" fill="url(#${uid}ko)"/>`;
  // Aufidus ırmağı: uzak kıyıda ağır ağır kıvrılan ince şerit, sazlar ve söğütler
  const irmak="M0 143Q110 131 230 138Q340 145 450 134Q560 126 660 134Q740 140 800 132";
  s+=`<path d="${irmak}" stroke="${I}" stroke-opacity=".45" stroke-width="8" fill="none"/><path d="${irmak}" stroke="${sun}" stroke-width="5" fill="none" opacity=".9"/><path d="${irmak}" stroke="#fff" stroke-opacity=".5" stroke-width="1" fill="none" stroke-dasharray="30 22"/>`;
  for(let i=0;i<26;i++){const x=10+i*31+r()*18,y=131+Math.sin(x/95)*4+(i%2?7:-6),w=5+r()*7;s+=`<ellipse cx="${N(x)}" cy="${N(y-w*.5)}" rx="${N(w)}" ry="${N(w*.62)}" fill="${i%3?f2:I}" opacity=".85"/>`}
  // tarla izleri ve seyrek anız (sağ altta da yalnız bu hafif doku)
  for(let i=0;i<7;i++){const y=170+i*i*4.4+i*14;s+=`<path d="M0 ${N(y)}Q400 ${N(y-6-i)} 800 ${N(y+3)}" stroke="${I}" stroke-opacity=".07" stroke-width="${N(1+i*.4)}" fill="none"/>`}
  for(let i=0;i<60;i++){const x=r()*800,y=160+r()*224,q=.5+(y-150)/200;s+=`<path d="M${N(x)} ${N(y)}l${N(-1.5*q)} ${N(-4*q)}M${N(x+2*q)} ${N(y)}l${N(q)} ${N(-5*q)}" stroke="${f2}" stroke-width="${N(.7+q*.4)}" opacity=".5"/>`}
  // --- uzak kanat süvarisi: Roma'nın gerisine ırmak boyunca dolanıyor ---
  for(let i=0;i<9;i++){const [x,y]=p(-.07+i*.035+r()*.02,-.02+r()*.1+i*.012);s+=`<ellipse cx="${N(x-14)}" cy="${N(y-2)}" rx="16" ry="4" fill="url(#${uid}kt)"/><use href="#${uid}ka" transform="translate(${N(x)} ${N(y)}) scale(.36)"/>`}
  // --- Roma lejyonları: derin ve sık kare bloklar; öndekiler yayın cebine doğru sıkışıyor ---
  let golge="",er="",kalkan="",mizrak="",sancak="";
  for(let i=0;i<7;i++)for(let j=0;j<5;j++){
    const X0=.045+i*.096,X1=X0+.076,c=1-.42*Math.min(1,Math.max(0,(X0-.3)/.34)),zz=z=>.5+(z-.5)*c,Z0=zz(.15+j*.142),Z1=zz(.15+j*.142+.108);
    const a=p(X0,Z0),b=p(X1,Z0),d=p(X1,Z1),e=p(X0,Z1);
    golge+=`M${N(a[0]-2)} ${N(a[1]-1)}L${N(b[0]+2)} ${N(b[1]-1)}L${N(d[0]+2)} ${N(d[1]+2)}L${N(e[0]-2)} ${N(e[1]+2)}z`;
    for(let f=0;f<3;f++){const Z=Z0+(f+.5)*(Z1-Z0)/3,k=K(Z),u=p(X0+.006,Z),v=p(X1-.004,Z);
      er+=`<path d="${L(u,v)}" stroke-width="${N(k*2)}" stroke-dasharray="0 ${N(k*2.5)}"/>`;
      kalkan+=`<path d="${L([u[0]+k*.9,u[1]+k*.25],[v[0]+k*.9,v[1]+k*.25])}" stroke-width="${N(k*.95)}" stroke-dasharray="0 ${N(k*2.5)}"/>`;
      for(let q=0;q<3;q++){const t=r(),x=u[0]+(v[0]-u[0])*t,y=u[1]+(v[1]-u[1])*t;mizrak+=`M${N(x)} ${N(y)}l${N(k*1.2)} ${N(-k*4.2)}`}}
    if((i+j*2)%5==1){const m=p(X0+.04,(Z0+Z1)/2),h=13+Z0*9;sancak+=`<path d="M${N(m[0])} ${N(m[1])}l0 ${N(-h)}" stroke="${I}" stroke-width="1.4"/><rect x="${N(m[0]-3.4)}" y="${N(m[1]-h)}" width="6.8" height="${N(h*.36)}" fill="${sun}" stroke="${I}" stroke-width=".7"/>`}
  }
  s+=`<path d="${golge}" fill="${I}" opacity=".42"/><g fill="none" stroke="${I}" stroke-linecap="round">${er}</g><g fill="none" stroke="${sun}" stroke-linecap="round" opacity=".92">${kalkan}</g><path d="${mizrak}" stroke="${I}" stroke-width=".8" fill="none" opacity=".8"/>${sancak}`;
  // --- Kartaca merkezi: içe bükülmüş yay; açık gömlekli, gevşek saflı İberyalı ve Galyalılar Romalıları cebe alıyor ---
  let govde="",bas="",yuvar="",kargi="",toz="";
  for(let q=0;q<4;q++)for(let i=0;i<=66;i++){
    const t=(i/66-.5)*3.66+(r()-.5)*.03,g=1+q*.1+(r()-.5)*.03,X=.6+.165*g*Math.cos(t),Z=.5+.5*g*Math.sin(t),k=K(Z)*1.2,[x,y]=p(X,Z);
    govde+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(k)}"/>`;bas+=`<circle cx="${N(x-.2)}" cy="${N(y-k*1.15)}" r="${N(k*.62)}"/>`;
    if(q==0)yuvar+=`<circle cx="${N(x-k*.9)}" cy="${N(y+k*.2)}" r="${N(k*.7)}"/>`;
    if(r()<.3)kargi+=`M${N(x)} ${N(y)}l${N(-k*1.6)} ${N(-k*4.4)}`;
    if(q==0&&i%6==3)toz+=`<ellipse cx="${N(x-k*3)}" cy="${N(y-3)}" rx="${N(16+Z*10)}" ry="${N(5+Z*3)}" fill="url(#${uid}kt)"/>`}
  s+=toz+`<g fill="#fff" opacity=".86">${govde}</g><g fill="${I}">${bas}</g><g fill="${f2}" stroke="${I}" stroke-width=".5">${yuvar}</g><path d="${kargi}" stroke="${I}" stroke-width=".8" fill="none" opacity=".75"/>`;
  // --- Afrikalı ağır piyade: yayın iki ucunun gerisinde bekleyen sık bloklar içe dönüp Roma'nın yanlarına yöneliyor ---
  for(const [Zb,yon] of [[-.085,1],[1.0,-1]])for(let b=0;b<2;b++){
    const X0=.3+b*.115,X1=X0+.1,a=p(X0,Zb),c=p(X1,Zb),d=p(X1,Zb+.085),e=p(X0,Zb+.085),k=K(Zb+.04);
    s+=`<path d="M${N(a[0]-2)} ${N(a[1]-1)}L${N(c[0]+2)} ${N(c[1]-1)}L${N(d[0]+2)} ${N(d[1]+2)}L${N(e[0]-2)} ${N(e[1]+2)}z" fill="${I}" opacity=".5"/>`;
    for(let f=0;f<3;f++){const Z=Zb+.014+f*.028,u=p(X0+.006,Z),v=p(X1-.004,Z),ic=(yon>0?f==2:f==0);
      s+=`<path d="${L(u,v)}" stroke="${f2}" stroke-width="${N(k*2.1)}" stroke-dasharray="0 ${N(k*2.4)}" stroke-linecap="round"/><path d="${L([u[0],u[1]-k*.9],[v[0],v[1]-k*.9])}" stroke="${I}" stroke-width="${N(k*1.1)}" stroke-dasharray="0 ${N(k*2.4)}" stroke-linecap="round"/>`;
      if(ic)s+=`<path d="${L([u[0],u[1]+yon*k*.9],[v[0],v[1]+yon*k*.9])}" stroke="#fff" stroke-opacity=".85" stroke-width="${N(k*1.2)}" stroke-dasharray="0 ${N(k*2.4)}" stroke-linecap="round"/>`}
    let kg="";for(let q=0;q<9;q++){const u=p(X0+.008+q*.0105,Zb+(yon>0?.085:0));kg+=`M${N(u[0])} ${N(u[1])}l${N(k*1.4)} ${N(yon*k*5.2)}`}
    s+=`<path d="${kg}" stroke="${I}" stroke-width="1" fill="none"/>`}
  // --- yakın kanat süvarisi: dağılan Roma atlılarının yerinden, arkadan kapanıyor (solda; sağ alt boş) ---
  for(const [x,y,q] of [[250,279,.74],[196,290,.84],[232,304,.92],[138,286,.8],[150,312,1.02],[84,300,.94],[70,326,1.1],[22,308,.98]]){
    s+=`<ellipse cx="${N(x-34*q)}" cy="${N(y-4*q)}" rx="${N(40*q)}" ry="${N(9*q)}" fill="url(#${uid}kt)"/><ellipse cx="${N(x)}" cy="${N(y+5*q)}" rx="${N(17*q)}" ry="${N(2.4*q)}" fill="${I}" opacity=".3"/><use href="#${uid}ka" transform="translate(${x} ${y}) scale(${q})"/>`}
  // --- rüzgârın kaldırdığı toz: güneydoğudan Romalıların yüzüne, sola doğru ---
  for(let i=0;i<9;i++){const x=640-i*58+r()*40,y=150+r()*100,w=120+r()*110;s+=`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(w)}" ry="${N(7+r()*7)}" fill="url(#${uid}kt)" opacity=".7"/>`}
  for(let i=0;i<16;i++){const x=120+r()*640,y=150+r()*120,w=40+r()*70;s+=`<path d="M${N(x)} ${N(y)}q${N(-w/2)} -3 ${N(-w)} 1" stroke="${sun}" stroke-opacity=".3" stroke-width="1.3" fill="none" stroke-linecap="round"/>`}
  s+=`<ellipse cx="690" cy="250" rx="190" ry="26" fill="url(#${uid}kt)" opacity=".5"/>`;
  return s;
},
"kapalicarsinin-dogusu-1461":(P,r)=>{
  // Cevahir Bedesteni'nin içi, sabah (1461 dolayı): kalın taş ayaklar ve sivri kemerler üstünde sıra sıra küçük kubbeler; kubbe eteğindeki
  // pencerelerden loş salona süzülen ışık huzmeleri. Arka duvarda kemerli dolap-dükkânlar (ipek topları, asılı halı, gümüş kaplar, kılıçlar),
  // sedirde oturan esnaf; ortada halıyı havaya kaldıran tellal ve çevresinde müşteriler. Sol önde açık mücevher sandığı, kumaş topları,
  // terazili kuyumcu. Sağ alt köşe yıl yazısı için boş: yalnız taş zemin ve soluk ışık.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><linearGradient id="${uid}bh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".6" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity=".04"/></linearGradient>`;
  s+=`<linearGradient id="${uid}bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f2}"/><stop offset=".55" stop-color="${f1}"/><stop offset="1" stop-color="${s2}" stop-opacity=".9"/></linearGradient>`;
  s+=`<linearGradient id="${uid}bz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s2}"/><stop offset=".3" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<radialGradient id="${uid}bk" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="${s2}"/><stop offset=".55" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></radialGradient>`;
  s+=`<radialGradient id="${uid}bp"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`;
  // loş iç mekân (yıldızları örter), arka duvar ve taş sıraları
  s+=`<rect width="800" height="392" fill="${I}"/><rect y="56" width="800" height="56" fill="${f2}" opacity=".55"/><rect y="110" width="800" height="156" fill="url(#${uid}bd)"/>`;
  for(let y=124;y<172;y+=12)s+=`<path d="M0 ${y}H800" stroke="${I}" stroke-opacity=".2" stroke-width="1" stroke-dasharray="${N(26+r()*10)} 1.5"/>`;
  // --- kubbeler: beş göz, her birinin eteğinde beş küçük pencere ---
  const isik=[];
  for(let i=0;i<5;i++){const cx=80+160*i;
    s+=`<path d="M${cx-72} 112 A72 50 0 0 1 ${cx+72} 112z" fill="url(#${uid}bk)"/>`;
    for(const q of [-44,-22,0,22,44])s+=`<path d="M${cx} 62 Q${cx+q*1.1} 76 ${cx+q*1.45} 110" fill="none" stroke="${I}" stroke-opacity=".28" stroke-width="1"/>`;
    s+=`<ellipse cx="${cx}" cy="106" rx="67" ry="9" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.4"/><circle cx="${cx}" cy="63.5" r="2.4" fill="${I}" opacity=".6"/>`;
    for(const a of [-60,-30,0,30,60]){const sa=Math.sin(a*Math.PI/180),ca=Math.cos(a*Math.PI/180),wx=cx+60*sa,wy=103-15*ca,w=3+3.4*ca;
      s+=`<circle cx="${N(wx)}" cy="${N(wy-5)}" r="15" fill="url(#${uid}bp)"/><path d="M${N(wx-w/2)} ${N(wy)}v-8q${N(w/2)} ${N(-w*.8)} ${N(w)} 0v8z" fill="${sun}"/>`;
      if(a==30||a==-30)isik.push([wx,wy-4])}}
  s+=`<path d="M0 112H800" stroke="${sun}" stroke-opacity=".3" stroke-width="2"/>`;
  // --- arka duvar: kemerli dolap-dükkânlar ve mallar ---
  const renk=[[sun,.92],[s2,1],["#fff",.7],[f1,1],[sun,.6]], tur=[0,1,2,0,0,2,1,0,3,0];
  for(let j=0;j<10;j++){const x=160*(j>>1)+(j%2?112:48),t=tur[j];
    s+=`<path d="M${x-27} 248V196Q${x-27} 177 ${x} 172Q${x+27} 177 ${x+27} 196V248z" fill="${f2}" stroke="${sun}" stroke-opacity=".34" stroke-width="1.4"/><path d="M${x-27} 248V196Q${x-27} 177 ${x} 172" fill="none" stroke="${I}" stroke-opacity=".5" stroke-width="3"/>`;
    if(t==0){ // raflarda ipek topları
      for(let k=0;k<3;k++){const y=202+k*15;s+=`<path d="M${x-23} ${y}H${x+23}" stroke="${I}" stroke-width="1.6"/>`;
        for(let b=x-21;b<x+15;){const w=6+r()*5,c=renk[Math.floor(r()*5)],n=1+(r()<.5);
          for(let m=0;m<n;m++)s+=`<rect x="${N(b)}" y="${N(y-5.4-m*4.6)}" width="${N(w)}" height="4.2" rx="2.1" fill="${c[0]}" opacity="${c[1]}"/>`;b+=w+1.2}}}
    else if(t==1){ // asılı halı
      s+=`<rect x="${x-17}" y="183" width="34" height="50" fill="${s2}"/><rect x="${x-14}" y="186" width="28" height="44" fill="none" stroke="${sun}" stroke-width="1.6" opacity=".9"/><path d="M${x} 192l8 16l-8 16l-8-16z" fill="${sun}" opacity=".8"/><path d="M${x} 200l4 8l-4 8l-4-8z" fill="${f2}"/><path d="M${x-17} 235H${x+17}" stroke="${sun}" stroke-width="3.4" stroke-dasharray="1 1.6" opacity=".8"/>`}
    else if(t==2){ // gümüş kaplar, ibrikler, tepsiler
      for(let k=0;k<3;k++){const y=202+k*15;s+=`<path d="M${x-23} ${y}H${x+23}" stroke="${I}" stroke-width="1.6"/>`;
        for(let b=x-18;b<x+20;b+=9+r()*3){const h=5+r()*5;s+=r()<.5?`<path d="M${N(b-2.6)} ${y-1}q-1.6 ${N(-h*.6)} 1.4 ${N(-h*.7)}v${N(-h*.3)}h2.4v${N(h*.3)}q3 ${N(h*.1)} 1.4 ${N(h*.7)}z" fill="${sun}" opacity=".9"/>`:`<ellipse cx="${N(b)}" cy="${N(y-1-h*.45)}" rx="3.4" ry="${N(h*.45)}" fill="#fff" opacity=".75"/>`}}}
    else{ // asılı eğri kılıçlar ve gümüş kemer
      for(const q of [-13,-4,5,14])s+=`<path d="M${x+q} 186q7 22-1 44" fill="none" stroke="${sun}" stroke-width="1.8" stroke-linecap="round" opacity=".9"/><path d="M${x+q-2.6} 189h5.4" stroke="#fff" stroke-width="1.6" opacity=".8"/>`;
      s+=`<path d="M${x-21} 238H${x+21}" stroke="${sun}" stroke-width="3" stroke-dasharray="4 1.4" opacity=".75"/>`}}
  // sedir (dükkân önü ahşap peyke) ve oturan esnaf
  s+=`<rect y="248" width="800" height="18" fill="${I}" opacity=".62"/><path d="M0 248H800" stroke="${sun}" stroke-opacity=".4" stroke-width="1.3"/>`;
  const otur=(x,y,k,c)=>`<g transform="translate(${N(x)} ${N(y)}) scale(${k})"><path d="M-9 0Q-10-11-3.4-14.4L3.4-14.4Q10-11 9 0z" fill="${c}"/><circle cy="-17.6" r="3.2" fill="${I}"/><ellipse cy="-20.4" rx="4.3" ry="2.5" fill="${sun}"/></g>`;
  for(const [x,c] of [[62,I],[214,s2],[386,I],[540,I],[742,s2],[696,I]])s+=otur(x,249,1,c);
  // taş zemin: derzler, hafif parıltı
  s+=`<rect y="266" width="800" height="126" fill="url(#${uid}bz)"/>`;
  for(const y of [278,294,316,346])s+=`<path d="M0 ${y}H800" stroke="${I}" stroke-opacity=".16" stroke-width="1"/>`;
  for(let k=-9;k<10;k++)s+=`<path d="M${400+k*64} 266L${400+k*150} 392" stroke="${I}" stroke-opacity=".13" stroke-width="1"/>`;
  // --- ışık huzmeleri (sağ üstten sol alta), zeminde ışık gölcükleri, toz zerreleri ---
  for(const [wx,wy] of isik){const bx=wx-92-r()*16,by=282+r()*16,g=20+r()*8;
    s+=`<path d="M${N(wx-2.4)} ${N(wy)}L${N(wx+2.4)} ${N(wy)}L${N(bx+g)} ${N(by)}L${N(bx-g)} ${N(by)}z" fill="url(#${uid}bh)" opacity="${N(.6+r()*.3)}"/><ellipse cx="${N(bx)}" cy="${N(by)}" rx="${N(g*1.5)}" ry="6" fill="${sun}" opacity=".2"/>`;
    for(let m=0;m<6;m++){const u=.25+r()*.65;s+=`<circle cx="${N(wx+(bx-wx)*u+(r()-.5)*g*u)}" cy="${N(wy+(by-wy)*u)}" r="${N(.5+r()*.6)}" fill="#fff" opacity="${N(.3+r()*.4)}"/>`}}
  // --- ön sıra: kalın ayaklar, sivri kemerler (iki renkli kemer taşları), demir gergiler ---
  let ag="M0 112H800V186H0z",kk="";
  for(let i=0;i<5;i++){const a=160*i+18,b=a+124,c=a+62,d=`M${a} 186Q${a} 140 ${c} 127Q${b} 140 ${b} 186`;ag+=d+"z";kk+=d}
  s+=`<path d="${ag}" fill="${f2}" fill-rule="evenodd"/><path d="${kk}" fill="none" stroke="${I}" stroke-width="9" opacity=".55"/><path d="${kk}" fill="none" stroke="${sun}" stroke-width="8" stroke-dasharray="8 9" opacity=".5"/><path d="${kk}" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width="1"/>`;
  for(let i=0;i<5;i++)s+=`<path d="M${160*i+18} 184H${160*i+142}" stroke="${I}" stroke-width="1.8"/>`;
  for(let i=0;i<6;i++){const x=160*i;
    s+=`<rect x="${x-18}" y="186" width="36" height="80" fill="${f2}"/><rect x="${x+11}" y="186" width="7" height="80" fill="${sun}" opacity=".22"/><rect x="${x-18}" y="186" width="9" height="80" fill="${I}" opacity=".4"/>`;
    for(let y=198;y<262;y+=12)s+=`<path d="M${x-18} ${y}H${x+18}" stroke="${I}" stroke-opacity=".35" stroke-width="1"/>`;
    s+=`<rect x="${x-22}" y="180" width="44" height="7" fill="${f2}"/><path d="M${x-22} 180H${x+22}" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3"/><rect x="${x-22}" y="262" width="44" height="7" fill="${I}"/><path d="M${x-22} 262H${x+22}" stroke="${sun}" stroke-opacity=".3" stroke-width="1"/>`}
  // --- ayaktaki müşteriler ve ortada halıyı kaldıran tellal ---
  const kisi=(x,y,k,c,t)=>`<g transform="translate(${N(x)} ${N(y)}) scale(${k})"><ellipse cy="0" rx="9" ry="1.6" fill="${I}" opacity=".35"/><path d="M-5.4 0L-4.4-22Q0-27 4.4-22L5.4 0z" fill="${c}"/><circle cy="-29.4" r="3.3" fill="${I}"/><ellipse cy="-32.4" rx="4.4" ry="2.6" fill="${t}"/></g>`;
  for(const [x,y,k,c,t] of [[52,270,1,I,sun],[98,268,.94,s2,"#fff"],[232,269,1,I,sun],[262,268,.92,sun,I],[352,269,1,I,sun],[370,268,.9,s2,"#fff"],[440,269,1,I,sun],[456,268,.9,I,"#fff"],[566,268,.96,I,sun],[592,269,1,s2,sun],[606,268,.9,I,"#fff"],[716,268,.95,I,sun]])s+=kisi(x,y,k,c,t);
  s+=kisi(402,270,1.08,I,sun)+`<path d="M398 244L392 220M406 244L414 220" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/>`;
  s+=`<g transform="translate(403 219) rotate(-4)"><rect x="-17" y="-25" width="34" height="26" fill="${sun}"/><rect x="-14" y="-22" width="28" height="20" fill="${s2}"/><path d="M0-20l8 8l-8 8l-8-8z" fill="${sun}"/><path d="M-17-25V1M17-25V1" stroke="${I}" stroke-width="2.4" stroke-dasharray="1 1.6" opacity=".7"/></g>`;
  // --- sol ön: mücevher sandığı, kumaş topları, terazili kuyumcu ---
  s+=`<ellipse cx="150" cy="336" rx="150" ry="9" fill="${I}" opacity=".3"/>`;
  s+=`<path d="M34 300L42 274H104L112 300z" fill="${I}"/><path d="M45 278H101M40 292H106" stroke="${sun}" stroke-opacity=".7" stroke-width="1.6"/><rect x="34" y="300" width="78" height="34" fill="${I}"/><path d="M34 308H112M34 326H112M52 300V334M94 300V334" stroke="${sun}" stroke-opacity=".7" stroke-width="1.8"/><rect x="69" y="311" width="8" height="9" rx="1.5" fill="${sun}"/>`;
  s+=`<path d="M38 300Q73 290 108 300z" fill="${sun}" opacity=".9"/>`;
  for(let m=0;m<12;m++){const x=44+r()*58,y=299-r()*5;s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(1+r()*1.2)}" fill="${m%3?"#fff":s2}" opacity=".95"/>`}
  for(const [x,y,w,c,o] of [[124,324,70,sun,.92],[130,313,62,s2,1],[122,302,58,"#fff",.72],[136,291,48,f2,1]])s+=`<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="${c}" opacity="${o}"/><circle cx="${x+w-5}" cy="${y+5}" r="4.4" fill="none" stroke="${I}" stroke-opacity=".5" stroke-width="1"/><circle cx="${x+w-5}" cy="${y+5}" r="1.6" fill="${I}" opacity=".5"/>`;
  s+=otur(244,334,2.3,I)+`<path d="M256 314Q270 306 281 296" stroke="${I}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  s+=`<g stroke="${sun}" fill="none" stroke-linecap="round"><path d="M282 296V288" stroke-width="2"/><path d="M262 290L302 286" stroke-width="2.2"/><path d="M262 290l-7 18M262 290l7 18M302 286l-7 20M302 286l7 20" stroke-width=".9"/></g><path d="M253 308h18q-9 7-18 0zM293 306h18q-9 7-18 0z" fill="${sun}"/><circle cx="302" cy="304.6" r="1.8" fill="#fff"/>`;
  return s;
},
"lidya-ilk-sikke-mo-600":(P,r)=>{
  // Sardes, gündüz: öne uzanmış açık avuçta ağzı açık aslan başı damgalı iri elektrum sikke ve iki küçük sikke (arka yüzleri zımba çukurlu);
  // arkada Bozdağ sırası, sarp kayalık Sardes akropolü ve eteğinde düz damlı kerpiç evler; akropolün dibinden gelip sağa genişleyen Paktolos çayı,
  // suda kaplarıyla kum çalkalayan küçük yüzsüz figürler; solda ufukta Bin Tepe tümülüsleri ve kavaklar. Sağ alt köşe yalnız sakin su ve kum.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}lg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".4" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}lz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".5" stop-color="${sun}" stop-opacity=".16"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<radialGradient id="${uid}lc" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${sun}"/><stop offset="1" stop-color="${s2}"/></radialGradient></defs>`;
  // gündüz göğü (yıldızları örter), güneş, ince bulutlar
  s+=`<rect width="800" height="240" fill="${s2}"/><rect width="800" height="240" fill="url(#${uid}lz)" transform="matrix(1 0 0 -1 0 240)"/>`;
  s+=`<circle cx="352" cy="104" r="230" fill="url(#${uid}lg)"/><circle cx="352" cy="104" r="22" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w] of [[90,84,150],[196,128,110],[470,66,130],[650,60,120]])s+=`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#fff" opacity=".2"/><rect x="${x+w*.3}" y="${y+7}" width="${w*.5}" height="3" rx="1.5" fill="#fff" opacity=".13"/>`;
  // uzak Bozdağ sırası ve solda Bin Tepe tümülüsleri
  s+=`<path d="M0 206 Q60 176 130 190 Q200 150 280 184 Q340 160 420 176 Q500 150 560 170 L800 176 L800 240 L0 240z" fill="${f1}" opacity=".5"/>`;
  for(const [x,w,h] of [[52,54,20],[150,40,13],[232,70,25],[330,34,10]])s+=`<path d="M${x-w} 238 Q${x} ${238-h*2} ${x+w} 238z" fill="${f1}" opacity=".85"/><path d="M${N(x-w*.5)} ${N(238-h*.72)} Q${x} ${N(238-h*1.04)} ${N(x+w*.2)} ${N(238-h*.96)}" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`;
  // --- Sardes akropolü: sarp, oluklu kaya kütlesi; tepede kısa sur ---
  const H=x=>132*Math.exp(-(((x-612)/88)**2))+64*Math.exp(-(((x-742)/62)**2))+30*Math.exp(-(((x-500)/50)**2));
  let ak=`M424 240`,ol="",ay="";
  for(let x=432;x<=800;x+=8){const y=238-H(x)-r()*9;ak+=` L${x} ${N(y)}`;
    if(x>450&&x<790&&(x/8)%2==0){const h=H(x)*(.5+r()*.4);ol+=`M${x} ${N(y+3)} q${N(r()*6-3)} ${N(h*.5)} ${N(r()*8-4)} ${N(h)}`;ay+=`M${x-4} ${N(y+5)} q${N(-2-r()*3)} ${N(h*.3)} -1 ${N(h*.6)}`}}
  s+=`<path d="${ak} L800 240z" fill="${f2}"/><path d="${ol}" stroke="${I}" stroke-opacity=".45" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="${ay}" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M582 ${N(236-H(596))} l0 -7 l5 0 l0 3 l5 0 l0 -3 l5 0 l0 3 l5 0 l0 -3 l5 0 l0 3 l5 0 l0 -3 l5 0 l0 3 l5 0 l0 -3 l5 0 l0 18 l-45 0z" fill="${I}" opacity=".9"/>`;
  // etekte kerpiç evler: düz dam, güneş alan dam çizgisi, küçük kapı
  for(let j=0;j<2;j++)for(let x=452+j*8;x<786;){const w=15+r()*13,h=9+r()*9,y=228+j*9;
    s+=`<rect x="${N(x)}" y="${N(y-h)}" width="${N(w)}" height="${N(h+2)}" fill="${j?I:f1}"/><path d="M${N(x-1)} ${N(y-h)} l${N(w+2)} 0" stroke="${sun}" stroke-opacity="${j?.55:.4}" stroke-width="1.4"/><rect x="${N(x+w*.4)}" y="${N(y-4)}" width="2.4" height="4" fill="${j?f1:I}" opacity=".8"/>`;x+=w+2+r()*9}
  // ova: güneşli toprak
  s+=`<rect y="238" width="800" height="162" fill="${f1}"/><rect y="238" width="800" height="162" fill="url(#${uid}lz)"/>`;
  // solda kavak ve çalı sırası
  for(let i=0;i<17;i++){const x=6+i*22+r()*10,h=22+r()*30,w=4+r()*3;s+=`<ellipse cx="${N(x)}" cy="${N(240-h/2)}" rx="${N(i%4==2?w*2.4:w)}" ry="${N(i%4==2?h*.3:h/2)}" fill="${i%2?f2:I}" opacity="${i%2?1:.85}"/><path d="M${N(x+w*.5)} ${N(240-h*.85)} l1 ${N(h*.5)}" stroke="${sun}" stroke-opacity=".28" stroke-width="1.1"/>`}
  // --- Paktolos çayı: akropolün dibinden çıkar, sağa doğru genişler ---
  s+=`<path d="M376 238 Q400 248 428 260 Q452 274 420 302 Q372 340 336 400 L800 400 L800 316 Q680 296 600 272 Q520 252 440 244 Q410 240 392 238z" fill="${sun}" opacity=".55"/>`;
  s+=`<path d="M392 239 Q410 241 440 245 Q520 253 600 273 Q680 297 800 317" stroke="${I}" stroke-opacity=".35" stroke-width="2" fill="none"/><path d="M377 239 Q400 249 427 261 Q450 274 419 302 Q372 340 337 398" stroke="${I}" stroke-opacity=".3" stroke-width="2.4" fill="none"/>`;
  for(let i=0;i<20;i++){const t=r(),y=250+t*128,x=440+t*40+r()*(60+t*280),w=10+t*26+r()*14;s+=`<path d="M${N(x)} ${N(y)} q${N(w*.5)} ${N(-1.5-t*2)} ${N(w)} 0" stroke="#fff" stroke-opacity="${N(.35+r()*.3)}" stroke-width="${N(.9+t)}" fill="none" stroke-linecap="round"/>`}
  // kıyı kumu: çakıllar ve kumda parlayan küçük taneler
  for(let i=0;i<34;i++){const t=r(),x=i%2?400+t*400+r()*30:330+r()*90,y=i%2?246+t*62-r()*8:262+r()*110;if(i%2==0&&x>336+(400-y)*.62)continue;
    s+=i%3?`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(2+r()*3)}" ry="${N(1+r())}" fill="${I}" opacity=".4"/>`:`<circle cx="${N(x)}" cy="${N(y)}" r="${N(.9+r()*.8)}" fill="${sun}" opacity=".9"/>`}
  // suda kum çalkalayanlar: eğilmiş, yüzsüz küçük figürler, ellerinde sığ kap
  const cal=(x,y,q,d)=>`<g transform="translate(${x} ${y}) scale(${q*d} ${q})" stroke="${I}" stroke-linecap="round" fill="none"><ellipse cx="3" cy="0" rx="13" ry="2.2" stroke="#fff" stroke-opacity=".7" stroke-width=".9"/><path d="M-3 0 L-3 -9 M3 0 L2 -9" stroke-width="2.8"/><path d="M0 -10 L9 -17" stroke-width="5.6"/><path d="M8 -16 L12 -7 M6 -15 L15 -8" stroke-width="1.8"/><circle cx="12.6" cy="-19.4" r="2.9" fill="${I}" stroke="none"/><ellipse cx="14.4" cy="-6" rx="6.4" ry="2" fill="${sun}" stroke-width="1"/></g>`;
  s+=cal(466,264,1.45,1)+cal(548,263,1.2,-1)+cal(424,248,.8,1);
  // --- öndeki açık avuç ve sikkeler ---
  s+=`<g transform="translate(222 268) rotate(-9) scale(1.14)" stroke-linecap="round" stroke-linejoin="round">`;
  s+=`<path d="M-90 62 Q20 58 136 22 Q150 40 96 62 Q20 92 -100 96z" fill="${I}" opacity=".13"/>`;
  // kol yeni (kumaş) ve bilek
  s+=`<path d="M-250 52 L-128 -16 L-96 44 L-226 122z" fill="${I}"/><path d="M-132 -20 L-98 44" stroke="${sun}" stroke-opacity=".7" stroke-width="3" fill="none"/><path d="M-142 -14 L-110 48" stroke="${sun}" stroke-opacity=".3" stroke-width="1.6" fill="none"/>`;
  for(let i=0;i<4;i++)s+=`<path d="M${-230+i*24} ${N(50-i*12)} q26 22 30 ${54-i*4}" stroke="${f2}" stroke-width="2" fill="none"/>`;
  const ten=(d,w)=>`<path d="${d}" stroke="${I}" stroke-width="${w+4}" fill="none"/><path d="${d}" stroke="${s2}" stroke-width="${w}" fill="none"/>`;
  s+=ten("M-118 14 L-60 2",50);
  // parmaklar (hafif yukarı kıvrık) ve avuç içi
  s+=ten("M40 30 L96 30 L106 24",19)+ten("M50 9 L118 4 L130 -3",22)+ten("M50 -13 L126 -24 L138 -32",22)+ten("M40 -32 L108 -50 L119 -59",20);
  s+=`<path d="M-66 -30 Q-20 -54 42 -44 Q64 -30 62 8 Q58 40 12 46 Q-40 50 -70 28z" fill="${s2}" stroke="${I}" stroke-width="2"/>`;
  s+=ten("M-38 -36 Q-14 -62 26 -70",23);
  s+=`<path d="M-56 -22 Q-30 -40 -8 -42 M-60 22 Q-30 40 10 38 M56 -26 Q48 0 54 30" stroke="${f1}" stroke-width="2.4" fill="none" opacity=".8"/>`;
  s+=`<path d="M64 -40 L112 -53 M70 -20 L128 -29 M68 2 L120 -1 M-28 -44 Q-8 -64 24 -72" stroke="${sun}" stroke-opacity=".55" stroke-width="2" fill="none"/>`;
  for(const [x,y] of [[84,-43],[96,-19],[92,6],[80,30]])s+=`<path d="M${x} ${y-8} q3 8 1 16" stroke="${f1}" stroke-width="1.6" fill="none" opacity=".8"/>`;
  // küçük sikkeler: düzensiz topak, arka yüzde zımba çukurları
  for(const [x,y,q,a] of [[-50,18,1,-18],[52,22,.88,24]])s+=`<g transform="translate(${x} ${y}) rotate(${a}) scale(${q})"><path d="M-17 2 Q-18 -13 -2 -15 Q16 -16 18 -1 Q19 13 2 15 Q-15 16 -17 2z" fill="${I}" opacity=".5" transform="translate(1.5 3)"/><path d="M-17 2 Q-18 -13 -2 -15 Q16 -16 18 -1 Q19 13 2 15 Q-15 16 -17 2z" fill="url(#${uid}lc)" stroke="${f2}" stroke-width="1.4"/><path d="M-9 -6 l7 -1 l1 9 l-7 1z M2 -3 l8 -1 l1 6 l-8 1z" fill="${f2}" opacity=".85"/><path d="M-13 -6 Q-9 -12 0 -12" stroke="#fff" stroke-width="1.6" fill="none"/></g>`;
  // iri sikke: ağzı açık, sağa bakan aslan başı; alnında ışınlı kabartı, zikzak yele
  s+=`<g transform="translate(2 -8)"><path d="M-44 4 Q-47 -30 -14 -39 Q24 -47 42 -18 Q54 12 30 32 Q4 48 -26 36 Q-42 26 -44 4z" fill="${I}" opacity=".5" transform="translate(3 6)"/>`;
  s+=`<path d="M-44 4 Q-47 -30 -14 -39 Q24 -47 42 -18 Q54 12 30 32 Q4 48 -26 36 Q-42 26 -44 4z" fill="url(#${uid}lc)" stroke="${f2}" stroke-width="2"/>`;
  s+=`<path d="M-38 2 Q-40 -26 -13 -33 Q20 -40 36 -16" stroke="#fff" stroke-width="2.4" fill="none" opacity=".9"/><path d="M40 14 Q30 30 6 37 Q-14 40 -30 28" stroke="${f1}" stroke-width="2" fill="none" opacity=".7"/>`;
  s+=`<g transform="translate(-1 0) scale(1.08)"><path d="M-27 -19 Q-22 -27 -12 -26 L-9 -31 L-3 -27 Q12 -26 22 -15 L31 -9 L29 -2 L9 3 L25 12 L21 19 Q8 25 -5 22 L-27 25z" fill="${f2}"/>`;
  let ye="";for(let j=0;j<3;j++){ye+=`M${-25+j*6.6} ${-17+j}`;for(let k=0;k<6-j;k++)ye+=` l${k%2?-3.6:3.6} 6.4`}
  s+=`<path d="${ye}" stroke="${sun}" stroke-width="1.7" fill="none"/>`;
  s+=`<circle cx="8" cy="-13" r="3.6" fill="${sun}"/><circle cx="8.6" cy="-13" r="1.5" fill="${I}"/><path d="M2 -18 Q8 -21 14 -17" stroke="${sun}" stroke-width="1.3" fill="none"/>`;
  s+=`<path d="M25 -4 l-2.4 5 l-2.6 -4z M18 -2 l-2 4.6 l-2.6 -3.6z M21 10.6 l-1 -5 l-3.4 3z M14 7 l-.4 -4 l-3 2z" fill="${sun}"/><path d="M24 -11 q3 1 4 3 M-4 6 Q2 12 0 20" stroke="${sun}" stroke-width="1.2" fill="none" opacity=".8"/>`;
  s+=`<circle cx="6" cy="-29.4" r="3.2" fill="${f2}"/>`;for(let k=0;k<5;k++){const a=-2.7+k*.56;s+=`<path d="M${N(6+Math.cos(a)*4.4)} ${N(-29.4+Math.sin(a)*4.4)} L${N(6+Math.cos(a)*7.6)} ${N(-29.4+Math.sin(a)*7.6)}" stroke="${f2}" stroke-width="1.4"/>`}
  s+=`</g></g>`;
  // parıltılar
  for(const [x,y,q] of [[-30,-40,1],[58,8,.6],[-62,6,.5]])s+=`<path d="M${x} ${y-9*q} L${x+2*q} ${y-2*q} L${x+9*q} ${y} L${x+2*q} ${y+2*q} L${x} ${y+9*q} L${x-2*q} ${y+2*q} L${x-9*q} ${y} L${x-2*q} ${y-2*q}z" fill="#fff" opacity=".95"/>`;
  s+=`</g>`;
  // ön planda (sol alt) seyrek ot
  let ot="";for(let i=0;i<16;i++){const x=4+r()*120,y=386-r()*5;ot+=`M${N(x)} ${N(y)} q${N(r()*6-3)} -7 ${N(r()*10-5)} ${N(-9-r()*8)}`}
  s+=`<path d="${ot}" stroke="${I}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/>`;
  return s;
},
"nelson-mandela-ozgurluk-1990":(P,r)=>{
  /* Paarl, 11 Şubat 1990, yakıcı yaz öğleden sonrası: Victor Verster'in tel örgüsü ve ardına kadar açık kapısı (kanatlar dışa açık, bariyer kalkık),
     arkada Drakenstein sırtları ve alçak cezaevi yapıları. Kapıdan sola-öne uzanan güneşli yol; yolda el ele iki küçük yüzsüz figür (biri yumruğu havada),
     iki yanda saatlerdir bekleyen kalabalık, kalkmış yumruklar, merdivene çıkmış fotoğrafçı, sehpalı kamera ve flaş parıltıları.
     Yüz, bayrak, amblem, yazı yok. Kırpma: kalabalığın iri kısmı sol altta (x<320); sağ alt yalnız yol ve kuru ot. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N, E=y=>444-384*(y-238)/146, R=y=>496-166*(y-238)/146;
  let s=`<defs><radialGradient id="${uid}mg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".4" stop-color="${sun}" stop-opacity=".3"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<radialGradient id="${uid}mf"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}mz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".2"/><stop offset="1" stop-color="${sun}" stop-opacity=".72"/></linearGradient>`;
  s+=`<linearGradient id="${uid}my" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset="1" stop-color="${sun}" stop-opacity=".08"/></linearGradient>`;
  s+=`<pattern id="${uid}mp" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0L5 5M5 0L0 5" stroke="${I}" stroke-width=".55" stroke-opacity=".7"/></pattern></defs>`;
  // gündüz göğü (yıldızları örter), yakıcı güneş, ince bulutlar
  s+=`<rect width="800" height="244" fill="${s2}"/><rect width="800" height="244" fill="url(#${uid}mz)"/>`;
  s+=`<circle cx="664" cy="82" r="230" fill="url(#${uid}mg)"/><circle cx="664" cy="82" r="22" fill="${sun}" opacity=".96"/>`;
  for(const [x,y,w] of [[90,70,170],[300,104,130],[452,62,110],[210,140,90],[560,150,120]])s+=`<rect x="${x}" y="${y}" width="${w}" height="5.4" rx="2.7" fill="#fff" opacity=".24"/><rect x="${x+w*.25}" y="${y+7.6}" width="${w*.5}" height="3" rx="1.5" fill="#fff" opacity=".15"/>`;
  // Drakenstein sırtları: iki kat sisli dağ
  s+=`<path d="M0 196 L60 170 L120 184 L190 148 L250 172 L300 160 L372 190 L440 166 L520 186 L590 152 L660 178 L730 160 L800 176 L800 240 L0 240z" fill="${f1}" opacity=".5"/>`;
  s+=`<path d="M0 214 Q90 196 170 206 Q270 188 360 208 Q470 196 560 210 Q680 194 800 204 L800 240 L0 240z" fill="${f1}" opacity=".75"/>`;
  // kapının ardı: içeri uzanan yol, alçak cezaevi yapıları, ağaçlar
  for(const [x,w,h] of [[36,92,16],[170,70,20],[286,96,15],[560,84,18],[676,104,15]]){s+=`<rect x="${x}" y="${222-h}" width="${w}" height="${h+16}" fill="${f2}"/><rect x="${x-2}" y="${220-h}" width="${w+4}" height="2.6" fill="${I}"/>`;
    for(let i=0;i<w/14-1;i++)s+=`<rect x="${N(x+7+i*14)}" y="${N(226-h)}" width="5" height="3.4" fill="${sun}" opacity=".4"/>`}
  for(let i=0;i<34;i++){const x=i*25+r()*14-6,h=14+r()*16,w=9+r()*7;if(x>420&&x<520)continue;
    s+=`<rect x="${N(x-.9)}" y="${N(236-h)}" width="1.8" height="${N(h)}" fill="${I}"/><ellipse cx="${N(x)}" cy="${N(236-h)}" rx="${N(w)}" ry="${N(w*.72)}" fill="${i%3?f2:I}" opacity="${i%3?1:.85}"/><path d="M${N(x+w*.3)} ${N(236-h-w*.5)} q${N(w*.4)} ${N(w*.16)} ${N(w*.5)} ${N(w*.5)}" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2" fill="none"/>`}
  // zemin: kuru yaz otu; kapıdan sola-öne açılan güneşli yol
  s+=`<rect y="236" width="800" height="164" fill="${f1}"/><rect y="236" width="800" height="164" fill="url(#${uid}my)"/>`;
  s+=`<path d="M448 214 L492 214 L496 238 L444 238z" fill="${sun}" opacity=".5"/>`;
  s+=`<path d="M444 238 L496 238 L330 384 L60 384z" fill="${f2}"/><path d="M444 238 L496 238 L330 384 L60 384z" fill="${sun}" opacity=".62"/>`;
  s+=`<path d="M496 238 L330 384 M444 238 L60 384" stroke="#fff" stroke-opacity=".4" stroke-width="1.4" fill="none"/>`;
  for(let i=0;i<7;i++){const y=250+i*i*2.6+i*4,a=E(y),b=R(y);s+=`<path d="M${N(a+(b-a)*.2)} ${N(y)} L${N(a+(b-a)*.8)} ${N(y)}" stroke="#fff" stroke-opacity=".2" stroke-width="${N(1+i*.3)}" stroke-linecap="round"/>`}
  // tel örgü: direkler, eğik dikenli tel kolları, baklava örgü
  for(const [a,b] of [[0,432],[508,800]]){s+=`<rect x="${a}" y="206" width="${b-a}" height="31" fill="url(#${uid}mp)"/>`;
    for(const y of [203,206,221,236])s+=`<path d="M${a} ${y} L${b} ${y}" stroke="${I}" stroke-width="${y==203?.8:1.2}" stroke-opacity="${y==203?.6:.85}"${y==203?` stroke-dasharray="1.4 2.6"`:""}/>`;
    for(let x=a+(a?24:8);x<b-(a?0:10);x+=24)s+=`<path d="M${x} 238 L${x} 205 l${a?4:-4} -5" stroke="${I}" stroke-width="2" fill="none"/>`}
  // nöbetçi kulübesi ve kalkık bariyer
  s+=`<rect x="524" y="208" width="36" height="30" fill="${f2}"/><rect x="520" y="204.4" width="44" height="4" fill="${I}"/><rect x="529" y="214" width="11" height="9" fill="${sun}" opacity=".55"/><rect x="546" y="215" width="9" height="23" fill="${I}" opacity=".7"/>`;
  s+=`<path d="M517 233 L537 170" stroke="${I}" stroke-width="3.4" stroke-linecap="round"/><path d="M517 233 L537 170" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" stroke-linecap="butt"/>`;
  // kapı: iki taş sütun (lambalı), ardına kadar dışa açılmış iki demir kanat
  for(const [x,d] of [[432,-1],[498,1]]){const h=x+(d<0?10:0);
    s+=`<rect x="${x}" y="176" width="10" height="63" fill="${I}"/><rect x="${x+(d<0?6.4:0)}" y="176" width="3.6" height="63" fill="${sun}" opacity=".4"/><rect x="${x-2}" y="172" width="14" height="4.4" fill="${I}"/><rect x="${x-1}" y="236" width="12" height="3.4" fill="${I}"/><circle cx="${x+5}" cy="167.6" r="3.8" fill="${sun}"/><circle cx="${x+5}" cy="167.6" r="11" fill="url(#${uid}mg)"/>`;
    s+=`<path d="M${h} 184 l${d*40} 12 l0 62 l${-d*40} -20z" fill="${I}" fill-opacity=".14" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/>`;
    for(let i=1;i<9;i++){const u=i/9;s+=`<path d="M${N(h+d*40*u)} ${N(184+12*u)} l0 ${N(54+8*u)}" stroke="${I}" stroke-width="1.5"/><circle cx="${N(h+d*40*u)}" cy="${N(183+12*u)}" r="1.1" fill="${I}"/>`}
    s+=`<path d="M${h} 208 l${d*40} 15" stroke="${I}" stroke-width="1.8"/>`}
  // flaş ve insan yardımcıları
  const fl=(x,y,k)=>`<circle cx="${N(x)}" cy="${N(y)}" r="${N(13*k)}" fill="url(#${uid}mf)"/><path d="M${N(x)} ${N(y-7*k)} l${N(1.2*k)} ${N(5.8*k)} l${N(5.8*k)} ${N(1.2*k)} l${N(-5.8*k)} ${N(1.2*k)} l${N(-1.2*k)} ${N(5.8*k)} l${N(-1.2*k)} ${N(-5.8*k)} l${N(-5.8*k)} ${N(-1.2*k)} l${N(5.8*k)} ${N(-1.2*k)}z" fill="#fff"/>`;
  const sira=(x0,x1,y,k,o)=>{const d=N(r()*k);let g=`<path d="M${N(x0)} ${y} L${N(x1)} ${y}" stroke="${I}" stroke-width="${N(k)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*1.15)}" stroke-dashoffset="${d}" opacity="${o}"/>`;
    g+=`<path d="M${N(x0)} ${N(y-k*.66)} L${N(x1)} ${N(y-k*.66)}" stroke="${sun}" stroke-width="${N(k*.46)}" stroke-linecap="round" stroke-dasharray="0 ${N(k*2.3)}" stroke-dashoffset="${d}" opacity="${N(o*.8)}"/>`;
    for(let x=x0+k*3;x<x1-k;x+=k*(5+r()*9))g+=`<path d="M${N(x)} ${N(y-k*.7)} l${N(k*.2)} ${N(-k*1.1)}" stroke="${I}" stroke-width="${N(k*.36)}" stroke-linecap="round"/><circle cx="${N(x+k*.2)}" cy="${N(y-k*1.9)}" r="${N(k*.3)}" fill="${I}"/>`;
    return g};
  // sağ yaka: tel boyunca dizilmiş uzak kalabalık (y<270), sehpalı televizyon kamerası
  s+=sira(566,796,243,3.6,.7)+sira(512,770,248,4.4,.8);
  s+=`<path d="M604 268 L611 247 L618 268 M611 247 L611 265" stroke="${I}" stroke-width="1.5" fill="none"/><rect x="602" y="239" width="17" height="8.6" rx="1" fill="${I}"/><rect x="595" y="241.4" width="7" height="4.4" fill="${I}"/><circle cx="595" cy="243.6" r="1.7" fill="${sun}"/>`;
  s+=fl(668,238,.5)+fl(748,236,.4);
  // sol yaka: uzak sıralar
  s+=sira(0,E(243)-44,243,3.6,.7)+sira(0,E(248)-46,248,4.4,.8);
  s+=fl(300,238,.5)+fl(96,237,.5);
  // --- yolda, kapıdan yeni çıkmış el ele iki küçük yüzsüz figür: uzun boylu olan yumruğunu kaldırmış; yola düşen gölgeleri ---
  s+=`<path d="M446 263 L410 275 L430 277 L468 263z" fill="${I}" opacity=".3"/>`;
  s+=`<g transform="translate(463 262) scale(1.25)" fill="${I}" stroke="${I}" stroke-linecap="round" stroke-linejoin="round"><path d="M-3.4 0 L-4 -15 Q-4 -20.6 -1.4 -21 L1.6 -21 Q4.2 -20.6 4 -15 L3.2 0 L.6 0 L0 -10 L-.8 0z" stroke="none"/><circle cy="-24.6" r="2.9" stroke="none"/><path d="M3.4 -19.6 L6.6 -26 L6 -32" stroke-width="2.3" fill="none"/><circle cx="6" cy="-33.4" r="1.9" stroke="none"/>`;
  s+=`<path d="M-3.6 -19 L-7.6 -11" stroke-width="2" fill="none"/><path d="M-13 0 L-14.4 -9 L-13.6 -16.6 Q-13 -19 -10.6 -19 Q-8 -19 -7.6 -16.6 L-7 -9 L-8.4 0z" stroke="none"/><circle cx="-10.6" cy="-22.2" r="2.9" stroke="none"/><path d="M-13.4 -17 L-16.6 -24 L-16 -29" stroke-width="2" fill="none"/><circle cx="-16" cy="-30.2" r="1.7" stroke="none"/>`;
  s+=`<path d="M-.6 -20 L-.6 -12" stroke="#fff" stroke-opacity=".8" stroke-width="1.3"/></g>`;
  // arkalarında kapı ağzında birkaç silik eşlikçi
  for(const [x,q] of [[479,.56],[489,.6]])s+=`<g transform="translate(${x} 247) scale(${q})" fill="${f2}"><path d="M-4 0 L-4.6 -17 Q-4 -22 0 -22 Q4 -22 4.6 -17 L4 0z"/><circle cy="-26" r="3.2"/></g>`;
  // --- sol ön: yol kenarına yığılmış kalabalık (arkadan-öne büyüyen sıralar); yumruklar, şapkalar, fotoğraf makineleri ---
  const kisi=(x,y,q,t,c)=>{let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${N(q)})" fill="${c}" stroke="${c}" stroke-linecap="round"><path d="M-6 0 L-7.6 -24 Q-8 -33 -3 -34 L3 -34 Q8 -33 7.6 -24 L6 0z" stroke="none"/><circle cy="-39.6" r="4.7" stroke="none"/><path d="M2 -43.6 Q5.4 -42 4.6 -37 M4 -33.6 Q7.6 -32 7.4 -24" stroke="${sun}" stroke-opacity=".5" stroke-width="1.3" fill="none"/>`;
    if(t>.8)g+=`<path d="M-5 -32 L-3 -18 L3 -18 L5 -32z" fill="#fff" stroke="none" opacity=".75"/>`;
    else if(t>.7)g+=`<path d="M-5 -32 L-3 -18 L3 -18 L5 -32z" fill="${sun}" stroke="none" opacity=".6"/>`;
    if(t<.3)g+=`<path d="M6 -31 L10.6 -44 L9.6 -55" stroke-width="3.6" fill="none"/><circle cx="9.6" cy="-57.4" r="3.1" stroke="none"/><path d="M11.4 -59 q1.6 2 .4 4.4" stroke="${sun}" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
    else if(t<.4)g+=`<path d="M-6 -31 L-10.6 -44 L-9.6 -55" stroke-width="3.6" fill="none"/><circle cx="-9.6" cy="-57.4" r="3.1" stroke="none"/>`;
    else if(t<.5)g+=`<path d="M6 -30 L11 -36 L6 -41 M-6 -30 L-2 -36 L3 -41" stroke-width="3" fill="none"/><rect x="2" y="-45" width="9" height="6" rx="1" stroke="none"/><circle cx="12.4" cy="-42" r="1.6" fill="${sun}" stroke="none"/>`;
    if(t>.5&&t<.62)g+=`<ellipse cy="-43.4" rx="7.4" ry="1.9" fill="${sun}" stroke="none"/><path d="M-4 -43.6 Q0 -49.6 4 -43.6z" fill="${sun}" stroke="none"/>`;
    return g+`</g>`};
  const col=n=>n%4==1?f2:(n%4==3?f1:I);
  for(let j=0;j<3;j++){const y=254+j*6.6,q=.3+j*.06;let n=j;
    for(let x=R(y)+7+r()*4;x<760-j*70;x+=(11+r()*5)*q)s+=kisi(x,y+r()*2,q*(.92+r()*.16),r(),col(n++))}
  for(let j=0;j<9;j++){const y=254+j*16.6,q=.3+j*.185,x1=E(y)-7*q;let n=j;
    for(let x=-4+r()*8*q;x<x1;x+=(12.6+r()*4)*q){const t=r(),yy=y+r()*4-2;s+=kisi(x,yy,q*(.92+r()*.16),t,col(n++));
      if(t>=.4&&t<.5&&j>0&&j<6&&r()<.5)s+=fl(x+12.4*q,yy-42*q,.5+q*.5)}}
  // merdivene çıkmış fotoğrafçı (kalabalığın üstünden çekiyor) ve flaşı
  s+=`<path d="M262 300 L276 246 L290 300 M267 282 L285 282 M271 265 L281 265" stroke="${I}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M276 246 L296 296" stroke="${I}" stroke-width="1.8"/>`;
  s+=`<g transform="translate(277 266) scale(.8)" fill="${I}" stroke="${I}" stroke-linecap="round"><path d="M-6 0 L-7.6 -24 Q-8 -33 -3 -34 L3 -34 Q8 -33 7.6 -24 L6 0z" stroke="none"/><path d="M-5 -32 L-3 -18 L3 -18 L5 -32z" fill="#fff" stroke="none" opacity=".8"/><circle cy="-39.6" r="4.7" stroke="none"/><path d="M6 -30 L12 -36 L7 -41 M-6 -30 L-1 -36 L4 -41" stroke-width="3" fill="none"/><rect x="3" y="-45.6" width="10" height="6.6" rx="1" stroke="none"/></g>`+fl(289,231,.9);
  // sağ ön: sakin, güneşte kavrulmuş ot ve yol kenarı tutamları
  for(let i=0;i<30;i++){const y=276+r()*104,x=Math.max(R(y),330)+12+r()*440;s+=`<path d="M${N(x)} ${N(y)} l-2 -5 M${N(x+2)} ${N(y)} l1.2 -6" stroke="${f2}" stroke-width="1" opacity=".5"/>`}
  for(let i=0;i<6;i++)s+=`<rect x="${N(470+r()*300)}" y="${N(286+i*16)}" width="${N(40+r()*60)}" height="1.6" rx=".8" fill="${sun}" opacity=".12"/>`;
  return s;
},
"seydi-ali-reis-miratul-memalik-1553":(P,r)=>{
  // Gucerat kıyısı, 1554 sonbaharı, Fil Tufanı'nın ertesi: solda çekilen fırtına bulutları ve sağanak, sığlıkta karaya oturmuş direği kırık iki kadırga;
  // kumsaldan başlayıp hurmalıkların arasından uzak sırtlara, alçak güneşe doğru kıvrılan yol ve yolda küçük bir kafile (kaptan ve yanında kalanlar, yük hayvanları).
  // Sol önde kuma yarı gömülü usturlap ve enkaz parçaları. Sağ alt köşe yıl yazısı için boş: yalnız toprak.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}gg"><stop offset="0" stop-color="${sun}" stop-opacity=".8"/><stop offset=".3" stop-color="${sun}" stop-opacity=".28"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}gd" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="560" y2="0"><stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}gz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}gy" gradientUnits="userSpaceOnUse" x1="280" y1="0" x2="700" y2="0"><stop offset="0" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity=".8"/></linearGradient></defs>`;
  // alçak güneş (uzak sırtların ardında) ve ışıması
  s+=`<circle cx="648" cy="204" r="260" fill="url(#${uid}gg)"/><circle cx="648" cy="204" r="25" fill="${sun}" opacity=".95"/>`;
  // çekilen fırtına: solda yığın bulutlar, altlarında eğik sağanak çizgileri
  let bl="";
  for(const [x,y,q] of [[-10,70,70],[70,52,62],[150,74,54],[230,58,46],[300,84,36],[40,112,58],[130,120,44],[210,112,34],[-20,140,50],[362,70,24],[280,118,22]])bl+=`<circle cx="${x}" cy="${y}" r="${q}"/>`;
  s+=`<g fill="${I}" opacity=".62">${bl}</g><g fill="${I}" opacity=".3"><rect x="-20" y="118" width="330" height="40" rx="20"/><rect x="330" y="96" width="150" height="10" rx="5"/><rect x="430" y="128" width="210" height="8" rx="4"/><rect x="600" y="92" width="190" height="9" rx="4.5"/></g>`;
  s+=`<path d="M250 62 Q300 44 330 66 M352 52 Q372 46 384 62" fill="none" stroke="${sun}" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/><rect x="452" y="135.4" width="150" height="1.4" rx=".7" fill="${sun}" opacity=".4"/><rect x="622" y="100.4" width="130" height="1.4" rx=".7" fill="${sun}" opacity=".45"/>`;
  let yg="";for(let i=0;i<34;i++){const x=-10+r()*210,y=150+r()*30,l=22+r()*26;yg+=`M${N(x)} ${N(y)}l${N(-l*.34)} ${N(l)}`}
  s+=`<path d="${yg}" stroke="#fff" stroke-opacity=".16" stroke-width="1" fill="none"/>`;
  // deniz ve ufuk
  s+=`<rect y="214" width="420" height="130" fill="url(#${uid}gd)"/><rect y="212" width="800" height="5" fill="#fff" opacity=".1"/>`;
  let dl="";for(let i=0;i<30;i++){const y=219+r()*70,x=r()*(350-(y-214)*1.6),w=10+r()*30;dl+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="1.2" rx=".6" fill="${x>170?sun:"#fff"}" opacity="${(.12+x/1100).toFixed(2)}"/>`}
  s+=dl;
  // ufukta bekleyen uzak yelkenler (limanın dışındaki takipçiler): yalnız küçük silüet
  for(const [x,k] of [[36,1],[58,.7],[118,.8]])s+=`<path d="M${x-6*k} 214 h${12*k} l${-2*k} ${3*k} h${-8*k}z M${x-3*k} 213 v${-9*k} h${5*k} v${9*k}z" fill="${I}" opacity=".55"/>`;
  // uzak sırtlar
  const sirt="M350 216 Q420 200 470 205 Q520 210 560 198 Q610 184 664 200 Q720 214 800 192";
  s+=`<path d="${sirt} L800 250 L350 250z" fill="${f1}"/><path d="${sirt}" fill="none" stroke="${sun}" stroke-opacity=".45" stroke-width="1.3"/>`;
  // kadırga çizici: yerel eksen su hattı y=0, kıç solda, mahmuz sağda
  const gemi=(x,y,k,a,kir)=>{
    let g=`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">`;
    let kr="";for(let i=0;i<11;i++){const ox=-36+i*7.6;if(r()<.3)continue;kr+=`M${N(ox)} -5l${N(-7+r()*9)} ${N(9+r()*9)}`}
    g+=`<path d="${kr}" stroke="${I}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
    g+=`<path d="M-64 -24 Q-62 -6 -48 3 L46 3 Q58 1 64 -6 L86 -9.5 L62 -10 L-42 -10 Q-54 -12 -58 -25z" fill="${I}"/>`;
    g+=`<path d="M-60 -22 Q-50 -34 -34 -22 L-34 -10 L-56 -10z" fill="${f2}" stroke="${I}" stroke-width="1.2"/><path d="M-58 -22 Q-50 -31 -37 -22" stroke="${sun}" stroke-opacity=".6" fill="none"/>`;
    g+=`<path d="M-40 -9.6 H62 M-46 -4 H54" stroke="${sun}" stroke-opacity=".5" stroke-width="1" fill="none"/><path d="M-30 -7 H50" stroke="${sun}" stroke-opacity=".3" stroke-width="2.2" stroke-dasharray="1.6 6" fill="none"/>`;
    if(kir){ // ana direk ortasından kırık: üst yarısı serenle birlikte yana devrilmiş, yırtık yelken sarkıyor
      g+=`<path d="M4 -10 V-36 l2 -3 l-3 1 l-2 -3" stroke="${I}" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M6 -34 L38 -15" stroke="${I}" stroke-width="2.2"/><path d="M14 -42 L44 -6" stroke="${I}" stroke-width="1.6"/>`;
      g+=`<path d="M17 -38 L27 -26 L22 -20 L30 -15 L25 -8 L38 -13z" fill="${sun}" opacity=".55"/><path d="M4 -30 L-30 -11 M6 -34 L20 -11" stroke="${I}" stroke-width=".6" stroke-opacity=".8"/>`;
      g+=`<path d="M40 -10 V-40" stroke="${I}" stroke-width="2"/><path d="M26 -30 L60 -47" stroke="${I}" stroke-width="1.5"/><path d="M28 -30 L42 -37 L40 -27 L35 -24 L33 -18z M46 -39 L58 -45 L55 -36 L50 -34z" fill="${sun}" opacity=".5"/><path d="M40 -40 L64 -8 M40 -40 L22 -10" stroke="${I}" stroke-width=".6" stroke-opacity=".7"/>`;
    }else{ // tek direk ayakta, sereni düşmüş
      g+=`<path d="M8 -10 V-50" stroke="${I}" stroke-width="2.4"/><path d="M-22 -14 L34 -28" stroke="${I}" stroke-width="1.8"/><path d="M-14 -15 L0 -19 L-3 -11z M10 -21 L28 -26 L22 -15 L16 -17 L14 -11z" fill="${sun}" opacity=".5"/><path d="M8 -50 L-40 -11 M8 -50 L52 -10" stroke="${I}" stroke-width=".6" stroke-opacity=".7"/>`;
      g+=`<path d="M44 -10 V-22 l2 -2 l-3 0" stroke="${I}" stroke-width="2" fill="none"/>`}
    return g+`</g>`};
  // açıktaki kadırga: sığlığa oturmuş, yana yatık, yarısı suda
  s+=gemi(72,247,.7,-11,0);
  s+=`<path d="M-4 252 Q34 245 72 251 Q114 257 152 250 L160 264 L-8 266z" fill="url(#${uid}gd)"/><path d="M4 252 Q36 247 70 252 Q110 257 144 252" stroke="#fff" stroke-opacity=".4" stroke-width="1.3" fill="none"/>`;
  // kara: kumsal kıvrımı
  const kiyi="M800 240 L366 240 L366 214 Q338 236 306 262 Q262 294 160 300 Q70 306 0 334";
  s+=`<path d="${kiyi} L0 392 L800 392z" fill="url(#${uid}gz)"/><path d="M366 214 Q338 236 306 262 Q262 294 160 300 Q70 306 0 334" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="3.4"/>`;
  s+=`<path d="M358 216 Q330 238 298 260 Q256 288 156 293 Q66 299 0 324 M348 216 Q322 236 290 255 Q250 280 150 285 Q60 291 0 314" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2" stroke-dasharray="26 9"/>`;
  s+=`<ellipse cx="648" cy="250" rx="280" ry="40" fill="url(#${uid}gg)" opacity=".3"/>`;
  // yol: kumsaldan uzak sırtlara, güneşe doğru kıvrılıp incelir
  s+=`<path d="M262 300 Q330 262 420 264 Q500 266 540 246 Q580 226 640 224 Q690 222 716 210 L720 211 Q694 225 642 228 Q590 231 554 252 Q508 278 424 278 Q350 278 296 312z" fill="url(#${uid}gy)"/>`;
  s+=`<path d="M290 296 Q340 271 420 271 Q500 271 546 250" fill="none" stroke="${I}" stroke-opacity=".28" stroke-width="1" stroke-dasharray="7 9"/>`;
  // hurma ağaçları (yol boyunca ve kıyıda)
  const hurma=(x,y,h,e)=>{let g=`<path d="M${x} ${y} Q${N(x+e*.4)} ${N(y-h*.6)} ${N(x+e)} ${N(y-h)}" stroke="${I}" stroke-width="${N(h/16+.8)}" fill="none"/>`,yp="";
    for(let i=0;i<7;i++){const a=-3.4+i*.62+r()*.2,l=h*(.34+r()*.12);yp+=`M${N(x+e)} ${N(y-h)}Q${N(x+e+Math.cos(a)*l*.6)} ${N(y-h+Math.sin(a)*l*.6-l*.3)} ${N(x+e+Math.cos(a)*l)} ${N(y-h+Math.sin(a)*l*.5+l*.2)}`}
    return g+`<path d="${yp}" stroke="${I}" stroke-width="${N(h/22+.8)}" fill="none" stroke-linecap="round"/>`};
  for(const [x,y,h,e] of [[384,244,40,5],[398,247,30,-4],[366,250,24,3],[574,232,22,3],[586,234,17,-2],[474,240,26,4],[690,214,11,1],[700,215,9,-1],[760,236,34,-5],[776,240,25,3]])s+=hurma(x,y,h,e);
  // kıyıdaki büyük kadırga: kumsala bindirmiş, direği kırık
  s+=`<ellipse cx="192" cy="286" rx="92" ry="7" fill="${I}" opacity=".4"/>`+gemi(188,280,1.25,7,1);
  s+=`<path d="M92 274 Q130 284 176 288 Q226 293 266 300 L250 304 Q190 298 96 283z" fill="${f1}"/><path d="M96 275 Q132 285 178 289" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" fill="none"/>`;
  // kumda enkaz: kürekler, kalaslar, fıçı
  s+=`<g stroke="${I}" stroke-linecap="round" fill="none"><path d="M196 322 L246 312" stroke-width="2"/><path d="M240 311 l10 -4 l2 4 l-9 3z" fill="${I}" stroke-width="1"/><path d="M40 352 L78 362 M52 368 L70 349" stroke-width="2.4"/><path d="M262 330 L284 334" stroke-width="2.2"/></g>`;
  s+=`<g transform="translate(226 336) rotate(-12)"><rect x="-9" y="-6" width="18" height="12" rx="4" fill="${f2}" stroke="${I}" stroke-width="1.3"/><path d="M-4 -6V6M4 -6V6" stroke="${sun}" stroke-opacity=".5"/></g>`;
  // kafile: kaptan önde, ardında yanında kalan birkaç kişi ve yük hayvanları (küçük, yüzsüz silüetler)
  const kisi=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-2.6 -13 Q0 -15.4 2.6 -13 L3.4 -3 L1.6 0 L.4 -4 L-1.4 0 L-3.2 -1z" fill="${I}"/><circle cx="0" cy="-16.4" r="2.5" fill="${I}"/><path d="M-2.6 -17.6 Q0 -20.6 2.8 -17.6z" fill="${sun}" opacity=".8"/>${d?`<path d="M5 -17 L4 0" stroke="${I}" stroke-width=".9"/>`:""}<path d="M-1 0 L-12 3.4 L-1 1.6z" fill="${I}" opacity=".32"/></g>`;
  const at=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9 -11 Q-2 -13 6 -11.4 L10 -17 L12.6 -16 L11.6 -12.6 L13.6 -10 L12 -9 L8 -9.6 L7 0 L5.4 0 L4.6 -6 L-6 -6 L-7 0 L-8.6 0 L-9.4 -7 Q-11 -6 -11 -2 L-12 -2 Q-12.4 -9 -9 -11z" fill="${I}"/><path d="M-6 -15.4 H4 Q6 -15.4 6 -13 V-9.4 H-8 V-13 Q-8 -15.4 -6 -15.4z" fill="${sun}" opacity=".75"/><path d="M-1 -15.4V-9.4" stroke="${I}" stroke-width=".8"/><path d="M-9 0 L-22 3.6 L7 1.4z" fill="${I}" opacity=".3"/></g>`;
  s+=kisi(352,279,1.15,0)+at(376,277,1.12)+kisi(396,274,1.1,0)+kisi(410,276,1.05,1)+at(434,274,1.02)+kisi(454,271,1,0)+kisi(486,268,.96,1)+kisi(520,259,.9,1);
  // usturlap: sol önde kuma yarı gömülü (halka, kürsü, ağ ve ibre)
  s+=`<g transform="translate(118 338) rotate(-20)"><ellipse cx="4" cy="30" rx="40" ry="8" fill="${I}" opacity=".4"/>`;
  s+=`<circle cx="0" cy="-37" r="5.4" fill="none" stroke="${sun}" stroke-width="2.2"/><path d="M-7 -27 Q0 -36 7 -27z" fill="${sun}"/>`;
  s+=`<circle cx="0" cy="0" r="28" fill="${f2}" stroke="${sun}" stroke-width="5"/><circle cx="0" cy="0" r="28" fill="none" stroke="${I}" stroke-width="5" stroke-dasharray="1 3.4" opacity=".65"/><circle cx="0" cy="0" r="22.6" fill="none" stroke="${sun}" stroke-opacity=".6" stroke-width=".9"/>`;
  s+=`<circle cx="0" cy="5" r="14" fill="none" stroke="${sun}" stroke-width="1.8"/><path d="M-22 0 H22 M0 -22 V22 M-12 -3 Q0 -15 12 -3" stroke="${sun}" stroke-opacity=".7" stroke-width="1.1" fill="none"/>`;
  s+=`<path d="M-9 14 l3 -5 M10 13 l-2 -6 M-15 -9 l5 2 M14 -11 l-4 3" stroke="${sun}" stroke-width="1.6" stroke-linecap="round"/><path d="M-24 -9 L-21 -12 L24 9 L21 12z" fill="${sun}"/><circle cx="0" cy="0" r="3" fill="${I}" stroke="${sun}" stroke-width="1.2"/>`;
  s+=`<path d="M-17 -19 A26 26 0 0 1 6 -25" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`;
  s+=`<path d="M70 364 Q92 352 116 360 Q140 368 168 356 Q160 372 116 374 Q84 374 70 364z" fill="${f1}"/><path d="M76 363 Q94 354 116 361 Q138 368 162 358" stroke="${sun}" stroke-opacity=".4" fill="none"/>`;
  return s;
},
"sivas-kongresi-1919":(P,r)=>{
  // Eylül 1919 başı, Sivas, serin bozkır sabahı: ortada kongrenin toplandığı iki katlı taş lise binası (düz cephe, sıra pencereler, kırma çatı, orta çıkıntı ve merdiven);
  // kapıya yürüyen küçük yüzsüz delegeler, solda yoldan gelen körüklü yaylı araba ve bir atlı; arkada sade kasaba damları, kavaklar, bozkır sırtları.
  // Kırpma: bina y 118–268, araba sol altta (x<300); sağ alt yalnız güneşli bozkır, yol tozu ve seyrek ot.
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}sg"><stop offset="0" stop-color="${sun}" stop-opacity=".85"/><stop offset=".35" stop-color="${sun}" stop-opacity=".32"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}sz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sun}" stop-opacity=".5"/><stop offset=".5" stop-color="${sun}" stop-opacity=".18"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></linearGradient>`;
  s+=`<linearGradient id="${uid}sd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${I}" stop-opacity="0"/><stop offset="1" stop-color="${I}" stop-opacity=".3"/></linearGradient>`;
  // pencere: koyu cam, açık taş söve, kayıt, sabah yansıması
  s+=`<g id="${uid}sp"><rect x="-6.4" y="-1.6" width="12.8" height="24.4" fill="${sun}"/><rect x="-4.6" width="9.2" height="21" fill="${I}"/><path d="M0 0V21M-4.6 7.4H4.6" stroke="${sun}" stroke-opacity=".7" stroke-width=".9"/><path d="M-3.6 1.4L-1 1.4L-3.6 6z" fill="#fff" opacity=".5"/><rect x="-7.4" y="21.6" width="14.8" height="2" fill="${f2}" opacity=".7"/></g></defs>`;
  // sabah göğü (yıldızları örter), doğudan (soldan) alçak güneş, ince bulutlar
  s+=`<rect width="800" height="260" fill="${s2}"/><rect width="800" height="260" fill="url(#${uid}sz)" transform="matrix(1 0 0 -1 0 260)"/>`;
  s+=`<circle cx="96" cy="176" r="250" fill="url(#${uid}sg)"/><circle cx="96" cy="176" r="20" fill="${sun}" opacity=".95"/>`;
  for(const [x,y,w] of [[210,70,170],[470,96,150],[640,140,120],[300,128,90],[30,110,110]])s+=`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#fff" opacity=".2"/><rect x="${N(x+w*.2)}" y="${y+7}" width="${N(w*.5)}" height="3" rx="1.5" fill="#fff" opacity=".13"/>`;
  // uzak dağlar ve bozkır sırtları
  s+=`<path d="M0 206 L70 186 L130 198 L210 164 L262 188 L340 172 L420 196 L500 158 L560 182 L640 150 L706 178 L760 166 L800 180 L800 262 L0 262z" fill="${f1}" opacity=".5"/>`;
  s+=`<path d="M0 232 Q140 208 300 224 Q470 206 620 222 Q720 212 800 220 L800 264 L0 264z" fill="${f1}" opacity=".85"/>`;
  // kasabanın sade damları (düz ve kırma çatılı alçak evler) ve kavaklar
  const ev=(x,w,h,k)=>{let q=`<rect x="${N(x)}" y="${N(262-h)}" width="${N(w)}" height="${N(h)}" fill="${f2}"/><rect x="${N(x)}" y="${N(262-h)}" width="${N(w*.4)}" height="${N(h)}" fill="${sun}" opacity=".22"/>`;
    q+=k?`<path d="M${N(x-3)} ${N(262-h)} L${N(x+w*.3)} ${N(262-h-8)} L${N(x+w*.7)} ${N(262-h-8)} L${N(x+w+3)} ${N(262-h)}z" fill="${I}"/>`:`<rect x="${N(x-2)}" y="${N(260-h)}" width="${N(w+4)}" height="2.6" fill="${I}"/>`;
    for(let i=0;i<w/11-1;i++)q+=`<rect x="${N(x+5+i*11)}" y="${N(262-h+5)}" width="3" height="4.6" fill="${I}" opacity=".8"/>`;return q};
  for(let i=0;i<9;i++){const x=6+i*17+r()*5;s+=ev(x,18+r()*14,12+r()*14,i%3==1)}
  for(let i=0;i<8;i++){const x=640+i*20+r()*6;s+=ev(x,20+r()*14,11+r()*13,i%3==0)}
  for(const [x,h] of [[22,50],[62,62],[120,54],[136,70],[668,66],[684,52],[742,60],[786,48]]){const w=5+h*.04;s+=`<ellipse cx="${x}" cy="${N(262-h/2)}" rx="${N(w)}" ry="${N(h/2)}" fill="${I}" opacity=".92"/><path d="M${N(x-w*.5)} ${N(262-h*.86)} l${N(-w*.2)} ${N(h*.6)}" stroke="${sun}" stroke-opacity=".35" stroke-width="1.3"/>`}
  // bozkır zemini: güneşli kuru ot, soldan kapıya kıvrılan toprak yol
  s+=`<rect y="262" width="800" height="138" fill="${f1}"/><rect y="262" width="800" height="138" fill="url(#${uid}sz)"/>`;
  s+=`<path d="M0 330 Q150 318 250 300 Q340 284 372 270 L428 270 Q420 290 330 316 Q200 352 0 384z" fill="${sun}" opacity=".3"/>`;
  s+=`<path d="M0 344 Q160 330 280 304 M0 366 Q170 346 300 316" stroke="${I}" stroke-opacity=".22" stroke-width="1.6" fill="none"/>`;
  for(let i=0;i<8;i++)s+=`<path d="M${N(300+r()*500)} ${N(290+i*11+r()*5)} l${N(60+r()*90)} 0" stroke="${I}" stroke-opacity=".1" stroke-width="2"/>`;
  for(let i=0;i<44;i++){const x=r()*800,y=280+r()*104;s+=`<path d="M${N(x)} ${N(y)} l-2 -5 M${N(x+2)} ${N(y)} l1 -6 M${N(x+4)} ${N(y)} l3 -4" stroke="${i%3?f2:sun}" stroke-width="1" opacity="${i%3?.6:.4}"/>`}
  // ================= LİSE BİNASI (kongre binası) =================
  const X0=170,X1=630,YT=152,YB=268;
  s+=`<path d="M${X0} ${YB} L${X1} ${YB} L${X1+120} ${YB+10} L${X0+60} ${YB+10}z" fill="${I}" opacity=".28"/>`;
  // kırma çatı: kiremit sıraları, mahya, bacalar
  s+=`<path d="M${X0-8} ${YT} L${X0+34} 124 L${X1-34} 124 L${X1+8} ${YT}z" fill="${f2}"/><path d="M${X0-8} ${YT} L${X0+34} 124 L${X0+70} 124 L${X0+52} ${YT}z" fill="${sun}" opacity=".16"/>`;
  for(let j=1;j<5;j++)s+=`<path d="M${N(X0-8+j*8.4)} ${N(YT-j*5.6)} L${N(X1+8-j*8.4)} ${N(YT-j*5.6)}" stroke="${I}" stroke-opacity=".5" stroke-width="1"/>`;
  for(let i=0;i<38;i++)s+=`<path d="M${N(X0+40+i*10.2)} 125 l${N((i-18.5)*.56)} 26" stroke="${I}" stroke-opacity=".22" stroke-width=".8"/>`;
  s+=`<path d="M${X0+34} 124 L${X1-34} 124" stroke="${sun}" stroke-opacity=".6" stroke-width="1.6"/>`;
  for(const x of [236,330,470,566])s+=`<rect x="${x-5}" y="112" width="10" height="20" fill="${f2}"/><rect x="${x-5}" y="112" width="4" height="20" fill="${sun}" opacity=".3"/><rect x="${x-7}" y="109.6" width="14" height="3.6" fill="${I}"/>`;
  s+=`<path d="M236 108 q-8 -12 2 -22 q8 -9 0 -20" stroke="#fff" stroke-opacity=".22" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // gövde: güneş alan kesme taş cephe, sağa doğru hafif gölge
  s+=`<rect x="${X0}" y="${YT}" width="${X1-X0}" height="${YB-YT}" fill="${f1}"/><rect x="${X0}" y="${YT}" width="${X1-X0}" height="${YB-YT}" fill="${sun}" opacity=".8"/><rect x="${X0}" y="${YT}" width="${X1-X0}" height="${YB-YT}" fill="url(#${uid}sd)"/>`;
  for(let j=0;j<14;j++){const y=YT+6+j*8;s+=`<path d="M${X0} ${y} L${X1} ${y}" stroke="${I}" stroke-opacity=".1" stroke-width=".8"/>`;
    for(let i=0;i<20;i++)s+=`<path d="M${N(X0+12+i*23+(j%2)*11.5)} ${y} l0 8" stroke="${I}" stroke-opacity=".08" stroke-width=".8"/>`}
  // saçak, kat silmesi, su basman (bodrum) kuşağı, köşe taşları
  s+=`<rect x="${X0-10}" y="${YT-3}" width="${X1-X0+20}" height="6" fill="${I}"/><rect x="${X0-10}" y="${YT-3}" width="${X1-X0+20}" height="1.6" fill="${sun}" opacity=".5"/>`;
  s+=`<rect x="${X0}" y="203" width="${X1-X0}" height="3.4" fill="${f2}" opacity=".75"/><rect x="${X0-3}" y="250" width="${X1-X0+6}" height="18" fill="${f2}"/><rect x="${X0-3}" y="250" width="${X1-X0+6}" height="2" fill="${sun}" opacity=".45"/>`;
  for(const x of [X0,X1-7])for(let j=0;j<12;j++)s+=`<rect x="${x-(j%2?0:1.5)}" y="${YT+4+j*8}" width="${j%2?7:10}" height="7" fill="${f2}" opacity=".3"/>`;
  // pencere sıraları: iki kat × (6 + orta çıkıntı + 6), bodrumda alçak mazgal pencereler
  const kol=[];for(let i=0;i<6;i++){kol.push(196+i*27);kol.push(604-i*27)}
  for(const x of kol){s+=`<use href="#${uid}sp" x="${x}" y="164"/><use href="#${uid}sp" x="${x}" y="216"/>`;
    s+=`<path d="M${x-7.4} 162 L${x+7.4} 162" stroke="${f2}" stroke-opacity=".7" stroke-width="2"/><path d="M${x-7.4} 214 L${x+7.4} 214" stroke="${f2}" stroke-opacity=".7" stroke-width="2"/><rect x="${x-5}" y="255" width="10" height="6" fill="${I}"/>`}
  // orta çıkıntı: öne taşan giriş bölümü, üstte üç pencereli salon, kendi alçak çatısı
  const C=400,W=48;
  s+=`<path d="M${C-W-7} 146 L${C-W+12} 116 L${C+W-12} 116 L${C+W+7} 146z" fill="${f2}"/><path d="M${C-W+12} 116 L${C+W-12} 116" stroke="${sun}" stroke-opacity=".6" stroke-width="1.6"/>`;
  for(let i=0;i<9;i++)s+=`<path d="M${N(C-W+16+i*8)} 117 l${N((i-4)*1.5)} 28" stroke="${I}" stroke-opacity=".25" stroke-width=".8"/>`;
  s+=`<rect x="${C-W}" y="146" width="${W*2}" height="122" fill="${f1}"/><rect x="${C-W}" y="146" width="${W*2}" height="122" fill="${sun}" opacity=".9"/><rect x="${C+W}" y="152" width="9" height="116" fill="${I}" opacity=".28"/>`;
  s+=`<rect x="${C-W-9}" y="143" width="${W*2+18}" height="6" fill="${I}"/><rect x="${C-W-9}" y="143" width="${W*2+18}" height="1.6" fill="${sun}" opacity=".5"/><rect x="${C-W}" y="203" width="${W*2}" height="3.4" fill="${f2}" opacity=".75"/>`;
  for(let j=0;j<14;j++)s+=`<path d="M${C-W} ${154+j*8} L${C+W} ${154+j*8}" stroke="${I}" stroke-opacity=".09" stroke-width=".8"/>`;
  for(const x of [C-W,C+W-6])for(let j=0;j<14;j++)s+=`<rect x="${x}" y="${151+j*8}" width="6" height="7" fill="${f2}" opacity=".28"/>`;
  for(const d of [-27,0,27]){s+=`<use href="#${uid}sp" x="${C+d}" y="162"/><path d="M${C+d-6.4} 160.4 q6.4 -7 12.8 0z" fill="${f2}" opacity=".7"/>`}
  s+=`<path d="M${C-40} 191 L${C+40} 191" stroke="${f2}" stroke-width="2.4" opacity=".7"/>`;
  for(const d of [-30,30])s+=`<use href="#${uid}sp" x="${C+d}" y="216"/>`;
  // kapı: kemerli çift kanat, sahanlık, iki yandan çıkan merdiven ve korkuluk
  s+=`<path d="M${C-15} 252 L${C-15} 222 Q${C} 206 ${C+15} 222 L${C+15} 252z" fill="${f2}"/><path d="M${C-11} 252 L${C-11} 224 Q${C} 212 ${C+11} 224 L${C+11} 252z" fill="${I}"/><path d="M${C} 214 L${C} 252 M${C-11} 226 L${C+11} 226" stroke="${sun}" stroke-opacity=".4" stroke-width="1"/>`;
  s+=`<rect x="${C-34}" y="250" width="68" height="4" fill="${sun}"/><rect x="${C-34}" y="254" width="68" height="14" fill="${f2}"/>`;
  for(let k=0;k<5;k++)s+=`<rect x="${C-34-k*6}" y="${N(254+k*2.8)}" width="${68+k*12}" height="3" fill="${sun}" opacity="${N(.95-k*.09)}"/><rect x="${C-34-k*6}" y="${N(256.4+k*2.8)}" width="${68+k*12}" height=".8" fill="${I}" opacity=".35"/>`;
  s+=`<path d="M${C-34} 240 L${C-34} 252 M${C+34} 240 L${C+34} 252 M${C-34} 240 L${C-18} 240 M${C+34} 240 L${C+18} 240" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  // ================= DELEGELER: fesli/kalpaklı, uzun ceketli küçük yüzsüz silüetler =================
  const adam=(x,y,q,k,b)=>`<g transform="translate(${N(x)} ${N(y)}) scale(${N(q*(b?-1:1))} ${N(q)})" fill="${I}"><ellipse cx="9" cy=".6" rx="13" ry="1.8" opacity=".3"/><path d="M-3.4 0 L-3 -9 L-3.6 -18 Q-3.6 -22 0 -22 Q3.6 -22 3.6 -18 L3.4 -8 L${k?5:3.2} 0 L${k?2.6:.6} 0 L.4 -8 L-.8 0z"/><circle cy="-24.6" r="2.5"/><path d="M-2.3 -26 L-1.9 -29.6 L1.9 -29.6 L2.3 -26z"${k?"":` fill="${f2}" stroke="${I}" stroke-width=".5"`}/><path d="M2.6 -19 L5.4 -12" stroke="${I}" stroke-width="1.7" stroke-linecap="round"/>${k?`<path d="M5.4 -12 L6.6 0" stroke="${I}" stroke-width=".9"/>`:""}</g>`;
  // kapı önünde ve merdivende toplananlar
  for(const [x,y,q,k,b] of [[C-9,252,.6,0,0],[C+8,252,.6,1,1],[C-46,268,.7,1,0],[C-58,269,.7,0,0],[C+52,268.6,.7,0,1]])s+=adam(x,y,q,k,b);
  // yoldan kapıya yürüyenler (ikişer üçer)
  for(const [x,y,q,k,b] of [[318,277,.84,1,0],[304,279,.86,0,0],[286,283,.9,0,0],[232,275,.78,0,0],[220,276,.78,1,0],[498,269.4,.72,0,1],[510,269.6,.72,1,1]])s+=adam(x,y,q,k,b);
  // at: kıvrık boyun, kulak, yele, kuyruk; öndeki ayak kalkık
  const at=(x,y,q,o,ic)=>`<g transform="translate(${x} ${y}) scale(${q})" fill="${I}" opacity="${o}" stroke-linecap="round" stroke-linejoin="round"><path d="M-22 -30 Q-24 -37 -15 -38 Q0 -40 12 -38 Q16 -44 22 -52 Q25 -57 30 -57 L31 -61 L33 -57 Q38 -52 41 -45 Q42 -42 39 -41 Q36 -41 34 -45 Q30 -44 27 -38 Q25 -30 22 -24 Q14 -19 0 -20 Q-12 -19 -20 -22 Q-23 -25 -22 -30z"/><path d="M-17 -23 L-21 -12 L-18 0 M-13 -22 L-11 -11 L-13 0 M14 -22 L15 -11 L13 0 M18 -23 L24 -14 L21 -4" stroke="${I}" stroke-width="3" fill="none"/><path d="M-22 -34 Q-31 -30 -29 -13" stroke="${I}" stroke-width="3" fill="none"/><path d="M15 -42 Q19 -50 25 -56" stroke="${f2}" stroke-width="2" fill="none"/>${ic||""}</g>`;
  // atlı (arabanın önünde, kapıya doğru)
  s+=`<ellipse cx="268" cy="305" rx="26" ry="2.6" fill="${I}" opacity=".3"/>`+at(264,304,.66,1,`<path d="M-5 -37 L-4 -56 Q-4 -60 0 -60 Q4 -60 4 -56 L4 -38 L8 -24 L4.4 -24 L1 -36z"/><circle cy="-64" r="3.8"/><path d="M-3.6 -66 L-3 -71.4 L3 -71.4 L3.6 -66z"/><path d="M3 -55 L13 -44 L24 -48" stroke="${I}" stroke-width="2" fill="none"/>`);
  // ================= YAYLI ARABA: körüklü gövde, iki at, sürücü; tekerlek ardında toz =================
  s+=`<g transform="translate(140 346)"><ellipse cx="14" cy="2" rx="104" ry="6" fill="${I}" opacity=".3"/>`;
  for(let i=0;i<6;i++)s+=`<circle cx="${N(-86-i*12-r()*8)}" cy="${N(-6-r()*12)}" r="${N(7+r()*7)}" fill="${sun}" opacity="${N(.2-i*.026)}"/>`;
  // atlar (arkadaki soluk, öndeki koyu)
  s+=at(74,-8,1,.55)+at(62,0,1,1,`<path d="M10 -38 L12 -21 M-8 -39 L-8 -20" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2"/>`);
  s+=`<path d="M98 -44 L6 -56" stroke="${I}" stroke-width="1" fill="none"/><path d="M52 -26 L6 -22" stroke="${I}" stroke-width="2.2"/>`;
  // gövde, yaylar, körük
  s+=`<path d="M-70 -26 L8 -26 L12 -20 L-74 -20z" fill="${I}"/><path d="M-68 -26 Q-72 -40 -64 -44 L-14 -44 L-10 -26z" fill="${f2}" stroke="${I}" stroke-width="1.6"/><path d="M-62 -40 L-16 -40" stroke="${sun}" stroke-opacity=".4" stroke-width="1.2"/>`;
  s+=`<path d="M-70 -44 Q-78 -72 -52 -76 L-22 -76 Q-10 -74 -12 -60 L-16 -60 L-18 -44z" fill="${I}"/><path d="M-66 -48 Q-70 -68 -52 -72 M-58 -46 Q-60 -66 -46 -72 M-48 -46 Q-48 -64 -38 -72 M-38 -46 Q-36 -62 -28 -72" stroke="${sun}" stroke-opacity=".4" stroke-width="1.1" fill="none"/>`;
  s+=`<path d="M-66 -20 q14 9 28 0 M-22 -20 q12 8 24 0" stroke="${I}" stroke-width="1.6" fill="none"/>`;
  // sürücü (önde, yüksek oturakta) ve içeride bir yolcu
  s+=`<path d="M-8 -44 L-6 -60 Q-6 -64 -2 -64 Q2 -64 2 -60 L3 -46 L10 -44 L10 -41 L-8 -41z" fill="${I}"/><circle cx="-2" cy="-67" r="3"/><path d="M-4.8 -68.6 L-4.2 -72.6 L.4 -72.6 L1 -68.6z" fill="${I}"/><path d="M1 -58 L10 -52" stroke="${I}" stroke-width="1.8"/><circle cx="-34" cy="-54" r="3" fill="${f2}" stroke="${I}" stroke-width=".8"/><path d="M-40 -44 q0 -8 6 -8 q6 0 6 8z" fill="${f2}" stroke="${I}" stroke-width=".8"/>`;
  // tekerlekler
  for(const [x,R] of [[-50,17],[-2,14]]){s+=`<circle cx="${x}" cy="${-R}" r="${R}" fill="none" stroke="${I}" stroke-width="2.6"/><circle cx="${x}" cy="${-R}" r="${R-2.4}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width=".8"/><circle cx="${x}" cy="${-R}" r="2.6" fill="${I}"/>`;
    for(let a=0;a<10;a++)s+=`<path d="M${x} ${-R} l${N(Math.cos(a*.628)*R)} ${N(Math.sin(a*.628)*R)}" stroke="${I}" stroke-width="1"/>`}
  s+=`</g>`;
  // ön planda sol köşede bozkır otu öbekleri
  for(let i=0;i<12;i++){const x=8+r()*200,y=372+r()*24;s+=`<path d="M${N(x)} ${N(y)} q-3 -9 -7 -13 M${N(x)} ${N(y)} q0 -10 2 -16 M${N(x)} ${N(y)} q4 -8 8 -11" stroke="${i%2?I:f2}" stroke-width="1.3" fill="none" opacity=".8"/>`}
  return s;
},
"tambora-patlamasi-yazsiz-yil-1815":(P,r)=>{
  /* Sumbava, 10 Nisan 1815 akşamı: denizin ardında Tambora patlıyor. Kraterden yükselen dev kül sütunu tepede şemsiye gibi yayılıp göğü örtüyor;
     ağızda kor parıltısı, yamaçlardan inen kızgın akıntılar, havada kızgın taşlar, bulutta şimşek, her yana yağan kül. Kıyıda kazıklı evli küçük köy ve palmiyeler,
     denizde yüzen pomza kümeleri ile uzaklaşan küçük bir yelkenli (yüzsüz silüetler). Kırpma: dağ ve sütun ortada-solda; sağ alt yalnız karanlık deniz. */
  const {s2,f1,f2,ink:I,sun,uid}=P, N=OZ_N;
  let s=`<defs><radialGradient id="${uid}vg"><stop offset="0" stop-color="${sun}" stop-opacity=".9"/><stop offset=".3" stop-color="${sun}" stop-opacity=".34"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>`;
  s+=`<linearGradient id="${uid}vd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${I}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}vm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>`;
  s+=`<linearGradient id="${uid}vk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${I}" stop-opacity=".9"/><stop offset="1" stop-color="${I}" stop-opacity="0"/></linearGradient></defs>`;
  const KX=306, KY=206, UF=298;
  // göğü karartan kül örtüsü (üstten aşağı) ve ağzın çevresindeki kor ışıması
  s+=`<rect width="800" height="200" fill="url(#${uid}vk)"/><circle cx="${KX}" cy="${KY-10}" r="250" fill="url(#${uid}vg)" opacity=".55"/>`;
  // uzak adalar (ufukta soluk)
  s+=`<path d="M560 ${UF} Q610 280 660 286 Q700 276 742 284 Q776 288 800 282 L800 ${UF}z" fill="${f1}" opacity=".5"/><path d="M0 ${UF} L0 286 Q30 280 62 290 L84 ${UF}z" fill="${f1}" opacity=".5"/>`;
  // --- kül sütunu ve şemsiye bulut: arka (koyu) katman, orta, öndeki aydınlık kabartılar ---
  const kat=["","",""], alt=[];
  const puf=(x,y,q,k)=>{kat[k]+=`M${N(x-q)} ${N(y)}a${N(q)} ${N(q)} 0 1 0 ${N(q*2)} 0a${N(q)} ${N(q)} 0 1 0 ${N(-q*2)} 0z`};
  // şemsiye: tepede iki yana yayılan geniş örtü
  for(let i=0;i<46;i++){const t=i/45, x=40+t*740, m=Math.abs(x-KX-40)/420, y=74+m*m*34+r()*22-11, q=40-m*14+r()*14;
    puf(x,y-14,q*1.08,0);puf(x+r()*20-10,y+6,q*.86,1);if(r()<.7)alt.push([x+r()*16-8,y+q*.52,q*.6,m])}
  // sütun: ağızdan yukarı genişleyerek yükselir
  for(let i=0;i<30;i++){const t=i/29, y=KY-6-t*128, w=24+t*t*84+t*34, x=KX+Math.sin(t*5.2)*6+t*16;
    puf(x-w*.42+r()*8,y,w*.6+4,0);puf(x+w*.42-r()*8,y,w*.6+4,0);puf(x+r()*w*.5-w*.25,y-2,w*.58+3,1);
    alt.push([x-w*.5+r()*w,y+2,w*.3+4,1-t]);if(i%3==0)alt.push([x+w*.3,y,w*.3+3,1-t])}
  s+=`<path d="${kat[0]}" fill="${f2}"/><path d="${kat[1]}" fill="${f1}"/>`;
  // kabartılar: üstleri gri (s2), sütunun dibine yakın altları kor rengiyle aydınlık
  for(const [x,y,q,m] of alt){const d=Math.hypot(x-KX,y-KY), o=Math.max(0,.62-d/300);
    s+=`<circle cx="${N(x)}" cy="${N(y)}" r="${N(q)}" fill="${s2}" opacity="${(.34+r()*.2).toFixed(2)}"/>`;
    if(o>.04)s+=`<path d="M${N(x-q*.8)} ${N(y+q*.3)} A${N(q)} ${N(q)} 0 0 0 ${N(x+q*.8)} ${N(y+q*.3)}" fill="none" stroke="${sun}" stroke-opacity="${o.toFixed(2)}" stroke-width="${N(1.2+q*.07)}" stroke-linecap="round"/>`}
  // sütunun içinden yükselen kor damarı
  s+=`<path d="M${KX-9} ${KY} Q${KX-4} ${KY-40} ${KX+4} ${KY-78} Q${KX+12} ${KY-52} ${KX+10} ${KY}z" fill="${sun}" opacity=".5"/><path d="M${KX-4} ${KY} Q${KX} ${KY-24} ${KX+3} ${KY-50} Q${KX+6} ${KY-26} ${KX+5} ${KY}z" fill="#fff" opacity=".55"/>`;
  // bulutta volkanik şimşekler
  for(const [x,y,d] of [[236,128,-1],[392,112,1],[330,66,1]]){let g=`M${x} ${y}`,a=x,b=y;for(let i=0;i<5;i++){a+=d*(5+r()*9);b+=7+r()*8;g+=`L${N(a)} ${N(b)}`;if(i==2)g+=`l${N(-d*9)} ${N(8+r()*5)}M${N(a)} ${N(b)}`}
    s+=`<path d="${g}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.3" stroke-linejoin="round"/>`}
  // --- Tambora: geniş, dik yanardağ; ağzı kor ---
  const dag=`M36 ${UF} Q120 286 176 262 Q238 234 ${KX-22} ${KY+2} L${KX-14} ${KY+6} L${KX-4} ${KY+1} L${KX+8} ${KY+7} L${KX+20} ${KY+3} Q372 238 438 266 Q500 288 600 ${UF}z`;
  s+=`<path d="${dag}" fill="url(#${uid}vm)"/>`;
  // yamaç olukları (gölge) ve kor ışığının vurduğu sırtlar
  for(let i=0;i<13;i++){const t=(i+.5)/13, a=-1.25+t*2.5, L=52+r()*40, x=KX+Math.sin(a)*14, y=KY+10;
    s+=`<path d="M${N(x)} ${N(y)} Q${N(x+Math.sin(a)*L*.9)} ${N(y+L*.42)} ${N(x+Math.sin(a)*L*2.3)} ${N(y+L*.86)}" fill="none" stroke="${i%2?I:sun}" stroke-opacity="${i%2?.42:.2}" stroke-width="${i%2?2.2:1.2}" stroke-linecap="round"/>`}
  s+=`<path d="M${KX-22} ${KY+2} L${KX-14} ${KY+6} L${KX-4} ${KY+1} L${KX+8} ${KY+7} L${KX+20} ${KY+3}" fill="none" stroke="${sun}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="${KX}" cy="${KY+2}" rx="30" ry="12" fill="url(#${uid}vg)"/>`;
  // yamaçlardan inen kızgın akıntılar: kor şerit + önünde yuvarlanan kül bulutu
  for(const [d,L,w] of [[-1,118,4.2],[1,96,3.6],[-1,62,2.4],[1,54,2.2]]){const x0=KX+d*(8+w*2), y0=KY+8, x1=x0+d*L, y1=y0+L*.56;
    s+=`<path d="M${x0} ${y0} Q${N(x0+d*L*.34)} ${N(y0+L*.3)} ${N(x1)} ${N(y1)}" fill="none" stroke="${sun}" stroke-opacity=".85" stroke-width="${w}" stroke-linecap="round"/><path d="M${x0} ${y0} Q${N(x0+d*L*.34)} ${N(y0+L*.3)} ${N(x0+d*L*.6)} ${N(y0+L*.42)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${N(w*.36)}" stroke-linecap="round"/>`;
    if(L>90)for(let i=0;i<11;i++){const u=i/10, q=4+u*9+r()*3, px=x1+d*(u*46-30)+r()*4, py=y1+(u*46-30)*.44-q*.7;s+=`<circle cx="${N(px)}" cy="${N(py)}" r="${N(q)}" fill="${f1}"/><circle cx="${N(px-d*q*.2)}" cy="${N(py-q*.25)}" r="${N(q*.72)}" fill="${s2}" opacity="${(.3+r()*.25).toFixed(2)}"/><path d="M${N(px-q*.7)} ${N(py+q*.5)} A${N(q)} ${N(q)} 0 0 0 ${N(px+q*.7)} ${N(py+q*.5)}" fill="none" stroke="${sun}" stroke-opacity=".3" stroke-width="1.2"/>`}}
  // havaya fırlayan kızgın taşlar (yay çizen izler)
  for(let i=0;i<22;i++){const a=-1.15+r()*2.3, L=46+r()*110, x=KX+Math.sin(a)*L, y=KY-18-Math.cos(a)*L*.62+Math.abs(Math.sin(a))*L*.34, q=.8+r()*1.5;
    s+=`<path d="M${N(x)} ${N(y)} l${N(-Math.sin(a)*9)} ${N(-3-r()*5)}" stroke="${sun}" stroke-opacity=".45" stroke-width="${N(q*.8)}" stroke-linecap="round"/><circle cx="${N(x)}" cy="${N(y)}" r="${N(q)}" fill="${r()<.25?"#fff":sun}"/>`}
  // --- deniz: karanlık su, ağzın kor yansıması (sol-orta), dalga çizgileri ---
  s+=`<rect y="${UF}" width="800" height="92" fill="url(#${uid}vd)"/><rect y="${UF-.6}" width="800" height="1.4" fill="${s2}" opacity=".5"/>`;
  for(let i=0;i<34;i++){const t=r(), y=UF+5+t*76, x=KX-30+(r()-.5)*(60+t*150), w=10+r()*30*(1-t*.5);
    if(x+w<330||y<UF+26)s+=`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(1.1+t)}" rx=".7" fill="${sun}" opacity="${(.55-t*.38).toFixed(2)}"/>`}
  for(let i=0;i<30;i++){const y=UF+6+r()*80;s+=`<rect x="${N(r()*780)}" y="${N(y)}" width="${N(14+r()*40)}" height="1" rx=".5" fill="${s2}" opacity="${(.1+r()*.14).toFixed(2)}"/>`}
  // yüzen pomza kümeleri
  for(const [cx,cy,n] of [[86,352,12],[232,366,10],[470,330,8],[640,352,7],[22,322,6]])for(let i=0;i<n;i++)
    s+=`<ellipse cx="${N(cx+(r()-.5)*56)}" cy="${N(cy+(r()-.5)*9)}" rx="${N(1.6+r()*2.6)}" ry="${N(.8+r()*.9)}" fill="${s2}" opacity="${(.4+r()*.4).toFixed(2)}"/>`;
  // --- kıyı köyü (dağın eteğinde, solda): kazıklı, sivri çatılı evler ve palmiyeler ---
  s+=`<path d="M52 ${UF+1} Q110 ${UF-9} 176 ${UF-7} Q230 ${UF-6} 262 ${UF+1}z" fill="${I}"/>`;
  for(const [x,k] of [[96,1],[118,.8],[150,1.1],[176,.75],[202,.9]]){const y=UF-6;
    s+=`<path d="M${N(x-7*k)} ${N(y-5*k)} L${x} ${N(y-15*k)} L${N(x+7*k)} ${N(y-5*k)}z M${N(x-5*k)} ${N(y-5*k)} h${N(10*k)} v${N(4*k)} h${N(-10*k)}z M${N(x-4.4*k)} ${N(y-1*k)} v${N(3.4*k)} M${N(x+4.4*k)} ${N(y-1*k)} v${N(3.4*k)}" fill="${I}" stroke="${I}" stroke-width="1"/><path d="M${x} ${N(y-15*k)} L${N(x+7*k)} ${N(y-5*k)}" stroke="${sun}" stroke-opacity=".7" stroke-width="1.1"/><rect x="${N(x-1)}" y="${N(y-4.4*k)}" width="2" height="2" fill="${sun}" opacity=".9"/>`}
  for(const [x,h] of [[72,24],[132,30],[164,21],[226,26],[244,18]]){let g=`M${x} ${UF-4} q3 ${N(-h*.5)} -1 ${-h}`;for(let i=0;i<7;i++){const a=-1.4+i*.46+r()*.1,L=9+r()*4;g+=`M${x-1} ${UF-4-h} q${N(Math.sin(a)*L*.5)} ${N(-L*.45)} ${N(Math.sin(a)*L)} ${N(-Math.cos(a)*L*.45+3)}`}
    s+=`<path d="${g}" stroke="${I}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`}
  // --- kaçan yelkenli (perahu) ve iki yüzsüz silüet; kor yansımasında ---
  s+=`<g transform="translate(176 338)"><path d="M-26 0 Q-30 -5 -34 -7 L-22 -4 L22 -4 L33 -8 Q30 -2 24 3 L-20 3z" fill="${I}"/><path d="M-2 -4 L-2 -40" stroke="${I}" stroke-width="1.8"/><path d="M-1 -39 L22 -8 L-1 -8z" fill="${f1}"/><path d="M-1 -39 L22 -8" stroke="${sun}" stroke-opacity=".75" stroke-width="1.2"/><path d="M-1 -39 L22 -8 L-1 -8z" fill="${sun}" opacity=".16"/>`;
  s+=`<path d="M-17 -4 l1 -8 l4 0 l1 8z M-9 -4 l1 -7 l3.6 0 l1 7z" fill="${I}"/><circle cx="-14" cy="-14.4" r="2.4" fill="${I}"/><circle cx="-6.4" cy="-13.2" r="2.2" fill="${I}"/><path d="M-12 -10 L-24 2" stroke="${I}" stroke-width="1.4" stroke-linecap="round"/><path d="M-24 4.6 H26" stroke="${sun}" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/></g>`;
  // --- kül yağışı: bütün sahneye eğik, ince taneler ---
  let ky="",kb="";for(let i=0;i<150;i++){const x=r()*800,y=96+r()*286,L=3+r()*6,g=`M${N(x)} ${N(y)}l${N(-L*.3)} ${N(L)}`;if(r()<.5)ky+=g;else kb+=g}
  s+=`<path d="${ky}" stroke="${s2}" stroke-opacity=".6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="${kb}" stroke="#fff" stroke-opacity=".28" stroke-width=".9" stroke-linecap="round" fill="none"/>`;
  return s;
},
};
function scene(h){
  if(NOSCENE)return "";
  const ck=h.id+"|"+LANG+"|"+h.baslik;
  if(sceneCache[ck])return sceneCache[ck].replace(/__U__/g,SCN_P+(++sceneN));
  const [s1,s2,f1,f2,ink,sun]=PAL[h.kategori]||PAL.buluslar, r=rng(h.id), uid="__U__";
  const sx=120+r()*560, sy=90+r()*90;
  let stars="";if(h.sahne!=="gokyuzu"&&h.sahne!=="roket")for(let i=0;i<24;i++)stars+=`<circle cx="${r()*800}" cy="${r()*170}" r="${r()*1.3+.2}" fill="#fff" opacity="${r()*.5}"/>`;
  const svg=`<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(t("illus",{x:h.baslik}))}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>
  <radialGradient id="${uid}s"><stop offset="0" stop-color="${sun}" stop-opacity=".55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>
  <rect width="800" height="450" fill="url(#${uid})"/>${stars}
  ${OZEL_SAHNE[h.id]?OZEL_SAHNE[h.id]({s1,s2,f1,f2,ink,sun,uid},r):`<circle cx="${h.sahne==="roket"?612:sx}" cy="${h.sahne==="roket"?150:sy}" r="170" fill="url(#${uid}s)"/>${h.sahne==="roket"?(r(),""):`<circle cx="${sx}" cy="${sy}" r="${34+r()*16}" fill="${sun}" opacity=".9"/>`}
  <path d="${hill(r,300,70,7,800)}" fill="${f1}"/><path d="${hill(r,360,50,9,800)}" fill="${f2}"/>
  ${motif(h.sahne,ink,sun,r)}`}
  <rect y="384" width="800" height="66" fill="${ink}"/>
  <rect width="800" height="450" fill="url(#${uid})" opacity=".08"/></svg>`;
  sceneCache[ck]=svg;return svg.replace(/__U__/g,SCN_P+(++sceneN));
}

/* ---------- Ana sayfa ---------- */
let state={cat:"hepsi",mode:"bolum"};
try{const s=JSON.parse(localStorage.getItem("zi-state")||"null");if(s)state=Object.assign(state,s)}catch(e){}
function save(){try{localStorage.setItem("zi-state",JSON.stringify(state))}catch(e){}}

function statsHtml(){
  const span2 = ALL.length? (ALL[ALL.length-1].yil-ALL[0].yil) : 0;
  return `<div><strong>${ALL.length}</strong><span>${t("stStories")}</span></div><div><strong>${CATS.length}</strong><span>${t("stSections")}</span></div><div><strong>${nf(span2)}</strong><span>${t("stYears")}</span></div>`;
}
function renderStats(){put($("#stats"),statsHtml())}
function chipsHtml(){
  const all=[{key:"hepsi",ad:t("all")}];
  CATS.forEach(c=>{all.push(c);(c.altBolumler||[]).forEach(a=>{const k=c.key+"/"+a.key;if(ALL.some(h=>h.kategori===c.key&&h.altBolum===a.key))all.push({key:k,ad:catAd(a,k),ust:c.key})})});
  return all.map(c=>{const col=c.key==='hepsi'?'':cc(c.ust||c.key);return `<button class="chip${c.ust?' sub':''}" data-k="${c.key}" aria-pressed="${state.cat===c.key}" style="${col}">${c.key==='hepsi'?'':(c.ust?'<i class="ring"></i>':'<i></i>')}${esc(c.key==='hepsi'||c.ust?c.ad:catAd(c))}</button>`}).join("");
}
function renderChips(){
  put($("#chips"),chipsHtml());
  $("#chips").querySelectorAll("button").forEach(b=>b.onclick=()=>{state.cat=b.dataset.k;save();renderChips();renderShelves()});
  $("#m-bolum").setAttribute("aria-pressed",state.mode==="bolum");$("#m-yil").setAttribute("aria-pressed",state.mode==="yil");
}
function card(h,i,noLead){
  return `<a class="card${i===0&&!noLead?" lead":""}" href="${hrefOf(h)}" style="${cc(h.kategori)}"><div class="pic">${scene(h)}<span class="yr">${yearTxt(h.yil)}</span>${SEEN.has(h.id)?`<span class="seen">${t("seen")}</span>`:""}</div>
  <div class="meta"><span class="label">${esc(catName(h))}</span><span class="label" ${LA(h)} title="${esc(h.yer)}">${hl(upAd(String(h.yer||"").split(",")[0],h))}</span></div>
  <h3 ${LA(h)}>${hl(h.baslik)}</h3><p ${LA(h)}>${hl(h.ozet)}</p><span class="go">${t("read")} <span class="mins">· ${mins(h)} ${t("min")}</span></span></a>`;
}
function ataturkBand(){
  const own=ALL.filter(h=>h.kategori==="ataturk");if(!own.length)return "";
  const others=ALL.filter(h=>ATA_EXTRA.has(h.id)&&h.kategori!=="ataturk");
  const pts=own.concat(others).sort((a,b)=>a.yil-b.yil);
  const STEP=118,W=Math.max(760,pts.length*STEP+40);
  const dots=pts.map((h,i)=>{const x=60+i*STEP,flip=i%2===1;
    return `<a class="life-pt${h.kategori!=="ataturk"?" other":""}${flip?" up":""}" href="${hrefOf(h)}" style="left:${x.toFixed(0)}px" title="${esc(h.baslik)}"><span class="y">${esc(h.yil)}</span><span class="d"></span><span class="t" ${LA(h)}>${esc(h.baslik)}</span></a>`}).join("");
  const c=byKey.ataturk;
  return `<section class="feature" id="ataturk"><div class="feature-head"><span class="label">${t("special")} · ${t("nStories",{n:own.length})}</span><h2>${esc(catAd(c))}<small>1881 – 1938</small></h2>${allLink("ataturk",catAd(c))}<p>${esc(catDesc(c))}</p></div>
    <div class="life" aria-label="${t("lifeAria")}"><div class="life-track" style="width:${W}px"><div class="life-line"></div>${dots}</div></div>
    <div class="grid">${own.map((h,i)=>card(h,i)).join("")}</div>
    ${others.length?`<div class="also"><span class="label">${t("also")}</span>${others.map(h=>`<a ${LA(h)} href="${hrefOf(h)}">${esc(h.baslik)} · ${yearTxt(h.yil)}</a>`).join("")}</div>`:""}</section>`;
}
function renderShelves(){
  if(Q.trim()){
    sceneScope("s");loadAra();
    const r=search(Q);
    $("#shelves").innerHTML=`<section class="shelf" style="--cc:var(--accent)"><div class="res-head"><h2>${esc(t("resTitle",{q:Q.trim(),n:r.length}))}</h2><button type="button" id="clr">${t("clear")}</button></div>${r.length?`<div class="grid">${r.map((h,i)=>card(h,i,true)).join("")}</div>`:`<p class="empty">${t("noRes")}</p>`}</section>`;
    $("#clr").onclick=()=>{Q="";$("#q").value="";renderShelves();$("#q").focus()};
    $("#sr-count").textContent=t("results",{n:r.length});
    return;
  }
  put($("#shelves"),shelvesHtml());
}
const allLink=(k,ad)=>`<a class="shelf-all" href="${homeHref()}" data-k="${k}" aria-label="${esc(t("seeAllAria",{x:ad}))}">${t("seeAll")}</a>`;
// Ana sayfada (tüm bölümler) her rafta en fazla RAF_MAX kart; kalanı "Tümü" ile o bölümde açılır
const RAF_MAX=4;
const moreCard=(k,ad,n)=>`<a class="more-card" href="${homeHref()}" data-k="${k}" aria-label="${esc(t("seeAllAria",{x:ad}))}"><b>${esc(t("moreN",{n}))}</b><span>${t("seeAll")}</span></a>`;
function rafGrid(items,k,ad){const lim=state.cat==="hepsi"?RAF_MAX:Infinity,show=items.slice(0,lim),kalan=items.length-show.length;
  return `<div class="grid">${show.map((h,i)=>card(h,i)).join("")}${kalan>0?moreCard(k,ad,kalan):""}</div>`}
function shelvesHtml(){
  sceneScope("s");
  const list=ALL.filter(inFilter);
  const span=items=>`${yearTxt(items[0].yil)} – ${yearTxt(items[items.length-1].yil)}`;
  let html="";
  if(state.mode==="bolum"){
    for(const c of CATS){if(c.key==="ataturk"){if(state.cat==="hepsi"||state.cat==="ataturk")html+=ataturkBand();continue}const all=list.filter(h=>h.kategori===c.key);if(!all.length)continue;
      const main=all.filter(h=>!h.altBolum);
      let sub="";
      for(const a of (c.altBolumler||[])){const items=all.filter(h=>h.altBolum===a.key);if(!items.length)continue;
        sub+=`<div class="subshelf" id="${a.key}"><div class="subshelf-head"><span class="label">${t("sub")} · ${t("nStories",{n:items.length})} · ${span(items)}</span><h3>${esc(catAd(a,c.key+"/"+a.key))}</h3>${allLink(c.key+"/"+a.key,catAd(a,c.key+"/"+a.key))}<p>${esc(catDesc(a,c.key+"/"+a.key))}</p></div>${rafGrid(items,c.key+"/"+a.key,catAd(a,c.key+"/"+a.key))}</div>`}
      const head = main.length ? `<span class="label">${t("nStories",{n:all.length})} · ${span(all)}</span>` : `<span class="label">${t("nStories",{n:all.length})}</span>`;
      html+=`<section class="shelf" style="${cc(c.key)}"><div class="shelf-head">${head}<h2>${esc(catAd(c))}</h2>${allLink(c.key,catAd(c))}<p>${esc(catDesc(c))}</p></div>${main.length?rafGrid(main,c.key,catAd(c)):""}${sub}</section>`}
  }else{
    for(const e of ERAS.concat([...new Set(list.map(h=>h.donem))].filter(x=>!ERAS.includes(x)))){const items=list.filter(h=>h.donem===e);if(!items.length)continue;
      html+=`<section class="shelf" style="--cc:var(--accent)"><div class="shelf-head"><span class="label">${yearTxt(items[0].yil)} – ${yearTxt(items[items.length-1].yil)}</span><h2>${esc(eraName(e))}</h2><p>${t("eraNote",{n:items.length})}</p></div><div class="grid">${items.map((h,i)=>card(h,i)).join("")}</div></section>`}
  }
  // Telefonda (≤860 px) "rails" sınıfı her bölümü yana kaydırılan rafa çevirir; bölüm filtresi seçiliyken ızgara kalır
  return html?`<div class="${state.cat==="hepsi"?"rails":"flat"}">${html}</div>`:`<p style="padding:40px 0;color:var(--muted)">${t("emptySec")}</p>`;
}
const AYLAR=["ocak","şubat","mart","nisan","mayıs","haziran","temmuz","ağustos","eylül","ekim","kasım","aralık"];
function datedEvents(){const out=[];const re=new RegExp("(\\d{1,2})\\s+("+AYLAR.join("|")+")(?:\\s+(\\d{3,4}))?","gi");
  ALL.forEach(h=>{const seen=new Set();const add=(txt,idx)=>{let m;re.lastIndex=0;while((m=re.exec(txt))){const d=+m[1],mo=AYLAR.indexOf(m[2].toLocaleLowerCase("tr"));const y=m[3]?+m[3]:null;const key=d+"-"+mo;if(d<1||d>31||seen.has(key))continue;seen.add(key);out.push({h,d,mo,y,idx})}};
    add((h._tr||h).yilEtiketi||"",-1);((h._tr||h).kronoloji||[]).forEach((k,i)=>add(k.tarih,i))});return out}
let EVENTS=null;
// "Önce bunu oku": bugün ya da en yakın günlerde yıl dönümü olan hikâye; yoksa editör listesinden güne göre dönen hikâye.
// Seçili dilde çevirisi olan hikâyeler önce gelir; okunmamış olan okunmuşa tercih edilir.
const PICK_DAYS=10;
const EDITOR=["istanbulun-fethi-1453","gobeklitepe-mo-9600","apollo-11-aya-inis-1969","termopylae-gecidi-mo-480","curie-polonyum-radyum-1898","cengiz-han-kurultay-1206","gutenberg-matbaa-1455","malazgirt-meydan-muharebesi-1071","everest-hillary-tenzing-1953","normandiya-cikarmasi-1944","cumhuriyetin-ilani-1923","ibn-battuta-yolculugu-1325","iskender-gordion-dugumu-mo333","cernobil-nukleer-kazasi-1986","waterloo-muharebesi-1815","efes-celsus-kutuphanesi-ms-117","fleming-penisilin-1928","kanuni-sultan-suleyman-adalet-1520"];
function pickStory(skip,off=0,plain=false){
  EVENTS=EVENTS||datedEvents();
  const n=new Date(),now=new Date(n.getFullYear(),n.getMonth(),n.getDate()+off);const SK=skip instanceof Set?skip:new Set([skip]);const seen=id=>!plain&&SEEN.has(id);
  const dist=e=>{let x=Math.round((new Date(now.getFullYear(),e.mo,e.d)-now)/864e5);if(x<0)x=Math.round((new Date(now.getFullYear()+1,e.mo,e.d)-now)/864e5);return x};
  const ok=h=>hasTr(h,LANG)&&!SK.has(h.id);
  const near=EVENTS.map(e=>({e,x:dist(e)})).filter(o=>o.x<=PICK_DAYS&&ok(o.e.h)).sort((a,b)=>a.x-b.x||a.e.h.yil-b.e.h.yil);
  if(near.length){
    const un=near.filter(o=>!seen(o.e.h.id)),best=(un.length?un:near)[0];
    const yr=best.e.y||(best.e.h.yil>0?best.e.h.yil:0),oy=now.getFullYear()+(new Date(now.getFullYear(),best.e.mo,best.e.d)<now?1:0);
    const also=[];near.forEach(o=>{if(o.x===best.x&&o.e.h.id!==best.e.h.id&&!also.includes(o.e.h))also.push(o.e.h)});
    return {h:best.e.h,kind:best.x===0?"today":"on",d:new Date(2000,best.e.mo,best.e.d).toLocaleDateString(LOC[LANG],{day:"numeric",month:"long"}),also,n:yr?oy-yr:0};
  }
  let list=EDITOR.map(id=>ALL.find(h=>h.id===id)).filter(h=>h&&ok(h));
  if(!list.length)list=ALL.filter(ok);
  if(!list.length)list=ALL.slice();
  const un=list.filter(h=>!seen(h.id));if(un.length)list=un;
  const day=Math.round((now-new Date(now.getFullYear(),0,1))/864e5);
  return {h:list[day%list.length],kind:"editor",also:[]};
}
// Okuma listesi: yalnızca bu tarayıcıda saklanır (zi-liste)
let LIST=store.get("zi-liste",[]);if(!Array.isArray(LIST))LIST=[];
const inList=id=>LIST.includes(id);
function toggleList(id){const on=!inList(id);LIST=on?[id,...LIST.filter(x=>x!==id)]:LIST.filter(x=>x!==id);store.set("zi-liste",LIST);if(on)iz("kaydet");toast(t(on?"listAdd":"listDel"))}
function saveUi(){const b=$("#save");if(!b||!CUR)return;const on=inList(CUR.id);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",t(on?"savedAria":"saveAria"));b.querySelector(".tx").textContent=t(on?"saved":"save")}
let LIST_ALL=false;
// Günün sorusu: her gün bir hikâyenin test sorusu (dosya: SITE.soru[dil]); cevap ve seri yalnızca bu tarayıcıda
let GS=null,GS_P=null;
const dayKey=(o=0)=>{const n=new Date();n.setDate(n.getDate()+o);return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0")};
function loadGs(){if(GS)return Promise.resolve(GS);if(!SITE||!SITE.soru||!SITE.soru[LANG])return Promise.resolve(null);
  return GS_P=GS_P||fetch(SITE.soru[LANG]).then(r=>r.ok?r.json():[]).catch(()=>[]).then(d=>GS=Array.isArray(d)?d:[])}
function gsToday(){if(!GS||!GS.length)return null;const n=new Date(),d=Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2026,0,1))/864e5);return GS[((d%GS.length)+GS.length)%GS.length]}
function gsHtml(){const q=gsToday();const h=q&&ALL.find(x=>x.id===q.i);if(!h)return "";const st=store.get("zi-gs",null),ans=st&&st.d===dayKey()&&st.i===q.i?st.j:null;
  const dl=new Date().toLocaleDateString(LOC[LANG],{day:"numeric",month:"long"}),sr=store.get("zi-gs-seri",{d:"",n:0});
  return `<span class="label">${t("dq")} · ${esc(dl)}</span><h3 ${LA(h)}>${esc(q.s)}</h3><div class="opts" ${LA(h)}>${q.o.map((o,j)=>`<button type="button" class="opt${ans!=null?(j===q.d?" ok":j===ans?" no":""):""}" data-j="${j}"${ans!=null?" disabled":""}><b>${"ABCD"[j]}</b><span>${esc(o)}</span></button>`).join("")}</div>`+
   (ans!=null?`<p class="why" ${LA(h)}><strong>${ans===q.d?t("correct"):t("correctIs",{x:"ABCD"[q.d]})}</strong> ${esc(q.a||"")}</p><p class="gs-foot"><span>${sr.n>1&&sr.d===dayKey()?esc(t("streak",{n:nf(sr.n)})):""}</span><a href="${hrefOf(h)}">${t("dqRead")} →</a></p>`:"")}
function gsBind(){const box=$("#gs");if(!box)return;const q=gsToday();if(!q)return;box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
  const sr=store.get("zi-gs-seri",{d:"",n:0});if(sr.d!==dayKey())store.set("zi-gs-seri",{d:dayKey(),n:sr.d===dayKey(-1)?sr.n+1:1});
  store.set("zi-gs",{d:dayKey(),i:q.i,j:+b.dataset.j});iz("gunun-sorusu");box.innerHTML=gsHtml();gsBind();const k=$("#kart");if(k)k.innerHTML=kartHtml()})}
function gsFill(){const box=$("#gs");if(!box)return;const html=gsHtml();if(!html){box.hidden=true;return}box.hidden=false;box.innerHTML=html;gsBind()}
// Büyük, çizimli hikâye kartı (ilk ekran ve hikâye sonu)
function bigCard(h,label,btn){
  return `<a class="pick" href="${hrefOf(h)}" style="${cc(h.kategori)}"><div class="pic">${scene(h)}<span class="yr">${yearTxt(h.yil)}</span></div><div class="txt"><span class="label">${esc(label)}</span><h3 ${LA(h)}>${esc(h.baslik)}</h3><span class="pbtn">${esc(btn)} <small>· ${mins(h)} ${t("min")}</small></span></div></a>`}
// ---------- Zaman Garı (ana sayfa) ----------
// Büyük harf: Türkçe sayfada yabancı adlar Türkçe kurala sokulmaz (Christie → CHRISTIE, İstanbul → İSTANBUL)
const UPI=s=>LANG==="ar"?String(s):String(s).toLocaleUpperCase(LOC[LANG]);
const TRW=new Set(["ve","ile","kuzey","orta","italya","sicilya","fransa","ingiltere","almanya","ispanya","portekiz","irak","iran","japonya","libya","kore","nehri","kalesi","vadisi","ili","denizi","bugün","bugünkü","yunanistan","hindistan","endonezya","amerika","afrika","asya","avrupa"]);
function upAd(s,h){s=String(s||"");if(LANG!=="tr")return UPI(s);
  if(/türkiye|osmanlı|anadolu|gelibolu|istanbul|ankara|çanakkale/.test(String(h&&h.yer||"").toLocaleLowerCase("tr")))return s.toLocaleUpperCase("tr");
  return s.split(/(\s+)/).map(w=>{const b=w.toLocaleLowerCase("tr").replace(/[^a-zçğıöşüâîû]/g,"");return /[ıİğĞşŞçÇöÖüÜ]/.test(w)||/istan$/.test(b)||TRW.has(b)?w.toLocaleUpperCase("tr"):w.toLocaleUpperCase("en")}).join("")}
const yer1=h=>String(h.yer||"").split(",")[0].replace(/\s*\(.*$/,"");
const peronNo=h=>CATS.findIndex(c=>c.key===h.kategori)+1;
const kisaAd=h=>{const b=String(h.baslik||""),p=b.split(/:\s+/);if(p.length<2)return b;const u=p.filter(x=>x.length>=8).sort((a,c)=>a.length-c.length);return u[0]||b};
const kis=x=>{x=String(x||"");return x.length>120?x.slice(0,x.lastIndexOf(" ",117))+"…":x};
const moTxt=h=>h.yil<0?yearTxt(h.yil).replace(/[\d.,\s ]+/g," ").trim():"";
const K=(s,soz)=>soz?s.split(/\s+/).map(w=>'<span class="k">'+esc(w)+"</span>").join(""):[...s].map(c=>'<span class="k'+(c===" "?" b":"")+'">'+(c===" "?"":esc(c))+"</span>").join("");
const ICO_OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="20" height="20" class="yon"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICO_BILET='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2.5"/></svg>';
const df=(d,o)=>d.toLocaleDateString(LOC[LANG],o);
const offDate=o=>{const d=new Date();d.setDate(d.getDate()+o);return d};
// Günün seferi geçmişi (zi-sefer): her günün ilk seçilen seferi; "Geçmiş seferler" bunu gösterir
function seferHist(){const o=store.get("zi-sefer",{});return o&&typeof o==="object"&&!Array.isArray(o)?o:{}}
function gunHtml(p){const h=p.h,ad=upAd(yer1(h),h),soz=LANG==="ar"||[...ad].length>12;
  const dur=p.kind==="editor"?t("pickEditor"):p.n>0?t(p.kind==="today"?"ydBugun":"ydGun",{n:nf(p.n),d:p.d}):(p.kind==="today"?t("pickToday"):t("pickOn",{d:p.d}));
  const on=inList(h.id);
  return `<p class="durum"><span class="lamba" aria-hidden="true"></span><span>${esc(UPI(t("gunSeferi")+" · "+dur))}</span></p>
  <div class="yil rakam" role="img" aria-label="${esc(yearTxt(h.yil))}">${K(String(Math.abs(h.yil)))}</div>
  <div class="sg-metin"><div class="yer${soz?" soz":""}" role="img" aria-label="${esc(yer1(h))}">${K(ad,soz)}</div>
  <h2 ${LA(h)}>${esc(h.baslik)}</h2><p class="alt-b" ${LA(h)}>${esc(h.altBaslik||kis(h.ozet))}</p>
  <p class="kunye">${esc(UPI(t("peron",{n:peronNo(h)})+" · "+catName(h)+" · "+eraName(h.donem)))}</p>
  <div class="eylem"><a class="bin" href="${hrefOf(h)}"><span>${esc(t("bin"))}</span><small>${esc(t("dkYol",{n:mins(h)}))}</small></a>
  <button type="button" class="ikincil" data-sakla="${h.id}" aria-pressed="${on}">${ICO_BILET}<span>${esc(t(on?"saklandi":"sakla"))}</span></button></div></div>`}
function siradakiList(pid){EVENTS=EVENTS||datedEvents();const n=new Date(),now=new Date(n.getFullYear(),n.getMonth(),n.getDate());const out=[],used=new Set([pid]);
  EVENTS.map(e=>{let y=now.getFullYear(),dt=new Date(y,e.mo,e.d);if(dt<now){y++;dt=new Date(y,e.mo,e.d)}return {e,dt,y,x:Math.round((dt-now)/864e5)}})
    .filter(o=>hasTr(o.e.h,LANG)).sort((a,b)=>a.x-b.x||a.e.h.yil-b.e.h.yil)
    .forEach(o=>{if(out.length<6&&!used.has(o.e.h.id)){used.add(o.e.h.id);const yr=o.e.y||(o.e.h.yil>0?o.e.h.yil:0);out.push({h:o.e.h,dt:o.dt,n:yr?o.y-yr:0})}});
  return out}
function tarifeHtml(L){
  return `<div class="tarife-bas"><h2 id="sir-b">${esc(t("siradaki"))}</h2><p>${esc(t("sirAlt"))}</p></div>
  <div class="lb" aria-hidden="true"><span>${esc(t("kYil"))}</span><span>${esc(t("kVaris"))}<span class="km"> · ${esc(t("kSefer"))}</span></span><span class="gm">${esc(t("kSefer"))}</span><span class="gm">${esc(t("kPeron"))}</span><span class="son">${esc(t("kKalkis"))}</span><span class="gm">${esc(t("kDurum"))}</span></div>
  <ol aria-labelledby="sir-b">${L.map(s=>{const h=s.h;return `<li><a class="satir" href="${hrefOf(h)}"><span class="y"><span class="rakam" role="img" aria-label="${esc(yearTxt(h.yil))}">${K(String(Math.abs(h.yil)))}</span>${h.yil<0?`<small>${esc(moTxt(h))}</small>`:""}</span>
  <span class="v"><b>${esc(upAd(yer1(h),h))}</b><span ${LA(h)}>${esc(h.baslik)}</span></span>
  <span class="p"><i class="no">${peronNo(h)}</i>${esc(catName(h))}</span>
  <span class="t">${esc(df(s.dt,{day:"numeric"}))}<small>${esc(df(s.dt,{month:"short"}).replace(".",""))}</small></span>
  <span class="dr">${s.n>0?esc(t("nYil",{n:nf(s.n)})):""}</span></a></li>`}).join("")}</ol>`}
function kartHtml(){const sr=store.get("zi-gs-seri",{d:"",n:0})||{d:"",n:0},bug=dayKey(),live=sr.d===bug||sr.d===dayKey(-1),off=sr.d===bug?0:1,n=live?(+sr.n||0):0;
  let g="";for(let k=6;k>=0;k--){const d=offDate(-k),dolu=live&&k>=off&&k<off+n,c=dolu?"dolu":k===0?"bugun":"bos";
    g+=`<li class="${c}"><i aria-hidden="true"></i><span>${esc(k===0?t("bugun"):df(d,{weekday:LANG==="ar"?"narrow":"short"}).replace(".",""))}</span><small>${esc(df(d,{day:"numeric"}))}</small></li>`}
  const rd=SEEN.size;
  return `<div class="kart-ust"><span>${esc(t("seferKarti"))}</span><span>${esc(t("son7"))}</span></div><p class="kart-seri"><b>${nf(n)}</b><span>${esc(t("seri"))}</span></p><ol class="delgi">${g}</ol><p class="kart-not">${esc(t(sr.d===bug?"seriTamam":"seriNot"))}</p>${rd?`<p class="kart-yol">${esc(t("nOfRead",{n:nf(rd),N:nf(ALL.length)}))}</p>`:""}`}
function gecmisHtml(pid){const o=seferHist(),used=new Set([pid]);let s="";
  for(let k=1;k<=6;k++){let h=o[dayKey(-k)]&&ALL.find(x=>x.id===o[dayKey(-k)]);if(!h||used.has(h.id)){const p=pickStory(used,-k,true);h=p&&p.h}if(!h)continue;used.add(h.id);
    const d=offDate(-k),ok=SEEN.has(h.id);
    s+=`<li><a class="gsr${ok?" okunmus":""}" href="${hrefOf(h)}"><span class="gt">${esc(df(d,{day:"numeric"}))}<small>${esc(df(d,{month:"short"}).replace(".",""))}</small></span>
    <span class="gv"><small>${esc(UPI(yearTxt(h.yil)))} · ${esc(upAd(yer1(h),h))}</small><b ${LA(h)}>${esc(h.baslik)}</b></span><span class="rozet ${ok?"okundu":"kacti"}">${esc(ok?t("seen"):t("kacirdin"))}</span></a></li>`}
  return s}
function biletFill(){const items=LIST.map(id=>ALL.find(h=>h.id===id)).filter(Boolean),show=LIST_ALL?items:items.slice(0,6),sec=$("#biletlerim");if(!sec)return;sec.hidden=!items.length;
  $("#biletler").innerHTML=show.map(h=>`<li class="bilet"><div class="bilet-koc"><b>${Math.abs(h.yil)}</b>${h.yil<0?`<small>${esc(moTxt(h))}</small>`:""}<small>${esc(t("peron",{n:peronNo(h)}))}</small></div>
  <div class="bilet-govde"><small>${esc(upAd(yer1(h),h))} · ${esc(UPI(t("dkYol",{n:mins(h)})))}</small><h3 ${LA(h)}>${esc(h.baslik)}</h3>
  <div class="bilet-eylem"><a href="${hrefOf(h)}">${esc(t("biletOku"))}</a><button type="button" data-iade="${h.id}">${esc(t("iade"))}</button></div></div></li>`).join("")+
  (items.length>show.length?`<li class="biletler-alt"><button type="button" class="ikincil" id="listMore">${esc(t("more",{n:items.length-show.length}))}</button></li>`:"")}
// Hat haritası: masaüstünde fareyle sürükleyerek ve ‹ › düğmeleriyle yana kaydırma (v14.19). Dokunmatikte tarayıcının kendi kaydırması.
let _hk=0;
function haritaKur(){const k=$(".harita-kaydir"),sol=$("#harita-sol"),sag=$("#harita-sag");if(!k||!sol)return;
  sol.setAttribute("aria-label",t("haritaSol"));sag.setAttribute("aria-label",t("haritaSag"));
  const rtl=getComputedStyle(k).direction==="rtl";
  const durum=()=>{const max=k.scrollWidth-k.clientWidth,sl=k.scrollLeft;sol.disabled=rtl?sl<=-max+4:sl<=4;sag.disabled=rtl?sl>=-4:sl>=max-4};
  durum();
  if(!_hk){_hk=1;
    sol.onclick=()=>k.scrollBy({left:-k.clientWidth*.8,behavior:"smooth"});
    sag.onclick=()=>k.scrollBy({left:k.clientWidth*.8,behavior:"smooth"});
    k.addEventListener("scroll",durum,{passive:true});addEventListener("resize",durum);
    let x0=0,s0=0,basla=false,kaydi=false;
    k.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;x0=e.clientX;s0=k.scrollLeft;basla=true;kaydi=false});
    addEventListener("pointermove",e=>{if(!basla)return;const dx=e.clientX-x0;if(!kaydi&&Math.abs(dx)>5){kaydi=true;k.classList.add("surukle")}if(kaydi){k.scrollLeft=s0-dx;e.preventDefault()}});
    addEventListener("pointerup",()=>{if(!basla)return;basla=false;if(kaydi){k.classList.remove("surukle");const engel=e=>{e.preventDefault();e.stopPropagation()};k.addEventListener("click",engel,{capture:true,once:true});setTimeout(()=>k.removeEventListener("click",engel,{capture:true}),80)}});
  }}
const HAT_R=["#FFC727","#C08A4E","#4FB06B","#E86AAE","#F2503E","#D2CABC"];
function haritaHtml(pid){const eras=ERAS.concat([...new Set(ALL.map(h=>h.donem))].filter(x=>!ERAS.includes(x)));let i=0;
  return eras.map(e=>{const L=ALL.filter(h=>h.donem===e);if(!L.length)return "";const r=HAT_R[i%6];i++;
    return `<section class="hat" style="--hr:${r}"><h3 class="hat-ad"><i class="hat-no">${i}</i><b>${esc(t("hatAd",{x:eraName(e)}))}</b><small>${esc(UPI(yearTxt(L[0].yil)+" – "+yearTxt(L[L.length-1].yil)+" · "+t("durakSay",{n:nf(L.length)})))}</small></h3>
    <ol class="duraklar">${L.map(h=>`<li><a class="durak${h.id===pid?" bugun":""}" href="${hrefOf(h)}" title="${esc(h.baslik)}"><i class="nokta" aria-hidden="true"></i><b>${esc(yearTxt(h.yil))}</b><span ${LA(h)}>${esc(kisaAd(h))}</span>${h.id===pid?`<em>${esc(t("gunSeferi"))}</em>`:""}</a></li>`).join("")}<li class="son" aria-hidden="true"><span class="durak"><i class="nokta"></i><span>${esc(t("gar"))}</span></span></li></ol></section>`}).join("")}
// Haftanın eseri: haftaya göre dönen hikâye (pazartesi değişir), mevcut sahne çizimiyle
function vitrinHtml(){const L=ALL.filter(h=>hasTr(h,LANG));if(!L.length)return "";const n=new Date(),w=Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2026,0,5))/6048e5);
  const h=L[(((w*37)%L.length)+L.length)%L.length];
  return `<div class="camekan" aria-hidden="true"><div class="cerceve">${scene(h)}</div></div><div class="eser"><p class="etiket">${esc(t("haftaEseri"))}</p><h3 ${LA(h)}>${esc(h.baslik)}</h3><p class="eser-kunye">${esc(UPI(yearTxt(h.yil)))} · ${esc(upAd(yer1(h),h))} · ${esc(UPI(catName(h)))}</p><p ${LA(h)}>${esc(kis(h.ozet))}</p><a class="ok-bag" href="${hrefOf(h)}"><span>${esc(t("eserGit"))}</span>${ICO_OK}</a></div>`}
function yeniHtml(){const L=ALL.filter(h=>h.t&&hasTr(h,LANG)).sort((a,b)=>b.t.localeCompare(a.t)||b.yil-a.yil).slice(0,4);
  return L.map(h=>`<li><a class="yk" href="${hrefOf(h)}"><span class="yk-ust"><span class="rozet">${esc(UPI(t("yeniEtiket")))}</span><small>${esc(UPI(t("acilis",{d:df(new Date(h.t+"T12:00:00"),{day:"numeric",month:"long"})})))}</small></span><h3 ${LA(h)}>${esc(h.baslik)}</h3><p ${LA(h)}>${esc(kis(h.ozet))}</p><small class="etiket">${esc(UPI(yearTxt(h.yil)+" · "+t("peron",{n:peronNo(h)})+" "+catName(h)))}</small></a></li>`).join("")}
// Gar saati (gerçek saat) ve kapakçıklar (yalnız ilk açılışta, hareket azaltılmamışsa)
const HAREKET=!PRE&&!matchMedia("(prefers-reduced-motion:reduce)").matches;let SAAT=0,DONDU=false;
function saat(){if(CUR||document.hidden)return;const a=$("#akrep");if(!a)return;const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;
  a.setAttribute("transform","rotate("+h*30+")");$("#yelkovan").setAttribute("transform","rotate("+m*6+")");$("#saniye").setAttribute("transform","rotate("+s*6+")")}
function saatBaslat(){saat();if(!SAAT&&!PRE)SAAT=setInterval(saat,HAREKET?1000:30000)}
function cevir(){if(DONDU||!HAREKET||LANG==="ar")return;DONDU=true;
  document.querySelectorAll("#gun .yil .k").forEach((k,i)=>{const son=k.textContent;let n=4+i;const z=setInterval(()=>{k.classList.remove("don");void k.offsetWidth;k.classList.add("don");k.textContent=--n>0?String((n*7+i*3)%10):son;if(n<=0)clearInterval(z)},95)})}
function renderBands(){
  sceneScope("b");
  const last=store.get("zi-son",null);const lh=last&&ALL.find(h=>h.id===last.id);
  const resume=lh&&!SEEN.has(lh.id)&&last.p>0.03;
  $("#bands").innerHTML=resume?`<div class="band resume" style="${cc(lh.kategori)}"><span class="label">${t("resume")}</span><a href="${hrefOf(lh)}"><h3 ${LA(lh)}>${esc(lh.baslik)}</h3></a><div class="meter" aria-label="${t("progressAria")}"><i style="width:${Math.round(last.p*100)}%"></i></div><span style="color:var(--muted);font-size:14px">${t("readPct",{p:Math.round(last.p*100)})} · ${esc(catName(lh))}</span></div>`:"";
  const p=pickStory(resume?lh.id:null),pid=p&&p.h?p.h.id:null;
  if(pid){const o=seferHist();if(!o[dayKey()]){o[dayKey()]=pid;const ks=Object.keys(o).sort();while(ks.length>14)delete o[ks.shift()];store.set("zi-sefer",o)}}
  $("#gar-tarih").textContent=df(new Date(),{weekday:"long"})+" · "+df(new Date(),{day:"numeric",month:"long",year:"numeric"});
  $("#gun").innerHTML=pid?gunHtml(p):"";
  $("#tarife").innerHTML=tarifeHtml(siradakiList(pid));
  const gs=$("#gs");
  if(SITE&&SITE.soru&&SITE.soru[LANG]){gs.hidden=false;if(GS)gsFill();else{gs.innerHTML="";loadGs().then(()=>{if(!CUR)gsFill()})}}else gs.hidden=true;
  $("#kart").innerHTML=kartHtml();
  $("#gecmis").innerHTML=gecmisHtml(pid);
  biletFill();
  $("#hatlar").innerHTML=haritaHtml(pid);haritaKur();
  $("#vitrin").innerHTML=vitrinHtml();
  const y=yeniHtml();$("#yeni").innerHTML=y;$("#yeni-bolum").hidden=!y;
  cevir();saatBaslat();
}
function garBind(){$("#home").addEventListener("click",e=>{const b=e.target.closest("[data-sakla],[data-iade],#listMore,a.bin");if(!b)return;
  if(b.matches("a.bin")){iz("gunun-seferi");return}
  if(b.id==="listMore"){LIST_ALL=true;biletFill();return}
  const id=b.dataset.sakla||b.dataset.iade;toggleList(id);biletFill();
  const s=$("#gun [data-sakla]");if(s){const on=inList(s.dataset.sakla);s.setAttribute("aria-pressed",on);s.querySelector("span").textContent=t(on?"saklandi":"sakla")}})}


/* ---------- Bunu da okuyun ---------- */
const STOP=new Set(["Bir","Bu","Ve","İle","Için","İçin","Ama","Daha","Sonra","Önce","Olarak","Kadar","Gibi","Antik","Çağ","Orta","Yeni","Yakın","Büyük","Ilk","İlk"]);
const STOPB=new Set("ocak şubat mart nisan mayıs haziran temmuz ağustos eylül ekim kasım aralık birinci ikinci üçüncü yirmi otuz kırk elli altmış yetmiş seksen doksan yüzyıl savaş savaşı dünya avrupa asya afrika türkiye sultan sultanı imparator imparatorluk kral kraliçe deniz kent şehir halk tarih tarihi tarihin batı doğu kuzey güney gece gün yıl bugün hikâye hikaye".split(" "));
const norm=w=>w.toLocaleLowerCase("tr").replace(/['’].*$/,"");
const PLACE={},KEYS={};
const COUNTRY=new Set(["türkiye","yunanistan","italya","fransa","ingiltere","mısır","çin","rusya","abd","almanya","ispanya","portekiz","irak","iran","hindistan","japonya","belçika","bosna-hersek","endonezya"]);
function placeTokens(h){if(PLACE[h.id])return PLACE[h.id];const m=new Map();
  String((h._tr||h).yer||"").split(/[,()/;]+/).map(x=>x.trim()).filter(x=>x.length>2).forEach(x=>{const k=norm(x);if(!/['’]dan|['’]den|['’]a$|['’]e$/.test(x))m.set(k,x)});return PLACE[h.id]=m}
function keyTokens(h){if(KEYS[h.id])return KEYS[h.id];const m=new Map();
  ((((h._tr||h).baslik||"")+" "+((h._tr||h).ozet||"")+" "+((h._tr||h).altBaslik||"")).match(/[A-ZÇĞİÖŞÜ][a-zçğıöşüâîû]{3,}/g)||[]).forEach(w=>{const b=w.replace(/(nın|nin|nun|nün|ın|in|un|ün|da|de|ta|te|dan|den|tan|ten|ya|ye|yı|yi|yu|yü|a|e|ı|i|u|ü)$/,"");const k=norm(b);if(!STOP.has(w)&&b.length>=4&&!STOPB.has(k)&&!STOPB.has(norm(w)))m.set(k,w)});return KEYS[h.id]=m}
function related(h,n=3){
  const scored=ALL.filter(o=>o.id!==h.id).map(o=>{
    let sc=0,why=[];
    if(o.kategori===h.kategori){ if((o.altBolum||"")===(h.altBolum||"")){sc+=4;why.push([4,t("sameSec")])} else {sc+=3;why.push([3,t("sameSec")])} }
    if(o.donem===h.donem){sc+=2;why.push([2,t("sameEra",{x:eraName(o.donem)})])}
    const pa=placeTokens(h),pb=placeTokens(o);let city=null,country=null;
    for(const [t,orig] of pa)if(pb.has(t)){if(COUNTRY.has(t))country=country||orig;else{city=city||orig}}
    if(city){sc+=3.5;why.push([3.5,t("samePlace",{x:city})])}else if(country){sc+=1.2;why.push([1.2,t("sameCountry",{x:country})])}
    const ka=keyTokens(h),kb=keyTokens(o);let shared=[];for(const [t,orig] of ka)if(kb.has(t)&&!pa.has(t))shared.push(orig);
    if(shared.length){const v=Math.min(6,shared.length*2.5);sc+=v;const T0=h._tr||h;const txt=(T0.baslik||"")+" "+(T0.ozet||"")+" "+(T0.altBaslik||"");let lab=shared.slice(0,2);
      if(lab.length===2){const a=lab[0].replace(/['’].*/,""),b2=lab[1].replace(/['’].*/,"");if(new RegExp(a+"\\s+"+b2).test(txt))lab=[a+" "+b2];else if(new RegExp(b2+"\\s+"+a).test(txt))lab=[b2+" "+a]}
      why.push([v,t("shared",{x:lab.join(", ")})])}
    const dy=Math.abs(o.yil-h.yil);const v=2.5*Math.exp(-dy/120);sc+=v;if(dy<=60)why.push([v+.5,dy===0?t("sameYear"):t("yearsApart",{n:dy})]);
    why.sort((a,b)=>b[0]-a[0]);return {o,sc,why:why[0]?why[0][1]:t("similar")}});
  scored.sort((a,b)=>b.sc-a.sc);
  const pick=[];const add=x=>{if(x&&!pick.includes(x))pick.push(x)};
  add(scored[0]);
  add(scored.find(x=>x.o.kategori!==h.kategori));
  for(const x of scored){if(pick.length>=n)break;if(pick.filter(p=>p.o.kategori===x.o.kategori).length<2)add(x)}
  return pick.slice(0,n);
}
function relatedHtml(h){
  const r=related(h);if(!r.length)return "";
  return `<section class="related" aria-labelledby="rel-h"><h2 id="rel-h">${t("related")}</h2><div class="rel-grid">${r.map(({o,why})=>`<a class="rel" href="${hrefOf(o)}" style="${cc(o.kategori)}"><div class="rel-pic">${scene(o)}<span>${yearTxt(o.yil)}</span>${SEEN.has(o.id)?'<b class="seen">✓</b>':""}</div><div class="rel-body"><span class="label rel-cat">${esc(catName(o))}</span><h3 ${LA(o)}>${esc(o.baslik)}</h3><span class="rel-why">${esc(why)}</span></div></a>`).join("")}</div></section>`;
}
/* ---------- Reklam alanları (AdSense) ----------
   Kurallar: Atatürk hikâyelerinde, testte, ana sayfada ve ilk ekranda reklam yok; yapışkan/tam ekran reklam yok.
   client boşken hiçbir reklam alanı çıkmaz. Yerleşimi görmek için adrese ?reklam=onizle ekleyin. */
const ADS={client:"ca-pub-3269207938446570",inArticle:"2872456677",sidebar:"5554460339"};
const AD_PREV=/[?&]reklam=onizle/.test(location.search);
const AD_LBL={tr:"Reklam",en:"Advertisement",de:"Anzeige",ar:"إعلان"};
const adOk=h=>(ADS.client||AD_PREV)&&h.kategori!=="ataturk"&&!ATA_EXTRA.has(h.id);
function adSlot(kind,slot){
  const lbl=`<span class="ad-lbl">${AD_LBL[LANG]||AD_LBL.tr}</span>`;
  if(!ADS.client)return `<div class="ad-slot ad-${kind} ad-prev" aria-hidden="true">${lbl}<div class="ad-box">${kind==="in"?"336×280 / duyarlı":"300×600"}</div></div>`;
  return `<div class="ad-slot ad-${kind}">${lbl}<div class="ad-box"><ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="${ADS.client}" data-ad-slot="${slot}" data-ad-format="${kind==="in"?"fluid":"auto"}"${kind==="in"?' data-ad-layout="in-article"':""}${document.dir==="rtl"?' data-full-width-responsive="false"':""}></ins></div></div>`}
function fillAds(){if(!ADS.client)return;
  if(!window.__adsLoaded&&!document.querySelector('script[src*="adsbygoogle.js"]')){window.__adsLoaded=1;const sc=document.createElement("script");sc.async=true;sc.crossOrigin="anonymous";sc.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+ADS.client;document.head.appendChild(sc)}
  document.querySelectorAll("#reader ins.adsbygoogle:not([data-adsbygoogle-status])").forEach(el=>{if(el.offsetParent===null)return;try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}})}
/* ---------- Okuma ---------- */
const paras=t=>String(t||"").split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p.trim())}</p>`).join("");
let io=null;
const BODY=["bolumler","alinti","biliyorMuydun","kaynaklar","kaynakLink","kesinlik"],LOADED={};
// Sitede hikâye gövdesi (bölümler, alıntı, bilgiler, kaynaklar, test) dil başına ayrı dosyada
async function loadBody(h){const l=h._lang,k=l+"/"+h.id;if(LOADED[k])return;const f=D.files&&D.files[l]&&D.files[l][h.id];if(!f)throw new Error("gövde yok: "+k);
  const r=await fetch("/assets/data/"+l+"/"+h.id+"."+f+".json");if(!r.ok)throw new Error(r.status+" "+k);const b=await r.json();
  if(l==="tr")BODY.forEach(x=>h._tr[x]=b[x]);else{const c=CEV[l]=CEV[l]||{};c[h.id]=c[h.id]||{};BODY.forEach(x=>c[h.id][x]=b[x])}
  if(b.test&&!TESTS[h.id])TESTS[h.id]=b.test;LOADED[k]=1;applyLoc(h);delete HAY[h.id]}
let NAV=0,HYD=false,WANT=null;   // WANT: açılmakta olan hikâye (gövdesi yüklenirken klavye doğru yere gitsin)
// Paylaşım çubuğu (hikâye metninin altında): WhatsApp, X, Facebook
const SH_ICO={wa:'<svg viewBox="0 0 16 16"><path d="M8 1.3a6.6 6.6 0 0 0-5.7 10l-.9 3.3 3.4-.9A6.6 6.6 0 1 0 8 1.3zm0 1.3a5.3 5.3 0 1 1-2.7 9.9l-.2-.1-2 .5.5-1.9-.1-.2A5.3 5.3 0 0 1 8 2.6zM5.9 4.9c-.1 0-.4 0-.6.3-.2.2-.7.7-.7 1.7s.7 2 .8 2.1c.1.1 1.4 2.2 3.5 3 1.7.7 2.1.6 2.4.5.4 0 1.2-.5 1.3-1 .2-.5.2-.9.1-1l-.4-.2-1.2-.6c-.2-.1-.3-.1-.4.1l-.6.7c-.1.1-.2.1-.4 0-.2-.1-.8-.3-1.5-.9-.6-.5-.9-1.1-1-1.3-.1-.2 0-.3.1-.4l.3-.3.2-.3v-.3l-.6-1.4c-.1-.3-.3-.3-.4-.3h-.5z"/></svg>',x:'<svg viewBox="0 0 16 16"><path d="M12.2 1.5h2.2L9.6 7l5.6 7.5h-4.4L7.4 10l-3.9 4.5H1.3l5.2-5.9L1 1.5h4.5l3.1 4.1 3.6-4.1zm-.8 11.7h1.2L4.7 2.7H3.4l8 10.5z"/></svg>',fb:'<svg viewBox="0 0 16 16"><path d="M9.3 15V8.8h2.1l.3-2.4H9.3V4.9c0-.7.2-1.2 1.2-1.2h1.3V1.6A17 17 0 0 0 9.9 1.5C8.1 1.5 6.8 2.6 6.8 4.6v1.8H4.7v2.4h2.1V15h2.5z"/></svg>'};
function shareHtml(h){const u="https://zamanname.com"+hrefOf(h),e=encodeURIComponent,tx=h.baslik;
  return `<div class="sharebar"><span class="label">${t("shareOn")}</span><a href="https://wa.me/?text=${e(tx+" "+u)}" target="_blank" rel="noopener" data-sh>${SH_ICO.wa}WhatsApp</a><a href="https://x.com/intent/post?text=${e(tx)}&amp;url=${e(u)}" target="_blank" rel="noopener" data-sh>${SH_ICO.x}X</a><a href="https://www.facebook.com/sharer/sharer.php?u=${e(u)}" target="_blank" rel="noopener" data-sh>${SH_ICO.fb}Facebook</a></div>`}
// Kaynak bağlantısı: d = doğrulanmış çevrimiçi sayfa, k = kitap (WorldCat kütüphane araması)
function srcLi(x,l){if(!l||!/^https:\/\//.test(l.u))return `<li>${esc(x)}</li>`;
  return l.t==="d"?`<li><a href="${esc(l.u)}" target="_blank" rel="noopener nofollow" data-src="d">${esc(x)}</a></li>`
    :`<li>${esc(x)} <a class="lib" href="${esc(l.u)}" target="_blank" rel="noopener nofollow" data-src="k">${t("findLib")}</a></li>`}
// "Bir hata mı gördün?" bağlantısı: konu ve sayfa adresi hazır e-posta açar (v14.18.6)
function hataHtml(h){const e=encodeURIComponent,u="https://zamanname.com"+hrefOf(h);
  return `<p class="hata"><a href="mailto:iletisim@zamanname.com?subject=${e(t("hataKonu")+": "+h.baslik)}&amp;body=${e(u)}" data-hata>${t("hataBildir")}</a></p>`}
// "Kesin olan / Tartışmalı olan" kutusu
function kzHtml(h){const k=h.kesinlik;if(!k||!(k.kesin||[]).length)return "";
  return `<div class="kz" ${LA(h)}><h4 class="label">${t("kzKesin")}</h4><ul class="kz-k">${k.kesin.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${(k.tartismali||[]).length?`<h4 class="label">${t("kzTart")}</h4><ul class="kz-t">${k.tartismali.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<p class="kz-not">${t("kzNot")}</p></div>`}
function readerHtml(h,prev,next,ssr){
  const c={ad:catName(h)};
  sceneScope("r");
  const secs=(h.bolumler||[]).map((b,k)=>{
    let s=`<section class="fade${ssr?"":" pre"}" id="b${k+1}"><h2><small>${String(k+1).padStart(2,"0")} / ${String(h.bolumler.length).padStart(2,"0")}</small>${esc(b.baslik)}</h2>${paras(b.metin)}</section>`;
    if(k===1&&h.alinti&&h.alinti.metin)s+=`<blockquote class="fade${ssr?"":" pre"}"><p>${esc(h.alinti.metin)}</p><cite class="label">${esc(h.alinti.kaynak)}</cite></blockquote>`;
    if(k===2&&h.bolumler.length>=5&&adOk(h))s+=adSlot("in",ADS.inArticle);
    return s}).join("");
  return `<div style="${cc(h.kategori)}">
   <div class="reader-top"><a class="back" id="back" href="${homeHref()}">${t("back")}</a><div class="rtools"><button type="button" class="tts" id="listen" data-bekle aria-hidden="true" tabindex="-1">${ICO_PLAY}${tt("listen")}</button><button type="button" class="tts" id="ttsStop" hidden aria-label="${tt("stop")}"><svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1.5"/></svg></button><button type="button" class="tts" id="ttsAuto" hidden aria-pressed="false"><svg viewBox="0 0 16 16"><path d="M3 4h7.5L8.6 2.1 9.7 1 13.5 4.8 9.7 8.6 8.6 7.5 10.5 5.6H3zM13 12H5.5l1.9 1.9L6.3 15 2.5 11.2 6.3 7.4l1.1 1.1-1.9 1.9H13z"/></svg><span class="tx"></span></button><button type="button" class="tts" id="ttsUyku" hidden aria-haspopup="true" aria-expanded="false"><svg viewBox="0 0 16 16"><path d="M10.6 1.3a6.8 6.8 0 1 0 4.1 10.9A5.6 5.6 0 0 1 10.6 1.3z"/></svg><span class="tx"></span></button><button type="button" id="fsDown" aria-label="${t("fsDown")}">A−</button><button type="button" id="fsUp" aria-label="${t("fsUp")}">A+</button><button type="button" id="save" class="tts" aria-pressed="false" aria-label="${t("saveAria")}"><svg viewBox="0 0 16 16"><path d="M4.5 2h7a1 1 0 0 1 1 1v11l-4.5-3-4.5 3V3a1 1 0 0 1 1-1z"/></svg><span class="tx">${t("save")}</span></button><button type="button" id="share" class="tts" aria-label="${t("share")}"><svg viewBox="0 0 16 16"><path d="M6.6 9.4a.75.75 0 0 1 0-1.06l2.8-2.8a.75.75 0 1 1 1.06 1.06l-2.8 2.8a.75.75 0 0 1-1.06 0zM4.9 12.6a2.4 2.4 0 0 1-1.7-4.1l1.6-1.6a.75.75 0 0 1 1.06 1.06L4.26 9.56a.9.9 0 0 0 1.27 1.27l1.6-1.6a.75.75 0 0 1 1.06 1.06l-1.6 1.6c-.47.47-1.08.71-1.7.71zm4.6-4.4a.75.75 0 0 1-.53-1.28l1.6-1.6a.9.9 0 0 0-1.27-1.27l-1.6 1.6A.75.75 0 1 1 6.64 4.6l1.6-1.6a2.4 2.4 0 0 1 3.4 3.4l-1.6 1.6a.75.75 0 0 1-.54.2z"/></svg><span class="tx">${t("share")}</span></button></div></div>
   <div class="r-hero">${scene(h)}<span class="big">${yearTxt(h.yil)}</span></div>
   <div class="r-head">${LANG!=="tr"&&h._lang==="tr"?`<p class="trnote">${t("trOnly")}</p>`:""}<span class="label">${esc(c.ad)} · ${esc(eraName(h.donem))}</span><h1 ${LA(h)}>${esc(h.baslik)}</h1>${h.altBaslik?`<p class="sub" ${LA(h)}>${esc(h.altBaslik)}</p>`:""}
     <div class="facts"><span class="label" ${LA(h)}>${esc(h.yilEtiketi||yearTxt(h.yil))}</span><span class="label" ${LA(h)}>${esc(h.yer)}</span><span class="label">${t("readMin",{n:mins(h)})}</span>${h.t?`<span class="label">${t("yayinT",{d:df(new Date(h.t+"T12:00:00"),{day:"numeric",month:"long",year:"numeric"})})}</span>`:""}</div>${(h.bolumler||[]).length>=4?`<details class="toc"><summary class="label">${t("toc")}</summary><ol ${LA(h)}>${h.bolumler.map((b,k)=>`<li><a href="#b${k+1}">${esc(b.baslik)}</a></li>`).join("")}</ol></details>`:""}</div>
   <div class="r-body"><article ${LA(h)}>${secs}</article>
   <aside>
     ${h.kronoloji&&h.kronoloji.length?`<div><h4 class="label">${t("chrono")}</h4><ol class="chrono" ${LA(h)}>${h.kronoloji.map(k=>`<li><b>${esc(k.tarih)}</b>${esc(k.olay)}</li>`).join("")}</ol></div>`:""}
     ${h.biliyorMuydun&&h.biliyorMuydun.length?`<div class="dyk"><h4 class="label" style="color:var(--cc)">${t("dyk")}</h4><ul ${LA(h)}>${h.biliyorMuydun.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
     ${kzHtml(h)}
     ${h.kaynaklar&&h.kaynaklar.length?`<div><h4 class="label">${t("sources")}</h4><ul class="src" ${LA(h)}>${h.kaynaklar.map((x,i)=>srcLi(x,(h.kaynakLink||[])[i])).join("")}</ul></div>`:""}
     ${hataHtml(h)}
     ${adOk(h)?adSlot("side",ADS.sidebar):""}
   </aside></div>
   ${shareHtml(h)}
   <div class="nextup" id="nextup" hidden></div>
   ${quizHtml(h)}
   ${relatedHtml(h)}
   <nav class="pager">${prev?`<a href="${hrefOf(prev)}"><span class="label">${t("prev")} · ${yearTxt(prev.yil)}</span><span ${LA(prev)}>${esc(prev.baslik)}</span></a>`:"<span></span>"}${next?`<a href="${hrefOf(next)}"><span class="label">${yearTxt(next.yil)} · ${t("next")}</span><span ${LA(next)}>${esc(next.baslik)}</span></a>`:"<span></span>"}</nav><p class="kbdhint">${t("kbd")}</p></div>`;
}
async function openStory(id){
  const i=ALL.findIndex(h=>h.id===id); if(i<0){showHome();return}
  const h=ALL[i], prev=ALL[i-1], next=ALL[i+1], my=++NAV;WANT=id;ttsStop();
  if(SITE){try{await loadBody(h)}catch(e){if(my===NAV&&!HYD)location.href=hrefOf(h);return}if(my!==NAV)return}
  const hyd=HYD;HYD=false;
  put($("#reader"),readerHtml(h,prev,next,hyd));
  try{nushaKoy(h)}catch(e){}
  $("#home").hidden=true;$("#reader").hidden=false;$("#progress").hidden=false;
  $("#back").onclick=e=>{e.preventDefault();goHome()};
  // Google başlığı (seoBaslik) yalnızca o dilde tanımlıysa; yoksa hikâye başlığı (sunucudaki <title> ile aynı kural)
  if(PATHS){const sb=LANG==="tr"?h.seoBaslik:((CEV[LANG]||{})[h.id]||{}).seoBaslik;document.title=(sb||h.baslik)+" | Zamanname"}
  CUR=h;applyFs();
  $("#fsDown").onclick=()=>{FS=Math.max(.85,+(FS-.1).toFixed(2));store.set("zi-fs",FS);applyFs()};
  $("#fsUp").onclick=()=>{FS=Math.min(1.4,+(FS+.1).toFixed(2));store.set("zi-fs",FS);applyFs()};
  $("#share").onclick=()=>{const u=PATHS?location.origin+hrefOf(h):location.href.split("#")[0]+"#h-"+h.id;const done=()=>toast(t("linkCopied"));try{navigator.clipboard.writeText(u).then(done,()=>toast(u))}catch(e){toast(u)}};
  $("#save").onclick=()=>{toggleList(h.id);saveUi()};saveUi();
  document.querySelectorAll("#reader [data-sh]").forEach(a=>a.addEventListener("click",()=>iz("paylas")));
  document.querySelectorAll("#reader [data-hata]").forEach(a=>a.addEventListener("click",()=>iz("hata-bildir")));
  document.querySelectorAll("#reader [data-src]").forEach(a=>a.addEventListener("click",()=>iz(a.dataset.src==="d"?"kaynak":"kaynak-kitap")));
  bindQuiz(h);
  ttsBind(h);
  showNext(h);
  if(!hyd)window.scrollTo(0,0);
  fillAds();
  if(io)io.disconnect();
  if("IntersectionObserver" in window){io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("pre");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll("#reader .fade").forEach(el=>io.observe(el));}
  else document.querySelectorAll("#reader .fade").forEach(el=>el.classList.remove("pre"));
  setTimeout(()=>document.querySelectorAll("#reader .fade.pre").forEach((el,k)=>{if(k<1)el.classList.remove("pre")}),50);
}
// Günün Nüshası: yalnız bugünün seferi olan hikâyede, okuma düzeninin üstüne gazete kapağı (kapakta reklam yok)
function nushaId(){const o=seferHist();if(o[dayKey()])return o[dayKey()];const p=pickStory(null);return p&&p.h?p.h.id:null}
function nushaHtml(h){const p=pickStory(null,0,true),n=p&&p.h&&p.h.id===h.id?p.n:0,d=new Date();sceneScope("n");
  return `<section class="nusha" aria-label="${esc(t("gunNushasi"))}"><div class="g-ust"><span>${esc(t("gunNushasi"))}</span><span>zamanname.com</span></div><p class="g-ad" aria-hidden="true">Zamanname</p>
  <div class="g-serit"><span>${esc(df(d,{weekday:"long"}))}</span><span>${esc(df(d,{day:"numeric",month:"long",year:"numeric"}))}</span></div>
  <p class="g-ustbaslik">${esc(upAd(yer1(h),h))} · ${esc(UPI(yearTxt(h.yil)))}</p><p class="manset" ${LA(h)}>${esc(h.baslik)}</p>${h.altBaslik?`<p class="spot" ${LA(h)}>${esc(h.altBaslik)}</p>`:""}
  <div class="g-govde"><div class="gravur-cerceve" aria-hidden="true"><div class="gravur">${scene(h)}</div></div>
  <div class="damgalar"><div class="damga"><b>${esc(t("ozelBaski"))}</b><span>${esc(t("gunSeferi"))}</span></div>${n>0?`<div class="muhur" aria-hidden="true"><b>${nf(n)}</b><span>${esc(t("yilMuhur"))}</span></div>`:""}</div></div></section>`}
function nushaKoy(h){const r=$("#reader");const old=r.querySelector(".nusha");if(old)old.remove();if(h.id!==nushaId())return;
  const top=r.querySelector(".reader-top");(top||r.firstElementChild).insertAdjacentHTML(top?"afterend":"beforebegin",nushaHtml(h))}
function showHome(){ ttsStop();CUR=null;NAV++;WANT=null;$("#reader").hidden=true;$("#home").hidden=false;$("#progress").hidden=true;renderBands();renderShelves();if(PATHS)document.title=homeTitle(); }
function goHome(){if(PATHS){if(location.pathname!==homeHref())history.pushState(null,"",homeHref());route()}else{history.pushState("",document.title,location.pathname+location.search);showHome()}window.scrollTo(0,0)}
let CUR=null,FS=store.get("zi-fs",1);
function applyFs(){const a=document.querySelector("#reader article");if(a)a.style.setProperty("--rs",FS)}
/* ---------- Sesli okuma (tarayıcının kendi sesi; dosya yok, ücretsiz) ---------- */
const TTS_T={tr:{listen:"Dinle",pause:"Duraklat",cont:"Devam et",stop:"Durdur",noVoice:"Bu cihazda bu dil için ses bulunamadı.",auto:"Otomatik geçiş",autoT:"Hikâye bitince başka bir hikâyeyle devam et",nextAnn:"Sıradaki hikâye:",uyku:"Uyku",uykuT:"Uyku zamanlayıcısı",dk:"dk",uykuSon:"Bu hikâye bitince",uykuKapat:"Kapalı",night:"İyi geceler."},
 en:{listen:"Listen",pause:"Pause",cont:"Resume",stop:"Stop",noVoice:"No voice for this language on this device.",auto:"Autoplay",autoT:"Continue with another story when this one ends",nextAnn:"Next story:",uyku:"Sleep",uykuT:"Sleep timer",dk:"min",uykuSon:"End of this story",uykuKapat:"Off",night:"Good night."},
 de:{listen:"Anhören",pause:"Pause",cont:"Weiter",stop:"Stopp",noVoice:"Auf diesem Gerät gibt es keine Stimme für diese Sprache.",auto:"Autoplay",autoT:"Nach dem Ende mit einer anderen Geschichte weitermachen",nextAnn:"Nächste Geschichte:",uyku:"Schlaf",uykuT:"Schlaf-Timer",dk:"Min.",uykuSon:"Am Ende dieser Geschichte",uykuKapat:"Aus",night:"Gute Nacht."},
 ar:{listen:"استمع",pause:"إيقاف مؤقت",cont:"متابعة",stop:"إيقاف",noVoice:"لا يتوفر صوت لهذه اللغة على هذا الجهاز.",auto:"تشغيل تلقائي",autoT:"المتابعة بحكاية أخرى عند انتهاء هذه الحكاية",nextAnn:"الحكاية التالية:",uyku:"النوم",uykuT:"مؤقت النوم",dk:"د",uykuSon:"عند نهاية هذه الحكاية",uykuKapat:"إيقاف",night:"تصبح على خير."}};
const tt=k=>(TTS_T[LANG]||TTS_T.tr)[k];
const TTS_OK="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
const TTS_LANG={tr:"tr-TR",en:"en-GB",de:"de-DE",ar:"ar-SA"};
const ICO_PLAY='<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>',ICO_PAUSE='<svg viewBox="0 0 16 16"><rect x="3.5" y="2.5" width="3" height="11" rx="1"/><rect x="9.5" y="2.5" width="3" height="11" rx="1"/></svg>';
let TTS={h:null,parts:[],i:0,state:"idle",gen:0};let TTS_AUTO=store.get("zi-oto",true),TTS_GO=false;const TTS_DUYULAN=new Set();let UYKU={mod:null,bitis:0},_uykuT=0;
function ttsVoice(l){const vs=speechSynthesis.getVoices()||[],p=l.slice(0,2).toLowerCase();
  const m=vs.filter(v=>(v.lang||"").toLowerCase().replace("_","-").startsWith(p));if(!m.length)return null;
  const good=/natural|neural|premium|enhanced|google|online/i;return m.find(v=>good.test(v.name)&&v.lang.replace("_","-")===l)||m.find(v=>good.test(v.name))||m.find(v=>v.lang.replace("_","-")===l)||m[0]}
// Metni cümle cümle küçük parçalara böl (uzun tek parça bazı tarayıcılarda yarıda kesiliyor)
function ttsParts(h){const out=[],push=(sec,txt)=>{const ss=String(txt).replace(/\s+/g," ").match(/[^.!?؟…]+[.!?؟…]*["”»)]*\s*/g)||[txt];let buf="";
    ss.forEach(x=>{if((buf+x).length>220&&buf){out.push({sec,t:buf.trim()});buf=""}buf+=x});if(buf.trim())out.push({sec,t:buf.trim()})};
  push(-1,h.baslik+". "+(h.altBaslik||""));
  (h.bolumler||[]).forEach((b,k)=>{push(k,b.baslik+".");String(b.metin||"").split(/\n\n+/).forEach(pp=>push(k,pp))});return out}
function ttsUi(){const b=$("#listen"),s=$("#ttsStop");if(!b)return;const st=TTS.state;
  b.innerHTML=(st==="playing"?ICO_PAUSE+tt("pause"):ICO_PLAY+(st==="paused"?tt("cont"):tt("listen")));b.classList.toggle("on",st!=="idle");
  b.setAttribute("aria-pressed",st==="playing"?"true":"false");if(s)s.hidden=st==="idle";const a=$("#ttsAuto");if(a){a.hidden=st==="idle";a.classList.toggle("on",!!TTS_AUTO);a.setAttribute("aria-pressed",TTS_AUTO?"true":"false");a.title=tt("autoT");a.querySelector(".tx").textContent=tt("auto")}const z=$("#ttsUyku");if(z){z.hidden=st==="idle";z.classList.toggle("on",!!UYKU.mod);z.title=tt("uykuT");z.setAttribute("aria-label",tt("uykuT"));z.querySelector(".tx").textContent=UYKU.mod==="sure"?Math.max(1,Math.ceil((UYKU.bitis-Date.now())/60000))+" "+tt("dk"):UYKU.mod==="son"?"⏹":tt("uyku")}const rt=b.closest(".rtools");if(rt)rt.classList.toggle("calar",st!=="idle")
  document.querySelectorAll("#reader article section").forEach((el,k)=>el.classList.toggle("speaking",st!=="idle"&&TTS.parts[TTS.i]&&TTS.parts[TTS.i].sec===k))}
function ttsSpeak(){const g=TTS.gen,p=TTS.parts[TTS.i];if(!p){if(UYKU.mod==="son"||uykuDoldu()){if(TTS.h)markSeen(TTS.h.id);uykuIyiGeceler();return}if(TTS_AUTO&&TTS.state==="playing"&&ttsNext(g))return;ttsStop();return}
  const l=TTS_LANG[TTS.h._lang]||"tr-TR",u=new SpeechSynthesisUtterance(p.t),v=ttsVoice(l);u.lang=l;if(v)u.voice=v;u.rate=1;
  u.onend=()=>{if(g!==TTS.gen||TTS.state!=="playing")return;TTS.i++;ttsUi();if(uykuDoldu()){uykuIyiGeceler();return}
    const el=document.querySelectorAll("#reader article section")[TTS.parts[TTS.i]&&TTS.parts[TTS.i].sec];
    if(el&&TTS.parts[TTS.i-1]&&TTS.parts[TTS.i-1].sec!==TTS.parts[TTS.i].sec){const r=el.getBoundingClientRect();if(r.top>innerHeight*.7||r.bottom<0)el.scrollIntoView({behavior:"smooth",block:"start"})}
    ttsSpeak()};
  u.onerror=e=>{if(g!==TTS.gen)return;if(e.error!=="interrupted"&&e.error!=="canceled"){TTS.i++;ttsSpeak()}};
  speechSynthesis.speak(u);ttsUi()}
// Duraklat = sesi kes, kaldığı parçayı hatırla (Android'de pause/resume güvenilmez)
function ttsToggle(){if(TTS.state==="playing"){TTS.gen++;TTS.state="paused";speechSynthesis.cancel();ttsUi();return}
  if(!ttsVoice(TTS_LANG[TTS.h._lang]||"tr-TR")&&speechSynthesis.getVoices().length){toast(tt("noVoice"));return}
  if(TTS.state==="idle")iz("dinle");TTS.gen++;TTS.state="playing";speechSynthesis.cancel();ttsSpeak()}
// Hikâye bitince sıradakine geç: önce ilgili hikâyelerden bu dilde okunmamış/dinlenmemiş olan, yoksa bu dildeki herhangi biri
function ttsSiradaki(h){const ok=o=>o.id!==h.id&&hasTr(o,LANG)&&!TTS_DUYULAN.has(o.id);
  const r=related(h,8).map(x=>x.o);return r.find(o=>ok(o)&&!SEEN.has(o.id))||ALL.find(o=>ok(o)&&!SEEN.has(o.id))||r.find(ok)||ALL.find(ok)||null}
function ttsNext(g){const h=TTS.h,n=ttsSiradaki(h);if(!n)return false;TTS_DUYULAN.add(h.id);markSeen(h.id);iz("dinle-devam");
  const l=TTS_LANG[h._lang]||"tr-TR",u=new SpeechSynthesisUtterance(tt("nextAnn")+" "+n.baslik),v=ttsVoice(l);u.lang=l;if(v)u.voice=v;
  const gec=()=>{if(g!==TTS.gen||TTS.state!=="playing")return;TTS_GO=true;go(hrefOf(n))};u.onend=gec;u.onerror=e=>{if(e.error!=="interrupted"&&e.error!=="canceled")gec()};
  speechSynthesis.speak(u);return true}
// Uyku zamanlayıcısı: süre dolunca o an okunan cümle bitince durur; "bu hikâye bitince" seçeneği otomatik geçişi o hikâyeyle sınırlar
function uykuDoldu(){return UYKU.mod==="sure"&&Date.now()>=UYKU.bitis}
function uykuKur(m){UYKU=m==null?{mod:null,bitis:0}:m==="son"?{mod:"son",bitis:0}:{mod:"sure",bitis:Date.now()+m*60000};clearInterval(_uykuT);if(UYKU.mod==="sure")_uykuT=setInterval(ttsUi,20000);if(UYKU.mod)iz("uyku-"+m);ttsUi()}
function uykuIyiGeceler(){const g=++TTS.gen,l=TTS_LANG[(TTS.h&&TTS.h._lang)||LANG]||"tr-TR",u=new SpeechSynthesisUtterance(tt("night")),v=ttsVoice(l);u.lang=l;if(v)u.voice=v;
  uykuKur(null);const son=()=>{if(g===TTS.gen)ttsStop()};u.onend=son;u.onerror=son;speechSynthesis.speak(u)}
function uykuMenu(btn){let m=$("#uykuMenu");if(m&&!m.hidden){m.hidden=true;btn.setAttribute("aria-expanded","false");return}
  if(!m){m=document.createElement("div");m.id="uykuMenu";m.className="uyku-menu";m.setAttribute("role","menu");document.body.appendChild(m);
    document.addEventListener("click",e=>{const mm=$("#uykuMenu");if(mm&&!mm.hidden&&!mm.contains(e.target)&&!e.target.closest("#ttsUyku")){mm.hidden=true;const z=$("#ttsUyku");if(z)z.setAttribute("aria-expanded","false")}})}
  const ops=[[15,"15 "+tt("dk")],[30,"30 "+tt("dk")],[45,"45 "+tt("dk")],[60,"60 "+tt("dk")],["son",tt("uykuSon")],[null,tt("uykuKapat")]];
  const sec=x=>UYKU.mod==="son"?x==="son":UYKU.mod==="sure"?false:x===null;
  m.innerHTML=`<p>${tt("uykuT")}</p>`+ops.map(([v,l])=>`<button type="button" role="menuitemradio" aria-checked="${sec(v)}" data-v="${v}">${l}</button>`).join("");
  m.setAttribute("dir",LANG==="ar"?"rtl":"ltr");m.hidden=false;btn.setAttribute("aria-expanded","true");
  const r=btn.getBoundingClientRect(),w=m.offsetWidth;m.style.top=(r.bottom+6)+"px";m.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";
  m.querySelectorAll("button").forEach(x=>x.onclick=()=>{const v=x.dataset.v;uykuKur(v==="null"?null:v==="son"?"son":+v);m.hidden=true;btn.setAttribute("aria-expanded","false")})}
function ttsStop(){if(!TTS_OK)return;TTS.gen++;if(TTS.state!=="idle"){speechSynthesis.cancel()}TTS.state="idle";TTS.i=0;ttsUi()}
function ttsBind(h){const b=$("#listen");if(!b)return;if(!TTS_OK){b.hidden=true;return}TTS={h,parts:ttsParts(h),i:0,state:"idle",gen:TTS.gen+1};
  b.hidden=false;b.removeAttribute("data-bekle");b.removeAttribute("aria-hidden");b.removeAttribute("tabindex");b.onclick=ttsToggle;$("#ttsStop").onclick=()=>{uykuKur(null);ttsStop()};const zb=$("#ttsUyku");if(zb)zb.onclick=e=>{e.stopPropagation();uykuMenu(zb)};const a=$("#ttsAuto");if(a)a.onclick=()=>{TTS_AUTO=!TTS_AUTO;store.set("zi-oto",TTS_AUTO);ttsUi()};ttsUi();if(TTS_GO){TTS_GO=false;setTimeout(()=>{if(TTS.h===h&&TTS.state==="idle")ttsToggle()},500)}
  try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}}
if(TTS_OK)addEventListener("pagehide",()=>{try{speechSynthesis.cancel()}catch(e){}});
/* ---------- Kendini sına ---------- */
function quizHtml(h){const qs=testsFor(h);if(!qs||!qs.length)return "";
  return `<section class="quiz" id="quiz"><h2>${t("quiz")}</h2><p class="lead">${t("quizLead",{n:qs.length})}</p><div ${LA(h)}>${qs.map((q,k)=>`<div class="q" data-k="${k}"><h3><small>${t("q")} ${k+1}</small>${esc(q.soru)}</h3><div class="opts">${q.secenekler.map((o,j)=>`<button type="button" class="opt" data-j="${j}"><b>${"ABCD"[j]}</b><span>${esc(o)}</span></button>`).join("")}</div><p class="why" hidden></p></div>`).join("")}</div><p class="score" id="score" aria-live="polite"></p></section>`}
function bindQuiz(h){const qs=testsFor(h);if(!qs)return;let right=0,done=0;
  document.querySelectorAll("#quiz .q").forEach(box=>{const q=qs[+box.dataset.k];box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;
    box.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.j===q.dogru)x.classList.add("ok")});if(j!==q.dogru)b.classList.add("no");else right++;done++;
    const w=box.querySelector(".why");w.hidden=false;w.innerHTML=`<strong>${j===q.dogru?t("correct"):t("correctIs",{x:"ABCD"[q.dogru]})}</strong> ${esc(q.aciklama||"")}`;
    if(done===qs.length){$("#score").textContent=`${t("score",{n:qs.length,r:right})} ${right===qs.length?t("bravo"):t("retry")}`;markSeen(h.id);iz("test-bitti");showNext(h)}})})}
// Sıradaki hikâye: related() önerilerinden seçili dilde olan okunmamış ilki, yoksa ilk öneri. Hikâye açılınca metnin hemen altında, testten önce görünür (v14.18).
function showNext(h){const box=$("#nextup");if(!box||CUR!==h)return;const r=related(h,6);if(!r.length)return;
  const tr=x=>hasTr(x.o,LANG),un=x=>!SEEN.has(x.o.id);   // önce seçili dilde ve okunmamış olan
  const x=r.find(o=>tr(o)&&un(o))||r.find(tr)||r.find(un)||r[0],o=x.o;sceneScope("n");
  box.innerHTML=bigCard(o,t("nextUp")+" · "+catName(o),t("readBtn"));box.hidden=false;
  const href=hrefOf(o);document.querySelectorAll("#reader .rel").forEach(a=>{a.hidden=a.getAttribute("href")===href})}
let LASTPATH=null;
function route(){
  if(!PATHS){const m=location.hash.match(/^#h-(.+)$/); if(m)openStory(m[1]); else showHome(); return}
  const old=location.hash.match(/^#h-([a-z0-9-]+)$/);const oh=old&&ALL.find(x=>x.id===old[1]);
  if(oh)history.replaceState(null,"",hrefOf(oh));                      // eski #h-<id> bağlantıları
  const p=location.pathname;if(p===LASTPATH)return;LASTPATH=p;          // yalnızca #çapa değiştiyse bir şey yapma
  const m=p.match(/\/h\/([a-z0-9-]+)\/?(?:index\.html)?$/);
  if(m)openStory(m[1]); else showHome();
}
// Sitede sayfa içi geçiş: aynı dildeki ana sayfa/hikâye adresleri history.pushState ile açılır
function parsePath(p){const m=p.match(/^\/(?:(en|de|ar)\/)?(?:h\/([a-z0-9-]+)\/?)?(?:index\.html)?$/);return m?{lang:m[1]||"tr",id:m[2]||null}:null}
function canSpa(u){if(u.origin!==location.origin)return false;const r=parsePath(u.pathname);if(!r)return false;
  if(r.id&&!ALL.some(x=>x.id===r.id))return false;
  if(r.lang===LANG)return true;
  if(r.lang==="tr"&&r.id){const h=ALL.find(x=>x.id===r.id);return !hasTr(h,LANG)}return false}
function go(url){if(!PATHS){location.hash=url.replace(/^#/,"");return}const u=new URL(url,location.href);
  if(!canSpa(u)){location.href=u.href;return}if(u.pathname!==location.pathname)history.pushState(null,"",u.pathname);route()}
let _sv=0,_okIz=null,_yrIz=null;
window.addEventListener("scroll",()=>{const d=document.documentElement;$("#toTop").hidden=d.scrollTop<900;if($("#reader").hidden||!CUR)return;const p=d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight);$("#progress").style.width=(p*100).toFixed(1)+"%";
  const art=document.querySelector("#reader article");if(art){const r=art.getBoundingClientRect();const pr=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));if(pr>.5&&_yrIz!==CUR.id){_yrIz=CUR.id;iz("okundu-yari")}if(pr>.92){markSeen(CUR.id);if(_okIz!==CUR.id){_okIz=CUR.id;iz("okundu")}}
  const t=Date.now();if(t-_sv>800){_sv=t;store.set("zi-son",{id:CUR.id,p:+pr.toFixed(2)})}}},{passive:true});
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("#reader a");if(!a)return;if(a.closest("#nextup"))iz("siradaki-tik");else if(a.matches(".rel"))iz("ilgili-tik")},true);
$("#toTop").onclick=()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
/* ---------- Bölümler menüsü ve arama (üst çubuk) ---------- */
function menuHtml(){
  const cnt=f=>ALL.filter(f).length;
  const it=(k,ad,n,col,sub)=>`<a role="menuitem" tabindex="-1" href="${homeHref()}" data-k="${k}"${sub?' class="sub"':""}${col?` style="${col}"`:""} aria-current="${state.cat===k&&!Q}"><i></i><span>${esc(ad)}</span><small>${nf(n)}</small></a>`;
  let html=it("hepsi",t("allStories"),ALL.length,"",false)+'<div class="sep" role="separator"></div>';
  CATS.forEach(c=>{html+=it(c.key,catAd(c),cnt(h=>h.kategori===c.key),cc(c.key),false);
    (c.altBolumler||[]).forEach(a=>{const k=c.key+"/"+a.key,n=cnt(h=>h.kategori===c.key&&h.altBolum===a.key);if(n)html+=it(k,catAd(a,k),n,cc(c.key),true)})});
  return html}
function menuOutside(e){if(!$("#secMenu").contains(e.target)&&!$("#secBtn").contains(e.target))closeMenu(false)}
function openMenu(where){const m=$("#secMenu");m.innerHTML=menuHtml();m.hidden=false;$("#secBtn").setAttribute("aria-expanded","true");
  document.addEventListener("pointerdown",menuOutside,true);
  const its=[...m.querySelectorAll("a")];const cur=m.querySelector('a[aria-current="true"]');
  const f=where==="last"?its[its.length-1]:where==="first"?its[0]:(cur||its[0]);if(f){f.focus({preventScroll:true});f.scrollIntoView({block:"nearest"})}}
function closeMenu(ret){const m=$("#secMenu");if(m.hidden)return;m.hidden=true;$("#secBtn").setAttribute("aria-expanded","false");
  document.removeEventListener("pointerdown",menuOutside,true);if(ret)$("#secBtn").focus()}
const toControls=()=>{const y=$("#ctl-top").getBoundingClientRect().top+scrollY+(parseFloat(getComputedStyle($(".controls")).marginTop)||0);window.scrollTo(0,Math.max(0,Math.round(y)))};
// Bir bölüm seçildi: (hikâye sayfasındaysa) ana sayfaya geç, filtreyi uygula, filtre çubuğuna kaydır
function selectCat(k){closeMenu(false);Q="";$("#q").value="";setSrch(false);
  state.cat=k;state.mode="bolum";save();
  if(!$("#reader").hidden)goHome();else renderShelves();
  renderChips();toControls();
  const b=$('#chips [aria-pressed="true"]');if(b){const c=$("#chips");c.scrollLeft+=b.getBoundingClientRect().left-c.getBoundingClientRect().left-(c.clientWidth-b.offsetWidth)/2}}
function setSrch(on){$(".controls").classList.toggle("srch-open",on);$("#qbtn").setAttribute("aria-expanded",on)}
// Üst çubuktaki arama: her sayfadan çalışır; hikâye sayfasındaysa ana sayfaya geçip tam metin aramayı açar
function openSearch(){closeMenu(false);if(!$("#reader").hidden)goHome();setSrch(true);toControls();$("#q").focus({preventScroll:true});loadAra()}
function bindUi(){
$("#m-bolum").onclick=()=>{state.mode="bolum";save();renderChips();renderShelves()};
$("#m-yil").onclick=()=>{state.mode="yil";save();renderChips();renderShelves()};
$("#q").addEventListener("input",e=>{Q=e.target.value;renderShelves()});
$("#q").addEventListener("focus",loadAra);
$("#q").addEventListener("keydown",e=>{if(e.key==="Escape"){const was=!!Q;Q="";e.target.value="";renderShelves();if(!was&&$(".controls").classList.contains("srch-open")){setSrch(false);$("#qbtn").focus()}}});
$("#rnd").onclick=()=>{iz("rastgele");const pool=ALL.filter(h=>!SEEN.has(h.id)&&(!CUR||h.id!==CUR.id));const list=pool.length?pool:ALL;go(hrefOf(list[Math.floor(Math.random()*list.length)]))};
$("#secBtn").onclick=()=>{if($("#secMenu").hidden)openMenu();else closeMenu(true)};
$("#secBtn").addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();openMenu(e.key==="ArrowUp"?"last":"first")}});
$("#secMenu").addEventListener("keydown",e=>{const its=[...$("#secMenu").querySelectorAll("a")];const i=its.indexOf(document.activeElement);
  if(e.key==="Escape"){e.preventDefault();e.stopPropagation();closeMenu(true)}
  else if(e.key==="ArrowDown"){e.preventDefault();its[(i+1)%its.length].focus()}
  else if(e.key==="ArrowUp"){e.preventDefault();its[(i-1+its.length)%its.length].focus()}
  else if(e.key==="Home"){e.preventDefault();its[0].focus()}
  else if(e.key==="End"){e.preventDefault();its[its.length-1].focus()}
  else if(e.key==="Tab")closeMenu(false)});
$("#secMenu").addEventListener("click",e=>{const a=e.target.closest("a[data-k]");if(!a)return;e.preventDefault();selectCat(a.dataset.k)});
$("#shelves").addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a.shelf-all,a.more-card");if(!a)return;e.preventDefault();selectCat(a.dataset.k)});
// Raflarda ← → ile kartlar arasında gezinme
$("#shelves").addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;const a=e.target.closest&&e.target.closest(".rails .grid > .card");if(!a)return;
  const fwd=(e.key==="ArrowRight")!==(document.documentElement.dir==="rtl");const n=fwd?a.nextElementSibling:a.previousElementSibling;if(n&&n.matches(".card")){e.preventDefault();e.stopPropagation();n.focus({preventScroll:true});n.scrollIntoView({block:"nearest",inline:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}});
$("#srch").onclick=openSearch;
$("#qbtn").onclick=()=>{setSrch(true);$("#q").focus();loadAra()};
$("#qclose").onclick=()=>{Q="";$("#q").value="";setSrch(false);renderShelves();$("#qbtn").focus()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#secMenu").hidden){e.preventDefault();closeMenu(true);return}
  const tag=(e.target.tagName||"").toLowerCase();if(tag==="input"||tag==="textarea"||tag==="select"||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==="/"){e.preventDefault();openSearch();return}
  if($("#reader").hidden||!CUR)return;const i=ALL.findIndex(x=>x.id===(WANT||CUR.id));
  if(e.key==="ArrowRight"&&ALL[i+1])go(hrefOf(ALL[i+1]));else if(e.key==="ArrowLeft"&&ALL[i-1])go(hrefOf(ALL[i-1]));else if(e.key==="Escape")goHome()});
$("#lang").innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}"${k===LANG?" selected":""}>${v}</option>`).join("");
$("#lang").onchange=e=>{const L=e.target.value;store.set("zi-dil",L);try{sessionStorage.setItem("zi-dil-s",L)}catch(x){}
  if(SITE){location.href=CUR?hrefOf(CUR,L):homeHref(L);return}
  LANG=L;localize();applyLang();renderStats();renderChips();garBind();renderBands();renderShelves();if(CUR){const y=scrollY;openStory(CUR.id);scrollTo(0,y)}};
if(PATHS)window.addEventListener("popstate",route);else window.addEventListener("hashchange",route);
if(SITE)document.addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target||a.hasAttribute("download"))return;
  const u=new URL(a.href,location.href);if(u.hash&&u.pathname===location.pathname)return;
  if(!canSpa(u))return;e.preventDefault();
  if(u.pathname===location.pathname){if(!CUR)window.scrollTo(0,0);return}
  history.pushState(null,"",u.pathname);route()});
}

$("#copy").onclick=()=>{const m=$("#mail").textContent;const ok=()=>{$("#copy").textContent=t("copied")};
  try{navigator.clipboard.writeText(m).then(ok,()=>{selectMail()})}catch(e){selectMail()}};
function selectMail(){const r=document.createRange();r.selectNodeContents($("#mail"));const s=getSelection();s.removeAllRanges();s.addRange(r)}


function applyLang(){
  const R=document.documentElement;R.lang=LANG;R.dir=LANG==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  $("#q").placeholder=t("searchPh");$("#q").setAttribute("aria-label",t("searchAria"));
  $("#chips").setAttribute("aria-label",t("chipsAria"));document.querySelector(".modes").setAttribute("aria-label",t("sortAria"));
  $("#toTop").setAttribute("aria-label",t("toTop"));$("#rnd").setAttribute("aria-label",t("rnd"));$("#rnd").title=t("rnd");$("#lang").setAttribute("aria-label",t("langAria"));
  const n=$("#trnote");n.textContent=homeNote();n.hidden=!n.textContent;
  document.querySelectorAll("[data-legal]").forEach(a=>a.setAttribute("href",(LEGAL[LANG]||LEGAL.tr)[+a.dataset.legal]));
  const lg=document.querySelector("footer .legal");if(lg)lg.setAttribute("aria-label",t("legalAria"));
  if(PATHS)document.querySelector(".brand").setAttribute("href",homeHref());
  $("#secMenu").setAttribute("aria-label",t("sections"));$("#srch").setAttribute("aria-label",t("searchOpen"));$("#srch").title=t("searchOpen");
  $("#qbtn").setAttribute("aria-label",t("searchOpen"));$("#qclose").setAttribute("aria-label",t("searchClose"));
  $("#lcode").textContent=LANG.toUpperCase();$("#heroShort").textContent=heroShort();
}
const heroShort=()=>t("heroShort",{n:nf(LANG==="tr"?ALL.length:coverage())});
function homeNote(){const cv=coverage();return LANG==="tr"?"":(cv>=ALL.length?"":(cv?t("partial",{n:cv,N:ALL.length}):t("trOnlyHome")))}
async function boot(){
  let d;
  if(SITE){
    const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(r.status+" "+u);return r.json()});
    const [idx,ov]=await Promise.all([get(SITE.idx),LANG!=="tr"&&SITE.ov&&SITE.ov[LANG]?get(SITE.ov[LANG]):null]);
    d=idx;d.ceviri={};if(ov)d.ceviri[LANG]=ov;d.testler={};
  }else d=window.__DATA__||{kategoriler:[],hikayeler:[]};
  initData(d);
  HYD=!!$("#reader").dataset.ssr;
  bindUi();
  localize();applyLang();
  renderStats();renderChips();garBind();
  if(!PRE)route();
}
boot();
if(PRE)window.__ZN_API={
  lang(l){LANG=l;localize();applyLang();return LANG},
  t:(k,v)=>t(k,v),
  home(){NOSCENE=true;const o={stats:statsHtml(),chips:chipsHtml(),shelves:shelvesHtml()};NOSCENE=false;const r={};for(const k in o)r[k]={html:o[k],h:fnv(o[k])};r.trnote=homeNote();r.heroShort=heroShort();return r},
  story(id){const i=ALL.findIndex(h=>h.id===id),h=ALL[i];const html=readerHtml(h,ALL[i-1],ALL[i+1],true);return {html,h:fnv(html),baslik:h.baslik,ozet:h.ozet,lang:h._lang,cat:catName(h),era:eraName(h.donem),year:yearTxt(h.yil)}},
  scene(o){sceneScope("og");return scene(typeof o==="string"?ALL.find(h=>h.id===o):o)},
  dk(){const r={};ALL.forEach(h=>r[h.id]=mins(h));return r},
  words(){const r={};ALL.forEach(h=>{const w=new Set(fold((h.bolumler||[]).map(b=>b.baslik+" "+b.metin).join(" ")).split(/\s+/).filter(Boolean));r[h.id]=[...w].join(" ")});return r},
  ids(){return ALL.map(h=>h.id)}
};
})();
