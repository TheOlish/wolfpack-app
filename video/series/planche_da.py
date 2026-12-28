"""Planche de style des séries TikTok (une image 1080x1920)."""
from lib import *
fr = glow_bg((60, 40, 130), cy=900, rx=700, ry=1100)
put(fr, LOGO, W / 2, 150, sc=.75)
cap(fr, 1, 't', ['PLANCHE DE STYLE · SÉRIES TIKTOK'], 300, 44, t0=0, font=IN8, stroke=0)
# badges des 6 séries
y = 400
for i, k in enumerate(SERIES):
    lab, col = SERIES[k]; f = F(IN8, 34); w = f.getbbox(lab)[2]; im = Image.new('RGBA', (w + 60, 66), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w + 56, 62], 31, fill=col + (235,)); d.text((28, 11), lab, font=f, fill=(20, 12, 30))
    put(fr, np.array(im), 290 + (i % 2) * 500, y + (i // 2) * 95)
cap(fr, 1, 'p', ['Couleurs du jeu'], 750, 44, t0=0, font=IN8, stroke=0)
for i, c in enumerate([NUIT, VIOLET, OR, BLEU, ROSE, (120, 230, 140)]):
    cv2.rectangle(fr, (115 + i * 145, 800), (235 + i * 145, 900), c, -1); cv2.rectangle(fr, (115 + i * 145, 800), (235 + i * 145, 900), (255, 255, 255), 2)
cap(fr, 1, 'f1', ['TITRES · DELA GOTHIC'], 1010, 56, t0=0, font=DG, fill=OR)
cap(fr, 1, 'f2', ['Textes forts · Oswald'], 1110, 64, t0=0)
TX['s'] = txt_box(['Sous-titres : bandeau noir,', 'mot pour mot avec la voix'], 64); put(fr, TX['s'], W / 2, 1260)
for i, k in enumerate(['loup0', 'taureau1', 'requin2', 'panthere3', 'gorille4']):
    put(fr, rgba_file(CR + k + '.png', 190), 140 + i * 200, 1480)
cap(fr, 1, 'r', ['Accroche écrite dès la 1re image · vrai jeu à l’écran', 'Voix off « Enzo » · logo en fin · 15 à 25 s', 'Aucun avant/après de corps'], 1720, 34, t0=0, font=IN8, stroke=0)
Image.fromarray(fr).save(D + 'planche_da.jpg', quality=92); print('ok')
