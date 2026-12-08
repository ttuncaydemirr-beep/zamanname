"""(araclar/yazim) Depoya dokunmadan tek bir çeviri dosyasını ceviri_denetle.py ile denetler.
Kullanım: python3 ceviri_kontrol.py <dil> <ceviri.json>"""
import sys, os, shutil, tempfile, pathlib, subprocess, json
dil, dosya = sys.argv[1], pathlib.Path(sys.argv[2]).resolve()
# Depo: bu dosyanın iki üst klasörü (araclar/yazim/ → depo kökü); bulunamazsa sohbetteki eski yol.
DEPO = pathlib.Path(__file__).resolve().parents[2]
if not (DEPO / 'ceviri_denetle.py').exists(): DEPO = pathlib.Path('/home/claude/zamanname')
hid = next(iter(json.load(open(dosya))))
kat = next(p.stem for p in (DEPO/'data').glob('*.json') if not p.name.startswith('_') and any(h['id']==hid for h in json.load(open(p))['hikayeler']))
t = pathlib.Path(tempfile.mkdtemp())
shutil.copy(DEPO/'ceviri_denetle.py', t)
(t/'data'/'ceviri'/dil).mkdir(parents=True)
os.symlink(DEPO/'data'/f'{kat}.json', t/'data'/f'{kat}.json')
os.symlink(DEPO/'data'/'test', t/'data'/'test')
os.symlink(dosya, t/'data'/'ceviri'/dil/'aday.json')
subprocess.run([sys.executable, str(t/'ceviri_denetle.py'), dil, kat])
shutil.rmtree(t)
