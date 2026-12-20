# -*- coding: utf-8 -*-
"""يبني مقطع «ريل ← أنيميشن مرسوم» فوق الصوت الأصلي.  python -I anim_build.py <project dir> [--words]
<project>/clip.json: {"title","credit","word"(كلمة كرت النهاية),"l1","l2","segs":[[i0,i1,"نص مصحّح بنفس عدد الكلمات"]…],"cuts":[فهارس كلمات محلية لبدايات المشاهد (صوت انتقال)],"pops":[…],"src":"ep.m4a"}
<project>/tools/scenes.js: المشاهد (تستخدم window.A من animlib.js).
يكتب work/: cutz.mp4 (الصوت) + words.json + vfr (لون سادة) + caps/theme/sfx + an.js + animlib.js + scenes.js + compose.html.
--words: يطبع الكلمات بفهارسها المحلية وتوقيتها ويطلع (لكتابة المشاهد). بعد البناء: معاينة بـ04_render_frames preview، ثم finish.sh."""
import json, os, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
M = "C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor"
P = sys.argv[1]; W = os.path.join(P, "work"); os.makedirs(W, exist_ok=True)
CL = json.load(open(os.path.join(P, "clip.json"), encoding="utf-8"))
words = json.load(open(os.path.join(HERE, CL.get("words", "05-بودكاست-هل-تعرف-نفسك/work/words.json")), encoding="utf-8"))   # "words": مسار ملف كلمات آخر [بداية, كلمة, نهاية] نسبةً لمجلد يوتيوب
EP = os.path.join(HERE, "_pool", CL.get("src", "ep.m4a"))
segs, out, t = [], [], 0.0
for i0, i1, txt in CL["segs"]:
    src = [x for x in words[i0:i1 + 1] if x[1] != ">>"]; fixed = txt.split()
    assert len(src) == len(fixed), f"{i0}: {len(src)} كلمة بالمصدر ≠ {len(fixed)} بالنص"
    a = max(0.0, src[0][0] - 0.15); nxt = words[i1 + 1][0] if i1 + 1 < len(words) else src[-1][0] + 1
    b = min(nxt - 0.05, src[-1][0] + 1.2); d = round((b - a) * 30) / 30
    for k, (s0, _, e0) in enumerate(src):
        s = s0 - a + t; e = (src[k + 1][0] - a + t) if k + 1 < len(src) else min(e0 - a + t, t + d)
        out.append([fixed[k].replace("_", " "), round(max(s, t), 3), round(min(max(e, s + 0.12), s + 0.9), 3)])
    segs.append((a, d)); t += d
OUTRO = float(CL.get("outro", 0)); TAIL = 0.0 if OUTRO else 1.2; t += TAIL   # بلا كرت نهاية افتراضيًا (طلب المستخدم 2026-12-03): آخر مشهد يثبت 1.2 ث؛ "outro": 3.5 يرجّع الكرت
NF = round(t * 30); VEND = round(NF / 30, 3)
if "--words" in sys.argv:
    print("VEND", VEND); print(" ".join(f"{i}:{x[0]}@{x[1]:.1f}" for i, x in enumerate(out))); sys.exit(0)
inp, fc = [], []
for k, (a, d) in enumerate(segs):
    inp += ["-ss", f"{a:.3f}", "-t", f"{d:.3f}", "-i", EP]
    fc.append(f"[{k}:a]aresample=48000,asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={d - 0.05:.3f}:d=0.05[a{k}]")
fc.append("".join(f"[a{k}]" for k in range(len(segs))) + f"concat=n={len(segs)}:v=0:a=1,loudnorm=I=-16:TP=-2:LRA=11,apad=pad_dur={OUTRO + TAIL + 0.3:.2f}[ao]")
subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", *inp, "-filter_complex", ";".join(fc), "-map", "[ao]", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", os.path.join(W, "cutz.mp4")], check=True)
json.dump({"vend": VEND, "words": out}, open(os.path.join(W, "words.json"), "w", encoding="utf-8"), ensure_ascii=False)
vfr = os.path.join(W, "vfr")
if not os.path.isdir(vfr) or len(os.listdir(vfr)) != NF:
    shutil.rmtree(vfr, ignore_errors=True); os.makedirs(vfr)
    subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-f", "lavfi", "-i", "color=c=0xF4EBDD:s=1080x1920:r=30", "-frames:v", str(NF), "-q:v", "8", os.path.join(vfr, "%05d.jpg")], check=True)
json.dump({"total": VEND, "cards": []}, open(os.path.join(W, "caps.json"), "w"))
json.dump({"bg": "#22304A", "ink": "#FFFDF8", "acc": "#F2B441", "clay": "#E0553D", "mut": "#C9D2E3", "font": "Cairo", "handle": " ", "grade": False, "badgeUntil": 0, "capStyle": "shadow", "bar": False,
           "outro": {"l1": CL.get("l1", ""), "l2": CL.get("l2", ""), "chips": [], "cta": "واشترك عشان تشوف", "word": CL["word"], "sub": ""}}, open(os.path.join(W, "theme.json"), "w", encoding="utf-8"), ensure_ascii=False)
wt = lambda i: out[i][1]
sfx = {"outro": OUTRO, "whoosh_up": [round(max(0.05, wt(i) - 0.15), 2) for i in CL.get("cuts", [])], "pop": [round(wt(i), 2) for i in CL.get("pops", [])],
       "thud": [round(wt(i), 2) for i in CL.get("thuds", [])], "shimmer": [round(wt(i), 2) for i in CL.get("shimmers", [])], "click": [round(VEND - 0.05, 2)] if OUTRO else []}
json.dump(sfx, open(os.path.join(W, "sfx.json"), "w"))
open(os.path.join(W, "an.js"), "w", encoding="utf-8").write("window.AN=" + json.dumps({"words": out, "title": CL["title"], "credit": CL["credit"]}, ensure_ascii=False) + ";")
shutil.copy(os.path.join(HERE, CL.get("lib", "animlib.js")), os.path.join(W, "animlib.js"));   # "lib": مكتبة شكل بديلة (مثل animlib_dusk.js)
shutil.copy(os.path.join(P, "tools", "scenes.js"), W)
s = open(os.path.join(M, "scripts", "compose.REFERENCE.html"), encoding="utf-8").read(); i = s.rfind("</body>")
open(os.path.join(W, "compose.html"), "w", encoding="utf-8").write(s[:i] + '<script src="an.js"></script>\n<script src="animlib.js"></script>\n<script src="scenes.js"></script>\n' + s[i:])
open(os.path.join(P, "النص.txt"), "w", encoding="utf-8").write("\n".join(x[2] for x in CL["segs"]) + "\n")
print("ok", os.path.basename(P), "VEND", VEND, "frames", NF, "words", len(out))
