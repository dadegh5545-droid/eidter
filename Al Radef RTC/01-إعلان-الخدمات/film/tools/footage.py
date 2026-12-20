# -*- coding: utf-8 -*-
"""يقص لقطات الفيديو (Pexels) لفريمات JPEG عمودية 1188x2112 (أكبر من الشاشة بـ10% للدفع/الزوم)
   في film/footage/<اسم>/f_0000.jpg + footage/index.json — المحرّك يقرأها فريم فريم (MOTION.prefetch).
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)
   المصدر: scratchpad/rtc/dl/<رقم Pexels>.mp4 — وإذا انمسح: الروابط في ../المصادر.txt"""
import json, os, subprocess, sys, shutil

FF = r'C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/'
SRC = r'C:/Users/DELL/AppData/Local/Temp/claude/s/629561990540/scratchpad/rtc/dl/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'footage')
W, H = 1188, 2112
HLG = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p'
G = 'eq=contrast=1.04:saturation=1.04'

# الاسم: (رقم Pexels، من ثانية، المدة، fps، قص أفقي للعرضي fx 0..1، فلتر لون، hlg)
SHOTS = {
    'leak':   ('34233544', 0.4, 3.2, 30, None, G, False),     # بايب يقطّر على جدار حجر
    'bulb':   ('36512564', 2.0, 2.6, 30, None, 'eq=contrast=1.08', False),   # لمبة معلّقة (أبيض وأسود)
    'wall':   ('12568633', 7.2, 3.0, 30, None, G, False),     # جدار مكسور / باب جديد
    'doha':   ('29444616', 2.0, 3.6, 30, None, 'eq=contrast=1.05:saturation=1.06', False),   # الدوحة من فوق (نهار)
    'doha2':  ('37979792', 3.0, 3.2, 30, None, 'eq=contrast=1.03:saturation=1.04', True),    # الدوحة وقت الشروق
    'faucet': ('9890450',  1.0, 3.0, 30, .45, 'eq=contrast=1.04:saturation=1.0,unsharp=5:5:0.6', False),  # سبّاك يصلّح حنفية (1080p)
    'pipes':  ('7584762',  5.0, 3.0, 30, .50, G, False),      # تمديد بايبات تحت المغسلة (4K)
    'wiring': ('34572318', 0.3, 3.0, 30, .60, G, False),      # تمديد أسلاك كهرباء بالجدار (4K)
    'light':  ('5391403',  3.0, 3.0, 30, .50, G, False),      # تركيب إضاءة بالسقف (4K)
    'paint':  ('17998566', 9.0, 3.0, 30, None, G, False),     # صبغ الجدار بالرول
    'shelf':  ('40482317', 2.0, 2.6, 30, None, G, False),     # تركيب رفوف/ديكور خشب
    'stairs': ('8558508',  5.0, 2.6, 30, None, G, False),     # درج خشب
    'marble': ('35217053', 5.0, 2.6, 30, None, G, False),     # تلميع رخام
    'tiles':  ('4729560', 13.0, 3.0, 30, .45, G, False),      # تركيب بلاط أرضيات
    'eng':    ('6474144',  3.0, 3.2, 30, None, G, False),     # مهندس بخوذة (بلا شعار) يقرأ المخطط بغرفة تحت التجديد — بدل 35168473 (خوذهم عليها شعار شركة ثانية)
    'site':   ('36655883', 2.0, 3.0, 30, None, G, False),     # موقع بناء ورافعة
    'plan':   ('7646445',  1.0, 3.0, 30, None, G, False),     # مخطط بيت (أول فكرة)
    'room':   ('37522009', 0.5, 3.4, 30, None, 'eq=contrast=1.02:saturation=1.02', True),    # صالة جاهزة (التسليم)
    'night':  ('32195172', 3.0, 9.0, 30, None, 'eq=contrast=1.05:saturation=1.05', False),   # الدوحة بالليل (الختام)
}

def probe(f):
    r = subprocess.run([FF + 'ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'json', f], capture_output=True, text=True)
    s = json.loads(r.stdout)['streams'][0]; return s['width'], s['height']

def run(name):
    pid, ss, dur, fps, fx, grade, hlg = SHOTS[name]
    src = SRC + pid + '.mp4'; w, h = probe(src)
    vf = []
    if hlg: vf.append(HLG)
    if w > h:                                   # عرضي: قص عمودي 9:16 حول fx
        cw = int(h * 9 / 16) // 2 * 2; x = int(max(0, min(w - cw, w * fx - cw / 2)))
        vf.append(f'crop={cw}:{h}:{x}:0')
    elif h / w > 16 / 9 + .01:                  # أطول من 9:16 (مثل 1440x2732): قص من النص بلا مط
        ch = int(w * 16 / 9) // 2 * 2; vf.append(f'crop={w}:{ch}:0:{(h - ch) // 2}')
    vf += [f'fps={fps}', f'scale={W}:{H}:flags=lanczos', 'setsar=1']
    if grade: vf.append(grade)
    d = os.path.join(OUT, name)
    if os.path.isdir(d): shutil.rmtree(d)
    os.makedirs(d)
    subprocess.run([FF + 'ffmpeg', '-v', 'error', '-y', '-ss', f'{ss:.3f}', '-t', f'{dur:.3f}', '-i', src, '-an', '-vf', ','.join(vf),
                    '-q:v', '2', '-start_number', '0', os.path.join(d, 'f_%04d.jpg')], check=True)
    n = len([f for f in os.listdir(d) if f.endswith('.jpg')])
    print(f'{name:7s} {pid:9s} {w}x{h} → {n} فريم @{fps}')
    return {'fps': fps, 'n': n, 'src': pid, 'in': ss}

if __name__ == '__main__':
    names = sys.argv[1:] or list(SHOTS)
    idxf = os.path.join(OUT, 'index.json')
    os.makedirs(OUT, exist_ok=True)
    idx = json.load(open(idxf, encoding='utf-8')) if os.path.exists(idxf) else {}
    for n in names: idx[n] = run(n)
    json.dump(idx, open(idxf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
