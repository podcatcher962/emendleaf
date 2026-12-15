# -*- coding: utf-8 -*-
"""Generate emendleaf.ico (deep green rounded tile, serif E, cream rule)."""
import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SS = 4
N = 256 * SS
TOP = (36, 91, 68)
BOT = (18, 54, 40)
CREAM = (245, 239, 224)
GOLD = (214, 178, 110)

img = Image.new('RGBA', (N, N), (0, 0, 0, 0))
grad = Image.new('RGBA', (N, N))
gd = ImageDraw.Draw(grad)
for y in range(N):
    t = y / (N - 1)
    c = tuple(int(TOP[i] + (BOT[i] - TOP[i]) * t) for i in range(3)) + (255,)
    gd.line([(0, y), (N, y)], fill=c)

mask = Image.new('L', (N, N), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, N - 1, N - 1], radius=int(N * 0.225), fill=255)
img = Image.composite(grad, Image.new('RGBA', (N, N), (0, 0, 0, 0)), mask)
d = ImageDraw.Draw(img)

pad = int(N * 0.048)
d.rounded_rectangle([pad, pad, N - 1 - pad, N - 1 - pad], radius=int(N * 0.185),
                    outline=CREAM + (96,), width=max(2, int(N * 0.011)))

font_path = None
for cand in (r'C:\Windows\Fonts\georgiab.ttf', r'C:\Windows\Fonts\georgia.ttf'):
    if os.path.isfile(cand):
        font_path = cand
        break
font = ImageFont.truetype(font_path, int(N * 0.58)) if font_path else ImageFont.load_default()

text = 'E'
bbox = d.textbbox((0, 0), text, font=font)
w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
d.text(((N - w) / 2 - bbox[0], (N - h) / 2 - bbox[1] - int(N * 0.04)), text, font=font, fill=CREAM + (255,))
d.rounded_rectangle([int(N * 0.355), int(N * 0.775), int(N * 0.645), int(N * 0.775) + int(N * 0.015)],
                    radius=int(N * 0.0075), fill=GOLD + (255,))

big = img.resize((256, 256), Image.LANCZOS)
big.save(os.path.join(HERE, 'emendleaf.png'))
big.save(os.path.join(HERE, 'emendleaf.ico'), format='ICO',
         sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
print('icon ok', os.path.getsize(os.path.join(HERE, 'emendleaf.ico')))
