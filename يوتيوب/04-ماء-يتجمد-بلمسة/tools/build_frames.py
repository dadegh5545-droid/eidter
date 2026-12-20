# -*- coding: utf-8 -*-
"""يبني فريمات الفيديو (vfr/%05d.jpg، 1080×1920، 30 فريم) من اللقطات في SHOTS — قصّ طولي لكل لقطة بمكان وزوم.
python -I build_frames.py <project dir> [--sheet]   ← --sheet: ورقة بلقطة من نص كل شوت بدل الفريمات كلها
SHOTS: (ملف src، بداية بالمقطع، مدة بالفيديو، سرعة، زوم فوق «ملء الطول»، مركز x 0-1، مركز y 0-1)
"""
import json, os, subprocess, sys

FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
P = sys.argv[1]
SHEET = "--sheet" in sys.argv
FPS = 30
SHOTS = json.load(open(os.path.join(P, "tools", "shots.json"), encoding="utf-8"))["shots"]


def probe(f):
    r = subprocess.run([FFB + "ffprobe.exe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,color_range",
                        "-of", "csv=p=0", f], capture_output=True, text=True, check=True)
    w, h, rng = r.stdout.strip().split(",")[:3]
    return int(w), int(h), ("pc" if rng == "pc" else "tv")


def vf(f, sp, z, cx, cy, pre=""):
    w, h, rng = probe(f)
    s = 1920 / h * z
    sw, sh = round(w * s / 2) * 2, round(h * s / 2) * 2
    x = min(max(cx * sw - 540, 0), sw - 1080)
    y = min(max(cy * sh - 960, 0), sh - 1920)
    return ((pre + ",") if pre else "") + (f"setpts=(PTS-STARTPTS)/{sp},fps={FPS},scale={sw}:{sh}:flags=lanczos:in_range={rng}:in_color_matrix=bt709:out_range=pc:out_color_matrix=bt601,"
            f"crop=1080:1920:{x:.0f}:{y:.0f},setsar=1,format=yuvj420p")


out = os.path.join(P, "work", "vfr" if not SHEET else "shotsheet")
os.makedirs(out, exist_ok=True)
n0, t = 1, 0.0
for k, sh_ in enumerate(SHOTS):
    src, ss, d, sp, z, cx, cy = sh_[:7]
    pre = sh_[7] if len(sh_) > 7 else ""
    f = os.path.join(P, "src", src)
    nf = round((t + d) * FPS) - round(t * FPS)
    if SHEET:
        subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-ss", f"{ss + d * sp / 2:.3f}", "-i", f, "-frames:v", "1",
                        "-vf", vf(f, 1, z, cx, cy, pre) + ",scale=270:480", "-strict", "-1", os.path.join(out, f"{k:02d}.jpg")], check=True)
    else:
        subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-ss", f"{ss:.3f}", "-t", f"{d * sp + 0.5:.3f}", "-i", f,
                        "-vf", vf(f, sp, z, cx, cy, pre) + f",trim=end_frame={nf}", "-q:v", "2", "-strict", "-1",
                        "-start_number", str(n0), os.path.join(out, "%05d.jpg")], check=True)
    print(f"{k:02d} {src} {t:6.2f}→{t + d:6.2f}  frames {n0}..{n0 + nf - 1}")
    n0 += nf
    t += d
print("TOTAL", round(t, 3), "s", n0 - 1, "frames")
if SHEET:
    ims = sorted(x for x in os.listdir(out) if x.endswith(".jpg") and x[:2].isdigit())
    cols = 8
    subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-framerate", "1", "-i", os.path.join(out, "%02d.jpg"),
                    "-vf", f"tile={cols}x{(len(ims) + cols - 1) // cols}:padding=6", "-frames:v", "1", "-strict", "-1",
                    os.path.join(P, "preview", "shots-sheet.jpg")], check=True)
    print(os.path.join(P, "preview", "shots-sheet.jpg"))
