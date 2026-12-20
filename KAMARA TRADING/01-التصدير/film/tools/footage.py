# -*- coding: utf-8 -*-
"""يقص لقطات الفيديو (Pexels) لفريمات JPEG عمودية 1188x2112 (أكبر من الشاشة بـ10% للدفع/الزوم)
   في film/footage/<اسم>/f_0000.jpg + footage/index.json — المحرّك يقرأها فريم فريم (MOTION.prefetch).
   python -X utf8 tools/footage.py [اسم ...]   (بلا أسماء = الكل)"""
import json, os, subprocess, sys, shutil

FF = r'C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/'
SRC = r'C:/Users/DELL/AppData/Local/Temp/claude/s/629561990540/scratchpad/stock/dl/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'footage')
W, H = 1188, 2112
HLG = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p'

# الاسم: (رقم Pexels، من ثانية، المدة، fps الإخراج، قص أفقي للقطات العرضية fx 0..1، فلتر لون إضافي، hlg)
SHOTS = {
    'hook':     ('36904443', 0.5, 4.2, 60, None, 'eq=contrast=1.04:saturation=1.04', False),
    'port':     ('37098576', 1.0, 2.6, 24, None, 'eq=contrast=1.06:saturation=1.0', False),
    'cranes':   ('34508126', 5.0, 2.8, 30, None, 'eq=contrast=1.05:saturation=1.05', False),
    'bull':     ('36591883', 0.2, 1.4, 50, None, 'eq=contrast=1.05:saturation=1.05', False),
    'sheep':    ('38477570', 0.8, 1.4, 60, None, 'eq=contrast=1.04:saturation=1.04', False),
    'camels':   ('38090713', 4.0, 2.6, 50, None, 'eq=contrast=1.06:saturation=1.06', False),
    'carcass':  ('8551736',  1.0, 1.4, 25, .46,  'eq=contrast=1.05:saturation=1.0', False),
    'meat':     ('8477206',  1.0, 1.6, 24, None, 'eq=contrast=1.04:saturation=1.0', False),
    'charcoal': ('34104319', 2.0, 2.9, 60, None, '', False),
    'hibiscus': ('41489955', 3.9, 1.6, 60, None, 'eq=contrast=1.05:saturation=1.08', False),
    'sacks':    ('39681337', 1.0, 3.4, 30, None, 'eq=contrast=1.05:saturation=1.05', True),
    'store':    ('16971219', 2.5, 2.2, 30, None, 'eq=contrast=1.05:saturation=1.02', False),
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
    vf += [f'fps={fps}', f'scale={W}:{H}:flags=lanczos', 'setsar=1']
    if grade: vf.append(grade)
    d = os.path.join(OUT, name)
    if os.path.isdir(d): shutil.rmtree(d)
    os.makedirs(d)
    subprocess.run([FF + 'ffmpeg', '-v', 'error', '-y', '-ss', f'{ss:.3f}', '-t', f'{dur:.3f}', '-i', src, '-an', '-vf', ','.join(vf),
                    '-q:v', '2', '-start_number', '0', os.path.join(d, 'f_%04d.jpg')], check=True)
    n = len([f for f in os.listdir(d) if f.endswith('.jpg')])
    print(f'{name:9s} {pid:9s} {w}x{h} → {n} فريم @{fps}')
    return {'fps': fps, 'n': n, 'src': pid, 'in': ss}

if __name__ == '__main__':
    names = sys.argv[1:] or list(SHOTS)
    idxf = os.path.join(OUT, 'index.json')
    os.makedirs(OUT, exist_ok=True)
    idx = json.load(open(idxf, encoding='utf-8')) if os.path.exists(idxf) else {}
    for n in names: idx[n] = run(n)
    json.dump(idx, open(idxf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
