# يركّب لقطات التطبيق الحقيقية (مقصوصة، بلا شريط وضع الدعم) في صورة وحدة لكل «دليل»
import sys, json
from PIL import Image, ImageDraw
OUT = sys.argv[1]
BG = (243, 246, 245)
def rmask(w, h, r):
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255); return m
P = {
 'p1_connect': [('p_mk_top.png', (40, 430, 1250, 885), 0), ('m5_accounts.png', (40, 1900, 1250, 2405), 0)],
 'p2_insights': [('p_mk_best.png', (40, 1530, 1250, 1722), 0), ('p_mk_measure.png', (40, 1080, 1250, 1650), 0)],
 'p3_create': [('m13_videoreq.png', (40, 395, 1250, 1060), 0), ('p_mk_create.png', (40, 975, 1250, 1245), 0)],
 'p4_inbox': [('m12_mail.png', (40, 425, 1250, 838), 56), ('m10_comments2.png', (40, 445, 1250, 1268), 0)],
}
meta = {}
for name, parts in P.items():
    ims = []
    for f, box, rb in parts:
        im = Image.open(f).convert('RGB').crop(box)
        if rb:   # قصّ بنهاية مربعة ← نرجّع زوايا مدوّرة تحت
            bgim = Image.new('RGB', im.size, BG); m = rmask(im.width, im.height + rb * 2, rb).crop((0, rb * 2, im.width, im.height + rb * 2))
            bgim.paste(im, (0, 0), m); im = bgim
        if f == 'p_mk_best.png':   # ظل الكرت الغامق اللي فوق ← نسوّي الخلفية بلون التطبيق ونخلي النص
            import numpy as np
            from PIL import ImageFilter
            g = im.convert('L').filter(ImageFilter.MaxFilter(41)).filter(ImageFilter.MinFilter(41)).filter(ImageFilter.GaussianBlur(6))
            a = np.asarray(im).astype(np.float32); bl = np.asarray(g).astype(np.float32)[..., None]
            lum = a.mean(axis=2, keepdims=True)
            w = np.clip((lum - 60) / np.maximum(bl - 60, 1), 0, 1)
            a = a + w * (np.array(BG, np.float32) - bl); im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        ims.append((im, box))
    pad, sp = 30, 24
    W = max(i.width for i, _ in ims); H = pad * 2 + sum(i.height for i, _ in ims) + sp * (len(ims) - 1)
    c = Image.new('RGB', (W, H), BG); y = pad; offs = []
    for im, box in ims:
        c.paste(im, (0, y)); offs.append([box[0], box[1], y]); y += im.height + sp
    c.save(f'{OUT}/{name}.png'); meta[name] = {'size': [W, H], 'parts': offs}
    c.resize((W // 3, H // 3)).save(f'pv_{name}.png')
json.dump(meta, open(f'{OUT}/proofs.json', 'w'), indent=1); print(json.dumps(meta))
