# -*- coding: utf-8 -*-
"""مقطع Shorts بتعليق صوتي مولّد: python -I voice.py <project dir>
spec.json فيه "voice": {"voice","rate","segs":[[بداية بالفيديو، "نص"]…], "clip_audio":[[ملف pool، بداية المصدر، مدة، وقت بالفيديو، علو dB]…]}
الخطوات: tts.py (صوت + توقيت الكلمة) ← كروت الكابشن بتوقيت النطق ← short.py (فريمات وباقي الملفات) ← cutz.mp4 (الصوت + صوت اللقطات)."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); POOL = os.path.join(HERE, "_pool")
FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
P = sys.argv[1]; W = os.path.join(P, "work"); os.makedirs(W, exist_ok=True)
SP = os.path.join(P, "spec.json"); S = json.load(open(SP, encoding="utf-8")); V = S["voice"]
subprocess.run([sys.executable, "-X", "utf8", "-I", os.path.join(HERE, "tts.py"), W, V["voice"], V["rate"]] + [t for _, t in V["segs"]], check=True, stdout=subprocess.DEVNULL)
T = json.load(open(os.path.join(W, "tts.json"), encoding="utf-8"))
cards, ends = [], []
for (t0, text), r in zip(V["segs"], T):
    ws = text.split(); assert len(ws) == len(r["words"]), f"عدد الكلمات ≠ توقيتات الصوت: {text[:30]} ({len(ws)} ≠ {len(r['words'])})"
    cur = []
    for k, (w, (_, a, b)) in enumerate(zip(ws, r["words"])):
        cur.append([w, round(t0 + a, 3), round(t0 + b, 3)])
        if len(cur) >= 4 or w[-1] in "،.!؟:" or k == len(ws) - 1:
            cards.append(cur); cur = []
    ends.append(round(t0 + r["words"][-1][2], 2))
    print(f"seg @{t0}: ينتهي الكلام {ends[-1]} (الملف {r['dur']})")
out = []
for i, c in enumerate(cards):
    s = round(max(0.0, c[0][1] - 0.06), 3); nxt = cards[i + 1][0][1] - 0.06 if i + 1 < len(cards) else S["vend"]
    e = round(min(nxt, c[-1][2] + 0.45, S["vend"]), 3)
    out.append([" ".join(w[0] for w in c), s, e, [[w[1], w[2]] for w in c]])
S["cards"] = out
json.dump(S, open(SP, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
open(os.path.join(P, "التعليق.txt"), "w", encoding="utf-8").write("\n".join(c[0] for c in out) + "\nواشترك عشان تشوف " + S["word"] + ".\n")
subprocess.run([sys.executable, "-X", "utf8", "-I", os.path.join(HERE, "short.py"), P] + sys.argv[2:], check=True)
if "--sheet" in sys.argv:
    sys.exit(0)
# ---- الصوت ----
TOTAL = S["vend"] + 3.5; inp, fc, lab = [], [], []
for i, (t0, _) in enumerate(V["segs"]):
    inp += ["-i", os.path.join(W, f"seg{i + 1}.mp3")]
    fc.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(t0 * 1000)}|{int(t0 * 1000)}[v{i}]"); lab.append(f"[v{i}]")
n = len(V["segs"])
fc.append("".join(lab) + f"amix=inputs={n}:normalize=0,loudnorm=I=-16:TP=-2:LRA=11[voice]")
mix = "[voice]"; k = n
for src, ss, d, at, db in V.get("clip_audio", []):
    inp += ["-ss", f"{ss:.3f}", "-t", f"{d:.3f}", "-i", os.path.join(POOL, src + ".mp4")]
    fc.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,volume={db}dB,afade=t=in:d=0.15,afade=t=out:st={d - 0.6:.3f}:d=0.6,adelay={int(at * 1000)}|{int(at * 1000)}[c{k}]")
    mix += f"[c{k}]"; k += 1
fc.append(mix + f"amix=inputs={k - n + 1}:normalize=0,apad,atrim=0:{TOTAL:.3f},alimiter=limit=0.8:level=false[out]")
subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", *inp, "-filter_complex", ";".join(fc), "-map", "[out]", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", os.path.join(W, "cutz.mp4")], check=True)
print("voice ok", len(out), "cards")
