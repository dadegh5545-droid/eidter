# -*- coding: utf-8 -*-
"""يحوّل كابشن يوتيوب الآلي (json3) لقائمة كلمات بتوقيت: words.json، ويطبع النص مقسّم كل ~20 ثانية.
python -I words.py <ep.ar-orig.json3> <out dir> [from] [to]"""
import json, os, sys
src, out = sys.argv[1], sys.argv[2]
A = float(sys.argv[3]) if len(sys.argv) > 3 else 0
B = float(sys.argv[4]) if len(sys.argv) > 4 else 1e9
ev = json.load(open(src, encoding="utf-8"))["events"]
words = []
for e in ev:
    t0 = e.get("tStartMs", 0)
    for s in e.get("segs") or []:
        w = s.get("utf8", "").strip()
        if not w or w == "\n":
            continue
        t = (t0 + s.get("tOffsetMs", 0)) / 1000
        for part in w.split():
            words.append([round(t, 3), part])
words.sort(key=lambda x: x[0])
for i, w in enumerate(words):                    # نهاية الكلمة = بداية اللي بعدها (بحد أقصى 0.9 ث)
    nxt = words[i + 1][0] if i + 1 < len(words) else w[0] + 0.5
    w.append(round(min(nxt, w[0] + 0.9), 3))
json.dump(words, open(os.path.join(out, "words.json"), "w", encoding="utf-8"), ensure_ascii=False)
line, t0 = [], None
for t, w, e in words:
    if t < A or t > B:
        continue
    if t0 is None:
        t0 = t
    line.append(w)
    if t - t0 > 20:
        print(f"[{int(t0)//60:02d}:{int(t0)%60:02d}] " + " ".join(line)); line, t0 = [], None
if line:
    print(f"[{int(t0)//60:02d}:{int(t0)%60:02d}] " + " ".join(line))
print("words:", len(words), file=sys.stderr)
