# -*- coding: utf-8 -*-
"""فريمات الفيديو (work/vfr/%05d.jpg، 1080×1920، 30 فريم) من shots.json.
اللقطة: [ملف، بداية، مدة بالفيديو، سرعة، زوم، مركز x، مركز y، "full"|"card"]
full = قص طولي يملأ الشاشة · card = المقطع بعرضه في كرت (y=CARD_Y) فوق خلفية مغبّشة منه (للمقاطع قليلة الدقة).
python -I build_frames.py <project dir> [--sheet]"""
import json, os, subprocess, sys
FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
P = sys.argv[1]; SHEET = "--sheet" in sys.argv
FPS, CARD_Y, CARD_H = 30, 320, 810
SHOTS = json.load(open(os.path.join(P, "tools", "shots.json"), encoding="utf-8"))["shots"]

def probe(f):
    r = subprocess.run([FFB + "ffprobe.exe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,color_range", "-of", "csv=p=0", f], capture_output=True, text=True, check=True)
    w, h, rng = (r.stdout.strip().split(",") + [""])[:3]
    return int(w), int(h), ("pc" if rng == "pc" else "tv")

def vf(f, sp, z, cx, cy, mode):
    w, h, rng = probe(f)
    col = f"in_range={rng}:in_color_matrix=bt709:out_range=pc:out_color_matrix=bt601"
    head = f"setpts=(PTS-STARTPTS)/{sp},fps={FPS}"
    if mode == "full":
        s = 1920 / h * z
        sw, sh = round(w * s / 2) * 2, round(h * s / 2) * 2
        x = min(max(cx * sw - 540, 0), sw - 1080); y = min(max(cy * sh - 960, 0), sh - 1920)
        return f"{head},scale={sw}:{sh}:flags=lanczos:{col},crop=1080:1920:{x:.0f}:{y:.0f},setsar=1,format=yuvj420p"
    cw, ch = round(w / z / 2) * 2, round(w / z * CARD_H / 1080 / 2) * 2
    x = min(max(cx * w - cw / 2, 0), w - cw); y = min(max(cy * h - ch / 2, 0), h - ch)
    return (f"{head},crop={cw}:{ch}:{x:.0f}:{y:.0f},scale=1080:{CARD_H}:flags=lanczos:{col},split[b0][f0];"
            f"[b0]scale=2560:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-0.30:saturation=0.8[bg];"
            f"[f0]unsharp=5:5:0.6[fg];[bg][fg]overlay=0:{CARD_Y},setsar=1,format=yuvj420p")

out = os.path.join(P, "work", "vfr" if not SHEET else "shotsheet"); os.makedirs(out, exist_ok=True)
n0, t = 1, 0.0
for k, (src, ss, d, sp, z, cx, cy, mode) in enumerate(SHOTS):
    f = os.path.join(P, "src", src); nf = round((t + d) * FPS) - round(t * FPS)
    if SHEET:
        subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-ss", f"{ss + d * sp / 2:.3f}", "-i", f, "-frames:v", "1",
                        "-filter_complex", vf(f, 1, z, cx, cy, mode) + ",scale=270:480", "-strict", "-1", os.path.join(out, f"{k:02d}.jpg")], check=True)
    else:
        subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-ss", f"{ss:.3f}", "-t", f"{d * sp + 0.5:.3f}", "-i", f,
                        "-filter_complex", vf(f, sp, z, cx, cy, mode) + f",trim=end_frame={nf}", "-q:v", "2", "-strict", "-1",
                        "-start_number", str(n0), os.path.join(out, "%05d.jpg")], check=True)
    print(f"{k:02d} {src} {mode} {t:6.2f}→{t + d:6.2f} frames {n0}..{n0 + nf - 1}")
    n0 += nf; t += d
print("TOTAL", round(t, 3), "s", n0 - 1, "frames")
if SHEET:
    subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-framerate", "1", "-i", os.path.join(out, "%02d.jpg"),
                    "-vf", f"tile={len(SHOTS)}x1:padding=6", "-frames:v", "1", "-strict", "-1", os.path.join(P, "preview", "shots-sheet.jpg")], check=True)
