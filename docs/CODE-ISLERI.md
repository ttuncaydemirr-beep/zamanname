# Code iş listesi (Zamanname)

Bu liste Claude Code oturumunun teknik işleridir. Sohbet (Genel Müdür) yeni iş ekler; Code bitirince durumunu günceller ve kısa raporunu işin altına yazar.
Önce oku: `CLAUDE.md` (iş bölümü ve kurallar), `docs/00-DURUM.md`.
Kaynak: CEO'ya sunulan değerlendirme belgesi (8 Aralık 2026) — https://claude.ai/artifact/TfxLvrt1T1PHtHhNZvdN96

Durum değerleri: **bekliyor** · **sürüyor** · **dalda (birleştir bekliyor)** · **yayında** · **AdSense sonrası**

Her iş: ayrı `claude/…` dalı → derleme + `kontrol/tasarim/dogrula.py` + `kontrol/ci/ceviri_ci.py` geçer → CEO'ya sade Türkçe özet, sürüm adı (v14.x) ve büyüklük → CEO "birleştir" derse main'e.

## Şimdi yapılabilir (AdSense incelemesini etkilemez)

### C1 — Gece derlemesi (zamanlanmış GitHub Actions) · yayında (v14.18.2) · küçük
- Sorun: Ana sayfadaki günün seferi kartı her gün değişiyor ama sabit HTML derleme günündeki gibi kalıyor; mobil LCP 4,4 sn'nin nedeni kartın JavaScript'le sonradan çizilmesi (yayınlanan index.html'de `p.alt-b` yok).
- Bu adım: `.github/workflows/derle-denetle-yayinla.yml`'e her gece 00.05 (Europe/Istanbul = 21:05 UTC) çalışan `schedule` tetikleyicisi; içerik değişmese de main'den derleyip yayınlar. Actions bütçesi ayda 10 $ (limitte durur): çalışma süresini ölç, ayda kaç dakika tutacağını raporla.
- Kart HTML'e yazma işi C4'te (AdSense sonrası).
- **Rapor (Code, 8 Aralık 2026; dal `claude/stoic-hopper-d8nliq`, önerilen sürüm v14.18.2):** `derle-denetle-yayinla.yml`'e `schedule: cron '5 21 * * *'` (21:05 UTC = 00:05 İstanbul; Türkiye'de yaz saati yok, kayma olmaz) eklendi; yayınla işi artık `schedule` olayında da main'den yayınlar. Başka hiçbir şey değişmedi.
  - Süre (son iki main çalışması): derle+denetle 2,5–3,4 dk, yayınla ~0,4 dk, Pages yayını ~0,7 dk → gece başına ~4 dk, ayda ~120 dk.
  - Maliyet: **0 $.** Depo herkese açık; GitHub, açık depolarda standart çalıştırıcıyı ücretsiz sayıyor (Actions "timing" kaydında faturalanan süre 0 ms). 10 $ bütçeye dokunmaz.
  - Bilinmesi gerekenler: zamanlanmış çalışma yalnız main'deki dosyayla çalışır, yani birleştirilmeden denenemez; ilk gerçek deneme birleştirmeden sonraki gece 00:05'tir (ya da Actions sekmesinden elle, dry_run işaretsiz). GitHub yoğunlukta 5–30 dk gecikebilir. Depoda 60 gün hiç değişiklik olmazsa GitHub zamanlamayı kendisi kapatır (bugünkü tempoda sorun değil). İçerik değişmediyse yayin dalına yeni kayıt düşmez.
  - Denetim: derleme + dogrula.py (96/0) + ceviri_ci.py (0) geçti.

- **Ek (13 Aralık 2026, dal `claude/stoic-hopper-d8nliq`): üç saatli gece derlemesi.** Tek saatli çalışma 9–11 Aralık'ta 8–14 saat gecikti (İstanbul 08:22, 12:14, 13:48), 11→12 gecesi hiç gelmedi. Artık 00:13, 01:43 ve 04:13'te (İstanbul) üç zamanlama var. Her zamanlı çalışma önce kısa bir "gece" işi koşar: o gün İstanbul gece yarısından sonra main'den başarılı bir yayın (push ya da zamanlı) varsa derlemeden kapanır. Böylece gecede en fazla bir derleme olur, birleştirme sonrası da gereksiz derleme yapılmaz. Push/PR/elle çalıştırma eskisi gibi; yayın işinin koşulu, atlanan gece işi yüzünden yayının atlanmaması için `!cancelled()` ve açık sonuç kontrolüyle yazıldı. actionlint temiz. Ek maliyet: atlanan çalışma başına ~10 sn; açık depo, ücretsiz.

### C2 — Araç temizliği · yayında (v14.18.3) · küçük
- `araclar/ekle.py` eski yolları kullanıyor (K=/home/claude/tarih, ceviri/<dil>/<kategori>.json). Yeni hikâyeler elle ekleniyor: `data/<kategori>.json` + `data/test/testler.json` + `data/_kaynak_url.json` + `data/ceviri/<dil>/hepsi.json` (girinti: kategori ve test 2, kaynak_url 1, çeviri 2).
- Bu dört dosyaya tek komutla hikâye ekleyen yeni bir `araclar/hikaye_ekle.py` yaz (girdi: sohbetin ürettiği `hikaye.json` + `ceviri_<dil>.json`; biçimi `araclar/yazim/CEVIRI_GOREV.md` ve 00-DURUM'daki hat notlarında). Eski ekle.py'yi kaldır ya da yönlendir.
- YAZAR_REHBERI.md, TEST_REHBERI.md, CEVIRI_REHBERI.md içindeki /home/claude/tarih yollarını depo yollarıyla düzelt.
- **Rapor (Code, 8 Aralık 2026; dal `claude/stoic-hopper-d8nliq`, önerilen sürüm v14.18.3):**
  - Yeni `araclar/hikaye_ekle.py`: `python3 araclar/hikaye_ekle.py <klasör> [--dene] [--guncelle] [--zorla]`. Sohbetin dosyalarını olduğu gibi alır: `hikaye.json` (düz nesne ya da sarmalı), `test.json` (ya da hikaye.json içinde `test`), `ceviri_<dil>.json` (eski ad `<dil>.json` da olur), isteğe bağlı `kaynak_url.json`. Dört dosyaya yazar, girinti/sıra/son satır korunur; sonra ceviri_ci.py çalışır.
  - Önce denetler, hata varsa hiçbir şey yazmaz: id biçimi, kategori, zorunlu alanlar, test biçimi (`dogru` geçerli mi), çevirilerde bölüm/kronoloji/kaynak/kesinlik/test sayıları Türkçeyle eşit mi, adresler https mi. seoBaslik/kesinlik eksikse durur (`--zorla` ile geçilir). Aynı id varsa `--guncelle` ister; güncellemede çevirinin başka dosyadaki eski kopyasını siler (çift kayıt olmaz).
  - Sohbetin çeviri hattıyla uyum: `hikaye.json` yoksa yalnız çevirileri ekler. Hat: (1) hikâye + test eklenir → (2) çevirmenler `araclar/yazim/ceviri_kontrol.py` ile denetler (hikâye artık depoda olduğu için çalışır) → (3) aynı komutla çeviriler eklenir. `ceviri_kontrol.py` ve `CEVIRI_GOREV.md` silinmedi; ceviri_kontrol.py'de yalnız depo yolu artık dosyanın yerinden bulunuyor (bulunamazsa eski `/home/claude/zamanname` yolu; sohbette davranış aynı).
  - Deneme: ENIAC kopya depoda çıkarılıp araçla geri eklendi → 6 dosyanın 6'sı orijinaliyle bayt bayt aynı. Aşamalı hat (hikâye → ceviri_kontrol → çeviriler) aynı sonucu verdi. Bozuk girdi (yanlış `dogru`, eksik bölüm, eksik seoBaslik) yazılmadan durduruldu.
  - `araclar/ekle.py` kaldırıldı. YAZAR_REHBERI.md, CEVIRI_REHBERI.md ve araclar/yazim/GOREV-parti2/3.md'deki /home/claude/tarih yolları düzeltildi (TEST_REHBERI.md'de eski yol yoktu). CEVIRI_GOREV.md'ye dokunulmadı (sohbetin şablonu); oradaki "rehberlerdeki yollar eski" notu artık gereksiz, sohbet isterse siler.
  - Denetim: derleme + dogrula.py (96/0) + ceviri_ci.py (0) geçti.

### C3 — 8 dil altyapısı: hazırlık · bekliyor · büyük
- CEO kararı (7 Aralık): TR, EN, DE, AR'ye ek olarak es, pt, ru, id. Başlangıç AdSense onayından sonra; Code şimdiden altyapıyı ayrı dalda hazırlayabilir, birleştirme onaydan sonra.
- Kapsam: DILLER listesi, I18N arayüz metinleri (4 yeni dil), yol yapısı (/es/, /pt/, /ru/, /id/), hreflang ve site haritası, yasal sayfaların yeni dil adresleri, 404 sayfası dil tanıma, `ceviri_ci.py` ve `dogrula.py`'nin yeni dillere açılması, çevirisi olmayan hikâyede "yalnız Türkçe" notunun yeni dillerde görünmesi.
- Hikâye çevirileri sohbetin işi (parti parti, önce `docs/oncelikli30.txt`).

### C10 — Eski adlı assets/ dosyaları 404 vermesin · yayında (v14.26) · küçük
- Sorun (Search Console, 9 Ara): `/assets/data/index.df39034354.json` 404. Dosya adları her yayında değişiyor; eski sayfayı açık tutan ya da önbellekten gelen ziyaretçi eski adı istiyor.
- Çözüm: yayın adımı `yayin` dalındaki bir önceki yayını indirir, yeni dist/'te olmayan assets/ dosyalarını yayına ekler (`kontrol/ci/onceki_nesil.py`). Her yayın kendi dosya listesini `assets/nesil.txt`'e yazar; bir sonraki yayın yalnız o listedekileri taşır. Böylece yalnız bir önceki nesil kalır, dosyalar birikmez. Adım başarısız olursa yayın yine sürer (uyarı yazar).
- Deneme: yapay 3 nesil + gerçek `yayin` dalı (index.e716946472.json taşındı, sonraki turda düştü). Derleme, dogrula 96/0, ceviri_ci 0.

### C11 — AdSense hazırlığı (CEO onayı 14 Ara; rapor: sohbetteki adsense-denetim.md) · yayında (v14.27) · orta
- **Y5 ana sayfa:** görünür site başlığı (h1, 4 dil, I18N `siteH1`): "Zamanname — tarihi olaylar, kaynaklara dayanan hikâyeler". Eski "Kalkışlar" başlığı aynı görünümle h2 oldu. Üst bölüm JS'siz HTML'de: günün seferi kartı, sıradaki seferler tablosu, gar tarihi (ön üretim İstanbul saat dilimiyle; gece derlemesi her gün yeniler). AdSense betiği ana sayfada duruyor (dogrula.py denetler). CLAUDE.md'deki "ana sayfa yapısı değişmez" kuralı bu iş için CEO kararıyla kaldırıldı.
- **Altbilgi:** 16 yasal sayfada iki kez yazılan "Demir Games Studio" teke indi (`&copy; 2026 <a>Demir Games Studio</a>`). Not: `sohbet/yasal-8dil` ve `claude/sekiz-dil` dallarındaki yeni dil sayfalarında aynı düzeltme birleştirmede yapılmalı.
- **Y9:** "1 years apart" → "1 year apart" (en, de, ar için tekil biçim; 12 İngilizce sayfa). Hikâye sayfalarındaki gizli ikinci h1 (ana sayfanın başlığı) h2 oldu; her sayfada tek h1.
- **editorNotu:** hikâye verisine isteğe bağlı `editorNotu` (düz metin; paragraflar boş satırla). Türkçe hikâyede ve her çeviride ayrı alan; çevirisi yoksa o dilde kutu çıkmaz (Türkçe gösterilmez) ve `ceviri_denetle.py` "çevrilmemiş" uyarısı verir. Hikâyenin başında küçük kutu, başlık "Zamanname notu" (en "A note from Zamanname", de "Anmerkung von Zamanname", ar "ملاحظة من Zamanname"). İçerik sohbetin işi.
- dogrula.py'ye 6 yeni kontrol: 4 ana sayfada tek h1 + üst bölüm HTML'de + AdSense betiği; 2 hikâye sayfasında tek h1.

### C13 — "Günün Tarihi" oyunu: ön duyuru ve deneme sayfası · BİTTİ, v14.30 yayında · orta
- Sayfalar: /gunun-tarihi/, /en/gunun-tarihi/, /de/gunun-tarihi/, /ar/gunun-tarihi/ (sitenin yasal sayfalarıyla aynı Kâğıt ve Mürekkep görünümü). Üstte kısa tanıtım ("Her gün bir tarih sahnesi: yılı tahmin et — yakında telefonlarınızda"), altta oynanabilir deneme (çerçeve içinde; telefonda tam genişlik). Site haritasında ve hreflang'li.
- Oyun: `ttuncaydemirr-beep/zamanname-gunun-tarihi` main, `web-onizleme/index.html` → `statik/gunun-tarihi/oyun/index.html` (noindex, site haritasında yok). Yazı tipleri jsDelivr yerine sitenin kendi sunucusundan (`statik/gunun-tarihi/oyun/fonts/`, OFL lisansları LISANS.txt'te). Gizlenenler: "Önizleme: bugün hangi gün?" seçicisi, "web önizlemesi" notu, reklam yer tutucuları, ödüllü reklamla ek can. Dil tanıtım sayfasından geçer (?lang=xx). "Hikâyenin tamamı" bağlantısı aynı pencerede açılır.
- Reklam yok: AdSense kodu `gunun-tarihi` altındaki hiçbir sayfaya eklenmez; Umami yalnız tanıtım sayfasında (çerçevedeki oyunda değil).
- Bağlantılar: ana sayfada Zaman Garı'nın alt yazısının altında küçük bağlantı (I18N `oyunBag`), Bölümler menüsünün sonunda "Günün Tarihi (oyun)" (`oyunMenu`). 8 dil açıldığında yeni diller İngilizce oyun sayfasına gider.
- **Güncelleme:** oyun deposu değişince ya da uygulama Play'e çıkınca `python3 araclar/gunun_tarihi.py [oyun_deposu]` çalıştırılır. Play için betikteki `PLAY_URL` doldurulur: tanıtım "artık telefonunuzda" metnine ve "Google Play'den indir" düğmesine döner.
- dogrula.py'ye 6 kontrol (4 sayfa + oyun dosyası + site haritası); menü klavye kontrolü son öğenin oyun bağlantısı olduğunu bekliyor.

### C14 — Gece derlemesi yedeği Claude'dan bağımsız · hazır, birleştirme bekliyor (dal `claude/gece-yedek`) · küçük
- Sorun: 13, 14 ve 15 Aralık gecelerinde GitHub zamanlanmış çalışmaları hiç tetiklenmedi (iş akışı etkin; son zamanlanmış çalışma 12 Aralık).
- Yapılan: `derle-denetle-yayinla.yml`'ye 00:20–05:00 (İstanbul) arasına 6 ek saat: 00:37, 01:07, 02:19, 02:53, 03:29, 04:47 (eskiler 00:13, 01:43, 04:13 duruyor; toplam 9). Gecede tek derleme kuralı değişmedi: "gece" işi o gün main'de başarılı push/schedule yayını görürse derlemeden kapanır.
- Claude'daki 00:20 yedek zamanlanmış görevi (kota bitince çalışmayacağı için) kapatıldı.
- Kalan risk: GitHub zamanlayıcısı bütünüyle dururse ek saatler de çalışmaz; o durumda yayın yalnız main'e push ya da Actions'tan elle çalıştırmayla olur.

## AdSense onayından sonra

### C4 — Günün seferi kartını HTML'e yaz · C11 içinde yapıldı (v14.27) · orta
- `build_site.py` ana sayfa ön üretiminde günün seferi kartını (o günün hikâyesiyle) HTML'e yazsın; JavaScript yalnız üzerine binsin (içerik aynıysa yeniden çizmesin). C1'in gece derlemesiyle her gün doğru kart sabit HTML'de olur.
- Ölçüt: PageSpeed mobil LCP < 2,5 sn, mobil performans 90+.

### C5 — AdSense betiğini daralt · AdSense sonrası · orta
- Bugün build_site.py 8b adımı betiği Atatürk dışındaki TÜM sayfaların head'ine ekliyor (~229 KB, ana sayfa dahil). İnceleme bitince: yalnız reklam alanı olan hikâye sayfaları, ve betik okur reklam alanına yaklaşınca yüklensin (site.src.html'deki adSlot yükleyicisi zaten bunu yapabiliyor).
- Kurallar değişmez: ana sayfa, testler, Atatürk hikâyeleri reklamsız; sticky/vignette yok.

### C6 — DOM ve kapak çizimleri · AdSense sonrası · orta
- Canlı ana sayfada ~15.000 DOM öğesi (sabit HTML ~1.100). Ekran dışındaki kapak SVG'lerini görünür olunca çiz (IntersectionObserver), listelerde `content-visibility: auto`. Ölçüt: ana sayfa DOM < 5.000.

### C7 — Kapak çizim kodunu böl · AdSense sonrası · büyük
- OZEL_SAHNE (57 fonksiyon) her sayfaya geliyor; kullanılmayan ~96 KB JS. Hikâye başına ayrı dosya, gerektiğinde yükle. Sohbetin yeni kapak ekleme yolu da buna göre belgelenmeli.

### C8 — Seri sayfaları ve "Bugün tarihte" gün sayfaları · bekliyor (CEO onayı gerekir) · orta
- Seri: birkaç hikâyeyi bir konu altında toplayan sayfa şablonu (seri listesi sohbetten gelir).
- Gün sayfaları: kronoloji verisinden 366 sayfa ("17 Aralık'ta ne oldu"). SEO ve geri dönüş için.

### C9 — Uzun önbellek (Cloudflare) · ertelendi: AdSense onayı + C4/C6 sonrası · araştırma (rapor: docs/C9-cloudflare-rapor.md)
- GitHub Pages önbelleği 10 dakikaya sabit. Cloudflare (ücretsiz) önüne konursa parmak izli dosyalar 1 yıl önbellekte kalır. DNS isimtescil'de; Search Console TXT kaydı korunmalı, ImprovMX e-posta kayıtları bozulmamalı. Önce risk ve adımları rapor et, uygulama yok.
- **Rapor (Code, 8 Aralık 2026):** docs/C9-cloudflare-rapor.md. Özet: kod tarafı hazır (tüm /assets/ dosyaları parmak izli). Kazanç yalnız geri dönen okurda; PageSpeed puanı neredeyse değişmez. Riskler: MX/SPF ve Search Console TXT'nin eksiksiz kopyalanması, GitHub Pages sertifika yenilemesinin Cloudflare vekiliyle sorun çıkarabilmesi, DNSSEC, AdSense incelemesi. Öneri: şimdi uygulama yok; AdSense onayı + C4/C6'dan sonra yeniden bakılsın. Uygulama adımları ve geri dönüş planı raporda.

### C12 — Arapça sayı uyumu (çoğul kuralı) · yeni (sohbet, 14 Aralık 2026) · küçük
- Sorun: `t()` yalnız n=1 için `<anahtar>1` biçimini seçiyor. Arapçada sayıya göre isim biçimi değişir: 2 → ikil (عامين, حكايتان), 3–10 → çoğul (أعوام, حكايات, دقائق), 11 ve üstü → tekil mansup (عامًا, حكاية, دقيقة). Şu an ör. `yearsApart` "بفارق 2 عامًا", "بفارق 5 عامًا"; `readMin` "15 دقائق"; `nStories` "5 حكاية" yanlış çıkıyor.
- İstek: `t()`'ye Arapça için `<anahtar>2` ve `<anahtar>Az` (3–10) seçimi ekle (yoksa mevcut anahtara düş). Metinleri sohbet yazar; Code yalnız seçim mantığını ve dogrula.py'de bir örnek kontrolü ekler.
- Etkilenen anahtarlar (ilk bakış): yearsApart, readMin, nStories, eraNote, resTitle, results, moreN, more, streak, durakSay, nYil, ydBugun, ydGun, dkYol.
