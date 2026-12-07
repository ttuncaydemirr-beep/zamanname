"""Zamanname Shorts 5: Wright Kardeşler, Kitty Hawk 1903 — sahne ve alt yazı katmanları (Playwright).
Alt yazı zamanları /tmp/yt/s5/altyazi.json'dan (ElevenLabs Scribe kelime zamanlarından elle parçalandı).
Renkler: kış sabahı, kum, sepya. Mavi tonu yok (altın/krem yanında mavi kullanılmaz)."""
import asyncio, random, base64, json
from playwright.async_api import async_playwright

W, H = 1080, 1920
FONTS = open('/tmp/yt/fonts.css').read()
KREM, ALTIN, MUR = '#efe6d6', '#d9b26a', '#0f0d0c'
D = '/tmp/yt/s5'

DEFS = '''<defs>
<linearGradient id="sabah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2420"/><stop offset=".5" stop-color="#6b5a4a"/><stop offset=".78" stop-color="#c9ae8a"/><stop offset="1" stop-color="#e8d5b5"/></linearGradient>
<linearGradient id="kum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b79a74"/><stop offset="1" stop-color="#6e5a44"/></linearGradient>
<linearGradient id="kum2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e7558"/><stop offset="1" stop-color="#3e3226"/></linearGradient>
<radialGradient id="gunes" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fbe8c0" stop-opacity=".9"/><stop offset=".35" stop-color="#e9c58e" stop-opacity=".3"/><stop offset="1" stop-color="#e9c58e" stop-opacity="0"/></radialGradient>
<radialGradient id="lamba" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6dfa8" stop-opacity=".55"/><stop offset=".5" stop-color="#c98f4a" stop-opacity=".16"/><stop offset="1" stop-color="#c98f4a" stop-opacity="0"/></radialGradient>
<filter id="bul" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
<filter id="gren"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="8"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  0 0 0 .09 0"/></filter>
</defs>'''


def svg(ic):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}{ic}<rect width="{W}" height="{H}" filter="url(#gren)"/></svg>'


def bulutlar(n, y0, y1, op=.1, renk='#e9dcc4'):
    return ''.join(f'<ellipse cx="{random.randint(-100, W+100)}" cy="{random.randint(y0, y1)}" rx="{random.randint(180, 380)}" ry="{random.randint(40, 90)}" fill="{renk}" opacity="{op}" filter="url(#bul)"/>' for _ in range(n))


def ruzgar(n, y0, y1, op=.2):
    out = ''
    for _ in range(n):
        x = random.randint(-200, W); y = random.randint(y0, y1); w = random.randint(90, 260)
        out += f'<path d="M{x} {y} q{w/2} -12 {w} 0" stroke="{KREM}" stroke-width="2.2" fill="none" opacity="{op}" stroke-linecap="round"/>'
    return out


def flyer(cx, cy, s=1.0, renk='#1a1410', kumas='#e9dcc2', rot=0):
    """1903 Flyer, önden-soldan eğik bakış: iki kanat, önde iki katlı yükseliş dümeni, arkada çift dikey dümen, yüzüstü pilot."""
    def pg(dx, dy, w, ww, d):  # kanat paralelkenarı: sol-ön köşe (dx,dy), açıklık w, eğim ww, derinlik d
        return f'M{dx} {dy} L{dx+w} {dy-ww} L{dx+w+22} {dy-ww+d} L{dx+22} {dy+d} Z'
    g = [f'<g transform="translate({cx} {cy}) rotate({rot}) scale({s})">']
    # arka dikey dümenler (kanatların arkasında, biraz yukarıda)
    for k in (0, 26):
        g.append(f'<path d="M{150+k} -150 L{168+k} -156 L{168+k} -70 L{150+k} -64 Z" fill="{kumas}" stroke="{renk}" stroke-width="3"/>')
    g.append(f'<path d="M40 -60 L160 -100 M40 -130 L160 -150" stroke="{renk}" stroke-width="2.5"/>')
    # pervaneler (arkada, iki adet)
    for px in (-60, 60):
        g.append(f'<ellipse cx="{px+20}" cy="{-62-px*0.05}" rx="9" ry="44" fill="{renk}" opacity=".55"/>')
    # alt kanat
    g.append(f'<path d="{pg(-320, 30, 640, 60, 26)}" fill="{kumas}" stroke="{renk}" stroke-width="3.5"/>')
    # üst kanat
    g.append(f'<path d="{pg(-320, -70, 640, 60, 26)}" fill="{kumas}" stroke="{renk}" stroke-width="3.5"/>')
    # kanat kaburgaları
    for i in range(1, 16):
        x = -320 + i*40
        for y0 in (30, -70):
            yy = y0 - (x+320)*60/640
            g.append(f'<line x1="{x}" y1="{yy:.1f}" x2="{x+22}" y2="{yy+26:.1f}" stroke="{renk}" stroke-width="1.2" opacity=".35"/>')
    # dikmeler ve çapraz teller
    for i in range(0, 9):
        x = -320 + i*80
        yb = 30 - (x+320)*60/640; yu = yb - 100
        g.append(f'<line x1="{x+6}" y1="{yb+3:.1f}" x2="{x+6}" y2="{yu+3:.1f}" stroke="{renk}" stroke-width="3"/>')
        if i < 8:
            g.append(f'<line x1="{x+6}" y1="{yb+3:.1f}" x2="{x+86}" y2="{yu-4.5:.1f}" stroke="{renk}" stroke-width="1" opacity=".5"/>')
    # motor ve pilot (alt kanadın ortasında)
    g.append(f'<rect x="10" y="-6" width="34" height="22" fill="{renk}"/>')
    g.append(f'<path d="M-60 12 q20 -16 54 -8 l6 10 q-34 10 -60 -2z" fill="{renk}"/><circle cx="-62" cy="8" r="9" fill="{renk}"/>')
    # öndeki yükseliş dümeni (iki küçük kanat, kızaklarla bağlı)
    g.append(f'<path d="M-40 34 L-210 120 M-10 30 L-180 112" stroke="{renk}" stroke-width="3"/>')
    for dy in (0, -36):
        g.append(f'<path d="M-300 {118+dy} L-160 {102+dy} L-150 {114+dy} L-290 {130+dy} Z" fill="{kumas}" stroke="{renk}" stroke-width="3"/>')
    g.append(f'<line x1="-250" y1="82" x2="-250" y2="120" stroke="{renk}" stroke-width="2.5"/><line x1="-180" y1="74" x2="-180" y2="112" stroke="{renk}" stroke-width="2.5"/>')
    # kızaklar
    g.append(f'<path d="M-210 130 Q-90 70 40 56" stroke="{renk}" stroke-width="4" fill="none"/>')
    g.append('</g>')
    return ''.join(g)


def kumul_zemin(ust=1250):
    p = [f'<path d="M-20 {ust} C200 {ust-60} 380 {ust-20} 560 {ust-50} C760 {ust-80} 900 {ust-30} 1100 {ust-60} L1100 {H} L-20 {H} Z" fill="url(#kum)"/>']
    p.append(f'<path d="M-20 {ust+170} C240 {ust+110} 520 {ust+190} 760 {ust+140} C900 {ust+110} 1000 {ust+150} 1100 {ust+130} L1100 {H} L-20 {H} Z" fill="url(#kum2)" opacity=".85"/>')
    # kumul rüzgâr izleri
    for i in range(28):
        y = ust + 40 + i*22
        x = random.randint(-50, 900)
        p.append(f'<path d="M{x} {y} q60 -6 120 0" stroke="#e8d5b5" stroke-width="1.6" fill="none" opacity="{max(.05, .22-i*.006):.2f}"/>')
    return ''.join(p)


def kumul():
    """Kill Devil Tepeleri, 17 Aralık 1903 sabahı: buz tutmuş su birikintileri, ahşap ray, raydaki makine, uzakta cankurtaran kulübesi."""
    random.seed(5)
    p = [f'<rect width="{W}" height="{H}" fill="url(#sabah)"/>', '<circle cx="800" cy="1060" r="330" fill="url(#gunes)"/>',
         '<circle cx="800" cy="1060" r="42" fill="#fbe8c0" opacity=".85"/>', bulutlar(16, 120, 950, .12)]
    p.append(kumul_zemin(1180))
    # uzak tepe ve cankurtaran kulübesi
    p.append('<path d="M-20 1170 C120 1080 260 1060 380 1120 L380 1180 L-20 1180 Z" fill="#5a4838"/>')
    p.append('<rect x="120" y="1080" width="70" height="44" fill="#2a2018"/><path d="M110 1082 L155 1050 L200 1082 Z" fill="#2a2018"/><rect x="146" y="1094" width="14" height="14" fill="#f1cf86" opacity=".7"/>')
    # buz tutmuş su birikintileri (parlak, krem)
    for x, y, rx in ((230, 1500, 110), (760, 1640, 150), (420, 1760, 90), (920, 1430, 70)):
        p.append(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*.22:.0f}" fill="#efe2c8" opacity=".55"/><ellipse cx="{x-rx*.2:.0f}" cy="{y-4}" rx="{rx*.5:.0f}" ry="{rx*.06:.0f}" fill="#fff6e4" opacity=".6"/>')
        p.append(f'<path d="M{x-rx*.6:.0f} {y} l{rx*.3:.0f} {rx*.06:.0f} l{rx*.25:.0f} -{rx*.08:.0f}" stroke="#a8916f" stroke-width="1.5" fill="none" opacity=".7"/>')
    # ahşap ray (yaklaşık 18 m, perspektifle)
    p.append('<path d="M140 1700 L900 1330" stroke="#3a2a1d" stroke-width="16" stroke-linecap="round"/><path d="M140 1692 L900 1322" stroke="#7a5f42" stroke-width="5" stroke-linecap="round"/>')
    for i in range(10):
        x = 170 + i*76; y = 1686 - i*37
        p.append(f'<rect x="{x-14}" y="{y}" width="28" height="12" fill="#2a1d14" transform="rotate(-26 {x} {y})"/>')
    p.append(flyer(560, 1380, .9, rot=-6))
    p.append(ruzgar(16, 300, 1250, .2))
    return svg(''.join(p))


def dukkan():
    """Dayton'daki bisiklet dükkânı: duvarda bisiklet, tezgâhta aletler, camda dükkân yazısı."""
    random.seed(9)
    p = [f'<rect width="{W}" height="{H}" fill="#17110c"/>', '<circle cx="760" cy="560" r="520" fill="url(#lamba)"/>']
    # pencere (dışarıdan sabah ışığı) ve camdaki ters yazı yerine düz tabela
    p.append('<rect x="560" y="260" width="420" height="560" fill="#c9ae8a" opacity=".55"/><rect x="560" y="260" width="420" height="560" fill="none" stroke="#3a2a1d" stroke-width="16"/>')
    p.append('<line x1="770" y1="260" x2="770" y2="820" stroke="#3a2a1d" stroke-width="10"/><line x1="560" y1="540" x2="980" y2="540" stroke="#3a2a1d" stroke-width="10"/>')
    p.append(f'<text x="770" y="420" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="54" fill="#2a1d14" letter-spacing="4">WRIGHT</text>')
    p.append(f'<text x="770" y="480" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="34" fill="#2a1d14" letter-spacing="6">CYCLE CO.</text>')
    # duvar tahtaları
    for x in range(0, W, 90):
        p.append(f'<line x1="{x}" y1="0" x2="{x}" y2="1150" stroke="#0d0907" stroke-width="3" opacity=".6"/>')
    # duvarda asılı bisiklet
    def teker(cx, cy, r):
        s = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#d9ccb2" stroke-width="7"/><circle cx="{cx}" cy="{cy}" r="{r-10}" fill="none" stroke="#3a2a1d" stroke-width="3"/>'
        for k in range(18):
            import math
            a = k*math.pi/9
            s += f'<line x1="{cx}" y1="{cy}" x2="{cx+(r-8)*math.cos(a):.1f}" y2="{cy+(r-8)*math.sin(a):.1f}" stroke="#bfae8e" stroke-width="1.3" opacity=".8"/>'
        return s + f'<circle cx="{cx}" cy="{cy}" r="10" fill="#bfae8e"/>'
    p.append(teker(150, 700, 130) + teker(470, 700, 130))
    p.append('<path d="M150 700 L260 520 L420 520 L470 700 M260 520 L310 700 L420 520 M310 700 L150 700" stroke="#a8916f" stroke-width="9" fill="none" stroke-linejoin="round"/>')
    p.append('<path d="M420 520 L400 470 L450 455" stroke="#a8916f" stroke-width="8" fill="none"/><path d="M250 505 h50" stroke="#2a1d14" stroke-width="14" stroke-linecap="round"/>')
    p.append('<line x1="310" y1="250" x2="270" y2="520" stroke="#5a4838" stroke-width="3"/><line x1="310" y1="250" x2="420" y2="520" stroke="#5a4838" stroke-width="3"/>')
    # tezgâh
    p.append(f'<rect x="0" y="1150" width="{W}" height="{H-1150}" fill="#3b2a1e"/><rect x="0" y="1150" width="{W}" height="26" fill="#5a3f2b"/>')
    for i in range(22):
        y = 1200 + i*34
        p.append(f'<path d="M0 {y} Q{W/2} {y+random.randint(-10, 10)} {W} {y}" stroke="#2a1d14" stroke-width="3" fill="none" opacity=".7"/>')
    # aletler: anahtar, çekiç, kanat kaburgası, kumaş topu
    p.append('<g transform="rotate(-12 300 1300)"><rect x="160" y="1290" width="260" height="22" rx="10" fill="#8a7a62"/><circle cx="160" cy="1300" r="30" fill="none" stroke="#8a7a62" stroke-width="18"/></g>')
    p.append('<g transform="rotate(18 700 1330)"><rect x="620" y="1320" width="200" height="20" fill="#6b4a2e"/><rect x="800" y="1296" width="40" height="68" fill="#4a4036"/></g>')
    p.append('<path d="M120 1520 Q520 1440 960 1500" stroke="#c9b48e" stroke-width="10" fill="none"/><path d="M120 1520 Q520 1470 960 1500" stroke="#7a5f42" stroke-width="3" fill="none"/>')
    p.append('<ellipse cx="820" cy="1640" rx="150" ry="70" fill="#e9dcc2" opacity=".85"/><path d="M690 1640 q130 -40 260 0" stroke="#bfae8e" stroke-width="3" fill="none"/>')
    return svg(''.join(p))


def kalkis():
    """10.35: makine raydan ayrılmış, kumun hemen üstünde; yanında koşan bir figür, solda tripodlu fotoğraf makinesi."""
    random.seed(17)
    p = [f'<rect width="{W}" height="{H}" fill="url(#sabah)"/>', '<circle cx="250" cy="1000" r="300" fill="url(#gunes)"/>', bulutlar(18, 100, 1000, .12)]
    p.append(kumul_zemin(1300))
    # ray (artık makinenin altında, gölgeyle)
    p.append('<path d="M-40 1640 L700 1500" stroke="#3a2a1d" stroke-width="14" stroke-linecap="round"/><path d="M-40 1633 L700 1493" stroke="#7a5f42" stroke-width="4"/>')
    p.append('<ellipse cx="600" cy="1560" rx="330" ry="26" fill="#2a2018" opacity=".35"/>')
    p.append(flyer(600, 1200, .9, rot=-8))
    # koşan figür (Wilbur), silüet
    p.append('<g transform="translate(860 1470)" fill="#17110c"><circle cx="0" cy="-118" r="16"/><path d="M-12 -100 L12 -100 L18 -40 L-10 -40 Z"/><path d="M-6 -42 L-40 0 L-30 4 L2 -36 Z"/><path d="M8 -42 L36 -6 L44 -12 L16 -44 Z"/><path d="M-10 -96 L-46 -128 L-40 -134 L-2 -102 Z"/><path d="M10 -96 L40 -70 L36 -64 L4 -88 Z"/></g>')
    # tripodlu fotoğraf makinesi
    p.append('<g transform="translate(120 1560)" stroke="#17110c" stroke-width="6"><line x1="0" y1="0" x2="-40" y2="150"/><line x1="0" y1="0" x2="40" y2="150"/><line x1="0" y1="0" x2="0" y2="150"/></g>')
    p.append('<rect x="80" y="1500" width="90" height="70" fill="#17110c"/><rect x="160" y="1515" width="30" height="40" fill="#17110c"/><circle cx="190" cy="1535" r="12" fill="#3a2a20"/>')
    # hız ve rüzgâr çizgileri
    for _ in range(18):
        x = random.randint(-100, 700); y = random.randint(1000, 1450); w = random.randint(80, 220)
        p.append(f'<line x1="{x}" y1="{y}" x2="{x+w}" y2="{y-w*.14:.0f}" stroke="{KREM}" stroke-width="2.4" opacity=".3" stroke-linecap="round"/>')
    p.append(ruzgar(10, 300, 1000, .16))
    return svg(''.join(p))


def cizim():
    """Sepya teknik çizim: Flyer ve üç kontrol ekseni (yunuslama, yatış, sapma)."""
    random.seed(23)
    p = [f'<rect width="{W}" height="{H}" fill="#e3d4b6"/>']
    for _ in range(10):
        p.append(f'<ellipse cx="{random.randint(0, W)}" cy="{random.randint(0, H)}" rx="{random.randint(120, 300)}" ry="{random.randint(80, 200)}" fill="#c9b48e" opacity=".25" filter="url(#bul)"/>')
    for y in range(480, 1760, 60):
        p.append(f'<line x1="40" y1="{y}" x2="{W-40}" y2="{y}" stroke="#8a7458" stroke-width="1" opacity=".22"/>')
    for x in range(40, W, 60):
        p.append(f'<line x1="{x}" y1="480" x2="{x}" y2="1760" stroke="#8a7458" stroke-width="1" opacity=".22"/>')
    p.append('<g transform="translate(0 -230)">')
    p.append(flyer(560, 1150, .95, renk='#3a2a20', kumas='#efe4cc'))
    ok = '#8b2e1e'
    # yatış (roll): kanat uçlarında ters yönlü kavisli oklar
    p.append(f'<path d="M230 1080 q-40 -60 0 -120" stroke="{ok}" stroke-width="7" fill="none"/><path d="M220 952 l18 -18 l10 26z" fill="{ok}"/>')
    p.append(f'<path d="M880 1010 q40 60 0 120" stroke="{ok}" stroke-width="7" fill="none"/><path d="M890 1138 l-18 18 l-10 -26z" fill="{ok}"/>')
    # yunuslama (pitch): öndeki dümenin yanında yukarı-aşağı ok
    p.append(f'<path d="M300 1380 v-150" stroke="{ok}" stroke-width="7"/><path d="M300 1214 l-16 26 h32z M300 1396 l-16 -26 h32z" fill="{ok}"/>')
    # sapma (yaw): arka dümenin üstünde yatay kavis
    p.append(f'<path d="M640 900 q90 -50 180 0" stroke="{ok}" stroke-width="7" fill="none"/><path d="M836 908 l-30 4 l14 -24z M624 908 l30 4 l-14 -24z" fill="{ok}"/>')
    for x, y, t in ((150, 900, 'YATIŞ'), (330, 1460, 'YUNUSLAMA'), (650, 850, 'SAPMA')):
        p.append(f'<text x="{x}" y="{y}" font-family="Barlow Condensed" font-weight="700" font-size="46" fill="#3a2a20" letter-spacing="3">{t}</text>')
    p.append('<text x="540" y="1620" text-anchor="middle" font-family="Literata" font-style="italic" font-size="44" fill="#3a2a20">1903 Flyer · Kitty Hawk</text>')
    p.append('</g>')
    return svg(''.join(p))


def ondortbis(cx, cy, s, renk):
    """Santos-Dumont 14-bis silüeti: önde kutu uçurtma hücresi, uzun gövde, arkada bölmeli kutu kanatlar."""
    g = [f'<g transform="translate({cx} {cy}) scale({s})" stroke="{renk}" fill="none" stroke-width="4">']
    g.append('<rect x="-260" y="-40" width="90" height="70" fill="#e9dcc2"/><line x1="-215" y1="-40" x2="-215" y2="30"/>')
    g.append('<line x1="-170" y1="-6" x2="120" y2="-6" stroke-width="6"/>')
    for sgn in (-1, 1):
        g.append(f'<path d="M60 -6 L{60+sgn*0} -6" />')
    g.append('<path d="M20 -50 L260 -80 L260 -20 L20 10 Z" fill="#e9dcc2"/><path d="M20 -50 L-200 -80 L-200 -20 L20 10 Z" fill="#e9dcc2" opacity="0"/>')
    for x in (80, 140, 200):
        y1 = -50 - (x-20)*30/240; g.append(f'<line x1="{x}" y1="{y1:.0f}" x2="{x}" y2="{y1+60:.0f}"/>')
    g.append('<path d="M20 -50 L-10 -86 L-10 -26 L20 10" fill="#e9dcc2"/>')
    g.append('<line x1="40" y1="10" x2="40" y2="60" /><circle cx="40" cy="68" r="10" fill="' + renk + '"/><circle cx="-60" cy="40" r="10" fill="' + renk + '"/><line x1="-60" y1="-6" x2="-60" y2="30"/>')
    g.append('<ellipse cx="150" cy="-6" rx="8" ry="40" fill="' + renk + '" stroke="none" opacity=".6"/>')
    g.append('</g>')
    return ''.join(g)


def tartisma():
    """Soldan Flyer (1903), sağdan 14-bis (1906), ortada büyük soru işareti; Paris'in silüeti uzakta."""
    random.seed(31)
    p = [f'<rect width="{W}" height="{H}" fill="#1b1612"/>', bulutlar(14, 100, 900, .08)]
    p.append('<rect x="0" y="0" width="540" height="1920" fill="#2b231d"/><rect x="540" y="0" width="540" height="1920" fill="#231c17"/>')
    # sağ alt: uzak şehir silüeti (Paris: kubbesiz, çatılar ve demir kule)
    p.append('<path d="M560 1500 h40 v-60 h30 v40 h50 v-80 h40 v90 h60 v-50 h50 v60 h80 v-40 h60 v80 h70 V1920 H560 Z" fill="#120e0b"/>')
    p.append('<path d="M960 1500 L1000 1220 L1040 1500 Z M975 1400 h50" stroke="#120e0b" stroke-width="10" fill="#120e0b"/>')
    p.append(flyer(300, 960, .55, kumas='#cdbfa8', renk='#0d0a08', rot=-6))
    p.append(ondortbis(830, 1000, .78, '#0d0a08'))
    p.append(f'<text x="250" y="1250" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="90" fill="{ALTIN}" opacity=".85">1903</text>')
    p.append(f'<text x="820" y="1200" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="90" fill="{ALTIN}" opacity=".85">1906</text>')
    p.append(f'<text x="540" y="1060" text-anchor="middle" font-family="Literata" font-weight="700" font-size="460" fill="{KREM}" opacity=".13">?</text>')
    p.append(f'<line x1="540" y1="560" x2="540" y2="1380" stroke="{KREM}" stroke-width="2" opacity=".2" stroke-dasharray="10 14"/>')
    return svg(''.join(p))


def sayfa(govde, arka='transparent'):
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}
html,body{{margin:0;width:{W}px;height:{H}px;background:{arka};overflow:hidden}}
.k{{position:absolute;left:80px;right:80px;font-family:'Literata',serif;color:{KREM};text-shadow:0 3px 18px rgba(0,0,0,.9),0 1px 3px rgba(0,0,0,.95)}}
.etk{{font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:{ALTIN};font-size:44px}}
.b{{font-size:84px;font-weight:700;line-height:1.08}}
.s{{font-size:40px;line-height:1.35;opacity:.92}}
.alt{{position:absolute;left:70px;right:70px;top:1440px;text-align:center;font-family:'Literata',serif;font-weight:700;font-size:66px;line-height:1.18;color:{KREM};
 text-shadow:0 0 6px #000,0 3px 14px rgba(0,0,0,.95),0 0 30px rgba(0,0,0,.8)}}
.alt span{{background:rgba(18,13,10,.72);padding:6px 22px;border-radius:14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}}
.alt b{{color:{ALTIN}}}
</style></head><body>{govde}</body></html>'''


BASLIK = {
    'h1': '<div class="k" style="top:200px"><div class="etk">17 Aralık 1903 · Kill Devil Tepeleri</div><div class="b" style="margin-top:24px">Buz tutmuş bir sabah</div></div>',
    'h2': '<div class="k" style="top:200px"><div class="etk">Dayton, Ohio</div><div class="b" style="margin-top:24px">İki bisiklet ustası</div></div>',
    'h3': '<div class="k" style="top:200px"><div class="etk">Saat 10.35</div><div class="b" style="margin-top:24px">Raydan havaya</div></div>',
    'h4': '<div class="k" style="top:200px;text-shadow:none"><div class="etk" style="color:#7a3a1e">Kanat bükme + dümenler</div><div class="b" style="margin-top:24px;color:#2a1d14">Üç eksende kontrol</div></div>',
    'h5': '<div class="k" style="top:200px"><div class="etk">Paris, 1906 · Santos-Dumont</div><div class="b" style="margin-top:24px">İlk uçan kim?</div></div>',
}


async def main():
    alt = json.load(open(f'{D}/altyazi.json'))
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H})
        for ad, f in (('bg_kumul', kumul()), ('bg_dukkan', dukkan()), ('bg_kalkis', kalkis()), ('bg_cizim', cizim()), ('bg_tartisma', tartisma())):
            await pg.set_content(sayfa(f, '#000')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(250)
            await pg.screenshot(path=f'{D}/{ad}.png')
        for ad, gv in BASLIK.items():
            await pg.set_content(sayfa(gv)); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'{D}/{ad}.png', omit_background=True)
        for i, (t, a, z) in enumerate(alt):
            await pg.set_content(sayfa(f'<div class="alt"><span>{t}</span></div>')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(120)
            await pg.screenshot(path=f'{D}/a{i:02d}.png', omit_background=True)
        amb = base64.b64encode(open('/home/claude/zamanname/statik/amblem.png', 'rb').read()).decode()
        son = f'''<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#3a2a20,#120e0c 70%)"></div>
<img src="data:image/png;base64,{amb}" style="position:absolute;left:290px;top:430px;width:500px;height:500px;border-radius:50%;box-shadow:0 0 80px rgba(217,178,106,.25)">
<div class="k" style="top:1020px;text-align:center"><div class="s">Kesin olanlar ve tartışılanlar:</div>
<div class="b" style="font-size:96px;color:{ALTIN};margin-top:26px">zamanname.com</div>
<div class="s" style="margin-top:40px">Yeni hikâyeler için abone ol</div></div>'''
        await pg.set_content(sayfa(son, '#120e0c')); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{D}/son.png')
        await b.close()

asyncio.run(main())
