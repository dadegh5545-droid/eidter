# -*- coding: utf-8 -*-
"""يقص مقاطع مكتب المركز الأفريقي (أرسلها مصطفى بجروب فوتين 2026-12-20 8:05 م، مثبّتة بـ vidstab في ../stab)
   لفريمات JPEG عمودية 1188x2112 في film/footage/<اسم>/f_0000.jpg + footage/index.json.
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)
   المصدر: ../stab/cN.mp4 (من ../raw/cN.mp4 بـ ../stab.sh)"""
import json, os, subprocess, sys, shutil

FF = r'C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/'
SRC = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'stab') + '/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'footage')
W, H = 1188, 2112
HLG = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p'
G = 'eq=contrast=1.06:saturation=1.06:gamma=0.98,colorbalance=rh=0.03:bh=-0.03'

# الاسم: (رقم Pexels، من ثانية، المدة، fps، قص أفقي للعرضي fx 0..1، فلتر لون، hlg)
SHOTS = {
    # الاسم: (المقطع، من ثانية، المدة، fps، مركز القص الأفقي fx للمقاطع 3:4، فلتر لون، hlg)
    'recep':   ('c1', 5.6, 5.2, 30, .62, G, False),   # الاستقبال ولوحة الشعار («أهلًا بكم في المركز الأفريقي…»)
    'office':  ('c3', 1.0, 3.2, 30, .5, G, False),    # مكتب المدير («هنا، يبدأ مشروعك»)
    'team':    ('c2', 0.8, 4.2, 30, .55, G, False),   # مهندس على مكتبه («مع فريق يهتم بأدق التفاصيل»)
    'idea':    ('c5', 0.3, 2.6, 30, None, G, False),  # يد على الكيبورد والشاشة («من الفكرة»)
    'plan':    ('c4', 9.12, 2.6, 30, None, G, False),  # واجهة الفيلا بالبرنامج («إلى المخطط الهندسي»)
    'model':   ('c6', 8.0, 3.5, 30, None, G, False),  # موديل 3D للفيلا («إلى تصميم ثلاثي الأبعاد»)
    'render':  ('c4', 19.85, 3.1, 30, None, G, False), # الرندر الملوّن بالسيارة («تشوف فيه بيتك قبل ما يُبنى»)
    'facade':  ('c7', 8.0, 2.0, 30, None, G, False),  # واجهة المشربية («تصميم»)
    'screen':  ('c5', 4.5, 1.8, 30, None, G, False),  # شغل على الشاشة («إشراف»)
    'consult': ('c3', 4.0, 2.0, 30, .5, G, False),    # مكتب المدير لقطة ثانية («واستشارات»)
    'ceiling': ('c1', 0.0, 2.6, 30, .5, G, False),    # السقف بالإضاءة الذهبية والجلسة («تحت سقف واحد»)
    'outbg':   ('c7', 19.3, 8.4, 30, None, G, False), # الواجهة المضيئة على الشاشة (خلفية الختام)
}

def probe(f):
    r = subprocess.run([FF + 'ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'json', f], capture_output=True, text=True)
    s = json.loads(r.stdout)['streams'][0]; return s['width'], s['height']

def run(name):
    pid, ss, dur, fps, fx, grade, hlg = SHOTS[name]
    src = SRC + pid + '.mp4'; w, h = probe(src)
    vf = []
    if hlg: vf.append(HLG)
    if w / h > 9 / 16 + .01:                    # أعرض من 9:16 (3:4 أو عرضي): قص عمودي 9:16 حول fx
        cw = int(h * 9 / 16) // 2 * 2; x = int(max(0, min(w - cw, w * fx - cw / 2)))
        vf.append(f'crop={cw}:{h}:{x}:0')
    elif h / w > 16 / 9 + .01:                  # أطول من 9:16 (مثل 1440x2732): قص من النص بلا مط
        ch = int(w * 16 / 9) // 2 * 2; vf.append(f'crop={w}:{ch}:0:{(h - ch) // 2}')
    vf += [f'fps={fps}', f'scale={W}:{H}:flags=lanczos', 'unsharp=5:5:0.55:5:5:0', 'setsar=1']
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
