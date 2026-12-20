/* l3 — «وعندنا بعد الفحم، والصمغ العربي، والكركديه»: ملء الشاشة، قطع نظيف لحظة ما ينقال كل منتج.
   الفحم والكركديه فيديو (Pexels)، والصمغ العربي صورة ويكيميديا 4K تتحرك عليها الكاميرا (ما فيه فيديو حقيقي له) — نسبها مكتوب صغير. */
MOTION.scene({
  id: 'crops',
  setup(ctx) {
    const w = i => ctx.wordTime('l3', i).s - .04;
    this.shots = [
      { t: -1, vid: 'charcoal', f0: [.5, .5, 1.0], f1: [.5, .55, 1.08], tag: { ar: 'الفحم', en: 'CHARCOAL' }, tagDelay: Math.max(.12, w(2) - ctx.scene.start) },
      { t: w(3), img: 'gum_v', f0: [.5, .6, 1.0], f1: [.5, .64, 1.1], tag: { ar: 'الصمغ العربي', en: 'GUM ARABIC', size: 96 }, cr: 'Gum arabic · Tarig A. Eltom · CC BY 3.0' },
      { t: w(5), img: 'hib_v', f0: [.5, .52, 1.0], f1: [.47, .47, 1.09], tag: { ar: 'الكركديه', en: 'HIBISCUS' } },   // كركديه ناشف بكيس (Pexels 33501331) + وقفة 0.6 ث بعد الكلمة
    ];
    K.foot(this.shots, ctx.scene.start, ctx.scene.end);
  },
  draw(t, lt, ctx) {
    const r = K.fseq(ctx.X, ctx, t, this.shots, ctx.scene.end);
    K.credit(ctx.X, this.shots[r.i].cr, 1, ctx.project.capStyle === 'big' ? 1415 : 0);   // الكابشن الكبير ياخذ مكانه القديم → تحت الكابشن
  }
});
