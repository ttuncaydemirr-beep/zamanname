# Zamanname Instagram düzeni

- Hesap: @zamanname.com.tr, Metricool marka id 8302768, saat dilimi Europe/Istanbul.
- Her gün 19:00'da 1 paylaşım, autoPublish açık, instagramData.isAiGenerated = true.
- Türler: "bugun" (sitedeki tarihli olayın yıl dönümü), "dyk" (biliyorMuydun bilgisi), "soru" (testten bir soru; doğru cevap firstCommentText'te).
- Yıl dönümü olmayan günlerde dyk ve soru dönüşümlü.
- Görseller: 1080x1350, `araclar/kart_uret.py <spec.json>` ile sitenin kendi sahne çiziminden üretilir.
  Site dosyası olarak `main` dalındaki projeyle `python3 build.py` çalıştırılıp üretilen index.html kullanılır (betikteki SITE yolu).
- Görseller bu dalda `<YYYY-MM>/` klasörüne konur; Metricool'a
  `https://raw.githubusercontent.com/ttuncaydemirr-beep/zamanname/insta/<YYYY-MM>/<dosya>` adresiyle verilir.
- Kullanılan hikâyeler `plan/kullanilan.json` içinde; tekrar etme.
- Felaket ve ölüm içeren yıl dönümlerinde "…" gibi hafif ifadeler kullanma, saygılı bir anma cümlesi ekle.
- Sarı ile lacivert asla yan yana kullanılmaz.

## Amblem (30 Kasım 2026)
- Tüm kartların altında, "Zamanname" yazısının yanında profil fotoğrafıyla aynı amblem (`araclar/amblem.png`) bulunur. Kart üreticileri bu dosyayı kendi klasörlerinden okur; silme.
- Üreticiler her kartta yazı/amblem çakışmasını ölçer; çıktıda "ÇAKIŞMA" satırı görürsen metni kısaltıp o kartı yeniden üret. Çakışmalı kart asla zamanlanmaz.

## Ocak 2027 Story planı (CEO onayı 24 Aralık 2026)
- 18 Story: Pzt, Çrş, Cum, Cmt 19:00; dosyalar `2027-01/story/<tarih>-19.png`, içerik `plan/2027-01-story.json`. 2 Metricool hakkı yedekte.
- Yeni kart türü `bugun` ("Tarihte bugün · <gün>") yalnız yıl dönümü tam o gün olan Story'lerde; diğerleri `ozet`. Alt satır: "Devamı: zamanname.com · profildeki bağlantı".
- Zamanlama 1 Ocak'ta (Metricool hakkı ayın 1'inde sıfırlanır), sohbetteki hatırlatmayla.
