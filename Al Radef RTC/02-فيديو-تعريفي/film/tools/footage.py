# -*- coding: utf-8 -*-
"""يقص لقطات الفيديو (Pexels) لفريمات JPEG عمودية 1188x2112 (أكبر من الشاشة بـ10% للدفع/الزوم)
   في film/footage/<اسم>/f_0000.jpg + footage/index.json — المحرّك يقرأها فريم فريم (MOTION.prefetch).
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)
   المصدر: scratchpad/rtc/dl/<رقم Pexels>.mp4 — وإذا انمسح: الروابط في ../المصادر.txt (فيديو 02)"""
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
    'tower':  ('29444616', 6.0, 4.2, 30, None, 'eq=contrast=1.05:saturation=1.06', False),  # أبراج الخليج الغربي من فوق (الافتتاح: مخطط ← حقيقة) — بدل 35515863 (عليه شعار بنك ولوحة إعلان)
    'dhow':   ('32177421', 0.3, 3.4, 30, None, 'eq=contrast=1.04:saturation=1.04', False),  # داو + أفق الدوحة («حلول تجارة ومقاولات»)
    'flag':   ('12844318', 2.0, 3.4, 30, None, 'eq=contrast=1.04:saturation=1.04', False),  # علم قطر على الداو («في قطر»)
    'team':   ('8482295',  2.0, 3.0, 30, None, G, False),     # فريق بخوذ بيضاء (بلا شعار) يقرأ المخطط («نشتغل معك»)
    'cont':   ('37805446', 3.0, 2.6, 30, None, G, False),     # تفريغ حاوية بضاعة («التوريد»)
    'build':  ('33388930', 2.0, 2.6, 30, None, G, False),     # بيت تحت الإنشاء من فوق («المقاولات»)
    'proj':   ('39590037', 0.5, 2.6, 30, None, G, False),     # مشروع داخلي فخم جاهز («المشاريع»)
    'villa':  ('28947949', 0.3, 5.0, 30, None, 'eq=contrast=1.04:saturation=1.05', False),  # فلل من فوق («من أول فكرة لين التسليم»: مخطط ← حقيقة)
    'fix':    ('6195527',  1.0, 3.6, 30, None, G, False),     # تركيب لوح رخام بالشفّاط («الصيانة والتجديد»)
    'tap':    ('9890452',  2.0, 3.0, 30, .73, 'eq=contrast=1.04,unsharp=5:5:0.5', False),  # حنفية ومفتاح أحمر («السباكة»)
    'panel':  ('28886877', 1.5, 2.6, 30, .62, G, False),      # لوحة كهرباء («توصيلات الكهرباء»)
    'lamp':   ('7641180',  4.0, 2.6, 30, None, G, False),     # تركيب ثريا («الإضاءة»)
    'paint':  ('6764583',  2.0, 2.6, 30, None, G, False),     # صبغ جدار رمادي («الدهانات والصبغ»)
    'wood':   ('41120463', 3.0, 2.6, 30, .45, G, False),      # صنفرة باب خشب («الديكورات الخشبية»)
    'stair':  ('34810177', 1.0, 2.4, 30, .55, G, False),      # درج بدرابزين خشب («الدرج»)
    'marb':   ('41352461', 1.0, 2.4, 30, None, G, False),     # مطبخ رخام («الرخام»)
    'tile':   ('4729560',  0.6, 3.0, 30, .42, G, False),      # تركيب بلاطة على اللياسة («البلاط») — 40773985 كان يبين لياسة بس
    'sky':    ('35515942', 2.0, 11.0, 30, None, 'eq=contrast=1.05:saturation=1.06', False), # أفق الدوحة وقت الغروب (الختام: مخطط ← حقيقة)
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
