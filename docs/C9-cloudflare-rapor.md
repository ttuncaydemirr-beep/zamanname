# C9 — Uzun önbellek (Cloudflare) araştırma raporu

Code, 8 Aralık 2026. **Yalnız araştırma; hiçbir ayar değiştirilmedi.** Karar CEO'nun.

## 1. Sorun ve olası kazanç
- GitHub Pages her dosyaya `Cache-Control: max-age=600` (10 dakika) gönderir ve bu değiştirilemez (GitHub destek yanıtı).
- Sitemizde CSS, JS, yazı tipleri ve hikâye veri dosyalarının hepsi zaten **parmak izli** (`/assets/site.864dd4000b.css`, `/assets/app.1eb6008bb7.js`, `/assets/data/…<özet>.json`; build_site.py 319–382. satırlar). İçerik değişince adları da değişiyor; yani bu dosyalar 1 yıl önbellekte kalabilir, eski sürüm görme riski yok.
- Cloudflare (ücretsiz) önüne konursa bir "Cache Rule" ile yalnız `/assets/` için tarayıcı ve sunucu önbelleği 1 yıla çıkarılabilir. HTML sayfaları 10 dakikada kalmalı (yeni hikâyeler hemen görünsün).
- **Dürüst beklenti:** Kazanç geri dönen okurda olur (ikinci ziyarette CSS/JS/yazı tipi yeniden inmez). PageSpeed boş önbellekle ölçtüğü için **puan neredeyse değişmez**; yalnız "verimli önbellek politikası" uyarısı kalkar. Mobil LCP'nin asıl çözümü C4 (günün seferi kartı HTML'de) ve C6 (DOM), C9 değil. GitHub Pages zaten Fastly CDN'inin arkasında; ilk ziyaret hızında büyük fark beklenmez.

## 2. Ne değişir (işleyiş)
- Alan adı isimtescil'de kalır (kayıt firması değişmez, transfer yok). Yalnız **ad sunucuları (nameserver)** isimtescil'inkilerden Cloudflare'inkilere çevrilir. Bundan sonra DNS kayıtları Cloudflare panelinden yönetilir; isimtescil panelindeki DNS kayıtları **geçersiz olur**.
- Bu yüzden asıl risk: isimtescil'deki kayıtlardan biri Cloudflare'e eksik ya da yanlış kopyalanırsa o hizmet durur.

## 3. Korunması şart kayıtlar (eksiksiz kopyalanacak, hepsi "DNS only" / gri bulut)
Bu ortamdan canlı DNS'e bakılamadı (ağ kapalı). Liste depodaki belgelere (00-DURUM: ImprovMX MX+SPF, Search Console TXT, GitHub Pages) ve bu hizmetlerin standart değerlerine dayanıyor; tam değerler isimtescil panelinden doğrulanmalı. Uygulamadan önce isimtescil panelindeki **tam kayıt listesinin ekran görüntüsü** alınmalı ve Cloudflare'e satır satır karşılaştırılmalı.

| Kayıt | Ne için | Cloudflare'de |
| --- | --- | --- |
| TXT `google-site-verification=…` (kök) | Search Console alan adı doğrulaması | Aynen, DNS only (TXT zaten vekillenmez) |
| MX ×2 (ImprovMX: mx1/mx2.improvmx.com, öncelik 10/20) | iletisim@zamanname.com → Gmail yönlendirmesi | Aynen, DNS only (MX vekillenmez) |
| TXT `v=spf1 include:spf.improvmx.com ~all` | E-postanın spam sayılmaması | Aynen; **tek SPF kaydı** kalmalı |
| Varsa DKIM / DMARC TXT | E-posta güvenliği | Aynen |
| A ×4 `185.199.108–111.153` (+ varsa AAAA ×4) | Site (GitHub Pages) | Turuncu bulut (vekilli) |
| CNAME `www` → `ttuncaydemirr-beep.github.io` | www yönlendirmesi | Turuncu bulut |
| Varsa TXT `_github-pages-challenge-…` | GitHub alan adı doğrulaması | Aynen |
| Varsa CAA | Sertifika izinleri | Aynen (letsencrypt.org izinli kalmalı) |

Ek kural: Cloudflare'in **Email Routing** özelliği açılmayacak (kendi MX kayıtlarını ekler, ImprovMX ile çakışır).

## 4. Riskler
1. **E-posta kesintisi** — MX/SPF eksik kopyalanırsa iletisim@ e-postaları gelmez. Önlem: tablo + ekran görüntüsü karşılaştırması; geçişten sonra deneme e-postası.
2. **Search Console doğrulaması** — TXT eksikse doğrulama düşer (veri silinmez ama erişim kaybolur). Önlem: aynı TXT'yi aynen kopyala; geçiş sonrası Search Console'da "doğrulandı" kontrolü.
3. **HTTPS sertifikası** — GitHub Pages, sertifikasını (Let's Encrypt) yenilemek için alan adının doğrudan GitHub'ı göstermesini ister; Cloudflare vekili araya girince yenileme ileride başarısız olabilir. Önlem: Cloudflare SSL modu **Full** (Flexible ASLA: yönlendirme döngüsü). Full (strict) seçilirse GitHub sertifikasının yenilenemediği gün site açılmaz. Bu, topluluk kaynaklarında en çok şikâyet edilen nokta; kesin çözümü yok, ~3 ayda bir kontrol gerekir.
4. **DNSSEC** — isimtescil'de DNSSEC açıksa önce kapatılmalı, yoksa ad sunucusu değişince site ve e-posta tamamen erişilemez olur.
5. **Geçiş süresi** — ad sunucusu değişimi 72 saate kadar sürebilir; bu sürede iki taraftaki kayıtlar aynı olmalı.
6. **AdSense incelemesi** — inceleme sürerken DNS/HTTPS değişikliği kısa bir erişim sorunu yaratırsa ve Google o an siteyi tararsa inceleme uzayabilir. ads.txt Cloudflare'den de aynen sunulur, ama risk almaya değmez.
7. **Ölçüm** — Umami etkilenmez (çerezsiz, kendi sunucusu). Cloudflare'in kendi "Web Analytics"i açılmamalı (çift ölçüm, gizlilik metniyle çelişir).
8. **Ek bağımlılık** — site artık iki şirkete (GitHub + Cloudflare) bağlı olur; birindeki sorun siteyi etkiler.

## 5. Öneri
- **Şimdi uygulama yok.** Kazanç küçük (geri dönen okur), risk ise e-posta ve HTTPS gibi kritik yerlerde. Önce C4 ve C6 (AdSense sonrası) yapılmalı; LCP'yi asıl onlar düzeltir.
- Yeniden bakma zamanı: AdSense onayı + C4/C6 bittikten sonra, ve geri dönen okur oranı anlamlı olunca (Umami'de "tekrar gelen ziyaretçi" belirginleşince).
- O zaman uygulama sırası (CEO + Code birlikte, ~1 saat, hafta sonu sabahı): (1) isimtescil kayıt listesinin ekran görüntüsü, DNSSEC durumu; (2) Cloudflare hesabı ve alan adı ekleme, kayıt içe aktarma, §3 tablosuyla satır satır karşılaştırma, e-posta kayıtları gri bulut; (3) SSL Full, "Always Use HTTPS" açık; Cache Rule: `/assets/*` için Edge TTL ve Browser TTL 1 yıl, geri kalan her şey varsayılan; (4) isimtescil'de ad sunucularını değiştirme; (5) kontrol: site, www, HTTPS, deneme e-postası, Search Console doğrulaması, ads.txt; (6) geri dönüş planı: sorun olursa isimtescil'de ad sunucularını eski hâline almak yeter (kayıtlar orada durmaya devam eder, silinmez).

## Kaynaklar
- GitHub Pages `max-age=600` sabit: https://backiee.wasmer.app/http_webapps_stackexchange_com/questions/119286/caching-assets-in-website-served-from-github-pages
- Cloudflare tarayıcı önbellek süresi (yalnız uzatılabilir): https://developers.cloudflare.com/cache/how-to/set-browser-ttl/ · https://developers.cloudflare.com/cache/about/edge-browser-cache-ttl/ · https://developers.cloudflare.com/cache/concepts/default-cache-behavior
- Alan adı ekleme ve kayıt içe aktarma; MX/TXT vekillenmez: https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/ · https://developers.cloudflare.com/fundamentals/manage-domains/add-site/ · https://developers.cloudflare.com/dns/faq/
- GitHub Pages + Cloudflare sertifika sorunu: https://community.cloudflare.com/t/github-pages-require-disabling-cfs-http-proxy/147401 · https://github.community/t/is-there-any-way-to-configure-cloudflare-such-that-gh-pages-certificate-renewal-will-succeed/136252 · https://community.letsencrypt.org/t/fyi-for-github-pages-or-vercel-netlify-with-cloudflare/231054 · https://blog.cloudflare.com/secure-and-fast-github-pages-with-cloudflare
