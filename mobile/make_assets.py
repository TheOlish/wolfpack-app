"""Génère toutes les icônes et écrans de démarrage de l'appli mobile, plus les visuels du Play Store.
Sources : icons/icon-logo.jpg (icône), logo-day.webp (logo), creatures/loup3.png (loup).
Lancer depuis mobile/ :  python3 make_assets.py
"""
import os, glob
from PIL import Image, ImageDraw, ImageFilter

R = '..'
BG = (11, 10, 18)
ICON = Image.open(f'{R}/icons/icon-logo.jpg').convert('RGB')
LOGO = Image.open(f'{R}/logo-day.webp').convert('RGBA')
WOLF = Image.open(f'{R}/creatures/loup3.png').convert('RGBA')
RES = 'android/app/src/main/res'
DENS = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}


def glow(size, color=(140, 70, 255), alpha=110, r=0.42):
    w, h = size
    g = Image.new('RGBA', size, (0, 0, 0, 0))
    d = ImageDraw.Draw(g)
    rr = int(min(w, h) * r)
    d.ellipse((w // 2 - rr, h // 2 - rr, w // 2 + rr, h // 2 + rr), fill=color + (alpha,))
    return g.filter(ImageFilter.GaussianBlur(rr // 2))


def splash(w, h):
    im = Image.new('RGBA', (w, h), BG + (255,))
    im.alpha_composite(glow((w, h)))
    s = min(w, h)
    lw = int(s * 0.62)
    lg = LOGO.resize((lw, int(LOGO.height * lw / LOGO.width)), Image.LANCZOS)
    wf = WOLF.resize((int(s * 0.34),) * 2, Image.LANCZOS)
    top = h // 2 - (wf.height + lg.height) // 2
    im.alpha_composite(wf, ((w - wf.width) // 2, top))
    im.alpha_composite(lg, ((w - lg.width) // 2, top + wf.height - int(lg.height * 0.15)))
    return im.convert('RGB')


def save(im, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path)


# --- iOS : une icône 1024 sans transparence, un écran de démarrage 2732 ---
save(ICON.resize((1024, 1024), Image.LANCZOS), 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png')
sp = splash(2732, 2732)
for f in glob.glob('ios/App/App/Assets.xcassets/Splash.imageset/*.png'):
    sp.save(f)

# --- Android : icônes classiques, rondes, adaptatives (avant-plan 108 dp) ---
mask_cache = {}
for d, k in DENS.items():
    n = int(48 * k)
    save(ICON.resize((n, n), Image.LANCZOS), f'{RES}/mipmap-{d}/ic_launcher.png')
    rnd = ICON.resize((n, n), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', (n * 4, n * 4), 0)
    ImageDraw.Draw(m).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255)
    rnd.putalpha(m.resize((n, n), Image.LANCZOS))
    save(rnd, f'{RES}/mipmap-{d}/ic_launcher_round.png')
    f = int(108 * k)
    # l'icône pleine remplit la couche : le M reste dans la zone sûre (66 dp au centre)
    save(ICON.resize((f, f), Image.LANCZOS), f'{RES}/mipmap-{d}/ic_launcher_foreground.png')
    for o, (w, h) in {'port': (320, 480), 'land': (480, 320)}.items():
        save(splash(int(w * k), int(h * k)), f'{RES}/drawable-{o}-{d}/splash.png')
save(splash(480, 320), f'{RES}/drawable/splash.png')
bgxml = f'{RES}/values/ic_launcher_background.xml'
open(bgxml, 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#170A26</color>\n</resources>\n')

# --- Play Store : icône 512 et bannière 1024 x 500 ---
os.makedirs('store', exist_ok=True)
ICON.resize((512, 512), Image.LANCZOS).save('store/play-icone-512.png')
fg = Image.new('RGBA', (1024, 500), BG + (255,))
fg.alpha_composite(glow((1024, 500), alpha=140, r=0.5))
wf = WOLF.resize((420, 420), Image.LANCZOS)
fg.alpha_composite(wf, (40, 50))
lw = 540
lg = LOGO.resize((lw, int(LOGO.height * lw / LOGO.width)), Image.LANCZOS)
fg.alpha_composite(lg, (450, 120))
d = ImageDraw.Draw(fg)
try:
    from PIL import ImageFont
    ft = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', 34)
except Exception:
    ft = None
d.text((480, 300), "Ta créature évolue avec toi", fill=(235, 230, 245), font=ft)
fg.convert('RGB').save('store/play-banniere-1024x500.png')
# icône de notification Android : silhouette blanche du loup
a=WOLF.split()[3].point(lambda v:255 if v>100 else 0);a=a.crop(a.getbbox());s2=max(a.size);sq=Image.new('L',(s2,s2),0);sq.paste(a,((s2-a.size[0])//2,(s2-a.size[1])//2))
for d,k in DENS.items():
    n=int(24*k);m=sq.resize((int(n*.84),)*2,Image.LANCZOS);o=Image.new('RGBA',(n,n),(255,255,255,0));o.paste(Image.new('RGBA',m.size,(255,255,255,255)),((n-m.size[0])//2,)*2,m)
    save(o,f'{RES}/drawable-{d}/ic_stat_gym.png')
print('ok')
