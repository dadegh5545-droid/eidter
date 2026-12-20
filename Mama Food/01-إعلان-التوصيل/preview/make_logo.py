# يقص الشعار من نسخة الخلفية الغامقة ويشيل الأخضر الغامق → PNG شفاف
import sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
w, h = im.size
bg = (6, 33, 26)
# حدود المربع الغامق
xs, ys = [], []
for y in range(0, h // 2):
    for x in range(w):
        p = im.getpixel((x, y))
        if abs(p[0]-bg[0]) < 12 and abs(p[1]-bg[1]) < 12 and abs(p[2]-bg[2]) < 12:
            xs.append(x); ys.append(y)
box = (min(xs)+6, min(ys)+6, max(xs)-6, max(ys)-6)
crop = im.crop(box)
rgba = Image.new("RGBA", crop.size)
for y in range(crop.size[1]):
    for x in range(crop.size[0]):
        r, g, b = crop.getpixel((x, y))
        d = max(abs(r-bg[0]), abs(g-bg[1]), abs(b-bg[2]))
        a = max(0, min(255, int((d - 18) * 255 / 110)))
        rgba.putpixel((x, y), (r, g, b, a))
bb = rgba.getbbox()
rgba = rgba.crop((bb[0]-4, bb[1]-4, bb[2]+4, bb[3]+4))
rgba.save(out)
print(box, rgba.size)
