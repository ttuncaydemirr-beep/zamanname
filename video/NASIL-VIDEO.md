# Zamanname kısa videoları (YouTube Shorts + Instagram Reels)

## Kanallar
- YouTube: https://www.youtube.com/@zamannamecom (ayrı kanal; Metricool'da zamanname.com.tr markasına bağlı, blogId 8302768)
- Instagram: @zamanname.com.tr (aynı marka)

## Yayınlananlar
| # | Hikâye | Tarih | Dosya | Ses |
|---|---|---|---|---|
| 1 | İstanbul Depremi 1509 | 4 Ara 2026 17:10 | video/shorts-01-istanbul-depremi-1509.mp4 | müzik, seslendirme yok |
| 2 | Mary Celeste 1872 | 6 Ara 2026 19:30 (zamanlandı) | video/shorts-02-mary-celeste-1872.mp4 | müzik, seslendirme yok |

## Kararlar (CEO onaylı)
- Her video Tuncay'a önce önizleme olarak gösterilir; onaysız paylaşılmaz.
- 5 Aralık 2026: **3. videodan itibaren seslendirmeli.** ElevenLabs (bağlı hesap) ile doğal Türkçe ses; hikâyenin en çarpıcı bölümünden 25–35 sn'lik anlatım; ekranda sesle eşzamanlı alt yazı; müzik sesin altında kısık.
- ElevenLabs kredisi Fındık'ın Masal Ormanı kanalıyla ortak (Creator planı, aylık 131.000 karakter; 5 Aralık'ta ~4.100 kaldı, yenileme ~23 Aralık). 30 sn anlatım ≈ 450–500 karakter. Üretmeden önce account_get_usage ile kalan krediyi kontrol et.
- Her videoda hikâyeye özgü çizim (YouTube Temmuz 2026 "inauthentic content" kuralı: şablon görünümünden kaçın). Bilgiler hikâyenin "Kesin olan" kutusundan; tartışmalı şeyler kesin gibi söylenmez.
- Sarı/altın ile lacivert/mavi asla yan yana değil. Gerçek kişi fotoğrafı yok.
- YouTube: type short, kategori EDUCATION, madeForKids false, isAiGeneratedContent true; açıklamada hikâye bağlantısı + "Bu video yapay zekâ yardımıyla hazırlanmıştır." Instagram: REEL, isAiGenerated true. Aynı gün iki video koyma; Instagram akış gönderisi 19:00, video 19:30.

## Üretim
- araclar/kare_*.py: Playwright ile katman PNG'leri (arka plan SVG + yazı katmanları + kapanış kartı; yazı tipleri sitedeki Literata/Barlow Condensed).
- araclar/render_*.py: ffmpeg ile sahne başına mp4 (zoompan), concat, numpy ile üretilmiş telifsiz müzik; 1080x1920, 30 fps, ~26 sn.
- Video dosyası bu dala (insta/video/) yüklenir; Metricool'a raw.githubusercontent.com adresi verilir.
