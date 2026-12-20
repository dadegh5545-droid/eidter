# يركّب لقطات التطبيق الحقيقية (مقصوصة، بلا شريط وضع الدعم) في صورة وحدة لكل «دليل»
# الاستخدام: (cd <مجلد اللقطات> && python app_proofs.py <مجلد الإخراج>)
# كل جزء: (ملف, (x0,y0,x1,y1), rb=تدوير تحت, rt=تدوير فوق, gap=المسافة قبله أو None للافتراضي)
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
OUT = sys.argv[1]
BG = (243, 246, 245)
def P_(f, box, rb=0, rt=0, gap=None): return dict(f=f, box=box, rb=rb, rt=rt, gap=gap)
P = {
 # ميتا للأعمال + لينكدإن (يربطه فريقنا) + سناب شات
 'p1_connect': [P_('m8_acc4.png', (40, 1770, 1250, 2340)), P_('m6_acc2.png', (40, 1082, 1250, 1598)), P_('m6_acc2.png', (40, 1630, 1250, 2146))],
 'p2_insights': [P_('p_mk_best.png', (40, 1530, 1250, 1722)), P_('p_mk_measure.png', (40, 1080, 1250, 1650))],
 'p3_create': [P_('m13_videoreq.png', (40, 395, 1250, 1060)), P_('p_mk_create.png', (40, 975, 1250, 1245))],
 'p4_inbox': [P_('m12_mail.png', (40, 425, 1250, 838), rb=56), P_('m10_comments2.png', (40, 445, 1250, 1268))],
 # الموقع: الكرت الغامق (بلا السعر) + «لا نكتفي ببنائه» + نطاقك / Search Console / الملف التجاري على Google
 'p5_site': [P_('w1_site.png', (40, 1062, 1250, 1580), rb=56),
             P_('w2_site.png', (40, 1458, 1250, 1800)),
             P_('w3_site.png', (40, 958, 1250, 1121), gap=0),
             P_('w3_site.png', (40, 1560, 1250, 1723), gap=0),
             P_('w3_site.png', (40, 1761, 1250, 1924), gap=0),
             P_('w3_site.png', (40, 2120, 1250, 2196), gap=0)],
 # انمُ: إعلانات ميتا + إعلانات Google ويوتيوب
 'p6_ads': [P_('mk_grow3.png', (40, 555, 1250, 1300))],
 # استوديو المحتوى: أنشئ فيديو (يكتب الكلام ويختار اللقطات) + أنشئ بالذكاء الاصطناعي
 'p7_ai': [P_('m14_studio.png', (40, 186, 1250, 822)), P_('m14_studio.png', (40, 1728, 1250, 2490))],
 # واتساب للأعمال: القوالب المعتمدة والرسائل الجماعية + معرّف حساب واتساب للأعمال (WABA ID) من ميتا
 'p8_wa': [P_('wa_bulk.png', (40, 434, 1250, 976)), P_('wa_set_mid.png', (40, 1505, 1250, 2138), rb=56)],
}
def rmask(w, h, r):
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255); return m
def round_end(im, r, top):
    w, h = im.size; m = rmask(w, h + r * 2, r)
    m = m.crop((0, r * 2, w, h + r * 2)) if not top else m.crop((0, 0, w, h))
    out = Image.new('RGB', im.size, BG); out.paste(im, (0, 0), m); return out
def deshadow(im):   # ظل كرت غامق فوق ← الخلفية بلون التطبيق
    g = im.convert('L').filter(ImageFilter.MaxFilter(41)).filter(ImageFilter.MinFilter(41)).filter(ImageFilter.GaussianBlur(6))
    a = np.asarray(im).astype(np.float32); bl = np.asarray(g).astype(np.float32)[..., None]
    lum = a.mean(axis=2, keepdims=True)
    w = np.clip((lum - 60) / np.maximum(bl - 60, 1), 0, 1)
    a = a + w * (np.array(BG, np.float32) - bl); return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
only = sys.argv[2:]
meta = {}
try: meta = json.load(open(f'{OUT}/proofs.json'))
except Exception: pass
for name, parts in P.items():
    if only and name not in only: continue
    ims = []
    for p in parts:
        im = Image.open(p['f']).convert('RGB').crop(p['box'])
        if p['rb']: im = round_end(im, p['rb'], False)
        if p['rt']: im = round_end(im, p['rt'], True)
        if p['f'] == 'p_mk_best.png': im = deshadow(im)
        ims.append((im, p))
    pad, sp = 30, 24
    W = max(i.width for i, _ in ims)
    H = pad * 2 + sum(i.height for i, _ in ims) + sum((sp if p['gap'] is None else p['gap']) for _, p in ims[1:])
    c = Image.new('RGB', (W, H), BG); y = pad; offs = []
    for k, (im, p) in enumerate(ims):
        if k: y += sp if p['gap'] is None else p['gap']
        c.paste(im, (0, y)); offs.append([p['box'][0], p['box'][1], y]); y += im.height
    c.save(f'{OUT}/{name}.png'); meta[name] = {'size': [W, H], 'parts': offs}
    c.resize((W // 3, H // 3)).save(f'pv_{name}.png')
json.dump(meta, open(f'{OUT}/proofs.json', 'w'), indent=1); print(json.dumps({k: meta[k]['size'] for k in meta}))
