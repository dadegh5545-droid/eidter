# يبني caps.json: توقيت وِسبر لكل كلمة + نص الكابشن من النص المعتمد (تصحيح أخطاء السمع)
import json, sys
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src, encoding="utf8"))
wt = [(s["text"].strip(), s["offsets"]["from"] / 1000, s["offsets"]["to"] / 1000) for s in d["transcription"] if s["text"].strip()]

# دمج/تقسيم توكنات وِسبر عشان تطابق كلمات النص
fixed = []
i = 0
while i < len(wt):
    w, s, e = wt[i]
    nxt = wt[i + 1][0] if i + 1 < len(wt) else ""
    if w == "ما" and nxt == "مفهود":            # «ماما فود»
        e2 = wt[i + 1][2]; mid = s + (e2 - s) * 0.45
        fixed += [("ماما", s, mid), ("فود", mid, e2)]; i += 2; continue
    if w == "بـ" and nxt == "28":                 # «بـ28»
        fixed.append(("بـ28", s, wt[i + 1][2])); i += 2; continue
    if "-" in w and w.replace("-", "").isdigit():  # الرقم 5118-4219
        a, b = w.split("-"); mid = s + (e - s) * 0.54
        fixed += [(a, s, mid), (b, mid, e)]; i += 1; continue
    fixed.append((w, s, e)); i += 1

SCRIPT = ("تشتهي أكل بيت، بس ما عندك وقت تطبخ؟ لا تشيل هم، ماما فود تطبخ لك أكل بيتي طازج، بنفس الطعم اللي تحبه. "
          "عندنا منسف أردني بلحم الخروف والجميد، ومقلوبة بالدجاج والباذنجان، وقدرة باللحم والحمص، وكبسة دجاج بالمكسرات. "
          "وعندنا سلطات طازجة، سيزر وروكا بالجوز، وباستا بالروبيان، ووجبات رز بالدجاج المشوي واللحم بالمشروم. "
          "تطلب، ومندوبنا يشيل طلبك بالدبّاب أو بالسيارة، ويوصلك حار خلال ربع ساعة بس. "
          "والكبسة للشخص بـ28 ريال بس. "
          "ماما فود، مذاق بيتي شهي. اطلب الحين عبر الواتساب، 5118 4219").split()
assert len(SCRIPT) == len(fixed), (len(SCRIPT), len(fixed), [f[0] for f in fixed])
words = [{"w": sw, "s": round(s, 2), "e": round(e, 2), "heard": hw} for sw, (hw, s, e) in zip(SCRIPT, fixed)]
diff = [(x["heard"], x["w"]) for x in words if x["heard"] != x["w"].strip("،.؟")]
print("corrected:", diff)

# أسطر: نقسم عند الترقيم أول (عبارات)، والعبارة الطويلة تنقسم سطرين متوازنين (≤ 21 حرف)
MAXC = 21
def ln_len(ks): return sum(len(words[k]["w"]) for k in ks) + len(ks) - 1
phrases, cur = [], []
for k, x in enumerate(words):
    cur.append(k)
    if x["w"][-1] in "،.؟" or k == len(words) - 1:
        phrases.append(cur); cur = []
lines, line_end_sent = [], []
for ph in phrases:
    parts = [ph]
    while any(ln_len(p) > MAXC for p in parts):
        q = max(parts, key=ln_len); i = parts.index(q)
        best = min(range(1, len(q)), key=lambda c: max(ln_len(q[:c]), ln_len(q[c:])))
        parts[i:i + 1] = [q[:best], q[best:]]
    # عبارتين قصار ورا بعض بنفس الجملة → سطر واحد
    for p in parts:
        if lines and not line_end_sent[-1] and ln_len(lines[-1] + p) <= MAXC and words[lines[-1][-1]]["w"][-1] == "،" and len(lines[-1]) <= 2:
            lines[-1] = lines[-1] + p
        else:
            lines.append(p)
        line_end_sent_val = words[lines[-1][-1]]["w"][-1] in ".؟"
        if len(line_end_sent) < len(lines): line_end_sent.append(line_end_sent_val)
        else: line_end_sent[-1] = line_end_sent_val
groups, g = [], []
for li in range(len(lines)):
    g.append(li)
    if len(g) == 2 or line_end_sent[li]:
        groups.append(g); g = []
if g: groups.append(g)
json.dump({"words": [{k: v for k, v in x.items() if k != "heard"} for x in words],
           "lines": [[ln[0], ln[-1]] for ln in lines], "groups": groups}, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)
for gi, gg in enumerate(groups):
    print(gi, " / ".join(" ".join(words[k]["w"] for k in range(lines[l][0], lines[l][-1] + 1)) for l in gg))
