# -*- coding: utf-8 -*-
"""خطوط المخطط الذهبية: يطلّع حواف أول فريم من لقطة (Canny بـnumpy/scipy) ويحفظها PNG شفاف ذهبي
   assets/edge_<اسم>.png بنفس مقاس الفريمات (1188x2112) — المحرّك يرسمها بنفس تأطير اللقطة فتنطبق عليها.
   python -X utf8 tools/edges.py tower villa sky"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GOLD = (255, 224, 138)
# الاسم: (sigma للتنعيم، نسبة العتبة العليا percentile، أصغر خط بالبكسل، (فوق نسبة الارتفاع y، أصغر خط هناك) — يشيل خربشة الغيم والبعيد)
CFG = {'tower': (2.2, 88, 60, None), 'villa': (2.0, 86, 50, (.30, 420)), 'sky': (2.2, 89, 60, (.46, 520))}

def canny(g, sigma, hp, minpx, top=None):
    g = nd.gaussian_filter(g, sigma)
    gx, gy = nd.sobel(g, 1), nd.sobel(g, 0)
    mag = np.hypot(gx, gy); ang = (np.rad2deg(np.arctan2(gy, gx)) + 180) % 180
    q = np.zeros_like(mag, dtype=np.uint8)
    q[(ang >= 22.5) & (ang < 67.5)] = 1; q[(ang >= 67.5) & (ang < 112.5)] = 2; q[(ang >= 112.5) & (ang < 157.5)] = 3
    P = np.pad(mag, 1)
    sh = lambda dy, dx: P[1 + dy:P.shape[0] - 1 + dy, 1 + dx:P.shape[1] - 1 + dx]
    nb = [((0, 1), (0, -1)), ((1, 1), (-1, -1)), ((1, 0), (-1, 0)), ((1, -1), (-1, 1))]
    keep = np.zeros_like(mag, dtype=bool)
    for k, (a, b) in enumerate(nb):
        m = q == k; keep |= m & (mag >= sh(*a)) & (mag >= sh(*b))
    nms = np.where(keep, mag, 0)
    hi = np.percentile(nms[nms > 0], hp); lo = hi * .45
    lab, n = nd.label(nms > lo, structure=np.ones((3, 3)))
    strong = np.zeros(n + 1, bool); strong[np.unique(lab[nms > hi])] = True; strong[0] = False
    size = np.bincount(lab.ravel(), minlength=n + 1); strong &= size >= minpx
    if top:                                     # فوق: بس الخطوط الطويلة (حواف الأبراج) — الغيم يطلع خربشة
        yf, mtop = top; ys = np.arange(g.shape[0])[:, None] * np.ones((1, g.shape[1]))
        cy = nd.mean(ys, lab, index=np.arange(n + 1)) / g.shape[0]
        strong &= ~((np.nan_to_num(cy) < yf) & (size < mtop))
    e = strong[lab]
    return e, nms / (nms.max() + 1e-6)

def run(name):
    sigma, hp, minpx, top = CFG[name]
    im = Image.open(os.path.join(ROOT, 'footage', name, 'f_0000.jpg')).convert('L')
    g = np.asarray(im, dtype=np.float32) / 255
    e, s = canny(g, sigma, hp, minpx, top)
    core = nd.binary_dilation(e, iterations=1)
    al = np.clip(core * (.72 + .28 * np.clip(s * 4, 0, 1)), 0, 1)
    rgba = np.zeros((*e.shape, 4), np.uint8); rgba[..., :3] = GOLD; rgba[..., 3] = (al * 255).astype(np.uint8)
    out = os.path.join(ROOT, 'assets', f'edge_{name}.png'); Image.fromarray(rgba, 'RGBA').save(out, optimize=True)
    print(name, f'{e.mean() * 100:.1f}% حواف →', out)

if __name__ == '__main__':
    for n in sys.argv[1:] or list(CFG): run(n)
