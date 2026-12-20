# -*- coding: utf-8 -*-
"""تحليل إيقاع مقطع موسيقى: python -X utf8 -I tools/beat.py <mp3>  → BPM، طور النبضة، وأقوى بدايات (كل 4 نبضات) مع طاقتها."""
import subprocess, sys, numpy as np
FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
f = sys.argv[1]; sr = 22050
pcm = subprocess.run([FF, "-v", "error", "-i", f, "-ac", "1", "-ar", str(sr), "-f", "s16le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
hop, win = 256, 1024
n = 1 + (len(x) - win) // hop
idx = np.arange(win)[None, :] + hop * np.arange(n)[:, None]
S = np.abs(np.fft.rfft(x[idx] * np.hanning(win), axis=1))
flux = np.maximum(S[1:] - S[:-1], 0).sum(axis=1); flux = flux - np.convolve(flux, np.ones(43) / 43, "same"); flux = np.maximum(flux, 0)
fr = sr / hop
ac = np.correlate(flux, flux, "full")[len(flux) - 1:]
lo, hi = int(fr * 60 / 180), int(fr * 60 / 70)
lag = lo + int(np.argmax(ac[lo:hi])); bpm = 60 * fr / lag
# صقل التيمبو: أفضل BPM بدقة 0.05 حول التقدير بمجموع الطاقة على شبكة النبضات
best = (0, bpm, 0)
for b in np.arange(bpm - 3, bpm + 3, 0.05):
    per = fr * 60 / b
    for ph in np.linspace(0, per, 24, endpoint=False):
        k = (ph + per * np.arange(int((len(flux) - ph) / per))).astype(int); s = flux[k].sum()
        if s > best[0]: best = (s, b, ph)
_, bpm, ph = best; per = fr * 60 / bpm
beats = (ph + per * np.arange(int((len(flux) - ph) / per))) / fr
rms = np.sqrt((x[idx] ** 2).mean(axis=1))
print(f"dur {len(x)/sr:.1f}s  BPM {bpm:.2f}  beat {60/bpm:.4f}s  first beat {beats[0]:.3f}s")
E = [(b, float(rms[int(b * fr):int((b + 60 / bpm * 16) * fr)].mean())) for b in beats]
# طاقة كل بار (4 نبضات) على طول المقطع
bars = beats[::4]
print("bar-start : energy over next 16 beats")
for b in bars[:40]:
    e = float(rms[int(b * fr):int(min(len(rms) - 1, (b + 60 / bpm * 16) * fr))].mean()); on = float(flux[int(b * fr) - 2:int(b * fr) + 3].max())
    print(f"{b:6.2f}  e={e:.3f}  onset={on:6.1f}")
