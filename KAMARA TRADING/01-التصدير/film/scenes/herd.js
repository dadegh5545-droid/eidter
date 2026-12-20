/* l1 + l2 — لقطات فيديو حقيقية ملء الشاشة:
   قطيع بقر يمشي في الغبار (الهوك) ← ميناء رمادي («تتعب في الاستيراد») ← رافعات ميناء ملوّنة («كمارا تصدّر لك»)
   ← ثور زيبو (البقر) ← غنم (الغنم) ← سوق جمال (الجمال، حيّة) ← ذبيحة خروف (مذبوحة) ← لحم جاهز (وجاهزة).
   الهوك → الميناء → الرافعات: ويب بموشن بلير. البهائم واللحم: قطع نظيف على الكلمة. */
MOTION.scene({
  id: 'herd',
  setup(ctx) {
    const w = (l, i) => ctx.wordTime(l, i).s - .04;
    this.shots = [
      { t: -1, vid: 'hook', f0: [.5, .55, 1.0], f1: [.5, .55, 1.07], kick: .12 },
      { t: w('l1', 5), vid: 'port', tr: 'whip', f0: [.5, .5, 1.0], f1: [.5, .5, 1.06] },
      { t: w('l2', 0), vid: 'cranes', tr: 'whip', f0: [.5, .5, 1.0], f1: [.55, .5, 1.07] },
      { t: w('l2', 4), vid: 'bull', f0: [.5, .55, 1.0], f1: [.5, .55, 1.04], tag: { ar: 'البقر', en: 'CATTLE' } },
      { t: w('l2', 5), vid: 'sheep', f0: [.5, .6, 1.0], f1: [.5, .6, 1.04], tag: { ar: 'الغنم', en: 'SHEEP' } },
      { t: w('l2', 6), vid: 'camels', f0: [.5, .4, 1.1], f1: [.5, .42, 1.16], tag: { ar: 'الجمال', en: 'CAMELS' } },
      { t: w('l2', 9), vid: 'carcass', f0: [.5, .5, 1.0], f1: [.5, .5, 1.05] },
      { t: w('l2', 10), vid: 'meat', f0: [.5, .5, 1.0], f1: [.5, .5, 1.05] },
    ];
    K.foot(this.shots, ctx.scene.start, ctx.scene.end);
    this.blur = K.fblurWins(this.shots, ctx.scene.start);
  },
  draw(t, lt, ctx) { K.fseq(ctx.X, ctx, t, this.shots, ctx.scene.end); }
});
