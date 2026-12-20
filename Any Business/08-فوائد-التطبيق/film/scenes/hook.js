/* الهوك (0 → 4.84): «واتساب، طلبات، إعلانات، رواتب… كلها في تطبيق واحد.»
   كل كلمة = حقل لون كامل يكتسح الشاشة بشكل هندسي مختلف + أيقونة خطّية ترتسم + كلمة كوفي ضخمة.
   تحت: عدّاد تطبيقات (مربعات صغيرة) يزيد 1→4. بعدها الحقول الأربعة تصير أعمدة تنضغط بشكل جوال،
   والأعمدة تنفتح مثل الستارة عن شاشة إني بزنس — قطع مطابق مع الجوال ثلاثي الأبعاد بالمشهد اللي بعده. */
const HOOK_PHONE = { x: 290, y: 590, w: 500, h: 1000, r: 66 };
MOTION.scene({
  id: 'hook',
  setup(ctx) {
    const P = ctx.P;
    this.F = [
      { w: 'واتساب', c: P.mint, ink: P.navy, icon: 'chat', shape: 'iris' },
      { w: 'طلبات', c: P.pink, ink: P.cream, icon: 'box', shape: 'diag' },
      { w: 'إعلانات', c: P.sand, ink: P.teal, icon: 'mega', shape: 'rise' },
      { w: 'رواتب', c: P.teal, ink: P.cream, icon: 'note', shape: 'blinds' },
    ];
    this.T = this.F.map((f, i) => ctx.wordTime('l1', i).s);
  },
  shape(X, f, k) {
    X.beginPath();
    if (f.shape === 'iris') X.arc(540, 760, 2300 * k, 0, Math.PI * 2);
    else if (f.shape === 'diag') { const tx = 1680 - k * 2300; X.moveTo(tx, 0); X.lineTo(2400, 0); X.lineTo(2400, 1920); X.lineTo(tx + 620, 1920); X.closePath(); }
    else if (f.shape === 'rise') X.rect(0, 1920 * (1 - k), 1080, 1920 * k + 2);
    else for (let j = 0; j < 5; j++) { const kj = AB.eo(AB.clamp(k * 1.7 - j * .14)); X.rect(j * 216 - 1, 0, 218, 1920 * kj); }
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, icon, head, bg } = AB, T = this.T, F = this.F;
    const K = ctx.wordTime('l2', 0).s, W4 = ctx.wordTime('l2', 3).s, END = ctx.scene.end;   // «كلها» · «واحد» · نهاية المشهد
    bg(X, ctx, t);
    if (!this.sizes) this.sizes = F.map(f => ctx.text.fit(X, f.w, { family: 'display', weight: 900, box: { w: 880, h: 420 }, max: 270, min: 120 }).size);

    /* ── المرحلة 1: الحقول ── */
    if (t < K + .3) {
      F.forEach((f, i) => {
        const s0 = T[i] - .14, k = eo(prog(t, s0, s0 + .42));
        if (k <= 0) return;
        X.save(); this.shape(X, f, k); X.clip();
        X.fillStyle = f.c; X.fillRect(0, 0, 1080, 1920);
        // ارتداد ناعم بلا نطّة: المحتوى ينزل من 1.08 إلى 1
        const sc = 1 + .08 * (1 - eo(prog(t, s0, s0 + .7)));
        X.translate(540, 900); X.scale(sc, sc); X.translate(-540, -900);
        icon(X, f.icon, 540, 760, 300, co(prog(t, T[i] - .04, T[i] + .5)), f.ink, 19);
        const out = i === 3 ? K - .16 : null;
        head(X, ctx, t, f.w, 540, 1250, { size: this.sizes[i], times: [T[i]], color: f.ink, out, dur: .5 });
        X.restore();
      });
      // عدّاد التطبيقات: مربعات صغيرة تزيد
      const kOut = eo(prog(t, K - .14, K + .1));
      F.forEach((f, j) => {
        const k = eo(prog(t, T[j] + .06, T[j] + .45)); if (k <= 0 || kOut >= 1) return;
        const x = 723 - j * 122, y = 1430, s = 96 * k * (1 - kOut);
        X.save(); X.translate(x, y); X.scale(s / 96, s / 96);
        X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = 20; X.shadowOffsetY = 8;
        X.fillStyle = P.deep; AB.rr(X, -48, -48, 96, 96, 24); X.fill(); X.shadowColor = 'transparent';
        icon(X, f.icon, 0, 0, 54, 1, f.c, 6.5);
        X.restore();
      });
      // السؤال فوق: «شركتك… في كم تطبيق؟» (من أول فريم)
      const kq = co(prog(t, 0, .3)), kqo = eo(prog(t, K - .2, K + .15));
      if (kqo < 1) {
        X.save(); X.beginPath(); X.rect(0, 220, 1080, 160); X.clip();
        X.translate(0, (1 - kq) * 18 - kqo * 130);
        X.font = '700 52px "IBM Plex Sans Arabic"'; const qw = X.measureText('شركتك… في كم تطبيق؟').width + 70;
        X.fillStyle = a(P.deep, .94); AB.rr(X, 540 - qw / 2, 252, qw, 94, 6); X.fill();
        ctx.text(X, 'شركتك… في كم تطبيق؟', 540, 316, { family: 'body', weight: 700, size: 52, color: P.cream });
        X.restore();
      }
    }

    /* ── المرحلة 2: أعمدة ← جوال ← ستارة تنفتح ── */
    if (t >= K - .08) {
      const kS = qio(prog(t, K - .08, K + .3)), kP = qio(prog(t, K + .18, K + .78)), kM = qio(prog(t, W4 - .06, W4 + .38));
      const R = { x: lerp(0, HOOK_PHONE.x, kP), y: lerp(0, HOOK_PHONE.y, kP), w: lerp(1080, HOOK_PHONE.w, kP), h: lerp(1920, HOOK_PHONE.h, kP), r: lerp(0, HOOK_PHONE.r, kP) };
      if (kP > 0) bg(X, ctx, t);
      // ظل الجوال
      if (kP > .3) { X.save(); X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 90; X.shadowOffsetY = 40; X.fillStyle = P.deep; AB.rr(X, R.x, R.y, R.w, R.h, R.r); X.fill(); X.restore(); }
      X.save(); AB.rr(X, R.x, R.y, R.w, R.h, R.r); X.clip();
      // الشاشة تحت الستارة: شاشة إني بزنس
      X.fillStyle = P.deep; X.fillRect(R.x, R.y, R.w, R.h);
      if (kM > 0) {
        const g = X.createRadialGradient(540, 1000, 0, 540, 1000, 600); g.addColorStop(0, a(P.teal, .55)); g.addColorStop(1, a(P.teal, 0)); X.fillStyle = g; X.fillRect(R.x, R.y, R.w, R.h);
        AB.logo(X, ctx, 540, 1050, 190 * (.85 + .15 * eo(prog(t, W4 - .02, W4 + .56))), { alpha: clamp(kM * 1.4) });
      }
      // الأعمدة (يمين ← يسار: نعناعي، وردي، رملي، تيل)
      const fr = F.map((f, j) => lerp(j === 3 ? 1 : 0, .25, kS));
      let xr = R.x + R.w;
      F.forEach((f, j) => {
        const sw = fr[j] * R.w, x0 = xr - sw; xr = x0;
        if (sw < .5) return;
        const dy = (j % 2 ? 1 : -1) * kM * (R.h + 40) * (1 + j * .06);
        X.fillStyle = f.c; X.fillRect(x0 - .5, R.y + dy, sw + 1, R.h);
        const is = Math.min(300, sw * .56);
        icon(X, f.icon, x0 + sw / 2, R.y + R.h * .4 + dy, is, 1, f.ink, Math.max(3, is * .075));
      });
      // لمعة ضوء على الزجاج
      const kL = prog(t, W4 + .32, END);
      if (kL > 0 && kL < 1) { const lx = lerp(R.x - 300, R.x + R.w + 300, co(kL)); const g = X.createLinearGradient(lx - 160, 0, lx + 160, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(R.x, R.y, R.w, R.h); }
      X.restore();
      // إطار الجوال
      if (kP > .6) { X.save(); X.globalAlpha = clamp((kP - .6) / .4); X.strokeStyle = a(P.cream, .28); X.lineWidth = 3; AB.rr(X, R.x - 1.5, R.y - 1.5, R.w + 3, R.h + 3, R.r + 1.5); X.stroke();
        X.fillStyle = '#000'; AB.rr(X, 540 - 52, R.y + 22, 104, 30, 15); X.fill(); X.restore(); }
      // العنوان: «كلها في تطبيق واحد.»
      head(X, ctx, t, 'كلها في تطبيق واحد.', 540, 395, { size: 100, line: 'l2', from: 0, maxWidth: 900, color: P.cream, dur: .5, shadow: { color: 'rgba(3,11,15,.55)', blur: 34, y: 6 } });
    }
  },
});
