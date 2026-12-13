"""Gymonsters · vidéo 1 « Ta séance = son évolution » · 1080x1920, 30 fps"""
import subprocess, os, sys, math, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H, FPS = 1080, 1920, 30
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'; C = D + '../creatures/'; CAP = D + 'cap/'
F = lambda n, s: ImageFont.truetype(D + 'fonts/' + n + '.ttf', s)
OS7, IN8, IN6 = 'oswald-latin-700-normal', 'inter-latin-800-normal', 'inter-latin-600-normal'
VIO = (124, 92, 255); GOLD = (255, 204, 77); WHITE = (255, 255, 255)
ease = lambda t: 1 - (1 - max(0, min(1, t))) ** 3
back = lambda t: (lambda x: 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2)(max(0, min(1, t)))

def bg():
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    g = np.exp(-(((x - W / 2) / 700) ** 2 + ((y - H * .42) / 800) ** 2))
    a = np.zeros((H, W, 3), np.float32); a[:] = (10, 9, 16)
    a += g[..., None] * np.array([60, 40, 130], np.float32)
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
BG = bg()

def text_img(lines, size, fill=WHITE, hl=None, font=OS7, stroke=0, lh=1.08):
    """lignes centrées ; hl = mots surlignés en violet (bloc)"""
    f = F(font, size); pad = 22
    ws = [f.getbbox(l)[2] for l in lines]; lhp = int(size * lh)
    im = Image.new('RGBA', (max(ws) + pad * 2 + 20, lhp * len(lines) + pad * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for i, l in enumerate(lines):
        x = (im.width - ws[i]) // 2; y = pad + i * lhp
        if hl and l in hl:
            d.rounded_rectangle([x - 18, y + size * .06, x + ws[i] + 18, y + size * 1.12], 14, fill=VIO + (255,))
        d.text((x, y), l, font=f, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))
    return im

def phone(path, w=700):
    s = Image.open(path).convert('RGB'); h = int(s.height * w / s.width); s = s.resize((w, h), Image.LANCZOS)
    b = 16; im = Image.new('RGBA', (w + 2 * b, h + 2 * b), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, im.width - 1, im.height - 1], 70, fill=(28, 26, 36, 255), outline=(90, 80, 130, 255), width=3)
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], 56, fill=255)
    im.paste(s, (b, b), m)
    sh = Image.new('RGBA', (im.width + 120, im.height + 120), (0, 0, 0, 0)); sh.paste((124, 92, 255, 110), (60, 60), im.split()[3])
    sh = sh.filter(ImageFilter.GaussianBlur(40)); sh.alpha_composite(im, (60, 60))
    return sh

def crea(n, size):
    return Image.open(C + n + '.png').convert('RGBA').resize((size, size), Image.LANCZOS)

def put(fr, im, cx, cy, sc=1.0, alpha=1.0, rot=0):
    if sc <= 0.01 or alpha <= 0.01: return
    if sc != 1: im = im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc))), Image.BILINEAR)
    if rot: im = im.rotate(rot, Image.BILINEAR, expand=True)
    if alpha < 1: a = im.split()[3].point(lambda v: int(v * alpha)); im = im.copy(); im.putalpha(a)
    fr.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))

def scene(name, dur, draw):
    if os.environ.get('PREVIEW'):
        for t in [float(x) for x in os.environ['PREVIEW'].split(',') if float(x) < dur]:
            fr = BG.copy().convert('RGBA'); draw(fr, t, int(t * FPS)); fr.convert('RGB').save(D + f'out/pv_{name}_{t:.1f}.jpg', quality=85)
        return dur
    n = int(round(dur * FPS)); tmp = D + 'out/_' + name + '.tmp.mp4'
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
    for i in range(n):
        fr = BG.copy().convert('RGBA'); draw(fr, i / FPS, i); p.stdin.write(fr.convert('RGB').tobytes())
    p.stdin.close(); assert p.wait() == 0; os.replace(tmp, D + 'out/' + name + '.mp4'); return dur

def caption(fr, t, lines, y, size=96, hl=None, t0=0.0, font=OS7):
    k = (tuple(lines), size, str(hl), font)
    if k not in CACHE: CACHE[k] = text_img(lines, size, hl=hl, font=font)
    put(fr, CACHE[k], W / 2, y, sc=0.6 + 0.4 * back((t - t0) / .28), alpha=ease((t - t0) / .15))
CACHE = {}

def flash(fr, a):
    if a > 0: fr.alpha_composite(Image.new('RGBA', (W, H), (255, 255, 255, int(255 * min(1, a)))))

os.makedirs(D + 'out', exist_ok=True)
EVO = ['gorille0', 'gorille1', 'gorille2', 'gorille3', 'gorille4']
CR = {n: crea(n, 860) for n in EVO}
T = {}

# S1 · hook : bébé gorille -> évolution express
def s1(fr, t, i):
    caption(fr, t, ['POV :', 'TA SALLE DEVIENT', 'UN JEU VIDÉO'], 400, 104, hl=['UN JEU VIDÉO'])
    st = [0, 1.3, 1.95, 2.55, 3.05]; k = max(j for j in range(5) if t >= st[j])
    dt = t - st[k]; shake = (6 * math.sin(t * 90)) if (k > 0 and dt < .18) else 0
    sc = (0.85 + 0.15 * back(dt / .3)) if k else (0.7 + 0.3 * back(t / .35))
    put(fr, CR[EVO[k]], W / 2 + shake, 1150, sc=sc * (1 + .05 * k))
    if k and dt < .12: flash(fr, .85 * (1 - dt / .12))
T['s1'] = scene('s1', 3.55, s1)

PH = {k: phone(CAP + v) for k, v in {'crea': '04_crea.jpg', 'plan': '08_plan.jpg', 'sess': '10_sess.jpg', 'fiche': '11_fiche.jpg', 'duel': '13_duelami.jpg', 'dojo': '07_dojo.jpg', 'tro': '14_progres.jpg'}.items()}

def phone_in(fr, t, ph, y=1180, t0=0, sc=1.0):
    e = ease((t - t0) / .45); put(fr, ph, W / 2, y + (1 - e) * 900, sc=sc)

# S2 · quiz
def s2(fr, t, i):
    caption(fr, t, ['1 MINUTE DE QUIZ'], 300, 110, hl=['1 MINUTE DE QUIZ'])
    caption(fr, t, ['ton programme + ta créature'], 430, 62, font=IN8, t0=.35)
    phone_in(fr, t, PH['crea'], 1350, sc=0.95 + .03 * t)
T['s2'] = scene('s2', 4.7, s2)

# S3 · programme + séance
def s3(fr, t, i):
    caption(fr, t, ['TON PROGRAMME', 'SUR MESURE'], 330, 104, hl=['SUR MESURE'])
    caption(fr, t, ['charges suggérées à chaque série'], 525, 54, font=IN8, t0=.4)
    ph = PH['plan'] if t < 1.7 else PH['sess']
    phone_in(fr, t, ph, 1350, t0=0 if t < 1.7 else 1.7, sc=.92)
T['s3'] = scene('s3', 3.85, s3)

# S4 · fiches
def s4(fr, t, i):
    caption(fr, t, ['174 EXERCICES', 'EXPLIQUÉS'], 330, 104, hl=['EXPLIQUÉS'])
    phone_in(fr, t, PH['fiche'], 1350, sc=.92 + .06 * ease(t / 5.4))
T['s4'] = scene('s4', 5.4, s4)

# S5 · duel
SC = text_img(['+180'], 150, fill=GOLD)
def s5(fr, t, i):
    caption(fr, t, ['DÉFIE TES POTES', 'CHAQUE SEMAINE'], 330, 104, hl=['CHAQUE SEMAINE'])
    phone_in(fr, t, PH['duel'], 1350, sc=.92)
    if t > 1.4: put(fr, SC, 820, 900 - 60 * ease((t - 1.4) / .6), sc=.6 + .4 * back((t - 1.4) / .3), rot=-8)
T['s5'] = scene('s5', 3.7, s5)

# S6 · dojo + trophées
def s6(fr, t, i):
    caption(fr, t, ['QUÊTES · TROPHÉES', 'TON DOJO'], 330, 100, hl=['TON DOJO'])
    if t < 1.4: phone_in(fr, t, PH['dojo'], 1350, sc=.92)
    else: phone_in(fr, t, PH['tro'], 1350, t0=1.4, sc=.92)
T['s6'] = scene('s6', 2.85, s6)

# S7 · les 8 formes finales
FIN = ['gorille4', 'loup4', 'panthere4', 'requin4', 'taureau4', 'aigle4', 'lapin4', 'paresseux4']
FC = {n: crea(n, 330) for n in FIN}
def s7(fr, t, i):
    caption(fr, t, ['8 LIGNÉES.'], 300, 120)
    caption(fr, t, ['LAQUELLE ES-TU ?'], 440, 110, hl=['LAQUELLE ES-TU ?'], t0=.5)
    for j, n in enumerate(FIN):
        x = 210 + (j % 3) * 330 if j < 6 else 375 + (j - 6) * 330; y = 760 + (j // 3) * 360
        tj = .1 + j * .09; put(fr, FC[n], x, y, sc=back((t - tj) / .3), alpha=ease((t - tj) / .15))
T['s7'] = scene('s7', 2.65, s7)

# S8 · CTA
BABY = ['gorille0', 'loup0', 'panthere0', 'requin0', 'taureau0', 'aigle0', 'lapin0', 'paresseux0']
BC = {n: crea(n, 230) for n in BABY}
LOGO = text_img(['GYMONSTERS'], 150, hl=['GYMONSTERS'])
def s8(fr, t, i):
    put(fr, LOGO, W / 2, 520, sc=.6 + .4 * back(t / .35), alpha=ease(t / .2))
    caption(fr, t, ['Entraîne-toi. Fais-le évoluer.'], 700, 60, font=IN8, t0=.35)
    for j, n in enumerate(BABY):
        x = 150 + (j % 4) * 260; y = 1000 + (j // 4) * 250
        bob = 10 * math.sin(t * 5 + j)
        put(fr, BC[n], x, y + bob, sc=back((t - .5 - j * .06) / .3))
    caption(fr, t, ['BÊTA GRATUITE'], 1560, 96, hl=['BÊTA GRATUITE'], t0=1.0)
    caption(fr, t, ['lien en bio'], 1690, 70, font=IN8, t0=1.3)
T['s8'] = scene('s8', 4.6, s8)

if os.environ.get('PREVIEW'): sys.exit(0)
order = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']
open(D + 'out/list.txt', 'w').write(''.join(f"file '{D}out/{s}.mp4'\n" for s in order))
dur = sum(T[s] for s in order); print('durée', dur)
# bruitages : whoosh à chaque coupe, impacts sur l'évolution
sr = 44100; a = np.zeros(int(sr * dur) + sr, np.float32); rng = np.random.default_rng(3)
def add(t, x):
    i = int(t * sr); a[i:i + len(x)] += x[:len(a) - i]
def whoosh(l=.35, v=.25):
    n = int(sr * l); x = rng.standard_normal(n).astype(np.float32); x = np.convolve(x, np.ones(30) / 30, 'same')
    env = np.sin(np.linspace(0, np.pi, n)) ** 2; return x * env * v * 6
def hit(v=.6):
    n = int(sr * .45); tt = np.arange(n) / sr; f = 110 * np.exp(-tt * 9) + 45
    return (np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-tt * 7) * v).astype(np.float32)
for tt in [1.3, 1.95, 2.55, 3.05]: add(tt, hit(.55))
c = 0
for s in order[:-1]:
    c += T[s]; add(c - .15, whoosh())
add(c + .5, hit(.7))
a = np.clip(a, -1, 1); import wave
def wav(path, x):
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
wav(D + 'out/sfx.wav', a)
# --- instru originale, 140 BPM, la mineur ---
bpm = 140; bt = 60 / bpm; N = len(a); m = np.zeros(N, np.float32)
def at(t, x, g=1.0):
    i = int(t * sr)
    if i < N: m[i:i + len(x)] += (x[:N - i] * g)
def env(n, dec): return np.exp(-np.arange(n) / sr * dec).astype(np.float32)
def kick():
    n = int(sr * .5); tt = np.arange(n) / sr; f = 150 * np.exp(-tt * 28) + 48
    return (np.sin(2 * np.pi * np.cumsum(f) / sr) * env(n, 6)).astype(np.float32)
def clap():
    n = int(sr * .25); x = rng.standard_normal(n).astype(np.float32); x = x - np.convolve(x, np.ones(8) / 8, 'same')
    return x * env(n, 18) * .5
def hat(l=.06):
    n = int(sr * l); x = rng.standard_normal(n).astype(np.float32); x = x - np.convolve(x, np.ones(3) / 3, 'same')
    return x * env(n, 70) * .25
def b808(f0, l):
    n = int(sr * l); tt = np.arange(n) / sr; x = np.sin(2 * np.pi * f0 * tt) + .3 * np.sin(4 * np.pi * f0 * tt)
    return (np.tanh(x * 1.6) * env(n, 1.6) * .55).astype(np.float32)
def bell(f0, l=.5):
    n = int(sr * l); tt = np.arange(n) / sr
    return ((np.sin(2 * np.pi * f0 * tt) + .4 * np.sin(2 * np.pi * f0 * 2.01 * tt) + .15 * np.sin(2 * np.pi * f0 * 3.98 * tt)) * env(n, 7) * .16).astype(np.float32)
prog = [55.0, 43.65, 49.0, 41.2]  # La Fa Sol Mi
mel = [440, 523.25, 659.25, 523.25, 587.33, 523.25, 493.88, 440]
drop = 1.3; endt = dur - 0.6
nb = int(endt / bt)
for b in range(nb):
    t = b * bt; bar = b // 4; pos = b % 4
    if t < drop:  # intro : cloche seule
        if pos % 2 == 0: at(t, bell(mel[b % 8]), .9)
        continue
    if pos in (0,) or (pos == 2 and bar % 2 == 1): at(t, kick())
    if pos == 2 and bar % 2 == 0: at(t + bt * .5, kick(), .8)
    if pos in (1, 3): at(t, clap())
    for h in range(2): at(t + h * bt / 2, hat())
    if bar % 2 == 1 and pos == 3:
        for h in range(4): at(t + h * bt / 4, hat(.04), .8)
    if pos == 0: at(t, b808(prog[bar % 4], bt * 4))
    at(t, bell(mel[b % 8]), .55)
at(drop, kick(), 1.2)
m = m / (np.abs(m).max() + 1e-6) * .9
wav(D + 'out/music.wav', m)
VO = D + 'vo.m4a'
fc = ("[2:a]highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit=2[vo][sc];"
      "[1:a]volume=0.27[mu];[mu][sc]sidechaincompress=threshold=0.04:ratio=6:attack=15:release=250[mud];"
      "[3:a]volume=0.9[fx];[vo][mud][fx]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', D + 'out/list.txt', '-i', D + 'out/music.wav', '-i', VO, '-i', D + 'out/sfx.wav',
                '-filter_complex', fc, '-map', '0:v', '-map', '[aout]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(dur), '-movflags', '+faststart', D + 'out/_final.tmp.mp4'], check=True)
os.replace(D + 'out/_final.tmp.mp4', D + 'gymonsters_video1_voix.mp4')
# version instru seule (sans voix) pour TikTok avec un son tendance
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', D + 'out/list.txt', '-i', D + 'out/music.wav', '-i', D + 'out/sfx.wav',
                '-filter_complex', '[1:a]volume=0.8[m];[2:a]volume=0.9[f];[m][f]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]', '-map', '0:v', '-map', '[a]',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', str(dur), '-movflags', '+faststart', D + 'out/_final2.tmp.mp4'], check=True)
os.replace(D + 'out/_final2.tmp.mp4', D + 'gymonsters_video1_instru.mp4'); print('ok')
