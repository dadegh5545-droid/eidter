# -*- coding: utf-8 -*-
"""Any Business 07 — واتساب للأعمال (9:16). python -X utf8 -I tools/build.py   (من أي مكان)
يجهّز work/: لقطات التطبيق مقصوصة (بلا شريط وضع الدعم) + الخط + الصوت (تعليق + موسيقى + مؤثرات واقعية) + ملفات المحرّك + compose.html.
بعدها: bash tools/preview.sh t1 t2 …  ثم  bash ../../يوتيوب/finish.sh <المشروع> <ملف التسليم>."""
import json, os, shutil, subprocess
import numpy as np
from PIL import Image

FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
M = "C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor"
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W = os.path.join(P, "work"); os.makedirs(W, exist_ok=True)
EID = os.path.dirname(os.path.dirname(P))
FPS, SR, BAR = 30, 48000, 150                          # BAR = ارتفاع شريط «وضع الدعم» في اللقطات (×3)
MUSIC = os.path.join(EID, "أنقوره", "02-الإعلان-الجديد", "audio", "mixkit", "music", "33.mp3"); MUSIC_AT = 10.37


def run(*a): subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", *a], check=True)


words = json.load(open(os.path.join(P, "vo", "words.json"), encoding="utf-8"))
segs = json.load(open(os.path.join(P, "vo", "segs.json")))
VEND = round(round((segs[-1][1] + 1.25) * FPS) / FPS, 3); NF = round(VEND * FPS)

# ---------- لقطات التطبيق: شيل شريط وضع الدعم ----------
for n in ("chats", "contacts", "templates", "broadcast"):
    im = Image.open(os.path.join(P, "captures", n + ".png")).convert("RGB")
    im.crop((0, BAR, im.width, im.height)).save(os.path.join(W, f"cap_{n}.png"))

# ---------- فريمات أساس (المشهد كله مرسوم) ----------
vfr = os.path.join(W, "vfr")
if not os.path.isdir(vfr) or len(os.listdir(vfr)) != NF:
    shutil.rmtree(vfr, ignore_errors=True); os.makedirs(vfr)
    run("-f", "lavfi", "-i", "color=c=0x04201C:s=1080x1920:r=30", "-frames:v", str(NF), "-q:v", "8", os.path.join(vfr, "%05d.jpg"))

# ---------- الصوت (v2): كله بنمباي — مؤثرات على فريم توقف الحركة، توزيع يمين/يسار، تصاعد ← صمت ← رجوع ----------
L = int((VEND + 0.4) * SR); tt = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng(7)
def dec(*a, ch=1):
    return np.frombuffer(subprocess.run([FFB + "ffmpeg.exe", "-v", "error", *a, "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def tone(fs, dur, decay, amp):
    t = tt(dur); return amp * sum(np.sin(2 * np.pi * f * t) for f in fs) * np.exp(-t * decay)
def thud(m):                                    # ارتطام ناعم، حجمه حسب كتلة العنصر
    t = tt(.4); f = 58 + 45 * np.exp(-t * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 13) * .11 + band(rng.standard_normal(len(t)), 200, 1800) * np.exp(-t * 70) * .025) * m
def click(a=1.0):
    t = tt(.035); return (band(rng.standard_normal(len(t)), 1500, 7500) * np.exp(-t * 230) * .05 + np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 180) * .012) * a
def swish(T, lo, hi, amp, shape="arc"):
    t = tt(T); n = rng.standard_normal(len(t)); k = t / T
    if shape == "rise":                       # يتصاعد وينقطع فجأة (الغوصة)
        sig = (band(n, lo, 1200) * (1 - k) + band(n, 1400, hi) * k) * k ** 2.4; sig[-200:] *= np.linspace(1, 0, 200)
    else: sig = band(n, lo, hi) * np.sin(np.pi * k) ** 2
    return sig * amp
DING = tone([1568, 2093], 0.32, 14, 0.035) + np.concatenate([np.zeros(int(0.07 * SR)), tone([2093, 2637], 0.25, 16, 0.03)])[:int(0.32 * SR)]
DING2 = tone([1319, 1760], 0.32, 13, 0.032) + np.concatenate([np.zeros(int(0.08 * SR)), tone([1760, 2349], 0.25, 15, 0.028)])[:int(0.32 * SR)]
TAP = tone([380, 1150], 0.06, 70, 0.06)
SUCCESS = tone([1318.5, 2637], .3, 12, .018); SUCCESS[int(.09 * SR):] += tone([1760, 3520], .3 - .09, 9, .02)[:len(SUCCESS) - int(.09 * SR)]
t2 = tt(2.4); CHIME = (np.sin(2 * np.pi * 1046.5 * t2) + .45 * np.sin(2 * np.pi * 2093 * t2) + .2 * np.sin(2 * np.pi * 3136 * t2)) * np.exp(-t2 * 2.0) * np.minimum(1, t2 / .004) * .045
SENT = swish(.26, 900, 6000, .03); SENT[-int(.05 * SR):] += tone([1800], .05, 60, .02)
def mix(*xs):
    o = np.zeros(max(len(x) for x in xs)); [o.__setitem__(slice(0, len(x)), o[:len(x)] + x) for x in xs]; return o
sL, sR = np.zeros(L, np.float32), np.zeros(L, np.float32)
def put(at, sig, pan=0.0):
    k = int(at * SR); n = max(0, min(len(sig), L - k)); sL[k:k + n] += sig[:n] * min(1, 1 - pan); sR[k:k + n] += sig[:n] * min(1, 1 + pan)
w = lambda i: words[i][1]
TSEND = w(38) - .02; OUT0 = 21.12; TSNAP = w(42) - .03
for (j, at), d in zip([(0, .30), (2, .55), (1, .95), (0, 1.55), (2, 1.8), (1, 2.15)], [DING, DING2, DING, DING2, DING, DING2]):
    put(at, d, [-.55, 0, .55][j])                                        # إشعارات الهوك من مكان كل جوال
put(2.55, swish(.6, 400, 5000, .02)); put(3.05, thud(.55))               # الرسائل تتجمّع ← الجوال يثبت
put(w(8) + .22, TAP); put(w(10) + .32, SUCCESS)                          # اربط ← مربوط
for i in (17, 19, 20): put(w(i) - .05, mix(click(1), thud(.18)))   # كل فلتر/كلمة مضروبة
put(w(29) - .02, thud(.5))                                               # الإعلان يهبط في القائمة
for i in (0, 1): put(w(34) + .12 * i + .1, mix(thud(.35), click(.7)))   # ختم «معتمد»
put(w(35) + .25, TAP); put(w(37) - .05, click(.8))
put(TSEND - .03, TAP); put(TSEND + .02, SENT)
for i in range(8): put(TSEND + .03 * i + .38, tone([1400 * 1.06 ** i], .07, 45, .016 + .0025 * i), -.5 if i < 4 else .5)  # تصاعد
put(20.7, swish(OUT0 - 20.7, 150, 9000, .065, "rise"))                    # الغوصة… وتنقطع على الصمت
put(OUT0 + .08, CHIME)                                                   # الشعار في الصمت
put(TSNAP + .08, mix(click(.9), thud(.25)))  # الكلمات تنصفّ

voice = dec("-i", os.path.join(P, "vo", "voice.wav"))
mus = dec("-ss", str(MUSIC_AT), "-t", f"{VEND + .5:.2f}", "-i", MUSIC, "-af", "loudnorm=I=-33:TP=-9:LRA=11,aresample=48000", ch=2).reshape(-1, 2)
tm = np.arange(L) / SR; env = np.interp(tm, [0, .6, 18.2, 20.7, OUT0 - .04, OUT0, w(43) - .35, w(43) + .25, VEND - 1.6, VEND],
                                            [0, 1, 1, 1.5, 1.5, 0, 0, .9, .9, 0])
out = np.zeros((L, 2), np.float32); n = min(L, len(mus)); out[:n] += mus[:n] * env[:n, None]
n = min(L, len(voice)); out[:n, 0] += voice[:n]; out[:n, 1] += voice[:n]
out[:, 0] += sL; out[:, 1] += sR
print("peak", round(20 * np.log10(np.abs(out).max() + 1e-9), 1), "dBFS  sfx peak", round(20 * np.log10(max(np.abs(sL).max(), np.abs(sR).max()) + 1e-9), 1))
out.astype(np.float32).tofile(os.path.join(W, "mix.f32"))
run("-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", os.path.join(W, "mix.f32"), "-c:a", "aac", "-b:a", "256k", "-ar", str(SR), os.path.join(W, "cutz.mp4"))
os.remove(os.path.join(W, "mix.f32"))

# ---------- ملفات المحرّك ----------
json.dump({"total": VEND, "cards": []}, open(os.path.join(W, "caps.json"), "w"))
json.dump({"bg": "#04201C", "ink": "#FFFFFF", "acc": "#7FE3CF", "clay": "#0E6B60", "mut": "#9DB8B2", "font": "Cairo", "handle": " ", "grade": False, "badgeUntil": 0,
           "capStyle": "shadow", "bar": False, "outro": {"l1": "", "l2": "", "chips": [], "cta": "", "word": "", "sub": ""}}, open(os.path.join(W, "theme.json"), "w", encoding="utf-8"), ensure_ascii=False)
json.dump({"outro": 0}, open(os.path.join(W, "sfx.json"), "w"))
for f in os.listdir(os.path.join(P, "fonts")): shutil.copy(os.path.join(P, "fonts", f), W)
shutil.copy(os.path.join(P, "tools", "scenes.js"), W)
face = "".join(f'@font-face{{font-family:"Dubai";font-weight:{wt};src:url("DUBAI-{n}.TTF")}}' for wt, n in ((300, "LIGHT"), (400, "REGULAR"), (500, "MEDIUM"), (700, "BOLD")))
warm = "".join(f'<span style="font:{wt} 20px Dubai">واتساب Any Business 0123456789</span>' for wt in (300, 400, 500, 700))
imgs = "".join(f'<img id="cap_{n}" src="cap_{n}.png">' for n in ("chats", "contacts", "templates", "broadcast"))
s = open(os.path.join(M, "scripts", "compose.REFERENCE.html"), encoding="utf-8").read(); i = s.rfind("</body>")
open(os.path.join(W, "compose.html"), "w", encoding="utf-8").write(
    s[:i] + f'<style>{face}</style><div style="position:absolute;left:-9999px;top:0;opacity:0">{warm}{imgs}</div>\n'
    f'<script>window.WA={json.dumps({"words": words, "segs": segs}, ensure_ascii=False)};</script>\n<script src="scenes.js"></script>\n' + s[i:])
print("ok VEND", VEND, "frames", NF)
