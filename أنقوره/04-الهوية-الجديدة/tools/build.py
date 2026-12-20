# -*- coding: utf-8 -*-
"""أنقوره 04 — إعلان الأسعار بالهوية الجديدة (أسلوب تحريري: خط Dubai، أرقام مفرّغة يبان منها الفيديو).
python -X utf8 -I tools/build.py            (من مجلد المشروع)
يكتب work/: vfr (فريمات اللقطات + بطاقة الختام) + cutz.mp4 (الموسيقى) + caps/theme/sfx + compose.html + scenes.js.
بعدها: bash tools/preview.sh t1 t2 …  ثم  bash ../../يوتيوب/finish.sh <المشروع> <ملف التسليم>."""
import json, os, shutil, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
M = "C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor"
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = os.path.join(P, "work"); A = os.path.join(P, "assets"); os.makedirs(W, exist_ok=True)
FPS, BEAT = 30, 0.5                                   # الموسيقى 120 BPM بالضبط (tools/beat.py)
MUSIC, MUSIC_AT = "music-701.mp3", 8.46               # بداية بار عالي الطاقة
# اللقطة: [ملف، بداية بالمصدر، عدد النبضات، شعار الركن؟]
SHOTS = [["f1", 0.3, 5, 1],    # هوك: المجلس بعد العزيمة — «بيتك يبي له تنظيف وما عندك وقت؟»
         ["f2", 0.2, 5, 0],    # «خلّها على أنقوره… توصلك لين البيت»
         ["f3", 0.0, 4, 0],    # 80  — مسح الرخام (نفس اللقطة متواصلة تحت الأرقام الثلاثة)
         ["f3", 2.0, 4, 0],    # 100
         ["f3", 4.0, 4, 0],    # 120
         ["f4", 0.4, 6, 1],    # للبيوت والشركات + مبيت شهري
         ["f5", 0.3, 6, 1],    # فرق النظافة يبان من أول نظرة
         ["END", 0, 6, 0]]
VEND = sum(s[2] for s in SHOTS) * BEAT


def run(*a): subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", *a], check=True)


# ---------- أصول الشعار ----------
def white_key(im, lo, span):                          # الخلفية القريبة من الأبيض تصير أبيض صافي بحافة ناعمة
    a = np.asarray(im.convert("RGB")).astype(np.float32); k = np.clip((lo - a.min(axis=2)) / span, 0, 1)[..., None]
    return Image.fromarray((a * k + 255 * (1 - k)).astype(np.uint8))


logo = Image.open(os.path.join(A, "logo.png")).convert("RGB")           # 420×420 من البانر
S = 4; m = Image.new("L", (420 * S, 420 * S), 0); ImageDraw.Draw(m).ellipse([8 * S, 8 * S, 412 * S, 412 * S], fill=255)
m = m.resize((420, 420), Image.LANCZOS)
badge = logo.copy(); badge.putalpha(m); badge.resize((132, 132), Image.LANCZOS).save(os.path.join(W, "badge.png"))
end = Image.new("RGB", (1080, 1920), "white")
lg = Image.composite(logo, Image.new("RGB", (420, 420), "white"), m).resize((480, 480), Image.LANCZOS)
end.paste(lg, (300, 236))
wm = white_key(Image.open(os.path.join(A, "wordmark.png")), 240, 40); wm = wm.resize((760, round(360 * 760 / 680)), Image.LANCZOS)
end.paste(wm, (160, 730))
end.save(os.path.join(W, "endcard.png"))

# ---------- الفريمات ----------
vfr = os.path.join(W, "vfr"); shutil.rmtree(vfr, ignore_errors=True); os.makedirs(vfr)
n0, t = 1, 0.0
for f, ss, beats, corner in SHOTS:
    d = beats * BEAT; nf = round((t + d) * FPS) - round(t * FPS)
    if f == "END":
        run("-loop", "1", "-i", os.path.join(W, "endcard.png"), "-vf", f"fps={FPS},format=yuvj420p,trim=end_frame={nf}", "-q:v", "2", "-strict", "-1", "-start_number", str(n0), os.path.join(vfr, "%05d.jpg"))
    else:
        g = (f"[0:v]setpts=PTS-STARTPTS,fps={FPS},scale=1080:1920:flags=lanczos:in_range=tv:in_color_matrix=bt709:out_range=pc:out_color_matrix=bt601,"
             f"unsharp=5:5:0.7:3:3:0.0,eq=contrast=1.03:saturation=1.04,setsar=1,format=yuvj420p[v0]")
        extra = []
        if corner:
            extra = ["-i", os.path.join(W, "badge.png")]; g += ";[v0][1:v]overlay=64:176,format=yuvj420p[v1]"; last = "[v1]"
        else:
            last = "[v0]"
        g += f";{last}trim=end_frame={nf}[vo]"
        run("-ss", f"{ss:.3f}", "-t", f"{d + 0.6:.3f}", "-i", os.path.join(P, "src", f + ".mp4"), *extra, "-filter_complex", g, "-map", "[vo]", "-q:v", "2", "-strict", "-1", "-start_number", str(n0), os.path.join(vfr, "%05d.jpg"))
    got = len(os.listdir(vfr)); assert got == n0 + nf - 1, f"لقطة {f} ناقصة: {got} ≠ {n0 + nf - 1}"
    n0 += nf; t += d
NF = n0 - 1; assert abs(NF / FPS - VEND) < 0.02

# ---------- الصوت: الموسيقى + لمعة خفيفة عند الشعار ----------
end_at = sum(s[2] for s in SHOTS[:-1]) * BEAT
fc = (f"[0:a]atrim={MUSIC_AT}:{MUSIC_AT + VEND + 0.4},asetpts=PTS-STARTPTS,aresample=48000,volume=0.9,afade=t=in:d=0.03,afade=t=out:st={VEND - 1.3:.2f}:d=1.5[m];"
      f"[1:a]aresample=48000,volume=0.22,adelay={int((end_at - 0.05) * 1000)}:all=1[s];[m][s]amix=inputs=2:normalize=0:duration=first,apad=pad_dur=0.3[ao]")
run("-i", os.path.join(A, MUSIC), "-i", os.path.join(A, "sfx", "2633.mp3"), "-filter_complex", fc, "-map", "[ao]", "-t", f"{VEND + 0.3:.3f}", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", os.path.join(W, "cutz.mp4"))

# ---------- ملفات المحرّك ----------
json.dump({"total": VEND, "cards": []}, open(os.path.join(W, "caps.json"), "w"))
json.dump({"bg": "#FFFFFF", "ink": "#17338F", "acc": "#56B62C", "clay": "#17338F", "mut": "#5B6B9E", "font": "Cairo", "handle": " ", "grade": False, "badgeUntil": 0,
           "capStyle": "shadow", "bar": False, "outro": {"l1": "", "l2": "", "chips": [], "cta": "", "word": "", "sub": ""}}, open(os.path.join(W, "theme.json"), "w", encoding="utf-8"), ensure_ascii=False)
json.dump({"outro": 0}, open(os.path.join(W, "sfx.json"), "w"))
for f in os.listdir(os.path.join(P, "fonts")): shutil.copy(os.path.join(P, "fonts", f), W)
shutil.copy(os.path.join(P, "tools", "scenes.js"), W)
face = "".join(f'@font-face{{font-family:"Dubai";font-weight:{w};src:url("DUBAI-{n}.TTF")}}' for w, n in ((300, "LIGHT"), (400, "REGULAR"), (500, "MEDIUM"), (700, "BOLD")))
warm = "".join(f'<span style="font:{w} 20px Dubai">أنقوره 0123456789 ريال</span>' for w in (300, 400, 500, 700))
s = open(os.path.join(M, "scripts", "compose.REFERENCE.html"), encoding="utf-8").read(); i = s.rfind("</body>")
open(os.path.join(W, "compose.html"), "w", encoding="utf-8").write(
    s[:i] + f'<style>{face}</style><div style="position:absolute;left:-9999px;top:0;opacity:0">{warm}</div>\n<script>window.AB={json.dumps({"beat": BEAT, "cuts": [round(sum(x[2] for x in SHOTS[:k]) * BEAT, 3) for k in range(len(SHOTS) + 1)]})};</script>\n<script src="scenes.js"></script>\n' + s[i:])
print("ok VEND", VEND, "frames", NF)
