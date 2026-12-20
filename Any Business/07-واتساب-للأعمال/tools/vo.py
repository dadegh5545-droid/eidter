# -*- coding: utf-8 -*-
"""يقصّ سكتات بداية/نهاية كل جملة من vo/seg*.mp3 ويرصّها بفواصل GAP، ويعالج الصوت (سلسلة الرافدين)،
ويكتب vo/voice.wav و vo/words.json = [[كلمة، بداية، نهاية]…] بالتوقيت المطلق + vo/segs.json (بداية/نهاية كل جملة). python -X utf8 -I tools/vo.py"""
import json, os, subprocess, numpy as np
FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = os.path.join(P, "vo"); SR = 48000
TEMPO = 1.07
LEAD, GAP = 0.35, [0.0, 0.30, 0.30, 0.30, 0.30, 0.90]       # بداية أول جملة، والفاصل قبل كل جملة
T = json.load(open(os.path.join(V, "tts.json"), encoding="utf-8"))
def load(f): return np.frombuffer(subprocess.run([FF, "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
out, words, segs, t = [], [], [], LEAD
for i, seg in enumerate(T):
    x = load(os.path.join(V, f"seg{i+1}.mp3")); w = int(0.02 * SR)
    e = np.array([np.sqrt(np.mean(x[k:k + w] ** 2) + 1e-12) for k in range(0, len(x) - w, w)]); db = 20 * np.log10(e)
    on = np.where(db > -38)[0]; a = max(0, on[0] * w - int(0.03 * SR)); b = min(len(x), (on[-1] + 1) * w + int(0.08 * SR))
    t += GAP[i]; start = t
    for wd, s0, e0 in seg["words"]: words.append([wd, round(start + s0 - a / SR, 3), round(start + e0 - a / SR, 3)])
    out.append((int(start * SR), x[a:b])); t = start + (b - a) / SR; segs.append([round(start, 3), round(t, 3)])
N = int((t + 0.1) * SR); y = np.zeros(N, np.float32)
for k, s in out: y[k:k + len(s)] += s
raw = os.path.join(V, "voice_raw.wav"); y.astype(np.float32).tofile(raw + ".f32")
CHAIN = (f"atempo={TEMPO},highpass=f=75,equalizer=f=140:t=q:w=1:g=3,equalizer=f=350:t=q:w=1.2:g=-2,equalizer=f=3200:t=q:w=1.5:g=2.5,equalizer=f=7500:t=q:w=2:g=-1.5,"
         f"acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3,aecho=0.8:0.85:28:0.06,loudnorm=I=-16:TP=-2:LRA=7")
subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", raw + ".f32", "-af", CHAIN, "-ar", str(SR), "-ac", "1", os.path.join(V, "voice.wav")], check=True)
os.remove(raw + ".f32")
words = [[w, round(a / TEMPO, 3), round(b / TEMPO, 3)] for w, a, b in words]; segs = [[round(float(a) / TEMPO, 3), round(float(b) / TEMPO, 3)] for a, b in segs]; t = t / TEMPO
json.dump(words, open(os.path.join(V, "words.json"), "w", encoding="utf-8"), ensure_ascii=False)
json.dump(segs, open(os.path.join(V, "segs.json"), "w"))
print("voice end", round(t, 2), "segs", segs)
