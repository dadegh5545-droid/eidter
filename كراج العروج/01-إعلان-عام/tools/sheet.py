# Contact sheet of storyboard stills, with the Reels safe zone drawn (y 270..1248, x 90..990) when --safe is given.
import sys, os, glob
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
safe = "--safe" in sys.argv
files = sorted(glob.glob(os.path.join(src, "f*.png")))
cols, w, h = 4, 360, 640
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w, rows * (h + 34)), "white")
d = ImageDraw.Draw(sheet)
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 22)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB").resize((w, h), Image.LANCZOS)
    if safe:
        di = ImageDraw.Draw(im)
        s = w / 1080
        di.rectangle([90 * s, 270 * s, 990 * s, 1248 * s], outline=(255, 40, 40), width=2)
    x, y = (i % cols) * w, (i // cols) * (h + 34)
    sheet.paste(im, (x, y + 34))
    fr = int(os.path.basename(f)[1:4])
    d.text((x + 8, y + 6), f"frame {fr}  ({fr/24:.2f}s)", fill="black", font=font)
sheet.save(out, quality=90)
print(out)
