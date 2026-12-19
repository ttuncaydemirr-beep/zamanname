# Zamanname kısa videoları (YouTube Shorts + Instagram Reels)

> **CEO KARARI 19 Aralık 2026: YouTube Shorts, Instagram Reels ve akış gönderileri İPTAL.** Zamanname'de yalnız Instagram Story paylaşılır.
> Metricool ücretsiz planının aylık 20 hakkının tamamı Story'ye ayrılır; Story'ler görselli ya da videolu (bu dosyadaki video kuralları ve ses seçimi kuralı geçerli) olabilir; paylaşımı tamamen Claude yapar.
> Ocak 2027: haftada 4 Story (Pzt, Çrş, Cum, Cmt 19:00) = 18 + 2 yedek; görseller 28 Aralık'a kadar hazır, 1 Ocak'ta zamanlanır; her ay sonunda sonraki ayın planı. Story'de tıklanır bağlantı etiketi yok; metin "Devamı: zamanname.com · profildeki bağlantı".
> Aşağıdaki Shorts/Reels bölümleri arşivdir.

## Kanallar
- YouTube: https://www.youtube.com/@zamannamecom (ayrı kanal; Metricool'da zamanname.com.tr markasına bağlı, blogId 8302768)
- Instagram: @zamanname.com.tr (aynı marka)

## Yayınlananlar
| # | Hikâye | Tarih | Dosya | Ses |
|---|---|---|---|---|
| 1 | İstanbul Depremi 1509 | 4 Ara 2026 17:10 | video/shorts-01-istanbul-depremi-1509.mp4 | müzik, seslendirme yok |
| 2 | Mary Celeste 1872 | 6 Ara 2026 19:30 (zamanlandı) | video/shorts-02-mary-celeste-1872.mp4 | müzik, seslendirme yok |
| 3 | İlk Nobel Töreni 1901 (125. yıl) | 10 Ara 2026 19:30 (zamanlandı; YouTube Shorts + Instagram Reels) | video/shorts-03-ilk-nobel-toreni-1901.mp4 | ElevenLabs seslendirme (Kemal - Tarih Belgeseli Anlatıcısı, ff8TgPbmPoaByayJxcra, eleven_multilingual_v2, 482 kredi) + müzik |
| 4 | Marconi ve okyanusu aşan sinyal 1901 (125. yıl) | önerilen 12 Ara 2026 19:30 — CEO onayı bekliyor | video/shorts-04-marconi-1901.mp4 | ElevenLabs: Caglar - Documentary & Storytelling (LpCCnITNIQ16T4UIFXa9; gerilimli belgesel sesi — hikâye 'gerçekten duydu mu?' tartışması), 500 kredi |
| 5 | Wright Kardeşler, Kitty Hawk 1903 (123. yıl) | 17 Ara 2026 19:30 — CEO onayladı (7 Ara); CEO YouTube Studio + Instagram'dan elle zamanlar (Aralık Metricool hakkı bitti) | video/shorts-05-wright-kardesler-1903.mp4 | ElevenLabs: Sadık Açıkgöz (hl7naHI8cIii9UUkxCK4; bilim belgeseli, merak uyandıran sıcak ses — buluş hikâyesi), eleven_multilingual_v2, 470 kredi; atempo 1.08; 33 sn |

## Kararlar (CEO onaylı)
- Her video Tuncay'a önce önizleme olarak gösterilir; onaysız paylaşılmaz.
- 5 Aralık 2026: **3. videodan itibaren seslendirmeli.** ElevenLabs (bağlı hesap) ile doğal Türkçe ses; hikâyenin en çarpıcı bölümünden 25–35 sn'lik anlatım; ekranda sesle eşzamanlı alt yazı; müzik sesin altında kısık.
- 5 Aralık 2026 (CEO): **Her videoda aynı ses kullanılmaz; ses hikâyenin yapısına göre seçilir.** Örnek: gizem/gerilim → fısıltılı, gergin bir anlatıcı; savaş/destan → tok, ağır; bilim/buluş → canlı, merak uyandıran; uzay/teknoloji → genç, enerjik; anma/felaket → sakin, saygılı; kadın kahramanların hikâyesi → uygun kadın anlatıcı. creative_list_voices ile languages=[tr] süzüp hikâyeye uyanı seç; seçilen sesi ve nedenini tabloya yaz. Arka arkaya iki videoda aynı ses olmasın.
- ElevenLabs kredisi Fındık'ın Masal Ormanı kanalıyla ortak (Creator planı, aylık 131.000 karakter; 5 Aralık'ta ~4.100 kaldı, yenileme ~23 Aralık). 30 sn anlatım ≈ 450–500 karakter. Üretmeden önce account_get_usage ile kalan krediyi kontrol et.
- Her videoda hikâyeye özgü çizim (YouTube Temmuz 2026 "inauthentic content" kuralı: şablon görünümünden kaçın). Bilgiler hikâyenin "Kesin olan" kutusundan; tartışmalı şeyler kesin gibi söylenmez.
- Sarı/altın ile lacivert/mavi asla yan yana değil. Gerçek kişi fotoğrafı yok.
- YouTube: type short, kategori EDUCATION, madeForKids false, isAiGeneratedContent true; açıklamada hikâye bağlantısı + "Bu video yapay zekâ yardımıyla hazırlanmıştır." Instagram: REEL, isAiGenerated true. Aynı gün iki video koyma; Instagram akış gönderisi 19:00, video 19:30.

## Üretim
- araclar/kare_*.py: Playwright ile katman PNG'leri (arka plan SVG + yazı katmanları + kapanış kartı; yazı tipleri sitedeki Literata/Barlow Condensed).
- araclar/render_*.py: ffmpeg ile sahne başına mp4 (zoompan), concat, numpy ile üretilmiş telifsiz müzik; 1080x1920, 30 fps, ~26 sn.
- Video dosyası bu dala (insta/video/) yüklenir; Metricool'a raw.githubusercontent.com adresi verilir.
- Seslendirmeli akış (3. video): metni sayıları yazıyla yaz ("bin dokuz yüz bir", "zamanname nokta com"); creative_generate_speech (generations_count 1, önce estimate_only) → mp3'ü indir → creative_transcribe_audio (eleven_scribe_v1, ücretsiz) ile kelime zamanları → alt yazı parçaları bu zamanlara göre; ses ffmpeg atempo ile hafif hızlandırılabilir (3. videoda 1.12). Araçlar: kare_03_nobel.py, render_03.py.

## Yayın takvimi kuralı (CEO kararı, 5 Aralık 2026)
- Metricool ücretsiz planı: ayda 20 gönderi (her ağ ayrı sayılır, ayın 1'inde sıfırlanır). Ücretli plana GEÇİLMEYECEK; vidIQ yayını da kullanılmayacak.
- Ocak 2027'den itibaren: her SALI ve CUMA 19:30'da bir kısa video, YouTube Shorts + Instagram Reels (video başına 2 hak). Ocak: 1, 5, 8, 12, 15, 19, 22, 26, 29 → 9 video = 18 hak; kalan 2 hak özel günlerde tek Story/gönderi için.
- Story serisi ve günlük akış gönderileri bitti. Az ama daha kaliteli video.
- Seslendirme ElevenLabs'te Fındık kanalıyla ortak kredi; kredi yetmezse o video seslendirmesiz (yazı + müzik).
- Aralık 2026: Metricool hakkı 5 Aralık'ta bitti; Shorts 2–4 (Mary Celeste 6 Ara, Nobel 10 Ara, Marconi 12 Ara) CEO tarafından YouTube Studio / Instagram'dan elle zamanlanıyor.
