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

# ---------- الصوت: تعليق + موسيقى واطية + مؤثرات واقعية خفيفة ----------
L = int((VEND + 0.4) * SR)
def tone(fs, dur, decay, amp):
    t = np.arange(int(dur * SR)) / SR; return amp * sum(np.sin(2 * np.pi * f * t) for f in fs) * np.exp(-t * decay)
sfx = np.zeros(L, np.float32)
def put(at, sig):
    k = int(at * SR); sfx[k:k + len(sig)] += sig[:max(0, L - k)].astype(np.float32)
DING = tone([1568, 2093], 0.32, 14, 0.035) + np.concatenate([np.zeros(int(0.07 * SR)), tone([2093, 2637], 0.25, 16, 0.03)])[:int(0.32 * SR)]
TAP = tone([380, 1150], 0.06, 70, 0.06)
for at in (0.30, 0.95, 1.55, 2.15): put(at, DING)                         # إشعارات الهوك
w = lambda i: words[i][1]
for at in (w(8) + 0.22, w(35) + 0.25, w(38) + 0.05): put(at, TAP)        # ضغطات: اربط، رسالة جماعية، إرسال
sfx.tofile(os.path.join(W, "sfx.f32"))
fc = (f"[0:a]aresample={SR},pan=stereo|c0=c0|c1=c0[v];"
      f"[1:a]atrim={MUSIC_AT}:{MUSIC_AT + VEND + 0.5},asetpts=PTS-STARTPTS,aresample={SR},loudnorm=I=-33:TP=-9:LRA=11,aresample=48000,"
      f"afade=t=in:d=0.6,afade=t=out:st={VEND - 1.6:.2f}:d=1.6[m];"
      f"[2:a]aresample={SR},pan=stereo|c0=c0|c1=c0[s];"
      f"[v][m][s]amix=inputs=3:normalize=0:duration=longest,atrim=0:{VEND + 0.3:.3f}[ao]")
run("-i", os.path.join(P, "vo", "voice.wav"), "-i", MUSIC, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", os.path.join(W, "sfx.f32"),
    "-filter_complex", fc, "-map", "[ao]", "-c:a", "aac", "-b:a", "256k", "-ar", str(SR), os.path.join(W, "cutz.mp4"))
os.remove(os.path.join(W, "sfx.f32"))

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
