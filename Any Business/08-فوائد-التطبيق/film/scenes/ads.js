/* «تطلق إعلانك، وتعرف كل عميل من وين جاك.»
   كرت إنشاء إعلان (الهدف، الجمهور، الميزانية) ← «أطلق الإعلان» ← الإعلان ينطلق وموجات وصول تتسع،
   ثم قائمة العملاء الجدد كل واحد بمصدره (إعلان إنستغرام، واتساب، نموذج الموقع، خرائط قوقل) ← عمود المصدر ينضوي. */
MOTION.scene({
  id: 'ads',
  adPreview(X, ctx, x, y, w, h) {
    const P = ctx.P;
    X.save(); AB.rr(X, x, y, w, h, 20); X.clip();
    X.fillStyle = P.pink; X.fillRect(x, y, w, h);
    X.fillStyle = AB.a(P.maroon, .35); X.fillRect(x, y + h * .66, w, h);
    const s = w * .5, cx = x + w / 2, cy = y + h * .5;
    X.fillStyle = P.cream; X.fillRect(cx - s * .5, cy - s * .2, s, s * .75); X.fillStyle = P.maroon; X.fillRect(cx - s * .58, cy - s * .32, s * 1.16, s * .18); X.fillStyle = P.pink; X.fillRect(cx - s * .07, cy - s * .32, s * .14, s * .87);
    ctx.text(X, 'عرض الأسبوع', x + w - 18, y + 52, { family: 'display', weight: 800, size: 30, color: '#fff', align: 'right' });
    X.fillStyle = '#fff'; AB.rr(X, x + 16, y + h - 58, w - 32, 42, 10); X.fill();
    ctx.text(X, 'راسلنا', x + w / 2, y + h - 29, { family: 'body', weight: 700, size: 22, color: P.inkd });
    X.restore();
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, cursor, mix, tag } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .028 * AB.co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }   // دفعة كاميرا بطيئة
    const W = i => ctx.wordTime('l8', i).s, launch = W(1) + .02;
    // موجات الوصول (ورا الكروت)
    const kw = prog(t, launch + .1, launch + 1.6);
    if (kw > 0 && kw < 1) for (let j = 0; j < 4; j++) { const q = clamp(kw * 1.6 - j * .2); if (q <= 0 || q >= 1) continue; X.save(); X.strokeStyle = a(P.mint, .4 * (1 - q)); X.lineWidth = 4; X.beginPath(); X.arc(300, 780, 80 + 1100 * eo(q), 0, 7); X.stroke(); X.restore(); }
    /* ── كرت الإعلان ── */
    const kc = eo(prog(lt, 0, .5));
    X.save(); X.globalAlpha = kc; X.translate(0, (1 - kc) * 40);
    AB.card(X, 110, 560, 860, 450, { r: 34, fill: P.paper });
    ctx.text(X, 'إعلان جديد', 925, 628, { family: 'display', weight: 800, size: 38, color: P.inkd, align: 'right' });
    const rows = [['الهدف', 'رسائل واتساب'], ['الجمهور', 'الدوحة · 25–45'], ['الميزانية اليومية', '']];
    rows.forEach(([k, v], i) => {
      const y = 690 + i * 78;
      ctx.text(X, k, 925, y + 22, { family: 'body', weight: 500, size: 26, color: '#6B7F80', align: 'right' });
      if (v) ctx.text(X, v, 925, y + 58, { family: 'body', weight: 700, size: 30, color: P.inkd, align: 'right' });
    });
    // سلايدر الميزانية
    const ks = qio(prog(t, W(0) + .02, W(0) + .27)), sx = lerp(820, 640, ks);
    X.fillStyle = a(P.inkd, .12); AB.rr(X, 500, 855, 420, 10, 5); X.fill(); X.fillStyle = P.teal; AB.rr(X, sx, 855, 920 - sx, 10, 5); X.fill();
    X.fillStyle = '#fff'; X.strokeStyle = P.teal; X.lineWidth = 4; X.beginPath(); X.arc(sx, 860, 17, 0, 7); X.fill(); X.stroke();
    ctx.text(X, 'مثال توضيحي', 500, 628, { family: 'body', weight: 500, size: 22, color: '#8A9A9B', align: 'left' });
    X.restore();
    // زر الإطلاق
    const press = prog(t, launch - .08, launch + .06), live = eo(prog(t, launch + .1, launch + .4));
    X.save(); X.globalAlpha = kc; const bs = 1 - .04 * Math.sin(Math.PI * press); X.translate(710, 935); X.scale(bs, bs); X.translate(-710, -935);
    X.fillStyle = mix(P.teal, P.deep, live); AB.rr(X, 500, 895, 420, 80, 16); X.fill(); X.restore();
    if (live < .5) ctx.text(X, 'أطلق الإعلان', 710, 947, { family: 'display', weight: 800, size: 32, color: '#fff', alpha: kc * (1 - live * 2) });
    else { const pl = .5 + .5 * Math.sin(t * 9); X.fillStyle = a(P.mint, .5 + .5 * pl); X.beginPath(); X.arc(840, 935, 9, 0, 7); X.fill(); ctx.text(X, 'الإعلان شغّال', 690, 947, { family: 'display', weight: 800, size: 30, color: P.mint, alpha: (live - .5) * 2 }); }
    // معاينة الإعلان: تنطلق لفوق على «إعلانك»
    const kl = prog(t, launch + .05, launch + .55), fly = kl * kl * kl;
    const px = 150 + fly * 700, py = 600 - fly * 1100, ps = 1 + .25 * Math.sin(Math.PI * Math.min(kl * 2, 1)) * (1 - fly);
    if (kc > 0 && kl < 1) {
      X.save(); X.globalAlpha = kc; X.translate(px + 150, py + 187); X.rotate(fly * .5); X.scale(ps, ps);
      X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 30 + 50 * kl; X.shadowOffsetY = 14; X.fillStyle = P.pink; AB.rr(X, -150, -187, 300, 375, 20); X.fill(); X.shadowColor = 'transparent';
      this.adPreview(X, ctx, -150, -187, 300, 375); X.restore();
      if (kl > 0) { X.save(); const g = X.createLinearGradient(px + 150, py + 380, 300, 980); g.addColorStop(0, a(P.mint, .55 * (1 - kl))); g.addColorStop(1, a(P.mint, 0)); X.strokeStyle = g; X.lineWidth = 26 * (1 - kl); X.lineCap = 'round'; X.beginPath(); X.moveTo(300, 960); X.lineTo(px + 150, py + 300); X.stroke(); X.restore(); }
    }
    if (kl >= 1 || t > launch + .55) {   // مكان المعاينة صار «يوصل لـ…»
      const ku = eo(prog(t, launch + .5, launch + .9));
      X.save(); X.globalAlpha = ku; X.strokeStyle = a(P.teal, .3); X.setLineDash([10, 8]); X.lineWidth = 3; AB.rr(X, 150, 600, 300, 375, 20); X.stroke(); X.restore();
      icon(X, 'send', 300, 760, 90, ku, P.teal, 7);
      ctx.text(X, 'يوصل لجمهورك', 300, 880, { family: 'body', weight: 700, size: 28, color: P.teal, alpha: ku });
    }
    if (t < launch + .3) cursor(X, ctx.kf(t, [[ctx.scene.start, 980], [launch - .12, 760, 'cubicInOut']]), ctx.kf(t, [[ctx.scene.start, 1200], [launch - .12, 945, 'cubicInOut']]), prog(t, launch - .08, launch + .3), { ring: P.teal });
    /* ── العملاء الجدد بمصادرهم ── */
    const kL = eo(prog(t, W(2) - .2, W(2) + .3));
    if (kL > 0) {
      X.save(); X.globalAlpha = kL; X.translate(0, (1 - kL) * 70);
      AB.card(X, 110, 1050, 860, 470, { r: 34, fill: P.deep, shadowColor: 'rgba(0,0,0,.5)' });
      X.strokeStyle = a(P.cream, .1); X.lineWidth = 2; AB.rr(X, 110, 1050, 860, 470, 34); X.stroke();
      ctx.text(X, 'العملاء الجدد', 920, 1110, { family: 'display', weight: 800, size: 34, color: P.cream, align: 'right' });
      ctx.text(X, 'المصدر', 290, 1110, { family: 'body', weight: 700, size: 26, color: P.mut });
      X.restore();
      const people = [['أحمد', 'أ', 'إعلان إنستغرام', P.pink], ['مريم', 'م', 'واتساب', P.mint], ['خالد', 'خ', 'نموذج الموقع', P.sand], ['نورة', 'ن', 'خرائط قوقل', P.mint]];
      const hl = prog(t, W(5) - .05, W(7) + .5);
      people.forEach(([n, ini, src, col], i) => {
        const s0 = W(3) + i * .11, k = eo(prog(t, s0, s0 + .45)); if (k <= 0) return;
        const y = 1145 + i * 88;
        X.save(); X.globalAlpha = k; X.translate((1 - k) * 60, 0);
        X.fillStyle = a(P.cream, .06); AB.rr(X, 140, y, 800, 76, 14); X.fill();
        X.fillStyle = col; X.beginPath(); X.arc(890, y + 38, 26, 0, 7); X.fill();
        ctx.text(X, ini, 890, y + 49, { family: 'display', weight: 800, size: 26, color: P.navy });
        ctx.text(X, n, 846, y + 49, { family: 'body', weight: 700, size: 30, color: P.cream, align: 'right' });
        ctx.text(X, 'الآن', 690, y + 49, { family: 'body', weight: 500, size: 24, color: P.mut, align: 'right' });
        // وسم المصدر + لمعة تعدّي عليه على «من وين جاك»
        const g = clamp(1 - Math.abs(hl * 5 - 1 - i) * 1.4);
        tag(X, ctx, src, 290, y + 38, { align: 'center', size: 24, pad: 16, fill: mix(P.deep, col, .22 + .55 * g), color: g > .4 ? P.navy : col });
        X.restore();
      });
      // إطار حول عمود المصدر
      const kf = eo(prog(t, W(6), W(7) + .3));
      if (kf > 0) { X.save(); X.strokeStyle = a(P.mint, .85 * kf); X.lineWidth = 3.5; AB.rr(X, 150 - 10 * (1 - kf), 1080 - 10 * (1 - kf), 280 + 20 * (1 - kf), 432 + 20 * (1 - kf), 18); X.stroke(); X.restore(); }
    }
    head(X, ctx, t, 'تطلق إعلانك،', 540, 430, { size: 112, line: 'l8', from: 0, out: W(2) - .16 });
    head(X, ctx, t, 'وتعرف كل عميل من وين جاك.', 540, 395, { size: 86, line: 'l8', from: 2, maxWidth: 980 });
    X.restore();
  },
});
