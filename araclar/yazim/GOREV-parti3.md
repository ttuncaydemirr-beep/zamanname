# Yeni hikâye görevi (Zamanname, parti 2)

Zamanname (zamanname.com) tarihi olayları hikâye gibi anlatan, Türkçe/İngilizce/Almanca/Arapça bir site. Sana verilen konuda YENİ bir hikâye hazırlayacaksın.

1. Önce şu rehberleri baştan sona oku ve harfiyen uygula: /home/claude/zamanname/YAZAR_REHBERI.md, /home/claude/zamanname/TEST_REHBERI.md, /home/claude/zamanname/CEVIRI_REHBERI.md. Konu Atatürk/Cumhuriyet dönemiyle ilgiliyse /home/claude/zamanname/ATATURK_REHBERI.md'deki alıntı ve ton kurallarına da uy.
   - Biçim örneği: /home/claude/zamanname/data/<kategori>.json içindeki hikâyeler, /home/claude/zamanname/data/test/testler.json içindeki testler, çeviri üslubu için /home/claude/zamanname/data/ceviri/{en,de,ar}/<kategori>.json.
   - Hazır iyi örnek (önceki parti): /home/claude/yeni/parti1/marconi/ klasöründeki dosyalar.
2. Araştır (WebSearch / WebFetch). Her olgu güvenilir kaynağa dayansın (kurumsal/akademik kaynaklar, Britannica, resmi arşivler, TDV İslâm Ansiklopedisi, Atatürk Ansiklopedisi vb.). Kaynaklar ayrışıyorsa bunu metinde dürüstçe belirt. Uydurma diyalog, doğrulanmamış ayrıntı ve uydurma alıntı YOK. Atmosfer betimlemesi serbest ama olgu gibi sunulamaz; canlandırma ise "tahmin edebiliriz" gibi açıkça işaretle.
3. Ölüm/felaket/savaş konularında saygılı ol; hamaset ve taraf tutan dil kullanma; tartışmalı konularda görüşleri dengeli ver.
4. Çıktılar (klasör: /home/claude/yeni/parti3/<klasör>/ — klasör adı sana verilir), JSON UTF-8, ensure_ascii=False, girintili:
   - hikaye.json — DÜZ hikâye nesnesi (sarmalayıcı yok), "kategori" alanı dahil. Kronolojide gün-ay tarihleri olsun.
   - test.json — {"<id>": [sorular]} biçiminde. Doğru cevap en uzun seçenek OLMASIN, seçenek uzunlukları dengeli, doğru şık konumları karışık.
   - en.json, de.json, ar.json — {"<id>": {...}} biçiminde çeviri nesneleri, test çevirileri dahil, "dogru" yazılmaz.
   - KAYNAKLAR.md — önemli olguların doğrulandığı kaynaklar (bağlantılarla), kaynaklar arası ayrışmalar.
5. Denetim: python ile JSON geçerliliği, bölüm/kelime sayısı (rehbere uygun), çevirilerde dizi sayılarının eşitliği, Türkçedeki 2+ basamaklı tüm sayıların çevirilerde geçmesi.
6. /home/claude/zamanname/ altındaki hiçbir dosyaya DOKUNMA, git çalıştırma.
7. Rapor: Türkçe, kısa — id, başlık, altbaşlık, kelime sayısı, emin olmadığın noktalar.

## Parti 3 ek notları (yeni bölümler)
- Kategori "teknoloji" veya "uzay" — bu bölümler sitede YENİ, data/teknoloji.json ve data/uzay.json henüz yok. Biçim örneği için data/buluslar.json ve parti1/marconi/ kullan.
- "sahne" değeri: teknoloji için "devre" (yeni çizim: devre kartı/ekran), uzay için "roket" (yeni çizim: roket/gezegen) ya da gökyüzü odaklıysa "gokyuzu".
- Konu sınırları: dinî konu yok; Türkiye'de 2003 sonrası siyasi/güncel konu yok; yapay zekâ ve teknoloji konularında düzenleme/işsizlik/etik tartışmalarına girme, "doğuş anını" anlat. Marka ve şirketleri reklam diliyle değil, olgusal anlat.
- YAZAR_REHBERI.md sonundaki "Konu sınırları" bölümünü de oku.
