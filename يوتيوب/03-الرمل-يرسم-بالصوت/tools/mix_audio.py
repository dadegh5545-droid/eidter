# -*- coding: utf-8 -*-
"""مسار صوت الفيديو (بدون موسيقى): أصوات المقاطع النظيفة بس، والباقي صامت (المؤثرات تنضاف من sfx.wav وقت الترميز).
- مقاطع فيها كلام أو موسيقى (2a/2b/4b) ما ينأخذ صوتها.
- كل لقطة صوتها يتعاير لحاله على TARGET (رنّة الصفيحة تتفاوت كثير)، بحد أقصى +12 dB، مع دخول/طلوع ناعم.
python -I mix_audio.py <project dir>  → work/cutz.mp4 (صوت بس)
"""
import json, os, re, subprocess, sys

FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
P = sys.argv[1]
SHOTS = json.load(open(os.path.join(P, "tools", "shots.json"), encoding="utf-8"))["shots"]
USE = {"chladni-full.mp4": -22.0}   # الملف ← هدف العلو
TOTAL = 1080 / 30 + 3.5                                      # اللقطات + كرت النهاية


def lufs(f, ss, d):
    r = subprocess.run([FFB + "ffmpeg.exe", "-hide_banner", "-nostats", "-ss", f"{ss:.3f}", "-t", f"{d:.3f}", "-i", f, "-vn",
                        "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True)
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    return float(m[-1]) if m else -70.0


inputs, fc, labels, t = [], [], [], 0.0
for src, ss, d, sp, *_ in SHOTS:
    if src in USE:
        f = os.path.join(P, "src", src)
        L = lufs(f, ss, d * sp)
        g = max(-20.0, min(12.0, USE[src] - L)) if L > -60 else 0.0
        k = len(inputs) // 6
        inputs += ["-ss", f"{ss:.3f}", "-t", f"{d * sp:.3f}", "-i", f]
        fc.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,atempo={sp},volume={g:.1f}dB,"
                  f"afade=t=in:d=0.08,afade=t=out:st={max(0, d - 0.15):.3f}:d=0.15,adelay={int(t * 1000)}|{int(t * 1000)}[a{k}]")
        labels.append(f"[a{k}]")
        print(f"{t:6.2f} {src} {ss}s  LUFS {L:6.1f} → gain {g:+.1f} dB")
    t += d
fc.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,apad,atrim=0:{TOTAL:.3f},alimiter=limit=0.7:level=false[out]")
out = os.path.join(P, "work", "cutz.mp4")
subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", "[out]",
                "-c:a", "aac", "-b:a", "256k", "-ar", "48000", out], check=True)
print(out, round(TOTAL, 3))
