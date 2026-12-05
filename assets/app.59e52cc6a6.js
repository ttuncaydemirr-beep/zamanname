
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
  <circle cx="${h.sahne==="roket"?612:sx}" cy="${h.sahne==="roket"?150:sy}" r="170" fill="url(#${uid}s)"/>${h.sahne==="roket"?(r(),""):`<circle cx="${sx}" cy="${sy}" r="${34+r()*16}" fill="${sun}" opacity=".9"/>`}
  <path d="${hill(r,300,70,7,800)}" fill="${f1}"/><path d="${hill(r,360,50,9,800)}" fill="${f2}"/>
  ${motif(h.sahne,ink,sun,r)}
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
