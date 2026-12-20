/* الهوك (EN): «TikTok, Instagram, Snapchat, YouTube, LinkedIn… All in one app.»
   كل منصة = حقل بلون هويتها يكتسح الشاشة بشكل هندسي مختلف + اسمها بخط كوفي ضخم (تيك توك بإزاحة سماوي/وردي).
   فوق من أول فريم: «حساباتك… في كم تطبيق؟». تحت: مربعات المنصات تزيد 1→5. بعدها الحقول الخمسة تصير أعمدة
   تنضغط بشكل جوال، والأعمدة تنفتح مثل الستارة عن شاشة إني بزنس — قطع مطابق مع الجوال ثلاثي الأبعاد بالمشهد اللي بعده. */
const HOOK_PHONE = { x: 290, y: 590, w: 500, h: 1000, r: 66 };
MOTION.scene({
  id: 'hook',
  setup(ctx) {
    this.F = [
      { id: 'tt', shape: 'iris', key: 'tiktok', i: 0 },
      { id: 'ig', shape: 'diag', key: 'instagram', i: 1 },
      { id: 'sc', shape: 'rise', key: 'snapchat', i: 2 },
      { id: 'yt', shape: 'split', key: 'youtube', i: 3 },
      { id: 'li', shape: 'blinds', key: 'linkedin', i: 4 },
    ].map(f => ({ ...f, ...AB.PL[f.id], w: AB.PL[f.id].name }));
    this.T = this.F.map(f => AB.wf(ctx, 'l1', f.key, f.i));
  },
  shape(X, f, k) {
    X.beginPath();
    if (f.shape === 'iris') X.arc(540, 760, 2300 * k, 0, Math.PI * 2);
    else if (f.shape === 'diag') { const tx = 1680 - k * 2300; X.moveTo(tx, 0); X.lineTo(2400, 0); X.lineTo(2400, 1920); X.lineTo(tx + 620, 1920); X.closePath(); }
    else if (f.shape === 'rise') X.rect(0, 1920 * (1 - k), 1080, 1920 * k + 2);
    else if (f.shape === 'split') { X.rect(0, 0, 560 * k, 1920); X.rect(1080 - 560 * k, 0, 560 * k, 1920); }
    else for (let j = 0; j < 5; j++) { const kj = AB.eo(AB.clamp(k * 1.7 - j * .14)); X.rect(j * 216 - 1, 0, 218, 1920 * kj); }
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, icon, head, bg } = AB, T = this.T, F = this.F;
    const K = AB.wf(ctx, 'l2', 'all', 0), W4 = AB.wf(ctx, 'l2', 'app', 3), END = ctx.scene.end;   // «All» · «app» · نهاية المشهد
    bg(X, ctx, t);
    if (!this.sizes) this.sizes = F.map(f => ctx.text.fit(X, f.w, { family: 'display', weight: 800, box: { w: 940, h: 420 }, max: 210, min: 110 }).size);

    /* ── المرحلة 1: الحقول ── */
    if (t < K + .3) {
      F.forEach((f, i) => {
        const s0 = T[i] - .14, k = eo(prog(t, s0, s0 + .42));
        if (k <= 0) return;
        X.save(); this.shape(X, f, k); X.clip();
        X.fillStyle = AB.plFill(X, f.id, 0, 0, 1080, 1920); X.fillRect(0, 0, 1080, 1920);
        // المحتوى ينزل من 1.08 إلى 1 (بلا نطّة)
        const sc = 1 + .08 * (1 - eo(prog(t, s0, s0 + .7)));
        X.translate(540, 900); X.scale(sc, sc); X.translate(-540, -900);
        const out = i === F.length - 1 ? K - .16 : null, o = { size: this.sizes[i], times: [T[i]], out, dur: .5 };
        // الشعار فوق الاسم: يكبر من .82 ويطلع مع النطق، ويطير لفوق مع الاسم الأخير
        const kl = co(prog(t, T[i] - .1, T[i] + .35)), klo = out != null ? eo(prog(t, out, out + .42)) : 0;
        if (kl > 0) AB.mark(X, f.id, 540, 770 - klo * 300 + (1 - kl) * 40, 300 * (.82 + .18 * kl), { alpha: kl * (1 - klo) });
        if (f.tt) { head(X, ctx, t, f.w, 532, 1157, { ...o, color: '#25F4EE' }); head(X, ctx, t, f.w, 548, 1173, { ...o, color: '#FE2C55' }); }
        head(X, ctx, t, f.w, 540, 1165, { ...o, color: f.ink });
        X.restore();
      });
      // عدّاد: مربعات المنصات تزيد تحت
      const kOut = eo(prog(t, K - .14, K + .1));
      F.forEach((f, j) => {
        const k = eo(prog(t, T[j] + .06, T[j] + .45)); if (k <= 0 || kOut >= 1) return;
        const x = 324 + j * 108, y = 1440, s = 84 * k * (1 - kOut);
        X.save(); X.translate(x, y); X.scale(s / 84, s / 84);
        X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 20; X.shadowOffsetY = 8;
        X.fillStyle = AB.plFill(X, f.id, -42, -42, 84, 84); AB.rr(X, -42, -42, 84, 84, 16); X.fill(); X.shadowColor = 'transparent';
        X.strokeStyle = a('#FFFFFF', .5); X.lineWidth = 3; AB.rr(X, -42, -42, 84, 84, 16); X.stroke();
        AB.mark(X, f.id, 0, 0, 46, { tt: false });
        X.restore();
      });
      // السؤال فوق: «شركتك… في كم تطبيق؟» (من أول فريم)
      const kq = co(prog(t, 0, .3)), kqo = eo(prog(t, K - .2, K + .15));
      if (kqo < 1) {
        X.save(); X.beginPath(); X.rect(0, 220, 1080, 160); X.clip();
        X.translate(0, (1 - kq) * 18 - kqo * 130);
        X.font = '700 44px "Sora"'; const qw = X.measureText('Your accounts… in how many apps?').width + 70;
        X.fillStyle = a(P.deep, .94); AB.rr(X, 540 - qw / 2, 252, qw, 94, 6); X.fill();
        ctx.text(X, 'Your accounts… in how many apps?', 540, 314, { family: 'display', weight: 700, size: 44, color: P.cream });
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
      // الأعمدة (يسار ← يمين بترتيب المنصات)
      const fr = F.map((f, j) => lerp(j === F.length - 1 ? 1 : 0, 1 / F.length, kS));
      let xl = R.x;
      F.forEach((f, j) => {
        const sw = fr[j] * R.w, x0 = xl; xl = x0 + sw;
        if (sw < .5) return;
        const dy = (j % 2 ? 1 : -1) * kM * (R.h + 40) * (1 + j * .06);
        X.fillStyle = AB.plFill(X, f.id, x0, R.y + dy, sw, R.h); X.fillRect(x0 - .5, R.y + dy, sw + 1, R.h);
        if (sw > 30) AB.mark(X, f.id, x0 + sw / 2, R.y + R.h * .42 + dy, Math.min(150, sw * .6), { tt: sw > 60 });
      });
      // لمعة ضوء على الزجاج
      const kL = prog(t, W4 + .32, END);
      if (kL > 0 && kL < 1) { const lx = lerp(R.x - 300, R.x + R.w + 300, co(kL)); const g = X.createLinearGradient(lx - 160, 0, lx + 160, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(R.x, R.y, R.w, R.h); }
      X.restore();
      // إطار الجوال
      if (kP > .6) { X.save(); X.globalAlpha = clamp((kP - .6) / .4); X.strokeStyle = a(P.cream, .28); X.lineWidth = 3; AB.rr(X, R.x - 1.5, R.y - 1.5, R.w + 3, R.h + 3, R.r + 1.5); X.stroke();
        X.fillStyle = '#000'; AB.rr(X, 540 - 52, R.y + 22, 104, 30, 15); X.fill(); X.restore(); }
      // العنوان: «كلها في تطبيق واحد.»
      head(X, ctx, t, 'All in one app.', 540, 395, { size: 104, line: 'l2', from: 0, maxWidth: 900, color: P.cream, dur: .5, shadow: { color: 'rgba(3,11,15,.55)', blur: 34, y: 6 } });
    }
  },
});
