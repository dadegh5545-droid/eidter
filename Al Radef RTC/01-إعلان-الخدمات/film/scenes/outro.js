/* l7 — «ابنِ بثقة. اطلب عرض سعرك الحين، اتصل علينا أو راسلنا واتساب.»
   الدوحة بالليل (معتّمة كحلي) + شبكة مخطط هندسي رفيعة؛ الشعار كبير بحلقة ذهبية ترتسم حوله ولمعة تمر عليه،
   الاسم بالعربي والإنجليزي وخط قياس، ثم «ابنِ بثقة»، و«اطلب عرض سعرك»، والرقم مع «اتصال · واتساب» لحظة ما ينقال «اتصل». */
const OUT = { ar: 'الرادف للتجارة والمقاولات', en: 'AL RADEF TRADING & CONTRACTING W.L.L', phone: '6626 7596' };
MOTION.scene({
  id: 'outro',
  setup(ctx) {
    this.bg = { t: -1, vid: 'night' };
    R.foot([this.bg], ctx.scene.start - .5, ctx.scene.end + .2);
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, a, prog, eo, qo, sio, lerp, W, H } = R, w = i => ctx.wordTime('l7', i);
    // الخلفية: الدوحة بالليل + تعتيم كحلي + شبكة المخطط
    R.fdraw(X, this.bg, t, [.5, .55, lerp(1.0, 1.08, sio(prog(lt, 0, ctx.scene.dur)))]);
    X.fillStyle = a(C.deep, .62); X.fillRect(0, 0, W, H);
    const kg = qo(prog(lt, 0, 1.2));
    if (kg > 0) {
      X.save(); X.globalAlpha = .1 * kg; X.fillStyle = C.goldL;
      for (let x = 60; x < W; x += 60) X.fillRect(x, 0, 1, H * kg);
      for (let y = 60; y < H; y += 60) X.fillRect(W - W * kg, y, W * kg, 1);
      X.restore();
    }
    const vg = X.createRadialGradient(540, 760, 80, 540, 760, 1100); vg.addColorStop(0, a(C.deep, 0)); vg.addColorStop(1, a(C.deep, .85));
    X.fillStyle = vg; X.fillRect(0, 0, W, H);
    // الشعار + حلقة ذهبية
    const kl = qo(prog(lt, .05, .75)), Rr = 196, cx = 540, cy = 560, sc = .93 + .07 * kl;
    if (kl > 0) {
      X.save(); X.globalAlpha = Math.min(1, kl * 1.4);
      X.translate(cx, cy); X.scale(sc, sc); X.translate(-cx, -cy);
      X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 50; X.shadowOffsetY = 18;
      X.drawImage(ctx.img('logo'), cx - Rr, cy - Rr, Rr * 2, Rr * 2);
      X.shadowColor = 'transparent';
      const sw = prog(lt, .8, 1.6);
      if (sw > 0 && sw < 1) {
        X.save(); X.beginPath(); X.arc(cx, cy, Rr * .97, 0, 6.283); X.clip();
        const sx = lerp(cx - Rr - 160, cx + Rr + 160, sw), sg = X.createLinearGradient(sx - 70, 0, sx + 70, 0);
        sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.45)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
        X.translate(sx, cy); X.transform(1, 0, -.4, 1, 0, 0); X.translate(-sx, -cy); X.fillStyle = sg; X.fillRect(sx - 90, cy - Rr - 40, 180, 2 * Rr + 80);
        X.restore();
      }
      X.restore();
      const kr = sio(prog(lt, .25, 1.3)), gr = X.createLinearGradient(cx - Rr, cy - Rr, cx + Rr, cy + Rr);
      gr.addColorStop(0, C.goldL); gr.addColorStop(.35, C.gold); gr.addColorStop(.7, C.goldD); gr.addColorStop(1, C.goldL);
      X.save(); X.strokeStyle = gr; X.lineWidth = 4; X.lineCap = 'round';
      X.beginPath(); X.arc(cx, cy, Rr + 26, -Math.PI / 2, -Math.PI / 2 - 6.283 * kr, true); X.stroke();
      X.strokeStyle = a(C.gold, .35); X.lineWidth = 2; X.beginPath(); X.arc(cx, cy, Rr + 42, -Math.PI / 2, -Math.PI / 2 + 6.283 * kr); X.stroke();
      X.restore();
    }
    // الاسم
    const k1 = qo(prog(lt, .45, .95)), k2 = qo(prog(lt, .65, 1.3));
    X.save(); X.beginPath(); X.rect(0, 840, W, 120); X.clip();
    if (k1 > 0) R.txt(X, OUT.ar, 540, 925 + (1 - k1) * 110, { weight: 800, size: 74, color: '#fff', shadow: { blur: 20, y: 4, color: 'rgba(0,0,0,.6)' } });
    X.restore();
    if (k2 > 0) R.txt(X, OUT.en, 540, 990, { weight: 500, size: 25, ls: lerp(12, 5, k2), color: C.gold, dir: 'ltr', alpha: k2 });
    R.dimLine(X, 790, 1036, 500, prog(lt, .8, 1.4));
    // «ابنِ بثقة»
    const s0 = w(0).s, k3 = eo(prog(t, s0 - .05, s0 + .35));
    X.save(); X.beginPath(); X.rect(0, 1080, W, 160); X.clip();
    if (k3 > 0) {   // الكسرة تحت نون «ابنِ» نرسمها بنفسنا: Changa يرسمها نقطة صغيرة ما تبين فتنقرأ «ابن»
      const o = { weight: 800, size: 116, color: '#fff', shadow: { blur: 28, y: 6, color: 'rgba(0,0,0,.6)' } }, y = 1200 + (1 - k3) * 130;
      const wa = R.measure(X, 'ابن', o), wb = R.measure(X, 'بثقة', o), sp = R.measure(X, ' ', o), tot = wa + sp + wb, xr = 540 + tot / 2;
      R.txt(X, 'ابن', xr, y, { ...o, align: 'right' }); R.txt(X, 'بثقة', xr - wa - sp, y, { ...o, align: 'right' });
      const nx = xr - wa + R.measure(X, 'ن', o) * .42, ny = y + 34;
      X.save(); X.fillStyle = '#fff'; X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 12; X.translate(nx, ny); X.rotate(-.42); X.fillRect(-19, -5.5, 38, 11); X.restore();
    }
    X.restore();
    // «اطلب عرض سعرك الحين»
    const s2 = w(2).s, k4 = qo(prog(t, s2 - .05, s2 + .4));
    if (k4 > 0) R.txt(X, 'اطلب عرض سعرك الحين', 540, 1290 + (1 - k4) * 26, { weight: 500, size: 48, color: C.goldL, alpha: k4, shadow: { blur: 14, y: 3, color: 'rgba(0,0,0,.6)' } });
    // الرقم + اتصال · واتساب
    const s6 = w(6).s, k5 = eo(prog(t, s6 - .1, s6 + .35)), k6 = qo(prog(t, w(9).s - .1, w(9).s + .4));
    if (k5 > 0) {
      X.save(); X.beginPath(); X.rect(0, 1340, W, 140); X.clip();
      R.txt(X, OUT.phone, 540, 1448 + (1 - k5) * 120, { weight: 700, size: 104, ls: 4, color: '#fff', dir: 'ltr', shadow: { blur: 24, y: 5, color: 'rgba(0,0,0,.6)' } });
      X.restore();
      X.save(); X.globalAlpha = k5; X.fillStyle = C.gold; X.fillRect(540 - 230 * k5, 1488, 460 * k5, 2); X.restore();
    }
    if (k6 > 0) R.txt(X, 'اتصال  ·  واتساب', 540, 1552 + (1 - k6) * 20, { weight: 600, size: 40, color: C.gold, alpha: k6 });
  }
});
