# -*- coding: utf-8 -*-
"""يبني مقطع بودكاست واحد من الحلقة: work-<X>/ فيه vfr (كرت الفيديو فوق خلفية مغبّشة) + cutz.mp4 (الصوت) + caps.json + env.js + theme/sfx/compose.
الكلام من كابشن يوتيوب الآلي (words.json) بنص مصحّح إملائيًا من clips.json (نفس عدد الكلمات).
python -I build_clip.py <project dir> <A|B|C> [--check]"""
import json, os, shutil, subprocess, sys, wave, struct

FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
M = "C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor"
P, X = sys.argv[1], sys.argv[2]
CHECK = "--check" in sys.argv
EP = os.path.join(P, "src", "ep.mp4")
words = json.load(open(os.path.join(P, "work", "words.json"), encoding="utf-8"))
clip = json.load(open(os.path.join(P, "tools", "clips.json"), encoding="utf-8"))[X]
W = os.path.join(P, "work-" + X)
os.makedirs(W, exist_ok=True)
FPS, CARD_Y, CARD_H, OUTRO = 30, 400, 640, 3.0

segs, cards, t = [], [], 0.0
for i0, i1, txt in clip["segs"]:
    src = [w for w in words[i0:i1 + 1] if w[1] != ">>"]
    fixed = txt.split()
    assert len(src) == len(fixed), f"{X} {i0}: {len(src)} كلمة بالمصدر ≠ {len(fixed)} بالنص"
    a = src[0][0] - 0.15
    nxt = words[i1 + 1][0] if i1 + 1 < len(words) else src[-1][0] + 1
    b = min(nxt - 0.05, src[-1][0] + 1.2)
    d = round((b - a) * FPS) / FPS
    ws = []
    for k, (ws0, _, we0) in enumerate(src):
        s = ws0 - a + t
        e = (src[k + 1][0] - a + t) if k + 1 < len(src) else min(we0 - a + t, t + d)
        ws.append({"t": fixed[k], "s": round(max(s, t), 3), "e": round(min(max(e, s + 0.12), s + 0.9), 3), "hot": False})
    cur = []
    for k, w in enumerate(ws):                      # كرت كل 4 كلمات، أو عند سكتة، أو علامة ترقيم
        cur.append(w)
        gap = (ws[k + 1]["s"] - w["s"]) if k + 1 < len(ws) else 9
        if len(cur) >= 4 or gap > 0.85 or w["t"][-1] in "؟!.":
            cards.append({"s": cur[0]["s"], "e": round(min(cur[-1]["e"] + 0.25, (ws[k + 1]["s"] if k + 1 < len(ws) else t + d)), 3), "w": cur}); cur = []
    if cur:
        cards.append({"s": cur[0]["s"], "e": round(t + d, 3), "w": cur})
    segs.append((a, d)); t += d
VEND = round(t, 3)
print(X, "المدة", VEND, "· كروت", len(cards), "· مقاطع", [(round(a, 2), round(d, 2)) for a, d in segs])
json.dump({"total": VEND, "cards": cards}, open(os.path.join(W, "caps.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
if CHECK:
    sys.exit(0)

# ---- الفيديو والصوت ----
inp, fc = [], []
for k, (a, d) in enumerate(segs):
    inp += ["-ss", f"{a:.3f}", "-t", f"{d:.3f}", "-i", EP]
    fc.append(f"[{k}:v]fps={FPS},setpts=PTS-STARTPTS[v{k}];[{k}:a]aresample=48000,asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={d - 0.05:.3f}:d=0.05[a{k}]")
n = len(segs)
fc.append("".join(f"[v{k}][a{k}]" for k in range(n)) + f"concat=n={n}:v=1:a=1[v][a]")
fc.append("[v]crop=1920:864:0:108,split[b0][f0];"
          "[b0]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=28:3,eq=brightness=-0.28:saturation=0.8[bg];"
          f"[f0]scale=-2:{CARD_H}:flags=lanczos,crop=1080:{CARD_H}[fg];"
          f"[bg][fg]overlay=0:{CARD_Y},scale=in_range=tv:out_range=pc:in_color_matrix=bt709:out_color_matrix=bt601,format=yuvj420p[vo];"
          f"[a]loudnorm=I=-16:TP=-2:LRA=11,apad=pad_dur={OUTRO}[ao]")
vfr = os.path.join(W, "vfr"); shutil.rmtree(vfr, ignore_errors=True); os.makedirs(vfr)
subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", *inp, "-filter_complex", ";".join(fc),
                "-map", "[vo]", "-q:v", "2", "-strict", "-1", os.path.join(vfr, "%05d.jpg"),
                "-map", "[ao]", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", os.path.join(W, "cutz.mp4")], check=True)
nf = len(os.listdir(vfr)); VEND = nf / FPS
c = json.load(open(os.path.join(W, "caps.json"), encoding="utf-8")); c["total"] = round(VEND, 3)
json.dump(c, open(os.path.join(W, "caps.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# ---- موجة الصوت: علو كل فريم ----
wav = os.path.join(W, "env.wav")
subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-i", os.path.join(W, "cutz.mp4"), "-ac", "1", "-ar", "12000", wav], check=True)
wf = wave.open(wav); raw = wf.readframes(wf.getnframes()); wf.close(); os.remove(wav)
sm = struct.unpack("<%dh" % (len(raw) // 2), raw); step = 12000 // FPS
env = [(sum(v * v for v in sm[i:i + step]) / step) ** 0.5 / 32768 for i in range(0, len(sm) - step, step)]
mx = sorted(env)[int(len(env) * 0.97)] or 1
env = [round(min(1, v / mx), 3) for v in env]
open(os.path.join(W, "env.js"), "w", encoding="utf-8").write(
    "window.ENV=" + json.dumps(env) + ";window.CLIP=" + json.dumps({"title": clip["title"], "cardY": CARD_Y, "cardH": CARD_H}, ensure_ascii=False) + ";")

json.dump({"bg": "#141414", "ink": "#FFFFFF", "acc": "#FFC531", "clay": "#E0A100", "mut": "#BDBDBD", "font": "Cairo", "handle": " ", "grade": False,
           "badgeUntil": 0, "capStyle": "shadow", "bar": False,
           "outro": {"l1": "ياسر الحزيمي", "l2": "برنامج مشورة", "chips": [], "cta": "واشترك عشان تشوف", "word": "مقاطع أكثر", "sub": ""}},
          open(os.path.join(W, "theme.json"), "w", encoding="utf-8"), ensure_ascii=False)
json.dump({"outro": OUTRO, "pop": [round(VEND - 0.05, 2)]}, open(os.path.join(W, "sfx.json"), "w"))
s = open(os.path.join(M, "scripts", "compose.REFERENCE.html"), encoding="utf-8").read()
i = s.rfind("</body>")
open(os.path.join(W, "compose.html"), "w", encoding="utf-8").write(s[:i] + '<script src="env.js"></script>\n<script src="pod.js"></script>\n' + s[i:])
shutil.copy(os.path.join(P, "tools", "pod.js"), W)
print("frames", nf, "VEND", round(VEND, 3))
