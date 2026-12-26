# Zamanname — Durum ve devir notu (son güncelleme: 7 Aralık 2026 akşam)

Her yeni sohbet ve Code oturumu ilk iş bu dosyayı ve CLAUDE.md'yi okur. Devir kuralı için CLAUDE.md'ye bak.
(Eski adı docs/DEVIR.md idi; 3 Aralık'ta Ekip Yapısı belgesindeki "Sohbet devri kuralı" gereği 00-DURUM.md oldu.)

## Açık dallar ve bekleyen onaylar
- `sohbet/devir-kurali`: 4 Aralık'ta main'e birleştirildi (v14.5.1, yalnız belge).
- `devir` ve `sohbet/devir-kurali` dalları artık gereksiz (silmek kullanıcı onayıyla).
- 4 Aralık v14.5.2: `sohbet/okunabilirlik` birleştirildi (15px altındaki 59 yazı boyutu büyütüldü; Copilot değerlendirmesi 1. madde).
- Zamanlanmış: 5 Aralık 13:05 kesinlik kutusu kalan 103 hikâye (dal sohbet/kesinlik-103); 5 Aralık 22:00 ana sayfa kısaltma (her rafta 4 kart + Tümünü gör, dal sohbet/ana-sayfa-kisa) ve 30 hikâyeye özgü sahne (dal sohbet/sahne-ozgun, önce 3 örnek onaya).

## Sabit kurallar (kullanıcının kesin istekleri)
- Her zaman Türkçe, sade dille konuş; kullanıcı programcı değil. Her dosya/CI/sayfa için doğrudan bağlantı ver.
- Sarı ile laciverti (ve sarının yanında hiçbir mavi tonu) ASLA yan yana kullanma.
- Dinî konular yok (Ramazan geceleri, Evliya Çelebi, Canossa kalabilir); 2003 sonrası Türk siyaseti yok.
- Reklam: ana sayfada, testlerde ve Atatürk hikâyelerinde reklam YOK; sticky/vignette yok.
- Her iş ayrı dalda; kullanıcı onayı olmadan main'e birleştirme yok; her yayın bir sürüm adı alır (v14.x). Not: git etiketleri (tag) bu ortamdan GitHub'a gönderilemiyor (403); sürüm adı birleştirme mesajında yazılı.
- Her iş bitince onay iste, işin adını ve büyüklüğünü söyle. Ekip ajanları varsayılan Sonnet; en fazla 3 Opus; zor görsel tasarımda Fable.
- Toplu e-posta asla. Stüdyo adı: Demir Games Studio. Sitenin iletişim adresi: iletisim@zamanname.com (ImprovMX ile Gmail'e yönleniyor).
- Search Console TXT kaydını silme. Kullanıcının bilgisayarı şirket bilgisayarı: program kuramaz, zip açamaz.
- Doğruluk: hikâyeler yapay zekâyla yazılıyor; "Nasıl hazırlıyoruz?" sayfasında dürüstçe yazıyor (insan uzman denetimi yok). Yalan yok.

## Teknik
- Depo: github.com/ttuncaydemirr-beep/zamanname (herkese açık). `main` = kaynak; push sonrası CI (derle-denetle-yayinla) `dist`'i `yayin` dalına yayınlar → zamanname.com. `insta` dalı = Instagram görselleri + araclar/ (kart_uret.py, hikaye_uret.py, NASIL.md) + plan/.
- Derleme: `python3 build.py && python3 build_site.py --og-yok`. Yerel sunucu: `python3 kontrol/adim3/sunucu.py 8731 &`. Denetim: `python3 kontrol/tasarim/dogrula.py` (96 madde), `python3 kontrol/ci/ceviri_ci.py`. Test sonrası `git checkout -- kontrol`.
- Veri: `data/<kategori>.json`, `data/test/testler.json`, `data/ceviri/<dil>/<kategori>.json`. Yazım kuralları: YAZAR_REHBERI.md, TEST_REHBERI.md, CEVIRI_REHBERI.md, ATATURK_REHBERI.md. Hikâye ekleme aracı: `python3 araclar/hikaye_ekle.py <klasör>` (hikaye.json, test.json, ceviri_<dil>.json, kaynak_url.json; `--dene` ile önce denetler; ayrıntı dosyanın başında). Yazım ekip görev örnekleri: `araclar/yazim/`.
- Hikâye hattı: Sonnet yazar → bağımsız Opus doğruluk denetçisi → Sonnet düzeltici (4 dil) → birleştir, test, onay, yayın.
- Ölçüm: Umami Cloud (çerezsiz), Website ID build_site.py'de. Olaylar: okundu, test-bitti, dinle, gunun-sorusu, kaydet, paylas.
- Google başlığı: isteğe bağlı `seoBaslik` alanı (hikâye + çeviri). 30 öncelikli hikâyede dolu (docs/oncelikli30.txt, docs/seo30.md).

## Yapılanlar (30 Kasım – 1 Aralık)
v13.2 Umami ölçüm · v13.3 günün sorusu, okuma listesi, yeni eklenenler, paylaşım, içindekiler · v14.0 Zaman Garı ana sayfası + Günün Nüshası (prototip: docs/tasarim-gar/) · v14.1 "Nasıl hazırlıyoruz?" sayfası + Hakkımızda düzeltmeleri · v14.2 seoBaslik altyapısı · v14.3 30 hikâyeye 4 dilde Google başlığı · v14.4 iletisim@zamanname.com.
Alan adı: isimtescil'de Whois gizliliği ve transfer kilidi açık; DNS'e ImprovMX MX+SPF eklendi.

## Sıradaki işler (onaylı sıra)
1. Kesinlik kutusu kalan 103 hikâye (parti parti; hat: Sonnet yazar → bağımsız Opus denetçi → Sonnet çevirmen; araç: araclar/kesinlik_ekle.py). v14.5 YAYINDA (2 Aralık): 499/500 kaynağa bağlantı (data/_kaynak_url.json = doğrulanmış adresler, kitaplara otomatik WorldCat), 30 öncelikli hikâyede kutu, 14 hikâyede denetim düzeltmesi.
2. Yeni 7 hikâye: Bastille (1789), Berlin Duvarı (1989), Apollo 13 (1970), Mohaç (1526), Rosetta Taşı (1799), Süveyş Kanalı (1869), ENIAC (1946). Haftada 1–2 hikâye temposu.
3. "Bugün tarihte ne oldu?" gün sayfaları (/bugun/2-aralik/ gibi; kronolojideki gün-ay tarihlerinden; 2 Aralık onaylı). Telegram kanalı sıraya ALINMADI.
   ★ Instagram Reels denemesi (2 Aralık onaylı): ilk video Cumartesi 5 Aralık akşamı (kullanım sınırı sıfırlandıktan sonra). Konsept: seslendirme YOK, yalnız yazı + hareket + telifsiz müzik; 15–30 sn, "…ve" diye merak bırakıp "Devamı sitede" ile biter; tamamen Claude üretir ve Metricool ile Reels olarak paylaşır. İlk örnek kullanıcı onayına sunulur; beğenilirse düzenli takvime alınır.
4. Konu rehberi sayfaları (Osmanlı Tarihi, Antik Çağ, Tarihin Gizemleri… giriş + kronoloji + hikâyeler).
5. Instagram metinlerinde "devamı sitede" (merak bırakma) kuralı → aylık Instagram plan görevine eklenecek.
6. Search Console ilk veri (4 Aralık, 29 Kas–2 Ara): 540 gösterim, 0 tıklama, ort. sıra ~22; gösterimlerin çoğu EN/DE (Almanya 128, ABD 127, Türkiye 25). Plan: 5 Ocak 19:07 seoBaslik ölçümü, 19:20 yüksek gösterimli EN/DE/AR sayfalara dile özel seoBaslik önerisi (hatırlatma kurulu; onaysız başlanmaz).
7. YouTube kanalı (4 Aralık): ayrı kanal "Zamanname" https://www.youtube.com/@zamannamecom (kanal ID UC9xm46ZShXLNoP8-6OpBl8A). Metricool'daki zamanname.com.tr markasına bağlı (önceden yanlışlıkla Fındık'ın Masal Ormanı bağlıydı, düzeltildi). Açıklama 4 dilde ve profil resmi (Zamanın Kitabı amblemi) hazır. Plan: Reels videoları onaydan sonra Shorts olarak da paylaşılır; yapay zekâ kullanımı belirtilir; YouTube'un "inauthentic content" kuralı nedeniyle şablon görünümünden kaçınılır. Kanal kapağı (banner) sonraki hafta. v14.5.3: sitede alt bilgi + 4 dilde iletişim sayfası + sameAs'a kanal eklendi.
8. ★ 8 dile çıkış (CEO kararı, 7 Aralık 2026): mevcut TR, EN, DE, AR'ye ek olarak İspanyolca (es), Portekizce (pt), Rusça (ru), Endonezce (id). Kapsam: 139+ hikâye × 4 dil (metin, test, kesinlik, seoBaslik) ≈ 556 yeni sayfa + arayüz, menüler, yasal sayfalar, hreflang/site haritası, ceviri_ci.py ve dogrula.py'nin yeni dillere açılması. Büyük iş; parti parti (önce altyapı + 30 öncelikli hikâye, sonra kalanlar). Öneri: AdSense onayından SONRA başlanır (inceleme sürerken büyük yapı değişikliği yok). Onaysız başlanmaz.
Ertelenen: rozet sistemi; atlas (bir aylık veriden sonra); ana sayfa reklamı (veriye göre, onaysız eklenmez); e-posta bülteni (toplu e-posta kuralı nedeniyle yok).

## Bekleyen dış durumlar
- AdSense: "Hazırlanıyor". Onay gelince AB izin mesajı (docs/CEREZ_PLANI.md) + gizlilik sayfasının reklam bölümü güncellenecek.
- Hatırlatmalar (2 Aralık sohbetinde yeniden kuruldu; sohbet değişirse yeniden kurulmalı): 7 Aralık 19:12 Umami verisi + ana sayfa reklamı kararı; 5 Ocak 19:07 Google başlıkları etkisi (Search Console karşılaştırması). Aylık Instagram planı görevi (her ayın 22'si) ayrıca çalışıyor.
- Kullanım: haftalık sınır Cumartesi 13:00 (İstanbul) sıfırlanır.

## 5 Aralık 2026 — kesinlik kutusu tamamlandı (dal sohbet/kesinlik-103; v14.6 yayında)
- Kalan 103 hikâyeye "Kesin olan / Tartışmalı olan" kutusu eklendi; artık 133/133 hikâyede var, 4 dilde. Hat: Sonnet yazar → Opus doğruluk denetçisi (web doğrulamalı; toplam ~66 madde düzeltildi) → Sonnet çevirmen. Derleme + dogrula.py (96/0) + ceviri_ci.py (0) geçti.
- Aynı dalda iki metin düzeltmesi: Talas (Zehebî 14. yüzyıl), Kolomb bölüm başlığı "otuz altı gün" (4 dil).
- Denetçilerin önerdiği, metin düzeltmeleri (ilk yedisi v14.6.2'de yapıldı, yayında; Jesse Owens ve Kaşgarlı isteğe bağlı olarak kaldı): Marconi (kâğıda basılan alım ~1.551 mil, 2.099 mil yalnız kulakla); Anafartalar saat olayı "Mustafa Kemal'in 1918'de Ruşen Eşref'e anlattığına göre" + Servet Bey ayrıntısı; TBMM "Yunus Nadi'ye göre 22 Nisan" anlatısı doğrulanamadı; Selanik kronolojisi babanın ölümü 1888–1890; Karun (1998'de 10 eser ele geçti, 2000'de 8 eser Paris'te görüldü; ceza 2009'da 12 yıl 11 ay, 2011'de 17 yıl 6 ay, Yargıtay onadı); Zigetvar (Zrínyi 7 Eylül'de öldü, kale çoğu kaynakta 7 Eylül); Takvim reformu ("1914 Paris kongresi" gerçekte 1912 Saat Konferansı olabilir); Jesse Owens yarda/metre rekor açıklaması (isteğe bağlı); Kaşgarlı ilk baskı 1915–1917 (isteğe bağlı).
- Açık dal: sohbet/otomatik-dinle (Dinle bitince sıradaki hikâyeye otomatik geçiş; v14.5.4 yayında).

## 5 Aralık 2026 — günün yayınları (v14.5.4 → v14.8.1)
- v14.5.4 Dinle: hikâye bitince sıradakine otomatik geçiş (varsayılan açık). v14.6.1 uyku zamanlayıcısı (15/30/45/60 dk, "bu hikâye bitince").
- v14.6 kesinlik kutusu 133/133 (yukarıdaki bölüm). v14.6.2 denetçi önerili 7 metin düzeltmesi (Marconi, Anafartalar, TBMM, Karun, Zigetvar, Takvim reformu, Selanik) — "onay bekliyor" listesi kapandı.
- v14.6.3 ana sayfa: her rafta en fazla 4 kart + "+N hikâye daha" kartı (masaüstü ~%38 kısaldı). Copilot değerlendirmesinden 1 (okunabilirlik, v14.5.2), 2 ve 3 tamamlandı.
- v14.7 / v14.7.1 / v14.8.1 hikâyeye özgü kapak sahneleri: docs/oncelikli30.txt'teki 30 hikâyenin hepsi. Kod site.src.html'de `OZEL_SAHNE` (scene() içinde varsa kalıp sahnenin yerine geçer). Kural: sağ alt köşe (x≳320, y≳270) yıl yazısı için boş; yalnız palet renkleri; gerçek kişi portresi, logo, olimpiyat halkası yok. Çizimler Fable 5.2 ile; test araçları /tmp'de geçiciydi, yeni sahne eklerken mevcut fonksiyonları örnek al.
- v14.8 yeni hikâye: "Meclis'in Sıralarında On Yedi Kadın" (kadinlara-secme-secilme-hakki-1934, Atatürk kategorisi, 4 dil, test + kesinlik). Toplam 134 hikâye.
- Instagram/YouTube: 1. Shorts (İstanbul Depremi 1509) 4 Aralık yayınlandı; 2. Shorts (Mary Celeste) 6 Aralık 19:30 zamanlı. 3. videodan itibaren ElevenLabs seslendirmeli (kredi Fındık kanalıyla ortak). Ayrıntı: insta dalı video/NASIL-VIDEO.md. 5 Aralık 19:00 akış gönderisi ve 20:30 Story kadın hakları yıl dönümüne çevrildi.
- Sıradaki fikirler: kalan 104 hikâyeye özgü sahne (parti parti, CEO onayıyla); YouTube kanal kapağı; 7 Aralık Umami değerlendirmesi; 5 Ocak Google başlık ölçümü + yabancı dil başlıkları.

## 5 Aralık 2026 akşam (bu sohbet)
- v14.8.2: devir notu ana dala alındı. Eski sohbetlere bağlı 3 gereksiz hatırlatma silindi (ilk Reels, Shorts başlangıcı, 22:00 ana sayfa + sahneler).
- 3. Shorts/Reels: İlk Nobel Töreni 1901 (125. yıl), seslendirmeli (Kemal sesi), 38 sn; CEO onayladı, Metricool'da 10 Aralık 19:30 YouTube + Instagram zamanlı. Dosya insta dalı video/shorts-03-ilk-nobel-toreni-1901.mp4.
- CEO kuralı: her videoda aynı ses yok; ses hikâyenin yapısına göre seçilir, arka arkaya aynı ses olmaz (insta dalı video/NASIL-VIDEO.md).
- YouTube kanal kapağı hazırlandı ve CEO yükledi (insta dalı video/youtube-kanal-kapagi.png; üretici video/araclar/kanal_kapagi.py).
- ElevenLabs: ~3.600 kredi kaldı (Fındık kanalıyla ortak), yenileme 23 Aralık.

## 5 Aralık 2026 gece (v14.8.4 → v14.9.1)
- Kapak sahneleri: v14.8.4 Laika, Mary Celeste, Saraybosna; v14.8.5 Manchester, İbn Sina, El-Cezeri, Concorde, Marconi, İlk Nobel Töreni, Meclis'te On Yedi Kadın; v14.9 Berlin Duvarı. Toplam 41 hikâyede özel sahne (94 kaldı). Üretim: her sahne bir Fable 5.2 ajanına, ayrı git worktree'de (/home/claude/sahne-<ad>), ayrı portla; teslim /tmp/sahne/fn/<id>.js; önizleme araclar/sahne_onizle.py (çıktı: -hero.png sitedeki kırpım, -tam.png). Görev şablonu örneği: her ajana kurallar (palet, sağ alt boş, portre/dinî simge/yazı yok) + "dene ve bak" + dogrula.py.
- v14.9 yeni hikâye: Berlin Duvarı'nın Yıkılışı (berlin-duvari-yikilisi-1989, savaslar; 4 dil, test, kesinlik, seoBaslik, özel kapak). Hat: Sonnet yazar → bağımsız Opus denetçi (42 iddia, 8 düzeltme) → 3 Sonnet çevirmen paralel. Toplam 135 hikâye. Not: araclar/ekle.py eski yolları kullanıyor (K=/home/claude/tarih, ceviri/<dil>/<kategori>.json); yeni hikâyeler elle eklendi: data/<kategori>.json + data/test/testler.json + data/_kaynak_url.json + data/ceviri/<dil>/hepsi.json.
- v14.9.1 varsayılan "sehir" motifi kubbe/minare çiziyordu (dinî simge kuralına aykırı, Berlin/Londra/Lizbon'da yanlış): sivri çatı, baca ve saat kulesine çevrildi; 12 hikâye etkilendi.
- Shorts/Reels: 3. video Nobel (10 Ara 19:30, Kemal sesi), 4. video Marconi (12 Ara 19:30, Çağlar sesi) zamanlandı. CEO kuralı: ses hikâyeye göre seçilir, arka arkaya aynı ses yok. ElevenLabs ~3.100 kredi kaldı (23 Aralık yenilenir, Fındık kanalıyla ortak).
- AdSense: hesap düzeyi "politika onayı" ekranı geldi; CEO kutuyu işaretleyip yeniden gönderdi (5 Aralık ~20:00). Durum: "Siteniz reklam yayını için hazırlanıyor" — inceleme sürüyor. İnceleme süresince büyük yapı değişikliği yapma, kendi reklamlarına tıklama.
- GitHub'da birleştirilmiş 26 eski dal duruyor; bu ortamdan dal silinemiyor (git push --delete bağlantı keser, gh api engelli). CEO isterse https://github.com/ttuncaydemirr-beep/zamanname/branches/all sayfasından siler.
- Sıradaki öneriler: 6 yeni hikâye daha (Bastille, Apollo 13, Mohaç, Rosetta, Süveyş, ENIAC); sonraki 10 kapak sahnesi; 5. Shorts (17 Aralık Wright Kardeşler); "Bugün tarihte" gün sayfaları.

## 5–6 Aralık 2026 gece (dal sohbet/hikaye-bastille-apollo13; v14.10 yayında)
- 2 yeni hikâye: "Barutun Peşinde: Bastille'in Alınışı" (bastille-baskini-1789, savaslar) ve "Başarısız Olan En Başarılı Görev: Apollo 13" (apollo-13-1970, uzay). İkisi de 4 dilde, testli, kesinlik kutulu, seoBaslik'li, özel kapaklı. Toplam 137 hikâye, 43 özel sahne.
- Hat: Sonnet yazar → bağımsız Opus denetçi (Bastille 58 iddia / 11 düzeltme; Apollo 13 52 iddia / 13 düzeltme) → 3 Sonnet çevirmen → Fable 5.2 kapak (ayrı worktree). Çalışma dosyaları /home/claude/yeni/ (geçici; DENETIM.md ve KAYNAKLAR.md orada).
- Apollo 13'te Artemis II'nin 6 Nisan 2026'da rekoru geçtiği (406.771 km / 252.756 mil, AP) yazıyor. Jim Lovell Ağustos 2025'te öldü (metinde yaşıyor gibi geçmiyor).
- kontrol/ci/ceviri_ci.py'ye bilinen yanlış alarm eklendi (bastille "1789250": tarih + sayı birleşik okunuyor).
- Ders: 5 saatlik kullanım sınırına takıldık (22:15–23:00, 5 ajan aynı anda). Bir partide en fazla ~4 ajanı aynı anda çalıştır; hikâyeleri sırayla değil, yazar+denetçi bitince çeviri+kapak paralel.
- Sıradaki: kalan 4 hikâye (Mohaç, Rosetta, Süveyş, ENIAC) haftada 1–2; sonraki 10 kapak sahnesi; 5. Shorts (17 Aralık Wright Kardeşler); "Bugün tarihte" sayfaları AdSense onayından sonra.

## 6 Aralık 2026 gece — sosyal medya değişikliği (bu sohbet)
- v14.10 YAYINDA (Bastille + Apollo 13).
- Metricool ücretsiz plan: ayda 20 gönderi (her ağ ayrı sayılır, ayın 1'inde sıfırlanır). Aralık hakkı 5 Aralık'ta bitti; kalan Aralık gönderileri/Story'leri "account limit" hatasıyla yayınlanmayacak. CEO kararı: ücretli plan YOK, vidIQ yayını YOK.
- Shorts 2–4: CEO YouTube Studio'dan zamanladı (Mary Celeste 6 Ara, Nobel 10 Ara, Marconi 15 Ara — CEO tarihi 15'te bıraktı; açıklamalar "bugün" demeyecek şekilde düzeltildi). Instagram Reels'i CEO elle paylaşıyor (Mary Celeste 6 Ara 00:05 yayınlandı).
- Ocak 2027'den itibaren: salı + cuma 19:30 kısa video (YouTube + Instagram = 18 hak), 2 hak özel günlere; Story ve günlük akış gönderileri bitti. Kural: insta dalı video/NASIL-VIDEO.md. 24 Aralık 19:13 bu sohbette Ocak takvimi hatırlatması kurulu.
- Eski "Zamanname Instagram aylık plan" görevi (her ayın 22'si, günlük gönderi + 3 Story) CEO onayıyla KAPATILDI. Gereksiz e-posta yönlendirme hatırlatması silindi. Umami (7 Ara 19:12) ve iki Google başlığı hatırlatması (5 Oca 19:07, 19:20) bu sohbete taşındı.

## 6 Aralık 2026 gece — yeni sohbet (v14.11)
- Hatırlatmalar bu sohbete taşındı, eski sohbettekiler silindi: 7 Ara 19:12 Umami + ana sayfa reklamı; 24 Ara 19:13 Ocak video takvimi; 5 Oca 19:07 Google başlık ölçümü; 5 Oca 19:20 yabancı dil seoBaslik önerisi.
- v14.11 yeni hikâye: "Bataklıkta Biten İki Saat" (mohac-meydan-muharebesi-1526, savaslar; 4 dil, test, kesinlik, seoBaslik, 8 kaynak bağlantısı, özel kapak). Hat: Sonnet yazar → bağımsız Opus denetçi (64 iddia, 14 düzeltme) → 3 Sonnet çevirmen → Fable kapak. Toplam 138 hikâye, 44 özel sahne. Çalışma dosyaları /home/claude/yeni/mohac/ (geçici).
- dogrula.py: telefon ana sayfa yükseklik sınırı 11800 → 12000 px (138 hikâyede 360 px'te 11825 px ölçüldü).
- Ortak görev şablonları (geçici, /home/claude/yeni/): SAHNE_GOREV.md (Fable kapak ajanı kuralları; dogrula.py'den önce sunucu başlatılmalı), CEVIRI_GOREV.md (tek hikâye çevirisi).
- Sıradaki: sonraki 10 kapak sahnesi (dal sohbet/sahne-10b; Pearl Harbor ve Çernobil hazır), kalan 3 hikâye (Rosetta, Süveyş, ENIAC).

## 6 Aralık 2026 gece — 10 yeni kapak (v14.12 YAYINDA)
- Özel kapak eklenenler: Pearl Harbor, Çernobil, Stalingrad, Normandiya, Tutankamon, Gagarin, Waterloo, Kolomb, Voynich, Sakarya. Toplam 54 hikâyede özel sahne (84 kaldı). Her biri ayrı Fable 5.2 ajanı, ayrı worktree; derleme + dogrula.py (96/0) + ceviri_ci.py (0) geçti. Toplu önizleme: /home/claude/yeni/Kapaklar-10.jpg (geçici).
- Sıradaki öneriler: kalan 3 hikâye (Rosetta, Süveyş, ENIAC); sonraki 10 kapak; 5. Shorts (17 Aralık Wright Kardeşler).

## 6 Aralık 2026 akşam — yeni sohbet (v14.13)
- Hatırlatmalar bu sohbete taşındı, eski sohbettekiler silindi: 7 Ara 19:12 Umami + ana sayfa reklamı; 24 Ara 19:13 Ocak video takvimi; 5 Oca 19:07 Google başlık ölçümü; 5 Oca 19:20 yabancı dil seoBaslik önerisi.
- Rosetta Taşı hikâyesi hazır (v14.13 YAYINDA): "Üç Yazıda Saklı Anahtar" (rosetta-tasi-1799, buluslar; 4 dil, test, kesinlik, seoBaslik, 15 kaynak bağlantısı, özel kapak). Hat: Sonnet yazar → bağımsız Opus denetçi (62 iddia, 16 düzeltme) → 3 Sonnet çevirmen + Fable kapak (aynı anda 4 ajan, sınıra takılmadı). Derleme + dogrula.py (96/0) + ceviri_ci.py (0) geçti. Toplam 139 hikâye, 55 özel sahne. Çalışma dosyaları /home/claude/yeni/rosetta/ (geçici; DENETIM.md orada).
- Not: yazar/çevirmen rehberlerindeki /home/claude/tarih yolları eski; görevlerde depo yolu ayrıca verilmeli.
- Sıradaki: kalan 2 hikâye (Süveyş 1869, ENIAC 1946); sonraki 10 kapak; 5. Shorts (17 Aralık Wright Kardeşler).
- v14.14 YAYINDA: Google başlığı denemesi. CEO'nun yüklediği Search Console verisi (29 Kas–4 Ara, 6 gün): 1.068 gösterim, 4 tıklama; gösterimlerin %56'sı EN, %33'ü DE, %7'si AR, %6'sı TR (Almanya 249, ABD 235, Türkiye 70). İlk 15'te çıkan, seoBaslik'i olmayan 21 yabancı dil sayfasına dile özel seoBaslik eklendi (DE 9, AR 5, EN 7). Liste + önceki gösterim/sıra: docs/seo-deneme21.json. v14.3'teki 30 hikâyeye dokunulmadı (ölçüm karışmasın). 5 Ocak 19:20 hatırlatmasında iki grup ayrı karşılaştırılacak.
- v14.15 YAYINDA: CEO isteğiyle en çok gösterim alan, 139 Almanca hikâyenin hepsinde artık seoBaslik var: önce en çok gösterim alan 20 sayfa (İbn Sina, Manchester, Canossa, Olimpiya, Armada, Jesse Owens, Lidya, Mary Celeste, Kapalıçarşı, Londra Kokusu, Evliya Çelebi, Kannai, Tambora, Kolomb, Tutankamon, Mete Han, Sivas Kongresi, Waterloo, Kaşgarlı, Voynich), sonra kalan 74 hikâye (2 Sonnet yazar + Opus kontrol; 8 başlık düzeltildi). Liste: docs/seo-deneme21.json içinde "ek_de5".
- Aynı dala (v14.15) kalan 96 İngilizce hikâyenin seoBaslik alanı da eklendi (2 Sonnet yazar + Opus kontrol; 14 başlık düzeltildi). Artık EN ve DE sayfaların hepsinde (139/139) Google başlığı var; AR'de yalnız deneme sayfaları ve v14.3 hikâyeleri.
- Aynı dala (v14.15) kalan 103 Türkçe ve 98 Arapça seoBaslik da eklendi (4 Sonnet yazar + Opus kontrol; 23 başlık düzeltildi). Artık 4 dilde 139 hikâyenin hepsinde (556 sayfa) Google başlığı var; yeni hikâyelerde seoBaslik 4 dilde zorunlu tutulmalı.

## 7 Aralık 2026 — yeni sohbet (dal sohbet/hikaye-suveys; v14.16 yayında)
- Hatırlatmalar bu sohbete yeniden kuruldu (7 Ara 19:12 Umami+reklam; 24 Ara 19:13 Ocak video takvimi; 5 Oca 19:07 ve 19:20 Google başlıkları). Eski sohbetteki kopyalardan yalnız biri silinebildi (silme izni verilmedi); üçü iki sohbette birden duruyor, CEO isterse zamanlanmış görevler listesinden siler.
- AdSense: hâlâ "Hazırlanıyor"; panelde ads.txt "Bulunamadı" görünüyor ama dosya yayında ve doğru (https://zamanname.com/ads.txt) — panelin son kontrolü 29 Kasım'dan kalma. Search Console (7 Ara): 377 dizinde, 35 dışarıda (2 yönlendirme = http/www, bilerek; 33 "tarandı-dizinde değil", çoğu 30 Kas–1 Ara'da taranmış TR hikâyeler, düzeltme gerekmiyor).
- Yeni hikâye: "İki Denizin Buluştuğu Gün" (suveys-kanali-acilisi-1869, kesifler; 4 dil, test, kesinlik, seoBaslik, 15 kaynak bağlantısı, özel kapak: Port Said'de L'Aigle ve gemi alayı). Hat: Sonnet yazar → bağımsız Opus denetçi (~72 iddia, 19 düzeltme; Kure Ansiklopedi zayıf kaynak diye çıkarıldı) → 3 Sonnet çevirmen + Fable kapak (aynı anda 4 ajan). Derleme + dogrula.py (96/0) + ceviri_ci.py (0) geçti. Toplam 140 hikâye, 56 özel sahne. Çalışma dosyaları /home/claude/yeni/suveys/ (geçici; DENETIM.md orada). Yeni araç (geçici): /home/claude/yeni/ceviri_kontrol.py — depoya dokunmadan tek çeviri dosyasını denetler; CEVIRI_GOREV.md görev şablonu.
- 5. Shorts: Wright Kardeşler 1903 (insta dalı video/shorts-05-wright-kardesler-1903.mp4; Sadık Açıkgöz sesi, 33 sn; üretici video/araclar/kare_05_wright.py + render_05.py). Önerilen 17 Ara 19:30, CEO onayı bekliyor; CEO elle zamanlayacak. ElevenLabs ~1.750 kredi kaldı (23 Ara yenilenir).
- 8 dil planı sıradaki işler listesine eklendi (madde 8).
- Sıradaki: ENIAC (1946) hikâyesi; sonraki 10 kapak; 8 dil altyapısı (AdSense onayından sonra).
## 7 Aralık 2026 akşam — ENIAC (dal sohbet/hikaye-eniac; v14.17 yayında)
- Yeni hikâye: "Lambalarla Dolu Oda, Adı Anılmayan Altı Programcı" (eniac-tanitimi-1946, teknoloji; 4 dil, test, kesinlik, seoBaslik, 17 kaynak bağlantısı — Wikipedia yok; özel kapak: U biçimli salon, kablo takan iki yüzsüz programcı silüeti, gazeteciler ve flaş). Hat: Sonnet yazar → bağımsız Opus denetçi (~95 iddia, 12 düzeltme) → 3 Sonnet çevirmen + Fable kapak. Derleme + dogrula.py (96/0) + ceviri_ci.py (0) geçti. Çalışma dosyaları /home/claude/yeni/eniac/ (geçici).
- Not: bu dal main'den açıldı; sohbet/hikaye-suveys ile ikisi de site.src.html'de OZEL_SAHNE'ye ve bu dosyaya ekleme yapıyor. İkisi birleştirilirken çakışma çıkar: iki girdi de tutularak elle çözülür.
- Böylece onaylı 7 yeni hikâye listesi bitti (Bastille, Berlin Duvarı, Apollo 13, Mohaç, Rosetta, Süveyş, ENIAC).

## 8 Aralık 2026 — küçük iyileştirmeler (dal sohbet/kucuk-iyilestirmeler; v14.18 yayında)
- Değerlendirme belgesi (ChatGPT incelemesi + Umami + PageSpeed, kodla doğrulanmış): https://claude.ai/artifact/TfxLvrt1T1PHtHhNZvdN96 — 30/60/90 gün planı orada. Ana sayfa reklamı kararı: şimdilik yok (ayda 1.000+ gerçek ziyaretçi ve hemen çıkma <%70 olunca yeniden bakılır).
- Bu sürümde: (1) "Sıradaki hikâye" kartı hikâye açılınca hemen, metnin altında ve testin önünde görünüyor (eskiden test bitince); (2) yeni Umami olayları: okundu-yari (%50), siradaki-tik, ilgili-tik, rastgele; (3) sayfa kabuğuna <main id="ana">; (4) 404 sayfası /hikayeler/thermopylae gibi "th" yazımlı adresleri ve /nasil-hazirliyoruz/<x> gibi sabit sayfa alt adreslerini doğru sayfaya yönlendiriyor. dogrula.py'deki sıradaki-kart kontrolü yeni yere göre güncellendi (96/0), ceviri_ci 0.
- Mobil LCP'nin nedeni (kodla doğrulandı): ana sayfadaki günün seferi kartı JavaScript'le sonradan çiziliyor. Çözüm (kartı HTML'e yazmak + her gece 00.05 yeniden derleme) ve AdSense betiğini yalnız reklamlı sayfalara almak AdSense onayından SONRA.

## 8 Aralık 2026 — iş bölümü (dal sohbet/is-bolumu; v14.18.1 yayında)
- CEO bir Claude Code oturumu açtı. İş bölümü CLAUDE.md'de ("İş bölümü: sohbet ve Code"): sohbet = içerik ve kararlar, Code = teknik altyapı. Code'un iş listesi: docs/CODE-ISLERI.md (C1 gece derlemesi, C2 araç temizliği, C3 8 dil altyapısı hazırlığı; C4–C7 AdSense sonrası; C8–C9 CEO kararı bekliyor).
- Geçici araçlar depoya alındı: araclar/yazim/ceviri_kontrol.py (depoya dokunmadan tek çeviri dosyasını denetler) ve araclar/yazim/CEVIRI_GOREV.md (tek hikâye çeviri görevi şablonu).

## Code — 8 Aralık 2026 (dal claude/stoic-hopper-d8nliq; v14.18.2 yayında)
- C1 gece derlemesi yayında (v14.18.2): yayın iş akışı her gece 00:05 İstanbul saatinde main'den derleyip yayınlar. Ayda ~120 dk, açık depo olduğu için ücretsiz. Ayrıntı ve rapor: docs/CODE-ISLERI.md C1.
- Not (Code ortamı): bulut oturumunda Python Playwright kurulu gelmiyor; `pip install "playwright==1.63.0" "pillow>=11" "pyoxipng>=9"` yeterli, tarayıcı /opt/pw-browsers'ta hazır (playwright install gerekmez).
- C2 araç temizliği yayında (v14.18.3): yeni hikâye ekleme aracı `araclar/hikaye_ekle.py` (sohbetin hikaye.json + test.json + ceviri_<dil>.json dosyalarını doğrudan alır; önce `--dene`), eski ekle.py kaldırıldı, rehberlerdeki eski yollar düzeltildi. Ayrıntı: docs/CODE-ISLERI.md C2.
- C9 Cloudflare araştırması yayında (v14.18.4, yalnız belge; uygulama yok): docs/C9-cloudflare-rapor.md. CEO kararı: ertelendi, AdSense onayı + C4/C6 sonrası yeniden bakılacak.
- CEO talimatı (8 Aralık): 12 Aralık Cumartesi 13:05 hatırlatmasına kadar yeni Code işi açılmaz. Açık Code dalı yok (claude/stoic-hopper-d8nliq tamamen main'de).
- Sıradaki: C3 8 dil altyapısı — CEO kararıyla Cumartesi 12 Aralık 13:00'ten sonra, ayrı `claude/sekiz-dil` dalında (bu Code oturumunda 12 Ara 13:05 hatırlatması kurulu). O dala gönderme izni CEO'dan alınacak. Büyük iş, dalda bekler, AdSense onayından sonra birleşir.



## Sohbet — 9 Aralık 2026
- **v14.18.5 yayında:** Hat haritasına ‹ › kaydırma düğmeleri ve masaüstünde fareyle sürükleme eklendi (dal sohbet/harita-kaydir, birleştirildi). Arapçada da doğru yönde kayıyor; dokunmatik kaydırma değişmedi.

## Sohbet — 13 Aralık 2026
- **AdSense 2. ret (12 Ara):** Google e-postası belirli neden vermiyor ("birkaç küçük düzeltme", içerik kalitesine odaklanın). Yinelenen hesap yok: nilkaren.tuncay.demir@gmail.com'da AdSense hesabı yok, tek hesap pub-3269207938446570. Görünen Google Ads hesapları (biri kapalı) AdSense'i etkilemez.
- **v14.18.6 yayında:** hikâye başlığı altında yayın tarihi; kaynakların altında "Bir hata mı gördün? Bildir" (hazır e-posta, Umami olayı hata-bildir); Nasıl hazırlıyoruz? sayfaları 4 dilde güncellendi.
- **Öneri (CEO onayı bekliyor):** AdSense'e yeniden gönderme Ocak'ın ilk haftası (site ~1 aylık olunca). O zamana kadar büyük yapı değişikliği yok.
- **v14.18.7 yayında (13 Ara):** En çok okunan 5 hikâyenin bağımsız denetimi (parti 1: 1509 depremi, Agatha Christie, Termopylae, Çanakkale, Kunuri); uydurma yok, 6 küçük düzeltme 4 dilde. Sıradaki parti (6-10: Mary Celeste, Apollo 13, Erzurum Kongresi, Opportunity, İstanbul'un Fethi) CEO onayı bekliyor.
- **v14.18.8 yayında (13 Ara):** Denetim parti 2 (Mary Celeste, Apollo 13, Erzurum Kongresi, Opportunity, İstanbul'un Fethi): uydurma yok; Mary Celeste ödül oranı, Opportunity görüntü sayısı ve Spirit karşılaştırması, Apollo 13 kaynağı düzeltildi (4 dil). Açık not: Erzurum Kongresi telgraf saatleri Nutuk metniyle karşılaştırılacak. Sıradaki parti 11-15 CEO onayı bekliyor.
- **v14.18.9 yayında (13 Ara):** Denetim parti 3 (Selanik'te Bir Çocuk, Takiyüddin, Attention Is All You Need, Kolomb, İbn Sina): ciddi hata yok, küçük düzeltmeler 4 dilde. Toplam 15 hikâye denetlendi. Sıradaki parti 16-20 (Cumhuriyetin İlanı, Trablusgarp/Derne, Saraybosna Suikastı, Vezüv/Pompeii, Spyridon Louis) CEO onayı bekliyor.
- **v14.18.10 yayında (13 Ara):** ENIAC kesin/tartışmalı kutusu 5 tartışmalı madde yüzünden hiçbir dilde görünmüyordu (sınır 4); iki tarih maddesi birleştirildi, kutu 4 dilde görünüyor. Denetim parti 4 (16-20) başladı.

## Code — 13 Aralık 2026
- **Açık dal `claude/sekiz-dil` (C3, 8 dil altyapısı):** hazır, CI geçti; AdSense onayından sonra CEO "birleştir" deyince main'e alınacak (v15.0). Yasal sayfaların yeni dil metinleri sohbetin işi. Dal, v14.18.10 (ENIAC) sonrası main ile güncellendi.
- **Gece derlemesi üç saate kuruldu** (v14.18.11 yayında): 00:13, 01:43, 04:13 İstanbul; gecede en fazla bir derleme. Ayrıntı: docs/CODE-ISLERI.md C1 eki.
- **v14.18.12 yayında (13 Ara):** Denetim parti 4 (Cumhuriyetin İlanı, Trablusgarp, Saraybosna, Vezüv, Spyridon Louis). En çok okunan 20 hikâyenin bağımsız denetimi tamamlandı: hiçbirinde ciddi hata ya da uydurma alıntı yok; toplam ~25 küçük düzeltme 4 dilde yayında. Açık not: Erzurum Kongresi telgraf saatleri Nutuk ile karşılaştırılacak.

## Sohbet — 13 Aralık 2026 (sabah)
- **Erzurum telgraf saatleri:** Nutuk ile uyumlu ("8 Temmuz 1919 gecesi saat 10.50'de Harbiye Nezareti'ne, saat 11.00'de padişaha"), değişiklik yok. Açık not kapandı.
- **Denetim parti 5** (dal `sohbet/denetim-parti5`; **v14.18.13 YAYINDA**): öncelikli 30'dan Titanik, Göbeklitepe, Samsun'a Çıkış, Harf Devrimi, Wright Kardeşler. Ciddi hata: Harf Devrimi'nde "111.378 kadın" yanlış okumaydı (B dershanesi belgesi). 16 düzeltme 4 dilde; Wright temiz. Derleme + dogrula (96/0) + ceviri_ci (0) geçti. Not: Samsun kesinlik kutusundaki "Ali Fuat Paşa → Mehmed Ali Bey tavsiye zinciri" kaynaksız, "tartışmalı" olarak duruyor.
- **CEO kararı: yeni hikâyeler bundan sonra 8 dilde** (TR, EN, DE, AR + es, pt, ru, id) hazırlanır. Yeni 4 dilin çevirileri `claude/sekiz-dil` tabanlı dalda bekler, 8 dil birleşince görünür. Bir dil 10 hikâyede Google'a açılır (DIL_ESIK).
- **Yasal sayfalar 4 yeni dilde hazır:** dal `sohbet/yasal-8dil` (`claude/sekiz-dil` üstünde; 8 dil dalıyla birlikte, AdSense onayından sonra birleşir). 16 yeni sayfa; 32 sayfada 8 dilli hreflang + dil menüsü; "dört dilde" ifadeleri dil sayısız yazıldı. Derleme + dogrula (113/0) + ceviri_ci (0) geçti. Code'a küçük iş notu CODE-ISLERI C3'te (açık olmayan dillerin yasal sayfaları haritaya girmesin).

## Sohbet — 13 Aralık 2026 (öğlen): tüm hikâye denetimi bitti (v14.19)
- CEO talimatı (05:28): kalan bütün hikâyeler onay beklemeden denetlensin, sonunda tek seferde birleştirilsin. Dal `sohbet/denetim-tumu` → **v14.19**.
- Kapsam: 109 hikâye (önceki 25 + yeni yazılırken denetlenen 7 hikâye ve Meclis'teki Kadınlar hariç; böylece **141 hikâyenin tamamı bağımsız denetimden geçti**). 3 Opus denetçi × 27 grup, ardından açık kalan doğrulamalar için ayrı tur.
- Sonuç: 48 hikâyede 102 Türkçe düzeltme, hepsi en/de/ar'ye işlendi. Uydurma alıntı yok; doğrulanamayan özgül ayrıntılar yumuşatıldı/çıkarıldı (ör. Karun 2011 cezası, Erzincan'da İnönü raporu, Concorde 7.574 $, Marconi McClure's, Hezarfen Galata hatırası, Noel samanlı başlık). Önemli düzeltmeler: Londra Yangını Hubert idam tarihi, Voynich 2023 Widemann kaydı, Ramazan ilk mahya (Fatih Camii), Güney Kutbu siyah bayrak, Bilge Kağan çeviri atfı, Kasparov 2017 kitabı, Sivas başkanlık oylaması.
- Kontroller: derleme, dogrula 96/0, ceviri_ci 0 gerçek uyarı.
- Kalan küçük notlar: Okmeydanı yilEtiketi "14 Eylül 1835" kesin yazıyor (metin Ünsal Yücel'e atıflı); Bilge Kağan alıntısındaki Talât Tekin çevirisi ve "22. satır" kitaptan kontrol edilebilir; Hattuşa'da 2026'da Kadeş antlaşmasının yeni parçası bulunduğu bilgisi denetçi notunda (doğrulanmadı, eklenmedi).

## Sohbet — 13 Aralık 2026 (öğleden sonra): iki küçük not kapandı (dal `sohbet/kucuk-notlar`; **v14.19.1 YAYINDA**)
- Okmeydanı: `yilEtiketi` "14 Eylül 1835" → "1835" (4 dil). Gün bilgisi metinde Ünsal Yücel'e atıflı olarak kalıyor.
- Bilge Kağan: alıntı, Talât Tekin'in *Orhon Yazıtları* metnine birebir uyduruldu ("yer (de) delinmedikçe", "devletini (ve) yasalarını"). "22. satır" bilgisi doğrulanamadığı için kaynak satırından çıkarıldı (4 dil).
- Derleme + dogrula (96/0) + ceviri_ci (0) geçti.
## Sohbet — 13 Aralık 2026 (öğleden sonra): 10 yeni kapak (dal `sohbet/sahne-10c`; **v14.20 YAYINDA**)
- Özel kapak eklenenler (en çok okunan 20'den kapağı olmayan 10): Agatha Christie, Kunuri, Opportunity, Spyridon Louis, Erzurum Kongresi, Selanik'te Bir Çocuk, Takiyüddin, Attention Is All You Need, Cumhuriyetin İlanı, Trablusgarp. Toplam 67 hikâyede özel sahne (74 kaldı).
- Her biri ayrı Fable 5.2 ajanı, ayrı worktree, ayrı port (aynı anda en fazla 4 ajan; sınıra takılmadı). Görev şablonu /home/claude/yeni/SAHNE_GOREV.md (geçici; kopyası bu dalda değil). Ajanlar dogrula.py çalıştırmaz, genel müdür sonda topluca çalıştırır.
- Derleme + dogrula (96/0) + ceviri_ci (0) geçti. Hiçbir sahnede yeni renk kodu yok.
- Not: Spyridon Louis sahnesi gündüz göğünü kendi boyar (scene()'in yıldızlarını örter). Cumhuriyet sahnesinde top atışları yok (yemek 28 Ekim akşamı, toplar 29 Ekim).
- Sıradaki öneriler: sonraki 10 kapak (en çok okunan, kapağı olmayanlardan); 2 yeni hikâye 8 dilde (CEO onayı bekliyor); AdSense yeniden başvurusu Ocak ilk haftası (CEO onayı bekliyor).

## Sohbet — 13 Aralık 2026 (akşamüstü): 10 yeni kapak daha (dal `sohbet/sahne-10d`; **v14.21 YAYINDA**)
- Seçim: Search Console gösterimine göre kapağı olmayan ilk 10 (docs/seo-deneme21.json): ARPANET, Olympia, Anastasia, Londra'nın Büyük Kokusu, Canossa, Terrakota Ordusu, Kırkpınar, İbn Battuta, İspanyol Armadası, Jesse Owens. Toplam 77 hikâyede özel sahne (64 kaldı).
- Aynı düzen: 10 Fable 5.2 ajanı, ayrı worktree/port, aynı anda en fazla 4–5. Olympia bir kez düzeltildi (gündüz göğü, daha orantılı koşucular). Gündüz sahneleri (Olympia, Kırkpınar, Jesse Owens, Londra) gökyüzünü kendi boyar.
- Notlar: Anastasia'da insan figürü yok (orman + DNA sarmalı), mevsim yaz. İbn Battuta'da kervan yok (metin "tek başına" diyor). Jesse Owens'ta gamalı haç/bayrak/kartal/halka yok; Maraton Kapısı'nda küçük meşale çanağı var. Armada hilalinin ucu sağ alt sakin bölgeye biraz taşıyor, yıl yazısının altı yine boş deniz.
- Derleme + dogrula (96/0) + ceviri_ci (0) geçti; yeni renk kodu yok.

## Sohbet — 13 Aralık 2026 (akşam): 10 yeni kapak (dal `sohbet/sahne-10e`; **v14.22 YAYINDA**)
- Seçim: Search Console gösterimine göre kapağı olmayan ilk 10: Lidya'da İlk Sikkeler, Anafartalar, Seydi Ali Reis, Mandela, Hammurabi, Tambora, Kapalıçarşı, Kannai, Evliya Çelebi, Sivas Kongresi. Birleşince 87 hikâyede özel sahne (54 kaldı).
- 10 Fable 5.2 ajanı, ayrı worktree/port. 15:50 civarı 5 saatlik sınıra takıldık (4 ajan aynı anda); 18:10 sonrası kaldıkları yerden devam ettiler. Ders: aynı anda en fazla 3 ajan.
- Görev şablonu yeniden yazıldı: /home/claude/yeni/SAHNE_GOREV.md (geçici).
- Notlar: Anafartalar, Sivas'ta Mustafa Kemal figürü yok; Evliya Çelebi'de rüya ve dinî öğe yok (minaresiz şehir, yol, defter); Hammurabi stelinin kabartma alanı boş (tanrı figürü yok), sahne tapınak avlusu yerine nehir kıyısı meydanı; Kapalıçarşı bedesten kubbeleri içeriden, alemsiz; Tambora'da yalnız patlama (yaz karı yok).
- Derleme + dogrula (96/0) + ceviri_ci (0) geçti; yeni renk kodu yok. Toplu önizleme: /home/claude/yeni/Kapaklar-10e.jpg (geçici).
- Sıradaki öneriler: sonraki 10 kapak (kalan 54'ten; aynı anda en fazla 3 ajan); 2 yeni hikâye 8 dilde (CEO onayı bekliyor); AdSense yeniden başvurusu Ocak ilk haftası (CEO onayı bekliyor). Zamanname hatırlatmaları (24 Ara, 5 Oca ×2) eski sohbetlerde kurulu duruyor.

## Sohbet — 14 Aralık 2026 (gece): 24 yeni kapak (dal `sohbet/sahne-24`; **v14.23 YAYINDA**)
- CEO isteği: kalan 54'ten 24. Seçim: Kaşgarlı, Mete Han, Büyük Taarruz, TBMM'nin Açılışı, Curie, Lizbon Depremi, Büyük Londra Yangını, Tunguska, Macellan, Güney Kutbu, Noel Ateşkesi, Ankara Savaşı, Preveze, Gandhi, Gettysburg, Kasparov–Deep Blue, İlk Web Sitesi, Sputnik, Voyager, Celsus, Çatalhöyük, Arşimet, Hezarfen, Roanoke. Ramazan geceleri dinî öğe nedeniyle bilerek dışarıda. Birleşince 111 hikâyede özel sahne (30 kaldı).
- 24 Fable 5.2 ajanı, aynı anda en fazla 3. 18. kapaktan sonra (≈21:10) 5 saatlik sınıra takıldı; 00:10'dan sonra kaldıkları yerden devam.
- Notlar: Büyük Taarruz/TBMM'de Atatürk figürü yok; Noel Ateşkesi'nde metinde geçen küçük ışıklı çamlar var, haç yok; Gandhi ve Gettysburg'da portre yok (küçük yüzsüz konuşmacı/öncü); Lizbon/Londra'da kilise-kubbe yok; Hezarfen'de minare-kubbe yok; Roanoke'ta kazıma soyut çentik.
- Derleme + dogrula (96/0) + ceviri_ci (0) geçti; yeni renk kodu yok. Önizleme: /home/claude/yeni/Kapaklar-24-1.jpg, -2.jpg (geçici). Notlar: /home/claude/yeni/SAHNE_24_NOTLAR.md.
- Sıradaki: kalan 30 kapak (CEO onayıyla), 2 yeni hikâye 8 dilde, AdSense yeniden başvurusu Ocak ilk haftası — hepsi CEO kararı bekliyor.

## Sohbet — 14 Aralık 2026 (gece): 2 yeni hikâye, ilk kez 8 dilde (dal `sohbet/hikaye-krakatau-machupicchu`; v14.24 olarak CEO onayı bekliyor)
- "Dünyanın Öbür Ucunda Duyulan Gümbürtü" (krakatau-patlamasi-1883, felaketler; Opus denetçi 74 iddia / 11 düzeltme) ve "Kayıp Değil, Duyurulan Şehir" (machu-picchu-bingham-1911, kesifler; 62 iddia / 21 düzeltme). TR/EN/DE/AR, test, kesinlik, seoBaslik, kaynak bağlantıları. Özel kapak yok (çizim ChatGPT GM'de). Toplam 143 hikâye. Derleme + dogrula (96/0) + ceviri_ci (0) geçti. Çalışma dosyaları /home/claude/yeni/krakatau, /home/claude/yeni/machupicchu (geçici; DENETIM.md orada).
- Yeni 4 dil (es, pt, ru, id): dal `sohbet/hikaye-krakatau-machupicchu-8dil` (`sohbet/yasal-8dil` üstünde; 8 dil dalıyla birlikte, AdSense onayından sonra birleşir). dogrula 113/1: Rusça çoğul kontrolü toplam hikâye sayısını bekliyor, sayfa ru'ya çevrilmiş sayıyı gösteriyor — Code'a not (CODE-ISLERI C3).
- Kapaklar: ChatGPT GM 3 deneme teslim etti (dal `sohbet/sahne-chatgpt-3`, birleştirilmedi); CEO kaliteyi yetersiz buldu, GM-041 ile yeniden çizim istendi (studio-management GM_ILETISIM.md). Kalan 26 kapak onaya bağlı.
- Not: ceviri_kontrol.py depoda olmayan hikâyede çalışmıyor (StopIteration); çevirmenler ceviri_denetle.py kopyasıyla geçici klasörde denetledi.

## Code — 14 Aralık 2026
- **Gece derlemesi:** 12→13 ve 13→14 gecelerinde zamanlanmış çalışma olmadı (GitHub zamanlayıcısı). İş akışı 14 Ara 08:51 UTC'de kapatılıp açıldı. 15 Ara sabahı kontrol: yine çalışmadıysa her gece 00:20 İstanbul'da yedek tetikleyici kurulacak (CEO onaylı).
- **v14.26 yayında (C10, küçük):** eski adlı assets/ dosyaları bir yayın boyunca daha yayında kalır (Search Console 404'ü).

## Code — 14 Aralık 2026 (öğleden sonra)
- **v14.27 yayında (C11, orta):** ana sayfaya görünür site başlığı (h1) ve JS'siz üst bölüm (günün seferi kartı dahil), altbilgide tek "Demir Games Studio", "1 years apart" düzeltmesi, hikâye sayfalarında tek h1, `editorNotu` ("Zamanname notu") desteği. Ayrıntı: docs/CODE-ISLERI.md C11.
- **Sohbete not:** `editorNotu` alanını doldurmak sohbetin işi (her dilde ayrı; çevirisi olmayan dilde kutu çıkmaz). Yeni arayüz metinleri (siteH1, znot, yearsApart1) sohbetin dil denetiminden geçebilir.

## Sohbet — 14 Aralık 2026 (öğlen): devir notu tamamlandı (v14.24 → v14.28)
- **v14.24 YAYINDA** (14 Ara 02:16): Krakatau (1883) ve Machu Picchu (1911) ana dalda; yukarıdaki "CEO onayı bekliyor" notu kapandı. Yeni 4 dil kopyası `sohbet/hikaye-krakatau-machupicchu-8dil` dalında bekliyor (8 dil dalıyla birlikte birleşir).
- **v14.25 YAYINDA** (dal `sohbet/adsense-hazirlik`): Nasıl hazırlıyoruz, Hakkımızda ve Gizlilik sayfaları 4 dilde yeniden yazıldı (süreç odaklı, yayıncı kimliği, AdSense ve onay bandı şimdiki zamanla; "Son güncelleme: 14 Aralık 2026").
- **v14.26 / v14.27** Code'un işleri (yukarıda "Code — 14 Aralık" bölümleri).
- **v14.28 YAYINDA** (dal `sohbet/zamanname-notlari`): arama görünürlüğü en yüksek 25 hikâyeye 4 dilde `editorNotu` ("Zamanname notu") eklendi. Code'un istediği yeni arayüz metinleri (siteH1, znot, yearsApart1) dil denetimi ayrıca yapılmadıysa sıradaki küçük iş.
- Açık dallar: `claude/sekiz-dil`, `sohbet/yasal-8dil`, `sohbet/hikaye-krakatau-machupicchu-8dil` (AdSense onayından sonra); `sohbet/sahne-chatgpt-3` (ChatGPT GM'nin 3 deneme kapağı, CEO yetersiz buldu, birleştirilmeyecek; GM-041 yeniden çizim).
- Sıradaki: ChatGPT GM kapak cevabı (GM-041) denetimi; kalan 26 kapak; AdSense yeniden başvurusu Ocak ilk haftası (CEO onayı bekliyor).

## Code — 14 Aralık 2026 (akşam)
- **v14.30 yayında (C13, orta):** "Günün Tarihi" oyunu için 4 dilde ön duyuru + deneme sayfası (/gunun-tarihi/), ana sayfada ve menüde bağlantı, reklamsız. Play çıkınca: `araclar/gunun_tarihi.py` içinde PLAY_URL doldurulup betik çalıştırılır. Ayrıntı: docs/CODE-ISLERI.md C13.
- **Sohbete not:** tanıtım metinlerinin en/de/ar çevirileri ve yeni arayüz metinleri (oyunBag, oyunMenu) Code yazdı; dil denetiminden geçebilir (`araclar/gunun_tarihi.py` içindeki M sözlüğü).


## Sohbet — 14 Aralık 2026 (akşam): devir notu (v14.28.1 → v14.32)
**Yayına girenler (bugün öğleden sonra):**
- v14.28.1: durum notu güncellemesi.
- v14.28.2: arayüz dil denetimi — Almanca "Jahre dazwischen"; Arapça sayı uyumu Code işi **C12** olarak yazıldı (`t()` için ikil/çoğul seçimi; metinleri sonra sohbet yazacak).
- v14.29: ChatGPT GM kapakları v2 — Talas, Nokia Snake, Erzincan.
- v14.30 (Code): Günün Tarihi oyunu 4 dilde ön duyuru/deneme sayfası, ana sayfa + menü bağlantısı, reklamsız (C13). Sohbet çevirileri denetledi, sorun yok.
- v14.31: ChatGPT GM kapakları — Justinianus, Bilge Kağan, Son Yıllar 1938, Deir el-Medina.
- v14.32: ChatGPT GM kapakları — 19 kapak (Lidya, Kanun-i Esasi, Nutuk, İlk Kahvehaneler, Lale Devri, Abebe Bikila, Adana, Apollo 1, Baird, Calcio, Kadeş, 1977 bilgisayarları, Londra 1948, Mavi Mermer, Nika, Okmeydanı, Plüton, Takvim ve Saat Reformu, Tereşkova).

**Kapak durumu:** 29 kapaklık iş için 26 kapak yayında. Kalan 3: **Onbinlerin Dönüşü, Karun Hazinesi, Zigetvar** — yeniden çizim GM-104 ile ChatGPT (GM Yardımcısı) tarafından bekleniyor; teslim `chatgpt/sahne-29` dalına gelir.
- Entegrasyon yöntemi: dalın `sahne/<id>.js` dosyaları `site.src.html` içindeki `OZEL_SAHNE` nesnesinin sonuna eklenir (anahtar zaten varsa eklenmez). Önizleme: `araclar/sahne_onizle.py <klasör> <id...>` (yerel sunucu 8731/8737 açık olmalı). Değerlendirme ölçütü: Talas v2 ve Fable kapakları (Mohaç, Rosetta, Süveyş); kırpımlı karşılaştırma görselleri studio-management `RAPORLAR/zamanname/` altında.

**Açık dallar:**
- `claude/sekiz-dil`, `sohbet/yasal-8dil`, `sohbet/hikaye-krakatau-machupicchu-8dil` — AdSense onayından sonra.
- Birleştirilmeyecek deneme dalları (silinebilir): `sohbet/sahne-chatgpt-3`, `sohbet/sahne-chatgpt-p12`, `sohbet/sahne-chatgpt-22`.

**Sıradaki işler:**
1. ChatGPT'den 3 kapak gelince sitede dene, CEO'ya sun.
2. Code C12'yi bitirince Arapça sayı biçimi metinlerini yaz (yearsApart, readMin, nStories vb.).
3. AdSense yeniden başvurusu Ocak ilk haftası (CEO onayı bekliyor).
4. Search Console (14 Ara): 413 sayfa dizinde, 146 "keşfedildi–eklenmedi", 27 "tarandı–eklenmedi", 1 adet 404, 2 yönlendirme. CEO 27 sayfalık listeyi ve 404'ü gönderirse incelenecek.

**Ortak çalışma notu (CEO kararları 14 Ara):** ChatGPT artık Genel Müdür Yardımcısı (GM-92); kayıt trafiği günde 3–4 not, yalnız karar/teslim/itiraz (GM-93).

## Sohbet — 14 Aralık 2026 (akşam): 29 kapak işi kapandı (**v14.33 YAYINDA**)
- ChatGPT GM'nin son 3 kapağı (GM-106): Onbinlerin Dönüşü, Karun Hazinesi, Zigetvar — dal `sohbet/sahne-chatgpt-3son`, CEO kararıyla üçü birden yayında. Derleme + dogrula (108/0) + ceviri_ci (0) geçti.
- Genel müdür notu: Zigetvar'daki köşeli koyu yapının Kâbe'yi andırma riski CEO'ya söylendi; CEO şimdiki hâliyle yayını seçti. İleride okur yorumu gelirse sekizgen/açık taş/sivri çatı olarak yeniden çizdirilebilir.
- 29 kapaklık ChatGPT işi tamamlandı. Kapaksız kalan hikâyeler: Ramazan geceleri (dinî öğe nedeniyle bilerek), Krakatau ve Machu Picchu da v14.34'te kapak aldı.
- Sıradaki: C12 bitince Arapça sayı metinleri; AdSense yeniden başvurusu Ocak ilk haftası (CEO onayı bekliyor); Search Console 27 sayfa listesi CEO'dan gelirse.

## Sohbet — 14 Aralık 2026 (gece): Krakatau ve Machu Picchu kapakları (**v14.34 YAYINDA**)
- ChatGPT GM teslimi (GM-116), dal `sohbet/sahne-chatgpt-krakatau-mp`; derleme + dogrula (108/0) + ceviri_ci (0) geçti. Artık Ramazan geceleri dışında (bilerek) bütün hikâyelerde özel kapak var.
- **CEO çalışma talimatı (14 Ara 21:09, GM-113 teyidi):** verilen iş bitince sonuç + bekleyen görevler sunulur; genel müdür yetkisindeki işler gereksiz onay beklemeden yürütülür; öncelik seçimi veya CEO yetkisi gereken yerde öneri ve seçenekle sorulur. Ana dala alma kuralı (CEO "birleştir") ve geri alınamaz/para harcayan işler CEO onayında kalır.

## Code — 15 Aralık 2026
- **Gece derlemesi:** 14→15 gecesi de zamanlanmış çalışma olmadı. GM kararıyla yedek Claude'dan bağımsız yapıldı: iş akışına 00:20–05:00 arasına 6 ek GitHub saati (toplam 9; gecede tek derleme kuralı aynı). Claude'daki 00:20 yedek görevi kapatıldı. **v14.35 yayında** (C14, küçük); ek saatler 15→16 gecesinden itibaren devrede.

## Sohbet — 19 Aralık 2026: ziyaretçi düşüşü incelemesi ve CEO kararları
- **Teşhis (Umami + Search Console, 19 Ara):** sitede teknik arıza yok; manuel işlem ve güvenlik sorunu yok. 1–10 Ara günde ~17 ziyaretçi, 11–19 Ara ~5 gerçek ziyaretçi. Nedenler: (1) Instagram trafiği 11 Ara'dan beri sıfır (Metricool hakkı 5 Ara'da bitti); (2) Google ~11–13 Ara'da gösterimleri ~380/gün → ~15/gün düşürdü; "Tarandı – dizine eklenmedi" 27 → 163, dizindeki sayfa ~420 → 354; çıkarılanların çoğu Almanca hikâyeler (en çok gösterim alanlar). Ceza değil, yeni site + yapay zekâyla yazılmış/çevrilmiş çok sayıda sayfa için kalite yeniden değerlendirmesi olduğu tahmin ediliyor (AdSense "içerik kalitesi" uyarısıyla aynı gün). 17–18 Ara'daki aocr.org kaynaklı 15 ziyaret robot/sahte yönlendirme, sayılmaz.
- **CEO kararı 1:** 8 dil dalları (`claude/sekiz-dil`, `sohbet/yasal-8dil`, `sohbet/hikaye-krakatau-machupicchu-8dil`) Google toparlanana kadar bekler (AdSense onayı tek başına yetmez).
- **CEO kararı 2 (sosyal medya):** YouTube Shorts, Instagram Reels ve akış gönderileri dahil diğer tüm paylaşımlar İPTAL. Yalnız Instagram Story; Metricool ücretsiz planının aylık 20 hakkının tamamı Story'ye, Story'ler görselli ya da videolu olabilir; tamamen Claude yapar. Ocak: haftada 4 (Pzt, Çrş, Cum, Cmt 19:00) = 18 Story + 2 yedek; görseller 28 Ara'ya kadar hazır, 1 Ocak'ta zamanlanır; her ay sonu sonraki ay planı. Story'lerde tıklanır bağlantı etiketi yok (Metricool/API), metin "Devamı: zamanname.com · profildeki bağlantı".
- **Sonraki 2–4 hafta:** sitede toplu/yapısal değişiklik yok; haftada bir Search Console ve Umami kontrolü; yeni içerik az ama özgün (kaynaklı, Zamanname notlu).
- Eski sohbetlerde kurulu "24 Ara 19:13 Ocak video takvimi" hatırlatması artık geçersiz (video planı iptal).

## Sohbet — 19 Aralık 2026 (öğleden sonra): v14.36 ana sayfa kısaltma + günlük bilet
- CEO isteği: ana sayfa (özellikle telefonda) kısalsın; günlük bilet her gün değişsin. Telefonda sayfa ~11.500 px → ~6.800 px.
- Raflar: ana sayfada her bölümden 1 kart (`RAF_MAX=1`), seçim `POP` (Umami son 30 gün, tüm diller; 19 Ara verisi) → EDITOR sırası; alt bölümler ana sayfada ayrı raf değil. Telefonda `#shelves.ozet` sıkı liste. Yeni "En çok okunanlar" bölümü (POP'tan ilk 6, 4 dil; DeepL çevirisi). Telefonda Geçmiş seferler, Hat haritası, Vitrin gizli (masaüstünde duruyor).
- **Aylık iş:** `POP` (site.src.html) Story planıyla birlikte her ay Umami'den güncellenir.
- Günlük bilet (`pickStory`): bugün yıl dönümü varsa ondan; yoksa 10 günlük penceredeki yıl dönümleri arasında günden güne döner, dünkü tekrar etmez.
- Code'a not: `kontrol/tasarim/dogrula.py` iki denetim yeni tasarıma göre güncellendi (bilet: penceredeki herhangi bir yıl dönümü / bugün varsa bugünkü; raflar: bölüm başına tek kart). Raf kaydırma/klavye denetimi ana sayfadan kalktı.

## Ekip yönetimi — 20 Aralık 2026: AdSense sonucu
- AdSense panelinde (bulut tarayıcıyla bakıldı) durum "Hesabınız onaylanmadı — AdSense program politikalarının şartlarını karşılayın"; somut sorun adı verilmiyor, yalnız politika onay kutusu ve "Yeniden gönder" var. ads.txt doğru (pub-3269207938446570).
- Karar önerisi (GM): şimdi yeniden gönderilmez. 19 Aralık teşhisiyle (Google'ın kalite yeniden değerlendirmesi, dizinden düşen sayfalar) aynı neden; değişiklik olmadan göndermek üçüncü reddi getirir. Plan aynı: Ocak ilk haftası, Search Console'da dizin toparlanması görülünce. Gönderimi GM bulut tarayıcıyla yapar, CEO yalnız "evet" der.

## Sohbet — 20 Aralık 2026: v14.37 yayıncı okuma notu
- CEO beyanı: yayımlanan bütün hikâyeleri okudu. "Nasıl hazırlıyoruz?" sayfasına (4 dil) "Yayıncı bütün hikâyeleri okumuştur; tarih uzmanı değildir, bu okuma uzman denetimi yerine geçmez" cümlesi eklendi. Hikâye sayfalarına rozet konmadı (toplu değişiklik yok kuralı). "İnsan editör/uzman onaylı" ifadesi gerçek bir uzman kontrolü olmadan kullanılmaz.
- AdSense: 20 Ara'da yeniden gönderilmedi; 5 Ocak'ta Google toparlanması kontrol edilip CEO'ya tek soru sorulacak.
- Sıradaki (sohbet): en çok okunan 10 hikâyede kaynak yeniden kontrolü + kısa "Zamanname notu"; hazır olunca CEO onayıyla yayın.

## Sohbet — 20 Aralık akşam: hikâye sonu gezinme (dal sohbet/hikaye-sonu-gezinme, v14.38 adayı)
- Araştırma ekibi raporuna göre her hikâyenin sonuna (önceki/sonraki satırının altına) üç düğmelik satır eklendi: "Rastgele bir hikâye" (öne çıkan), "Başa dön", "Ana sayfaya dön". 4 dil (DeepL), 48px dokunma alanı, telefonda alt alta, RTL uyumlu, hareket azaltma tercihine uyar.
- Umami olayları: sonnav-rnd, sonnav-top, sonnav-home. 2 hafta sonra tıklanma oranına bakılıp gerekirse sadeleştirilecek.
- Yanında reklam yok (AdSense politikası). Mevcut yüzen ↑ düğmesi duruyor.
## Sohbet — 20 Aralık akşam: en çok okunan 10 hikâyenin denetimi (dal sohbet/top10-not, v14.39 adayı)
- Kaynak denetimi (Sonnet ajanı): 40 kaynak bakıldı; kırık ya da yanlış kaynak yok, "kesin" maddelerde çelişki yok. Britannica bağlantıları bu ortamdan açılamadı (engel), doğrulanamadı ama kırık değil.
- Notu olmayan 7 hikâyeye "Zamanname notu" (TR + DeepL EN/DE/AR): Çanakkale, Agatha Christie, Termopylae, Apollo 13, Marconi, Erzurum Kongresi, Opportunity. İstanbul 1509, Takiyüddin, Kunuri'de not zaten vardı.
- Bağlantı eklendi: Kırzıoğlu makalesi (DergiPark), Apollo 13 İnceleme Kurulu Raporu (NASA PDF).
- Açık küçük işler (acil değil): 1509 için TDV "İstanbul" yerine daha isabetli kaynak; Opportunity "45 gün" için ek NASA kaynağı; Nusret "26 mayın" ve Kunuri "94 kayıp" ayrıntılarının ATASE/Erickson'dan sayfa numaralı teyidi.
- Denetim: derleme tamam, dogrula 106/0, ceviri_ci 0 uyarı.

## Sohbet — 23 Aralık gece: küçük kaynak düzeltmeleri (v14.40)
- 1509 depremi: genel TDV "İstanbul" maddesi yerine depreme özel çalışma kondu: Ambraseys, "The Earthquake of 1509 in the Sea of Marmara, Turkey, Revisited", BSSA 91(6), 2001 (DOI bağlantılı).
- Opportunity: "45 gün" bilgisi için NASA JPL "Update on Opportunity Rover Recovery Efforts" eklendi (proje yöneticisi Callas'ın 45 gün sözü bu sayfada).
- Çanakkale: Nusret'in 8 Mart gecesi Erenköy Koyu'na 26 mayın dökmesi Avustralya Gaziler Bakanlığı'nın Anzac Portal sayfasıyla (ATAM dergisi de aynı bilgiyi veriyor) bağlantılı kaynağa bağlandı.
- Kunuri: "218 şehit, 455 yaralı, 94 askerden haber alınamadı" için TRT Haber kaynağı eklendi.
- Sayfa numaralı teyit yapılamadı: ATASE ve Genelkurmay kitaplarına çevrimiçi erişim yok. Bu iki ayrıntı artık bağlantılı kaynaklarla destekli; sayfa numarası için basılı kitaba bakmak gerekir.
- Dal temizliği: işi bitmiş 77 dal GitHub'dan silindi. Kalanlar: main, yayin, insta, chatgpt/sahne-29, claude/sekiz-dil, sohbet/yasal-8dil, sohbet/hikaye-krakatau-machupicchu-8dil, sohbet/sahne-chatgpt-3, sohbet/sahne-chatgpt-22, sohbet/sahne-chatgpt-p12, sohbet/durum-14aralik (birleşmemiş içerik var).
- Denetim: derleme tamam, dogrula 106/0, ceviri_ci 0 uyarı.

## Sohbet — 23 Aralık gece: kalan 111 hikâyeye Zamanname notu (v14.41)
- Notu olmayan 111 hikâyenin hepsine TR + EN/DE/AR "Zamanname notu" eklendi; artık 143 hikâyenin tamamında not var. Notlar yalnız hikâyenin kendi kaynak ve kesinlik bilgisinden yazıldı, yeni bilgi eklenmedi. Çeviri DeepL (EN-GB/DE/AR), sayı farkları elle düzeltildi.
- Kaynak bağlantıları 6 ekip ajanıyla tek tek açıldı: kırık bağlantı çıkmadı. Britannica (site engeli) ve Atatürk Ansiklopedisi (JavaScript) sayfaları araçla okunamadı; "doğrulanamadı" sayıldı, kırık değil.
- Bu yayında yapılan metin düzeltmeleri (TR + 3 dil): Büyük Piramit özetindeki bozuk süre ifadesi çıkarıldı; Rosetta 1917-1919 cümlesi düzeltildi; Berlin Duvarı tartışmalı 3. madde cümlesi düzeltildi; Piri Reis özetinde Kolomb haritası "Piri Reis'in kendi notlarına göre" diye yumuşatıldı; Zigetvar "biliniyordu" → "aktarılıyordu"; Karun özetinde kişiye suç atfeden "müzenin kendi müdürü çaldı" ifadesi "müzeden çalındı, yerine sahtesi kondu" yapıldı; İbn Battuta'daki kaynaksız 117.000 km sayısı çıkarıldı; Preveze'deki kaynaksız Türk kaynakları sayıları (168/140/128) TDV Barbaros maddesindeki sayılarla (208 ya da 246 / 122 / 36) değiştirildi; Okmeydanı rekor sahibi TDV'ye göre yazıldı; Mavi Mermer'e NASA'nın Evans'a atfeden sayfası eklendi; Tetris'ten doğrulanamayan "MoMA iki yılı anar" cümlesi çıkarıldı; Cumhuriyet'in ilanından konuyla ilgisiz ansiklopedi maddesi çıkarıldı.
- Ertelenen küçük kaynak işleri (acil değil): TBMM açılışı ve Büyük Taarruz bağlantıları ansiklopedi ana sayfasına gidiyor; Takvim reformunda 698 sayılı kanun için ayrı bağlantı; Trablusgarp'a doğrudan madde; Normandiya, Spyridon Louis, Abebe Bikila, Attention makalesi kaynaklarına adres eklemek; metinde anılıp listede olmayan eserler (Susan Solomon, Lampert, Haldon, Psellos, Overy, Kasparov 2017, NPR 2009); Concorde Smithsonian adresi; İbn Sina Iranica bağlantısı; Nokia Snake II yılı (7110, 1999) için ikinci kaynak; Britannica bağlantılarının elle kontrolü.

## Sohbet — 26 Aralık: haftalık Search Console + Umami kontrolü
- Search Console (dizin verisi 21 Ara'ya kadar): 167 sayfa dizinde (19 Ara: 354), 455 dışarıda: 363 "tarandı–eklenmedi", 89 "keşfedildi–eklenmedi", 2 yönlendirme, 1 adet 404. Manuel işlem yok.
- Arama performansı: son 7 gün (18–24 Ara) 19 gösterim, 0 tıklama; son 28 gün 3.306 gösterim / 13 tıklama, neredeyse hepsi 12 Ara öncesi. Düşüş sürüyor, toparlanma yok.
- Umami son 7 gün: 73 ziyaretçi ama ortalama süre 5 sn, hemen çıkma %85; ülkeler Çin 19, ABD 17, Singapur 5, Brezilya 4, Türkiye 3 → büyük bölümü robot/tarayıcı ve bizim kontrollerimiz. Instagram'dan 1 ziyaretçi. Gerçek okur günde ~1.
- Ocak Story'leri hazır (18 kart insta dalında), 1 Ocak 11:07'de Metricool'a zamanlanacak (ayrı zamanlanmış görev).
- Sonuç: 5 Ocak'ta AdSense'e yeniden gönderilmesi önerilmez; dizin toparlanmadı. Plan değişmedi: toplu değişiklik yok, Story'ler 1 Ocak'ta başlıyor.
