# -*- coding: utf-8 -*-
"""يقص لقطات الفيديو (Pexels) لفريمات JPEG عمودية 1188x2112 (أكبر من الشاشة بـ10% للدفع/الزوم)
   في film/footage/<اسم>/f_0000.jpg + footage/index.json — المحرّك يقرأها فريم فريم (MOTION.prefetch).
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)
   المصدر: scratchpad/ammon/dl/<رقم Pexels>.mp4 — وإذا انمسح: الروابط في ../المصادر.txt (عمّون 01)"""
import json, os, subprocess, sys, shutil

FF = r'C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/'
SRC = r'C:/Users/DELL/AppData/Local/Temp/claude/s/629561990540/scratchpad/ammon/dl/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'footage')
W, H = 1188, 2112
HLG = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p'
G = 'eq=contrast=1.04:saturation=1.04'

# الاسم: (رقم Pexels، من ثانية، المدة، fps، قص أفقي للعرضي fx 0..1، فلتر لون، hlg)
SHOTS = {
    # ── تعديل مصطفى (2026-12-19): «غيّر الموسيقى والمقاطع» — كل اللقطات جديدة، ولا وحدة من النسخة السابقة
    #    (القديمة: 7247862 32202726 4928288 7986204 7579949 8135312 41644604 8347696 8141297 7414173 5637947 8061747 7593780
    #     9898435 9903485 29236108 8061754 7646611 34641787 7710757 7644033 6931109 7447927 8347701 8293116)
    'bills':   ('5981446',  0.5, 3.4, 30, None, G, False),     # امرأة قلقانة فوق الفواتير («هل لديك مستحقات مالية متأخرة»)
    'tired':   ('6964257',  2.0, 4.0, 30, None, G, False),     # رجل عابس يقلّب أوراقه («وتحتاج إلى جهة متخصصة لتحصيلها؟»)
    'ammon':   ('8061749',  9.5, 3.4, 30, None, G, False),     # محامية ببدلة ماسكة تمثال العدالة («عمّون قطر لتحصيل الديون»)
    'desk':    ('7822032',  3.0, 2.6, 30, None, G, False),     # محاسب ببدلة يكلّم عميله («تقدّم لك الحلول المناسبة»)
    'docs':    ('34812223', 0.3, 3.0, 30, None, G, False),     # يد تعدّ الفلوس («لتحصيل مستحقاتك»)
    'person':  ('13801258', 1.0, 1.8, 30, None, G, False),     # رجل واقف على الجوال («تحصيل ديون للأفراد»)
    'tower':   ('7065794',  2.0, 1.8, 30, None, 'eq=contrast=1.06:saturation=1.02', False),  # برج زجاجي من تحت («والشركات»)
    'door':    ('7424469',  4.5, 2.6, 30, None, G, False),     # تسليم مفتاح لساكن جديد («تحصيل إيجارات»)
    'showing': ('7646788',  0.5, 2.0, 30, None, G, False),     # وكيل عقاري مع زوجين بالشقة («ومتابعة المستأجرين»)
    'building':('27673698', 1.0, 2.0, 30, None, 'eq=contrast=1.05:saturation=1.0', False),  # مبنى قدّامه حديقة («إدارة العقارات»)
    'receipts':('38455042', 1.0, 3.2, 30, None, G, False),     # يد على الآلة الحاسبة فوق الأوراق («ومتابعة الالتزامات المالية»)
    'call':    ('8347686',  1.0, 2.6, 30, None, G, False),     # رجل بنظارة وبدلة على الجوال («نعمل على تحصيل مستحقاتك»)
    'phone2':  ('30231836', 1.2, 2.0, 30, .42, G, False),      # يد ترفع سمّاعة تلفون المكتب («من خلال التواصل والمتابعة») — عرضي
    'meet':    ('7983988',  3.0, 2.6, 30, None, G, False),     # نقاش هادي على طاولة الاجتماع («بالطرق الودية»)
    'shake':   ('12893607', 0.5, 4.0, 30, None, G, False),     # مصافحة قريبة («والسعي للوصول إلى تسويات تحفظ حقوقك»)
    'justice': ('5637306',  1.0, 3.4, 30, None, G, False),     # مطرقة القاضي («وفي حال تطلّب الأمر اتخاذ خطوات إضافية»)
    'lawyer':  ('5637942',  1.5, 2.6, 30, None, G, False),     # محامي يسلّم العقد لعميله («نتولّى التنسيق مع المختصين»)
    'stamp':   ('34719410', 2.0, 2.4, 30, None, G, False),     # توقيع ورقة رسمية قريب («ومتابعة الإجراءات اللازمة»)
    'shake2':  ('8061760',  0.2, 2.7, 30, None, G, False),     # مصافحة بالمكتب («حتى الوصول إلى الحل المناسب»)
    'man2':    ('8052442',  1.0, 2.0, 30, None, G, False),     # رجل ببدلة على الجوال برّا («سواء كنت فردًا»)
    'office':  ('31775440', 1.0, 1.6, 30, None, G, False),     # مكتب شركة مليان موظفين («أو شركة»)
    'keys':    ('7817149',  0.5, 1.8, 30, None, G, False),     # وكيلة عقار ترفع المفتاح («أو مالكًا لعقار»)
    'phone':   ('7683382',  4.0, 3.4, 30, None, G, False),     # موظف خدمة عملاء بسمّاعة يبتسم («نحن هنا لمساعدتك»)
    'plan':    ('7735908',  1.0, 4.4, 30, None, G, False),     # توقيع عقد («في متابعة حقوقك وتحصيل مستحقاتك»)
    'sky':     ('36752995', 30.0, 20.8, 30, None, 'eq=contrast=1.05:saturation=1.06', False), # الدوحة بالليل من فوق برج (خلفية الختام)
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
