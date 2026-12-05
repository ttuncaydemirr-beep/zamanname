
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
const I18N={"tr": {"brandTag": "Tarih, hikâye gibi", "ata": "Atatürk", "rnd": "Rastgele hikâye", "heroH": "Tarihi <em>oradaymış</em> gibi oku.", "heroP": "Savaş meydanlarından laboratuvarlara, tahtlardan stadyumlara: insanlığın dönüm noktaları, yaşayanların gözünden anlatılmış hikâyeler.", "stStories": "hikâye", "stSections": "bölüm", "stYears": "yıllık yolculuk", "ribbon": "Zaman şeridi", "ribbonHint": "Bir yıla dokun, hikâyeyi aç", "searchPh": "Hikâye, kişi, yer ya da yıl ara", "searchAria": "Hikâyelerde ara", "chipsAria": "Bölüm seç", "sortAria": "Sıralama", "byCat": "Bölümlere göre", "byYear": "Yıllara göre", "all": "Tümü", "footer": "Zamanname · Hikâyeler güvenilir kaynaklara dayanır; anlatım için kurulan sahneler kurgusaldır.", "contact": "İletişim:", "copy": "Kopyala", "copied": "Kopyalandı", "toTop": "Sayfanın başına dön", "seen": "✓ Okundu", "read": "Hikâyeyi oku →", "min": "dk", "lifeAria": "Hayat çizelgesi", "also": "Sitede ayrıca", "special": "Özel bölüm", "nStories": "{n} hikâye", "sub": "Alt bölüm", "eraNote": "{n} hikâye, eskiden yeniye.", "emptySec": "Bu bölümde henüz hikâye yok.", "resTitle": "“{q}” için {n} hikâye", "clear": "Aramayı temizle", "noRes": "Bu aramayla eşleşen hikâye yok. Bir kişi adı (Barbaros), bir yer (Efes) ya da bir yıl (1453) deneyin.", "results": "{n} sonuç", "today": "Bugün tarihte", "upcoming": "Yaklaşan yıl dönümü · {d}", "resume": "Kaldığın yerden devam et", "readPct": "%{p} okundu", "journey": "Okuma yolculuğun", "nOfRead": "{n} / {N} hikâye okundu", "journeyY": "Okuduğun hikâyeler kartlarda işaretlenir.", "journeyN": "Bir hikâyeyi sonuna kadar okuduğunda burada işaretlenir.", "progressAria": "Okuma ilerlemesi", "sameSec": "Aynı bölüm", "sameEra": "Aynı dönem: {x}", "samePlace": "Aynı yer: {x}", "sameCountry": "Aynı ülke: {x}", "shared": "Ortak konu: {x}", "sameYear": "Aynı yıl", "yearsApart": "{n} yıl arayla", "similar": "Benzer konu", "related": "Bunu da okuyun", "back": "← Tüm hikâyeler", "fsDown": "Yazıyı küçült", "fsUp": "Yazıyı büyüt", "share": "Bağlantıyı kopyala", "linkCopied": "Bağlantı kopyalandı", "readMin": "{n} dk okuma", "chrono": "Kronoloji", "dyk": "Biliyor muydun?", "sources": "Kaynaklar", "prev": "← Önceki", "next": "Sonraki →", "kbd": "İpucu: ← ve → tuşlarıyla hikâyeler arasında geçebilir, Esc ile ana sayfaya dönebilirsin.", "quiz": "Kendini sına", "quizLead": "{n} soru. Cevabını seç; açıklama hemen altında çıkar.", "q": "SORU", "correct": "Doğru.", "correctIs": "Doğru cevap {x}.", "score": "{n} sorudan {r} doğru.", "bravo": "Tebrikler!", "retry": "Hikâyeye dönüp yeniden bakabilirsin.", "bc": "MÖ {y}", "trOnly": "", "trOnlyHome": "", "langAria": "Dil", "partial": "", "privacy": "Gizlilik", "about": "Hakkımızda", "contactPage": "İletişim", "legalAria": "Site bilgileri", "illus": "{x} için illüstrasyon", "sections": "Bölümler", "allStories": "Tüm hikâyeler", "searchOpen": "Ara", "searchClose": "Aramayı kapat", "heroShort": "Kaynaklara dayanan {n} kısa tarih hikâyesi; her birinin sonunda küçük bir test var.", "pickLabel": "Önce bunu oku", "pickToday": "Bugün yıl dönümü", "pickOn": "{d} yıl dönümü", "pickEditor": "Editörün seçimi", "readNow": "Hikâyeyi oku", "sameDay": "Aynı gün:", "nextUp": "Sıradaki hikâye", "readBtn": "Oku", "seeAll": "Tümü →", "moreN": "+{n} hikâye daha", "seeAllAria": "{x}: tüm hikâyeler", "dq": "Günün sorusu", "dqRead": "Hikâyesini oku", "streak": "{n} gündür üst üste", "save": "Kaydet", "saved": "Kaydedildi", "saveAria": "Okuma listeme ekle", "savedAria": "Okuma listemden çıkar", "myList": "Okuma listen", "more": "+{n} hikâye daha", "newest": "Yeni eklenenler", "shareOn": "Paylaş", "toc": "İçindekiler", "listAdd": "Okuma listene eklendi", "listDel": "Okuma listenden çıkarıldı", "kalkislar": "Kalkışlar", "gar": "Zaman Garı", "gunSeferi": "Günün seferi", "ydBugun": "Bugün {n}. yıl dönümü", "ydGun": "{d} · {n}. yıl dönümü", "peron": "Peron {n}", "dkYol": "{n} dk yol", "bin": "Bu sefere bin", "sakla": "Bileti sakla", "saklandi": "Bilet cebinde", "siradaki": "Sıradaki seferler", "sirAlt": "Yaklaşan yıl dönümleri", "kYil": "Yıl", "kVaris": "Varış", "kSefer": "Sefer", "kPeron": "Peron", "kKalkis": "Kalkış", "kDurum": "Durum", "nYil": "{n}. yıl", "kontrol": "Bilet kontrolü", "kontrolAlt": "Günde bir soru. Cevapla, sefer kartın delinsin.", "seferKarti": "Sefer kartı", "son7": "Son 7 gün", "seri": "gündür üst üste yolculuk", "seriNot": "Bugünün deliği boş. Günün sorusunu cevapla, delik atılsın.", "seriTamam": "Bugünün deliği atıldı. Yarın yeni bir sefer var.", "bugun": "Bugün", "gecmis": "Geçmiş seferler", "gecmisAlt": "Son günlerin seferleri. Kaçırdığın varsa tren hâlâ peronda.", "kacirdin": "Kaçırdın", "gunSec": "Günün seferi", "biletlerim": "Biletlerim", "biletAlt": "Sonra okumak için sakladığın seferler.", "iade": "Bileti iade et", "biletOku": "Sefere bin", "harita": "Hat haritası", "haritaAlt": "Her çağ bir hat, her hikâye bir durak. Hat yana kayar; bir durağa dokun, hikâyesi açılsın.", "hatAd": "{x} hattı", "durakSay": "{n} durak", "vitrin": "Bekleme salonu vitrini", "vitrinAlt": "Her hafta vitrine bir hikâye konur.", "haftaEseri": "Haftanın eseri", "eserGit": "Vitrindeki hikâyeyi oku", "yeni": "Yeni açılan hatlar", "yeniAlt": "Siteye son eklenen hikâyeler.", "yeniEtiket": "Yeni hat", "acilis": "Açılış: {d}", "arsiv": "Arşiv", "arsivAlt": "Her bölüm bir peron. Bölüm seç, ara ya da yıllara göre sırala.", "gunNushasi": "Günün Nüshası", "ozelBaski": "Özel baskı", "yilMuhur": "yıl", "howWeWork": "Nasıl hazırlıyoruz?", "findLib": "Kütüphanede bul", "kzKesin": "Kesin olan", "kzTart": "Tartışmalı olan", "kzNot": "Tartışmalı noktalarda farklı görüşleri özetliyoruz; hüküm vermiyoruz."}, "en": {"brandTag": "History, told as stories", "ata": "Atatürk", "rnd": "Random story", "heroH": "Read history as if <em>you were there</em>.", "heroP": "From battlefields to laboratories, from thrones to stadiums: humanity's turning points, told through the eyes of the people who lived them.", "stStories": "stories", "stSections": "sections", "stYears": "years of history", "ribbon": "Timeline", "ribbonHint": "Tap a year to open its story", "searchPh": "Search stories, people, places or years", "searchAria": "Search the stories", "chipsAria": "Choose a section", "sortAria": "Sort", "byCat": "By section", "byYear": "By era", "all": "All", "footer": "Zamanname · The stories are based on reliable sources; the opening scenes are imagined for the telling.", "contact": "Contact:", "copy": "Copy", "copied": "Copied", "toTop": "Back to top", "seen": "✓ Read", "read": "Read the story →", "min": "min", "lifeAria": "Life timeline", "also": "Also on the site", "special": "Special section", "nStories": "{n} stories", "sub": "Subsection", "eraNote": "{n} stories, oldest first.", "emptySec": "No stories in this section yet.", "resTitle": "{n} stories for “{q}”", "clear": "Clear search", "noRes": "No stories match this search. Try a person (Barbaros), a place (Ephesus) or a year (1453).", "results": "{n} results", "today": "On this day", "upcoming": "Coming anniversary · {d}", "resume": "Continue where you left off", "readPct": "{p}% read", "journey": "Your reading journey", "nOfRead": "{n} / {N} stories read", "journeyY": "Stories you have read are marked on their cards.", "journeyN": "When you finish a story, it is marked here.", "progressAria": "Reading progress", "sameSec": "Same section", "sameEra": "Same era: {x}", "samePlace": "Same place: {x}", "sameCountry": "Same country: {x}", "shared": "Shared topic: {x}", "sameYear": "Same year", "yearsApart": "{n} years apart", "similar": "Similar topic", "related": "Read next", "back": "← All stories", "fsDown": "Smaller text", "fsUp": "Larger text", "share": "Copy link", "linkCopied": "Link copied", "readMin": "{n} min read", "chrono": "Timeline", "dyk": "Did you know?", "sources": "Sources", "prev": "← Previous", "next": "Next →", "kbd": "Tip: use ← and → to move between stories, and Esc to return home.", "quiz": "Test yourself", "quizLead": "{n} questions. Pick an answer; the explanation appears right below.", "q": "QUESTION", "correct": "Correct.", "correctIs": "The correct answer is {x}.", "score": "{r} of {n} correct.", "bravo": "Well done!", "retry": "You can look back at the story and try again.", "bc": "{y} BC", "trOnly": "This story is currently available in Turkish only.", "trOnlyHome": "The interface is in English; the stories themselves are currently in Turkish.", "langAria": "Language", "partial": "{n} of {N} stories are available in English so far; the rest are shown in Turkish.", "nStories1": "1 story", "resTitle1": "1 story for “{q}”", "results1": "1 result", "eraNote1": "1 story.", "privacy": "Privacy", "about": "About", "contactPage": "Contact", "legalAria": "Site information", "illus": "Illustration for {x}", "sections": "Sections", "allStories": "All stories", "searchOpen": "Search", "searchClose": "Close search", "heroShort": "{n} short history stories based on reliable sources, each ending with a short quiz.", "pickLabel": "Start here", "pickToday": "Anniversary today", "pickOn": "Anniversary on {d}", "pickEditor": "Editor's pick", "readNow": "Read the story", "sameDay": "Same day:", "nextUp": "Next story", "readBtn": "Read", "seeAll": "See all →", "moreN": "+{n} more stories", "seeAllAria": "{x}: all stories", "dq": "Question of the day", "dqRead": "Read the story", "streak": "{n} days in a row", "save": "Save", "saved": "Saved", "saveAria": "Add to my reading list", "savedAria": "Remove from my reading list", "myList": "Your reading list", "more": "+{n} more", "newest": "Recently added", "shareOn": "Share", "toc": "Contents", "listAdd": "Added to your reading list", "listDel": "Removed from your reading list", "kalkislar": "Departures", "gar": "Time Station", "gunSeferi": "Today's journey", "ydBugun": "On this day, {n} years ago", "ydGun": "{d} · {n} years ago", "peron": "Platform {n}", "dkYol": "{n} min ride", "bin": "Board this train", "sakla": "Keep the ticket", "saklandi": "Ticket kept", "siradaki": "Next departures", "sirAlt": "Upcoming anniversaries", "kYil": "Year", "kVaris": "To", "kSefer": "Journey", "kPeron": "Platform", "kKalkis": "Departs", "kDurum": "Status", "nYil": "{n} years", "kontrol": "Ticket check", "kontrolAlt": "One question a day. Answer it and your travel card gets punched.", "seferKarti": "Travel card", "son7": "Last 7 days", "seri": "days travelling in a row", "seriNot": "Today's hole is still empty. Answer the question of the day to punch it.", "seriTamam": "Today's hole is punched. A new journey leaves tomorrow.", "bugun": "Today", "gecmis": "Past departures", "gecmisAlt": "The journeys of the last few days. Missed one? The train is still at the platform.", "kacirdin": "Missed", "gunSec": "Journey of the day", "biletlerim": "My tickets", "biletAlt": "Journeys you kept to read later.", "iade": "Return ticket", "biletOku": "Board", "harita": "Line map", "haritaAlt": "Each era is a line, each story a stop. Lines scroll sideways; tap a stop to open its story.", "hatAd": "{x} line", "durakSay": "{n} stops", "vitrin": "Waiting room display", "vitrinAlt": "Each week one story goes on display.", "haftaEseri": "Exhibit of the week", "eserGit": "Read the story on display", "yeni": "Newly opened lines", "yeniAlt": "The latest stories added to the site.", "yeniEtiket": "New line", "acilis": "Opened {d}", "arsiv": "Archive", "arsivAlt": "Each section is a platform. Pick a section, search, or sort by year.", "gunNushasi": "Today's Edition", "ozelBaski": "Special edition", "yilMuhur": "years", "howWeWork": "How we work", "findLib": "Find in a library", "kzKesin": "What is certain", "kzTart": "What is debated", "kzNot": "Where historians disagree, we summarise the views rather than pick a side."}, "de": {"brandTag": "Geschichte, erzählt wie eine Geschichte", "ata": "Atatürk", "rnd": "Zufällige Geschichte", "heroH": "Lies Geschichte, als wärst du <em>dabei gewesen</em>.", "heroP": "Von Schlachtfeldern bis zu Laboren, von Thronen bis zu Stadien: die Wendepunkte der Menschheit, erzählt aus der Sicht derer, die sie erlebten.", "stStories": "Geschichten", "stSections": "Bereiche", "stYears": "Jahre Geschichte", "ribbon": "Zeitleiste", "ribbonHint": "Tippe auf ein Jahr, um die Geschichte zu öffnen", "searchPh": "Geschichten, Personen, Orte oder Jahre suchen", "searchAria": "In den Geschichten suchen", "chipsAria": "Bereich wählen", "sortAria": "Sortierung", "byCat": "Nach Bereichen", "byYear": "Nach Epochen", "all": "Alle", "footer": "Zamanname · Die Geschichten stützen sich auf verlässliche Quellen; die Eingangsszenen sind für die Erzählung erdacht.", "contact": "Kontakt:", "copy": "Kopieren", "copied": "Kopiert", "toTop": "Nach oben", "seen": "✓ Gelesen", "read": "Geschichte lesen →", "min": "Min.", "lifeAria": "Lebenszeitleiste", "also": "Außerdem auf der Seite", "special": "Sonderbereich", "nStories": "{n} Geschichten", "sub": "Unterbereich", "eraNote": "{n} Geschichten, die ältesten zuerst.", "emptySec": "In diesem Bereich gibt es noch keine Geschichten.", "resTitle": "{n} Geschichten zu „{q}“", "clear": "Suche löschen", "noRes": "Keine Geschichte passt zu dieser Suche. Versuche eine Person (Barbaros), einen Ort (Ephesos) oder ein Jahr (1453).", "results": "{n} Ergebnisse", "today": "Heute in der Geschichte", "upcoming": "Nächster Jahrestag · {d}", "resume": "Weiterlesen, wo du aufgehört hast", "readPct": "{p} % gelesen", "journey": "Deine Lesereise", "nOfRead": "{n} / {N} Geschichten gelesen", "journeyY": "Gelesene Geschichten werden auf ihren Karten markiert.", "journeyN": "Wenn du eine Geschichte zu Ende liest, wird sie hier markiert.", "progressAria": "Lesefortschritt", "sameSec": "Gleicher Bereich", "sameEra": "Gleiche Epoche: {x}", "samePlace": "Gleicher Ort: {x}", "sameCountry": "Gleiches Land: {x}", "shared": "Gemeinsames Thema: {x}", "sameYear": "Gleiches Jahr", "yearsApart": "{n} Jahre auseinander", "similar": "Ähnliches Thema", "related": "Lies auch", "back": "← Alle Geschichten", "fsDown": "Schrift verkleinern", "fsUp": "Schrift vergrößern", "share": "Link kopieren", "linkCopied": "Link kopiert", "readMin": "{n} Min. Lesezeit", "chrono": "Zeittafel", "dyk": "Wusstest du?", "sources": "Quellen", "prev": "← Zurück", "next": "Weiter →", "kbd": "Tipp: Mit ← und → wechselst du zwischen Geschichten, mit Esc kommst du zur Startseite.", "quiz": "Teste dich", "quizLead": "{n} Fragen. Wähle eine Antwort; die Erklärung erscheint direkt darunter.", "q": "FRAGE", "correct": "Richtig.", "correctIs": "Richtig ist {x}.", "score": "{r} von {n} richtig.", "bravo": "Glückwunsch!", "retry": "Du kannst in der Geschichte nachlesen und es noch einmal versuchen.", "bc": "{y} v. Chr.", "trOnly": "Diese Geschichte gibt es derzeit nur auf Türkisch.", "trOnlyHome": "Die Oberfläche ist auf Deutsch; die Geschichten selbst sind derzeit auf Türkisch.", "langAria": "Sprache", "partial": "{n} von {N} Geschichten gibt es bisher auf Deutsch; die übrigen werden auf Türkisch angezeigt.", "nStories1": "1 Geschichte", "resTitle1": "1 Geschichte zu „{q}“", "results1": "1 Ergebnis", "eraNote1": "1 Geschichte.", "privacy": "Datenschutz", "about": "Über uns", "contactPage": "Kontakt", "legalAria": "Informationen zur Website", "illus": "Illustration zu {x}", "sections": "Rubriken", "allStories": "Alle Geschichten", "searchOpen": "Suchen", "searchClose": "Suche schließen", "heroShort": "{n} kurze Geschichten aus der Geschichte, gestützt auf verlässliche Quellen – jede endet mit einem kleinen Quiz.", "pickLabel": "Lies das zuerst", "pickToday": "Jahrestag heute", "pickOn": "Jahrestag am {d}", "pickEditor": "Empfehlung der Redaktion", "readNow": "Geschichte lesen", "sameDay": "Am selben Tag:", "nextUp": "Nächste Geschichte", "readBtn": "Lesen", "seeAll": "Alle →", "moreN": "+{n} weitere Geschichten", "seeAllAria": "{x}: alle Geschichten", "dq": "Frage des Tages", "dqRead": "Zur Geschichte", "streak": "{n} Tage in Folge", "save": "Merken", "saved": "Gemerkt", "saveAria": "Zur Leseliste hinzufügen", "savedAria": "Von der Leseliste entfernen", "myList": "Deine Leseliste", "more": "+{n} weitere", "newest": "Neu hinzugefügt", "shareOn": "Teilen", "toc": "Inhalt", "listAdd": "Zur Leseliste hinzugefügt", "listDel": "Von der Leseliste entfernt", "kalkislar": "Abfahrten", "gar": "Zeitbahnhof", "gunSeferi": "Fahrt des Tages", "ydBugun": "Heute vor {n} Jahren", "ydGun": "{d} · vor {n} Jahren", "peron": "Gleis {n}", "dkYol": "{n} Min. Fahrt", "bin": "In diesen Zug steigen", "sakla": "Fahrkarte aufheben", "saklandi": "Fahrkarte aufgehoben", "siradaki": "Nächste Abfahrten", "sirAlt": "Kommende Jahrestage", "kYil": "Jahr", "kVaris": "Ziel", "kSefer": "Fahrt", "kPeron": "Gleis", "kKalkis": "Abfahrt", "kDurum": "Status", "nYil": "{n} Jahre", "kontrol": "Fahrkartenkontrolle", "kontrolAlt": "Eine Frage pro Tag. Antworte, und deine Streckenkarte wird gelocht.", "seferKarti": "Streckenkarte", "son7": "Letzte 7 Tage", "seri": "Tage in Folge unterwegs", "seriNot": "Das heutige Feld ist noch leer. Beantworte die Frage des Tages, dann wird es gelocht.", "seriTamam": "Das heutige Feld ist gelocht. Morgen fährt ein neuer Zug.", "bugun": "Heute", "gecmis": "Vergangene Abfahrten", "gecmisAlt": "Die Fahrten der letzten Tage. Eine verpasst? Der Zug steht noch am Gleis.", "kacirdin": "Verpasst", "gunSec": "Fahrt des Tages", "biletlerim": "Meine Fahrkarten", "biletAlt": "Fahrten, die du dir für später aufgehoben hast.", "iade": "Fahrkarte zurückgeben", "biletOku": "Einsteigen", "harita": "Liniennetz", "haritaAlt": "Jede Epoche ist eine Linie, jede Geschichte eine Station. Die Linien lassen sich seitlich schieben; tippe auf eine Station.", "hatAd": "Linie {x}", "durakSay": "{n} Stationen", "vitrin": "Vitrine im Wartesaal", "vitrinAlt": "Jede Woche kommt eine Geschichte in die Vitrine.", "haftaEseri": "Stück der Woche", "eserGit": "Die Geschichte in der Vitrine lesen", "yeni": "Neu eröffnete Linien", "yeniAlt": "Die zuletzt hinzugefügten Geschichten.", "yeniEtiket": "Neue Linie", "acilis": "Eröffnet am {d}", "arsiv": "Archiv", "arsivAlt": "Jede Rubrik ist ein Gleis. Wähle eine Rubrik, suche oder sortiere nach Jahren.", "gunNushasi": "Ausgabe des Tages", "ozelBaski": "Sonderausgabe", "yilMuhur": "Jahre", "howWeWork": "So arbeiten wir", "findLib": "In Bibliotheken finden", "kzKesin": "Was sicher ist", "kzTart": "Was umstritten ist", "kzNot": "Bei umstrittenen Punkten fassen wir die Sichtweisen zusammen, ohne zu urteilen."}, "ar": {"brandTag": "التاريخ كما تُروى الحكايات", "ata": "أتاتورك", "rnd": "حكاية عشوائية", "heroH": "اقرأ التاريخ كأنك <em>كنت هناك</em>.", "heroP": "من ساحات المعارك إلى المختبرات، ومن العروش إلى الملاعب: منعطفات البشرية كما رآها من عاشوها.", "stStories": "حكاية", "stSections": "قسمًا", "stYears": "عامًا من التاريخ", "ribbon": "الخط الزمني", "ribbonHint": "اضغط على سنة لتفتح حكايتها", "searchPh": "ابحث عن حكاية أو شخص أو مكان أو سنة", "searchAria": "البحث في الحكايات", "chipsAria": "اختر قسمًا", "sortAria": "الترتيب", "byCat": "حسب الأقسام", "byYear": "حسب العصور", "all": "الكل", "footer": "Zamanname · تستند الحكايات إلى مصادر موثوقة؛ أما المشاهد الافتتاحية فمتخيلة لأغراض السرد.", "contact": "للتواصل:", "copy": "نسخ", "copied": "تم النسخ", "toTop": "العودة إلى الأعلى", "seen": "✓ مقروءة", "read": "← اقرأ الحكاية", "min": "د", "lifeAria": "خط الحياة الزمني", "also": "أيضًا في الموقع", "special": "قسم خاص", "nStories": "{n} حكاية", "sub": "قسم فرعي", "eraNote": "{n} حكاية، من الأقدم إلى الأحدث.", "emptySec": "لا توجد حكايات في هذا القسم بعد.", "resTitle": "{n} حكاية عن «{q}»", "clear": "مسح البحث", "noRes": "لا توجد حكاية تطابق هذا البحث. جرّب اسم شخص (Barbaros) أو مكان (Efes) أو سنة (1453).", "results": "{n} نتيجة", "today": "في مثل هذا اليوم", "upcoming": "الذكرى القادمة · {d}", "resume": "تابع من حيث توقفت", "readPct": "قُرئ {p}%", "journey": "رحلتك في القراءة", "nOfRead": "قرأت {n} من {N} حكاية", "journeyY": "تُعلَّم الحكايات التي قرأتها على بطاقاتها.", "journeyN": "عندما تُنهي قراءة حكاية، تُعلَّم هنا.", "progressAria": "تقدّم القراءة", "sameSec": "القسم نفسه", "sameEra": "العصر نفسه: {x}", "samePlace": "المكان نفسه: {x}", "sameCountry": "البلد نفسه: {x}", "shared": "موضوع مشترك: {x}", "sameYear": "السنة نفسها", "yearsApart": "بفارق {n} عامًا", "similar": "موضوع مشابه", "related": "اقرأ أيضًا", "back": "جميع الحكايات →", "fsDown": "تصغير الخط", "fsUp": "تكبير الخط", "share": "نسخ الرابط", "linkCopied": "تم نسخ الرابط", "readMin": "{n} دقائق قراءة", "chrono": "التسلسل الزمني", "dyk": "هل تعلم؟", "sources": "المصادر", "prev": "السابق →", "next": "← التالي", "kbd": "تلميح: استخدم ← و → للتنقل بين الحكايات، وEsc للعودة إلى الصفحة الرئيسية.", "quiz": "اختبر نفسك", "quizLead": "{n} أسئلة. اختر إجابة؛ يظهر الشرح أسفلها مباشرة.", "q": "السؤال", "correct": "صحيح.", "correctIs": "الإجابة الصحيحة هي {x}.", "score": "{r} من {n} صحيحة.", "bravo": "أحسنت!", "retry": "يمكنك العودة إلى الحكاية والمحاولة مرة أخرى.", "bc": "{y} ق.م", "trOnly": "هذه الحكاية متاحة حاليًا باللغة التركية فقط.", "trOnlyHome": "الواجهة بالعربية؛ أما الحكايات نفسها فهي حاليًا باللغة التركية.", "langAria": "اللغة", "partial": "تتوفر حتى الآن {n} من {N} حكاية بالعربية، وتُعرض البقية بالتركية.", "privacy": "الخصوصية", "about": "من نحن", "contactPage": "اتصل بنا", "legalAria": "معلومات الموقع", "illus": "رسم توضيحي: {x}", "sections": "الأقسام", "allStories": "كل القصص", "searchOpen": "بحث", "searchClose": "إغلاق البحث", "heroShort": "{n} قصة تاريخية قصيرة مستندة إلى مصادر موثوقة، وفي نهاية كل قصة اختبار قصير.", "pickLabel": "ابدأ بهذه القصة", "pickToday": "ذكرى اليوم", "pickOn": "ذكرى {d}", "pickEditor": "اختيار المحرر", "readNow": "اقرأ القصة", "sameDay": "في اليوم نفسه:", "nextUp": "القصة التالية", "readBtn": "اقرأ", "seeAll": "الكل ←", "moreN": "+{n} حكايات أخرى", "seeAllAria": "{x}: كل القصص", "dq": "سؤال اليوم", "dqRead": "اقرأ القصة", "streak": "{n} أيام متتالية", "save": "احفظ", "saved": "محفوظة", "saveAria": "أضف إلى قائمة قراءتي", "savedAria": "احذف من قائمة قراءتي", "myList": "قائمة قراءتك", "more": "+{n} أخرى", "newest": "أُضيفت حديثًا", "shareOn": "شارك", "toc": "المحتويات", "listAdd": "أُضيفت إلى قائمة قراءتك", "listDel": "حُذفت من قائمة قراءتك", "kalkislar": "المغادرة", "gar": "محطة الزمن", "gunSeferi": "رحلة اليوم", "ydBugun": "في مثل هذا اليوم قبل {n} عامًا", "ydGun": "{d} · قبل {n} عامًا", "peron": "الرصيف {n}", "dkYol": "{n} دقائق", "bin": "اركب هذه الرحلة", "sakla": "احتفظ بالتذكرة", "saklandi": "التذكرة محفوظة", "siradaki": "الرحلات القادمة", "sirAlt": "ذكريات تقترب", "kYil": "السنة", "kVaris": "الوجهة", "kSefer": "الرحلة", "kPeron": "الرصيف", "kKalkis": "المغادرة", "kDurum": "الحالة", "nYil": "{n} عامًا", "kontrol": "فحص التذاكر", "kontrolAlt": "سؤال واحد كل يوم. أجب عنه لتُثقب بطاقة رحلاتك.", "seferKarti": "بطاقة الرحلات", "son7": "آخر 7 أيام", "seri": "أيام متتالية من السفر", "seriNot": "خانة اليوم ما زالت فارغة. أجب عن سؤال اليوم لتُثقب.", "seriTamam": "ثُقبت خانة اليوم. غدًا رحلة جديدة.", "bugun": "اليوم", "gecmis": "الرحلات السابقة", "gecmisAlt": "رحلات الأيام الأخيرة. إن فاتتك واحدة فالقطار ما زال على الرصيف.", "kacirdin": "فاتتك", "gunSec": "رحلة اليوم", "biletlerim": "تذاكري", "biletAlt": "رحلات احتفظت بها لتقرأها لاحقًا.", "iade": "أعد التذكرة", "biletOku": "اركب", "harita": "خريطة الخطوط", "haritaAlt": "كل عصر خط، وكل قصة محطة. الخطوط تتحرك جانبًا؛ المس محطة لتفتح قصتها.", "hatAd": "خط {x}", "durakSay": "{n} محطة", "vitrin": "واجهة قاعة الانتظار", "vitrinAlt": "كل أسبوع تُعرض في الواجهة قصة واحدة.", "haftaEseri": "معروض الأسبوع", "eserGit": "اقرأ القصة المعروضة", "yeni": "خطوط افتُتحت حديثًا", "yeniAlt": "أحدث القصص المضافة إلى الموقع.", "yeniEtiket": "خط جديد", "acilis": "افتُتح في {d}", "arsiv": "الأرشيف", "arsivAlt": "كل قسم رصيف. اختر قسمًا أو ابحث أو رتّب حسب السنوات.", "gunNushasi": "عدد اليوم", "ozelBaski": "طبعة خاصة", "yilMuhur": "عامًا", "howWeWork": "كيف نعمل", "findLib": "ابحث عنه في المكتبات", "kzKesin": "ما هو مؤكد", "kzTart": "ما هو موضع خلاف", "kzNot": "في المسائل الخلافية نعرض الآراء المختلفة دون أن نحكم بينها."}};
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
  case "sehir":{let s=`<g fill="${I}">`;let x=20;while(x<780){const w=40+r()*70,h=50+r()*90;s+=`<rect x="${x}" y="${380-h}" width="${w}" height="${h}"/>`;if(r()<.45)s+=`<path d="M${x} ${380-h} Q${x+w/2} ${380-h-w*.9} ${x+w} ${380-h}z"/>`;if(r()<.35){s+=`<rect x="${x+w+4}" y="${380-h-90}" width="9" height="${h+90}"/><path d="M${x+w+4} ${380-h-90} l4.5 -22 4.5 22z"/>`}x+=w+12}
    s+=`<path d="M300 380 L300 230 Q400 120 500 230 L500 380z"/><rect x="396" y="130" width="8" height="20"/><circle cx="400" cy="126" r="7"/></g>`;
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
}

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
  $("#hatlar").innerHTML=haritaHtml(pid);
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
     <div class="facts"><span class="label" ${LA(h)}>${esc(h.yilEtiketi||yearTxt(h.yil))}</span><span class="label" ${LA(h)}>${esc(h.yer)}</span><span class="label">${t("readMin",{n:mins(h)})}</span></div>${(h.bolumler||[]).length>=4?`<details class="toc"><summary class="label">${t("toc")}</summary><ol ${LA(h)}>${h.bolumler.map((b,k)=>`<li><a href="#b${k+1}">${esc(b.baslik)}</a></li>`).join("")}</ol></details>`:""}</div>
   <div class="r-body"><article ${LA(h)}>${secs}</article>
   <aside>
     ${h.kronoloji&&h.kronoloji.length?`<div><h4 class="label">${t("chrono")}</h4><ol class="chrono" ${LA(h)}>${h.kronoloji.map(k=>`<li><b>${esc(k.tarih)}</b>${esc(k.olay)}</li>`).join("")}</ol></div>`:""}
     ${h.biliyorMuydun&&h.biliyorMuydun.length?`<div class="dyk"><h4 class="label" style="color:var(--cc)">${t("dyk")}</h4><ul ${LA(h)}>${h.biliyorMuydun.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
     ${kzHtml(h)}
     ${h.kaynaklar&&h.kaynaklar.length?`<div><h4 class="label">${t("sources")}</h4><ul class="src" ${LA(h)}>${h.kaynaklar.map((x,i)=>srcLi(x,(h.kaynakLink||[])[i])).join("")}</ul></div>`:""}
     ${adOk(h)?adSlot("side",ADS.sidebar):""}
   </aside></div>
   ${shareHtml(h)}
   ${quizHtml(h)}
   <div class="nextup" id="nextup" hidden></div>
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
  document.querySelectorAll("#reader [data-src]").forEach(a=>a.addEventListener("click",()=>iz(a.dataset.src==="d"?"kaynak":"kaynak-kitap")));
  bindQuiz(h);
  ttsBind(h);
  if(!testsFor(h))showNext(h);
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
// Sıradaki hikâye: related() önerilerinden seçili dilde olan okunmamış ilki, yoksa ilk öneri. Test bitince (test yoksa hemen) görünür.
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
let _sv=0,_okIz=null;
window.addEventListener("scroll",()=>{const d=document.documentElement;$("#toTop").hidden=d.scrollTop<900;if($("#reader").hidden||!CUR)return;const p=d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight);$("#progress").style.width=(p*100).toFixed(1)+"%";
  const art=document.querySelector("#reader article");if(art){const r=art.getBoundingClientRect();const pr=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));if(pr>.92){markSeen(CUR.id);if(_okIz!==CUR.id){_okIz=CUR.id;iz("okundu")}}
  const t=Date.now();if(t-_sv>800){_sv=t;store.set("zi-son",{id:CUR.id,p:+pr.toFixed(2)})}}},{passive:true});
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
$("#rnd").onclick=()=>{const pool=ALL.filter(h=>!SEEN.has(h.id)&&(!CUR||h.id!==CUR.id));const list=pool.length?pool:ALL;go(hrefOf(list[Math.floor(Math.random()*list.length)]))};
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
