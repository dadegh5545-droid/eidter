# -*- coding: utf-8 -*-
"""روديو درايف 02 (إعلان فخم): يقص لقطات ريلات روديو درايف (إنستغرام @rodeo.drive.qtr، 720x1280) لفريمات JPEG عمودية 1188x2112
   في film/footage/<اسم>/f_0000.jpg + footage/index.json — المحرّك يقرأها فريم فريم (MOTION.prefetch).
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)
   المصدر: scratchpad/rodeo/dl/<كود الريل>.mp4 — وإذا انمسح: الروابط في ../المصادر.txt"""
import json, os, subprocess, sys, shutil

FF = r'C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/'
SRC = r'C:/Users/DELL/AppData/Local/Temp/claude/s/629561990540/scratchpad/rodeo/dl/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'footage')
W, H = 1188, 2112
# لون «فخم»: سواد أعمق وتباين أعلى وأبيض المعرض أهدى، تشبّع أقل شوي وبرودة خفيفة بالظلال (كروم)
G = "curves=all='0/0 0.12/0.065 0.5/0.47 0.9/0.86 1/0.94',eq=contrast=1.07:saturation=0.97,colorbalance=bs=.035:bm=.012"

# الاسم: (كود الريل، من ثانية، المدة بالمصدر، تبطيء (1 = عادي، 0.5 = نص السرعة)، فلتر لون)
SHOTS = {
    'rear':     ('DgFwcRkR45E', 14.55, 0.70, 0.50, G),  # كايين GTS من ورا بالمعرض («سيارتك غالية»)
    'sun':      ('Dfkeu8IR8A2', 15.55, 0.96, 1.0, G),   # BMW برّا بالشمس قدّام المحل («لا تخلي الشمس»)
    'door':     ('DgFwcRkR45E', 9.95, 1.10, 0.50, G),   # جنب الكايين ومرايتها لامعة («والخدوش تاكل صبغها»)
    'night':    ('Dg0Mf2BRKS5', 1.15, 1.20, 0.90, G),   # واجهة روديو درايف بالليل وسيارة بأنوارها («روديو درايف قطر»)
    'minifilm': ('De4m5eTRba0', 3.72, 0.46, 0.50, G),   # اثنين يفردون الفيلم على كبوت الميني («يحميها بفيلم»)
    'clear':    ('De4m5eTRba0', 4.72, 0.46, 0.55, G),   # الفيلم الشفاف على رفرف الميني («شفاف»)
    'gloss':    ('Dfkeu8IR8A2', 17.35, 0.60, 1.0, G),   # رفرف BMW لامع وجنطها («لامع»)
    'matte':    ('Dg0Mf2BRKS5', 35.95, 0.90, 0.60, G),  # باب أخضر مطفي («أو مطفي»)
    'red':      ('De7J1jPxMsA', 0.15, 0.80, 0.70, G),   # التشالنجر يتحوّل من أحمر لأسود («تبي لون جديد؟»)
    'wrap':     ('De7J1jPxMsA', 15.10, 1.36, 1.0, G),   # الفيلم الأسود ينفرد فوق الأحمر («نغيّر لونها بالفيلم»)
    'sheet':    ('DfVfWb8If8_', 4.72, 0.94, 1.0, G),    # لفة فيلم أسود قدّام شعار RD على السايبرتراك («وصبغها الأصلي»)
    'black':    ('De7J1jPxMsA', 19.60, 1.30, 1.0, G),   # التشالنجر صار أسود بالمعرض («محمي»)
    'tint':     ('De4m5eTRba0', 2.62, 0.56, 0.50, G),   # فيلم على زجاج الميني («وعندنا تظليل»)
    'foam':     ('Dfkeu8IR8A2', 4.05, 0.74, 1.0, G),    # BMW مغطاة رغوة («وسيراميك»)
    'polish':   ('Dfkeu8IR8A2', 9.25, 0.66, 0.55, G),   # بولشر على كبوت BMW جنب الشمعة («وتلميع يرجّع»)
    'minilogo': ('De4m5eTRba0', 14.02, 0.86, 0.60, G),  # شعار الميني على كبوت لامع («لمعتها»)
    'gtsfront': ('DgFwcRkR45E', 13.75, 0.70, 0.65, G),  # الكايين GTS من قدّام («سيارتك تستاهل»)
    'green':    ('Dg0Mf2BRKS5', 4.85, 1.20, 1.0, G),    # الأخضر بالليل برّا («الأفضل»)
    'outro':    ('Dg0Mf2BRKS5', 4.85, 1.90, 0.27, G),   # خلفية الختام: نفس الأخضر بالليل، بطيء ومسوّد
}

def probe(f):
    r = subprocess.run([FF + 'ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'json', f], capture_output=True, text=True)
    s = json.loads(r.stdout)['streams'][0]; return s['width'], s['height']

def run(name):
    pid, ss, dur, slow, grade = SHOTS[name]; fps = 30
    src = SRC + pid + '.mp4'; w, h = probe(src)
    vf = []
    if w > h:                                   # عرضي: قص عمودي 9:16 حول fx
        cw = int(h * 9 / 16) // 2 * 2; x = int(max(0, min(w - cw, w * fx - cw / 2)))
        vf.append(f'crop={cw}:{h}:{x}:0')
    elif h / w > 16 / 9 + .01:                  # أطول من 9:16 (مثل 1440x2732): قص من النص بلا مط
        ch = int(w * 16 / 9) // 2 * 2; vf.append(f'crop={w}:{ch}:0:{(h - ch) // 2}')
    if slow < 1: vf += [f'setpts=PTS/{slow}', 'minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1']
    vf += [f'fps={fps}', f'scale={W}:{H}:flags=lanczos', 'unsharp=5:5:0.55:5:5:0', 'setsar=1']
    if grade: vf.append(grade)
    d = os.path.join(OUT, name)
    if os.path.isdir(d): shutil.rmtree(d)
    os.makedirs(d)
    subprocess.run([FF + 'ffmpeg', '-v', 'error', '-y', '-ss', f'{ss:.3f}', '-t', f'{dur:.3f}', '-i', src, '-an', '-vf', ','.join(vf),
                    '-q:v', '2', '-start_number', '0', os.path.join(d, 'f_%04d.jpg')], check=True)
    n = len([f for f in os.listdir(d) if f.endswith('.jpg')])
    print(f'{name:8s} {pid} {ss:.2f}+{dur:.2f} ×{slow} → {n} فريم ({n/30:.2f}s)')
    return {'fps': fps, 'n': n, 'src': pid, 'in': ss}

if __name__ == '__main__':
    names = sys.argv[1:] or list(SHOTS)
    idxf = os.path.join(OUT, 'index.json')
    os.makedirs(OUT, exist_ok=True)
    idx = json.load(open(idxf, encoding='utf-8')) if os.path.exists(idxf) else {}
    for n in names: idx[n] = run(n)
    json.dump(idx, open(idxf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
