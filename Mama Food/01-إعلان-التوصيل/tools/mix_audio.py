# -*- coding: utf-8 -*-
"""صوت إعلان ماما فود: تعليق العميل + موسيقى Mixkit واطية + أصوات المقاطع (طبخ/دبّاب) خفيفة.

الاستخدام:
  python -I mix_audio.py <project dir> <music id> [--start ثواني_داخل_المقطوعة] [--music-db -20] [--no-amb]
  → audio/mix-<id>.wav (41.6 ث، 48k ستيريو)

- التعليق يبدأ عند 0.3 ث، ويتعاير على ‎-16 LUFS.
- الموسيقى تتعاير بحيث تكون تحت التعليق بـ --music-db (الافتراضي ‎-20 dB، المستخدم يحبها واطية)،
  تدخل بـ fade 0.4 ث، وتطلع fade بآخر 1.4 ث.
- أصوات المقاطع بنفس قطعات Main.tsx (SEGMENTS تحت) وعلى ‎-34 LUFS.
"""
import os, subprocess, sys

FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
P, MID = sys.argv[1], sys.argv[2]
arg = lambda k, d: type(d)(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
START = arg("--start", 0.0)
MUSIC_DB = arg("--music-db", -20.0)
AMB = "--no-amb" not in sys.argv
DUR, VO = 41.6, 0.3
A = os.path.join(P, "audio")
CL = os.path.join(P, "public", "clips")

# (ملف المقطع، بداية بالفيديو، نهاية بالفيديو، بداية داخل المقطع) — نفس SHOTS في Main.tsx
SEGMENTS = [
    ("clip1.mp4", 0.0, 3.8, 3.6),
    ("clip2.mp4", 23.94, 25.34, 0.2),
    ("clip2.mp4", 25.34, 26.64, 2.6),
    ("clip2.mp4", 26.64, 27.98, 6.36),
    ("clip3.mp4", 27.98, 30.51, 4.9),
]

inputs = ["-i", os.path.join(A, "voice.mp3"), "-ss", str(START), "-i", os.path.join(A, "mixkit", f"{MID}.mp3")]
fc = [
    f"[0:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2:LRA=11,adelay={int(VO*1000)}|{int(VO*1000)},apad,atrim=0:{DUR}[v]",
    f"[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{DUR},asetpts=PTS-STARTPTS,loudnorm=I={-16+MUSIC_DB}:TP=-6:LRA=11,"
    f"afade=t=in:d=0.4,afade=t=out:st={DUR-1.4}:d=1.4[m]",
]
mix = ["[v]", "[m]"]
if AMB:
    parts = []
    for k, (f, a, b, frm) in enumerate(SEGMENTS):
        inputs += ["-ss", str(frm), "-t", str(b - a), "-i", os.path.join(CL, f)]
        idx = 2 + k
        fc.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.08,afade=t=out:st={b-a-0.12:.3f}:d=0.12,adelay={int(a*1000)}|{int(a*1000)}[s{k}]")
        parts.append(f"[s{k}]")
    fc.append("".join(parts) + f"amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{DUR},loudnorm=I=-34:TP=-9:LRA=15[amb]")
    mix.append("[amb]")
fc.append("".join(mix) + f"amix=inputs={len(mix)}:normalize=0,alimiter=limit=0.89:level=false,atrim=0:{DUR}[out]")
out = os.path.join(A, f"mix-{MID}.wav")
cmd = [FF, "-v", "error", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", "[out]", "-ar", "48000", "-ac", "2", out]
subprocess.run(cmd, check=True)
print(out)
