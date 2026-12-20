# -*- coding: utf-8 -*-
"""ورقة لقطات لكل تجربة: كل صف = مقطع مرشّح، 6 لقطات موزّعة على مدته.
python -I sheets.py <candidates dir> <out dir>
"""
import os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
CAND, OUT = sys.argv[1], sys.argv[2]
GROUPS = {
    "A-supercooled": [("A1", "GqQAS1s26PY"), ("A2", "OIN21UNgNCE"), ("A3", "hC5THQfNTSY"), ("A4", "-BbodK3FS0w")],
    "B-oobleck": [("B1", "e2-Gf0bKd3g"), ("B2", "8pKKIPqngQI"), ("B3", "gd4hfmTtdz8")],
    "B2-oobleck": [("B4", "Gt7xVZyXfcc"), ("B5", "9OCrhNDYUN4"), ("B6", "GXGaruEQJk8"), ("B7", "fUhrnhCGIPI"), ("B8", "jO0iG79KzXA"), ("B9", "PMVVUQfBpeI")],
    "C-levitation": [("C1", "GY7T0R6_JMQ"), ("C2", "_ChszMO-DKk"), ("C3", "mbExhcDOb-I"), ("C4", "Q-nbn_C9w-g"), ("C5", "Z52_2WGCJak")],
    "D-chladni": [("D1", "eb8E9EXLOhU"), ("D2", "76JY56W2JKY"), ("D3", "nqx_joZFLDI"), ("D4", "oe0Pjv2zopQ")],
}
N, TH = 6, 170
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 26)


def dur(f):
    r = subprocess.run([FFB + "ffprobe.exe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f],
                       capture_output=True, text=True)
    return float(r.stdout.strip())


def frame(f, t, tmp):
    o = os.path.join(tmp, "f.jpg")
    subprocess.run([FFB + "ffmpeg.exe", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", f, "-frames:v", "1",
                    "-vf", f"scale=-2:{TH}", o], check=True)
    return Image.open(o).convert("RGB")


os.makedirs(OUT, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    for g, clips in GROUPS.items():
        rows = []
        for lab, cid in clips:
            f = os.path.join(CAND, cid + ".mp4")
            if not os.path.exists(f):
                continue
            d = dur(f)
            ims = [frame(f, d * (0.06 + 0.88 * i / (N - 1)), tmp) for i in range(N)]
            w = sum(i.width for i in ims) + 6 * (N - 1)
            row = Image.new("RGB", (w, TH + 40), (20, 20, 20))
            x = 0
            for i, im in enumerate(ims):
                row.paste(im, (x, 40))
                ImageDraw.Draw(row).text((x + 6, 44), f"{d * (0.06 + 0.88 * i / (N - 1)):.0f}s", font=font, fill=(255, 197, 49))
                x += im.width + 6
            ImageDraw.Draw(row).text((8, 6), f"{lab}  {cid}  ({d:.0f}s)", font=font, fill=(255, 255, 255))
            rows.append(row)
        W = max(r.width for r in rows)
        sheet = Image.new("RGB", (W, sum(r.height + 10 for r in rows)), (0, 0, 0))
        y = 0
        for r in rows:
            sheet.paste(r, (0, y))
            y += r.height + 10
        if sheet.width > 1800:
            sheet = sheet.resize((1800, int(sheet.height * 1800 / sheet.width)), Image.LANCZOS)
        p = os.path.join(OUT, g + ".jpg")
        sheet.save(p, quality=88)
        print(p)
