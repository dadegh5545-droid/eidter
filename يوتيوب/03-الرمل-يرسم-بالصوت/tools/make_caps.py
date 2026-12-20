# -*- coding: utf-8 -*-
"""كابشن بدون صوت: كل كرت (جملة قصيرة) بوقت ثابت على اللقطات، والكلمة تتلوّن بسرعة قراءة مريحة.
python -I make_caps.py <work dir>  → caps.json  (النص حرفيًا من التعليق.txt)"""
import json, os, sys
W = sys.argv[1]
VEND = 1080 / 30  # 36.0 = آخر فريم باللقطات
CARDS = [  # (النص، بداية، نهاية)
    ("الرمل هذا يرسم بالصوت!", 0.10, 2.90),
    ("صفيحة معدن عليها رمل،", 3.10, 4.90),
    ("مثبّتة من النص على هزّاز يشغّل نغمة.", 4.95, 8.90),
    ("النغمة تهز الصفيحة كلها،", 9.10, 11.00),
    ("إلا خطوط ما تتحرك أبد.", 11.00, 13.40),
    ("الرمل يهرب من الاهتزاز ويتجمّع عليها.", 13.50, 17.90),
    ("ترفع النغمة،", 18.10, 19.20),
    ("والرسم يتغيّر ويتعقّد.", 19.20, 21.90),
    ("كل ما علت أكثر، كثرت الخطوط.", 22.10, 26.90),
    ("اكتشفها إرنست كلادني سنة 1787،", 27.10, 29.30),
    ("وكان يهز الصفيحة بقوس كمان!", 29.30, 31.90),
    ("أي رسم أحلى؟", 32.10, 33.40),
    ("اكتب لي في التعليقات،", 33.40, 35.90),
]
PER = 0.40  # ثانية لكل كلمة تقريبًا (سرعة قراءة)
cards = []
for txt, s, e in CARDS:
    ws = txt.split()
    span = min(e - s - 0.25, len(ws) * PER)
    tot = sum(len(w) + 2 for w in ws)
    a, out = s + 0.05, []
    for w in ws:
        d = span * (len(w) + 2) / tot
        out.append({"t": w, "s": round(a, 3), "e": round(a + d, 3), "hot": False})
        a += d
    cards.append({"s": round(s, 3), "e": round(e, 3), "w": out})
json.dump({"total": round(VEND, 3), "cards": cards}, open(os.path.join(W, "caps.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
# تأكد إن الكابشن = نص التعليق حرفيًا (ما عدا الكلمات اللي بكرت النهاية)
script = open(os.path.join(W, "..", "التعليق.txt"), encoding="utf-8").read().split()
shown = [w for t, _, _ in CARDS for w in t.split()]
tail = script[len(shown):]
assert script[:len(shown)] == shown, "❌ الكابشن مو مطابق للتعليق"
print("كروت:", len(cards), "· كلمات:", len(shown), "· الباقي لكرت النهاية:", " ".join(tail))
