#!/usr/bin/env python3
"""Blog topic covers: build the circle photos from src/data/blog-covers.json.

Each photo is a square crop (centre x/y and size as a share of the short side), saturation
down 15% and a 28% purple duotone on top: the "light purple grade" signed off in Dec 2026.
Output: public/blog/cover/photo/<key>.webp (720 px). People cut-outs are made once by hand
(rembg + face-sized crop) and live in public/blog/cover/people/<key>.webp.

Sources: `src/...` paths are in the repo; `envato:<file>` are Envato downloads licensed to the
"Affinity Core Website" project; pass their folder with --envato.

  python3 scripts/blog-covers.py --envato ~/Downloads
"""
import argparse, json, os
import cv2
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('--envato', default=os.path.expanduser('~/Downloads'))
ap.add_argument('--only', nargs='*')
args = ap.parse_args()

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(root, 'src/data/blog-covers.json')))
out = os.path.join(root, 'public/blog/cover/photo')
os.makedirs(out, exist_ok=True)

stops = [(0, (0x16, 0x0f, 0x45)), (0.5, (0x6a, 0x41, 0xf9)), (1, (0xf6, 0xf3, 0xff))]
lut = np.zeros((256, 3), np.uint8)
for i in range(256):
    t = i / 255
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        if a <= t <= b:
            f = (t - a) / (b - a)
            lut[i] = [ca[j] + (cb[j] - ca[j]) * f for j in range(3)]
            break

for key, p in data['photos'].items():
    if args.only and key not in args.only:
        continue
    src = p['src']
    path = os.path.join(args.envato, src[7:]) if src.startswith('envato:') else os.path.join(root, src)
    im = cv2.imread(path)
    if im is None:
        print('missing', key, path)
        continue
    h, w = im.shape[:2]
    side = int(min(h, w) * p.get('s', 0.9))
    x = int(min(max(p.get('x', 0.5) * w - side / 2, 0), w - side))
    y = int(min(max(p.get('y', 0.45) * h - side / 2, 0), h - side))
    c = cv2.resize(im[y:y + side, x:x + side], (720, 720), interpolation=cv2.INTER_AREA)
    hsv = cv2.cvtColor(c, cv2.COLOR_BGR2HSV)
    hsv[..., 1] = (hsv[..., 1] * 0.85).astype(np.uint8)
    c = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    duo = cv2.cvtColor(lut[cv2.cvtColor(c, cv2.COLOR_BGR2GRAY)], cv2.COLOR_RGB2BGR)
    cv2.imwrite(os.path.join(out, f'{key}.webp'), cv2.addWeighted(c, 0.72, duo, 0.28, 0), [cv2.IMWRITE_WEBP_QUALITY, 82])
    print('ok', key)
