/* l9 + l10 — الختام بصوت العميل (2026-12-19)، فوق أفق الدوحة بالليل (مكحّل):
   1) «عمّون قطر لتحصيل الديون. دع مستحقاتك تجد طريقة إليك»: سهم ذهبي يطلع للشعار، ثم الاسم، و«لتحصيل الديون»، والجملة.
   2) «تواصل معنا اليوم 6 6 6 8 5 1 0 8 …»: الشعار والاسم يصعدون فوق، وتطلع لوحة اتصال — كل رقم يضيء لحظة ما ينقال
      والرقم يتركّب فوقها؛ بعدها اللوحة تنزل والموقع ينكتب حرف حرف مع الصوت.
   توقيت الأرقام والموقع من طاقة vo/l10.wav (ثواني من بداية l10) — إذا تغيّر الصوت قيسها من جديد. */
const OUT = {
  ar: 'عمّون قطر', en: 'AMMON QATAR', tag: 'لتحصيل الديون', slogan: 'دع مستحقاتك تجد طريقة إليك',
  call: 'تواصل معنا اليوم', digits: '66685108', wa: 'اتصال وواتساب', web: 'www.ammonqatar.com',
};
const DIG = [1.33, 2.13, 2.93, 3.58, 4.43, 5.28, 6.13, 6.93];          // بداية نطق كل رقم
const WEB = [[0, 4, 7.75, 9.45], [4, 9, 9.72, 10.2], [9, 14, 10.42, 11.2], [14, 18, 11.48, 12.6]];   // www. | ammon | qatar | .com
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

MOTION.scene({
  id: 'outro',
  transition: {                                   // نفس انتقال المراحل (الشرائح) بين الفيلم والختام
    dur: .7,
    type: (X, A, B, k) => {
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const s = A.width / R.W; X.scale(s, s);
      R.trans(X, k, () => X.drawImage(A, 0, 0, R.W, R.H), () => X.drawImage(B, 0, 0, R.W, R.H));
      X.restore();
    }
  },
  setup(ctx) {
    const st = ctx.scene.start;
    this.st = st;
    this.w9 = i => ctx.wordTime('l9', i);
    this.t10 = ctx.wordTime('l10', 0).s;           // بداية «تواصل»
    const l10 = ctx.timeline.vo.find(v => v.id === 'l10');
    this.z10 = l10 ? l10.start : this.t10;         // بداية ملف l10 (مرجع DIG/WEB)
    this.sky = { t: st - .5, vid: 'sky', f0: [.5, .5, 1.0] };
    R.foot([this.sky], st - .5, ctx.scene.end + .2);
    // توزيع الأرقام على مواقعها النهائية (6668 5108 بالوسط)
    const X = document.createElement('canvas').getContext('2d');
    const o = { family: R.NUM, weight: 700, size: 100 };
    const shown = OUT.digits.slice(0, 4) + ' ' + OUT.digits.slice(4);
    const full = R.measure(X, shown, o); let x = 540 - full / 2; this.dx = [];
    for (const ch of shown) { const cw = R.measure(X, ch, o); if (ch !== ' ') this.dx.push(x + cw / 2); x += cw; }
    const ow = { family: R.EN, weight: 600, size: 62 };
    const wf = R.measure(X, OUT.web, ow); let wx = 540 - wf / 2; this.wx = [];
    for (const ch of OUT.web) { const cw = R.measure(X, ch, ow); this.wx.push([wx, cw]); wx += cw; }
    this.wl = 540 - wf / 2; this.wr = 540 + wf / 2;
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, qo, sio, cio, lerp, W, H } = R, st = this.st, z = this.z10;
    // الخلفية: أفق الدوحة + تكحيل
    R.fdraw(X, this.sky, t, [.5, .5, 1.0 + .06 * sio(prog(t, st - .4, ctx.scene.end))]);
    X.fillStyle = R.a(C.deep, .55); X.fillRect(0, 0, W, H);
    let g = X.createLinearGradient(0, 900, 0, H); g.addColorStop(0, R.a(C.deep, 0)); g.addColorStop(.5, R.a(C.deep, .7)); g.addColorStop(1, R.a(C.deep, .92));
    X.fillStyle = g; X.fillRect(0, 900, W, H - 900);

    const up = (str, x, y, k, o) => {               // سطر ينكشف من تحت خطه
      if (k <= 0) return; X.save(); X.beginPath(); X.rect(0, y - o.size * 1.25, W, o.size * 1.8); X.clip();
      R.txt(X, str, x, y + (1 - k) * o.size * 1.1, { align: 'center', shadow: { blur: 22, y: 4, color: 'rgba(0,0,0,.55)' }, ...o }); X.restore();
    };
    const tB = this.t10 - .3, kB = cio(prog(t, tB, tB + .8));    // المرحلة 2: الهوية تصعد فوق
    const dEnd = z + DIG[DIG.length - 1] - .04, sh = 130 * cio(prog(t, dEnd + .5, dEnd + 1.2));   // بعد اللوحة: المجموعة تنزل للوسط

    // ── الهوية (الشعار + الاسم): كبيرة بالنص، بعدين تصغر وتصعد ──
    const LX = 540, LY = 620, R0 = 176;
    X.save();
    X.translate(540, lerp(LY, 318, kB) + sh); X.scale(lerp(1, .6, kB), lerp(1, .6, kB)); X.translate(-540, -LY);
    const ka = eo(prog(t, st + .05, st + .75)), fa = 1 - qo(prog(t, st + .9, st + 1.5));
    if (ka > 0 && fa > 0) {                          // السهم الذهبي: من تحت يسار لراس عند الشعار، يرتسم ثم يخفت
      const P = u => { const x0 = 120, y0 = 1640, x1 = LX + 150, y1 = LY - 150, cx = 260, cy = 820; const v = 1 - u; return [v * v * x0 + 2 * v * u * cx + u * u * x1, v * v * y0 + 2 * v * u * cy + u * u * y1]; };
      X.save(); X.globalAlpha = fa; X.lineCap = 'round'; X.shadowColor = R.a(C.gold, .9); X.shadowBlur = 24;
      const N = 60, u1 = ka;
      for (let i = 0; i < N; i++) {
        const p0 = P(u1 * i / N), p1 = P(u1 * (i + 1) / N);
        X.strokeStyle = i > N * .85 ? C.goldL : C.gold; X.lineWidth = 2 + 10 * (i / N);
        X.beginPath(); X.moveTo(p0[0], p0[1]); X.lineTo(p1[0], p1[1]); X.stroke();
      }
      const ph = P(u1), pb = P(Math.max(0, u1 - .02)), ang = Math.atan2(ph[1] - pb[1], ph[0] - pb[0]);
      X.translate(ph[0], ph[1]); X.rotate(ang); X.fillStyle = C.goldL;
      X.beginPath(); X.moveTo(26, 0); X.lineTo(-18, -18); X.lineTo(-8, 0); X.lineTo(-18, 18); X.closePath(); X.fill();
      X.restore();
    }
    const kl = qo(prog(t, st + .45, st + 1.0));
    const shine = (a, b) => {                        // لمعة تمر على الشعار مرة وحدة
      const sh = prog(t, a, b); if (sh <= 0 || sh >= 1) return;
      X.save(); X.beginPath(); X.arc(LX, LY, R0, 0, 6.283); X.clip();
      const x = LX - R0 * 1.6 + sh * R0 * 3.2, gg = X.createLinearGradient(x - 70, 0, x + 70, 0);
      gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,255,255,.45)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
      X.fillStyle = gg; X.fillRect(LX - R0, LY - R0, 2 * R0, 2 * R0); X.restore();
    };
    if (kl > 0) {
      const s = .9 + .1 * kl;
      X.save(); X.globalAlpha = kl; X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 40; X.shadowOffsetY = 12;
      X.drawImage(R.logo, LX - R0 * s, LY - R0 * s, 2 * R0 * s, 2 * R0 * s); X.restore();
      shine(st + 1.0, st + 1.8); shine(z + 12.75, z + 13.55);       // الثانية مع آخر ضربة بالموسيقى
    }
    const w0 = this.w9(0).s, w2 = this.w9(2).s, w4 = this.w9(4).s;
    const kn = Math.max(st + .55, w0 - .05);
    up(OUT.ar, 540, 980, eo(prog(t, kn, kn + .45)), { family: R.KU, weight: 700, size: 112, color: '#fff' });
    up(OUT.en, 540, 1052, eo(prog(t, kn + .3, kn + .75)), { family: R.EN, weight: 600, size: 38, color: C.goldL, ls: 9, dir: 'ltr' });
    X.restore();

    // ── «لتحصيل الديون» + الجملة: تطلع مع كلامها، وتنزل وتختفي لما تبدأ المرحلة 2 ──
    const kf = 1 - qo(prog(t, tB - .1, tB + .35));
    if (kf > 0) {
      X.save(); X.globalAlpha = kf; X.translate(0, 40 * (1 - kf));
      const kr = qo(prog(t, w2 - .25, w2 + .3));
      if (kr > 0) {
        X.save(); X.fillStyle = C.gold; const hw = 170 * kr; X.fillRect(540 - hw, 1104, hw * 2, 2);
        X.translate(540, 1105); X.rotate(Math.PI / 4); X.fillRect(-6 * kr, -6 * kr, 12 * kr, 12 * kr); X.restore();
      }
      up(OUT.tag, 540, 1214, eo(prog(t, w2 - .06, w2 + .4)), { weight: 700, size: 70, color: '#fff' });
      up(OUT.slogan, 540, 1336, eo(prog(t, w4 - .06, w4 + .4)), { weight: 700, size: 54, color: C.goldL });
      X.restore();
    }

    // ── المرحلة 2: «تواصل معنا اليوم» + الرقم + لوحة الاتصال ──
    if (t < tB) return;
    up(OUT.call, 540, 740 + sh, eo(prog(t, this.t10 - .08, this.t10 + .4)), { weight: 700, size: 64, color: '#fff' });
    const dt = DIG.map(d => z + d - .04);
    const nOn = dt.filter(d => t >= d).length;
    for (let i = 0; i < nOn; i++) {                  // كل رقم يطلع من تحت خطه وقت نطقه
      const k = eo(prog(t, dt[i], dt[i] + .3));
      up(OUT.digits[i], this.dx[i], 900 + sh, k, { family: R.NUM, weight: 700, size: 100, color: '#fff', dir: 'ltr' });
    }
    if (nOn < DIG.length && t > z + .9) {            // مؤشر ذهبي يرمش مكان الرقم الجاي
      const cx = nOn < this.dx.length ? this.dx[nOn] - 30 : 0, on = Math.floor((t - z) * 2.4) % 2 === 0;
      if (on) { X.fillStyle = C.gold; X.fillRect(cx, 900 - 80, 5, 92); }
    }
    up(OUT.wa, 540, 978 + sh, eo(prog(t, dEnd + .35, dEnd + .8)), { weight: 700, size: 36, color: C.goldL });

    // لوحة الاتصال: تطلع تحت الرقم، وتنزل وتختفي بعد آخر رقم
    const kIn = cio(prog(t, tB + .35, tB + 1.0)), kOut = cio(prog(t, dEnd + .5, dEnd + 1.0));
    const kp = kIn * (1 - kOut);
    if (kp > 0) {
      const CX = [540 - 178, 540, 540 + 178], RY = [1110, 1262, 1414, 1566], RR = 64;
      X.save(); X.globalAlpha = kp; X.translate(0, 50 * (1 - kIn) + 70 * kOut);
      KEYS.forEach((d, j) => {
        const x = CX[j % 3], y = RY[Math.floor(j / 3)];
        let press = 0;                                  // الزر يضيء ذهبي لحظة نطق رقمه ويخفت بـ0.6 ث
        OUT.digits.split('').forEach((dg, i) => { if (dg === d && t >= dt[i]) press = Math.max(press, 1 - sio(prog(t, dt[i], dt[i] + .6))); });
        X.beginPath(); X.arc(x, y, RR, 0, 6.283);
        X.fillStyle = 'rgba(255,255,255,.07)'; X.fill();
        X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.26)'; X.stroke();
        if (press > 0) {
          X.save(); X.globalAlpha *= press; X.fillStyle = C.gold; X.beginPath(); X.arc(x, y, RR, 0, 6.283); X.fill();
          X.globalAlpha = kp * press * .7; X.strokeStyle = C.goldL; X.lineWidth = 3;            // موجة تتوسع من الزر
          X.beginPath(); X.arc(x, y, RR * (1 + .45 * (1 - press)), 0, 6.283); X.stroke(); X.restore();
        }
        const ty = d === '*' ? y + 26 : y + 19;
        R.txt(X, d, x, ty, { family: R.NUM, weight: 600, size: d === '*' ? 66 : 52, color: '#fff', dir: 'ltr', alpha: 1 - press * .9 });
        if (press > 0) R.txt(X, d, x, ty, { family: R.NUM, weight: 800, size: d === '*' ? 66 : 52, color: C.deep, dir: 'ltr', alpha: press });
      });
      X.restore();
    }

    // ── الموقع: ينكتب حرف حرف مع الصوت، وتحته خط ذهبي يمتد لما يكمل ──
    if (t > z + WEB[0][2] - .2) {
      const yW = 1290;                                 // مكان اللوحة، تحت الرقم بعد ما المجموعة نزلت
      WEB.forEach(([a, b, s, e]) => {
        for (let i = a; i < b; i++) {
          const ti = z + s + (e - s) * (i - a) / (b - a) - .04, k = eo(prog(t, ti, ti + .22)); if (k <= 0) continue;
          const [x, cw] = this.wx[i];
          R.txt(X, OUT.web[i], x + cw / 2, yW + (1 - k) * 18, { family: R.EN, weight: 600, size: 62, color: i >= 4 && i < 14 ? '#fff' : 'rgba(255,255,255,.78)', dir: 'ltr', alpha: k, shadow: { blur: 18, y: 3, color: 'rgba(0,0,0,.5)' } });
        }
      });
      const ku = cio(prog(t, z + 12.6, z + 13.2));
      if (ku > 0) { X.fillStyle = C.gold; const hw = (this.wr - this.wl) / 2 * ku; X.fillRect(540 - hw, yW + 30, hw * 2, 4); }
    }
  }
});
