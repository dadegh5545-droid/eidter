/* l7 + l8 — «بس سوّ طلبك، ويوصلك. كمارا للتجارة.»
   الشعار كبير بحلقة ذهبية معدنية ترتسم حوله ولمعة تمر عليه، فوق خريطة باهتة؛ ثم الاسم بالعربي (Alexandria)
   والإنجليزي الموسّع (Archivo) بتباعد يضيق، وخط أحمر، ودول المصدر. */
MOTION.scene({
  id: 'outro',
  draw(t, lt, ctx) {
    const { X } = ctx, { prog, eo, qo, sio, a, C, F, lerp } = K, w = (l, i) => ctx.wordTime(l, i);
    const g0 = X.createLinearGradient(0, 0, 0, K.H); g0.addColorStop(0, '#0a1a44'); g0.addColorStop(1, '#040b22');
    X.fillStyle = g0; X.fillRect(0, 0, K.W, K.H);
    K.map2D(X, { lon: lerp(26, 20, sio(prog(lt, 0, ctx.scene.dur))), lat: 12, s: 10.5 }, { alpha: .3, hi: { TCD: .7, SEN: .7, BEN: .7 } });
    const vg = X.createRadialGradient(540, 700, 60, 540, 700, 980); vg.addColorStop(0, a(C.deep, .25)); vg.addColorStop(1, a(C.deep, .95));
    X.fillStyle = vg; X.fillRect(0, 0, K.W, K.H);
    // الشعار
    const kl = qo(prog(lt, .02, .7)), R = 168, cx = 540, cy = 640, sc = .9 + .1 * kl;
    if (kl > 0) {
      X.save(); X.globalAlpha = Math.min(1, kl * 1.5); X.translate(cx, cy); X.scale(sc, sc); X.translate(-cx, -cy);
      X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 50; X.shadowOffsetY = 18;
      X.fillStyle = '#fff'; X.beginPath(); X.arc(cx, cy, R + 4, 0, 6.283); X.fill(); X.shadowColor = 'transparent';
      X.save(); X.beginPath(); X.arc(cx, cy, R, 0, 6.283); X.clip(); K.cover(X, ctx.img('logo'), cx - R * 1.08, cy - R * 1.08, R * 2.16, R * 2.16);
      const sw = prog(lt, .75, 1.55);
      if (sw > 0 && sw < 1) { const sx = lerp(cx - R - 140, cx + R + 140, sw), sg = X.createLinearGradient(sx - 70, 0, sx + 70, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.55)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); X.save(); X.translate(sx, cy); X.transform(1, 0, -.4, 1, 0, 0); X.translate(-sx, -cy); X.fillStyle = sg; X.fillRect(sx - 90, cy - R - 40, 180, 2 * R + 80); X.restore(); }
      X.restore();
      const kr = sio(prog(lt, .2, 1.25)), gr = X.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      gr.addColorStop(0, C.goldL); gr.addColorStop(.35, C.gold); gr.addColorStop(.7, C.goldD); gr.addColorStop(1, C.goldL);
      X.strokeStyle = gr; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.arc(cx, cy, R + 20, -Math.PI / 2, -Math.PI / 2 - 6.283 * kr, true); X.stroke();
      X.strokeStyle = a(C.gold, .35); X.lineWidth = 2; X.beginPath(); X.arc(cx, cy, R + 36, -Math.PI / 2, -Math.PI / 2 + 6.283 * kr); X.stroke();
      X.restore();
    }
    // الاسم
    const n0 = w('l8', 0).s, n1 = w('l8', 1).s;
    const k1 = qo(prog(t, n0 - .06, n0 + .4)), k2 = qo(prog(t, n1 - .06, n1 + .6)), k3 = eo(prog(t, n1 + .1, n1 + .7));
    X.save(); X.beginPath(); X.rect(0, 860, K.W, 158); X.clip();
    if (k1 > 0) K.txt(X, 'كمارا للتجارة', 540, 990 + (1 - k1) * 150, { family: F.title, weight: 800, size: 104, color: '#fff' });
    X.restore();
    if (k2 > 0) K.txt(X, 'KAMARA TRADING', 540, 1060, { family: F.en, weight: 600, size: 32, stretch: 'expanded', ls: lerp(30, 13, k2), color: C.gold, dir: 'ltr', alpha: k2 });
    X.fillStyle = C.red; X.fillRect(540 - 110 * k3, 1094, 220 * k3, 5);
    const k4 = qo(prog(t, w('l8', 1).e + .15, w('l8', 1).e + .65));
    if (k4 > 0) K.txt(X, 'تشاد  ·  السنغال  ·  بنين', 540, 1182 + (1 - k4) * 24, { family: F.body, weight: 500, size: 42, color: C.mut, alpha: k4 });
  }
});
