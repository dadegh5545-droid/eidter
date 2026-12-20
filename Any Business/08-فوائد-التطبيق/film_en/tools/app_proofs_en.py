# -*- coding: utf-8 -*-
"""لقطات «Inside the app» للنسخة الإنجليزية — من مساحة KAMARA TRADING (وضع الدعم، تنقّل فقط، 2026-12-14)
وصفحات Any Business العامة. اللقطات بمقاس جوال 430×932@3 (1290×2796).
الاستخدام: python -X utf8 app_proofs_en.py <مجلد اللقطات> <مجلد الإخراج>
كل جزء: ملف + قص (x0,y0,x1,y1) + تدوير طرف الكرت (rb/rt مع حدود الكرت card=(x0,x1)) + تغطية (mask) + تمييزات بإحداثيات اللقطة.
يكتب <out>/pN_*.png و<out>/proofs.json (المقاس + التمييزات بإحداثيات الصورة المركّبة) ومعاينة pv_*.png بالتمييزات."""
import sys, json
from PIL import Image, ImageDraw, ImageFilter
SRC, OUT = sys.argv[1], sys.argv[2]
BG = (241, 244, 244)
X0, X1 = 40, 1250


def part(f, y0, y1, rb=0, rt=0, card=None, mask=(), hl=(), gap=None, x0=X0, x1=X1, tog=None):
    return dict(f=f, box=(x0, y0, x1, y1), rb=rb, rt=rt, card=card, mask=mask, hl=hl, gap=gap, tog=tog)


# hl: (x, y, w, h, kind, delay) بإحداثيات اللقطة الأصلية · mask: (x0, y0, x1, y1) يتغطّى بلون الخلفية
P = {
    # 01 — «and you don't lift a finger»: 6/7 مربوطة 86٪ + Get set up (Done ×4)
    'p1_connect': [
        part('acc_0', 445, 1068, hl=[(80, 590, 1130, 240, 'box', .45), (100, 860, 1100, 140, 'box', .85)]),
        part('acc_4', 965, 2030, rb=56, card=(53, 1231), hl=[(80, 1300, 1150, 715, 'box', 1.2)]),
    ],
    # 03 — «which one got the most views»: 14 مشاهدة + كرت فيسبوك Views 14
    'p2_insights': [
        part('dash_0', 1015, 1692, rb=56, card=(53, 1231), hl=[(90, 1185, 470, 240, 'box', .45)]),
        part('res_2', 340, 745, rb=40, card=(60, 1234), hl=[(650, 540, 535, 180, 'box', .9)]),
    ],
    # 03 — «Our team makes your videos… posts them to all your platforms»
    'p3_create': [
        part('vreq_0', 360, 1140, hl=[(286, 686, 795, 38, 'under', .45), (106, 912, 1078, 158, 'box', .85)]),
        part('mkt_1', 830, 1310, hl=[(58, 1008, 1180, 292, 'box', 1.2)]),
    ],
    # 04 — «arrive in one WhatsApp… AI replies»: واتساب 9/7 + الرد بالذكاء الاصطناعي (المفتاح يتفعّل)
    'p4_inbox': [
        part('dash_6', 292, 800, rb=48, card=(53, 1229), hl=[(100, 582, 1080, 208, 'box', .45)]),
        part('cmt_0', 1850, 2425, rb=48, card=(57, 1233), hl=[(120, 1890, 1090, 260, 'box', .85)], gap=24, tog=(1000, 2283, 150, 87, 1.5)),
    ],
    # 02 — «your customers find you on Google»: We don't just build it + نطاقك + Google + 4 حجوزات (بلا السعر)
    'p5_site': [
        part('web_2', 935, 1262, rt=0, hl=[(110, 1160, 800, 54, 'under', .45)]),
        part('web_2', 1690, 1892, gap=0, hl=[(110, 1694, 1060, 186, 'box', .8)]),
        part('web_3', 1418, 1852, rb=48, card=(55, 1231), gap=0, hl=[(110, 1420, 1100, 430, 'box', 1.1)]),
        part('dash_7', 1895, 2165, rt=40, rb=40, card=(53, 1227), hl=[(100, 1915, 1085, 228, 'box', 1.5)]),
    ],
    # 03 — «Boost any video with Meta Ads or Google Ads»
    'p6_ads': [part('mkt_2', 780, 1478, hl=[(58, 965, 1180, 240, 'box', .45), (58, 1232, 1180, 240, 'box', .85)])],
    # 03 — «AI video… ready-made video»: Create video + Create with AI
    'p7_ai': [
        part('studio_0', 415, 760, hl=[(55, 425, 1180, 330, 'box', .45)]),
        part('studio_0', 1600, 2392, hl=[(55, 1960, 1180, 210, 'box', .9)]),
    ],
    # 04 — «official WhatsApp Business API… approved templates, bulk messages» (الرقم مغطّى)
    'p8_wa': [
        part('wa_0', 372, 548, mask=[(215, 470, 560, 532)], hl=[(925, 430, 285, 75, 'box', .45)]),
        part('watpl_0', 1715, 1975, rb=48, card=(53, 1235), hl=[(52, 1895, 330, 72, 'box', .85)]),
        part('wabulk_0', 768, 1305, hl=[(52, 1128, 1210, 175, 'box', 1.25)]),
    ],
}


def round_card(im, cx0, cx1, r, bottom=True):
    """يدوّر طرف الكرت المقصوص (القص قطع الكرت بالنص): بكسلات الزاوية برّا القوس تصير خلفية"""
    w, h = im.size; px = im.load()
    for yy in range(r):
        y = h - 1 - yy if bottom else yy
        dy = r - yy - .5
        for (cx, sgn) in ((cx0, 1), (cx1, -1)):
            for xx in range(r):
                x = cx + sgn * xx
                if 0 <= x < w:
                    dx = r - xx - .5
                    if dx * dx + dy * dy > r * r: px[x, y] = BG
        for x in list(range(0, max(0, cx0))) + list(range(min(w, cx1 + 1), w)): px[x, y] = BG
    return im


meta = {}
for name, parts in P.items():
    ims = []
    for p in parts:
        im = Image.open(f"{SRC}/{p['f']}.png").convert('RGB')
        d = ImageDraw.Draw(im)
        for m in p['mask']: d.rectangle(m, fill=BG)
        x0, y0, x1, y1 = p['box']; im = im.crop((x0, y0, x1, y1))
        if p['card']:
            cx0, cx1 = p['card'][0] - x0, p['card'][1] - x0
            if p['rb']: round_card(im, cx0, cx1, p['rb'], True)
            if p['rt']: round_card(im, cx0, cx1, p['rt'], False)
        ims.append((im, p))
    pad, sp = 30, 24
    W = max(i.width for i, _ in ims)
    H = pad * 2 + sum(i.height for i, _ in ims) + sum((sp if p['gap'] is None else p['gap']) for _, p in ims[1:])
    c = Image.new('RGB', (W, H), BG); y = pad; hls = []; tog = None
    for k, (im, p) in enumerate(ims):
        if k: y += sp if p['gap'] is None else p['gap']
        c.paste(im, (0, y))
        for (hx, hy, hw, hh, kind, dl) in p['hl']:
            hls.append({'x': hx - p['box'][0], 'y': hy - p['box'][1] + y, 'w': hw, 'h': hh, 'kind': kind, 'delay': dl})
        if p['tog']: tx, ty, tw, th, td = p['tog']; tog = {'x': tx - p['box'][0], 'y': ty - p['box'][1] + y, 'w': tw, 'h': th, 'delay': td}
        y += im.height
    c.save(f'{OUT}/{name}.png'); meta[name] = {'size': [W, H], 'hl': hls, 'tog': tog}
    pv = c.copy(); d = ImageDraw.Draw(pv)
    for h in hls:
        if h['kind'] == 'under': d.rectangle((h['x'], h['y'] + h['h'] + 5, h['x'] + h['w'], h['y'] + h['h'] + 13), fill=(229, 87, 126))
        else: d.rounded_rectangle((h['x'] - 8, h['y'] - 8, h['x'] + h['w'] + 8, h['y'] + h['h'] + 8), 18, outline=(229, 87, 126), width=6)
    pv.resize((W // 3, H // 3)).save(f'{SRC}/pv_{name}.png')
json.dump(meta, open(f'{OUT}/proofs.json', 'w'), indent=1)
print(json.dumps({k: meta[k]['size'] for k in meta}))
