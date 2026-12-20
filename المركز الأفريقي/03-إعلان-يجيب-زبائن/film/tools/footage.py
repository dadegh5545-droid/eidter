# -*- coding: utf-8 -*-
"""يقص لقطات الفيديو (Pexels) لفريمات JPEG عمودية 1188x2112 (أكبر من الشاشة بـ10% للدفع/الزوم)
   في film/footage/<اسم>/f_0000.jpg + footage/index.json — المحرّك يقرأها فريم فريم (MOTION.prefetch).
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)
   المصدر: scratchpad/afc/dl/<رقم Pexels>.mp4 — وإذا انمسح: الروابط في ../المصادر.txt (المركز الأفريقي 03)"""
import json, os, subprocess, sys, shutil

FF = r'C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/'
SRC = r'C:/Users/DELL/AppData/Local/Temp/claude/s/629561990540/scratchpad/afc/dl/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'footage')
W, H = 1188, 2112
HLG = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p'
G = 'eq=contrast=1.04:saturation=1.04'

# الاسم: (رقم Pexels، من ثانية، المدة، fps، قص أفقي للعرضي fx 0..1، فلتر لون، hlg)
SHOTS = {
    # تعديل1 (طلب مصطفى 9:27 م): أجواء الدوحة + ناس بالثوب والغترة + بيوت كلاسيكية. القديمة في footage_v1.py.bak
    'villa':   ('29277974', 3.2, 2.6, 30, None, G, False),     # حوش بيت تقليدي بأقواس («ناوي تبني بيتك»)
    'site':    ('32177421', 0.2, 2.7, 30, None, G, False),     # سفن خشب وأبراج الدوحة من الكورنيش («أو مشروعك في قطر؟»)
    'plan':    ('6282944',  1.0, 4.3, 30, None, G, False),     # رجل بالثوب يرسم المخطط («كل مشروع ناجح يبدأ بمخطط صحيح»)
    'helmet':  ('37618646', 1.0, 3.1, 30, None, G, True),     # موقع إنشاء بالصحراء من فوق («وإشراف على كل مرحلة»)
    'crane':   ('37979792', 1.0, 4.7, 30, None, G, True),     # الدوحة وقت الشروق («المركز الأفريقي… في الدوحة»)
    'idea':    ('8939825',  9.6, 2.2, 30, None, G, False),     # رجل بالثوب والغترة يشرح بيده («معك من الفكرة»)
    'tower':   ('35491590', 1.0, 2.7, 30, None, 'eq=contrast=1.05:saturation=1.03', False),  # برج تحت الإنشاء ورافعة («حتى يقوم المبنى»)
    'design':  ('8940127',  2.0, 3.0, 30, None, G, False),     # رجل بالغترة يفكّر على دفتره («تصميم: نحوّل فكرتك»)
    'layout':  ('7646402',  1.0, 3.6, 30, None, G, False),     # أيادي تأشّر على مخطط بيت («إلى مخططات هندسية واضحة»)
    'tablet':  ('6474252',  1.0, 3.2, 30, None, G, False),     # مهندس بالخوذة على التابلت («إشراف: نتابع التنفيذ»)
    'wall':    ('8482296',  3.0, 3.1, 30, None, G, False),     # مهندسين يراجعون مخطط على جدار الموقع («في الموقع خطوة بخطوة»)
    'consult': ('8939906',  1.0, 3.8, 30, None, G, False),     # رجل بالغترة مع فريقه على اللابتوب («استشارات: رأي هندسي محترف»)
    'discuss': ('7975473',  3.0, 2.4, 30, None, G, False),     # رجل بالشماغ على اللابتوب («قبل ما تقرر»)
    'home':    ('13987531', 0.3, 4.5, 30, None, G, False),     # سوق واقف («مشروعك القادم يستحق بداية صحيحة»)
    'pool':    ('8243341',  0.3, 8.4, 30, None, 'eq=contrast=1.04:saturation=1.02', False),  # أقواس متحف الفن الإسلامي وأبراج الدوحة (خلفية الختام)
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
