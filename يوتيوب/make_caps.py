# -*- coding: utf-8 -*-
"""كابشن بدون صوت من tools/cards.json ([[نص، بداية، نهاية]…] + vend)، 0.4 ث للكلمة، ويتأكد إنه = التعليق.txt حرفيًا.
python -I make_caps.py <project dir>"""
import json, os, sys
P = sys.argv[1]; C = json.load(open(os.path.join(P, "tools", "cards.json"), encoding="utf-8")); cards = []
for txt, s, e in C["cards"]:
    ws = txt.split(); span = min(e - s - 0.25, len(ws) * 0.4); tot = sum(len(w) + 2 for w in ws); a, out = s + 0.05, []
    for w in ws:
        d = span * (len(w) + 2) / tot; out.append({"t": w, "s": round(a, 3), "e": round(a + d, 3), "hot": False}); a += d
    cards.append({"s": s, "e": e, "w": out})
json.dump({"total": C["vend"], "cards": cards}, open(os.path.join(P, "work", "caps.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
script = open(os.path.join(P, "التعليق.txt"), encoding="utf-8").read().split(); shown = [w for t, _, _ in C["cards"] for w in t.split()]
assert script[:len(shown)] == shown, "❌ الكابشن مو مطابق للتعليق"
print("كروت:", len(cards), "· كلمات:", len(shown), "· لكرت النهاية:", " ".join(script[len(shown):]))
