"""Zamanname Shorts 3: İlk Nobel Töreni 1901 — sahneler + seslendirme + alt yazı + müzik."""
import subprocess, os, json, wave
import numpy as np

D = '/tmp/yt/s3'
FPS = 30
HIZ = 1.12      # seslendirme hızı (40 sn → ~36 sn)
GIRIS = 0.4     # ses başlamadan önceki boşluk
ENC = ['-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS)]


def T(t):
    return GIRIS + t / HIZ


def run(args, out):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + args + ENC + [out], check=True)


def sahne(bg, baslik, bas, son, z0, z1, out, cy='0.5', dim=0.0):
    d = son - bas
    n = int(round(d * FPS))
    eq = f',eq=brightness=-{dim}:saturation=0.9' if dim else ''
    f = (f"[0:v]scale=2160:3840,loop=-1:1,trim=start_frame=0:end_frame={n},setpts=N/{FPS}/TB,"
         f"zoompan=z='{z0}+({z1}-{z0})*on/{n}':x='iw/2-(iw/zoom/2)':y='ih*{cy}-(ih/zoom/2)':d=1:s=1080x1920:fps={FPS},setsar=1{eq}[b];"
         f"[1:v]format=rgba,loop=-1:1,setpts=N/{FPS}/TB,trim=duration={d},fade=t=in:st=0.25:d=0.5:alpha=1[m];"
         f"[b][m]overlay=0:0:shortest=1,fade=t=in:st=0:d=0.35")
    run(['-i', f'{D}/{bg}.png', '-i', f'{D}/{baslik}.png', '-filter_complex', f, '-frames:v', str(n)], out)
    return n


SON_VIDEO = T(40.03) + 2.2
SINIR = [0, T(5.1), T(10.9), T(17.45), T(21.0), T(26.5), T(36.1), SON_VIDEO]
PLAN = [('bg_liman', 'h1', 1.0, 1.07, '0.55', 0), ('bg_masa', 'h2', 1.0, 1.06, '0.6', 0),
        ('bg_masa2', 'h3', 1.08, 1.2, '0.65', 0), ('bg_masa2', 'h4', 1.2, 1.24, '0.65', 0.12),
        ('bg_gar', 'h5', 1.0, 1.08, '0.6', 0), ('bg_salon', 'h6', 1.0, 1.1, '0.45', 0)]

# kare sayılarını yuvarlarken kayma birikmesin diye sınırları kareye göre hesapla
kareler = [int(round(s * FPS)) for s in SINIR]
for i, (bg, h, z0, z1, cy, dim) in enumerate(PLAN):
    sahne(bg, h, kareler[i] / FPS, kareler[i + 1] / FPS, z0, z1, f'{D}/s{i+1}.mp4', cy, dim)
n_son = kareler[7] - kareler[6]
run(['-framerate', str(FPS), '-loop', '1', '-i', f'{D}/son.png', '-vf', 'format=yuv420p,fade=t=in:st=0:d=0.5', '-frames:v', str(n_son)], f'{D}/s7.mp4')

with open(f'{D}/liste.txt', 'w') as f:
    for i in range(1, 8):
        f.write(f"file '{D}/s{i}.mp4'\n")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/liste.txt', '-c', 'copy', f'{D}/sahneler.mp4'], check=True)

# alt yazılar
alt = json.load(open(f'{D}/altyazi.json'))
girdiler, zincir, onceki = ['-i', f'{D}/sahneler.mp4'], [], '0:v'
for i, (_, a, z) in enumerate(alt):
    girdiler += ['-i', f'{D}/a{i:02d}.png']
    cik = f'v{i}'
    zincir.append(f"[{onceki}][{i+1}:v]overlay=0:0:enable='between(t,{T(a):.3f},{T(z):.3f})'[{cik}]")
    onceki = cik
run(girdiler + ['-filter_complex', ';'.join(zincir), '-map', f'[{onceki}]'], f'{D}/video_sessiz.mp4')
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/video_sessiz.mp4']))

# telifsiz müzik: kendi ürettiğimiz sakin, törensel ses (drone + yumuşak akorlar + kapanış tınısı)
SR = 44100
t = np.arange(int(dur * SR)) / SR


def env(a, b, fi=1.0, fo=1.0):
    return np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1)


drone = sum(np.sin(2*np.pi*f*t + p) * w for f, p, w in [(65.4, 0, .5), (98.0, 1, .3), (130.8, 2, .2)])
drone *= (0.8 + 0.2*np.sin(2*np.pi*0.1*t))
akorlar = [(0, [261.6, 329.6, 392.0]), (T(10.9), [220.0, 261.6, 329.6]), (T(21.0), [174.6, 220.0, 261.6]), (T(26.5), [196.0, 246.9, 293.7]), (T(31.5), [261.6, 329.6, 392.0, 523.3])]
pad = np.zeros_like(t)
for k, (bas, fr) in enumerate(akorlar):
    son = akorlar[k + 1][0] if k + 1 < len(akorlar) else dur
    e = env(bas, son + 0.6, 1.2, 1.2)
    pad += sum(np.sin(2*np.pi*f*t) for f in fr) * e * (0.7 + 0.3*np.sin(2*np.pi*0.25*t))
s7 = T(36.1)
chime = np.zeros_like(t)
for f in (523.25, 659.25, 783.99, 1046.5):
    m = t >= s7
    tt = t[m] - s7
    chime[m] += np.sin(2*np.pi*f*tt) * np.exp(-tt*1.4)
muz = drone*0.30 + pad*0.05 + chime*0.10
muz *= env(0, dur, 1.5, 2.0)
muz = muz / np.max(np.abs(muz)) * 0.22   # sesin altında kısık
st = np.stack([muz, np.roll(muz, 260)], axis=1)
with wave.open(f'{D}/muzik.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())

out = f'{D}/Zamanname-Shorts-3-Ilk-Nobel-Toreni-1901.mp4'
gecikme = int(GIRIS * 1000)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/video_sessiz.mp4', '-i', f'{D}/ses.mp3', '-i', f'{D}/muzik.wav',
                '-filter_complex', f'[1:a]atempo={HIZ},adelay={gecikme}|{gecikme},aformat=channel_layouts=stereo,volume=1.0[s];'
                                   f'[s][2:a]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[a]',
                '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', f'{dur:.3f}', out], check=True)
print('süre', round(dur, 2), out)
