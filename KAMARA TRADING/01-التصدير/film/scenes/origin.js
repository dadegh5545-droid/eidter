/* l4 — «نصدّر من تشاد والسنغال وبنين، ومعنا شراكات كثيرة هناك» — الخريطة 3D (لقطة العمق الوحيدة بالفيلم).
   الكاميرا تنزل من فوق أفريقيا وتميل على غرب ووسط القارة، وكل دولة ترتفع ذهبية لحظة ما تنقال،
   وبعدها أقواس قصيرة لنقاط الشركاء. */
MOTION.scene({
  id: 'origin',
  setup(ctx) {
    this.M = K.map3D(ctx);
    const P = K.PT, r = ctx.rng('net');
    const spots = { TCD: [[-4, -4], [4.5, 3.5], [-4.5, 3], [3.5, -5.5], [.5, 6], [-6, -1]], SEN: [[-1.4, .9], [1.4, -1.1], [.3, 1.7], [-1.5, -1.3]], BEN: [[-.7, 2.3], [.7, -1.6], [.8, 3.2], [-.6, .2]] };
    this.net = [];
    Object.entries(spots).forEach(([id, arr], ci) => arr.forEach((d, j) => { const c = P[id]; this.net.push({ p: this.M.partner(c, [c[0] + d[0], c[1] + d[1]]), d: ci * .14 + j * .06 + r() * .06 }); }));
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { prog, sio, lerp, eo, eio } = K, w = i => ctx.wordTime('l4', i), M = this.M;
    const t0 = ctx.scene.start, tc = w(2).s + .2;
    const k = eio(prog(t, t0 - .05, tc)), k2 = prog(t, tc, ctx.scene.end + .3);
    M.cam(lerp(15, 2.0, k), lerp(4, 7, k), lerp(270, 172, k) - 10 * k2, lerp(4, 38, k), lerp(0, -4, k) + 4 * k2);
    const hk = i => eo(prog(t, w(i).s - .05, w(i).s + .55));
    M.raise('TCD', hk(2)); M.raise('SEN', hk(3)); M.raise('BEN', hk(4));
    const n0 = w(5).s, n1 = w(7).e;
    this.net.forEach(nd => { const s = lerp(n0, n1, nd.d); nd.p.set(prog(t, s - .05, s + .45)); });
    K.mapUnder(X); M.st.draw(X); K.mapOver(X);
    [['TCD', 'تشاد', 2], ['SEN', 'السنغال', 3], ['BEN', 'بنين', 4]].forEach(([id, ar, i]) => {
      const p = M.project(...K.PT[id], M.topZ(id) + .4);
      K.mapLabel(X, p, ar, K.EN[id], hk(i), { lead: 72 });
    });
  }
});
