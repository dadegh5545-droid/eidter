"""صورة ثابتة -> مقطع 9:16 بحركة كاميرا ناعمة (زوم أو تحريك) — تحويل بكسل جزئي بلا رجفة.
python kenburns.py <img> <out.mp4> <mode> [--dur 4] [--fps 30]
mode: in | out | up | down | left | right"""
import sys, subprocess, math
from PIL import Image
img, out, mode = sys.argv[1], sys.argv[2], sys.argv[3]
dur = float(sys.argv[sys.argv.index('--dur')+1]) if '--dur' in sys.argv else 4.0
fps = int(sys.argv[sys.argv.index('--fps')+1]) if '--fps' in sys.argv else 30
OW, OH = 1080, 1920
im = Image.open(img).convert('RGB')
# الأساس يغطي الإطار مع هامش 12% للحركة
k = max(OW*1.12/im.width, OH*1.12/im.height)
base = im.resize((round(im.width*k), round(im.height*k)), Image.LANCZOS)
BW, BH = base.size
vw0 = OW*1.0; vh0 = OH*1.0  # حجم النافذة بوحدات الأساس عند scale=1
def ease(t): return t*t*(3-2*t)
N = int(round(dur*fps))
p = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{OW}x{OH}','-r',str(fps),'-i','-',
    '-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709', out], stdin=subprocess.PIPE)
# أقصى نافذة ممكنة بنسبة 9:16 داخل الأساس
maxs = min(BW/OW, BH/OH)
for i in range(N):
    t = ease(i/(N-1))
    if mode == 'in':   s = maxs*(1.0 - 0.10*t); cx, cy = BW/2, BH/2
    elif mode == 'out': s = maxs*(0.90 + 0.10*t); cx, cy = BW/2, BH/2
    else:
        s = maxs*0.92
        vw, vh = OW*s, OH*s
        rx, ry = (BW-vw)/2, (BH-vh)/2
        dx = {'left':-1,'right':1}.get(mode,0); dy = {'up':-1,'down':1}.get(mode,0)
        cx = BW/2 + dx*rx*(2*t-1)*-1 if dx else BW/2
        cy = BH/2 + dy*ry*(2*t-1)*-1 if dy else BH/2
    vw, vh = OW*s, OH*s
    x0, y0 = cx - vw/2, cy - vh/2
    fr = base.transform((OW, OH), Image.AFFINE, (s,0,x0,0,s,y0), resample=Image.BICUBIC)
    p.stdin.write(fr.tobytes())
p.stdin.close(); p.wait(); print('✓', out, N, 'frames', mode)
