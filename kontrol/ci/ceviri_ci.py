#!/usr/bin/env python3
"""Otomatik denetim (GitHub Actions) için çeviri denetimi sarmalayıcısı.
ceviri_denetle.py'yi data/ceviri/ altındaki her dil için (tr dışında) çalıştırır; bilinen yanlış alarmları ayıklar.
Geriye kalan tek bir uyarı bile varsa çıkış kodu 1 olur (iş akışı kırmızıya döner).
Kullanım: python3 kontrol/ci/ceviri_ci.py"""
import pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
# Bilinen yanlış alarmlar: kaynak metinde iki sayı yan yana yazıldığı için birleşik görünüyor
# (Kırkpınar: "2026" + "665"; Jesse Owens: "1936" + "100"/"200"). Çeviride sayılar doğru.
BILINEN = [
    ("kirkpinar-yagli-gures-1361", "2026665"),
    ("jesse-owens-berlin-1936", "1936100"),
    ("mavi-mermer-fotografi-1972", "00"),  # gece 00.33: EN "12:33 a.m.", DE "0:33 Uhr"
    ("jesse-owens-berlin-1936", "1936200"),
    ("bastille-baskini-1789", "1789250"),  # "12 Temmuz 1789" + "250 varil" birleşik okunuyor (Arapça)
    # Arapçada "مليون دولار" (rakamsız "bir milyon") doğal yazım; sayı doğru
    ("naim-suleymanoglu-seul-1988", "kesinlik.tartismali 1 içinde çeviride bulunmayan sayılar: 1000000"),
]

kalan = 0
DILLER = sorted(d.name for d in (ROOT / "data" / "ceviri").iterdir() if d.is_dir() and d.name != "tr")
for dil in DILLER:
    r = subprocess.run([sys.executable, str(ROOT / "ceviri_denetle.py"), dil], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stdout, r.stderr); print(f"✗ {dil}: denetçi hata verdi"); kalan += 1; continue
    satirlar = r.stdout.splitlines()
    print(satirlar[0] if satirlar else f"{dil}: çıktı yok")
    for s in satirlar[1:]:
        if not s.strip().startswith("⚠"): continue
        if any(hid in s and sayi in s for hid, sayi in BILINEN):
            print(f"  (bilinen yanlış alarm, yok sayıldı) {s.strip()}")
        else:
            print(f"  ✗ {s.strip()}"); kalan += 1
print(f"\nÇeviri denetimi: {kalan} gerçek uyarı.")
sys.exit(1 if kalan else 0)
