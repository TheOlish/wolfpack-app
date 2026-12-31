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
# formes 3 et plus jamais montrées : silhouette mystère du site à la place (comme gymonsters.app)
WOLF = [rgba_file(CR + f'loup{i}.png', 720) for i in range(2)] + [None]
def mystere(a):                      # silhouette violette floue, liseré or : la forme se devine, aucun détail
    a = cv2.copyMakeBorder(a, 160, 160, 160, 160, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
    al = cv2.GaussianBlur(a[..., 3], (0, 0), 18).astype(np.float32) / 255
    halo = cv2.GaussianBlur(a[..., 3], (0, 0), 45).astype(np.float32) / 255
    rim = np.clip(halo * 1.6 - al, 0, 1)
    o = np.zeros_like(a)
    o[..., :3] = (np.array([40, 22, 95]) * al[..., None] + np.array([255, 200, 90]) * rim[..., None]) / np.maximum(al + rim, 1e-3)[..., None]
    o[..., 3] = (np.clip(al + rim * .7, 0, 1) * 255).astype(np.uint8); return o
WOLF[2] = mystere(rgba_file(CR + 'loup2.png', 720))
BULL = rgba_file(CR + 'taureau1.png', 520)
T = []
VAR = os.environ.get('VAR', 'A')   # accroche : A = POV, B = score choc
HOOK = {'A': ["Ma copine m'a défié", 'sur une appli de muscu'], 'B': ['Elle m\'a mis 520 à 180', 'cette semaine…']}[VAR]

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
def phone_back(img, q, grow=26):
    """remplace l'écran vert (vu de face) par le dos du téléphone ; les doigts restent devant"""
    c = q.mean(0); qe = (c + (q - c) * (1 + grow / np.linalg.norm(q - c, axis=1).mean())).astype(np.float32)
    BW, BH = 800, 1700
    b = np.zeros((BH, BW, 3), np.float32)
    gx = np.linspace(0, 1, BW)[None, :, None]; gy = np.linspace(0, 1, BH)[:, None, None]
    b[:] = np.array([38, 36, 44]) + 30 * np.exp(-((gx - .28) / .12) ** 2) * (1 - .5 * gy) + 14 * gy * np.array([1.4, .6, 1.0])
    b = b.clip(0, 255).astype(np.uint8)
    cv2.rectangle(b, (0, 0), (BW - 1, BH - 1), (20, 20, 24), 18, cv2.LINE_AA)
    # bloc photo en haut à gauche (vu de dos)
    x, y, s = 60, 60, 300
    cv2.rectangle(b, (x, y), (x + s, y + s), (60, 58, 66), -1, cv2.LINE_AA); cv2.rectangle(b, (x, y), (x + s, y + s), (18, 18, 22), 8, cv2.LINE_AA)
    for cx, cy in [(x + 85, y + 85), (x + 85, y + 215), (x + 215, y + 150)]:
        cv2.circle(b, (cx, cy), 62, (12, 12, 16), -1, cv2.LINE_AA); cv2.circle(b, (cx, cy), 62, (90, 90, 100), 5, cv2.LINE_AA)
        cv2.circle(b, (cx, cy), 30, (30, 34, 60), -1, cv2.LINE_AA); cv2.circle(b, (cx - 10, cy - 10), 9, (170, 180, 230), -1, cv2.LINE_AA)
    cv2.circle(b, (x + 225, y + 255), 16, (200, 200, 170), -1, cv2.LINE_AA)
    Hm = cv2.getPerspectiveTransform(np.float32([[0, 0], [BW, 0], [BW, BH], [0, BH]]), qe)
    wb = cv2.warpPerspective(b, Hm, (img.shape[1], img.shape[0]))
    poly = np.zeros(img.shape[:2], np.uint8); cv2.fillConvexPoly(poly, qe.astype(np.int32), 255)
    hsv = cv2.cvtColor(img, cv2.COLOR_RGB2HSV)
    green = cv2.inRange(hsv, (40, 80, 60), (85, 255, 255))
    skin = cv2.inRange(hsv, (0, 35, 70), (30, 255, 255)) & ~green
    skin = cv2.morphologyEx(skin, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(skin); keep = np.zeros_like(skin)
    for i in range(1, n):
        if st[i, 4] > 3000: keep[lab == i] = 255
    keep = cv2.dilate(keep, np.ones((11, 11), np.uint8))
    m = cv2.GaussianBlur((poly & ~keep).astype(np.float32), (5, 5), 0)[..., None] / 255
    out = img.copy(); mx = np.maximum(out[..., 0], out[..., 2]); near = cv2.dilate(poly, np.ones((61, 61), np.uint8)) > 0
    out[..., 1] = np.where(near, np.minimum(out[..., 1], mx + 6), out[..., 1])
    return (out * (1 - m) + wb * m).astype(np.uint8)
PH1 = phone('k1_elle', TOP)
PH2 = phone_back(KEY['k2_lui_choc'], np.load(K + 'k2_lui_choc_quad.npy'))   # vu de face : on voit le dos du téléphone

def txt_box(lines, size, font=OS7, fill=(255, 255, 255)):
    """bandeaux d'abord, texte ensuite (sinon le bandeau d'une ligne mange les cédilles de la précédente)"""
    f = F(font, size); pad = 30; lh = int(size * 1.12); ws = [f.getbbox(l)[2] for l in lines]
    im = Image.new('RGBA', (max(ws) + 2 * pad + 40, lh * len(lines) + 2 * pad), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for i, l in enumerate(lines):
        x = (im.width - ws[i]) // 2; y = pad + i * lh; d.rounded_rectangle([x - 20, y + size * .08, x + ws[i] + 20, y + size * 1.16], 16, fill=(0, 0, 0, 215))
    for i, l in enumerate(lines):
        x = (im.width - ws[i]) // 2; y = pad + i * lh; d.text((x, y), l, font=f, fill=fill)
    return np.array(im)
def sub(fr, t, key, lines, y, size=86, t0=.0, **kw):
    """sous-titre façon TikTok : texte blanc sur bandeau noir arrondi"""
    if key not in TX: TX[key] = txt_box(lines, size, **kw)
    put(fr, TX[key], W / 2, y, sc=.8 + .2 * back((t - t0) / .22), al=ease((t - t0) / .1))

# 1 · HOOK : elle montre le score, texte dès la 1re image
def s1(t):
    fr = kb(PH1, 1.04 + .05 * ease(t / 2.2), 10 * t, -8 * t); vign(fr, .45)
    sub(fr, t, 'h1', HOOK, 300, 74)
    return fr
T.append(('s1', scene('s1', 2.2 if VAR == 'A' else 3.3, s1)))

# 2 · lui, choqué
def s2(t):
    dx, dy = shake(t, 26); fr = kb(PH2, 1.06 + .1 * ease(t / 2.4), dx, dy); vign(fr, .5)
    tint(fr, (255, 255, 255), max(0, .7 - t / .12))
    sub(fr, t, 'h2', ['…et ça fait 3 semaines', "qu'elle m'éclate"], 1800, 78, t0=.1)
    return fr
T.append(('s2', scene('s2', 2.5, s2)))

# 3 · le vrai écran du duel, défilement + règles
def chip(fr, t, key, label, y, t0, col):
    if key not in TX: TX[key] = txt([label], 44, font=IN8, stroke=0, hl={label: col + (240,)})
    put(fr, TX[key], 575, y, sc=.6 + .4 * back((t - t0) / .25), al=ease((t - t0) / .1))
def s3(t):
    u = ease((t - .3) / 1.0); off = int(u * (DUEL.shape[0] - H)); fr = DUEL[off:off + H].copy()
    tint(fr, (255, 255, 255), max(0, .6 - t / .12))
    if t < 2.05: sub(fr, t, 'r1', ['Chaque séance = des points'], 1780, 70, t0=.1)
    else: sub(fr, t, 'r2', ['Chaque lundi, un gagnant'], 1780, 70, t0=2.05)
    for j, (lb, t0) in enumerate([('+100 / séance', 1.4), ('+50 cardio', 1.65), ('+10 / quête', 1.9)]): chip(fr, t, f'c{j}', lb, 981 + 86 * j - (DUEL.shape[0] - H - off), t0, (60, 120, 255))
    return fr
T.append(('s3', scene('s3', 3.9, s3)))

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
T.append(('s4', scene('s4', 2.6, s4)))

# 5 · 6 h du matin
C5 = Clip('k3_6h', 0.4, 3.3, speed=1.25)
def s5(t):
    base = C5.frame(t) if C5.ok else kb(KEY['k3_6h'], 1.12 - .08 * ease(t / 3.3), 0, 20 - 40 * ease(t / 3.3))
    dx, dy = shake(t, 18); fr = kb(base, 1.0, dx, dy); vign(fr, .45); tint(fr, (255, 255, 255), max(0, .8 - t / .1))
    cap(fr, t, 'six', ['6H DU MAT.'], 300, 118, t0=1.0, font=DG, fill=BLUE)
    sub(fr, t, 'six2', ["Plus d'excuses."], 1700, 76, t0=2.45)
    return fr
T.append(('s5', scene('s5', 3.3, s5)))

# 6 · évolution du loup (art de l'appli)
BGE = (np.zeros((H, W, 3)) + (14, 10, 26) + np.exp(-(((xx3 - W / 2) / 460) ** 2 + ((yy3 - 1050) / 640) ** 2))[..., None] * np.array([80, 50, 170])).clip(0, 255).astype(np.uint8)
ANG = np.random.default_rng(3).uniform(0, 2 * np.pi, 70)
def s6(t):
    fr = BGE.copy(); k = 0 if t < .7 else 1 if t < 1.35 else 2; u = t - (0, .7, 1.35)[k]
    for a in ANG:
        r0 = 380 + 500 * ((t * 1.7 + a) % 1); c, s = np.cos(a), np.sin(a)
        cv2.line(fr, (int(W / 2 + c * r0), int(1050 + s * r0)), (int(W / 2 + c * (r0 + 140)), int(1050 + s * (r0 + 140))), (170, 140, 255), 3, cv2.LINE_AA)
    jit = 10 * np.sin(t * 60) if u > .5 and k < 2 else 0
    put(fr, WOLF[k], W / 2 + jit, 1050, sc=.75 + .25 * back(u / .3))
    if k > 0: tint(fr, (255, 255, 255), max(0, 1 - u / .2))
    cap(fr, t, 'sem4', ['SEMAINE 4'], 300, 120, t0=.05, font=DG, fill=(255, 210, 90))
    if k == 2:
        cap(fr, u, 'qm', ['?'], 1050, 260, t0=.05, font=DG, fill=(255, 210, 90))
        cap(fr, u, 'evo', ['IL ÉVOLUE.'], 1720, 120, t0=.1, font=DG)
    return fr
T.append(('s6', scene('s6', 2.6, s6)))

# 7 · ensemble sur les tapis, le score se retourne
C7 = Clip('k4_tapis', 0.2, 2.8)
def s7(t):
    base = C7.frame(t) if C7.ok else kb(KEY['k4_tapis'], 1.04 + .06 * ease(t / 2.8), -15 * t, 0)
    fr = base.copy(); vign(fr, .4); tint(fr, (255, 255, 255), max(0, .6 - t / .12))
    sub(fr, t, 'sem5', ['Semaine 5.'], 1480, 80, t0=.05)
    u = ease((t - .5) / 1.3); a, b = int(180 + 430 * u), int(520 + 70 * u)
    key = f'sc{a}_{b}'
    if key not in TX: TX[key] = txt([f'TOI {a}  –  {b} LÉA'], 70, font=DG, stroke=0, hl={f'TOI {a}  –  {b} LÉA': (0, 0, 0, 220)})
    put(fr, TX[key], W / 2, 1640, sc=.7 + .3 * back((t - .4) / .25), al=ease((t - .4) / .1))
    if t > 1.65: cap(fr, t, 'mene', ['JE MÈNE.'], 1790, 80, t0=1.65, font=DG, fill=(120, 230, 140))
    return fr
T.append(('s7', scene('s7', 2.8, s7)))

# 8 · carte de fin
def arrow(size):
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = size
    d.line([(s / 2, s * .1), (s / 2, s * .8)], fill=(255, 255, 255, 255), width=int(s * .14))
    d.polygon([(s * .18, s * .55), (s * .82, s * .55), (s / 2, s * .95)], fill=(255, 255, 255, 255)); return np.array(im)
ARR = arrow(90); W2 = rgba_file(CR + 'loup1.png', 520)
def s8(t):
    fr = BGE.copy(); tint(fr, (255, 255, 255), max(0, 1 - t / .25))
    put(fr, W2, W / 2 - 240, 1060 + 10 * np.sin(t * 3), sc=.5 + .5 * back((t - .2) / .3), al=ease((t - .2) / .15))
    put(fr, BULL, W / 2 + 240, 1060 + 10 * np.sin(t * 3 + 1), sc=.5 + .5 * back((t - .35) / .3), al=ease((t - .35) / .15))
    cap(fr, t, 'vs', ['VS'], 1300, 100, t0=.5, font=DG, fill=(200, 200, 220))
    cap(fr, t, 'logo', ['GYMONSTERS'], 470, 112, t0=.05, font=DG, fill=(255, 210, 90))
    cap(fr, t, 'def', ['Défie qui tu veux.'], 640, 80, t0=1.25)
    cap(fr, t, 'free', ['Gratuit · Bêta ouverte'], 1450, 56, t0=1.0, font=IN8, stroke=0)
    sub(fr, t, 'qui', ['Qui gagne chez vous ?'], 1660, 76, t0=2.65)
    if t > 2.9: put(fr, ARR, W / 2, 1790 + 14 * np.sin(t * 8), al=ease((t - 2.9) / .15))
    return fr
T.append(('s8', scene('s8', 3.8, s8)))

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
add(fx, S['s4'] + .1, drone(2.4, 46, .3))
add(fx, S['s5'], boom(1.0, 80)); add(fx, S['s5'] + .05, growl(1.0, .3))
for k in range(3): add(fx, S['s6'] + (0, .7, 1.35)[k], boom(.6 + .2 * k, 90 + 20 * k)); add(fx, S['s6'] + (0, .7, 1.35)[k] - .15, whoosh(.2, .5))
add(fx, S['s7'] + 1.65, ding(1568, .35))
add(fx, S['s8'], gong(.7)); add(fx, S['s8'] + 2.65, pop(.5))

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
# voix off (Gemini TTS, voix « Enzo ») : une réplique par plan, musique baissée dessous
vo = np.zeros(N, np.float32)
def rd(path):
    w = wave.open(path); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close(); return x / (np.abs(x).max() + 1e-6) * .8
for sc_, f_, off in [('s1', 's1' if VAR == 'A' else 's1B', .05), ('s2', 's2', .1), ('s3', 's3', .15), ('s4', 's4', .15), ('s5', 's5', .1),
                     ('s6', 's6', .05), ('s7', 's7', .1), ('s8', 's8', .1)]:
    add(vo, S[sc_] + off, rd(D + 'vo/' + f_ + '.wav'))
env_ = np.convolve(np.abs(vo), np.ones(4410) / 4410, 'same'); duck = 1 - .6 * np.clip(env_ / .05, 0, 1)
mix = np.tanh((fx * .55 * duck + mu * duck + vo * 1.15) * 1.1)
def wav(path, x):
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
wav(OUT + 'mix.wav', mix)
fin = D + ('gymonsters_pub_duel.mp4' if VAR == 'A' else f'gymonsters_pub_duel_{VAR}.mp4')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', OUT + 'list.txt', '-i', OUT + 'mix.wav',
                '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-ar', '48000', '-t', f'{dur:.2f}', '-movflags', '+faststart', OUT + '_fin.tmp.mp4'], check=True)
os.replace(OUT + '_fin.tmp.mp4', fin); print('ok', round(dur, 2))
