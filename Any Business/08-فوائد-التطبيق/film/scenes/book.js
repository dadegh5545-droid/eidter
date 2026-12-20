/* «يحجز من موقعك، وطلبه ما يضيع.»
   متصفح فيه صفحة حجز: الماوس يختار «5:30 م» ← «احجز الآن» ← «تم الحجز ✓».
   على «وطلبه» تذكرة الحجز تطلع من الصفحة وتطير لين لوحة الطلبات (جديد · قيد التنفيذ · جاهز) وتنزل بعمود «جديد»،
   وعلى «ما يضيع» تنختم «محفوظ». */
MOTION.scene({
  id: 'book',
  ticket(X, ctx, x, y, w, h, o = {}) {
    const P = ctx.P;
    X.save(); X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = o.blur ?? 26; X.shadowOffsetY = 10; X.fillStyle = '#FFFFFF'; AB.rr(X, x, y, w, h, 16); X.fill(); X.restore();
    X.fillStyle = P.mint; AB.rr(X, x + w - 10, y, 10, h, [0, 16, 16, 0]); X.fill();
    ctx.text(X, 'حجز · 5:30 م', x + w - 30, y + 46, { family: 'body', weight: 700, size: 28, color: P.inkd, align: 'right' });
    AB.tag(X, ctx, 'من الموقع', x + w - 30, y + h - 30, { size: 20, pad: 12 });
    if (o.stamp > 0) {
      X.save(); X.globalAlpha = o.stamp; X.translate(x + 50, y + h / 2); X.rotate(-.18); X.scale(1.4 - .4 * o.stamp, 1.4 - .4 * o.stamp);
      X.strokeStyle = P.teal; X.lineWidth = 4; AB.rr(X, -38, -26, 76, 52, 8); X.stroke(); AB.icon(X, 'check', 0, 0, 40, 1, P.teal, 5.5); X.restore();
    }
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, card, icon, cursor } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .028 * AB.co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }   // دفعة كاميرا بطيئة
    const w0 = ctx.wordTime('l6', 0).s, w3 = ctx.wordTime('l6', 3).s, w4 = ctx.wordTime('l6', 4).s;
    /* ── المتصفح ── */
    const kb = eo(prog(lt, 0, .55));
    X.save(); X.globalAlpha = kb; X.translate(0, (1 - kb) * 40);
    card(X, 110, 560, 860, 450, { r: 30, fill: P.paper });
    X.save(); AB.rr(X, 110, 560, 860, 450, 30); X.clip(); X.fillStyle = '#EDE7DC'; X.fillRect(110, 560, 860, 70); X.restore();
    ['#E86A6A', '#E8B86A', '#7CC48A'].forEach((c, i) => { X.fillStyle = c; X.beginPath(); X.arc(150 + i * 30, 595, 9, 0, 7); X.fill(); });
    X.fillStyle = '#FFFFFF'; AB.rr(X, 260, 576, 560, 40, 10); X.fill();
    ctx.text(X, 'موقعك', 540, 605, { family: 'body', weight: 600, size: 24, color: '#6B7F80' });
    ctx.text(X, 'حجز موعد', 915, 700, { family: 'display', weight: 800, size: 42, color: P.inkd, align: 'right' });
    ctx.text(X, 'اختر الوقت المناسب', 915, 746, { family: 'body', weight: 500, size: 28, color: '#6B7F80', align: 'right' });
    X.restore();
    // أوقات
    const pick = prog(t, w0 + .2, w0 + .32), times = ['4:00 م', '5:30 م', '7:00 م'];
    times.forEach((s, i) => {
      const x = 695 - i * 250, y = 778, sel = i === 1 ? pick : 0;
      X.save(); X.globalAlpha = kb;
      X.fillStyle = sel > 0 ? AB.mix('#FFFFFF', P.teal, sel) : '#FFFFFF'; AB.rr(X, x, y, 220, 76, 14); X.fill();
      X.strokeStyle = a(P.inkd, .14 * (1 - sel)); X.lineWidth = 2; AB.rr(X, x, y, 220, 76, 14); X.stroke(); X.restore();
      ctx.text(X, s, x + 110, y + 50, { family: 'body', weight: 700, size: 30, color: sel > .5 ? '#fff' : P.inkd, alpha: kb });
    });
    // زر الحجز
    const press = prog(t, w0 + .62, w0 + .74), done = eo(prog(t, w0 + .74, w0 + 1.0));
    X.save(); X.globalAlpha = kb; X.fillStyle = AB.mix(P.teal, P.mint, done); const bs = 1 - .03 * Math.sin(Math.PI * press);
    X.translate(540, 922); X.scale(bs, bs); X.translate(-540, -922); AB.rr(X, 150, 876, 780, 92, 18); X.fill(); X.restore();
    if (done < .5) ctx.text(X, 'احجز الآن', 540, 935, { family: 'display', weight: 800, size: 36, color: '#fff', alpha: kb * (1 - done * 2) });
    else { ctx.text(X, 'تم الحجز', 560, 935, { family: 'display', weight: 800, size: 36, color: P.navy, alpha: (done - .5) * 2 }); X.save(); X.globalAlpha = (done - .5) * 2; icon(X, 'check', 420, 922, 44, 1, P.navy, 6); X.restore(); }
    // الماوس
    const cx = ctx.kf(t, [[w0 - .15, 980], [w0 + .18, 560, 'cubicInOut'], [w0 + .42, 560], [w0 + .62, 600, 'cubicInOut'], [w3 - .1, 600], [w3 + .3, 1120, 'cubicIn']]);
    const cy = ctx.kf(t, [[w0 - .15, 1180], [w0 + .18, 826, 'cubicInOut'], [w0 + .42, 826], [w0 + .62, 930, 'cubicInOut'], [w3 - .1, 930], [w3 + .3, 1300, 'cubicIn']]);
    const clk = prog(t, w0 + .2, w0 + .55) > 0 && t < w0 + .55 ? prog(t, w0 + .2, w0 + .55) : prog(t, w0 + .62, w0 + .97);
    /* ── لوحة الطلبات ── */
    const kB = eo(prog(t, w3 - .35, w3 + .15));
    const BX = 110, BY = 1080, BW = 860, BH = 420, cols = ['جديد', 'قيد التنفيذ', 'جاهز'], colW = (BW - 60) / 3;
    if (kB > 0) {
      X.save(); X.globalAlpha = kB; X.translate(0, (1 - kB) * 60);
      card(X, BX, BY, BW, BH, { r: 30, fill: P.deep, shadowColor: 'rgba(0,0,0,.5)' });
      X.strokeStyle = a(P.cream, .1); X.lineWidth = 2; AB.rr(X, BX, BY, BW, BH, 30); X.stroke();
      ctx.text(X, 'الطلبات', BX + BW - 34, BY + 58, { family: 'display', weight: 800, size: 34, color: P.cream, align: 'right' });
      ctx.text(X, 'مثال توضيحي', BX + 34, BY + 56, { family: 'body', weight: 500, size: 22, color: P.mut, align: 'left' });
      cols.forEach((c, i) => {
        const x = BX + BW - 20 - (i + 1) * colW - i * 10;
        X.fillStyle = a(P.cream, .05); AB.rr(X, x, BY + 88, colW, BH - 108, 18); X.fill();
        const n = [2, 3, 2][i] + (i === 0 && t > w3 + .5 ? 1 : 0);
        ctx.text(X, c, x + colW - 22, BY + 130, { family: 'body', weight: 700, size: 26, color: P.cream, align: 'right' });
        ctx.text(X, String(n), x + 26, BY + 130, { family: 'num', weight: 800, size: 26, color: [P.mint, P.sand, P.pink][i], align: 'left', dir: 'ltr' });
        // كروت قديمة باهتة
        const shift = i === 0 ? 124 * eo(prog(t, w3 + .3, w3 + .6)) : 0;
        for (let j = 0; j < 2; j++) {
          const yy = BY + 156 + j * 124 + shift; if (yy + 108 > BY + BH - 10) continue;
          X.fillStyle = a(P.cream, .09); AB.rr(X, x + 12, yy, colW - 24, 108, 14); X.fill();
          X.fillStyle = a(P.cream, .22); AB.rr(X, x + colW - 160, yy + 30, 120, 14, 7); X.fill(); X.fillStyle = a(P.cream, .12); AB.rr(X, x + colW - 210, yy + 62, 170, 12, 6); X.fill();
        }
      });
      X.restore();
    }
    // التذكرة تطير من الزر للعمود
    const kT = prog(t, w3 - .05, w3 + .5);
    if (kT > 0) {
      const colX = BX + BW - 20 - colW, tw = lerp(420, colW - 24, qio(kT)), th = lerp(130, 108, qio(kT));
      const sx = 540 - 210, sy = 1010, ex = colX + 12, ey = BY + 156;
      const q = qio(kT), x = lerp(sx, ex, q), y = lerp(sy, ey, q) - Math.sin(Math.PI * q) * 160;
      X.save(); const rot = Math.sin(Math.PI * q) * -.08; X.translate(x + tw / 2, y + th / 2); X.rotate(rot); X.translate(-tw / 2, -th / 2);
      this.ticket(X, ctx, 0, 0, tw, th, { stamp: eo(prog(t, w4, w4 + .35)), blur: 26 + 30 * Math.sin(Math.PI * q) });
      X.restore();
      const kp = prog(t, w4, w4 + .7);
      if (kp > 0 && kp < 1) { X.save(); X.strokeStyle = a(P.mint, .8 * (1 - kp)); X.lineWidth = 4; AB.rr(X, ex - 10 * eo(kp), ey - 10 * eo(kp), tw + 20 * eo(kp), th + 20 * eo(kp), 18); X.stroke(); X.restore(); }
    }
    if (t < w3 + .35) cursor(X, cx, cy, clk, { ring: P.teal });
    head(X, ctx, t, 'يحجز من موقعك،', 540, 430, { size: 110, line: 'l6', from: 0, out: w3 - .16 });
    head(X, ctx, t, 'وطلبه ما يضيع.', 540, 430, { size: 110, line: 'l6', from: 3 });
    X.restore();
  },
});
