# -*- coding: utf-8 -*-
"""Any Business 08 v3 — الصوت كامل بنمباي: تعليق + موسيقى (Deep Urban — Mixkit) + مؤثرات مركّبة على فريمات الحركة.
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
import re
def _n(x): return re.sub(r"[\u064B-\u0652\u0640،,.؟?…!]", "", x or "").replace("أ", "ا").replace("إ", "ا").replace("آ", "ا")
def wf(l, needle, idx=0, frm=0):                      # وقت كلمة بنصّها (نفس AB.wf بالمشاهد)
    ws = VO[l]["words"]
    for i in range(frm, len(ws)):
        if _n(needle) in _n(ws[i]["w"]): return ws[i]["s"]
    return ws[min(idx, len(ws) - 1)]["s"]
K, W4 = wf("l2", "كلها", 0), wf("l2", "واحد", 3)
hit = w("l10", 0) - .02; CUT = hit - .5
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

# ── الهوك: خمس منصات ──
T = [wf("l1", k, i) for k, i in (("تيك", 0), ("انستغرام", 2), ("فيسبوك", 3), ("يوتيوب", 4), ("اكس", 5))]
for i, (pan, lo) in enumerate([(0, 250), (.45, 300), (0, 200), (-.3, 260), (.2, 240)]):
    whoosh_to(T[i] - .02, .22, lo, 7000, .05, pan); put(T[i] - .02, thud(.5)); put(T[i] + .1, click(.35), [-.2, -.05, .1, .25, 0][i])
whoosh_to(K + .3, .38, 200, 6000, .04); whoosh_to(K + .78, .45, 120, 3000, .05); put(K + .78, thud(.6, 52))
put(W4 - .04, swish(.22, 600, 8000, .028), -.3); put(W4 + .02, swish(.22, 600, 8000, .028), .3); put(W4 + .36, CHIME, g=.55)
put(R0, boom(.55))                                                     # الدروب
# ── الظهور ──
for i in range(6): put(R0 + .12 + i * .045, swish(.5, 1500, 9000, .012), [-.6, .6, -.3, .3, -.5, .5][i])
put(R0 + .31, swish(.8, 4000, 14000, .012))                                    # لمعة الزجاج
# ── 01 حساباتك: الربط ──
C0 = SC["connect"]["start"]; whoosh_to(C0, .3, 200, 6000, .045)
tA = w("l4", 0); put(tA - .1, mix(thud(.55, 60), click(.5)))                # مربع AB يطلع
PANS = [0, -.45, .45, -.6, .6, -.35, .35]
for i in range(5): put(tA + .12 + i * .085 + .26, mix(click(.5, 9000), tone([2400], .05, 60, .009)), PANS[i])   # طقّة الربط
put(wf("l4", "مكان", 4), swish(.9, 1500, 9000, .012))
for i, k, li in ((5, "قوقل", 7), (6, "موقعك", 8)):
    tL = wf("l4", k, li); whoosh_to(tL + .12, .32, 300, 7000, .035, PANS[i]); put(tL + .28, mix(click(.55, 9000), thud(.25, 90)), PANS[i])
tH = wf("l5", "حسابات", 2); put(tH - .2, mix(swish(.8, 80, 900, .045), thud(.35, 45)))    # الكروت تنصرف
tF = wf("l5", "فريقنا", 3); put(tF - .05, mix(TAP, click(.5)))
tO = wf("l5", "يفتحها", 4)
for i in range(7): put(tO - .05 + i * .1 + .18, tone([620 * 1.07 ** i], .1, 38, .011), PANS[i])            # تتعبّى
tR = wf("l5", "يربطها", 6)
for i in range(7): put(tR - .05 + i * .045 + .33, click(.42, 9000), PANS[i])
put(tR + .62, SUCCESS, g=.8)
# ── الإحصائيات ──
I0 = SC["insights"]["start"]; whoosh_to(I0, .3, 200, 6000, .045)
tFo = wf("l6", "متابعين", 1); put(tFo - .02, swish(.4, 400, 5000, .02))
for j in range(5): put(tFo + .08 + j * .07 + .32, click(.28), -.4 + j * .2)
tV = wf("l6", "فيديو", 3, 2)
for i in range(6): put(tV - .05 + i * .07 + .3, click(.3), .5 - i * .2)
tS = wf("l6", "واي", 5); put(tS - .02, swish(.8, 300, 6000, .03))                # الرف يعيد ترتيبه
for i in range(4): put(tS + .2 + i * .12, click(.3, 6000), (i % 2 - .5) * .7)
tMv = wf("l6", "مشاهدات", 8); put(tMv - .05, mix(thud(.35, 70), click(.6))); put(tMv + .1, DING, .4, .9)
# ── 02 محتواك ──
P0 = SC["create"]["start"]; put(P0 - .2, swish(.24, 300, 8000, .055, "in"), .4); put(P0 + .03, mix(thud(.9, 48), click(.5)))
t0 = w("l7", 0); put(t0 - .1, tone([1400], .09, 30, .016)); put(t0 - .02, tone([1400], .09, 30, .012))    # بيب التسجيل
tVd = wf("l7", "الفيديو", 2); put(tVd - .05, shutter())
tD = wf("l7", "وينزل", 3); put(tD - .1, swish(.5, 300, 6000, .03))
for i in range(5): put(tD + .05 + i * .07 + .1, click(.3), .4)
pub = wf("l7", "بضغطة", 7)
put(pub + .05, mix(TAP, click(.7)))
for i in range(5): put(pub + .2 + i * .06, tone([1300 * 1.06 ** i], .07, 45, .015 + .002 * i), .35)
put(pub + .58, SUCCESS)
# ── 03 رسايلك ──
B0 = SC["inbox"]["start"]; whoosh_to(B0, .3, 200, 6000, .045)
tR8 = wf("l8", "رسايل", 1)
for i, pan in enumerate([-.5, .5, -.1, -.5, .5]): put(tR8 - .2 + i * .09 + .05, tone([1568 + 90 * i, 2093 + 90 * i], .14, 26, .011), pan)   # إشعارات
tT = wf("l8", "تنزل", 3); put(tT - .45, swish(.5, 150, 3000, .03))                   # الصندوق يطلع
for i in range(5):
    ld = tT + .1 + i * .13 + .45; whoosh_to(ld, .3, 300, 5000, .02, [-.5, .5, -.1, -.5, .5][i]); put(ld, mix(thud(.28, 90), click(.35)))
tE = wf("l8", "ايميلك", 8); put(tE - .12, mix(click(.6), swish(.35, 600, 7000, .02)))  # التبويب ينزلق
tAI = w("l9", 0); put(tAI - .05, mix(TAP, click(.55)))
tRp = wf("l9", "يرد", 2)
for i in range(5): put(tRp + i * .12 + .12, SENT, -.2, .55)
N0 = wf("l9", "حتى", 5)
put(N0 - .07, mix(thud(.45, 40), swish(.9, 80, 900, .05)))                    # الدنيا تظلم
ticks = np.cumsum(np.interp(np.linspace(0, 1, 26), [0, .5, 1], [.045, .022, .07])) + N0 + .01
for x in ticks[ticks < N0 + .9]: put(x, click(.32, 9000), -.5)                # الساعة تلف بسرعة
# ── «من داخل التطبيق»: الكرت يطلع (ووش + نقرة + لمعة زجاج) ← التمييز ← (المفتاح يتفعّل) — نفس أوقات AB.proof ──
for lid, hls, tog in (("l5", (.45, .85), None), ("l6", (.45, .85), None), ("l7", (.45, .85), None), ("l8", (.4,), .95)):
    p0 = VO[lid]["words"][-1]["e"] - .05
    whoosh_to(p0 + .3, .38, 200, 7000, .04); put(p0 + .32, mix(thud(.35, 70), click(.4)))
    put(p0 + .15, swish(.9, 4000, 14000, .01))
    for k in hls: put(p0 + k, swish(.4, 1500, 9000, .012), -.2); put(p0 + k + .05, tone([1760], .08, 40, .008), -.2)
    if tog: put(p0 + tog - .02, mix(TAP, click(.6))); put(p0 + tog + .12, DING2, g=.7)
put(w("l9", 0) - .45, swish(.4, 200, 3000, .025))                              # كرت البريد ينزل قبل «والذكاء»
# ── الختام: سكتة ← ضربة ──
put(CUT, swish(hit - CUT, 200, 9000, .05, "rise"))
put(hit, boom(1.0)); put(hit + .04, CHIME)
put(w("l11", 0) - .05, mix(TAP, click(.5))); put(w("l11", 1) + .05, SUCCESS, g=.8)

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
