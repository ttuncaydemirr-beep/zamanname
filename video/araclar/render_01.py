import subprocess, os, numpy as np, wave

D = '/tmp/yt'
FPS = 30
ENC = ['-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS)]

def run(args, out):
    tmp = out.replace('.mp4', '.tmp.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + args + ENC + [tmp], check=True)
    os.replace(tmp, out)

def zoom(bg, d, z0, z1):
    n = int(d*FPS)
    return (f"[0:v]scale=2160:3840,loop=-1:1,trim=start_frame=0:end_frame={n},setpts=N/{FPS}/TB,"
            f"zoompan=z='{z0}+({z1}-{z0})*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps={FPS},setsar=1")

def metin(idx, start=0.35):
    return f"[{idx}:v]format=rgba,loop=-1:1,trim=duration=30,setpts=N/{FPS}/TB,fade=t=in:st={start}:d=0.5:alpha=1[m]"

sahneler = []
# S1 sakin
d = 4.0
run(['-i', f'{D}/bg_saglam.png', '-i', f'{D}/t1.png', '-filter_complex',
     zoom('', d, 1.0, 1.05) + '[b];' + metin(1) + f';[b][m]overlay=0:0:shortest=1,fade=t=in:st=0:d=0.4', '-t', str(d)], f'{D}/s1.mp4')
# S2 sarsıntı: sağlam -> yıkık
d = 3.6
sh = "crop=1080:1920:x='65+28*sin(t*47)*min(1,t*2)*(1-max(0,t-3.1)*2)':y='115+22*sin(t*61+1)*min(1,t*2)*(1-max(0,t-3.1)*2)'"
run(['-i', f'{D}/bg_saglam.png', '-i', f'{D}/bg_yikik.png', '-i', f'{D}/t2.png', '-filter_complex',
     f"[0:v]scale=1210:2150,loop=-1:1,trim=duration={d},setpts=N/{FPS}/TB[a];"
     f"[1:v]scale=1210:2150,format=rgba,loop=-1:1,trim=duration={d},setpts=N/{FPS}/TB,fade=t=in:st=1.4:d=1.0:alpha=1[y];"
     f"[a][y]overlay=0:0,{sh},setsar=1[b];" + metin(2, 0.15) + ";[b][m]overlay=0:0:shortest=1", '-t', str(d)], f'{D}/s2.mp4')
# S3-S5 yıkık şehir
for i, (t, d, z0, z1, dim) in enumerate([('t3', 5.6, 1.0, 1.06, 0), ('t4', 4.2, 1.06, 1.10, 0.25), ('t5', 4.6, 1.10, 1.14, 0.25)]):
    eq = f",eq=brightness=-{dim/3}:saturation=0.9" if dim else ''
    run(['-i', f'{D}/bg_yikik.png', '-i', f'{D}/{t}.png', '-filter_complex',
         zoom('', d, z0, z1) + eq + '[b];' + metin(1) + ';[b][m]overlay=0:0:shortest=1', '-t', str(d)], f'{D}/s{3+i}.mp4')
# S6 kapanış
d = 4.5
run(['-framerate', str(FPS), '-i', f'{D}/son.png', '-vf', f'format=yuv420p,loop=-1:1,trim=duration={d},fade=t=in:st=0:d=0.6', '-t', str(d)], f'{D}/s6.mp4')

# birleştir
with open(f'{D}/liste.txt', 'w') as f:
    for i in range(1, 7):
        f.write(f"file '{D}/s{i}.mp4'\n")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/liste.txt', '-c', 'copy', f'{D}/video_sessiz.mp4'], check=True)
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/video_sessiz.mp4']))

# müzik: kendi ürettiğimiz telifsiz ses (drone + deprem uğultusu + kapanış tınısı)
SR = 44100
t = np.arange(int(dur * SR)) / SR
rng = np.random.default_rng(3)
def env(a, b, fi=0.8, fo=0.8):
    e = np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1)
    return e
drone = sum(np.sin(2*np.pi*f*t + p) * w for f, p, w in [(55, 0, .5), (82.4, 1, .35), (110, 2, .25), (164.8, .5, .12)])
drone *= (0.75 + 0.25*np.sin(2*np.pi*0.12*t))
pad = (np.sin(2*np.pi*220*t) + 0.6*np.sin(2*np.pi*329.6*t) + 0.4*np.sin(2*np.pi*261.6*t)) * 0.08 * (0.6+0.4*np.sin(2*np.pi*0.2*t))
# deprem: alçak geçiren gürültü
noise = rng.standard_normal(len(t))
k = int(SR/120)
rumble = np.convolve(noise, np.ones(k)/k, mode='same') * 6
rumble *= env(4.0, 7.8, 0.3, 1.2)
# kapanış tınısı
s6 = dur - 4.5
chime = np.zeros_like(t)
for f in (523.25, 659.25, 783.99):
    m = t >= s6
    tt = t[m] - s6
    chime[m] += np.sin(2*np.pi*f*tt) * np.exp(-tt*1.6) * 0.18
mix = drone*0.35*env(0, dur, 1.5, 1.8) * np.where((t > 4) & (t < 7.6), 0.4, 1) + pad*env(7.6, dur, 2.0, 1.8) + rumble + chime
mix = mix / np.max(np.abs(mix)) * 0.6
st = np.stack([mix, np.roll(mix, 220)], axis=1)
with wave.open(f'{D}/muzik.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())

out = f'{D}/Zamanname-Shorts-1-Istanbul-Depremi-1509.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/video_sessiz.mp4', '-i', f'{D}/muzik.wav',
                '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', out], check=True)
print('süre', dur, out)
