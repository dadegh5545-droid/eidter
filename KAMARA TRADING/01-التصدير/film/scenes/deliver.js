/* l6 — «تبي تستلم في ميناء السعودية؟ ولا ميناء الدوحة؟ ولا من مخزننا؟ ولا من تشاد والسنغال وبنين؟»
   الخريطة 3D (نفس لقطة العمق): الكاميرا تسحب شرق، وقوس شحن مضيء من تشاد لميناء جدة ثم للدوحة، ودبابيس حمراء تطلع.
   «مخزننا» = لقطة فيديو لمخزن (ملء الشاشة) تدخل بانتقال «ويب» فوق الخريطة. ووراها ترجع الكاميرا لأفريقيا،
   فلما تطلع الصورة تبان دول المصدر، وكل دولة ينزل عليها دبوس استلام لحظة ما تنقال. */
const DW = { sau: 4, doh: 7, store: 8, back: 11, tcd: 13, sen: 14, ben: 15 };
MOTION.scene({
  id: 'deliver',
  setup(ctx) {
    const M = this.M = K.map3D(ctx), P = K.PT;
    this.arcA = M.arc(P.TCD, P.JED, 6.5);
    this.arcB = M.arc(P.TCD, P.DOH, 11);
    this.pJ = M.pin(P.JED); this.pD = M.pin(P.DOH);
    this.pO = K.ORIG.map(id => M.pin(P[id], { h: 2.6 }));
    const w = i => ctx.wordTime('l6', i).s - .04, s0 = ctx.scene.start;
    this.blur = [[w(DW.store) - s0 - .02, w(DW.store) - s0 + .28], [w(DW.back) - s0 - .02, w(DW.back) - s0 + .28]];
    this.tagS = { ar: 'مخزننا', en: 'OUR WAREHOUSE' };
    this.store = { t: w(DW.store), vid: 'store', tag: this.tagS };
    K.foot([this.store, { t: w(DW.back) + .34 }], s0, ctx.scene.end);
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { prog, sio, lerp, eo, eio, qo } = K, w = i => ctx.wordTime('l6', i), M = this.M, P = K.PT;
    const t0 = ctx.scene.start;
    const k1 = eio(prog(t, t0 - .05, w(DW.sau).s + .15)), k2 = sio(prog(t, w(DW.sau).s, w(DW.doh).e)), k3 = eio(prog(t, w(DW.store).s + .35, w(DW.back).s - .05)), k4 = prog(t, w(DW.back).s, ctx.scene.end + .3);
    let c = [lerp(10, 30, k1), lerp(12.5, 18, k1), lerp(150, 178, k1), lerp(34, 38, k1), lerp(-4, 4, k1)];
    c = [lerp(c[0], 33, k2), lerp(c[1], 19.5, k2), lerp(c[2], 172, k2), lerp(c[3], 40, k2), lerp(c[4], 7, k2)];
    c = [lerp(c[0], 2.0, k3), lerp(c[1], 7, k3), lerp(c[2], 172, k3) - 10 * k4, lerp(c[3], 38, k3), lerp(c[4], -4, k3) + 4 * k4];
    M.cam(...c);
    K.ORIG.forEach(id => M.raise(id, 1));
    const east = 1 - prog(t, w(DW.store).s + .3, w(DW.store).s + .45);
    this.arcA.set(prog(t, w(1).s - .1, w(DW.sau).s + .25), east);
    this.arcB.set(prog(t, w(5).s - .1, w(DW.doh).s + .3), east);
    const kJ = eo(prog(t, w(DW.sau).s - .02, w(DW.sau).s + .5)), kD = eo(prog(t, w(DW.doh).s - .02, w(DW.doh).s + .5));
    this.pJ.set(east > 0 ? kJ : 0, t); this.pD.set(east > 0 ? kD : 0, t);
    const ok = K.ORIG.map((id, i) => eo(prog(t, w(DW[['tcd', 'sen', 'ben'][i]]).s - .02, w(DW[['tcd', 'sen', 'ben'][i]]).s + .5)));
    this.pO.forEach((p, i) => p.set(ok[i], t + i * .3, M.topZ(K.ORIG[i])));
    K.mapUnder(X); M.st.draw(X); K.mapOver(X);
    if (east > 0) {
      X.save(); X.globalAlpha = east;
      K.mapLabel(X, M.project(...P.JED, this.pJ.top() + .2), 'السعودية', K.EN.JED, kJ, { lead: 34 });
      K.mapLabel(X, M.project(...P.DOH, this.pD.top() + .2), 'الدوحة', K.EN.DOH, kD, { lead: 34 });
      K.mapLabel(X, M.project(...P.TCD, M.topZ('TCD') + .4), 'تشاد', K.EN.TCD, 1, { lead: 54, size: 38 });
      X.restore();
    } else {
      [['TCD', 'تشاد'], ['SEN', 'السنغال'], ['BEN', 'بنين']].forEach(([id, ar], i) => {
        K.mapLabel(X, M.project(...P[id], this.pO[i].top(M.topZ(id)) + .2), ar, K.EN[id], ok[i], { lead: 34 });
      });
    }
    // «ولا من مخزننا؟» — لقطة المخزن تدخل من اليسار، وتطلع يمين عند «ولا من تشاد»
    const s0 = w(DW.store).s - .04, s1 = w(DW.back).s - .04;
    const rin = eo(prog(t, s0, s0 + .34)), rout = eo(prog(t, s1, s1 + .34));
    if (rin > 0 && rout < 1) {
      const kz = sio(prog(t, s0, s1 + .3)), f = [.5, .5, lerp(1.0, 1.08, kz)], dx = -(1 - rin) * K.W + rout * K.W * .55, al = 1 - rout * .9;
      K.fdraw(X, ctx, this.store, t, f, dx, al);
      X.save(); X.globalAlpha = al; X.translate(dx, 0); K.scrim(X); X.restore();
      K.ftag(X, this.store, prog(t, s0 + .12, s0 + .67), dx);
    }
  }
});
