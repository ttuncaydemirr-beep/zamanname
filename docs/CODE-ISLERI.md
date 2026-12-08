# Code iş listesi (Zamanname)

Bu liste Claude Code oturumunun teknik işleridir. Sohbet (Genel Müdür) yeni iş ekler; Code bitirince durumunu günceller ve kısa raporunu işin altına yazar.
Önce oku: `CLAUDE.md` (iş bölümü ve kurallar), `docs/00-DURUM.md`.
Kaynak: CEO'ya sunulan değerlendirme belgesi (8 Aralık 2026) — https://claude.ai/artifact/TfxLvrt1T1PHtHhNZvdN96

Durum değerleri: **bekliyor** · **sürüyor** · **dalda (birleştir bekliyor)** · **yayında** · **AdSense sonrası**

Her iş: ayrı `claude/…` dalı → derleme + `kontrol/tasarim/dogrula.py` + `kontrol/ci/ceviri_ci.py` geçer → CEO'ya sade Türkçe özet, sürüm adı (v14.x) ve büyüklük → CEO "birleştir" derse main'e.

## Şimdi yapılabilir (AdSense incelemesini etkilemez)

### C1 — Gece derlemesi (zamanlanmış GitHub Actions) · bekliyor · orta
- Sorun: Ana sayfadaki günün seferi kartı her gün değişiyor ama sabit HTML derleme günündeki gibi kalıyor; mobil LCP 4,4 sn'nin nedeni kartın JavaScript'le sonradan çizilmesi (yayınlanan index.html'de `p.alt-b` yok).
- Bu adım: `.github/workflows/derle-denetle-yayinla.yml`'e her gece 00.05 (Europe/Istanbul = 21:05 UTC) çalışan `schedule` tetikleyicisi; içerik değişmese de main'den derleyip yayınlar. Actions bütçesi ayda 10 $ (limitte durur): çalışma süresini ölç, ayda kaç dakika tutacağını raporla.
- Kart HTML'e yazma işi C4'te (AdSense sonrası).

### C2 — Araç temizliği · bekliyor · küçük
- `araclar/ekle.py` eski yolları kullanıyor (K=/home/claude/tarih, ceviri/<dil>/<kategori>.json). Yeni hikâyeler elle ekleniyor: `data/<kategori>.json` + `data/test/testler.json` + `data/_kaynak_url.json` + `data/ceviri/<dil>/hepsi.json` (girinti: kategori ve test 2, kaynak_url 1, çeviri 2).
- Bu dört dosyaya tek komutla hikâye ekleyen yeni bir `araclar/hikaye_ekle.py` yaz (girdi: sohbetin ürettiği `hikaye.json` + `ceviri_<dil>.json`; biçimi `araclar/yazim/CEVIRI_GOREV.md` ve 00-DURUM'daki hat notlarında). Eski ekle.py'yi kaldır ya da yönlendir.
- YAZAR_REHBERI.md, TEST_REHBERI.md, CEVIRI_REHBERI.md içindeki /home/claude/tarih yollarını depo yollarıyla düzelt.

### C3 — 8 dil altyapısı: hazırlık · bekliyor · büyük
- CEO kararı (7 Aralık): TR, EN, DE, AR'ye ek olarak es, pt, ru, id. Başlangıç AdSense onayından sonra; Code şimdiden altyapıyı ayrı dalda hazırlayabilir, birleştirme onaydan sonra.
- Kapsam: DILLER listesi, I18N arayüz metinleri (4 yeni dil), yol yapısı (/es/, /pt/, /ru/, /id/), hreflang ve site haritası, yasal sayfaların yeni dil adresleri, 404 sayfası dil tanıma, `ceviri_ci.py` ve `dogrula.py`'nin yeni dillere açılması, çevirisi olmayan hikâyede "yalnız Türkçe" notunun yeni dillerde görünmesi.
- Hikâye çevirileri sohbetin işi (parti parti, önce `docs/oncelikli30.txt`).

## AdSense onayından sonra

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

### C9 — Uzun önbellek (Cloudflare) · CEO kararı · araştırma
- GitHub Pages önbelleği 10 dakikaya sabit. Cloudflare (ücretsiz) önüne konursa parmak izli dosyalar 1 yıl önbellekte kalır. DNS isimtescil'de; Search Console TXT kaydı korunmalı, ImprovMX e-posta kayıtları bozulmamalı. Önce risk ve adımları rapor et, uygulama yok.
