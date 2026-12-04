# Zamanname — çalışma kuralları

Zamanname (zamanname.com): tarihi olayları hikâye gibi anlatan, reklam gelirli, ücretsiz, 4 dilli (TR, EN, DE, AR) site.
Kullanıcı (CEO) Tuncay programcı değil: her açıklama sade Türkçe; dosya, CI çalışması ya da sayfa için her zaman doğrudan bağlantı ver.

## Her oturumun başında
1. `docs/00-DURUM.md` dosyasını oku: kurallar, teknik bilgi, yapılanlar, sıradaki işler ve açık dallar orada.
2. Yazım işlerinde ilgili rehberi oku: YAZAR_REHBERI.md, TEST_REHBERI.md, CEVIRI_REHBERI.md, ATATURK_REHBERI.md.

## Temel kurallar
- Her iş ayrı dalda yapılır: sohbet `sohbet/…`, Code `claude/…`. Dalı açan taraf birleştirir.
- Ana dala (main) yalnız kullanıcı o dal için açıkça "birleştir" ya da "ana dala al" dediğinde alınır. "onaylıyorum" ya da "başla" yalnız işe başlama onayıdır.
- Main'e her push siteyi yayınlar; her yayın bir sürüm adı alır (v14.x) ve bu ad birleştirme mesajına yazılır.
- Denenmeyen iş çalışıyor sayılmaz: derleme, `kontrol/tasarim/dogrula.py` ve `kontrol/ci/ceviri_ci.py` geçmeden teslim yok.
- İçerik sınırları (din, siyaset, reklam yerleri, renkler) için 00-DURUM.md'deki "Sabit kurallar" bölümüne uy.

## Sohbet devri kuralı
Ekip Yapısı belgesinde tanımlandı (CEO onayı, 3 Aralık 2026): https://claude.ai/artifact/B8P7njW81mZjt3oxEkZtTK
- **Ne zaman:** büyük bir sürüm ya da iş bittiğinde, sohbet veya oturum çok uzadığında, en geç ayda bir. Genel Müdür (Code oturumunda Code) kullanıcıya haber verir.
- **Devir notu:** `docs/00-DURUM.md` güncellenir: ne bitti, ne açık, sıradaki adım, açık dallar. Yarım kalan iş, açık dal ya da onay bekleyen birleştirme varsa açıkça yazılır.
- **Açılış mesajı:** kullanıcıya yapıştırmaya hazır tek satırlık bir mesaj verilir.
  - Sohbet için: `Zamanname, docs/00-DURUM.md'yi oku ve devam et.`
  - Code için: `docs/00-DURUM.md'yi ve CLAUDE.md'yi oku, kaldığın yerden devam et.`
- Eski sohbet silinmez, arşiv olarak kalır.
