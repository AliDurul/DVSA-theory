"""Draw the app icons (the "L" brand mark on motorway blue) into public/icons/.

Run: python3 scripts/make-icons.py   (needs Pillow and a bold sans font, e.g. DejaVu Sans Bold)
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, 'public', 'icons')
os.makedirs(out, exist_ok=True)

BLUE = (29, 79, 145)
WHITE = (255, 255, 255)
FONTS = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/Library/Fonts/Arial Bold.ttf', 'C:/Windows/Fonts/arialbd.ttf']
font_path = next((f for f in FONTS if os.path.exists(f)), None)
if not font_path:
    sys.exit('No bold font found; edit FONTS in this script.')


def draw(size, mark_scale):
    """Blue square; a white rounded frame with an "L" covers mark_scale of the width."""
    s = size * 4  # draw large, then downscale for smooth edges
    img = Image.new('RGB', (s, s), BLUE)
    d = ImageDraw.Draw(img)
    m = s * mark_scale
    x0 = (s - m) / 2
    stroke = m * 0.085
    d.rounded_rectangle([x0, x0, x0 + m, x0 + m], radius=m * 0.14, outline=WHITE, width=round(stroke))
    font = ImageFont.truetype(font_path, round(m * 0.62))
    box = d.textbbox((0, 0), 'L', font=font)
    w, h = box[2] - box[0], box[3] - box[1]
    d.text((s / 2 - w / 2 - box[0], s / 2 - h / 2 - box[1]), 'L', font=font, fill=WHITE)
    return img.resize((size, size), Image.LANCZOS)


icons = {
    'icon-192.png': (192, 0.62),
    'icon-512.png': (512, 0.62),
    'icon-maskable-512.png': (512, 0.5),  # Android may crop to a circle: keep the mark well inside
    'apple-touch-icon.png': (180, 0.62),
    'favicon.png': (64, 0.78),
}
for name, (size, scale) in icons.items():
    draw(size, scale).save(os.path.join(out, name), optimize=True)
print('Wrote', ', '.join(icons), 'to public/icons/')
