# -*- coding: utf-8 -*-
"""شغّله بعد timeline.py كل مرة:  python -X utf8 tools/outro_gap.py <film_v3>
السكتة قبل «إني بزنس» الأخيرة (inbox.minDur) تنحط بالختام بدل آخر مشهد الرسايل:
بداية الختام ترجع لبعد «الليل» مباشرة، فمربعات المنصات تتجمّع خلال السكتة وتضرب على «إني»."""
import json, os, sys
p = os.path.join(sys.argv[1], "timeline.json")
t = json.load(open(p, encoding="utf-8"))
S = {s["id"]: s for s in t["scenes"]}; V = {v["id"]: v for v in t["vo"]}
new = round(max(V["l9"]["end"] + .05, V["l10"]["start"] - .8), 4)
print(f"outro.start {S['outro']['start']} → {new}  (l9 ends {V['l9']['end']}, l10 starts {V['l10']['start']})")
S["inbox"]["end"] = new; S["outro"]["start"] = new
json.dump(t, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
