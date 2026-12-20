/* 3 · الختام — OneQ (l7) «وَن كيو.. ابدأ أقوى نسخة منك.»
   شعار OneQ الكامل (مع «ناديك. مدربك. بلمسة واحدة.») + «ابدأ أقوى نسخة منك» (شاشة الترحيب) كلمة كلمة + DOHA · QATAR. */
(() => {
  MOTION.scene({
    id: 'end',
    setup(ctx) { const M = document.createElement('canvas').getContext('2d'); this.h = ctx.text.layout(M, 'ابدأ أقوى نسخة منك', { family: 'display', weight: 700, size: 92 }); },
    draw(t, lt, ctx) {
      const { X, P, at } = ctx; const W = (i) => ctx.wordTime('l7', i);
      X.fillStyle = P.bg; X.fillRect(0, 0, 1080, 1920); window.OQ.hatch(X, P, 0.05);
      const g = X.createRadialGradient(540, 760, 30, 540, 760, 700); g.addColorStop(0, 'rgba(201,162,126,0.22)'); g.addColorStop(1, 'rgba(201,162,126,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
      const im = ctx.img('logo'), w = 760, h = w * im.height / im.width, k = at(t, W(0).s - 0.15, W(0).s + 0.45, 'expoOut');
      X.save(); X.globalAlpha = Math.min(1, k * 1.3); X.translate(540, 700); const s = 0.9 + 0.1 * k; X.scale(s, s); X.drawImage(im, -w / 2, -h / 2 + (1 - k) * 40, w, h); X.restore();
      ctx.text.drawLayout(X, this.h, 540, 1130, { perWord: (i) => { const ww = W(2 + i), kk = at(t, ww.s - 0.07, ww.s + 0.26, 'expoOut');
        return { clipUp: 1, dy: (1 - kk) * 80, alpha: kk > 0.001 ? 1 : 0, color: i === 1 ? P.acc : P.ink }; } });
      const kd = at(t, W(-1).e, W(-1).e + 0.5);
      if (kd > 0) ctx.text(X, 'DOHA · QATAR', 540, 1290, { family: 'num', weight: 600, size: 32, color: P.mut, dir: 'ltr', alpha: kd });
    },
  });
})();
