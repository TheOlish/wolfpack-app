"""Outils communs aux séries TikTok Gymonsters (1080x1920, 30 i/s).
Reprend les aides de video/pub_anime/render_anime.py (kb, put, cap, txt, tint, vign, scene, Clip…)
et ajoute : sous-titres en bandeau, badge de série, carte de fin avec le vrai logo, voix off + musique."""
import os, subprocess, wave, json, bisect, numpy as np, cv2
from PIL import Image, ImageDraw
_here = os.path.dirname(os.path.abspath(__file__))
_src = open(_here + '/../pub_anime/render_anime.py').read()
__file__ = os.path.abspath(_here + '/pilot.py')          # D = dossier de la série
exec(_src.split('\nP = {')[0])
REPO = os.path.abspath(_here + '/../../') + '/'
SITE = REPO + 'src/site/'; CR = REPO + 'creatures/'
_aud = _src[_src.index('env = lambda'):_src.index('add(fx, 0, drone')]
_beat = _src[_src.index('def kick():'):_src.index('prog = [')]

# --- DA commune : couleurs et polices du jeu ---
VIOLET, OR, NUIT, BLEU, ROSE = (150, 90, 255), (255, 200, 70), (14, 10, 26), (90, 170, 255), (255, 120, 190)
SERIES = {'monstre': ('QUEL MONSTRE ES-TU ?', OR), 'moments': ('MOMENTS DU JEU', BLEU), 'duel': ('LE DUEL', ROSE),
          'histoire': ('HISTOIRES', VIOLET), 'coulisses': ('COULISSES', (120, 230, 140)), 'sortie': ('SORTIE', OR)}

def txt_box(lines, size, font=OS7, fill=(255, 255, 255), box=(0, 0, 0, 215)):
    f = F(font, size); pad = 30; lh = int(size * 1.12); ws = [f.getbbox(l)[2] for l in lines]
    im = Image.new('RGBA', (max(ws) + 2 * pad + 40, lh * len(lines) + 2 * pad), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for i, l in enumerate(lines):
        x = (im.width - ws[i]) // 2; y = pad + i * lh; d.rounded_rectangle([x - 20, y + size * .08, x + ws[i] + 20, y + size * 1.16], 16, fill=box)
    for i, l in enumerate(lines):
        x = (im.width - ws[i]) // 2; y = pad + i * lh; d.text((x, y), l, font=f, fill=fill)
    return np.array(im)

def sub(fr, t, key, lines, y=1290, size=76, t0=0., t1=99.):
    """sous-titre TikTok (bandeau noir), visible de t0 à t1"""
    if t < t0 or t > t1: return
    if key not in TX: TX[key] = txt_box(lines, size)
    safe_put(fr, TX[key], y, sc=.85 + .15 * back((t - t0) / .2), al=ease((t - t0) / .1) * (1 - ease((t - t1 + .12) / .12)))

def badge(fr, serie, num=None):
    """étiquette de série en haut à gauche, toujours la même place"""
    lab, col = SERIES[serie]; lab = lab + (f'  #{num}' if num else '')
    key = 'badge_' + lab
    if key not in TX:
        f = F(IN8, 36); w = f.getbbox(lab)[2]; im = Image.new('RGBA', (w + 60, 70), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.rounded_rectangle([0, 0, w + 56, 66], 33, fill=col + (235,)); d.text((28, 12), lab, font=f, fill=(20, 12, 30)); TX[key] = np.array(im)
    im = TX[key]; put(fr, im, SAFE['x0'] + im.shape[1] / 2, SAFE['y0'] + 40)

LOGO = rgba_file(SITE + 'logo-day.webp', 900)
def end_card(fr, t, line1, line2=None, bg=None):
    """carte de fin : vrai logo du jeu + 1 ou 2 lignes"""
    if bg is not None: fr[:] = bg
    safe_put(fr, LOGO, 760, sc=.6 + .4 * back(t / .35), al=ease(t / .15))
    cap(fr, t, 'end1_' + line1, [line1], 1020, 76, t0=.35)
    if line2: cap(fr, t, 'end2_' + line2, [line2], 1300, 56, t0=.7, font=IN8, stroke=0)

yy_, xx_ = np.mgrid[0:H, 0:W].astype(np.float32)
def glow_bg(col=(80, 50, 170), cy=1000, rx=480, ry=700):
    return (np.zeros((H, W, 3)) + NUIT + np.exp(-(((xx_ - W / 2) / rx) ** 2 + ((yy_ - cy) / ry) ** 2))[..., None] * np.array(col)).clip(0, 255).astype(np.uint8)

def cover(img):
    """recadre une image quelconque en 1080x1920 (remplissage)"""
    h, w = img.shape[:2]; s = max(W / w, H / h); r = cv2.resize(img, (int(w * s + .5), int(h * s + .5)), interpolation=cv2.INTER_LANCZOS4)
    y0, x0 = (r.shape[0] - H) // 2, (r.shape[1] - W) // 2; return r[y0:y0 + H, x0:x0 + W].copy()

class Seq:
    """séquence d'images horodatées (capture de l'animation d'évolution du jeu), lue à 30 i/s"""
    def __init__(s, d):
        s.d = d; s.t = json.load(open(d + 't.json')); s.c = {}
    def frame(s, t):
        i = min(max(bisect.bisect_right(s.t, t * 1000) - 1, 0), len(s.t) - 1)
        if i not in s.c: s.c = {i: cv2.cvtColor(cv2.imread(s.d + f'{i:04d}.jpg'), cv2.COLOR_BGR2RGB)}
        return s.c[i].copy()
    @property
    def dur(s): return s.t[-1] / 1000

def mix_and_mux(T, vo_lines, fx_fn, name, bpm=128, prog=(55.0, 43.65, 49.0, 41.2), mel=None, music_from=0.):
    """T = [(scène, durée)], vo_lines = [(scène, fichier, décalage)], fx_fn(add, S) ajoute les bruitages"""
    global N, sr, rng, fx, mu
    dur = sum(d for _, d in T); starts = np.cumsum([0] + [d for _, d in T])[:-1]; S = dict(zip([n for n, _ in T], starts))
    open(OUT + 'list.txt', 'w').write(''.join(f"file '{n}.mp4'\n" for n, _ in T))
    sr = 44100; N = int(sr * (dur + .5)); rng = np.random.default_rng(5)
    fx = np.zeros(N, np.float32); mu = np.zeros(N, np.float32); vo = np.zeros(N, np.float32)
    def add(buf, t, x, g=1.):
        i = int(t * sr)
        if 0 <= i < N: buf[i:i + len(x)] += x[:N - i] * g
    g = globals(); g['add'] = add; g['sr'] = sr; g['N'] = N; g['rng'] = rng; exec(_aud, g); exec(_beat, g)
    fx_fn(lambda t, x, gg=1.: add(fx, t, x, gg), S, g)
    bt = 60 / bpm; mel = mel or [440, 523.25, 659.25, 587.33, 523.25, 493.88, 440, 392]; b = 0
    while music_from + b * bt < dur - .3:
        t = music_from + b * bt; bar, pos = b // 4, b % 4
        if pos == 0 or (pos == 2 and bar % 2): add(mu, t, g['kick']())
        if pos in (1, 3): add(mu, t, g['clap'](), .8)
        for h in range(2): add(mu, t + h * bt / 2, g['hat']())
        if pos == 0: add(mu, t, g['b808'](prog[bar % 4], bt * 4))
        add(mu, t, g['pluck'](mel[b % 8] * 2), .8); b += 1
    mu = mu / (np.abs(mu).max() + 1e-6) * .5
    for sc_, f_, off in vo_lines:
        w = wave.open(D + 'vo/' + f_ + '.wav'); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close()
        add(vo, S[sc_] + off, x / (np.abs(x).max() + 1e-6) * .8)
    env_ = np.convolve(np.abs(vo), np.ones(4410) / 4410, 'same'); duck = 1 - .6 * np.clip(env_ / .05, 0, 1)
    mix = np.tanh((fx * .55 * duck + mu * duck + vo * 1.15) * 1.1)
    w = wave.open(OUT + 'mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(mix, -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
    fin = D + name + '.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', OUT + 'list.txt', '-i', OUT + 'mix.wav',
                    '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-ar', '48000', '-t', f'{dur:.2f}', '-movflags', '+faststart', OUT + '_fin.tmp.mp4'], check=True)
    os.replace(OUT + '_fin.tmp.mp4', fin); print('ok', name, round(dur, 2)); return S

def vo_len(f):
    w = wave.open(D + 'vo/' + f + '.wav'); n = w.getnframes() / w.getframerate(); w.close(); return n
