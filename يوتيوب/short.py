# -*- coding: utf-8 -*-
"""أداة موحّدة لمقاطع Shorts بلا كلام: python -I short.py <project dir> [--sheet]
تقرأ <project>/spec.json (shots, cards, vend, chips, word, credits, sfx, hud) والمصادر من يوتيوب/_pool،
وتكتب work/: vfr + caps.json + theme.json + sfx.json + compose.html + hud-cfg.js + hud.js + cutz.mp4 (صامت).
اللقطة: [ملف، بداية، مدة، سرعة، زوم، cx، cy، "full"|"card"]. بعدها: bash finish.sh <project> <delivery>."""
import json, os, shutil, subprocess, sys
FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
M = "C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor"
HERE = os.path.dirname(os.path.abspath(__file__)); POOL = os.path.join(HERE, "_pool")
P = sys.argv[1]; SHEET = "--sheet" in sys.argv
S = json.load(open(os.path.join(P, "spec.json"), encoding="utf-8"))
W = os.path.join(P, "work"); os.makedirs(W, exist_ok=True); os.makedirs(os.path.join(P, "preview"), exist_ok=True)
FPS, CARD_Y, CARD_H, OUTRO = 30, 320, 810, 3.5


def probe(f):
    r = subprocess.run([FFB + "ffprobe.exe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,color_range", "-of", "csv=p=0", f], capture_output=True, text=True, check=True)
    w, h, rng = (r.stdout.strip().split(",") + [""])[:3]
    return int(w), int(h), ("pc" if rng == "pc" else "tv")


def vf(f, sp, z, cx, cy, mode):
    w, h, rng = probe(f)
    col = f"in_range={rng}:in_color_matrix=bt709:out_range=pc:out_color_matrix=bt601"
    head = f"setpts=(PTS-STARTPTS)/{sp},fps={FPS}"
    if mode == "big":                                  # الفيديو كبير (1080×900) على خلفية سودا، والقص يلحق الحركة: cx رقم أو [[ثانية، cx]…]
        ch = round(h / z / 2) * 2; cw = min(w, round(ch * 6 / 5 / 2) * 2); y = min(max(cy * h - ch / 2, 0), h - ch)
        ks = cx if isinstance(cx, list) else [[0, cx]]
        px = lambda c: min(max(c * w - cw / 2, 0), w - cw)
        e = f"{px(ks[-1][1]):.0f}"
        for (t0, c0), (t1, c1) in reversed(list(zip(ks, ks[1:]))):
            e = f"if(lt(t,{t1}),{px(c0):.0f}+({px(c1):.0f}-{px(c0):.0f})*(1-cos(PI*clip((t-{t0})/({t1}-{t0}),0,1)))/2,{e})"
        return f"{head},crop={cw}:{ch}:'{e}':{y:.0f},scale=1080:900:flags=lanczos:{col},pad=1080:1920:0:300:black,setsar=1,format=yuvj420p"
    if mode == "full":
        ch = round(h / z / 2) * 2; cw = round(ch * 9 / 16 / 2) * 2
        x = min(max(cx * w - cw / 2, 0), w - cw); y = min(max(cy * h - ch / 2, 0), h - ch)
        return f"{head},crop={cw}:{ch}:{x:.0f}:{y:.0f},scale=1080:1920:flags=lanczos:{col},setsar=1,format=yuvj420p"
    cw = round(min(w, h * 4 / 3) / z / 2) * 2; ch = round(cw * CARD_H / 1080 / 2) * 2
    x = min(max(cx * w - cw / 2, 0), w - cw); y = min(max(cy * h - ch / 2, 0), h - ch)
    return (f"{head},crop={cw}:{ch}:{x:.0f}:{y:.0f},scale=1080:{CARD_H}:flags=lanczos:{col},split[b0][f0];"
            f"[b0]scale=2560:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-0.30:saturation=0.8[bg];"
            f"[bg][f0]overlay=0:{CARD_Y},setsar=1,format=yuvj420p")


SHADE = os.path.join(W, "shade.png")
if S.get("shade"):                                   # تغميق ناعم تحت الكابشن (للخلفيات الفاتحة)
    from PIL import Image
    g = Image.new("L", (1, 1920), 0); px = g.load()
    for y in range(1920):
        a = max(0, 1 - abs(y - 1370) / 330); px[0, y] = int(S["shade"] * a * a * (3 - 2 * a))
    im = Image.new("RGBA", (1080, 1920), (15, 15, 15, 0)); im.putalpha(g.resize((1080, 1920))); im.save(SHADE)
out = os.path.join(W, "shotsheet" if SHEET else "vfr"); shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
n0, t = 1, 0.0
for k, (src, ss, d, sp, z, cx, cy, mode) in enumerate(S["shots"]):
    f = os.path.join(POOL, src + ".mp4"); nf = round((t + d) * FPS) - round(t * FPS)
    if SHEET:
        subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-ss", f"{ss + d * sp / 2:.3f}", "-i", f, "-frames:v", "1",
                        "-filter_complex", vf(f, 1, z, cx, cy, mode) + ",scale=270:480", "-strict", "-1", os.path.join(out, f"{k:02d}.jpg")], check=True)
    else:
        g = vf(f, sp, z, cx, cy, mode); extra = []
        if S.get("shade"):
            extra = ["-i", SHADE]; g = "[0:v]" + g + "[vv];[vv][1:v]overlay=0:0,format=yuvj420p"
        subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-ss", f"{ss:.3f}", "-t", f"{d * sp + 0.6:.3f}", "-i", f, *extra,
                        "-filter_complex", g + f",trim=end_frame={nf}", "-q:v", "2", "-strict", "-1",
                        "-start_number", str(n0), os.path.join(out, "%05d.jpg")], check=True)
        got = len(os.listdir(out)); assert got == n0 + nf - 1, f"لقطة {k} ({src}) ناقصة فريمات: {got} ≠ {n0 + nf - 1}"
    n0 += nf; t += d
VEND = round(t, 3); assert abs(VEND - S["vend"]) < 0.02, f"vend {S['vend']} ≠ مجموع اللقطات {VEND}"
if SHEET:
    subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-framerate", "1", "-i", os.path.join(out, "%02d.jpg"),
                    "-vf", f"tile={len(S['shots'])}x1:padding=6", "-frames:v", "1", "-strict", "-1", os.path.join(P, "preview", "shots-sheet.jpg")], check=True)
    shutil.rmtree(out); print("sheet", VEND); sys.exit(0)
# ---- كابشن ----
cards = []
for c in S["cards"]:
    txt, s, e = c[:3]; ws = txt.split()
    if len(c) > 3:                                     # توقيت النطق الفعلي (تعليق صوتي)
        o = [{"t": w, "s": a, "e": b, "hot": False} for w, (a, b) in zip(ws, c[3])]
    else:
        span = min(e - s - 0.25, len(ws) * 0.4); tot = sum(len(w) + 2 for w in ws); a, o = s + 0.05, []
        for w in ws:
            d = span * (len(w) + 2) / tot; o.append({"t": w, "s": round(a, 3), "e": round(a + d, 3), "hot": False}); a += d
    cards.append({"s": s, "e": e, "w": o})
for a, b in zip(S["cards"], S["cards"][1:]):
    assert a[2] <= b[1] + 1e-6, f"كروت متداخلة: {a[0]}"
assert S["cards"][-1][2] <= VEND
json.dump({"total": VEND, "cards": cards}, open(os.path.join(W, "caps.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
script = open(os.path.join(P, "التعليق.txt"), encoding="utf-8").read().split(); shown = [w for c in S["cards"] for w in c[0].split()]
tail = " ".join(script[len(shown):]).rstrip(".")
assert script[:len(shown)] == shown, "❌ الكابشن مو مطابق للتعليق"
assert tail == "واشترك عشان تشوف " + S["word"], f"❌ نهاية التعليق «{tail}» ≠ كرت النهاية"
json.dump({"bg": "#141414", "ink": "#FFFFFF", "acc": "#FFC531", "clay": "#E0A100", "mut": "#BDBDBD", "font": "Cairo", "handle": " ", "grade": False,
           "badgeUntil": 0, "capStyle": "shadow", "bar": False,
           "outro": {"l1": "", "l2": "", "chips": S["chips"], "cta": "واشترك عشان تشوف", "word": S["word"], "sub": ""}},
          open(os.path.join(W, "theme.json"), "w", encoding="utf-8"), ensure_ascii=False)
sfx = dict(S.get("sfx", {})); sfx["outro"] = OUTRO
if "pop" not in sfx:
    tt, cuts = 0.0, []
    for sh in S["shots"][:-1]:
        tt += sh[2]; cuts.append(round(tt, 2))
    sfx["pop"] = cuts
sfx.setdefault("click", [round(VEND - 0.05, 2)])
json.dump(sfx, open(os.path.join(W, "sfx.json"), "w"))
open(os.path.join(W, "hud-cfg.js"), "w", encoding="utf-8").write("window.HUD=" + json.dumps({"credits": S["credits"], "items": S.get("hud", [])}, ensure_ascii=False) + ";")
shutil.copy(os.path.join(HERE, "hud.js"), W)
s = open(os.path.join(M, "scripts", "compose.REFERENCE.html"), encoding="utf-8").read(); i = s.rfind("</body>")
open(os.path.join(W, "compose.html"), "w", encoding="utf-8").write(s[:i] + '<script src="hud-cfg.js"></script>\n<script src="hud.js"></script>\n' + s[i:])
if not S.get("voice"):
    subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", f"{VEND + OUTRO:.3f}", "-c:a", "aac", "-b:a", "256k", os.path.join(W, "cutz.mp4")], check=True)
print("ok", os.path.basename(P), "VEND", VEND, "frames", n0 - 1, "cards", len(cards), "words", len(shown))
