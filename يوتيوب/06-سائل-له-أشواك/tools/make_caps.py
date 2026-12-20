# -*- coding: utf-8 -*-
"""كابشن بدون صوت: النص حرفيًا من التعليق.txt، 0.4 ث للكلمة. python -I make_caps.py <work dir>"""
import json, os, sys
W = sys.argv[1]; VEND = 981 / 30
CARDS = [
    ("سائل… وله أشواك؟!", 0.10, 2.30),
    ("شوف وش يصير", 2.50, 3.90),
    ("أول ما نشغّل المغناطيس تحته.", 3.90, 6.40),
    ("طلعت له أشواك!", 6.70, 8.30),
    ("اسمه السائل المغناطيسي.", 8.30, 9.95),
    ("زيت فيه حبيبات", 10.10, 11.50),
    ("من أكسيد الحديد،", 11.50, 12.90),
    ("أصغر من شعرتك بآلاف المرات.", 12.90, 15.40),
    ("المغناطيس يسحبها لفوق،", 15.60, 17.00),
    ("والجاذبية وشدّ السطح يرجّعونها،", 17.00, 18.90),
    ("فتطلع أشواك.", 18.90, 20.40),
    ("اخترعه مهندس في ناسا", 20.60, 22.40),
    ("سنة 1963،", 22.40, 23.50),
    ("عشان يحرّك وقود الصواريخ", 23.50, 25.30),
    ("بلا جاذبية.", 25.30, 26.50),
    ("واليوم موجود", 26.70, 27.70),
    ("داخل سماعات كثيرة!", 27.70, 29.40),
    ("تبي تلمسه؟", 29.60, 30.70),
    ("اكتب لي في التعليقات،", 30.70, 32.60),
]
PER = 0.40; cards = []
for txt, s, e in CARDS:
    ws = txt.split(); span = min(e - s - 0.25, len(ws) * PER); tot = sum(len(w) + 2 for w in ws); a, out = s + 0.05, []
    for w in ws:
        d = span * (len(w) + 2) / tot
        out.append({"t": w, "s": round(a, 3), "e": round(a + d, 3), "hot": False}); a += d
    cards.append({"s": round(s, 3), "e": round(e, 3), "w": out})
json.dump({"total": round(VEND, 3), "cards": cards}, open(os.path.join(W, "caps.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
script = open(os.path.join(W, "..", "التعليق.txt"), encoding="utf-8").read().split()
shown = [w for t, _, _ in CARDS for w in t.split()]
assert script[:len(shown)] == shown, "❌ الكابشن مو مطابق للتعليق"
print("كروت:", len(cards), "· كلمات:", len(shown), "· الباقي لكرت النهاية:", " ".join(script[len(shown):]))
