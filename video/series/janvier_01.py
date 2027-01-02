"""Vidéo d'actu (2-3 janvier 2027) : « Ça fait 2 jours que t'as pas fait de sport. Ton monstre a faim. »
Le Loup bébé (forme 1) qui réclame sa séance. Sans voix off."""
from lib import *
T = []
BGV = glow_bg((70, 40, 150))
BEBE = rgba_file(CR + 'loup0.png', 720)
DOJO = cover(cv2.cvtColor(cv2.imread(SITE + 'dojo-loup.jpg'), cv2.COLOR_BGR2RGB)); vign(DOJO, .5)

def s1(t):
    fr = BGV.copy()
    cap(fr, t, 'a', ['ÇA FAIT', '2 JOURS'], 640, 190, t0=.05, font=DG)
    cap(fr, t, 'b', ['que t’as pas fait', 'de sport.'], 1080, 92, t0=.7, font=DG, fill=OR)
    if t > 1.6: cap(fr, t, 'c', ['(on est le 2 janvier)'], 1500, 60, t0=1.6)
    return fr
T.append(('s1', scene('s1', 2.8, s1)))

def s2(t):
    fr = DOJO.copy()
    sh = 8 * np.sin(t * 38) * (1 if 0.5 < t % 1.4 < .9 else 0)             # il trépigne
    put(fr, BEBE, W / 2 + sh, 1180 + 10 * np.sin(t * 4), sc=1 + .02 * np.sin(t * 4))
    cap(fr, t, 'faim', ['TON MONSTRE', 'A FAIM.'], 420, 100, t0=.15, font=DG)
    if t > 1.2: sub(fr, t, 'grr', ['Grrrr… (c’est son ventre)'], 1700, 66, t0=1.2)
    return fr
T.append(('s2', scene('s2', 3.0, s2)))

def s3(t):
    fr = BGV.copy()
    cap(fr, t, 'r1', ['2027 commence', 'à la salle.'], 760, 110, t0=.05, font=DG)
    cap(fr, t, 'r2', ['Pas le 15 janvier.'], 1150, 92, t0=.8, font=DG, fill=OR)
    return fr
T.append(('s3', scene('s3', 2.6, s3)))

def s4(t):
    fr = BGV.copy(); end_card(fr, t, 'Nourris-le : fais ta séance.', 'gymonsters.app'); return fr
T.append(('s4', scene('s4', 2.6, s4)))

if os.environ.get('PREVIEW'): raise SystemExit
def fx(add, S, g):
    add(S['s1'] + .05, g['boom'](.5, 70)); add(S['s1'] + .7, g['pop'](.5))
    for k in range(2): add(S['s2'] + .5 + 1.4 * k, g['growl'](.6, .35))
    add(S['s3'] + .05, g['boom'](.5, 90)); add(S['s3'] + .8, g['ding'](1320, .3)); add(S['s4'], g['gong'](.5))
mix_and_mux(T, [], fx, 'janvier_01', bpm=118, prog=(41.2, 49.0, 43.65, 36.71),
            mel=[440, 523.25, 587.33, 523.25, 440, 392, 440, 493.88])
