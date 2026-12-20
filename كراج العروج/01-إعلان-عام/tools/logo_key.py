# -*- coding: utf-8 -*-
"""Make a transparent logo from the logo-on-black JPG (the original file is only read).
Alpha follows brightness (black → transparent), colours are un-premultiplied so edges keep their colour.
Also prints the dominant brand red. Usage: python -I logo_key.py <logo.jpg> <out.png>"""
import sys
import numpy as np
from PIL import Image

im = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(np.float32) / 255
mx = im.max(axis=2)
a = np.clip((mx - 0.07) / 0.18, 0, 1)
rgb = np.clip(im / np.maximum(a[..., None], 1e-3), 0, 1)
rgb = np.where(a[..., None] > 0, rgb, 0)
out = np.dstack([rgb, a]) * 255
img = Image.fromarray(out.astype(np.uint8), "RGBA")
bbox = img.getbbox()
img = img.crop(bbox)
img.save(sys.argv[2])
# brand red: saturated reddish pixels
r, g, b = im[..., 0], im[..., 1], im[..., 2]
m = (r > 0.5) & (g < 0.3) & (b < 0.3)
print("size", img.size, "bbox", bbox, "red px", int(m.sum()))
if m.any():
    c = (np.median(im[m], axis=0) * 255).astype(int)
    print("brand red #%02X%02X%02X" % tuple(c))
