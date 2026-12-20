/* الفصل الثالث — «وفريق إني بزنس معك: يربط حساباتك، يسوي موقعك، ويصوّر لك.»
   ثلاث دوائر (أدوار الفريق) تطلع تحت العنوان، وكل وحدة على فعلها تطير لمكانها داخل شريط لون كامل (نداء لحقول الهوك):
   نعناعي «يربط حساباتك» (حلقتين تشبك) · رملي «يسوي موقعك» (صفحة تنبني) · وردي «ويصوّر لك» (فلاش الكاميرا). */
MOTION.scene({
  id: 'team',
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, kick, rr } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .028 * AB.co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }   // دفعة كاميرا بطيئة
    const W = i => ctx.wordTime('l10', i).s;
    const B = [
      { y: 600, c: P.mint, ink: P.navy, label: 'يربط حساباتك', role: 'ربط الحسابات', icon: 'link', v: 4 },
      { y: 935, c: P.sand, ink: P.teal, label: 'يسوي موقعك', role: 'المواقع', icon: 'web', v: 6 },
      { y: 1270, c: P.pink, ink: P.cream, label: 'ويصوّر لك', role: 'التصوير', icon: 'cam', v: 8 },
    ];
    B.forEach((b, i) => {
      const ts = W(b.v), kB = eo(prog(t, ts - .18, ts + .4));
      // مكان الانتظار: صف الدوائر الباقية ينزل خطوة خطوة لمكان الشريط الفاضي الجاي (سير ناقل)
      let ax0 = 750 - i * 210, ay0 = B[0].y + 150;
      for (let j = 0; j < i; j++) { const qj = qio(prog(t, W(B[j].v) - .22, W(B[j].v) + .3)); ax0 += qj * 105; ay0 += qj * (B[j + 1].y - B[j].y); }
      const ax1 = 250, ay1 = b.y + 150;                      // مكانها داخل الشريط
      // الشريط
      if (kB > 0) {
        X.save(); X.beginPath(); X.rect(0, b.y - 10, 1080, 320); X.clip();
        X.translate((1 - kB) * 980, 0);
        X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 50; X.shadowOffsetY = 20;
        X.fillStyle = b.c; rr(X, 110, b.y, 860, 300, 30); X.fill(); X.restore();
        head(X, ctx, t, b.label, 905, b.y + 178, { size: 76, times: [ts, ctx.wordTime('l10', b.v + 1).s], color: b.ink, align: 'right', dur: .5 });
      }
      // الدائرة: تطلع تحت العنوان، ثم تطير لمكانها بالشريط
      const kA = eo(prog(t, W(1) + i * .1, W(1) + .5 + i * .1));
      if (kA <= 0) return;
      const kF = qio(prog(t, ts - .22, ts + .3));
      const x = lerp(ax0, ax1, kF), y = lerp(ay0, ay1, kF) - Math.sin(Math.PI * kF) * 40, r = lerp(84, 104, kF) * kA;
      X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 30; X.shadowOffsetY = 12;
      X.fillStyle = P.deep; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.restore();
      X.save(); X.strokeStyle = a(b.c, .9); X.lineWidth = 4; X.beginPath(); X.arc(x, y, r + 6 * kA, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * kA); X.stroke(); X.restore();
      const is = r * 1.05;
      if (b.icon === 'link') {
        const kc = eo(prog(t, W(5) - .1, W(5) + .35)), gap = (1 - kc) * is * .32;
        X.save(); X.translate(-gap, 0); icon(X, 'link', x, y, is, 1, b.c, is * .085); X.restore();
        // الحلقة الثانية مرسومة منفصلة عشان تتحرك
        X.save(); X.beginPath(); X.rect(x, y - is, is, is * 2); X.clip(); X.translate(gap * 2, 0); icon(X, 'link', x, y, is, 1, b.c, is * .085); X.restore();
        if (kc > 0 && kc < 1) { X.save(); X.fillStyle = a('#FFFFFF', .9 * (1 - kc)); X.beginPath(); X.arc(x, y, 30 * eo(kc) + 4, 0, 7); X.fill(); X.restore(); }
      } else if (b.icon === 'web') {
        const kw = prog(t, W(7) - .15, W(7) + .6);
        icon(X, 'web', x, y, is, kF > .5 ? clamp(kw * 1.5) : 1, b.c, is * .085);
      } else {
        icon(X, 'cam', x, y, is, 1, b.c, is * .085);
      }
      // اسم الدور تحت الدائرة (قبل ما تطير)
      if (kF < 1) ctx.text(X, b.role, ax0, ay0 + 136, { family: 'body', weight: 700, size: 30, color: P.cream, alpha: kA * clamp(1 - kF * 3) });
    });
    // فلاش الكاميرا على «لك»
    const kfl = prog(t, W(9) - .05, W(9) + .35);
    if (kfl > 0 && kfl < 1) { X.save(); X.fillStyle = a('#FFFFFF', .85 * Math.pow(1 - kfl, 2)); rr(X, 110, 1270, 860, 300, 30); X.fill(); X.restore(); }
    head(X, ctx, t, 'وفريق إني بزنس معك', 540, 430, { size: 86, line: 'l10', from: 0, maxWidth: 1060 });
    kick(X, ctx, t, 'خدمات يسويها فريقنا لك', 540, 510, W(3) + .1, { size: 32, color: P.mut, out: W(4) - .2 });
    // السكتة قبل الختام: كل شي يطفى لليل
    const kd = AB.co(prog(t, ctx.scene.end - .22, ctx.scene.end)); if (kd > 0) { X.fillStyle = a(P.night, kd); X.fillRect(0, 0, 1080, 1920); }
    X.restore();
  },
});
