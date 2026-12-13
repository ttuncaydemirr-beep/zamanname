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

### C3 — 8 dil altyapısı · dalda hazır (`claude/sekiz-dil`), birleştirme AdSense onayından sonra · büyük
- CEO kararı (7 Aralık): TR, EN, DE, AR'ye ek olarak es, pt, ru, id. Başlangıç AdSense onayından sonra; Code şimdiden altyapıyı ayrı dalda hazırlayabilir, birleştirme onaydan sonra.
- Kapsam: DILLER listesi, I18N arayüz metinleri (4 yeni dil), yol yapısı (/es/, /pt/, /ru/, /id/), hreflang ve site haritası, yasal sayfaların yeni dil adresleri, 404 sayfası dil tanıma, `ceviri_ci.py` ve `dogrula.py`'nin yeni dillere açılması, çevirisi olmayan hikâyede "yalnız Türkçe" notunun yeni dillerde görünmesi.
- Hikâye çevirileri sohbetin işi (parti parti, önce `docs/oncelikli30.txt`).
- **Sohbet notu (13 Aralık):** yeni 4 dilin yasal sayfaları `sohbet/yasal-8dil` dalında (bu dalın üstünde) hazır; statik sayfaların hreflang satırları ve dil menüsü 8 dile göre. Code için küçük iş: henüz açık olmayan (DIL_ESIK altı) dillerin yasal sayfaları site haritasına ve hreflang'a girmesin, ya da noindex olsun (şu an build_site.py dosya varsa haritaya ekliyor).
- **Rapor (Code, 13 Aralık 2026):**
  - Diller: `build_site.py` başındaki `DIL_AD` (sıra = dil seçicideki sıra). Yeni diller es (Español), pt (Português, Brezilya), ru (Русский), id (Bahasa Indonesia). Adresler /es/, /pt/, /ru/, /id/; hikâye sayfaları /<dil>/h/<id>/.
  - **Dil açılma eşiği:** bir dil en az `DIL_ESIK = 10` hikâye çevirisine ulaşınca "açık" sayılır: ana sayfası Google'a açılır, site haritası, hreflang, dil seçici ve 404 alt bilgisine girer. O zamana kadar /<dil>/ sayfaları üretilir ama `noindex`'tir (yarısı Türkçe sayfanın zayıf içerik sayılmaması için). Eşik denendi: 0'a indirilince 4 dil haritaya ve seçiciye giriyor (harita 588 adres).
  - Arayüz metinleri: 4 dilde I18N (~180 anahtar), bölüm adları/açıklamaları (CAT_T), dönem adları (ERA_T), 404 metinleri. Çeviriyi Code yaptı (ajanlar, sonra elle kontrol); sohbet isterse gözden geçirebilir. Rusçada üç çoğul biçim (1 / 2–4 / 5+) `Intl.PluralRules` ile: anahtar, anahtar+"1", anahtar+"2".
  - Yasal sayfalar: YASAL'da yeni dillerin adresleri tanımlı (/es/privacidad/ … /id/cara-kerja/). Metinleri henüz yok: statik/ altına konana kadar alt bilgi o dilde İngilizce sayfaya bağlanır (otomatik). Yasal metin çevirisi sohbetin işi.
  - Yazı tipi: Rusça için Literata Kiril parçası (düz + italik, ~28 KB, yalnız Kiril harf görünce iner; ru sayfasında önceden yüklenir). Barlow Condensed'in (pano/bilet yazıları) Kiril harfi yok; Rusçada bu yazılar sistemin dar yazı tipiyle çıkıyor. Görsel denetimde taşma yok.
  - Düzen düzeltmeleri: pano başlığı (Kalkışlar) uzun dillerde artık hecelenmiyor, tarih kutusu gerekirse alt satıra iniyor (es/ru/id). Rusçada bilet kartında bugünün hücresi gün adını gösterir (`bugunHucre: ""`).
  - Çeviri hattı: `data/ceviri/{es,pt,ru,id}/hepsi.json` (boş) açıldı; `araclar/hikaye_ekle.py` ceviri_es.json vb. dosyaları doğrudan alır. `ceviri_ci.py` dilleri data/ceviri/ klasörlerinden okur.
  - Denetim: `dogrula.py`'ye yeni dil kontrolleri eklendi (320/390/1440 px ana sayfa, dil/yön, noindex, seçici, Kiril yazı tipi, Rusça çoğul, 404). Sonuç 113 kontrol / 0 kalan; ceviri_ci 0 gerçek uyarı; derleme 141 hikâye, harita 584 adres.
  - Bilinen küçük not: Rusça açılınca dil seçicideki "Русский" yazısı yüzünden Kiril parçası (~28 KB) her sayfada sonradan iner (Arapça yazı tipinde bugün de aynı durum var). Sayfa çizimini geciktirmez.
  - Sürüm önerisi: **v15.0** (dil sayısı ve site yapısı değişiyor). Birleştirme yalnız CEO "birleştir" deyince, AdSense onayından sonra.

## AdSense onayından sonra

- **Sohbetten not (14 Aralık 2026, dal `sohbet/hikaye-krakatau-machupicchu-8dil`):** İlk iki hikâyenin (Krakatau, Machu Picchu) es/pt/ru/id çevirileri eklendi. `dogrula.py` 113 kontrolden 1'i kalıyor: "Rusça çoğul biçimi" kontrolü sayıyı tüm hikâyelerden alıyor (`n = len(HIK)` = 143), oysa ru ana sayfası artık ru'ya çevrilmiş hikâye sayısını (2) gösteriyor ("2 коротких исторических рассказа…", dilbilgisi doğru). Hangisinin doğru davranış olduğuna Code karar versin; kontrol ya da sayfa ona göre düzeltilsin. Bu dal ancak 8 dil dalıyla birlikte birleşir.

### C4 — Günün seferi kartını HTML'e yaz · AdSense sonrası · orta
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
