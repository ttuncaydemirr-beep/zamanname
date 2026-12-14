#!/usr/bin/env python3
"""Yayın adımı: bir önceki yayının (yayin dalı) assets/ dosyalarından yeni dist/'te olmayanları dist/'e kopyalar.
Neden: adı parmak izli dosyalar (ör. assets/data/index.<hash>.json) her yayında ad değiştirir; eski sayfayı açık tutan
ziyaretçi ya da eski adresi önbelleğinde tutan Google 404 alır. Bir önceki neslin dosyaları bir yayın daha yaşar.
Birikmez: her yayın kendi ürettiği dosyaları assets/nesil.txt'e yazar; sonraki yayın yalnız bu listedekileri taşır
(önceki yayının kendisinin taşıdığı daha eski dosyalar listede olmadığı için düşer).
Kullanım: python3 kontrol/ci/onceki_nesil.py <eski_yayin_klasoru> <dist>"""
import pathlib, shutil, sys

LISTE = "assets/nesil.txt"


def tasi(eski: pathlib.Path, yeni: pathlib.Path):
    kendi = sorted(str(p.relative_to(yeni)) for p in (yeni / "assets").rglob("*") if p.is_file() and str(p.relative_to(yeni)) != LISTE)
    m = eski / LISTE
    if m.is_file():
        aday = m.read_text(encoding="utf-8").split()
    else:   # liste yoksa (ilk kez): önceki yayının bütün assets/ dosyaları
        aday = [str(p.relative_to(eski)) for p in (eski / "assets").rglob("*") if p.is_file()] if (eski / "assets").is_dir() else []
    tasinan = []
    for r in aday:
        if r == LISTE or ".." in pathlib.PurePosixPath(r).parts or not r.startswith("assets/"): continue
        s, d = eski / r, yeni / r
        if s.is_file() and not d.exists():
            d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(s, d); tasinan.append(r)
    (yeni / LISTE).write_text("\n".join(kendi) + "\n", encoding="utf-8")
    return kendi, tasinan


if __name__ == "__main__":
    eski, yeni = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    kendi, tasinan = tasi(eski, yeni)
    boyut = sum((yeni / r).stat().st_size for r in tasinan)
    print(f"Bu yayının kendi dosyaları: {len(kendi)}; önceki yayından korunan: {len(tasinan)} dosya ({boyut/1024/1024:.1f} MB)")
    for r in tasinan[:15]: print("  +", r)
    if len(tasinan) > 15: print(f"  … ve {len(tasinan) - 15} dosya daha")
