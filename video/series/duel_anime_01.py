"""Série « Le duel » — version anime : le héros et le Loup (forme 2) face à Léa et le Taureau (forme 2), dans un dojo.
Clips animés Google Flow (Veo 3.1 Lite, 8 s, 720p) dans clips/ : c1_faceoff, c2_lui, c3_elle, c4_choc.
Images clés Nano Banana 3 à partir de pub_anime/keys/p6_sortie, pub_duel/keys/alt_k4_tapis_face et des créatures du jeu."""
from lib import *
T = []
C1 = Clip('c1_faceoff', .6, 3.6); C2 = Clip('c2_lui', .8, 2.4); C3 = Clip('c3_elle', 2.0, 2.4); C4 = Clip('c4_choc', 0., 4.8)
BGV = glow_bg((70, 40, 150))

def lab(key, s, col, size=96):
    if key not in TX: TX[key] = txt([s], size, font=DG, fill=col)
    return TX[key]

def s1(t):
    fr = C1.frame(t); vign(fr, .35); badge(fr, 'duel')
    cap(fr, t, 'h1', ['LE DUEL', 'DE LA SEMAINE'], 380, 86, t0=.05, font=DG)
    if t > .9:
        a = ease((t - .9) / .15)
        put(fr, lab('toi', 'TOI', BLEU), 290, 1560, sc=.7 + .3 * back((t - .9) / .25), al=a)
        put(fr, lab('elle', 'ELLE', ROSE), 800, 1560, sc=.7 + .3 * back((t - 1.05) / .25), al=ease((t - 1.05) / .15))
        put(fr, lab('vs', 'VS', (230, 230, 240), 80), W / 2, 1560, al=ease((t - 1.2) / .15))
    return fr
T.append(('s1', scene('s1', 3.6, s1)))

def s2(t):
    fr = (C2 if C2.ok else C1).frame(t); vign(fr, .3); badge(fr, 'duel')
    sub(fr, t, 'l1', ['Toi : 4 séances cette semaine.'], 1660, 72, t0=.2); return fr
T.append(('s2', scene('s2', 2.4, s2)))

def s3(t):
    fr = (C3 if C3.ok else C1).frame(t); vign(fr, .3); badge(fr, 'duel')
    sub(fr, t, 'l2', ['Elle : 5.'], 1660, 84, t0=.2); return fr
T.append(('s3', scene('s3', 2.4, s3)))

def s4(t):
    fr = C4.frame(t); vign(fr, .25); badge(fr, 'duel')
    cap(fr, t, 'win', ['UN SEUL MONSTRE', 'GAGNE.'], 400, 84, t0=2.2, font=DG, fill=OR)
    return fr
T.append(('s4', scene('s4', 4.8, s4)))

def s5(t):
    fr = BGV.copy(); tint(fr, (255, 255, 255), max(0, 1 - t / .3))
    end_card(fr, t, 'Qui gagne chez vous ?', 'gymonsters.app'); return fr
T.append(('s5', scene('s5', 2.8, s5)))

if os.environ.get('PREVIEW'): raise SystemExit
def fx(add, S, g):
    add(S['s1'] + .05, g['boom'](.6, 60)); add(S['s1'] + .9, g['pop'](.5)); add(S['s1'] + 1.05, g['pop'](.5))
    add(S['s2'], g['whoosh'](.25, .5)); add(S['s2'] + .3, g['growl'](1.0, .45))
    add(S['s3'], g['whoosh'](.25, .5)); add(S['s3'] + 1.4, g['boom'](.7, 110))
    add(S['s4'], g['whoosh'](.4, .6)); add(S['s4'] + 1.3, g['boom'](1.0, 50)); add(S['s4'] + 1.35, g['growl'](1.2, .4)); add(S['s4'] + 3.9, g['boom'](.8, 70))
    add(S['s5'], g['gong'](.5))
mix_and_mux(T, [], fx, 'duel_anime_01', bpm=140, prog=(41.2, 49.0, 36.71, 43.65),
            mel=[330, 392, 440, 523.25, 493.88, 440, 392, 349.23])
