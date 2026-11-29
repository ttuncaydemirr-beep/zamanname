# "Kendini sına" test rehberi

Her hikâyenin sonunda okurun ne anladığını ölçen **3 soruluk** kısa bir test olacak.

## Temel kural
Sorular ve doğru cevaplar **yalnızca o hikâyenin JSON'undaki metne** (bolumler, kronoloji, biliyorMuydun) dayanmalı. Metinde olmayan bilgiyi soru ya da cevap olarak kullanma. Metin bir konuda "tartışmalı" ya da "rivayet" diyorsa o konuyu kesin bilgi gibi sorma.

## İyi soru nasıl olur
- Ezber yerine anlamayı ölçer. Örnekler: "neden?", "hangi karar?", "sonucu ne oldu?". Bunun yanında bir tarih ya da sayı sorusu da olabilir.
- 3 sorudan en az 1'i neden-sonuç sorusu olsun.
- Her sorunun 4 seçeneği olsun. Yanlış seçenekler akla yatkın olmalı, saçma olmamalı. Dönemle uyumlu olsunlar ama metne göre açıkça yanlış olsunlar.
- Doğru seçeneğin konumunu sorudan soruya değiştir. Her zaman aynı sırada olmasın.
- `aciklama` alanına 1–2 cümle yaz: doğru cevabın neden doğru olduğunu metne dayanarak açıkla.
- Sade ve doğru bir Türkçe kullan. 14 yaş ve üstü okur düşünülerek yaz.

## Biçim
Çıktı dosyan bir JSON nesnesidir. Anahtar, hikâyenin `id` değeridir ve JSON'daki değerle birebir aynı olmalıdır:

```json
{
  "termopylae-gecidi-mo-480": [
    {"soru": "…?", "secenekler": ["…", "…", "…", "…"], "dogru": 2, "aciklama": "…"},
    {"soru": "…", "secenekler": ["…", "…", "…", "…"], "dogru": 0, "aciklama": "…"},
    {"soru": "…", "secenekler": ["…", "…", "…", "…"], "dogru": 3, "aciklama": "…"}
  ]
}
```

`dogru` alanı 0'dan başlayan bir indekstir.

## Kontrol
İş bitince küçük bir Python kontrolü çalıştır. Kontrol şunları doğrulamalı:
- Dosyadaki her `id` kaynak JSON'larda var.
- Her hikâyede tam 3 soru var.
- Her soruda 4 seçenek var.
- `dogru` değeri 0 ile 3 arasında.
- Doğru cevap konumları dağılmış.

Sonra `python3 -m json.tool` ile dosyanın geçerli JSON olduğunu doğrula. Hikâye dosyalarını DEĞİŞTİRME.
