# -*- coding: utf-8 -*-
"""Any Business 08 — الصوت كامل بنمباي: تعليق + موسيقى (Deep Urban — Mixkit) + مؤثرات مركّبة على فريمات الحركة.
الاستخدام:  python -X utf8 film/tools/mix.py <فيديو صامت> <ملف الناتج>
- الدروب يطيح على ظهور الجوال (4.839)، الموسيقى تنخفض تحت الكلام، سكتة قبل الشعار، ثم ترجع للختام.
- المعايرة النهائية ‎-14 LUFS / ذروة ‎-1.5 dBTP (مرحلتين)."""
import json, os, subprocess, sys
import numpy as np

FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # film/
PRJ = os.path.dirname(F)
SR = 48000
TL = json.load(open(os.path.join(F, "timeline.json"), encoding="utf-8"))
DUR = TL["duration"]; L = int(DUR * SR)
VO = {v["id"]: v for v in TL["vo"]}
w = lambda l, i: VO[l]["words"][i]["s"]
SC = {s["id"]: s for s in TL["scenes"]}
R0 = SC["reveal"]["start"]                                                # الظهور = دروب الأغنية
MUSIC = os.path.join(PRJ, "audio", "music", "623.mp3"); MO = 15.488 - R0   # 15.488 = دروب Deep Urban
K, W4 = w("l2", 0), w("l2", 3)
hit = w("l11", 0) - .02; CUT = hit - .5
rng = np.random.default_rng(8)
tt = lambda d: np.arange(int(d * SR)) / SR


def run(*a): subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", *a], check=True)
def dec(*a, ch=1):
    return np.frombuffer(subprocess.run([FFB + "ffmpeg.exe", "-v", "error", *a, "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def tone(fs, dur, decay, amp):
    t = tt(dur); return amp * sum(np.sin(2 * np.pi * f * t) for f in fs) * np.exp(-t * decay) * np.minimum(1, t / .003)
def thud(m, f0=58):                                    # ارتطام ناعم (كتلة العنصر = m)
    t = tt(.45); f = f0 + 45 * np.exp(-t * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 12) * .11 + band(rng.standard_normal(len(t)), 200, 1800) * np.exp(-t * 70) * .025) * m
def click(a=1.0, hi=7500):
    t = tt(.035); return (band(rng.standard_normal(len(t)), 1500, hi) * np.exp(-t * 230) * .05 + np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 180) * .012) * a
def swish(T, lo, hi, amp, shape="arc"):
    t = tt(T); n = rng.standard_normal(len(t)); k = t / T
    if shape == "rise": sig = (band(n, lo, 1200) * (1 - k) + band(n, 1400, hi) * k) * k ** 2.4; sig[-200:] *= np.linspace(1, 0, 200)
    elif shape == "in": sig = band(n, lo, hi) * k ** 2.2 * (1 - np.exp(-(1 - k) * 60))      # يتصاعد ويوقف على الفريم
    else: sig = band(n, lo, hi) * np.sin(np.pi * k) ** 2
    return sig * amp
def boom(a=1.0):                                       # ضربة الشعار: صب + لمعة
    t = tt(1.6); f = 42 + 60 * np.exp(-t * 18); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 3.2) * .30 + band(rng.standard_normal(len(t)), 2500, 12000) * np.exp(-t * 9) * .035) * a
def mix(*xs):
    o = np.zeros(max(len(x) for x in xs)); [o.__setitem__(slice(0, len(x)), o[:len(x)] + x) for x in xs]; return o
DING = tone([1568, 2093], .32, 14, .035) + np.concatenate([np.zeros(int(.07 * SR)), tone([2093, 2637], .25, 16, .03)])[:int(.32 * SR)]
DING2 = tone([1319, 1760], .32, 13, .03) + np.concatenate([np.zeros(int(.08 * SR)), tone([1760, 2349], .25, 15, .026)])[:int(.32 * SR)]
TAP = tone([380, 1150], .06, 70, .06)
SUCCESS = tone([1318.5, 2637], .3, 12, .018); SUCCESS[int(.09 * SR):] += tone([1760, 3520], .3 - .09, 9, .02)[:len(SUCCESS) - int(.09 * SR)]
t2 = tt(2.6); CHIME = (np.sin(2 * np.pi * 1046.5 * t2) + .45 * np.sin(2 * np.pi * 2093 * t2) + .2 * np.sin(2 * np.pi * 3136 * t2)) * np.exp(-t2 * 1.8) * np.minimum(1, t2 / .004) * .05
SENT = swish(.26, 900, 6000, .03); SENT[-int(.05 * SR):] += tone([1800], .05, 60, .02)
def shutter():                                         # غالق كاميرا: نقرتين ميكانيكية + نفس
    a = mix(click(1.6, 9000), thud(.12, 140)); b = mix(click(1.2, 6000), band(rng.standard_normal(int(.06 * SR)), 800, 5000) * np.exp(-tt(.06) * 60) * .05)
    return mix(a, np.concatenate([np.zeros(int(.075 * SR)), b]))
def keytap(a=1.0): return mix(click(.55 * a, 5000), tone([220], .04, 90, .02 * a))

sL, sR = np.zeros(L, np.float32), np.zeros(L, np.float32)
def put(at, sig, pan=0.0, g=1.0):
    k = int(at * SR); s = sig * g
    if k < 0: s = s[-k:]; k = 0
    n = max(0, min(len(s), L - k)); sL[k:k + n] += s[:n] * min(1, 1 - pan); sR[k:k + n] += s[:n] * min(1, 1 + pan)
def whoosh_to(at, T=.32, lo=300, hi=6000, amp=.045, pan=0.0):   # ووش ينتهي عند at
    put(at - T, swish(T, lo, hi, amp, "in"), pan)

# ── الهوك ──
T = [w("l1", i) for i in range(4)]
for i, (pan, lo) in enumerate([(0, 250), (.45, 300), (0, 200), (0, 260)]):
    whoosh_to(T[i] - .02, .22, lo, 7000, .05, pan); put(T[i] - .02, thud(.5)); put(T[i] + .1, click(.35), [-.2, -.05, .1, .25][i])
whoosh_to(K + .3, .38, 200, 6000, .04); whoosh_to(K + .78, .45, 120, 3000, .05); put(K + .78, thud(.6, 52))
put(W4 - .04, swish(.22, 600, 8000, .028), -.3); put(W4 + .02, swish(.22, 600, 8000, .028), .3); put(W4 + .36, CHIME, g=.55)
put(R0, boom(.55))                                                     # الدروب
# ── الظهور ──
for i in range(6): put(R0 + .12 + i * .045, swish(.5, 1500, 9000, .012), [-.6, .6, -.3, .3, -.5, .5][i])
put(R0 + .31, swish(.8, 4000, 14000, .012))                                    # لمعة الزجاج
# ── لعميلك ──
whoosh_to(SC["find"]["start"], .3, 200, 6000, .045)
for i in range(3): put(SC["find"]["start"] + .35 + i * .13, keytap(.8))
for i in range(7): put(w("l4", 1) + i * .05 + .02, click(.25), (i % 2 - .5) * .6)
put(w("l4", 3) + .14, mix(thud(.55), click(.6)))                           # الدبوس يطيح
whoosh_to(w("l4", 4) + .2, .3, 400, 6000, .03)                             # كرت النتيجة
put(w("l4", 4) + .05, swish(.6, 2500, 9000, .01, "in"))                                # الطريق يرتسم
whoosh_to(SC["chat"]["start"], .3, 200, 6000, .045)
put(w("l5", 1) - .02, DING, .25)
put(w("l5", 3) - .07, TAP); put(w("l5", 3) - .02, SENT, -.25)
put(w("l5", 4) + .27, DING2, .25)
put(w("l5", 5) - .07, mix(thud(.45, 40), swish(.9, 80, 900, .05)))                    # الدنيا تظلم
ticks = np.cumsum(np.interp(np.linspace(0, 1, 26), [0, .5, 1], [.045, .022, .07])) + w("l5", 5) + .01
for x in ticks[ticks < w("l5", 5) + .9]: put(x, click(.32, 9000), -.5)                # الساعة تلف بسرعة
put(w("l5", 7) + .04, SENT, -.25, .8)
whoosh_to(SC["book"]["start"], .3, 200, 6000, .045)
w0 = w("l6", 0); w3 = w("l6", 3); w4 = w("l6", 4)
put(w0 + .2, mix(TAP, click(.5))); put(w0 + .62, mix(TAP, click(.6))); put(w0 + .76, SUCCESS)
put(w3 - .05, swish(.55, 400, 6000, .035)); put(w3 + .5, mix(thud(.45), click(.5))); put(w4 + .02, mix(thud(.4, 70), click(.9)))
# ── لك أنت ──
put(SC["create"]["start"] - .2, swish(.24, 300, 8000, .055, "in"), .4); put(SC["create"]["start"] + .03, mix(thud(.9, 48), click(.5)))
put(w("l7", 1) - .39, swish(.6, 200, 5000, .035))
W7 = lambda i: w("l7", i)
for i in range(3): put(W7(3) + i * .09, swish(.45, 700, 8000, .02), [-.6, .6, 0][i]); put(W7(3) + i * .09 + .45, click(.4))
put(W7(4) + .2, swish(.6, 3000, 12000, .012))
for i in range(6): put(W7(5) + .05 + i * .07 + .05, click(.3), .4)
put(W7(9) + .05, mix(TAP, click(.7)))
for i in range(6): put(W7(9) + .2 + i * .06, tone([1300 * 1.06 ** i], .07, 45, .015 + .002 * i), .35)
put(W7(9) + .58, SUCCESS)
whoosh_to(SC["ads"]["start"], .3, 200, 6000, .045)
launch = w("l8", 1) + .02
put(w("l8", 0) + .02, swish(.25, 1500, 6000, .012)); put(launch - .02, mix(TAP, click(.7)))
put(launch + .05, swish(.55, 150, 9000, .06, "rise"))
for j in range(4): put(launch + .15 + j * .22, tone([880], .5, 7, .012 * (1 - j * .2)))   # موجات الوصول
for i in range(4): put(w("l8", 3) + i * .11 + .05, click(.35), -.3)
put(w("l8", 6) + .02, click(.7))
whoosh_to(SC["ops"]["start"], .3, 200, 6000, .045)
for i in range(4): whoosh_to(w("l9", i) + .12, .45, 120, 4000, .045, [-.3, .3, -.3, .3][i]); put(w("l9", i) + .12, mix(thud(.3, 80), click(.35)))
whoosh_to(w("l9", 4) + .4, .55, 150, 6000, .055); put(w("l9", 4) + .42, mix(thud(.7, 55), click(.8)))
# ── فريقنا معك ──
put(SC["team"]["start"] + .02, thud(.35))
for i in range(3): put(w("l10", 1) + i * .1 + .05, click(.3))
for v in (4, 6, 8): whoosh_to(w("l10", v) + .12, .35, 300, 7000, .045, .4)
put(w("l10", 5) + .1, mix(click(1.1, 9000), tone([2400, 3100], .12, 30, .012)))   # الحلقتين تشبك
for i in range(5): put(w("l10", 7) - .1 + i * .12, keytap(.7))
put(w("l10", 9) - .05, shutter())
# ── الختام: سكتة ← ضربة ──
put(CUT, swish(hit - CUT, 200, 9000, .05, "rise"))
put(hit, boom(1.0)); put(hit + .04, CHIME)
put(w("l12", 0) - .05, mix(TAP, click(.5))); put(w("l12", 1) + .05, SUCCESS, g=.8)

# ── الموسيقى + الكلام ──
voice = dec("-i", os.path.join(F, "vo", "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-3:LRA=9")[:L]
voice = np.pad(voice, (0, max(0, L - len(voice))))
mus = dec("-ss", f"{MO:.3f}", "-t", f"{DUR + .5:.2f}", "-i", MUSIC, "-af", "loudnorm=I=-24:TP=-6:LRA=11", ch=2).reshape(-1, 2)[:L]
mus = np.pad(mus, ((0, max(0, L - len(mus))), (0, 0)))
tm = np.arange(L) / SR
env = np.interp(tm, [0, .05, R0 - .14, R0, CUT - .05, CUT, hit + .65, hit + 1.45, DUR - 1.6, DUR], [.0, .78, .78, 1, 1, 0, 0, .8, .8, 0])
# داكنغ تحت الكلام
def mavg(x, k):
    c = np.cumsum(np.concatenate([np.zeros(k // 2 + 1), x, np.zeros(k // 2 + 1)])); return ((c[k:] - c[:-k]) / k)[:len(x)]
a = np.abs(voice); e = mavg(mavg(a, int(.08 * SR)), int(.25 * SR))
duck = 1 - .42 * np.clip(e / (np.percentile(e, 90) + 1e-9), 0, 1)
out = mus * (env * duck)[:, None]
out[:, 0] += voice + sL; out[:, 1] += voice + sR
pk = 20 * np.log10(np.abs(out).max() + 1e-9)
print("peak", round(pk, 1), "dBFS · sfx peak", round(20 * np.log10(max(np.abs(sL).max(), np.abs(sR).max()) + 1e-9), 1))
tmp = os.path.join(F, "renders", "_mix.f32"); out.astype(np.float32).tofile(tmp)

# ── معايرة بمرحلتين + تركيب على الفيديو ──
vin, vout = sys.argv[1], sys.argv[2]
r = subprocess.run([FFB + "ffmpeg.exe", "-v", "info", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="ignore")
j = json.loads(r.stderr[r.stderr.rfind("{"):r.stderr.rfind("}") + 1])
ln = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
run("-i", vin, "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", tmp, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", ln + ",aresample=48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-shortest", vout)
os.remove(tmp)
r = subprocess.run([FFB + "ffmpeg.exe", "-v", "info", "-i", vout, "-af", "loudnorm=I=-14:TP=-1.5:print_format=json", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="ignore")
j = json.loads(r.stderr[r.stderr.rfind("{"):r.stderr.rfind("}") + 1])
print("final", j["input_i"], "LUFS · TP", j["input_tp"], "dBTP →", vout)
