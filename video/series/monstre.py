"""Série « Quel monstre es-tu ? » — une créature par vidéo (M=loup|taureau|panthere|gorille).
Formes 1 et 2 montrées, formes 3 à 5 en silhouettes mystère (comme sur gymonsters.app). Voix off si les fichiers vo/ existent."""
from lib import *
M = os.environ.get('M', 'loup')
CFG = {
 'loup':     dict(n='01', nom='LE LOUP', tag='La force brute.', m2='Tu soulèves lourd.', ch=['SQUAT', 'SOULEVÉ DE TERRE', 'DÉVELOPPÉ COUCHÉ'], x='CARDIO ?', m3='Seulement quand on t’y oblige.', vo=True),
 'taureau':  dict(n='02', nom='LE TAUREAU', tag='Des jambes et des fessiers en acier.', m2='Le leg day, c’est sacré.', ch=['HIP THRUST', 'FENTES', 'PRESSE'], x='LES BRAS ?', m3='Plus tard. Beaucoup plus tard.', vo=True),
 'panthere': dict(n='03', nom='LA PANTHÈRE', tag='Explosive et agile.', m2='Toi, tu vas vite.', ch=['SPRINTS', 'BOX JUMPS', 'BURPEES'], x='LA PAUSE ?', m3='Connais pas.', vo=True),
 'gorille':  dict(n='04', nom='LE GORILLE', tag='La masse et la puissance.', m2='Toi, tu veux du volume.', ch=['TRACTIONS', 'ROWING', 'CURL'], x='LÉGER ?', m3='Très peu pour toi.', vo=True),
}[M]
SITEIMG = '/home/claude/gymonsters-site/img/c/'

ORDER = ['loup', 'gorille', 'taureau', 'panthere', 'aigle', 'requin', 'lapin', 'serpent', 'kangourou', 'chimpanze', 'araignee', 'paresseux']
ICON = {k: rgba_file(CR + k + '0.png', 250) for k in ORDER}
def silhouette(a, col=(8, 5, 18)):
    b = a.copy(); b[..., :3] = col; return b
def rim(a):
    m = a[..., 3]; e = cv2.dilate(m, np.ones((9, 9), np.uint8)); g = cv2.GaussianBlur(e, (0, 0), 6)
    o = np.zeros_like(a); o[..., 0], o[..., 1], o[..., 2] = 170, 110, 255; o[..., 3] = np.clip(g.astype(np.float32) * 1.4, 0, 255).astype(np.uint8)
    s_ = silhouette(a); al = s_[..., 3:4] / 255.; o[..., :3] = (o[..., :3] * (1 - al) + s_[..., :3] * al).astype(np.uint8); o[..., 3] = np.maximum(o[..., 3], s_[..., 3]); return o
SIL = {k: rim(v) for k, v in ICON.items()}
STAGES = [rgba_file(CR + f'{M}{i}.png', 330) for i in range(2)] + [rgba_file(SITEIMG + f'{M}{i}.webp', 330) for i in range(2, 5)]
BIG = rgba_file(CR + f'{M}1.png', 980)
DOJO = cover(cv2.cvtColor(cv2.imread(SITE + f'dojo-{M}.jpg'), cv2.COLOR_BGR2RGB))
DOJO_D = (cv2.GaussianBlur(DOJO, (0, 0), 6) * .35).astype(np.uint8)
BGV = glow_bg((70, 40, 150))
GRID = [(500 + (i % 3 - 1) * 270, 395 + (i // 3) * 222) for i in range(12)]
T = []

def grid(fr, t, lit=None, al=1.):
    for i, k in enumerate(ORDER):
        x, y = GRID[i]; a = (.35 + .65 * (.5 + .5 * np.sin(t * 9 + i * 1.7))) * al
        put(fr, ICON[k] if k == lit else SIL[k], x, y + 6 * np.sin(t * 2 + i), sc=.78, al=1. if k == lit else a)

def s1(t):                                    # accroche : 12 silhouettes, « dis-moi comment tu t'entraînes »
    fr = BGV.copy(); grid(fr, t); badge(fr, 'monstre', int(CFG['n']))
    sub(fr, t, 'h', ['Dis-moi comment tu t’entraînes…', 'je te dis ton monstre'], 1290, 64); return fr
T.append(('s1', scene('s1', 3.7, s1)))

CH = list(zip(CFG['ch'], (1.26, 1.88, 2.72)))
def s2(t):                                    # les mouvements lourds tombent comme des tampons
    fr = DOJO_D.copy(); badge(fr, 'monstre', int(CFG['n']))
    for j, (lb, t0) in enumerate(CH):
        if t >= t0:
            dx, dy = shake(t - t0, 14); cap(fr, t, 'ch' + lb, [lb], 640 + j * 230 + dy, 74, t0=t0, font=DG, fill=OR)
    sub(fr, t, 'm2', [CFG['m2']], 1700, 76, t1=1.2); return fr
T.append(('s2', scene('s2', 3.5, s2)))

def cross(fr, t, cx, cy, s):
    p = min(1., max(0., t / .25)); col = (230, 50, 60)
    cv2.line(fr, (int(cx - s), int(cy - s * .6)), (int(cx - s + 2 * s * p), int(cy - s * .6 + 1.2 * s * p)), col, 22, cv2.LINE_AA)
    if p >= 1: cv2.line(fr, (int(cx + s), int(cy - s * .6)), (int(cx - s), int(cy + s * .6)), col, 22, cv2.LINE_AA)
def s3(t):                                    # le cardio, barré
    fr = DOJO_D.copy(); badge(fr, 'monstre', int(CFG['n']))
    cap(fr, t, 'cardio', [CFG['x']], 860, 150 if len(CFG['x']) < 10 else 96, t0=.05, font=DG)
    if t > .9: cross(fr, t - .9, 500, 860, 330)
    sub(fr, t, 'm3', [CFG['m3']], 1700, 76, t0=.3); return fr
T.append(('s3', scene('s3', 2.5, s3)))

def s4(t):                                    # révélation : la silhouette du loup s'allume, puis ses 5 formes
    fr = BGV.copy(); badge(fr, 'monstre', int(CFG['n']))
    if t < 1.75:
        grid(fr, t, lit=M if t > 1.45 else None, al=1 - ease((t - 1.5) / .25)); tint(fr, (255, 255, 255), max(0, .9 - abs(t - 1.5) / .1) * (t > 1.4))
    else:
        u = t - 1.75; put(fr, BIG, 500, 800 + 10 * np.sin(u * 2), sc=.7 + .3 * back(u / .3)); tint(fr, (255, 255, 255), max(0, .8 - u / .15))
        cap(fr, u, 'nom', [CFG['nom']], 330, 150 if len(CFG['nom']) < 10 else 120, t0=.1, font=DG, fill=OR)
        cap(fr, u, 'tag', [CFG['tag']], 1130, 78 if len(CFG['tag']) < 24 else 62, t0=1.55)
        for i, st in enumerate(STAGES):
            put(fr, st, 500 + (i - 2) * 172, 1300, sc=.48 * back((u - 2.0 - i * .1) / .25), al=ease((u - 2.0 - i * .1) / .1))
            if i >= 2 and u > 2.1 + i * .1:
                if 'q?' not in TX: TX['q?'] = txt(['?'], 90, font=DG, fill=OR)
                put(fr, TX['q?'], 500 + (i - 2) * 172, 1290, al=ease((u - 2.1 - i * .1) / .15))
    return fr
T.append(('s4', scene('s4', 4.9, s4)))

def arrow(size):
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = size
    d.line([(s / 2, s * .1), (s / 2, s * .8)], fill=(255, 255, 255, 255), width=int(s * .14))
    d.polygon([(s * .18, s * .55), (s * .82, s * .55), (s / 2, s * .95)], fill=(255, 255, 255, 255)); return np.array(im)
ARR = arrow(90)
def s5(t):                                    # appel aux commentaires, les 11 autres monstres défilent
    fr = BGV.copy(); badge(fr, 'monstre', int(CFG['n']))
    for i, k in enumerate([o for o in ORDER if o != M]):
        x = (i * 230 - t * 420) % (11 * 230) - 115; put(fr, ICON[k], x, 760, sc=.85)
    sub(fr, t, 'm5', ['Et toi, c’est lequel ?', 'Dis-le en commentaire'], 1110, 80, t0=.05)
    if t > .6: put(fr, ARR, 500, 1320 + 14 * np.sin(t * 8), al=ease((t - .6) / .15))
    return fr
T.append(('s5', scene('s5', 2.4, s5)))

def s6(t):
    fr = BGV.copy(); end_card(fr, t, 'Ton monstre t’attend.', 'Bientôt sur iPhone et Android'); return fr
T.append(('s6', scene('s6', 2.5, s6)))

if os.environ.get('PREVIEW'): raise SystemExit
def fx(add, S, g):
    for i in range(3): add(S['s1'] + .3 + i * 1.0, g['pop'](.3))
    for lb, t0 in CH: add(S['s2'] + t0, g['boom'](.7, 110))
    add(S['s3'] + .9, g['whoosh'](.2, .5)); add(S['s3'] + 1.15, g['pop'](.6))
    add(S['s4'] + 1.5, g['boom'](1.0, 70)); add(S['s4'] + 1.55, g['growl'](1.0, .35)); add(S['s4'] + 3.75, g['ding'](1568, .35))
    add(S['s6'], g['gong'](.5))
P = '' if M == 'loup' else M + '_'          # m1 et m5 communs à toute la série, m2 à m4 propres à chaque créature
VO = [('s1', 'm1', .15), ('s2', P + 'm2', .1), ('s3', P + 'm3', .0 if P else .15), ('s4', P + 'm4', .35 if P else .2), ('s5', 'm5', .1)] if CFG['vo'] else []
mix_and_mux(T, VO, fx, f"monstre_{CFG['n']}_{M}")
