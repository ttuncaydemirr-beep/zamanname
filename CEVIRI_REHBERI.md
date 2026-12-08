# Çeviri rehberi: "Zamanname"

> Yollar depo köküne göredir (sohbette depo: `/home/claude/zamanname`).

Görevin, sana verilen hikâyeleri Türkçeden hedef dile çevirmek. Hedef dil İngilizce (en), Almanca (de) ya da Arapça (ar) olacak. Hikâyelerin olguları editörler tarafından doğrulandı. Görevin çevirmek; içerik eklemek, çıkarmak ya da "düzeltmek" değil.

## Temel ilkeler
- **Sadakat:** Bütün olgular, tarihler, sayılar, isimler ve çekinceler aynen kalır. Kaynaklarda "rivayete göre", "tahminlere göre", "tartışmalı" gibi ifadeler var; bunlar çeviride de yer almalı.
- **Doğallık:** Kelimesi kelimesine çeviri yapma. Hedef dilde iyi yazılmış popüler tarih anlatısı gibi aksın. Sahneli açılışların atmosferini koru.
- **Rakamlar:** Her dilde Batı rakamlarıyla yaz (0–9); Arapça da dahil.
  - Yıllar ve tarihler hedef dilin biçimine uyar: "26 August 1071", "26. August 1071", "26 أغسطس 1071".
  - MÖ İngilizcede "BC", Almancada "v. Chr.", Arapçada "ق.م" olur.
  - Ondalık ve binlik ayırıcıları hedef dile uyarla: İngilizcede 10,000, Almancada 10.000.
- **Özel adlar:** Hedef dilde yerleşik adı kullan.
  - İngilizce örnekler: İstanbul→Istanbul, Selanik→Thessaloniki (ilk geçtiği yerde "Salonica" da eklenebilir), Malazgirt→Manzikert, Kanuni Sultan Süleyman→Suleiman the Magnificent.
  - Almanca örnek: Selanik→Thessaloniki.
  - Arapça örnekler: إسطنبول، أتاتورك، سليمان القانوني.
  - Yerleşik bir karşılığı olmayan Türkçe adları koru, gerekirse kısa bir açıklama ekle.
- **Alıntılar:** Belgelenmiş sözlerin bilinen bir karşılığı varsa onu kullan. Bunlar Nutuk'un yerleşik çevirileri, Gettysburg konuşmasının İngilizce aslı ya da Eisenhower'ın notunun İngilizce aslı olabilir. Böyle bir karşılık yoksa anlamı sadakatle çevir. `alinti.kaynak` alanındaki eser adını koru, açıklamaları çevir.
- **Terimler:** Osmanlı ve Türk kurumlarına ait terimleri ilk geçtikleri yerde kısaca açıkla. Örnek: "Grand National Assembly (TBMM)".
- **Ton:**
  - Almancada okura hitap gerekiyorsa "du" kullan; anlatıda genellikle hitap yoktur.
  - Arapçada fasih ve sade bir Modern Standart Arapça kullan.
- **Kaynaklar:** `kaynaklar` alanındaki eser adlarını değiştirme, olduğu gibi kopyala. Yalnızca parantez içindeki Türkçe açıklamaları çevir.

## Çıktı biçimi
Her bölüm için bir çeviri dosyası yaz: `data/ceviri/<dil>/<bölüm>.json` (ör. `data/ceviri/en/liderler.json`). Bölümün hikâyeleri `data/<bölüm>.json` dosyasında, testleri `data/test/testler.json` içinde (anahtar = hikâye id). Bir hikâye zaten `data/ceviri/<dil>/hepsi.json` içinde varsa yeniden çevirme.

```json
{
  "<hikâye id'si, kaynaktakiyle birebir>": {
    "baslik": "...", "altBaslik": "...", "ozet": "...", "yer": "...", "yilEtiketi": "...",
    "bolumler": [ {"baslik": "...", "metin": "..."} ],
    "alinti": {"metin": "...", "kaynak": "..."} veya null,
    "kronoloji": [ {"tarih": "...", "olay": "..."} ],
    "biliyorMuydun": ["..."],
    "kaynaklar": ["..."],
    "test": [ {"soru": "...", "secenekler": ["...","...","...","..."], "aciklama": "..."} ]
  }
}
```

Uyulacak kurallar:
- `bolumler`, `kronoloji`, `biliyorMuydun` ve `test` dizilerinde öğe sayısı ve sıra kaynakla birebir aynı olmalı.
- Paragrafları kaynakta olduğu gibi `\n\n` ile ayır.
- `test` alanı, `data/test/testler.json` dosyasında o hikâyenin sorularının çevirisidir. Seçenekleri yeniden sıralama; `dogru` alanını yazma, kaynaktaki geçerli kalır.
- `yil`, `donem`, `sahne`, `id` gibi alanları yazma; bunlar kaynaktan alınır.

## Çalışma yöntemi
- Hikâyeleri tek tek çevir. Her hikâyeden sonra dosyayı diske kaydet; böylece kesinti olursa ilerleme kaybolmaz. Yöntem: dosyayı oku, yeni hikâyeyi ekle, yaz.
- Geçici dosyaların için yalnızca sana verilen kendi scratchpad klasörünü kullan.
- Her hikâyeden sonra denetçiyi çalıştır ve uyarıları düzelt:
  `python3 ceviri_denetle.py <dil> <bölüm>` (depo kökünden). Yeni tek hikâye çevirisinde ise depoya yazmadan `python3 araclar/yazim/ceviri_kontrol.py <dil> ceviri_<dil>.json` ile denetle, sonra `python3 araclar/hikaye_ekle.py <klasör>` ile ekle (bkz. araclar/yazim/CEVIRI_GOREV.md)
  Denetçi yapıyı ve sayıları kontrol eder: kaynaktaki her yıl ve sayı çeviride de bulunmalı.
- Sonunda kısa bir rapor ver: kaç hikâye çevirdin, çeviride zorlandığın terimler ve emin olmadığın yerler.

## seoBaslik (isteğe bağlı)
Türkçe hikâyede `seoBaslik` varsa çeviride de o dilde aranan yerleşik konu adıyla yazılır (ör. EN "Fall of Constantinople 1453: Ships That Marched Overland"); kelime kelime çeviri değil.
