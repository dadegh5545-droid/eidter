# -*- coding: utf-8 -*-
"""Side-by-side option board: one column per option folder (same frames), numbered headers.
Usage: python -I options_sheet.py <out.jpg> <label1>=<folder1> <label2>=<folder2> ...  (frames f*.png in each folder)"""
import glob, os, sys
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[1]
opts = [a.split("=", 1) for a in sys.argv[2:]]
frames = sorted(os.path.basename(p) for p in glob.glob(os.path.join(opts[0][1], "f*.png")))
w, h, head = 400, 711, 70
board = Image.new("RGB", (len(opts) * (w + 16) + 16, head + len(frames) * (h + 12) + 12), (24, 24, 28))
d = ImageDraw.Draw(board)
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 40)
for c, (label, folder) in enumerate(opts):
    x = 16 + c * (w + 16)
    d.text((x + 10, 14), label, fill=(255, 210, 60), font=font)
    for r, fn in enumerate(frames):
        im = Image.open(os.path.join(folder, fn)).convert("RGB").resize((w, h), Image.LANCZOS)
        board.paste(im, (x, head + r * (h + 12)))
board.save(out, quality=88)
print(out, board.size)
