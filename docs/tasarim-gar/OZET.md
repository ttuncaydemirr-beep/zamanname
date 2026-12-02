# Zamanname: Zaman Garı ana sayfası ve Günün Nüshası

Hazırlanma tarihi: 1 Aralık 2026. Canlı siteye, `/home/claude/tarih` deposuna ve git'e dokunulmadı; her şey bu klasörde.
Önceki tasarımcının yarım bıraktığı dosyalar baştan yazılmadı; okundu, denetlendi, hataları düzeltildi.

## Ana sayfa (index.html): bölümler
1. **Zaman Garı:** gün batımı vuran gar penceresi, gerçek saati gösteren gar saati ve kalkış panosunda günün seferi (1926, Sunningdale, Agatha Christie Kayboluyor); "Bu sefere bin" düğmesi Günün Nüshası'nı açar.
2. **Sıradaki seferler:** yaklaşan altı yıl dönümü, kalkış günü ve kaçıncı yıl olduğu ile bir tarife gibi listelenir.
3. **Bilet kontrolü:** günün sorusu çalışır (4 şık; cevaptan sonra doğru şık, açıklama ve "Hikâyesini oku"), yanında son 7 günü delgili bilet gibi gösteren "Sefer kartı" ve seri sayısı durur.
4. **Geçmiş seferler:** son altı günün seferleri "Okundu" ya da "Kaçırdın" işaretiyle görünür.
5. **Biletlerim:** sonra okumak için saklanan hikâyeler bilet biçiminde durur (örnek olarak 2 bilet).
6. **Hat haritası:** altı çağ, metro haritası gibi altı renkli hat; her durak gerçek bir hikâye.
7. **Bekleme salonu vitrini:** haftanın eseri (Voyager'ın Altın Plağı) cam vitrinde.
8. **Yeni açılan hatlar:** siteye son eklenen dört hikâye.
9. **Arşiv:** 12 bölüm "12 peron" olarak, 133 hikâye; arama ve "bölüme göre / yıla göre" sıralama çalışır.

Üst çubuk: amblem + "Zamanname", bölümler menüsü, arama, tema, dil. Altbilgi: Hakkımızda, İletişim, Gizlilik, Künye. Ana sayfada reklam yok.

## Günün Nüshası (nusha.html)
- Üstte eski gazete ilk sayfası: dev manşet, tarih satırı, kırmızı "Özel baskı" damgası, gerçek yıl dönümü olduğu için sarı "100 YIL" mührü.
- Kapak çizimi yeni çizilmedi: hikâyenin sitedeki mevcut sahne çizimine gazete baskısı filtresi uygulandı; her hikâyede kendiliğinden çalışır.
- Altında sakin okuma düzeni: özet, duraklar (bölümler), Biliyor muydun?, kronoloji, kaynakça, mini test (3 soru, çalışır), paylaşım, "Sıradaki sefer".
- Gri "Reklam" kutusu yalnız 2. bölümden sonra; kapakta reklam yok.
- `paylasim-1080x1350.png`: aynı kapağın sosyal medya için dikey görseli.

## Renkler
- Gar siyahı `#14110E` / `#0C0A08` / `#1D1915`, demir `#2B251F`, pano sarısı `#FFC727`, lamba kırmızısı `#E63323`, krem `#F3EBDD`, soluk yazı `#BDB2A0`, saat çerçevesi altını `#D4A25A`.
- Gazete: kâğıt `#EDE3CD`, mürekkep `#17120E`, baskı kırmızısı `#A81C0D`, mühür sarısı `#F2C230`.
- Hat renkleri: sarı, bakır kahve `#C08A4E`, yeşil `#4FB06B`, pembe `#E86AAE`, kırmızı `#F2503E`, açık gri `#D2CABC`.
- **Sarı-lacivert kontrolü:** üç dosyadaki bütün renk kodları makineyle tarandı; mavi ya da lacivert tonlu tek bir renk yok. Sarının yanında yalnız siyah, kırmızı ve krem var.

## Yazı tipleri
Barlow Condensed (pano ve başlıklar) + Literata (okuma yazısı, sitenin bugünkü yazı tipi); Arapçada Noto Naskh Arabic. İki aile + Arapça ailesi. Not: konseptteki "Barlow" okuma yazısı yerine önceki tasarımcı sitenin kendi Literata'sını kullanmış; uzun okumada daha rahat olduğu için öyle bırakıldı, isterseniz Barlow'a çevrilir.

## Dil ve tema
- Ana sayfada dil düğmesi Türkçe, Arapça (sağdan sola), İngilizce ve Almanca arasında çalışıyor; içerik sitenin çeviri dosyalarından geliyor.
- Açık ve koyu tema iki sayfada da çalışıyor (panolar iki temada da koyu kalır, gar panosu gibi).
- Günün Nüshası şimdilik yalnız Türkçe (aşağıda "Eksikler").

## Bu turda düzeltilenler
1. Paylaşım görselinde kırmızı damga alt başlığın, sarı mühür de "zamanname.com" yazısının üstüne biniyordu. Düzeltildi; manşet uzunsa kendiliğinden küçülüyor, damga ve mühür hiçbir yazıya değmiyor.
2. "Sıradaki seferler"de bazı varış adları (Pearl Harbor, Stockholm, St. John's) küçük ve beyaz, diğerleri büyük ve sarı çıkıyordu. Hepsi aynı görünüme getirildi.
3. Geniş ekranda hat haritasının son durağındaki "Zaman Garı" yazısı sağ kenarda kesiliyordu. Harita geniş ekranda artık tam sığıyor.

## Denetim sonucu
- Playwright ile otomatik denetim: 13 sayfa durumu (Türkçe, Arapça, İngilizce, Almanca, açık tema, cevaplanmış soru, arama, yıla göre sıralama, boş liste; nüshada koyu, açık, cevaplanmış test) × 6 genişlik (320, 360, 390, 768, 1024, 1440) = 78 kontrol.
- Sonuç: üst üste binen yazı 0, yazı-çizim çakışması 0, yana taşma 0, kesilen yazı 0, 44 pikselden küçük dokunma hedefi 0, kontrast hatası 0 (en düşük oran 4,58; sınır 4,5).
- Bütün ekran görüntülerine ayrıca gözle bakıldı; yukarıdaki üç hata böyle bulundu (otomatik denetim paylaşım görselini ve kaydırılan alanları kapsamıyordu).

## Eksikler ve bilmeniz gerekenler
- Günün Nüshası'nda dil düğmesi yok; sayfa yalnız Türkçe. Arapça nüsha ayrı bir küçük iş.
- Hikâye bağlantıları prototipte gerçek hikâye sayfalarını açmaz; yalnız günün seferi nusha.html'e gider.
- Seri sayısı (5 gün), "okundu / kaçırdın" işaretleri ve 2 bilet örnek veridir.
- Ekran görüntülerinde yazı tipleri yerel kopyadan verildi (bu ortam Google Fonts'a erişemiyor); dosyalarda Google Fonts bağlantısı duruyor. Gerçek sitede yazı tipleri bugünkü gibi sitenin içine gömülmeli.
- Mobil ekran görüntüleri 2 kat keskinlikte kaydedildi (390 genişlik = 780 piksel).

## Siteye uygulama büyüklüğü
- **Ana sayfa: orta.** Çizim gerektirmez, veri sitede zaten var. Asıl iş: günün seferini ve yaklaşan yıl dönümlerini her gün seçen kural, sefer kartı/okundu bilgisinin okurun cihazında saklanması, dört dilde test.
- **Günün Nüshası: orta.** Mevcut hikâye sayfasının üstüne kapak eklenir; çizim filtresi hazır. Paylaşım görselinin her gün otomatik üretilmesi ayrı bir adım.

## Riskler
- Yıl dönümü olmayan günlerde günün seferini seçme kuralı gerekir.
- Ana sayfa telefonda uzun (yaklaşık 11 ekran); arşiv en altta kalıyor, üstteki "Bölümler" menüsü kısa yol.
- Hat haritası telefonda yana kaydırılıyor; fark edilmesi için üçüncü durak bilerek yarım görünüyor.
- Gazete filtresi bazı sahne çizimlerinde fazla koyu ya da fazla boş çıkabilir; yayından önce bütün hikâyelerde gözle taranmalı.
- Reklam yalnız hikâye sayfasında ve bir tane; gelir için ikinci yer istenirse okuma akışını bozmayacak nokta ayrıca denenmeli.

## Dosyalar
`index.html`, `nusha.html`, `paylasim-1080x1350.png`, `ana-mobil-390-ilk.png`, `ana-mobil-390-tam.png`, `ana-masa-1440-tam.png`, `ana-mobil-390-acik-tam.png`, `ana-mobil-ar-tam.png`, `nusha-mobil-390-tam.png`, `nusha-masa-1440-tam.png`; üretim ve denetim araçları `_arac/` klasöründe (`build.py`, `denetim.py`, `cek.py`).
