# -*- coding: utf-8 -*-
"""Write a beat-exact plan into montage.json from story.json (custom order + beats per shot).
   python story_plan.py <work>
Each shot = beats × (60/bpm) seconds, a whole number of frames at 30 fps, so every cut sits on a beat.
The in-point is centred on the scanner's best window unless the shot gives "in"."""
import json, os, sys
W = sys.argv[1]
S = json.load(open(os.path.join(W, "story.json"), encoding="utf-8"))
D = json.load(open(os.path.join(W, "montage.json"), encoding="utf-8"))
beat, fps = 60.0 / S["bpm"], S.get("fps", 30)
clips = {c["i"]: c for c in D["clips"]}
plan, t = [], 0.0
for s in S["shots"]:
    c = clips[s["i"]]
    if c.get("skip"):
        print(f"⚠️  المقطع {s['i']} مشطوب بس موجود بالقصة — أستخدمه")
    L = round(s["beats"] * beat * fps) / fps
    if "in" in s:
        a = float(s["in"])
    else:
        mid = (c["pick"][0] + c["pick"][1]) / 2.0
        a = mid - L / 2.0
    a = max(0.0, min(a, c["dur"] - L - 0.15))
    plan.append({"i": c["i"], "file": c["file"], "name": c["name"], "in": round(a, 3),
                 "dur": L, "audio": c["audio"], "w": c["w"], "h": c["h"]})
    t += L
ec = S.get("end_card")
if ec:
    L = round(ec["beats"] * beat * fps) / fps
    plan.append({"i": 0, "file": ec["file"], "name": "end-card", "in": 0.0, "dur": L,
                 "audio": False, "w": 1080, "h": 1920})
cuts, acc = [], 0.0
for p in plan[:-1]:
    acc += p["dur"]
    cuts.append(round(acc, 3))
D["plan"], D["cuts"] = plan, cuts
json.dump(D, open(os.path.join(W, "montage.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
t0 = 0.0
for k, p in enumerate(plan, 1):
    print(f"  {k:2d}. [{p['i']:2d}] {t0:5.2f}→{t0 + p['dur']:5.2f}  (من {p['in']:.2f})  {p['name']}")
    t0 += p["dur"]
print(f"📋 {len(plan)} لقطة · {t0:.2f} ثانية · كل قطعة على نبضة ({S['bpm']} BPM)")
