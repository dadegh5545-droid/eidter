/* 1 · الهوك — «سيارتك تبي صيانة؟»
   لمبة المكينة ترتسم بالحبر وتولّع (ترمش مثل لمبة الطبلون)، والكلمات تطلع مع صوتها،
   وبالأخير الكاميرا تدخل اللمبة الحمرا لين تصير الشاشة كلها حمرا (23 زوم داخل النقطة) ← مشهد الجوال يفتح منها. */
(() => {
  // شكل لمبة المكينة (صندوق 0..100) — مرسوم من الصفر
  const ENG = [[10, 42], [18, 42], [18, 34], [30, 34], [30, 27], [42, 27], [42, 22], [58, 22], [58, 27], [67, 27], [67, 34], [76, 34], [82, 40],
    [90, 40], [90, 31], [97, 31], [97, 64], [90, 64], [90, 55], [82, 55], [76, 66], [30, 66], [24, 60], [18, 60], [18, 51], [10, 51], [10, 42]];
  const IC = [540, 690], SC = 5.0;
  const PTS = ENG.map(([x, y]) => [IC[0] + (x - 53.5) * SC, IC[1] + (y - 44) * SC]);
  const LIGHT = [IC[0] + (54 - 53.5) * SC, IC[1] + (46 - 44) * SC];   // نقطة الدخول: قلب اللمبة

  MOTION.scene({
    id: 'hook',
    setup(ctx) {
      const X = document.createElement('canvas').getContext('2d');   // ctx.X ما يكون جاهز بالـsetup
      let L = ctx.text.layout(X, 'سيارتك تبي صيانة؟', { family: 'display', weight: 900, size: 128 });
      if (L.width > 900) L = ctx.text.layout(X, 'سيارتك تبي صيانة؟', { family: 'display', weight: 900, size: Math.floor(128 * 900 / L.width) });
      this.L = L;
    },
    draw(t, lt, ctx) {
      const { X, P, at, FX } = ctx;
      const on0 = 0.72;   // اللمبة تولّع
      const frame = (Y) => {
        const g = Y.createRadialGradient(540, 760, 40, 540, 900, 1150);
        g.addColorStop(0, '#2A0C0E'); g.addColorStop(1, P.bg);
        Y.fillStyle = g; Y.fillRect(0, 0, 1080, 1920);
        // اللمبة: الخط يرتسم من أول فريم، ثم ترمش وتثبت حمرا
        const kd = 0.22 + 0.78 * at(lt, 0, 0.68, 'cubicInOut');
        const on = lt < on0 ? 0 : [0.25, 1, 0.35, 1][Math.min(3, Math.floor((lt - on0) / 0.07))];
        if (on > 0) {
          Y.save(); Y.globalAlpha = on; Y.fillStyle = P.acc; Y.beginPath();
          PTS.forEach(([x, y], i) => (i ? Y.lineTo(x, y) : Y.moveTo(x, y))); Y.closePath(); Y.fill(); Y.restore();
        }
        ctx.drawPath(Y, PTS, kd, { width: 16, color: on > 0.5 ? P.acc : P.ink, cap: 'round' });
        // الكلمات مع صوتها — «صيانة؟» بالأحمر
        ctx.text.drawLayout(Y, this.L, 540, 1170, {
          perWord: (i) => {
            const w = ctx.wordTime('l1', i), k = at(t, w.s - 0.08, w.s + 0.26, 'expoOut');
            return { clipUp: 1, dy: (1 - k) * 120, alpha: k > 0 ? 1 : 0, color: i === 2 ? P.acc : P.ink };
          },
        });
      };
      const end = ctx.scene.end;
      FX.dotZoom(ctx, t, { s: end - 0.42, dur: 0.42, dot: LIGHT, r: 28, color: P.acc, A: frame, B: (Y) => { Y.fillStyle = P.acc; Y.fillRect(0, 0, 1080, 1920); } });
    },
  });
})();
