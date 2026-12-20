/* 3 · الختام — «كراج العروج.. سيارتك بأيدي خبراء»
   يفتح من الأحمر (تكملة الزوم)، الشعار ينختم ويعبره ضو، الاسم والشعار اللفظي مع صوتهم،
   زر الحجز (اتصال أو واتساب ‎+974 7083 8010) والعنوان والموقع — كلها من facts.md. */
(() => {
  const rr = (Y, x, y, w, h, r) => { Y.beginPath(); Y.moveTo(x + r, y); Y.arcTo(x + w, y, x + w, y + h, r); Y.arcTo(x + w, y + h, x, y + h, r); Y.arcTo(x, y + h, x, y, r); Y.arcTo(x, y, x + w, y, r); Y.closePath(); };
  MOTION.scene({
    id: 'end',
    setup(ctx) {
      const X = document.createElement('canvas').getContext('2d');   // ctx.X ما يكون جاهز بالـsetup
      this.name = ctx.text.layout(X, 'كراج العروج', { family: 'display', weight: 900, size: 108 });
      this.slogan = ctx.text.layout(X, 'سيارتك بأيدي خبراء', { family: 'display', weight: 800, size: 74 });
      this.lc = document.createElement('canvas'); this.lc.width = 840; this.lc.height = 888;   // الشعار + الضو المقنّع فيه
    },
    draw(t, lt, ctx) {
      const { X, P, at } = ctx;
      const W = (i) => ctx.wordTime('l9', i);
      X.fillStyle = P.bg; X.fillRect(0, 0, 1080, 1920);
      const g = X.createRadialGradient(540, 600, 20, 540, 640, 820);
      g.addColorStop(0, 'rgba(176,20,27,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
      // خطّين سرعة حمر يمرّون ورا الشعار
      for (let i = 0; i < 2; i++) { const k = at(lt, 0.15 + i * 0.08, 0.75 + i * 0.08, 'expoOut'); X.save(); X.globalAlpha = 0.5 - i * 0.2; X.fillStyle = P.acc; X.fillRect(1080 - 1080 * k, 590 + i * 22, 1080 * k * 0.9, 8 - i * 3); X.restore(); }

      // الشعار: ختم (1.3 ← 1) ثم ضو يعبره
      const s = W(0).s, k = at(t, s - 0.12, s + 0.38, 'expoOut');
      if (k > 0) {
        const img = ctx.img('logo'), lw = 420, lh = lw * img.height / img.width;
        const c = this.lc, Y = c.getContext('2d'); Y.clearRect(0, 0, c.width, c.height);
        Y.drawImage(img, 0, 0, c.width, c.height);
        const sh = at(t, s + 0.6, s + 1.3, 'cubicInOut');
        if (sh > 0 && sh < 1) { Y.save(); Y.globalCompositeOperation = 'source-atop'; const x = -300 + (c.width + 600) * sh;
          const gr = Y.createLinearGradient(x - 160, 0, x + 160, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
          Y.fillStyle = gr; Y.translate(0, 0); Y.fillRect(0, 0, c.width, c.height); Y.restore(); }
        const sc = 1.3 - 0.3 * k;
        X.save(); X.globalAlpha = Math.min(1, k * 1.4); X.translate(540, 560); X.scale(sc, sc); X.drawImage(c, -lw / 2, -lh / 2, lw, lh); X.restore();
      }
      // الاسم والشعار اللفظي مع صوتهم
      const words = (L, y, from, red) => ctx.text.drawLayout(X, L, 540, y, { perWord: (i) => {
        const w = W(from + i), kk = at(t, w.s - 0.08, w.s + 0.26, 'expoOut');
        return { clipUp: 1, dy: (1 - kk) * 90, alpha: kk > 0 ? 1 : 0, color: red.includes(i) ? P.acc : P.ink };
      } });
      words(this.name, 905, 0, [1]);
      words(this.slogan, 1015, 2, [2]);

      // زر الحجز
      const cs = W(1).e + 0.15, kc = at(t, cs, cs + 0.45, 'expoOut');
      if (kc > 0) {
        X.save(); X.globalAlpha = kc; X.translate(530, 1205 + (1 - kc) * 40); const sc = 0.95 + 0.05 * kc; X.scale(sc, sc);
        X.fillStyle = P.acc; rr(X, -420, -82, 840, 164, 40); X.fill();
        X.fillStyle = '#fff'; X.beginPath(); X.arc(330, 0, 52, 0, 6.283); X.fill();
        X.fillStyle = P.acc; X.beginPath(); X.ellipse(330, -4, 28, 23, 0, 0, 6.283); X.fill(); X.beginPath(); X.moveTo(313, 12); X.lineTo(305, 30); X.lineTo(330, 16); X.fill();
        X.fillStyle = '#fff'; X.beginPath(); X.arc(330, -4, 9, 0, 6.283); X.fill();
        ctx.text(X, 'للحجز: اتصال أو واتساب', 250, -22, { family: 'display', weight: 700, size: 40, color: '#fff', align: 'right' });
        ctx.text(X, '+974 7083 8010', 250, 50, { family: 'num', weight: 800, size: 64, color: '#fff', align: 'right', dir: 'ltr' });
        X.restore();
      }
      // العنوان والموقع
      const ka = at(t, cs + 0.35, cs + 0.8, 'expoOut');
      if (ka > 0) {
        X.save(); X.globalAlpha = ka;
        X.fillStyle = P.acc; X.beginPath(); X.arc(912, 1352, 15, Math.PI, 0); X.lineTo(912, 1384); X.closePath(); X.fill();
        X.fillStyle = P.bg; X.beginPath(); X.arc(912, 1352, 6, 0, 6.283); X.fill();
        ctx.text(X, 'المنطقة الصناعية – شارع 16 – مقابل سفاري هايبرماركت', 885, 1372, { family: 'display', weight: 600, size: 34, color: P.ink, align: 'right', maxWidth: 780 });
        ctx.text(X, 'aluroojgarage.com', 540, 1448, { family: 'num', weight: 600, size: 34, color: P.mut, dir: 'ltr' });
        X.restore();
      }
      // يفتح من الأحمر
      const io = at(lt, 0, 0.5, 'expoOut');
      if (io < 1) { X.save(); X.fillStyle = P.acc; X.beginPath(); X.rect(0, 0, 1080, 1920); X.moveTo(540 + 1300 * io, 960); X.arc(540, 960, 1300 * io, 0, 6.283); X.fill('evenodd'); X.restore(); }
    },
  });
})();
