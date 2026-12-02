"""Build src/assets/signs/<id>.jpg from the official DfT traffic sign image archives.

1. Download the "JPG" zip files from https://www.gov.uk/guidance/traffic-sign-images
   (warning, regulatory, speed limit, bus and cycle, information, level crossing,
   motorway, tram, traffic calming, low bridge, direction and tourist, on-street parking).
2. Unzip them all into one folder.
3. Run:  python3 scripts/prepare-signs.py <folder-with-unzipped-images>

Images are Crown copyright, reproduced under the Open Government Licence v3.0.
Requires Pillow (pip install pillow).
"""
import glob
import os
import re
import sys

from PIL import Image

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src_dir = sys.argv[1]
out_dir = os.path.join(root, 'src', 'assets', 'signs')
os.makedirs(out_dir, exist_ok=True)

signs_js = open(os.path.join(root, 'src', 'data', 'signs.js'), encoding='utf-8').read()
wanted = re.findall(r"id: '([^']+)', dft: '([^']+)'", signs_js)

index = {}
for path in glob.glob(os.path.join(src_dir, '**', '*.jpg'), recursive=True):
    index.setdefault(os.path.basename(path)[:-4], path)

missing = []
for sign_id, dft in wanted:
    path = index.get(dft)
    if not path:
        missing.append(f'{sign_id} ({dft})')
        continue
    im = Image.open(path).convert('RGB')
    im.thumbnail((280, 280), Image.LANCZOS)
    im.save(os.path.join(out_dir, sign_id + '.jpg'), 'JPEG', quality=84, optimize=True, progressive=True)

print(f'{len(wanted) - len(missing)} images written to {out_dir}')
if missing:
    print('Missing:', ', '.join(missing))
    sys.exit(1)
