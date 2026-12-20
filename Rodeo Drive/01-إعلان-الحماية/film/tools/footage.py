# -*- coding: utf-8 -*-
"""يقص لقطات ريلات روديو درايف (إنستغرام @rodeo.drive.qtr، 720x1280) لفريمات JPEG عمودية 1188x2112
   في film/footage/<اسم>/f_0000.jpg + footage/index.json — المحرّك يقرأها فريم فريم (MOTION.prefetch).
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)
   المصدر: scratchpad/rodeo/dl/<كود الريل>.mp4 — وإذا انمسح: الروابط في ../المصادر.txt"""
import json, os, subprocess, sys, shutil

FF = r'C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/'
SRC = r'C:/Users/DELL/AppData/Local/Temp/claude/s/629561990540/scratchpad/rodeo/dl/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'footage')
W, H = 1188, 2112
# لون «سينمائي»: سواد أعمق وأبيض المعرض أهدى شوي، تشبّع خفيف
G = "curves=all='0/0 0.10/0.075 0.5/0.49 0.92/0.88 1/0.95',eq=contrast=1.05:saturation=1.06"

# الاسم: (كود الريل، من ثانية، المدة بالمصدر، تبطيء (1 = عادي، 0.7 = أبطأ)، فلتر لون)
SHOTS = {
    'tail':    ('De7J1jPxMsA', 24.05, 0.95, 1.0, G),   # تشالنجر أسود: الإضاءة الخلفية ولمعة الصبغ («تبي سيارتك»)
    'crest':   ('DgFwcRkR45E', 6.17, 0.70, 0.85, G),   # شعار بورش وانعكاس الإضاءة على الكبوت («تلمع»)
    'cayenne': ('DgFwcRkR45E', 6.94, 1.43, 0.70, G),   # كايين بالمعرض («كأنها طالعة من الوكالة؟»)
    'store':   ('Dfkeu8IR8A2', 25.62, 1.75, 1.0, G),   # واجهة روديو درايف بالنهار وقدّامها BMW («روديو درايف قطر»)
    'team':    ('Dfkeu8IR8A2', 11.00, 1.20, 0.80, G),  # الفريق يمد الفيلم على BMW وشعار RD على الجدار («نحميها ونخليها»)
    'bird':    ('DfnC_c_RnRU', 18.96, 0.80, 1.0, G),   # كبوت عربة الجولف بالطائر الذهبي («تخطف العين»)
    'cyb':     ('DfVfWb8If8_', 10.78, 1.20, 0.85, G),  # سايبرتراك أسود بالمعرض
    'film':    ('Dg0Mf2BRKS5', 32.50, 1.05, 1.0, G),   # اثنين يفردون الفيلم على مقدمة سيارة خضرا («حماية»)
    'squeeg':  ('Dfkeu8IR8A2', 13.73, 0.92, 0.85, G),  # مسّاحة على كبوت BMW («فيلم شفاف»)
    'gloss':   ('DgFwcRkR45E', 8.43, 1.45, 1.0, G),    # كبوت كايين لامع («لامع»)
    'matte':   ('Dg0Mf2BRKS5', 33.63, 2.20, 1.0, G),   # كبوت أخضر مطفي («أو مطفي»)
    'press':   ('DfVfWb8If8_', 8.46, 1.00, 0.55, G),   # مسّاحة وقفاز أسود على السايبرتراك («ضد الخدوش»)
    'red':     ('De7J1jPxMsA', 0.15, 0.80, 1.0, G),    # التشالنجر يتحوّل من أحمر لأسود («للأسود»)
    'spray':   ('De7J1jPxMsA', 1.36, 1.60, 1.0, G),    # رش الماي على التشالنجر الأحمر («تغيير لون: من الأحمر»)
    'wrap':    ('De7J1jPxMsA', 14.96, 1.58, 1.0, G),   # الفيلم الأسود ينفرد فوق الأحمر («وصبغها الأصلي»)
    'black':   ('De7J1jPxMsA', 19.50, 2.55, 1.0, G),   # التشالنجر صار أسود بالمعرض («محمي»)
    'polish':  ('Dfkeu8IR8A2', 7.70, 1.50, 1.0, G),    # بولشر على كبوت BMW («تلميع وسيراميك»)
    'bird2':   ('DfnC_c_RnRU', 24.60, 0.75, 0.80, G),  # الطائر الذهبي لامع («لمعة عميقة»)
    'cyb2':    ('DfVfWb8If8_', 13.13, 1.05, 0.60, G),  # سايبرتراك من قدّام («تدوم معك»)
    'side':    ('De7J1jPxMsA', 25.70, 1.60, 1.0, G),   # التشالنجر الأسود من الجنب («سيارتك تستاهل»)
    'hero':    ('DfVfWb8If8_', 21.83, 1.02, 0.62, G),  # السايبرتراك بالمعرض («أفضل حماية»)
    'outro':   ('De7J1jPxMsA', 34.95, 1.62, 0.25, G),  # خلفية الختام: التشالنجر الأسود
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
