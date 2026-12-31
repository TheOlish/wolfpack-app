"""Série « L'Ombre » #1 — le Loup (forme 2) s'entraîne seul de nuit ; son Ombre, telle qu'elle apparaît dans le jeu
(la créature en noir avec un halo violet, cf. ombreImg dans src/gym_extra.js), continue quand il s'arrête.
L'Ombre du jeu = la moyenne de tes 2 dernières semaines (src/regles.js, grOmbre). Sans voix off : ambiance + textes."""
from lib import *
SERIES['ombre'] = ("L'OMBRE", VIOLET)

def ombre(a, glow=14):
    """créature en noir + halo violet, comme dans l'appli"""
    a = cv2.copyMakeBorder(a, 60, 60, 60, 60, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
    g = cv2.GaussianBlur(cv2.dilate(a[..., 3], np.ones((7, 7), np.uint8)), (0, 0), glow).astype(np.float32) / 255
    al = a[..., 3:4].astype(np.float32) / 255
    o = np.zeros_like(a); o[..., :3] = (np.array([155, 92, 255]) * (1 - al) + np.array([6, 4, 12]) * al).astype(np.uint8)
    o[..., 3] = (np.clip(np.maximum(al[..., 0], g * 1.5), 0, 1) * 255).astype(np.uint8); return o

LOUP = rgba_file(CR + 'loup1.png', 760)
OMB = ombre(rgba_file(CR + 'loup1.png', 900))
DOJO = cover(cv2.cvtColor(cv2.imread(SITE + 'dojo-loup.jpg'), cv2.COLOR_BGR2RGB))
NUITD = (DOJO.astype(np.float32) * np.array([.30, .30, .45])).clip(0, 255).astype(np.uint8)      # le dojo, de nuit
BGV = glow_bg((70, 40, 150))
T = []

def rep(t, per=1.0):               # une répétition : descend puis remonte
    return .5 - .5 * np.cos(2 * np.pi * (t % per) / per)

def base(t, purple=0.):
    fr = NUITD.copy()
    if purple > 0: tint(fr, (60, 20, 120), .35 * purple)
    vign(fr, .55); return fr

def stamp(fr, t, key, s, y, col, t0, size=260):
    if t >= t0:
        u = t - t0; cap(fr, t, key, [s], y, size, t0=t0, font=DG, fill=col)

# 1 · accroche
def s1(t):
    fr = base(t); put(fr, LOUP, W / 2, 1180 + 6 * np.sin(t * 2.2), sc=1 + .01 * np.sin(t * 2.2)); badge(fr, 'ombre', 1)
    cap(fr, t, 'h1', ['TU CROIS', 'T’ENTRAÎNER'], 420, 104, t0=.1, font=DG)
    cap(fr, t, 'h2', ['SEUL ?'], 640, 150, t0=.6, font=DG, fill=OR); return fr
T.append(('s1', scene('s1', 2.8, s1)))

# 2 · trois répétitions, puis il s'arrête
def s2(t):
    fr = base(t); k = min(t / 1.0, 3)
    y = 1180 + (55 * rep(t) if t < 3.0 else 0)
    put(fr, LOUP, W / 2, y); badge(fr, 'ombre', 1)
    for i, n in enumerate(('8', '9', '10')):
        if 1.0 * i + .55 <= t < 1.0 * i + 1.45: cap(fr, t, 'c' + n, [n], 470, 240, t0=1.0 * i + .55, font=DG, fill=(255, 255, 255))
    sub(fr, t, 'fini', ['10 reps. Fini.'], 1700, 76, t0=2.4); return fr
T.append(('s2', scene('s2', 3.4, s2)))

# 3 · derrière lui, son Ombre se lève et continue
def s3(t):
    a = ease(t / 1.2); fr = base(t, a)
    put(fr, OMB, W / 2 + 60, 1050 + 40 * rep(max(0, t - .9), .9), sc=1.12, al=a * .95)
    put(fr, LOUP, W / 2 - 40, 1200); badge(fr, 'ombre', 1)
    if t > .9:
        for i, n in enumerate(('11', '12')):
            t0 = .9 + .9 * i + .45
            if t0 <= t < t0 + .8: cap(fr, t, 'o' + n, [n], 470, 240, t0=t0, font=DG, fill=VIOLET)
    sub(fr, t, 'cont', ['Ton Ombre, elle, continue.'], 1700, 76, t0=1.0); return fr
T.append(('s3', scene('s3', 3.2, s3)))

# 4 · qui est l'Ombre
def s4(t):
    fr = base(t, 1.); z = 1.12 + .1 * ease(t / 3.0)
    put(fr, OMB, W / 2, 1080, sc=z, al=.95); badge(fr, 'ombre', 1)
    cap(fr, t, 'qui1', ['TON OMBRE,'], 360, 110, t0=.1, font=DG, fill=VIOLET)
    cap(fr, t, 'qui2', ['C’EST TOI.'], 500, 120, t0=.7, font=DG)
    sub(fr, t, 'qui3', ['Tes 2 dernières semaines.'], 1700, 76, t0=1.5); return fr
T.append(('s4', scene('s4', 3.2, s4)))

# 5 · le duel de la semaine : tu la bats en faisant mieux que toi-même
ICL = rgba_file(CR + 'loup1.png', 420); ICO = ombre(rgba_file(CR + 'loup1.png', 420), 10)
def s5(t):
    fr = BGV.copy(); badge(fr, 'ombre', 1)
    put(fr, ICL, W / 2 - 250, 900 + 8 * np.sin(t * 3), sc=.6 + .4 * back(t / .3))
    put(fr, ICO, W / 2 + 250, 900 + 8 * np.sin(t * 3 + 1), sc=.6 + .4 * back((t - .15) / .3))
    cap(fr, t, 'vs', ['VS'], 900, 90, t0=.2, font=DG, fill=(200, 200, 220))
    u = ease((t - .5) / 1.4); a, b = int(150 + 110 * u), 210
    key = f'sc{a}'
    if key not in TX: TX[key] = txt([f'{a}  –  {b}'], 110, font=DG)
    put(fr, TX[key], W / 2, 1330, al=ease((t - .4) / .15))
    for k_, x_, s_, c_ in (('lt', W / 2 - 250, 'TOI', BLEU), ('lo', W / 2 + 250, 'L’OMBRE', VIOLET)):
        if k_ not in TX: TX[k_] = txt([s_], 62, font=DG, fill=c_)
        put(fr, TX[k_], x_, 1180, al=ease((t - .25) / .15))
    if t > 2.0: cap(fr, t, 'bats', ['BATS-LA.'], 470, 140, t0=2.0, font=DG, fill=OR)
    return fr
T.append(('s5', scene('s5', 3.0, s5)))

# 6 · fin
def s6(t):
    fr = BGV.copy(); end_card(fr, t, 'Ton seul vrai rival.', 'gymonsters.app'); return fr
T.append(('s6', scene('s6', 2.6, s6)))

if os.environ.get('PREVIEW'): raise SystemExit
def fx(add, S, g):
    add(S['s1'] + .1, g['drone'](2.6, 41, .3))
    for i in range(3): add(S['s2'] + .55 + i, g['boom'](.55, 95))
    add(S['s3'] + .2, g['whoosh'](.6, .5)); add(S['s3'] + .5, g['growl'](1.2, .4))
    for i in range(2): add(S['s3'] + 1.35 + .9 * i, g['boom'](.7, 70))
    add(S['s4'] + .7, g['boom'](.9, 55))
    add(S['s5'] + .1, g['pop'](.5)); add(S['s5'] + .25, g['pop'](.5)); add(S['s5'] + 2.0, g['ding'](1568, .35))
    add(S['s6'], g['gong'](.5))
mix_and_mux(T, [], fx, 'ombre_01_loup', bpm=92, prog=(36.71, 41.2, 32.7, 38.89),
            mel=[220, 261.63, 246.94, 220, 196, 220, 174.61, 196], music_from=6.2)
