# Zamanname – Çerez Onayı ve Reklam Hazırlık Planı

Hazırlanma tarihi: 29 Kasım 2026. Bu bir hukuki tavsiye değildir; teknik ve başvuru adımlarını anlatır.

## 1. Kısa sonuç

- Google'ın AdSense içindeki kendi onay aracı (AdSense panelinde "Gizlilik ve mesajlaşma" / "Privacy & messaging" menüsü, "Avrupa düzenlemeleri" mesajı) Google tarafından sertifikalı bir onay yönetim platformudur (CMP). Google'ın kendi yardım sayfası, bu mesajların yeni TCF şartına göre sertifikalı olduğunu söylüyor. Google'ın sertifikalı CMP listesinde "Google LLC" adıyla TCF CMP kimliği 300 ile yer alıyor.
- Yani AEA (Avrupa Ekonomik Alanı), Birleşik Krallık ve İsviçre trafiği için ayrıca üçüncü taraf, ücretli bir CMP almanıza gerek yok.
- Ücretsiz olup olmadığını Google'ın okuduğum sayfalarında açıkça göremedim. Bilinen bilgi ücretsiz olduğu yönünde; panelde bir ücret görürseniz bana yazın.
- Bu araç, sitede AdSense kodu çalışınca devreye girer. Şimdi sitede reklam kodu yok; bu yüzden şimdi bir şey yapmanız gerekmiyor.

## 2. Ne zaman yapılacak? (sıra)

1. Önce AdSense'e site eklenir ve site onaylanır (şimdi değil).
2. Onaydan sonra "Gizlilik ve mesajlaşma" bölümünde onay mesajı oluşturulup yayınlanır.
3. Ancak ondan sonra reklam kodu sitede açılır. Mesaj yayınlanmadan AEA/BK/İsviçre ziyaretçilerine kişiselleştirilmiş reklam gösterilemez.
4. Reklam kodu eklenmeden önce Gizlilik Politikası'ndaki "Reklamlar" bölümünün "ileride" ifadesi güncellenir.

## 3. AdSense panelinde adım adım

Adresler ve menü adları Google'ın yardım sayfalarına göre yazıldı. Panel arayüzü zamanla değişebilir; menüleri bulamazsanız ekran görüntüsünü gönderin.

1. https://adsense.google.com adresine girin ve hesabınızla oturum açın.
2. Sol menüden **Sites** (Siteler) bölümüne gidin. `zamanname.com` listede yoksa **Site ekle** ile ekleyin ve onay sürecini tamamlayın.
3. Sol menüden **Privacy & messaging** (Gizlilik ve mesajlaşma) bölümüne gidin. Menüyü göremezseniz hesabınızda henüz açılmamış olabilir; Google ile iletişime geçmeniz gerekir.
4. Sayfada **European regulations** (Avrupa düzenlemeleri) kartını bulun.
5. İlk mesajsa **Create** (Oluştur) düğmesine tıklayın. Daha önce mesaj varsa **Manage** (Yönet), sonra **Create message** (Mesaj oluştur).
6. Site seçimi bölümünde **Select sites** (Site seç) tıklayın, `zamanname.com` sitesini seçin.
7. **Add URL** ile gizlilik politikası adresini girin. Her dil için ayrı değil, tek adres istenir: `https://zamanname.com/gizlilik/`. İsterseniz **Add logo** ile logo ekleyin (zorunlu değil).
8. **Confirm** (Onayla) tıklayın.
9. Varsayılan dili **Türkçe** seçin. Ek diller olarak **İngilizce, Almanca, Arapça** ekleyin. Ziyaretçi cihazının diline göre uygun olan gösterilir.
10. **User choices** (Kullanıcı seçenekleri) bölümünde, ziyaretçiye hem "Onayla" hem "Reddet / Seçenekleri yönet" sunan ayarı seçin. Yalnızca "Onayla" olan ayarı seçmeyin.
11. **Publish** (Yayınla) tıklayın. Emin değilseniz **Save draft** (Taslak kaydet) ile kaydedin.
12. Mesaj, reklam kodu olan sayfalarda ziyaretçinin ilk ziyaretinde görünür. Reklam kodu olmayan sayfalarda (ana sayfa, test, Atatürk hikâyeleri) görünmez, çünkü o sayfalarda Google kodu yoktur.
13. AdSense'te **Sites** bölümünden `zamanname.com` için **ads.txt** durumunu kontrol edin (bölüm 5).

Not: Reklam ayarlarında "Commonly used set of ad technology providers" (yaygın reklam teknolojisi sağlayıcıları) varsayılandır; değiştirmenize gerek yok.

## 4. Consent Mode v2 – "varsayılan reddedildi" parçası (şimdilik siteye eklenmeyecek)

Önemli: Yalnızca AdSense + Google'ın kendi onay aracı kullanılırsa bu parçaya gerek olmayabilir; Google bunu kendi koduyla yönetir. Ben bu noktadan tam emin değilim. Parça şu durumlarda işe yarar: ileride Google Analytics gibi `gtag` kullanan bir araç eklenirse ya da üçüncü taraf CMP kullanılırsa. Hazır dursun diye aşağıya koydum.

Konacağı yer: her sayfanın `<head>` bölümü, **diğer tüm Google kodlarından önce**.

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'analytics_storage': 'denied',
    'wait_for_update': 500
  });
</script>
```

Bu parça dışarıdan hiçbir şey yüklemez; yalnızca "başlangıçta her şey reddedildi" der. Onay verilince güncellemeyi onay aracı yapar.

## 5. ads.txt

- Hazır dosya: `/home/claude/b-yasal/statik/ads.txt`. İçeriği Google'ın resmi biçimindedir:
  `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
- `pub-XXXXXXXXXXXXXXXX` yerine AdSense yayıncı kimliğiniz yazılacak. Kimliği AdSense panelinde **Account > Settings > Account information** altında bulursunuz (pub- ile başlayan 16 haneli sayı).
- Dosya sitenin kökünde olmalı: `https://zamanname.com/ads.txt`.
- **Zamanlama:** Google, ads.txt'yi zorunlu değil ama "şiddetle tavsiye edilir" olarak tanımlıyor. Dosya olmasa da reklamlar yayınlanır; ancak birçok alıcı yalnızca ads.txt ile doğrulanan envantere teklif verir, yani gelir düşebilir. Google'ın sayfası ads.txt'nin site onayından önce mi sonra mı konacağını açıkça söylemiyor. Sayfaya göre reklamlar, ads.txt "Authorized" (yetkili) olunca, site "Ready" (hazır) olunca ve reklamlar ayarlanınca başlıyor. Önerim: gerçek yayıncı kimliğini AdSense hesabı açılınca alıp dosyayı o zaman, reklam kodunu açmadan önce yayınlamak. **Yer tutuculu hâliyle yayınlamayın.**
- Yayınladıktan sonra AdSense **Sites** sayfasında "Check for updates" ile yeniden kontrol isteyebilirsiniz. Değişikliğin görünmesi birkaç gün, az trafikli sitelerde bir aya kadar sürebilir.

## 6. Yapılacaklar listesi (kısa)

| Sıra | İş | Kim |
|---|---|---|
| 1 | AdSense'e `zamanname.com` ekle ve onay bekle | Tuncay |
| 2 | Yayıncı kimliğini al, ads.txt'ye yaz ve köke koy | Claude (kimliği verince) |
| 3 | "Gizlilik ve mesajlaşma" bölümünde Avrupa düzenlemeleri mesajını yayınla (bölüm 3) | Tuncay (Claude adım adım yardım eder) |
| 4 | Gizlilik Politikası'nı reklam başlangıcına göre güncelle | Claude |
| 5 | Reklam kodunu yalnızca hikâye sayfalarına ekle (ana sayfa, test, Atatürk hikâyeleri hariç) | Claude (ayrı iş) |

## 7. Emin olunmayan noktalar

- Ücretsiz olup olmadığı Google sayfalarında açıkça yazmıyor.
- Panel menü adlarının Türkçe karşılıkları hesabınızın dil ayarına göre farklı görünebilir.
- Türkiye'den gelen ziyaretçiler için ayrı bir onay şartı Google'ın bu sayfalarında geçmiyor. KVKK açısından çerez onayı gerekip gerekmediğini bir uzmana danışın.

## Kaynaklar

- Google consent management requirements (AdSense/Ad Manager): https://support.google.com/adsense/answer/13554116
- How the Google CMP works: https://support.google.com/adsense/answer/16918505
- Create a European regulations message (adımlar): https://support.google.com/adsense/answer/14325056
- Certified CMPs: https://support.google.com/adsense/answer/13554020
- ads.txt (AdSense yardım): https://support.google.com/adsense/answer/12171612
- ads.txt (geliştirici sayfası): https://developers.google.com/adsense/platforms/direct/ads-txt
