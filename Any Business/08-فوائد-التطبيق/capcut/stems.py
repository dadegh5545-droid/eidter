# -*- coding: utf-8 -*-
"""ستيمز فيلم 08 لكاب كت: نفس مكس film/tools/mix.py بالضبط، بس كل جزء بملف لحاله.
التعليق · الموسيقى (منخفضة تحت الكلام زي التسليم) · المؤثرات — وكلهم بنفس كسب المعايرة،
فمجموعهم = صوت التسليم. يتحقق بالمقارنة مع صوت ملف التسليم (اللي فيه الكفر 0.1 ث بالبداية).
الاستخدام:  python -X utf8 capcut/stems.py"""
import os, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
PRJ = os.path.dirname(HERE)
MIX = os.path.join(PRJ, "film", "tools", "mix.py")
DELIV = os.path.join(os.path.dirname(os.path.dirname(PRJ)), "Any Business", "التسليمات", "08-فوائد-التطبيق", "Any Business - فوائد التطبيق 9x16.mp4")
OUT = os.path.join(HERE, "stems")
COVER = 0.1                                            # الكفر قبل الفيلم بالتسليم

src = open(MIX, encoding="utf-8").read()
src = src[:src.index("# ── معايرة")]                    # المكس بدون المعايرة والتركيب
g = {"__file__": MIX, "__name__": "mix_stems"}
exec(compile(src, MIX, "exec"), g)
SR, L = g["SR"], g["L"]
mus = g["mus"] * (g["env"] * g["duck"])[:, None]
voice = np.stack([g["voice"], g["voice"]], 1)
sfx = np.stack([g["sL"], g["sR"]], 1)
mix = mus + voice + sfx

# صوت التسليم (بعد ما نشيل 0.1 ث الكفر) ← كسب المعايرة بالمربعات الصغرى
FFB = g["FFB"]
ref = np.frombuffer(subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-i", DELIV, "-vn", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                                   capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
n0 = int(round(COVER * SR)); ref = ref[n0:n0 + L]; m = mix[:len(ref)]
G = float((m * ref).sum() / (m * m).sum())
res = ref - G * m
snr = 10 * np.log10((ref ** 2).sum() / ((res ** 2).sum() + 1e-12))
print(f"الكسب {20 * np.log10(G):+.2f} dB · مجموع الستيمز مقابل التسليم: فرق {snr:.1f} dB تحت الصوت")
if snr < 25: sys.exit("⛔ الستيمز ما تطابق التسليم — لا تكتب")

os.makedirs(OUT, exist_ok=True)
for name, x in (("التعليق", voice), ("الموسيقى", mus), ("المؤثرات", sfx)):
    y = (G * x).astype(np.float32)
    pk = 20 * np.log10(np.abs(y).max() + 1e-9)
    f = os.path.join(OUT, name + ".wav")
    subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", f],
                   input=y.tobytes(), check=True)
    print(f"✓ {name}.wav  {len(y) / SR:.3f} ث · ذروة {pk:.1f} dBFS")
