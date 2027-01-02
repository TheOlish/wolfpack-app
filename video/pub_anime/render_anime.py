"""Pub anime « Ton arc commence » — animatique 1080x1920, 30 i/s.
Images fixes animées (zoom, secousses, éclairs) ; on remplacera les plans par les clips Kling/Seedance
en déposant clips/<plan>.mp4 (même nom que l'image clé, ex. clips/p1_canape.mp4)."""
import os, subprocess, numpy as np, cv2, wave
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1080, 1920, 30
D = os.path.dirname(os.path.abspath(__file__)) + '/'; R = D + '../../'; K = D + 'keys/'; OUT = D + 'out/'
os.makedirs(OUT, exist_ok=True)
FD = R + 'video/fonts/'
F = lambda n, s: ImageFont.truetype(FD + n + '.ttf', s)
OS7, DG, IN8 = 'oswald-latin-700-normal', 'dela-gothic-one-latin-400-normal', 'inter-latin-800-normal'
ease = lambda t: 1 - (1 - max(0., min(1., t))) ** 3
back = lambda t: (lambda x: 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2)(max(0., min(1., t)))

def load(n):
    return cv2.cvtColor(cv2.imread(K + n + '.jpg'), cv2.COLOR_BGR2RGB)

def kb(img, z, dx=0., dy=0., rot=0.):
    """zoom z autour du centre + décalage (px)"""
    M = cv2.getRotationMatrix2D((W / 2, H / 2), rot, z); M[0, 2] += dx; M[1, 2] += dy
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)

def txt(lines, size, font=OS7, fill=(255, 255, 255), stroke=8, hl=None):
    f = F(font, size); pad = 30; lh = int(size * 1.12)
    ws = [f.getbbox(l)[2] for l in lines]
    im = Image.new('RGBA', (max(ws) + 2 * pad + 40, lh * len(lines) + 2 * pad), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for i, l in enumerate(lines):
        x = (im.width - ws[i]) // 2; y = pad + i * lh
        if hl and l in hl: d.rounded_rectangle([x - 20, y + size * .08, x + ws[i] + 20, y + size * 1.16], 16, fill=hl[l])
        d.text((x, y), l, font=f, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))
    return np.array(im)
TX = {}
def put(fr, rgba, cx, cy, sc=1., al=1.):
    if sc <= .02 or al <= .01: return
    if sc != 1: rgba = cv2.resize(rgba, (max(1, int(rgba.shape[1] * sc)), max(1, int(rgba.shape[0] * sc))), interpolation=cv2.INTER_LINEAR)
    h, w = rgba.shape[:2]; x0, y0 = int(cx - w / 2), int(cy - h / 2)
    xa, ya, xb, yb = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + h)
    if xa >= xb or ya >= yb: return
    s = rgba[ya - y0:yb - y0, xa - x0:xb - x0]; a = s[..., 3:4].astype(np.float32) / 255 * al
    fr[ya:yb, xa:xb] = (fr[ya:yb, xa:xb] * (1 - a) + s[..., :3] * a).astype(np.uint8)
# Zone sûre TikTok (2 janv. 2027, retour d'Oli) : à droite les boutons (like, commentaires…), en bas le pseudo,
# la légende et l'étiquette IA, en haut la barre de recherche. Tout texte reste dans ce cadre, centré dessus.
SAFE = dict(x0=70, x1=930, y0=250, y1=1380)
def safe_put(fr, rgba, y, sc=1., al=1.):
    h, w = rgba.shape[:2]; fit = min(1., (SAFE['x1'] - SAFE['x0']) / w, (SAFE['y1'] - SAFE['y0']) / h)
    hh = h * fit / 2; y = min(max(y, SAFE['y0'] + hh), SAFE['y1'] - hh)
    put(fr, rgba, (SAFE['x0'] + SAFE['x1']) / 2, y, sc=sc * fit, al=al)
def cap(fr, t, key, lines, y, size=110, t0=.15, **kw):
    if key not in TX: TX[key] = txt(lines, size, **kw)
    safe_put(fr, TX[key], y, sc=.55 + .45 * back((t - t0) / .3), al=ease((t - t0) / .15))
def tint(fr, col, a):
    if a > 0: fr[:] = (fr * (1 - a) + np.array(col, np.float32) * a).astype(np.uint8)
def vign(fr, s=.55):
    fr[:] = (fr * VIG[..., None] ** s).astype(np.uint8)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
VIG = np.clip(1.25 - ((xx - W / 2) / (W * .75)) ** 2 - ((yy - H / 2) / (H * .7)) ** 2, 0, 1)
shake = lambda t, a, f=37: (a * np.sin(t * f * 2.1) * np.exp(-t * 6), a * np.cos(t * f * 1.7) * np.exp(-t * 6))

def rgba_file(p, size):
    """charge une image détourée et la redimensionne en alpha prémultiplié :
    sans ça, le noir des pixels transparents bave sur les bords (liseré sombre et crénelé)"""
    im = np.array(Image.open(p).convert('RGBA')).astype(np.float32); r = size / max(im.shape[:2])
    a = im[..., 3:4] / 255; pm = np.concatenate([im[..., :3] * a, a * 255], -1)
    wh = (int(im.shape[1] * r), int(im.shape[0] * r)); up = r > 1
    o = cv2.resize(pm, wh, interpolation=cv2.INTER_CUBIC if up else cv2.INTER_AREA)
    o = np.clip(o, 0, 255); al = o[..., 3:4]
    if up: al = np.clip((al - 20) * 255 / 215, 0, 255)          # bord net après agrandissement
    rgb = np.where(o[..., 3:4] > 1, o[..., :3] * 255 / np.maximum(o[..., 3:4], 1), 0)
    return np.concatenate([np.clip(rgb, 0, 255), al], -1).astype(np.uint8)


class Clip:
    """lit un clip animé (clips/<nom>.mp4) image par image, recadré 1080x1920, 30 i/s, avec accélération éventuelle"""
    def __init__(s, name, start, dur, speed=1.0):
        s.f = D + 'clips/' + name + '.mp4'; s.start, s.dur, s.speed = start, dur, speed; s.p = None; s.i = -1; s.last = None
        s.ok = os.path.exists(s.f)
    def _open(s, t0=0.):
        if s.p: s.p.kill()
        ss = s.start + t0 * s.speed
        s.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{ss:.3f}', '-i', s.f, '-t', f'{(s.dur - t0) * s.speed + .5:.3f}',
            '-vf', f'setpts=PTS/{s.speed},fps={FPS},scale={W}:{H}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        s.i = int(round(t0 * FPS)) - 1
    def frame(s, t):
        k = int(round(t * FPS))
        if s.p is None or k <= s.i - 1 or k > s.i + 3 and os.environ.get('PREVIEW'): s._open(t); s.i = k - 1
        while s.i < k:
            b = s.p.stdout.read(W * H * 3)
            if len(b) < W * H * 3: break
            s.last = np.frombuffer(b, np.uint8).reshape(H, W, 3).copy(); s.i += 1
        return s.last.copy()

def scene(name, dur, draw):
    tmp = OUT + '_' + name + '.tmp.mp4'
    pv = os.environ.get('PREVIEW')
    if pv:
        for t in [float(x) for x in pv.split(',') if float(x) < dur]:
            fr = draw(t); Image.fromarray(fr).save(OUT + f'pv_{name}_{t:.1f}.jpg', quality=85)
        return dur
    n = int(round(dur * FPS))
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
    for i in range(n): p.stdin.write(np.ascontiguousarray(draw(i / FPS)).tobytes())
    p.stdin.close(); assert p.wait() == 0; os.replace(tmp, OUT + name + '.mp4'); return dur

P = {n: load(n) for n in ['p1_canape', 'p3_course', 'p4_cigarette', 'p5_salle', 'p6_sortie', 'p7_ombre',
                          'f1_heros', 'f2_blonde', 'f3_asiat', 'f4_senior', 'f5_blond', 'f6_femme_noire']}
GOLD, VIO, BLUE = (255, 200, 70), (150, 90, 255), (90, 170, 255)
T = []  # (nom, durée)

# 1 · canapé, Jour 1
C1 = Clip('p1_canape', 3.0, 2.5)
def s1(t):
    fr = C1.frame(t) if C1.ok else kb(P['p1_canape'], 1.02 + .05 * t / 2.5, 0, -10 * t)
    g = fr.astype(np.float32); m = g.mean(2, keepdims=True); fr = (g * .55 + m * .45).astype(np.uint8)  # désaturé
    vign(fr, .8); cap(fr, t, 'j1', ['JOUR 1.'], 300, 150, t0=.35, font=DG); return fr
T.append(('s1', scene('s1', 2.5, s1)))

# 2 · vue par-dessus l'épaule : l'écran du téléphone montre la vraie appli
SPL = cv2.cvtColor(cv2.imread(R + 'video/cap/01_splash.jpg'), cv2.COLOR_BGR2RGB)
QZ = cv2.cvtColor(cv2.imread(R + 'video/cap/02_quiz.jpg'), cv2.COLOR_BGR2RGB)
EPA = load('p2_epaule'); QUAD = np.load(K + 'p2_quad.npy')
MSK = cv2.GaussianBlur(cv2.dilate(cv2.imread(K + 'p2_mask.png', 0), np.ones((9, 9), np.uint8)), (5, 5), 0).astype(np.float32)[..., None] / 255
_mx = np.maximum(EPA[..., 0], EPA[..., 2]); EPA[..., 1] = np.minimum(EPA[..., 1], _mx + 6)  # despill vert
SW, SH = 780, 1688
EGG = rgba_file(R + 'oeuf.png', 520); WOLF = rgba_file(R + 'creatures/loup0.png', 640)
yy2, xx2 = np.mgrid[0:SH, 0:SW].astype(np.float32)
SBG = (np.zeros((SH, SW, 3)) + (14, 10, 26) + np.exp(-(((xx2 - SW / 2) / 420) ** 2 + ((yy2 - SH * .55) / 600) ** 2))[..., None] * np.array([70, 45, 150])).clip(0, 255).astype(np.uint8)
def screen(t):
    if t < 1.0: return cv2.resize(SPL, (SW, SH), interpolation=cv2.INTER_AREA)
    if t < 1.5: return cv2.resize(QZ, (SW, SH), interpolation=cv2.INTER_AREA)
    sc = SBG.copy(); u = t - 1.5
    if u < .8:
        def put2(img, rgba, cx, cy, s_):
            r = cv2.resize(rgba, (int(rgba.shape[1] * s_), int(rgba.shape[0] * s_))); hh, ww = r.shape[:2]
            x0, y0 = int(cx - ww / 2), int(cy - hh / 2); al = r[..., 3:4] / 255.
            img[y0:y0 + hh, x0:x0 + ww] = (img[y0:y0 + hh, x0:x0 + ww] * (1 - al) + r[..., :3] * al).astype(np.uint8)
        put2(sc, EGG, SW / 2 + 16 * np.sin(u * 45) * (u > .3), SH * .55, 1.1)
    else:
        v = u - .8; r = cv2.resize(WOLF, None, fx=1.1 * (.6 + .4 * back(v / .35)), fy=1.1 * (.6 + .4 * back(v / .35)))
        hh, ww = r.shape[:2]; x0, y0 = int(SW / 2 - ww / 2), int(SH * .55 - hh / 2)
        xa, ya = max(0, x0), max(0, y0); xb, yb = min(SW, x0 + ww), min(SH, y0 + hh); rr = r[ya - y0:yb - y0, xa - x0:xb - x0]; al = rr[..., 3:4] / 255.
        sc[ya:yb, xa:xb] = (sc[ya:yb, xa:xb] * (1 - al) + rr[..., :3] * al).astype(np.uint8)
        tint(sc, (255, 255, 255), max(0, 1 - v / .25))
    return sc
SRC = np.float32([[0, 0], [SW, 0], [SW, SH], [0, SH]]); HM = cv2.getPerspectiveTransform(SRC, QUAD)
def s2(t):
    sc = screen(t); wp = cv2.warpPerspective(sc, HM, (W, H)).astype(np.float32)
    fr = EPA.astype(np.float32) * (1 - MSK) + wp * MSK
    glow = cv2.GaussianBlur(cv2.resize(wp, (W // 4, H // 4)), (0, 0), 18); glow = cv2.resize(glow, (W, H))
    fr = (fr + glow * .35 * (1 - MSK)).clip(0, 255).astype(np.uint8)
    fr = kb(fr, 1.0 + .07 * ease(t / 3.0), -25 * ease(t / 3.0), -20 * ease(t / 3.0)); vign(fr, .5)
    cap(fr, t, 'tel', ["J'AI TÉLÉCHARGÉ", 'UN JEU.'], 260, 108, t0=.2); return fr
T.append(('s2', scene('s2', 3.0, s2)))

def quest(fr, t, key, label, t0=.35):
    cap(fr, t, key, [label], 330, 100, t0=t0, hl={label: (40, 160, 90, 235)}, stroke=0)
# 3 · course au lever du soleil
C3 = Clip('p3_course', 1.0, 2.5)
def s3(t):
    dx, dy = shake(t + 1, 6, 9)
    fr = kb(C3.frame(t), 1.02, dx * .5, dy * .5) if C3.ok else kb(P['p3_course'], 1.14 - .1 * ease(t / 2.5), dx, dy)
    vign(fr, .4)
    quest(fr, t, 'q1', 'QUÊTE : COURIR ✓'); return fr
# le ✓ n'existe pas dans Oswald : on le remplace par un vrai tracé
T.append(('s3', None))
# 4 · refuse la cigarette
C4 = Clip('p4_cigarette', 1.0, 2.8, 1.5)
def s4(t):
    fr = C4.frame(t) if C4.ok else kb(P['p4_cigarette'], 1.06, 30 - 40 * ease(t / 2.2), 0)
    vign(fr, .4)
    quest(fr, t, 'q2', 'QUÊTE : ZÉRO CLOPE ✓'); return fr
T.append(('s4', None))

# 5 · salle + esprit du loup
C5 = Clip('p5_salle', 2.0, 2.8)
def s5(t):
    u = max(0, t - .7); dx, dy = shake(u, 22) if t > .7 else (0, 0)
    base = C5.frame(t) if C5.ok else P['p5_salle']
    fr = kb(base, 1.0 + (0 if C5.ok else .06 * t / 2.8) + (.04 * np.exp(-u * 5) if t > .7 else 0), dx, dy)
    if t > .7: tint(fr, BLUE, .55 * np.exp(-u * 4))
    vign(fr, .5); cap(fr, t, 'mon', ['MON MONSTRE', 'GRANDIT AVEC MOI.'], 1620, 104, t0=.9); return fr
T.append(('s5', scene('s5', 2.8, s5)))

# 6 · sortie transformé, Jour 90
C6 = Clip('p6_sortie', 0.6, 3.0)
def s6(t):
    fr = C6.frame(t) if C6.ok else kb(P['p6_sortie'], 1.16 - .14 * ease(t / 1.2) + .02 * t / 3, 0, 0)
    tint(fr, GOLD, max(0, .9 - t / .35)); tint(fr, (255, 255, 255), max(0, .8 - t / .2))
    vign(fr, .45); cap(fr, t, 'j90', ['JOUR 90.'], 1660, 170, t0=.45, font=DG, fill=(255, 220, 110)); return fr
T.append(('s6', scene('s6', 3.0, s6)))

# 6b · les visages : chacun son arc
FACES = ['f1_heros', 'f2_blonde', 'f3_asiat', 'f4_senior', 'f5_blond', 'f6_femme_noire']; FD_ = .42
def s7(t):
    k = min(len(FACES) - 1, int(t / FD_)); u = t - k * FD_
    fr = kb(P[FACES[k]], 1.10 - .06 * u / FD_, 0, 0)
    tint(fr, (255, 255, 255), max(0, .5 - u / .08)); vign(fr, .4)
    cap(fr, t, 'arc', ['CHACUN', 'SON ARC.'], 1600, 130, t0=.1, font=DG); return fr
T.append(('s7', scene('s7', FD_ * len(FACES), s7)))

# 6c · L'Ombre
C8 = Clip('p7_ombre', 1.0, 2.0, 1.5)
def s8(t):
    fr = C8.frame(t) if C8.ok else kb(P['p7_ombre'], 1.0 + .12 * ease(t / 2.0), 0, 30 * t)
    fl = .5 + .5 * np.sin(t * 23) * np.sin(t * 7.3); g = fr.astype(np.float32) * (.75 + .25 * fl); fr = g.clip(0, 255).astype(np.uint8)
    tint(fr, (0, 0, 0), max(0, 1 - t / .3)); vign(fr, .7)
    cap(fr, t, 'omb', ["L'OMBRE", "T'ATTEND."], 1560, 130, t0=.8, font=DG, fill=(200, 160, 255)); return fr
T.append(('s8', scene('s8', 2.0, s8)))

# 7 · fin : logo + œufs
BG2 = (np.zeros((H, W, 3)) + (14, 10, 26)).astype(np.uint8); g2 = np.exp(-(((xx - W / 2) / 650) ** 2 + ((yy - H * .55) / 750) ** 2))
BG2 = (BG2 + g2[..., None] * np.array([70, 45, 150])).clip(0, 255).astype(np.uint8)
EGGS = [rgba_file(R + 'oeufs/' + n + '.webp', 300) for n in ['feu', 'glace', 'foudre', 'ombre']]
def s9(t):
    fr = BG2.copy(); tint(fr, (255, 255, 255), max(0, 1 - t / .25))
    for j, e in enumerate(EGGS):
        x = W / 2 + (j - 1.5) * 235; y = 1150 + 18 * np.sin(t * 3 + j)
        put(fr, e, x, y, sc=.4 + .6 * back((t - .3 - .08 * j) / .35), al=ease((t - .3 - .08 * j) / .2))
    cap(fr, t, 'logo', ['GYMONSTERS'], 640, 112, t0=.05, font=DG, fill=(255, 210, 90))
    cap(fr, t, 'arc2', ['TON ARC COMMENCE.'], 820, 84, t0=.6)
    cap(fr, t, 'free', ['Gratuit · Bêta ouverte'], 1500, 56, t0=1.1, font=IN8, stroke=0); return fr

# ✓ : Oswald n'a pas le glyphe, on le dessine
def check_icon(size):
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.line([(size * .15, size * .55), (size * .42, size * .8), (size * .88, size * .2)], fill=(255, 255, 255, 255), width=int(size * .16), joint='curve')
    return np.array(im)
CHK = check_icon(90)
def quest(fr, t, key, label, t0=.35):
    lab = label.replace(' ✓', '')
    if key not in TX: TX[key] = txt([lab + '    '], 100, hl={lab + '    ': (40, 160, 90, 235)}, stroke=0)
    im = TX[key]; sc = .55 + .45 * back((t - t0) / .3); al = ease((t - t0) / .15)
    put(fr, im, W / 2, 1640, sc, al)
    if t > t0 + .25: put(fr, CHK, W / 2 + im.shape[1] * sc / 2 - 95 * sc, 1640, sc * back((t - t0 - .25) / .25), al)
T[2] = ('s3', scene('s3', 2.5, s3)); T[3] = ('s4', scene('s4', 2.8 if C4.ok else 2.2, s4))
T.append(('s9', scene('s9', 3.2, s9)))

if os.environ.get('PREVIEW'): raise SystemExit
dur = sum(d for _, d in T); starts = np.cumsum([0] + [d for _, d in T])[:-1]; S = dict(zip([n for n, _ in T], starts))
open(OUT + 'list.txt', 'w').write(''.join(f"file '{n}.mp4'\n" for n, _ in T))

# --- son : bruitages + instru originale (libre de droits, générée ici) ---
sr = 44100; N = int(sr * (dur + .5)); rng = np.random.default_rng(7)
fx = np.zeros(N, np.float32); mu = np.zeros(N, np.float32)
def add(buf, t, x, g=1.):
    i = int(t * sr)
    if 0 <= i < N: buf[i:i + len(x)] += x[:N - i] * g
env = lambda n, k: np.exp(-np.arange(n) / sr * k).astype(np.float32)
def noise(n): return rng.standard_normal(n).astype(np.float32)
def whoosh(l=.3, v=.5):
    n = int(sr * l); x = np.convolve(noise(n), np.ones(25) / 25, 'same'); return x * np.sin(np.linspace(0, np.pi, n)) ** 2 * v * 5
def boom(v=.9, f0=90):
    n = int(sr * 1.2); tt = np.arange(n) / sr; f = f0 * np.exp(-tt * 6) + 35
    return (np.sin(2 * np.pi * np.cumsum(f) / sr) * env(n, 3.5) * v + np.convolve(noise(n), np.ones(60) / 60, 'same') * env(n, 9) * v * 2).astype(np.float32)
def ding(f=1318.5, v=.35):
    n = int(sr * .7); tt = np.arange(n) / sr
    return ((np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 1.5 * tt)) * env(n, 6) * v).astype(np.float32)
def pop(v=.5):
    n = int(sr * .12); tt = np.arange(n) / sr; f = 900 * np.exp(-tt * 30) + 200
    return (np.sin(2 * np.pi * np.cumsum(f) / sr) * env(n, 25) * v).astype(np.float32)
def growl(l=1.0, v=.5):
    n = int(sr * l); tt = np.arange(n) / sr; f = 70 + 25 * np.sin(tt * 9)
    x = np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f) / sr)) * (.6 + .4 * np.sin(tt * 47))
    return (x * np.sin(np.linspace(0, np.pi, n)) * v).astype(np.float32)
def laugh(v=.5):
    out = np.zeros(int(sr * 1.4), np.float32)
    for k in range(5):
        n = int(sr * .18); tt = np.arange(n) / sr; f = 95 - k * 6
        x = np.tanh(2.5 * np.sin(2 * np.pi * f * tt)) * np.sin(np.linspace(0, np.pi, n)) * .8 + np.convolve(noise(n), np.ones(15) / 15, 'same') * .3
        i = int(k * .22 * sr); out[i:i + n] += x * v
    return out
def gong(v=.6):
    n = int(sr * 3); tt = np.arange(n) / sr
    return (sum(np.sin(2 * np.pi * f * tt) * a for f, a in [(110, 1), (220.7, .5), (331.9, .35), (497, .2)]) * env(n, 1.2) * v * .5).astype(np.float32)
def drone(l, f=55, v=.25):
    n = int(sr * l); tt = np.arange(n) / sr
    return ((np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 1.5 * tt)) * np.minimum(1, tt / .4) * np.minimum(1, (l - tt) / .3) * v).astype(np.float32)

add(fx, 0, drone(S['s2'] + 1.3)); add(fx, S['s1'] + .35, boom(.4, 60))
add(fx, S['s2'] + .2, pop()); add(fx, S['s2'] + 1.3, pop(.4)); add(fx, S['s2'] + 2.05, boom(.6, 120)); add(fx, S['s2'] + 2.05, ding(1760, .3))
add(fx, S['s3'] + .55, ding()); add(fx, S['s4'] + .55, ding())
add(fx, S['s5'] + .7, boom(.9)); add(fx, S['s5'] + .75, growl(1.1, .35))
add(fx, S['s6'], boom(1.0, 70)); add(fx, S['s6'] - .25, whoosh(.3, .6))
for k in range(len(FACES)): add(fx, S['s7'] + k * FD_ - .06, whoosh(.18, .45))
add(fx, S['s8'] + .5, laugh(.55))
add(fx, S['s9'], gong(.8)); add(fx, S['s9'], boom(.7, 80))
for s in ['s2', 's3', 's4', 's5']: add(fx, S[s] - .2, whoosh(.25, .4))

# instru : 132 BPM, entre à la course, coupe sur l'Ombre
bpm = 132; bt = 60 / bpm
def kick():
    n = int(sr * .45); tt = np.arange(n) / sr; f = 150 * np.exp(-tt * 28) + 48
    return (np.sin(2 * np.pi * np.cumsum(f) / sr) * env(n, 6)).astype(np.float32)
def clap():
    n = int(sr * .22); x = noise(n); x = x - np.convolve(x, np.ones(8) / 8, 'same'); return x * env(n, 18) * .45
def hat():
    n = int(sr * .05); x = noise(n); x = x - np.convolve(x, np.ones(3) / 3, 'same'); return x * env(n, 70) * .2
def b808(f0, l):
    n = int(sr * l); tt = np.arange(n) / sr
    return (np.tanh((np.sin(2 * np.pi * f0 * tt) + .3 * np.sin(4 * np.pi * f0 * tt)) * 1.6) * env(n, 1.6) * .5).astype(np.float32)
def pluck(f, v=.14):
    n = int(sr * .35); tt = np.arange(n) / sr
    return ((np.sin(2 * np.pi * f * tt) + .3 * np.sign(np.sin(2 * np.pi * f * tt))) * env(n, 9) * v).astype(np.float32)
prog = [55.0, 43.65, 49.0, 41.2]; mel = [440, 523.25, 659.25, 587.33, 523.25, 493.88, 440, 392]
t0, t1 = S['s3'] - .05, S['s8']
b = 0
while t0 + b * bt < t1:
    t = t0 + b * bt; bar, pos = b // 4, b % 4; big = t >= S['s6']
    if pos == 0 or (pos == 2 and bar % 2): add(mu, t, kick())
    if pos in (1, 3): add(mu, t, clap())
    for h in range(2 + 2 * big): add(mu, t + h * bt / (2 + 2 * big), hat())
    if pos == 0: add(mu, t, b808(prog[bar % 4], bt * 4))
    add(mu, t, pluck(mel[b % 8] * (2 if big else 1)))
    b += 1
mu = mu / (np.abs(mu).max() + 1e-6) * .55
mix = np.tanh((fx * .9 + mu) * 1.1)
def wav(path, x):
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
wav(OUT + 'mix.wav', mix)
fin = D + 'gymonsters_pub_anime.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', OUT + 'list.txt', '-i', OUT + 'mix.wav',
                '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-ar', '48000', '-t', f'{dur:.2f}', '-movflags', '+faststart', OUT + '_fin.tmp.mp4'], check=True)
os.replace(OUT + '_fin.tmp.mp4', fin); print('ok', round(dur, 2))
