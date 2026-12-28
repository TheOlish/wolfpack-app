"""Pub TikTok n°3 « Le duel du couple » — 1080x1920, 30 i/s, ~21 s.
Images clés Dreamina (keys/), vrais écrans de l'appli (cap/), créatures de l'appli.
Pas d'avant/après physique (règle TikTok Ads) : la transformation, c'est la créature qui évolue.
Un plan animé (Flow) se branche en déposant clips/<nom de l'image clé>.mp4 (k3_6h, k4_tapis)."""
import os, subprocess, numpy as np, cv2, wave
from PIL import Image, ImageDraw
__file__ = os.path.abspath(__file__)
_src = open(os.path.dirname(__file__) + '/../pub_anime/render_anime.py').read()
exec(_src.split('\nP = {')[0])          # helpers communs : kb, txt, put, cap, tint, vign, Clip, scene, rgba_file…
_aud = _src[_src.index('env = lambda'):_src.index('add(fx, 0, drone')]
_beat = _src[_src.index('def kick():'):_src.index('prog = [')]

PK, PB, BLUE = (255, 120, 190), (40, 10, 30), (110, 170, 255)
KEY = {n: load(n) for n in ['k1_elle', 'k2_lui_choc', 'k3_6h', 'k4_tapis']}
DUEL = cv2.cvtColor(cv2.imread(D + 'cap/duel.jpg'), cv2.COLOR_BGR2RGB)          # 1080x2338
CR = R + 'creatures/'
WOLF = [rgba_file(CR + f'loup{i}.png', 720) for i in range(3)]
BULL = rgba_file(CR + 'taureau2.png', 520)
T = []
VAR = os.environ.get('VAR', 'A')   # accroche : A = POV, B = score choc
HOOK = {'A': ["POV : ta copine t'a défié", 'sur une appli de muscu'], 'B': ['Elle m\'a mis 520 à 180', 'cette semaine…']}[VAR]

def phone(name, scr):
    """incruste l'écran scr (RGB, ratio 9:19.5) dans le téléphone vert de l'image clé"""
    img = KEY[name].copy(); q = np.load(K + name + '_quad.npy')
    m = cv2.GaussianBlur(cv2.dilate(cv2.imread(K + name + '_mask.png', 0), np.ones((9, 9), np.uint8)), (5, 5), 0).astype(np.float32)[..., None] / 255
    mx = np.maximum(img[..., 0], img[..., 2]); img[..., 1] = np.minimum(img[..., 1], mx + 6)
    sh, sw = scr.shape[:2]; Hm = cv2.getPerspectiveTransform(np.float32([[0, 0], [sw, 0], [sw, sh], [0, sh]]), q)
    wp = cv2.warpPerspective(scr, Hm, (W, H)).astype(np.float32)
    glow = cv2.resize(cv2.GaussianBlur(cv2.resize(wp, (W // 4, H // 4)), (0, 0), 16), (W, H))
    return (img.astype(np.float32) * (1 - m) + wp * m + glow * .3 * (1 - m)).clip(0, 255).astype(np.uint8)
TOP = DUEL[60:1950, 130:950]                            # écran duel recadré : scores lisibles dans le téléphone
PH1, PH2 = phone('k1_elle', TOP), phone('k2_lui_choc', TOP)

def sub(fr, t, key, lines, y, size=86, t0=.0, **kw):
    """sous-titre façon TikTok : texte blanc sur bandeau noir arrondi"""
    if key not in TX: TX[key] = txt(lines, size, stroke=0, hl={l: (0, 0, 0, 215) for l in lines}, **kw)
    put(fr, TX[key], W / 2, y, sc=.8 + .2 * back((t - t0) / .22), al=ease((t - t0) / .1))

# 1 · HOOK : elle montre le score, texte dès la 1re image
def s1(t):
    fr = kb(PH1, 1.04 + .05 * ease(t / 2.2), 10 * t, -8 * t); vign(fr, .45)
    sub(fr, t, 'h1', HOOK, 300, 74)
    return fr
T.append(('s1', scene('s1', 2.2, s1)))

# 2 · lui, choqué
def s2(t):
    dx, dy = shake(t, 26); fr = kb(PH2, 1.06 + .1 * ease(t / 2.4), dx, dy); vign(fr, .5)
    tint(fr, (255, 255, 255), max(0, .7 - t / .12))
    sub(fr, t, 'h2', ['…et ça fait 3 semaines', "qu'elle m'éclate"], 300, 78, t0=.1)
    return fr
T.append(('s2', scene('s2', 2.4, s2)))

# 3 · le vrai écran du duel, défilement + règles
def chip(fr, t, key, label, y, t0, col):
    if key not in TX: TX[key] = txt([label], 44, font=IN8, stroke=0, hl={label: col + (240,)})
    put(fr, TX[key], 575, y, sc=.6 + .4 * back((t - t0) / .25), al=ease((t - t0) / .1))
def s3(t):
    u = ease((t - .3) / 1.0); off = int(u * (DUEL.shape[0] - H)); fr = DUEL[off:off + H].copy()
    tint(fr, (255, 255, 255), max(0, .6 - t / .12))
    if t < 2.35: sub(fr, t, 'r1', ['Chaque séance = des points'], 1780, 70, t0=.1)
    else: sub(fr, t, 'r2', ['Chaque lundi, un gagnant'], 1780, 70, t0=2.35)
    for j, (lb, t0) in enumerate([('+100 / séance', 1.4), ('+50 cardio', 1.65), ('+10 / quête', 1.9)]): chip(fr, t, f'c{j}', lb, 981 + 86 * j - (DUEL.shape[0] - H - off), t0, (60, 120, 255))
    return fr
T.append(('s3', scene('s3', 3.2, s3)))

# 4 · le loup boude
yy3, xx3 = np.mgrid[0:H, 0:W].astype(np.float32)
BGD = (np.zeros((H, W, 3)) + (12, 12, 20) + np.exp(-(((xx3 - W / 2) / 520) ** 2 + ((yy3 - 1000) / 700) ** 2))[..., None] * np.array([40, 50, 80])).clip(0, 255).astype(np.uint8)
GRAYW = WOLF[0].copy(); g = cv2.cvtColor(GRAYW[..., :3], cv2.COLOR_RGB2GRAY); GRAYW[..., :3] = (np.stack([g] * 3, -1) * .75).astype(np.uint8)
def rain(fr, t):
    rr = np.random.default_rng(int(t * 30))
    for _ in range(60):
        x, y = rr.integers(0, W), rr.integers(0, H); cv2.line(fr, (x, y), (x - 8, y + 50), (120, 130, 160), 2, cv2.LINE_AA)
def s4(t):
    fr = BGD.copy(); rain(fr, t)
    put(fr, GRAYW, W / 2 + 6 * np.sin(t * 2), 1030 + 8 * np.sin(t * 3), sc=1.0)
    sub(fr, t, 'b1', ['Même mon loup', 'me faisait la tête'], 330, 80, t0=.15)
    return fr
T.append(('s4', scene('s4', 2.0, s4)))

# 5 · 6 h du matin
C5 = Clip('k3_6h', 0.5, 2.6)
def s5(t):
    base = C5.frame(t) if C5.ok else kb(KEY['k3_6h'], 1.12 - .08 * ease(t / 2.6), 0, 20 - 40 * ease(t / 2.6))
    dx, dy = shake(t, 18); fr = kb(base, 1.0, dx, dy); vign(fr, .45); tint(fr, (255, 255, 255), max(0, .8 - t / .1))
    cap(fr, t, 'six', ['6H DU MAT.'], 300, 118, t0=.05, font=DG, fill=BLUE)
    sub(fr, t, 'six2', ["Plus d'excuses."], 1700, 76, t0=.7)
    return fr
T.append(('s5', scene('s5', 2.6, s5)))

# 6 · évolution du loup (art de l'appli)
BGE = (np.zeros((H, W, 3)) + (14, 10, 26) + np.exp(-(((xx3 - W / 2) / 460) ** 2 + ((yy3 - 1050) / 640) ** 2))[..., None] * np.array([80, 50, 170])).clip(0, 255).astype(np.uint8)
ANG = np.random.default_rng(3).uniform(0, 2 * np.pi, 70)
def s6(t):
    fr = BGE.copy(); k = 0 if t < .8 else 1 if t < 1.6 else 2; u = t - (0, .8, 1.6)[k]
    for a in ANG:
        r0 = 380 + 500 * ((t * 1.7 + a) % 1); c, s = np.cos(a), np.sin(a)
        cv2.line(fr, (int(W / 2 + c * r0), int(1050 + s * r0)), (int(W / 2 + c * (r0 + 140)), int(1050 + s * (r0 + 140))), (170, 140, 255), 3, cv2.LINE_AA)
    jit = 10 * np.sin(t * 60) if u > .5 and k < 2 else 0
    put(fr, WOLF[k], W / 2 + jit, 1050, sc=.75 + .25 * back(u / .3))
    if k > 0: tint(fr, (255, 255, 255), max(0, 1 - u / .2))
    cap(fr, t, 'sem4', ['SEMAINE 4'], 300, 120, t0=.05, font=DG, fill=(255, 210, 90))
    if k == 2: cap(fr, u, 'evo', ['IL ÉVOLUE.'], 1720, 120, t0=.1, font=DG)
    return fr
T.append(('s6', scene('s6', 2.6, s6)))

# 7 · ensemble sur les tapis, le score se retourne
C7 = Clip('k4_tapis', 0.5, 2.8)
def s7(t):
    base = C7.frame(t) if C7.ok else kb(KEY['k4_tapis'], 1.04 + .06 * ease(t / 2.8), -15 * t, 0)
    fr = base.copy(); vign(fr, .4); tint(fr, (255, 255, 255), max(0, .6 - t / .12))
    sub(fr, t, 'sem5', ['Semaine 5.'], 230, 80, t0=.05)
    u = ease((t - .5) / 1.3); a, b = int(180 + 430 * u), int(520 + 70 * u)
    key = f'sc{a}_{b}'
    if key not in TX: TX[key] = txt([f'TOI {a}  –  {b} LÉA'], 70, font=DG, stroke=0, hl={f'TOI {a}  –  {b} LÉA': (0, 0, 0, 220)})
    put(fr, TX[key], W / 2, 1640, sc=.7 + .3 * back((t - .4) / .25), al=ease((t - .4) / .1))
    if t > 1.9: cap(fr, t, 'mene', ['JE MÈNE.'], 1790, 80, t0=1.9, font=DG, fill=(120, 230, 140))
    return fr
T.append(('s7', scene('s7', 2.8, s7)))

# 8 · carte de fin
def arrow(size):
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = size
    d.line([(s / 2, s * .1), (s / 2, s * .8)], fill=(255, 255, 255, 255), width=int(s * .14))
    d.polygon([(s * .18, s * .55), (s * .82, s * .55), (s / 2, s * .95)], fill=(255, 255, 255, 255)); return np.array(im)
ARR = arrow(90); W2 = rgba_file(CR + 'loup2.png', 520)
def s8(t):
    fr = BGE.copy(); tint(fr, (255, 255, 255), max(0, 1 - t / .25))
    put(fr, W2, W / 2 - 240, 1060 + 10 * np.sin(t * 3), sc=.5 + .5 * back((t - .2) / .3), al=ease((t - .2) / .15))
    put(fr, BULL, W / 2 + 240, 1060 + 10 * np.sin(t * 3 + 1), sc=.5 + .5 * back((t - .35) / .3), al=ease((t - .35) / .15))
    cap(fr, t, 'vs', ['VS'], 1300, 100, t0=.5, font=DG, fill=(200, 200, 220))
    cap(fr, t, 'logo', ['GYMONSTERS'], 470, 112, t0=.05, font=DG, fill=(255, 210, 90))
    cap(fr, t, 'def', ['Défie qui tu veux.'], 640, 80, t0=.4)
    cap(fr, t, 'free', ['Gratuit · Bêta ouverte'], 1450, 56, t0=1.0, font=IN8, stroke=0)
    sub(fr, t, 'qui', ['Qui gagne chez vous ?'], 1660, 76, t0=1.4)
    if t > 1.7: put(fr, ARR, W / 2, 1790 + 14 * np.sin(t * 8), al=ease((t - 1.7) / .15))
    return fr
T.append(('s8', scene('s8', 3.2, s8)))

if os.environ.get('PREVIEW'): raise SystemExit
dur = sum(d for _, d in T); starts = np.cumsum([0] + [d for _, d in T])[:-1]; S = dict(zip([n for n, _ in T], starts))
open(OUT + 'list.txt', 'w').write(''.join(f"file '{n}.mp4'\n" for n, _ in T))

sr = 44100; N = int(sr * (dur + .5)); rng = np.random.default_rng(11)
fx = np.zeros(N, np.float32); mu = np.zeros(N, np.float32)
def add(buf, t, x, g=1.):
    i = int(t * sr)
    if 0 <= i < N: buf[i:i + len(x)] += x[:N - i] * g
exec(_aud); exec(_beat)
add(fx, .02, pop(.6)); add(fx, .05, boom(.35, 70))
add(fx, S['s2'], boom(.8, 110)); add(fx, S['s2'] + .05, whoosh(.25, .5))
for k, tt in enumerate([1.6, 1.9, 2.2]): add(fx, S['s3'] + tt, ding(1046.5 * 1.26 ** k, .28))
add(fx, S['s3'] + 2.4, pop(.5))
add(fx, S['s4'] + .1, drone(1.8, 46, .3))
add(fx, S['s5'], boom(1.0, 80)); add(fx, S['s5'] + .05, growl(1.0, .3))
for k in range(3): add(fx, S['s6'] + (0, .8, 1.6)[k], boom(.6 + .2 * k, 90 + 20 * k)); add(fx, S['s6'] + (0, .8, 1.6)[k] - .15, whoosh(.2, .5))
add(fx, S['s7'] + 1.9, ding(1568, .35))
add(fx, S['s8'], gong(.7)); add(fx, S['s8'] + 1.4, pop(.5))

# instru : tension légère au début, drop à 6 h du matin, coupe sur la carte de fin
bpm = 140; bt = 60 / bpm; prog = [49.0, 41.2, 43.65, 36.7]; mel = [392, 466.16, 587.33, 523.25, 466.16, 440, 392, 349.23]
b = 0; t0, t1 = 0.0, S['s8'] + .2
while t0 + b * bt < t1:
    t = t0 + b * bt; bar, pos = b // 4, b % 4; big = t >= S['s5']; calm = S['s4'] <= t < S['s5']
    if calm: b += 1; continue
    if big and (pos == 0 or (pos == 2 and bar % 2)): add(mu, t, kick())
    if not big and pos == 0: add(mu, t, kick(), .6)
    if pos in (1, 3) and big: add(mu, t, clap())
    for h in range(1 + 3 * big): add(mu, t + h * bt / (1 + 3 * big), hat())
    if pos == 0: add(mu, t, b808(prog[bar % 4], bt * 4), .8 + .4 * big)
    if big: add(mu, t, pluck(mel[b % 8] * 2))
    b += 1
mu = mu / (np.abs(mu).max() + 1e-6) * .55
mix = np.tanh((fx * .9 + mu) * 1.1)
def wav(path, x):
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
wav(OUT + 'mix.wav', mix)
fin = D + ('gymonsters_pub_duel.mp4' if VAR == 'A' else f'gymonsters_pub_duel_{VAR}.mp4')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', OUT + 'list.txt', '-i', OUT + 'mix.wav',
                '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-ar', '48000', '-t', f'{dur:.2f}', '-movflags', '+faststart', OUT + '_fin.tmp.mp4'], check=True)
os.replace(OUT + '_fin.tmp.mp4', fin); print('ok', round(dur, 2))
