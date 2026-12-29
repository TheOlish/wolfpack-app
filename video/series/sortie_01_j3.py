"""Série « Compte à rebours et sortie » #1 — J-3. L'œuf du jeu qui se fissure, les 4 œufs du quiz, les 12 silhouettes.
Pas de voix off (sous-titres seuls) : l'œuf, les tampons et la musique portent la vidéo."""
from lib import *

EGG = rgba_file(SITE + 'oeuf.png', 620)
EGGS = [(n, rgba_file(SITE + f'oeufs/{n}.webp', 300)) for n in ('feu', 'foudre', 'glace', 'ombre')]
ORDER = ['loup', 'gorille', 'taureau', 'panthere', 'aigle', 'requin', 'lapin', 'serpent', 'kangourou', 'chimpanze', 'araignee', 'paresseux']
def rim(a):
    m = a[..., 3]; g = cv2.GaussianBlur(cv2.dilate(m, np.ones((9, 9), np.uint8)), (0, 0), 6)
    o = np.zeros_like(a); o[..., 0], o[..., 1], o[..., 2] = 255, 200, 70; o[..., 3] = np.clip(g.astype(np.float32) * 1.4, 0, 255).astype(np.uint8)
    al = a[..., 3:4] / 255.; o[..., :3] = (o[..., :3] * (1 - al) + np.array((8, 5, 18)) * al).astype(np.uint8); o[..., 3] = np.maximum(o[..., 3], a[..., 3]); return o
SIL = [rim(rgba_file(CR + k + '0.png', 230)) for k in ORDER]
BGV = glow_bg((90, 50, 180)); BGO = glow_bg((170, 110, 30))
BIG3 = {}
T = []

# fissures dessinées une fois : 3 traits qui partent du haut de l'œuf, révélés progressivement
CRACKS = [[(0, -250), (-30, -180), (15, -120), (-25, -40), (10, 30)], [(40, -230), (70, -160), (50, -90), (95, -20)], [(-60, -200), (-95, -130), (-70, -70)]]
def cracks(fr, cx, cy, p):
    for c in CRACKS:
        n = (len(c) - 1) * p
        for i in range(int(min(n, len(c) - 1) + .999)):
            q = min(1., n - i); (x0, y0), (x1, y1) = c[i], c[i + 1]
            a = (int(cx + x0), int(cy + y0)); b = (int(cx + x0 + (x1 - x0) * q), int(cy + y0 + (y1 - y0) * q))
            cv2.line(fr, a, b, (255, 225, 140), 9, cv2.LINE_AA); cv2.line(fr, a, b, (255, 255, 235), 3, cv2.LINE_AA)

def egg(fr, t, cx=W / 2, cy=980, sh=0., p=0.):
    dx = sh * np.sin(t * 55) * (np.sin(t * 7) > .2)
    put(fr, EGG, cx + dx, cy + 8 * np.sin(t * 2)); cracks(fr, cx + dx, cy + 8 * np.sin(t * 2), p)

def s1(t):                                    # accroche : l'œuf tremble dans le noir
    fr = BGV.copy(); egg(fr, t, sh=10 * min(1, t / 1.2)); badge(fr, 'sortie', 1)
    sub(fr, t, 'h1', ['Dans 3 jours…'], 1640, 92, t0=.1); return fr
T.append(('s1', scene('s1', 2.3, s1)))

def s2(t):                                    # le 3 tombe derrière, l'œuf se fissure
    fr = BGV.copy()
    if t > .25:
        if 'n3' not in BIG3: BIG3['n3'] = txt_box(['3'], 760, font=DG, fill=OR, box=(0, 0, 0, 0))
        dx, dy = shake(t - .25, 24); put(fr, BIG3['n3'], W / 2 + dx, 700 + dy, sc=1.25 - .25 * back((t - .25) / .25), al=.9 * ease((t - .25) / .08))
    egg(fr, t, cy=1080, sh=16, p=ease((t - .4) / 1.2)); badge(fr, 'sortie', 1)
    if t > .25: tint(fr, (255, 255, 255), max(0, .6 - (t - .25) / .12))
    sub(fr, t, 'h2', ['…ton monstre éclot.'], 1700, 80, t0=.5); return fr
T.append(('s2', scene('s2', 2.4, s2)))

def s3(t):                                    # les 4 œufs du quiz arrivent un par un
    fr = BGV.copy(); badge(fr, 'sortie', 1)
    for i, (n, im) in enumerate(EGGS):
        u = t - .15 - i * .35; x = W / 2 + (i % 2 - .5) * 420; y = 640 + (i // 2) * 470
        if u > 0: put(fr, im, x, y + 6 * np.sin(t * 3 + i), sc=.4 + .6 * back(u / .3), al=ease(u / .1))
    sub(fr, t, 'h3', ['Feu, foudre, glace… ou ombre ?'], 1660, 70, t0=1.6); return fr
T.append(('s3', scene('s3', 3.4, s3)))

GRID = [(W / 2 + (i % 3 - 1) * 300, 520 + (i // 3) * 270) for i in range(12)]
def s4(t):                                    # flash : les 12 silhouettes, dorées
    fr = BGO.copy(); badge(fr, 'sortie', 1)
    for i, s_ in enumerate(SIL):
        u = t - .1 - i * .06; x, y = GRID[i]
        if u > 0: put(fr, s_, x, y + 5 * np.sin(t * 2 + i), sc=.5 + .5 * back(u / .25), al=ease(u / .1))
    tint(fr, (255, 255, 255), max(0, .85 - t / .15))
    sub(fr, t, 'h4', ['12 monstres.', 'Un seul est fait pour toi.'], 1660, 74, t0=.9); return fr
T.append(('s4', scene('s4', 3.0, s4)))

def s5(t):
    fr = BGV.copy(); end_card(fr, t, 'J-3. Ton monstre t’attend.', 'Bientôt sur iPhone et Android'); return fr
T.append(('s5', scene('s5', 2.8, s5)))

if os.environ.get('PREVIEW'): raise SystemExit
def fx(add, S, g):
    for i in range(5): add(S['s1'] + .2 + i * .42, g['pop'](.25))
    add(S['s2'] + .25, g['boom'](1.0, 60)); add(S['s2'] + .45, g['whoosh'](.25, .4))
    for i in range(3): add(S['s2'] + .5 + i * .35, g['pop'](.5))
    for i in range(4): add(S['s3'] + .15 + i * .35, g['pop'](.45))
    add(S['s4'], g['boom'](.9, 80)); add(S['s4'] + .1, g['growl'](1.0, .3))
    add(S['s5'], g['gong'](.5))
mix_and_mux(T, [], fx, 'sortie_01_j3')
