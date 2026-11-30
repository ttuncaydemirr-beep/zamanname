# Rapor — code-1: Otomatik yayın (Actions) + Hız ve SEO

Tarih: 30 Kasım 2026 · Hazırlayan: Claude Code (zamanlanmış görev) · `main` ve `yayin` dallarına hiçbir şey gönderilmedi.

İki dal hazır, ikisi de birleştirilmeyi bekliyor:

| Dal | Ne yapıyor | Durum |
|---|---|---|
| `otomatik-yayin` | GitHub her değişiklikte siteyi kendisi derleyip denetliyor; `main`'e gelen değişiklikte siteyi kendisi yayınlıyor | Denetimler GitHub'da **yeşil** geçti |
| `hiz-seo` | Sayfalar daha hızlı açılıyor, okurken sayfa artık "zıplamıyor", paylaşım görselleri küçüldü, Google için ek bilgiler eklendi | 96 tasarım kontrolü 0 hata, çeviri denetimi temiz |

Bu dosya iki dalda da birebir aynı (birleştirirken çakışma çıkmasın diye).

---

## İŞ 1 — `otomatik-yayin`: GitHub Actions

### Ne yapıldı (sade anlatım)
Şimdiye kadar site elle derlenip `yayin` dalına elle kopyalanıyordu. Artık GitHub'ın kendi bilgisayarı bunu yapıyor:

1. **Her push ve her PR'da** (hangi dal olursa olsun, `yayin` ve `insta` hariç):
   - Python + Playwright + Chromium kurulur,
   - `build.py` ve `build_site.py` çalışır (dist/ oluşur),
   - üç dilde çeviri denetimi yapılır (Kırkpınar ve Jesse Owens'taki bilinen 3 yanlış alarm hariç; başka tek bir uyarı bile varsa kırmızıya döner),
   - yerel sunucu açılıp **96 tasarım kontrolü** çalışır (1 tane bile kalırsa kırmızı).
2. **Yalnızca `main`'e push'ta** (veya `v` ile başlayan bir etiket gelince) ve yukarıdakilerin hepsi geçerse: dist/ içeriği `yayin` dalına gönderilir. Geçmiş silinmez (force-orphan yok), her yayın `yayin` dalında yeni bir kayıt olur; CNAME ve .nojekyll korunur.
3. **Elle çalıştırma**: Actions sekmesinde "Run workflow" düğmesi. "dry_run" kutusu varsayılan olarak işaretli: bu durumda hiçbir şey yayınlanmaz, derlenen dist/ indirilebilir dosya (artefakt) olarak 14 gün saklanır. Kutunun işaretini kaldırıp `main` seçerseniz gerçek yayın yapar.

Dosyalar: `.github/workflows/derle-denetle-yayinla.yml`, `kontrol/ci/ceviri_ci.py` (bilinen yanlış alarmları ayıklayan çeviri denetimi), `kontrol/ci/tasma_teshis.py` (taşma olursa hangi öğenin taştığını yazan yardımcı).

Paylaşım görselleri GitHub'da önbelleğe alınıyor; bir çalışma yaklaşık **2–3 dakika** sürüyor (görseller değiştiğinde birkaç dakika daha).

### Test sonuçları (GitHub'da gerçekten çalıştı)
| Çalışma | Sonuç | Not |
|---|---|---|
| [46389124652](https://github.com/ttuncaydemirr-beep/zamanname/actions/runs/46389124652) | ✗ kırmızı | 96 kontrolden 4'ü kaldı → aşağıdaki "reklam taşması" bulgusu. Tam da olması gerektiği gibi yakaladı. |
| [46390748667](https://github.com/ttuncaydemirr-beep/zamanname/actions/runs/46390748667) | ✓ yeşil | Reklam ağı engellenerek (96 kontrol bu ortam için yazılmıştı) |
| [46394891763](https://github.com/ttuncaydemirr-beep/zamanname/actions/runs/46394891763) | ✓ yeşil | Son push: derleme, çeviri (0 gerçek uyarı), 96/96 kontrol; yayın adımı doğru şekilde **atlandı** (dal main değil) |
| [46394903792](https://github.com/ttuncaydemirr-beep/zamanname/actions/runs/46394903792) | ✓ yeşil | **Elle deneme (dry_run)**: dist/ artefakt olarak yüklendi (34 MB, 14 gün), yayın adımı atlandı |

Yayın adımının kendisi `main`'e girmeden denenemez; bu yüzden dry_run yolu test edildi. Yayın, yaygın ve güvenilir `peaceiris/actions-gh-pages@v4` eylemiyle yapılıyor.

### Sizin yapmanız gerekenler
1. Birleştirme sonrası **`yayin` dalına artık elle göndermeyin**; `main`'e gelen her değişiklik otomatik yayınlanır.
2. Yayın adımı "403 / permission denied" hatası verirse: [Settings → Actions → General](https://github.com/ttuncaydemirr-beep/zamanname/settings/actions) sayfasında en alttaki **Workflow permissions** bölümünde **"Read and write permissions"** seçip Save'e basın. (İş akışı kendi iznini kendisi istiyor; çoğu depoda bu ayar gerekmez, ama kısıtlıysa gerekir.)
3. [Settings → Pages](https://github.com/ttuncaydemirr-beep/zamanname/settings/pages) ayarı **"Deploy from a branch → yayin → / (root)"** olarak kalmalı (şu an öyle; değiştirmeyin).
4. Elle yayın/deneme: [Actions → Derle, denetle, yayınla](https://github.com/ttuncaydemirr-beep/zamanname/actions/workflows/derle-denetle-yayinla.yml) → "Run workflow".
5. Etiket (tag) buradan gönderilemiyordu. Sürüm etiketi isterseniz [Releases → yeni sürüm](https://github.com/ttuncaydemirr-beep/zamanname/releases/new) sayfasından `v12.1` gibi bir etiket oluşturun; bu da yayını tetikler. Tetiklemezse 4. maddedeki düğme her zaman çalışır.

### Bulgu: Arapça hikâyelerde reklam telefonu yana taşırıyor (gerçek kullanıcıyı etkiler)
İlk GitHub çalışmasında gerçek AdSense reklamı yüklendi ve `/ar/h/istanbulun-fethi-1453/` sayfası 360 ve 390 px genişlikte **12 px yana taştı** (sayfa yatay kayıyor). Sebep: tam genişlik reklam (`full-width-responsive`) sağdan sola (Arapça) sayfada kendini 12 px yanlış konumluyor. Türkçe sayfada yok. Reklam her seferinde dolmadığı için ara sıra görülür.
**Reklam koduna dokunmadım** (kural). Karar sizde; seçenekler: Arapça sayfalarda reklam biriminde `data-full-width-responsive="false"` kullanmak ya da reklam kutusuna `max-width:100%` sarmalayıcı vermek. İş akışı her çalışmada bunu "uyarı" olarak raporlamaya devam ediyor (başarısız saymıyor), 96 kontrol ise reklam ağı kapalıyken yapılıyor ki sonuç her seferinde aynı olsun.

---

## İŞ 2 — `hiz-seo`: hız ve SEO

### Nasıl ölçüldü
- Lighthouse 12.8 (mobil profil), GitHub Pages gibi sıkıştırmalı (gzip) yerel sunucu, her sayfa **3 kez**, ortanca değer. Reklam ağı engellendi (sadece sitenin kendi hızı).
- Ek olarak kendi kayma (CLS) ölçümüm: 4 kat yavaş işlemci + yavaş 4G.
- Betikler depoda: `kontrol/hiz/` (lighthouse.sh, lh_tablo.py, gzsunucu.py, cls_olc.py, baslik_tasma.py).

### Önce / sonra — Lighthouse mobil
| Sayfa | Performans | İlk görüntü (FCP) | En büyük öğe (LCP) | Kayma (CLS) | Engelleme (TBT) | Toplam aktarım |
|---|---|---|---|---|---|---|
| `/` | 86 → **87** | 2,12 → **1,51 sn** | 2,89 → **2,76 sn** | 0,005 → 0,008 | 339 → 362 ms | 394 → **336 KB** |
| `/h/istanbulun-fethi-1453/` | 90 → **97** | 2,11 → **1,50 sn** | 3,08 → **2,55 sn** | 0,092 → **0,010** | 4 → 10 ms | 387 → **329 KB** |
| `/ar/` | 88 → 84 | 1,51 → 1,66 sn | 2,68 → 2,76 sn | 0,002 → 0,003 | 348 → 442 ms | 357 → 354 KB |
| `/de/h/istanbulun-fethi-1453/` | 92 → **98** | 2,10 → **1,51 sn** | 2,70 → **2,26 sn** | 0,102 → **0,001** | 0 → 10 ms | 393 → **335 KB** |

SEO 100, En iyi uygulamalar 100, Erişilebilirlik 98 — dört sayfada da önce ve sonra aynı.
`/ar/` için 4'er ek ölçüm yaptım: önce 82–87, sonra 78–88 puan; fark ölçüm oynaklığı, gerçek bir değişiklik yok (Arapça ana sayfaya bu dalda dokunan bir şey yok).

### Önce / sonra — sayfa kayması (yavaş telefon benzetimi)
| Sayfa | Önce | Sonra |
|---|---|---|
| Türkçe hikâye | 0,100 | **0,015** |
| Almanca hikâye | 0,111 | **0,006** |
| Hikâye, siteye geri dönen okur | 0,100 | **0,015** |
| Ana sayfa (tr / ar) | 0,015 / 0,004 | 0,013 / 0,006 |

(Google 0,1 üstünü "kötü" sayıyor; hikâye sayfaları sınırdaydı.)

### Önce / sonra — dist boyutu
| | Önce | Sonra |
|---|---|---|
| dist/ toplam | 54,1 MB (1323 dosya) | **52,1 MB** (1323 dosya) |
| Paylaşım görselleri (428 PNG) | 21,4 MB | **19,3 MB** (−%10, piksel piksel aynı) |
| Simgeler (statik/*.png) | 491 KB | **441 KB** (piksel piksel aynı) |
| En büyük dosyalar | arama dizinleri `ara-ar/de/tr/en.json` (742/505/497/409 KB) | aynı — yalnızca arama açılınca iniyor, sayfa açılışını etkilemiyor |

### Ne değişti (içerik ve görünüm aynı)
1. **"Dinle" düğmesi artık sayfayı aşağı itmiyor.** Eskiden düğme sayfa açıldıktan sonra JS ile ekleniyordu; telefonda araç çubuğu ikinci satıra geçip başlığı, resmi ve metni 46 px aşağı kaydırıyordu (hikâye sayfalarındaki CLS'nin neredeyse tamamı). Şimdi düğmenin yeri baştan ayrılıyor (görünmez), tarayıcı sesli okumayı destekliyorsa görünür oluyor; desteklemiyorsa tamamen gizleniyor. Son görünüm öncekiyle birebir aynı. Sesli okuma düğmesinin davranışı (tıklama, durdur) önceki sürümle karşılaştırılarak test edildi.
2. **app.js `defer` ile yükleniyor** → sayfa, JS'in inmesini beklemeden çiziliyor (ilk görüntü ~0,6 sn erken). Hikâyeler zaten HTML'de hazır olduğu için görünüm değişmiyor; geri dönen okurda ek kayma olmadığını ayrıca ölçtüm.
3. **Türkçe/İngilizce/Almanca sayfalar artık 56 KB'lık Arapça yazı tipini boşuna indirmiyor.** Sebep dil seçicideki "العربية" yazısıydı. Seçili dil zaten Latin harfli göründüğü için kapalı seçici aynı; tek fark: açılır listede "العربية" kelimesi cihazın kendi Arapça yazı tipiyle görünür. Arapça sayfalar hiç değişmedi.
4. **Paylaşım (OG) görselleri ve simgeler kayıpsız küçültüldü** (oxipng). PNG olarak kaldı (Facebook, WhatsApp, X, LinkedIn uyumu korunuyor); JPEG ve WebP'yi de denedim: JPEG daha büyük çıktı, WebP bazı ağlarda sorunlu — o yüzden PNG'de kaldım. `pyoxipng` kurulu değilse derleme yine çalışır, sadece bu adım atlanır (Actions'ta kuruluyor).
5. **Google için ek bilgiler:** ana sayfalara "Zamanname" kuruluşu + logo (Organization/logo) eklendi; hikâyelerde yazar bu kuruluşa bağlandı; tüm sayfalara `og:image:type` eklendi.
6. Değişmeyenler: önbellek dostu dosya adları (`app.<özet>.js` vb.) aynen duruyor; sayfalarda `<img>` yok (çizimler satır içi SVG), dolayısıyla width/height/lazy-load eklenecek bir şey yok; `font-display: swap` zaten vardı.

### SEO kontrolü (Google Rich Results kurallarına göre)
- **Article**: headline, image (1200×630), datePublished, dateModified, author (ad + adres), publisher — zorunlu/önerilen alanlar tam. **BreadcrumbList**, **WebSite** var; şimdi **Organization + logo** da var.
- **hreflang**: tr/en/de/ar + x-default, her sayfada karşılıklı; **canonical** her sayfada; **sitemap.xml** 440 adres, hreflang bağlantılarıyla; **robots.txt** tüm siteye izin + sitemap adresi; 404 sayfası `noindex`. Eksik bulmadım.
- Birleştirip yayınladıktan sonra şu iki araçla bakmanızı öneririm: [Google Rich Results testi](https://search.google.com/test/rich-results?url=https%3A%2F%2Fzamanname.com%2Fh%2Fistanbulun-fethi-1453%2F) ve [Facebook paylaşım hata ayıklayıcı](https://developers.facebook.com/tools/debug/?q=https%3A%2F%2Fzamanname.com%2Fh%2Fistanbulun-fethi-1453%2F).

### Testler (`hiz-seo`)
- 96 tasarım kontrolü: **0 kaldı**.
- Çeviri denetimi: en/de/ar **0 gerçek uyarı** (yalnızca bilinen 3 yanlış alarm).
- Başlık çubuğu: 8 sayfa (4 dil × ana sayfa + hikâye) × 90 genişlik (**300–1920 px**) = 720 ölçüm, **0 taşma/çakışma** (öncesi de 0).
- Sesli okuma: JS açık/kapalı, sesli okumayı desteklemeyen tarayıcı — üç durumda da doğru davranıyor.
- Bu dalda Actions dosyası yok (dal `main`'den açıldı); iki dal birleşince bu değişiklikler de her push'ta otomatik denetlenecek.

### Dokunmadığım ama bilmeniz gereken küçük şeyler
- Ana sayfada reklam birimi yok ama AdSense yükleyici betiği ana sayfada da yükleniyor. AdSense panelinde "Otomatik reklamlar" açılırsa ana sayfada reklam çıkabilir (kural: ana sayfada reklam yok). Panelde otomatik reklamların kapalı olduğunu kontrol edin ya da yükleyiciyi ana sayfadan kaldırma kararı verin.
- Çok dar telefonlarda (300–320 px) sesli okuma **çalarken** ("Duraklat"/"Devam et" + Durdur düğmesi) okuma araç çubuğu 3–15 px yana taşabiliyor. Bu dal öncesinde de böyleydi; değiştirmedim.
- ← → okları kullanılan yazı tipinde yok, cihazın yazı tipiyle çiziliyor (cihaza göre çok küçük farklar olabilir).

---

## Riskler
- **İlk otomatik yayın**: dist/ artık GitHub'ın bilgisayarında derleniyor. Yazı tipleri siteye gömülü olduğu için görünüm aynı; paylaşım görselleri piksel düzeyinde çok küçük farklarla yeniden çizilebilir. Sitemap tarihleri tam git geçmişinden okunuyor (ayarlandı).
- **Denetim kırmızıysa yayın olmaz** — bu bilerek böyle. Acil durumda elle yayın yolu hâlâ çalışır.
- `defer` ve "Dinle" yer tutucusu ölçümle doğrulandı; yine de birleştirmeden sonra bir telefonda bir hikâye açıp "Dinle"ye basmanızı öneririm.

## Geri alma
- **Otomatik yayını durdurmak**: [iş akışı sayfasında](https://github.com/ttuncaydemirr-beep/zamanname/actions/workflows/derle-denetle-yayinla.yml) sağ üstteki "…" → **Disable workflow**. Ya da `.github/workflows/derle-denetle-yayinla.yml` dosyasını silin. Eski elle yayın yöntemi aynen çalışır.
- **Kötü bir yayını geri almak**: `yayin` dalının geçmişi korunuyor; bir önceki kayda dönmek için `yayin` dalında `git revert` yeterli (proje yöneticisi Claude yapabilir).
- **Hız/SEO değişikliklerini geri almak**: `hiz-seo` birleştirmesini `git revert` ile geri almak; sonraki `main` push'u eski hali yayınlar.

## Birleştirme önerisi
Önce `otomatik-yayin`'i `main`'e birleştirin (ilk otomatik yayını, sitenin bugünkü haliyle yapar — güvenli bir deneme olur), sonra `hiz-seo`'yu. İki dalın ortak dosyası yalnızca bu rapor; içerikleri aynı olduğu için çakışma çıkmaz.
