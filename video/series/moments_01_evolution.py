"""Série « Moments du jeu » #1 — l'évolution du loup (vraie animation du jeu, capturée image par image)."""
from lib import *

EVO = Seq(D + 'evo/01/')                      # loup0 -> loup1, ~5,1 s, 1080x1920
LAST = EVO.frame(EVO.dur)
BGE = glow_bg((80, 50, 170))
CUB = rgba_file(CR + 'loup0.png', 900)
T = []
def lift(fr, dx=-40, dy=-200):            # la capture du jeu remonte dans la zone sûre TikTok (« ÉVOLUTION ! » était sous la légende)
    return cv2.warpAffine(fr, np.float32([[1, 0, dx], [0, 1, dy]]), (W, H), borderMode=cv2.BORDER_REPLICATE)

def s1(t):                                    # accroche : le louveteau, « un mois de séances… »
    fr = BGE.copy(); put(fr, CUB, 500, 820 + 12 * np.sin(t * 2.2), sc=.9 + .05 * ease(t / 3.6)); vign(fr, .5); badge(fr, 'moments', 1)
    sub(fr, t, 'h', ['Un mois de séances…', 'et mon loup a fait ÇA'], 1640, 80)
    cap(fr, t, 'sem', ['4 SEMAINES', 'PLUS TARD'], 360, 92, t0=.9, font=DG, fill=OR); return fr
T.append(('s1', scene('s1', 3.6, s1)))

def s2(t):                                    # la vraie séquence d'évolution du jeu
    fr = lift(EVO.frame(t)); badge(fr, 'moments', 1); return fr
T.append(('s2', scene('s2', EVO.dur, s2)))

def s3(t):                                    # nouvelle forme + question
    fr = lift(kb(LAST, 1.0 + .04 * ease(t / 4.2))); badge(fr, 'moments', 1)
    sub(fr, t, 'q', ['Chaque séance le fait grandir.'], 1110, 72, t0=.05, t1=2.8)
    sub(fr, t, 'q2', ['Et toi, ton monstre', 'en est où ?'], 1110, 80, t0=2.8); return fr
T.append(('s3', scene('s3', 4.3, s3)))

def s4(t):
    fr = BGE.copy(); tint(fr, (255, 255, 255), max(0, 1 - t / .2))
    end_card(fr, t, 'Ton monstre grandit avec toi.', 'Bientôt sur iPhone et Android'); return fr
T.append(('s4', scene('s4', 2.6, s4)))

if os.environ.get('PREVIEW'): raise SystemExit
def fx(add, S, g):
    add(S['s1'] + .05, g['pop'](.5)); add(S['s1'] + .9, g['ding'](1318, .3))
    add(S['s2'] + .2, g['drone'](2.3, 46, .35)); add(S['s2'] + 2.35, g['whoosh'](.25, .6))
    add(S['s2'] + 2.45, g['boom'](1.0, 70)); add(S['s2'] + 2.62, g['ding'](1568, .35)); add(S['s2'] + 2.62, g['gong'](.5))
    add(S['s4'], g['boom'](.6, 90))
mix_and_mux(T, [('s1', 'g1', .15), ('s3', 'g2', .1)], fx, 'moments_01_evolution', music_from=0.0)
