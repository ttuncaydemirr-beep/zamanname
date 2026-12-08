# Tek hikâye çeviri görevi (Zamanname)

Depo: /home/claude/zamanname (rehberlerdeki /home/claude/tarih yolları ESKİ; yerine bu depoyu kullan).
Önce oku: /home/claude/zamanname/CEVIRI_REHBERI.md

Kaynak:
- Hikâye: `data/<kategori>.json` içinde, id'si sana verilen hikâye.
- Testi: `data/test/testler.json` içinde aynı id.
- Biçim örneği: `data/ceviri/<dil>/hepsi.json` içindeki "rosetta-tasi-1799" girdisi (alanlar: baslik, seoBaslik, altBaslik, ozet, yer, yilEtiketi, bolumler, alinti, kronoloji, biliyorMuydun, kaynaklar, test, kesinlik).

Yapılacak:
1. Hikâyeyi rehbere göre hedef dile çevir. `kesinlik` ({"kesin": [...], "tartismali": [...]}) ve `seoBaslik` de çevrilir (seoBaslik: o dilde aranan yerleşik konu adı + yıl + başlık, ~60 karakteri geçmesin).
2. Çeviriyi `/home/claude/yeni/<hikaye-klasoru>/ceviri_<dil>.json` dosyasına `{"<id>": {...}}` biçiminde yaz. Depoya YAZMA.
3. Denetim için geçici olarak şunu yap: depo dosyasını kopyalamadan, `python3 araclar/yazim/ceviri_kontrol.py <dil> <ceviri dosyası>` çalıştır; uyarı kalmayana kadar düzelt.
4. Kısa rapor: zorlandığın terimler, emin olmadığın yerler.
