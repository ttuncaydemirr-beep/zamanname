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

## İş bölümü: sohbet ve Code (CEO kararı, 8 Aralık 2026)
Zamanname iki yerden yürütülür; ikisi de Genel Müdür'e (sohbetteki Claude) bağlıdır ve aynı kurallara uyar.

| | Sohbet (claude.ai) | Code (Claude Code) |
| --- | --- | --- |
| Asıl işi | İçerik ve kararlar | Teknik altyapı |
| Örnekler | Yeni hikâye (yazar → denetçi → çevirmen hattı), eski hikâye denetimi, kapak sahneleri (Fable), kısa videolar ve sosyal medya, Umami / Search Console / AdSense değerlendirmeleri, CEO'ya rapor ve öneriler | Hız ve mobil performans, derleme (build.py, build_site.py), GitHub Actions, kontrol/ altındaki testler, 8 dil altyapısı, yeni sayfa türleri (gün sayfaları, seri sayfaları), araçların bakımı |
| Dal adı | `sohbet/…` | `claude/…` |
| Ağırlıklı dosyalar | `data/` (hikâye, test, çeviri, kaynak), site.src.html içinde yalnız `OZEL_SAHNE` girdileri, `docs/00-DURUM.md` kendi bölümü | build_site.py, build.py, `.github/`, `kontrol/`, `araclar/`, site.src.html'in geri kalanı (CSS, kabuk, uygulama kodu) |

Kurallar:
- Code'un iş listesi: `docs/CODE-ISLERI.md`. Sohbet yeni teknik iş açınca oraya yazar; Code bitirince işaretler ve raporunu oraya ekler.
- Diğer tarafın ağırlıklı dosyasına dokunmak gerekirse önce `git pull`, sonra küçük ve ayrı bir değişiklik; birleştirmede çakışma çıkarsa ikinci birleştiren iki tarafın değişikliğini de koruyarak çözer.
- Her iki taraf da işe başlamadan `git pull` yapar ve açık dallara (`git branch -r`) bakar; aynı dosyada açık bir dal varsa önce o birleştirilir.
- Main'e alma yine yalnız CEO'nun "birleştir" demesiyle; Code da birleştirmeden önce CEO'ya sade Türkçe özet, sürüm adı ve iş büyüklüğü verir.
- Code teknik işi bitirince `docs/00-DURUM.md`'ye kendi bölümünü ("Code — <tarih>") yazar; sohbet kendi bölümünü. Biri diğerinin bölümünü silmez.
- AdSense onayı gelene kadar sayfa yapısını değiştiren işler (reklam betiği, ana sayfa yapısı, büyük JS bölme) yapılmaz; Code bu işleri hazırlayıp dalda bekletebilir. (İstisna, CEO kararı 14 Aralık 2026: C11 — ana sayfa site başlığı ve JS'siz üst bölüm; AdSense betiği ana sayfadan kaldırılmaz.)

## Sohbet devri kuralı
Ekip Yapısı belgesinde tanımlandı (CEO onayı, 3 Aralık 2026): https://claude.ai/artifact/B8P7njW81mZjt3oxEkZtTK
- **Ne zaman:** büyük bir sürüm ya da iş bittiğinde, sohbet veya oturum çok uzadığında, en geç ayda bir. Genel Müdür (Code oturumunda Code) kullanıcıya haber verir.
- **Devir notu:** `docs/00-DURUM.md` güncellenir: ne bitti, ne açık, sıradaki adım, açık dallar. Yarım kalan iş, açık dal ya da onay bekleyen birleştirme varsa açıkça yazılır.
- **Açılış mesajı:** kullanıcıya yapıştırmaya hazır tek satırlık bir mesaj verilir.
  - Sohbet için: `Zamanname, docs/00-DURUM.md'yi oku ve devam et.`
  - Code için: `docs/00-DURUM.md'yi ve CLAUDE.md'yi oku, kaldığın yerden devam et.`
- Eski sohbet silinmez, arşiv olarak kalır.
