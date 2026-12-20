/* ليش السماء زرقاء؟ — المشاهد العشرة (كل مشهد يرسم سماه، والكابشن من الستيج).
   الجديد هالمرة: مسطرة طول المسار (Z.ruler) — قصيرة بالظهر، وتطول وتصفرّ بالغروب (مشهد sunset وrecap). */
const { W, H, clamp, prog, lerp, eo, co, qo, sio, mixc, rgba, C } = Z;
const SPEC = ['#FF4B3A', '#FF8A2A', '#FFD23A', '#4CD964', '#39A0FF', '#3F5BFF', '#8A5CFF'];

function clouds(X, t, al = 1, set = 0) {
  const L = [[260, 300, 260], [700, 190, 320], [1180, 340, 280], [1620, 250, 300], [450, 520, 220], [1400, 560, 240]];
  X.save();
  L.forEach(([x, y, w], i) => {
    const xx = ((x + t * (8 + i * 2) + set * 400) % (W + 600)) - 300;
    X.globalAlpha = al * (.10 + (i % 3) * .04); X.fillStyle = '#FFFFFF';
    for (let j = 0; j < 4; j++) { X.beginPath(); X.ellipse(xx + j * w * .22, y + Math.sin(j * 1.7) * 10, w * .32, w * .1, 0, 0, 7); X.fill(); }
  });
  X.restore();
}
function ring(X, x, y, r, k, col = '#FFFFFF', lw = 3) {
  if (k <= 0) return; X.save(); X.strokeStyle = col; X.lineWidth = lw; X.beginPath(); X.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + 6.2832 * clamp(k)); X.stroke(); X.restore();
}
function splitSky(X, t, divX, o = {}) {      // يمين = الظهر، يسار = قبل المغرب
  Z.sky(X, { noon: 1 }); clouds(X, t, .9);
  Z.sun(X, o.noonSun?.[0] ?? 1450, o.noonSun?.[1] ?? 210, 56, 0, o.noonAl ?? 1);
  Z.dunes(X, 935);
  if (divX < W) {
    X.save(); X.beginPath(); X.rect(0, 0, divX, H); X.clip();
    Z.sky(X, { sunset: 1 }); clouds(X, t, .5, 1);
    Z.sun(X, o.setSun?.[0] ?? 470, o.setSun?.[1] ?? 835, 62, 1, o.setAl ?? 1);
    Z.dunes(X, 935);
    X.restore();
    X.save(); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 3; X.beginPath(); X.moveTo(divX, 0); X.lineTo(divX, H); X.stroke(); X.restore();
  }
}

/* 1 — نفس المكان: الظهر والمغرب */
MOTION.scene({ id: 'open',
  draw(t, lt, ctx) {
    const X = ctx.X, s0 = ctx.scene.start;
    const wOr = Z.wt(ctx, 'l1', 'برتقالية'), l2 = ctx.lineSpan('l2'), l3s = Z.wt(ctx, 'l3', 'مين');
    const sp = eo(prog(t, wOr - .25, wOr + .65)), divX = lerp(W, W / 2, sp);
    splitSky(X, t, divX);
    // العنوان من أول فريم
    Z.rise(X, ctx, t, 'ليش السماء', 1800, 470, s0 - 2, { size: 124, out: wOr - .6 });
    Z.rise(X, ctx, t, 'زرقاء؟', 1800, 615, s0 - 2, { size: 124, out: wOr - .55 });
    // اسم كل نص
    Z.txt(X, 'الظهر', 1440, 120, { size: 40, weight: 500, alpha: sp });
    Z.txt(X, 'قبل المغرب', 480, 120, { size: 40, weight: 500, alpha: sp });
    // نفس الشمس
    const kr = eo(prog(t, l2.s, l2.s + .7)), fo = 1 - prog(t, l3s + .2, l3s + .7);
    X.save(); X.globalAlpha = fo;
    ring(X, 1450, 210, 92, kr); ring(X, 470, 835, 98, eo(prog(t, l2.s + .15, l2.s + .85)));
    Z.path(X, [[1370, 250], [960, 520], [560, 790]], eo(prog(t, l2.s + .35, l2.s + 1.2)), { width: 3, dash: [12, 12], head: false, alpha: .9 });
    Z.txt(X, 'نفس الشمس', 1010, 470, { size: 38, weight: 600, alpha: eo(prog(t, l2.s + .8, l2.s + 1.3)) });
    X.restore();
    // مين غيّر اللون؟
    Z.rise(X, ctx, t, 'مين غيّر اللون؟', W / 2, 560, l3s - .05, { size: 112, align: 'center', out: ctx.scene.end - .2 });
  } });

/* 2 — الضوء يدخل الغلاف الجوي */
MOTION.scene({ id: 'enter',
  draw(t, lt, ctx) {
    const X = ctx.X, L = ctx.lineSpan('l4'), wIn = Z.wt(ctx, 'l4', 'يدخل'), wG = Z.wt(ctx, 'l4', 'الغلاف');
    const z = 1 + .12 * sio(prog(t, L.s, ctx.scene.end + .3));
    X.save(); X.translate(820, 640); X.scale(z, z); X.translate(-820, -640);
    Z.sky(X, { space: 1 }, { stars: .9 });
    Z.earth(X, 960, 1900, 1150, 120);
    Z.sun(X, 210, 185, 62, .1);
    const kIn = eo(prog(t, L.s + .1, wIn + .2)), kDeep = eo(prog(t, wIn, wIn + .9));
    Z.path(X, [[255, 225], [812, 636]], kIn, { width: 5, head: kDeep <= 0 });
    if (kDeep > 0) Z.path(X, [[812, 636], [905, 705]], kDeep, { width: 5 });
    Z.label(X, 'الغلاف الجوي', 1380, 668, 1520, 520, prog(t, wG - .1, wG + .6), { size: 36 });
    X.restore();
  } });

/* 3 — الأبيض فيه ألوان + قوس قزح */
MOTION.scene({ id: 'spectrum',
  draw(t, lt, ctx) {
    const X = ctx.X, L5 = ctx.lineSpan('l5'), wCol = Z.wt(ctx, 'l5', 'ألوان'), wDrop = Z.wt(ctx, 'l6', 'قطرات'), wBow = Z.wt(ctx, 'l6', 'قوس');
    Z.sky(X, { noon: .5, space: .5 });
    const dim = 1 - .7 * eo(prog(t, wDrop - .2, wDrop + .6));
    X.save(); X.globalAlpha = dim;
    // شعاع أبيض من اليمين للمنشور
    Z.path(X, [[W + 10, 430], [1040, 470]], eo(prog(t, L5.s, L5.s + .9)), { width: 7, head: false });
    // المنشور
    const pk = eo(prog(t, L5.s + .2, L5.s + .9));
    X.save(); X.globalAlpha *= pk; X.strokeStyle = '#FFFFFF'; X.lineWidth = 3; X.fillStyle = 'rgba(255,255,255,.08)';
    X.beginPath(); X.moveTo(960, 330); X.lineTo(1075, 560); X.lineTo(845, 560); X.closePath(); X.fill(); X.stroke(); X.restore();
    Z.txt(X, 'أبيض', 1500, 400, { size: 42, weight: 600, alpha: eo(prog(t, L5.s + .4, L5.s + 1)) * (1 - prog(t, wCol, wCol + .4)) });
    // مروحة الألوان
    SPEC.forEach((c, i) => {
      const k = eo(prog(t, wCol - .1 + i * .06, wCol + .9 + i * .06)), y1 = 520 + i * 62;
      Z.path(X, [[905, 485 + i * 4], [80, y1]], k, { width: 6, color: c, head: false });
    });
    X.restore();
    // قطرات مطر
    const kd = prog(t, wDrop - .1, wDrop + .4) * (1 - prog(t, ctx.scene.end - .4, ctx.scene.end));
    if (kd > 0) { X.save(); X.globalAlpha = kd * .8; X.strokeStyle = '#DDEEFF'; X.lineWidth = 2.5;
      for (let i = 0; i < 70; i++) { const x = (i * 137.5) % W, y = ((i * 89 + (t - wDrop) * 420) % (H + 80)) - 40; X.beginPath(); X.moveTo(x, y); X.lineTo(x - 6, y + 22); X.stroke(); }
      X.restore(); }
    // قوس قزح
    const kb = sio(prog(t, wBow - .1, wBow + 1.4));
    if (kb > 0) {
      X.save(); X.lineCap = 'butt';
      SPEC.forEach((c, i) => { X.beginPath(); X.strokeStyle = rgba(c, .78); X.lineWidth = 16; const r = 900 - i * 16; X.arc(960, 1200, r, Math.PI, Math.PI + Math.PI * kb); X.stroke(); });
      X.restore();
      Z.txt(X, 'قوس قزح', 960, 250, { size: 44, weight: 600, alpha: eo(prog(t, wBow + .8, wBow + 1.3)) });
    }
  } });

/* 4 — نتابع شعاع واحد + جزيئات الهواء */
MOTION.scene({ id: 'ray',
  setup(ctx) { const r = ctx.rng('m'); this.M = []; while (this.M.length < 54) { const m = { x: r.range(40, W - 40), y: r.range(90, 860), r: r.range(7, 12), rot: r.range(0, 3), d: r.range(0, .9) }; if (Math.hypot(m.x - 210, m.y - 150) > 150) this.M.push(m); } },
  draw(t, lt, ctx) {
    const X = ctx.X, L7 = ctx.lineSpan('l7'), wM = Z.wt(ctx, 'l8', 'بجزيئات'), L8 = ctx.lineSpan('l8');
    Z.sky(X, { noon: 1 }); clouds(X, t, .7);
    Z.sun(X, 210, 150, 58, 0); Z.dunes(X, 960);
    // جزيئات
    this.M.forEach((m, i) => {
      const a = eo(prog(t, L8.s + m.d, L8.s + m.d + .5));
      if (a <= 0) return;
      const x = m.x + ctx.noise1(t * .3 + i, 3) * 18, y = m.y + ctx.noise1(t * .3 + i, 7) * 14;
      Z.molecule(X, x, y, m.r, m.rot + t * .3 * (i % 2 ? 1 : -1), a * .85);
    });
    // الشعاع
    const tip = Z.path(X, [[250, 190], [1360, 940]], eo(prog(t, L7.s + .2, L7.e + .2)), { width: 5 });
    Z.label(X, 'جزيئات الهواء', 1020, 610, 1250, 470, prog(t, wM - .05, wM + .6), { size: 36 });
    if (tip) { X.save(); X.beginPath(); X.arc(tip[0], tip[1], 9, 0, 7); X.fillStyle = '#FFFFFF'; X.fill(); X.restore(); }
  } });

/* 5 — تشتّت الضوء */
MOTION.scene({ id: 'scatter',
  draw(t, lt, ctx) {
    const X = ctx.X, L9 = ctx.lineSpan('l9'), wCh = Z.wt(ctx, 'l9', 'يغيّر'), wT = Z.wt(ctx, 'l10', 'تشتّت'), wD = Z.wt(ctx, 'l10', 'بدرجات');
    Z.sky(X, { noon: .85, space: .15 }); clouds(X, t, .5, 2);
    const cx = 960, cy = 560;
    Z.molecule(X, cx, cy, 58, .5 + t * .15, 1);
    Z.path(X, [[W + 10, 300], [cx + 30, cy - 30]], eo(prog(t, L9.s, wCh)), { width: 6, head: false });
    const dirs = [[-2.6, 420, 0], [-1.9, 380, 0], [-1.05, 400, 0], [2.3, 360, 1], [1.55, 330, 1], [.65, 300, 1]];
    const kc = prog(t, wD - .1, wD + .6);
    dirs.forEach(([a, len, red], i) => {
      const k = eo(prog(t, wCh + i * .08, wCh + .8 + i * .08));
      const col = mixc('#FFFFFF', red ? C.red : C.blue, kc), lf = lerp(1, red ? .55 : 1.15, eo(kc));
      Z.path(X, [[cx + Math.cos(a) * 80, cy + Math.sin(a) * 80], [cx + Math.cos(a) * len * lf, cy + Math.sin(a) * len * lf]], k, { width: 5, color: col });
    });
    // يكمّل مستقيم
    Z.path(X, [[cx - 40, cy + 30], [120, 980]], eo(prog(t, wCh + .2, wCh + 1.2)), { width: 4, alpha: .55, dash: [10, 10] });
    // المصطلح
    Z.rise(X, ctx, t, 'تشتّت الضوء', 1820, 200, wT - .05, { size: 104 });
    const ku = eo(prog(t, wT + .35, wT + .9));
    if (ku > 0) { X.save(); X.fillStyle = C.orange; X.fillRect(1820 - 220 * ku, 232, 220 * ku, 6); X.restore(); }
  } });

/* 6 — الأزرق موجة أقصر ويتشتت أكثر من الأحمر */
MOTION.scene({ id: 'waves',
  draw(t, lt, ctx) {
    const X = ctx.X, L = ctx.lineSpan('l11');
    const wB = Z.wt(ctx, 'l11', 'الأزرق'), wBs = Z.wt(ctx, 'l11', 'الأقصر'), wSc = Z.wt(ctx, 'l11', 'التشتت'), wR = Z.wt(ctx, 'l11', 'الأحمر'), wRl = Z.wt(ctx, 'l11', 'الأطول');
    Z.sky(X, { noon: .45, space: .55 });
    const ph = t * 6, cx = 980;
    // الجزيئات بالنص
    for (let i = 0; i < 9; i++) Z.molecule(X, cx + Math.cos(i * 2.1) * 60, 470 + Math.sin(i * 1.3) * 150, 12, i + t * .2, .8);
    // الأزرق
    const kb = eo(prog(t, wB - .1, wB + .8));
    Z.wave(X, 1840, 300, cx + 40, 300, 46, 24, C.blue, 5, kb, ph);
    Z.txt(X, 'الأزرق', 1840, 240, { size: 40, weight: 700, align: 'right', alpha: kb, color: '#CFE8FF' });
    const kbb = eo(prog(t, wBs - .1, wBs + .5));
    if (kbb > 0) { X.save(); X.globalAlpha = kbb; X.strokeStyle = '#FFFFFF'; X.lineWidth = 2; X.beginPath(); X.moveTo(1500, 350); X.lineTo(1500, 365); X.lineTo(1546, 365); X.lineTo(1546, 350); X.stroke(); X.restore();
      Z.txt(X, 'طول موجي أقصر', 1523, 410, { size: 32, weight: 500, alpha: kbb }); }
    // الأزرق يتشتت
    const sc = [[-2.5, 330], [-1.7, 300], [-.9, 320], [2.4, 300], [1.6, 260], [-3.0, 360], [.9, 280], [-.3, 330]];
    sc.forEach(([a, len], i) => { const k = eo(prog(t, wSc + i * .05, wSc + .7 + i * .05)); if (k > 0) Z.wave(X, cx + Math.cos(a) * 40, 300 + Math.sin(a) * 40, cx + Math.cos(a) * len, 300 + Math.sin(a) * len, 40, 12, C.blue, 4, k, ph, { head: true }); });
    // الأحمر
    const kr = eo(prog(t, wR - .1, wR + .9));
    Z.wave(X, 1840, 680, 120, 700, 120, 30, C.red, 5, kr, ph * .6, { head: true });
    Z.txt(X, 'الأحمر', 1840, 620, { size: 40, weight: 700, align: 'right', alpha: kr, color: '#FFD2C8' });
    const krr = eo(prog(t, wRl - .1, wRl + .5));
    if (krr > 0) { X.save(); X.globalAlpha = krr; X.strokeStyle = '#FFFFFF'; X.lineWidth = 2; X.beginPath(); X.moveTo(1420, 740); X.lineTo(1420, 755); X.lineTo(1540, 755); X.lineTo(1540, 740); X.stroke(); X.restore();
      Z.txt(X, 'طول موجي أطول', 1480, 800, { size: 32, weight: 500, alpha: krr }); }
  } });

/* 7 — العين تشوف ضوء غيّر اتجاهه */
MOTION.scene({ id: 'eye',
  draw(t, lt, ctx) {
    const X = ctx.X, L12 = ctx.lineSpan('l12');
    const wE = Z.wt(ctx, 'l12', 'عيونك'), wLook = Z.wt(ctx, 'l12', 'ونظرت'), wFar = Z.wt(ctx, 'l12', 'بعيد'), wArr = Z.wt(ctx, 'l12', 'تصل');
    const wBl = Z.wt(ctx, 'l13', 'الأزرق'), wAr = Z.wt(ctx, 'l14', 'السهم'), wEye = Z.wt(ctx, 'l14', 'لعينك');
    Z.sky(X, { noon: 1 }); clouds(X, t, .6, 3);
    Z.sun(X, 230, 170, 58, 0); Z.dunes(X, 930);
    const ex = 760, ey = 905, ke = eo(prog(t, wE - .2, wE + .4)), pulse = 1 + .07 * Math.sin(Math.PI * prog(t, wEye, wEye + .5));
    Z.eye(X, ex, ey, .9 * (.95 + .05 * ke) * pulse, ke, .6);
    // نظرة لجزء بعيد عن الشمس
    const RX = 1440, RY = 330;
    Z.path(X, [[ex + 30, ey - 30], [RX - 60, RY + 80]], eo(prog(t, wLook, wLook + .8)), { width: 2.5, dash: [8, 10], head: false, alpha: .9 });
    ring(X, RX, RY, 150, eo(prog(t, wFar - .1, wFar + .7)), 'rgba(255,255,255,.9)', 3);
    Z.txt(X, 'بعيد عن الشمس', RX, RY - 180, { size: 34, weight: 500, alpha: eo(prog(t, wFar + .2, wFar + .7)) });
    const dimO = 1 - .65 * eo(prog(t, wAr - .1, wAr + .4));
    // أشعة من الشمس للجزء، ومنه للعين
    const pts = [[1360, 270], [1500, 400], [1420, 220]];
    pts.forEach((p, i) => {
      Z.path(X, [[280, 195], p], eo(prog(t, wArr + i * .1, wArr + .7 + i * .1)), { width: 3, head: false, alpha: .85 * dimO });
      Z.path(X, [p, [ex + 40, ey - 25]], eo(prog(t, wArr + .5 + i * .1, wArr + 1.3 + i * .1)), { width: 4, color: C.blue, alpha: dimO });
    });
    // مقياس صغير: الأزرق أوضح من الأحمر (بلا أرقام)
    const km = eo(prog(t, wBl - .1, wBl + .7));
    if (km > 0) { X.save(); X.globalAlpha = km;
      X.fillStyle = C.blue; X.fillRect(1000, 870 - 190 * km, 54, 190 * km);
      X.fillStyle = C.red; X.fillRect(1110, 870 - 64 * km, 54, 64 * km);
      X.strokeStyle = '#FFFFFF'; X.lineWidth = 2; X.beginPath(); X.moveTo(975, 870); X.lineTo(1190, 870); X.stroke(); X.restore();
      Z.txt(X, 'أزرق', 1027, 912, { size: 30, weight: 700, alpha: km }); Z.txt(X, 'أحمر', 1137, 912, { size: 30, weight: 700, alpha: km }); }
    // السهم الأزرق من جهة ثانية
    const tip = Z.path(X, [[1760, 150], [1250, 520], [ex + 50, ey - 30]], eo(prog(t, wAr, wAr + 1.4)), { width: 8, color: C.blue });
    if (tip && t < wAr + 1.4) { X.save(); X.beginPath(); X.arc(tip[0], tip[1], 10, 0, 7); X.fillStyle = '#FFFFFF'; X.fill(); X.restore(); }
  } });

/* 8 — الغروب: مسار أطول (المسطرة) */
function shellHit(sx, sy, ex, ey, cx, cy, Rs) {    // أول نقطة على الخط تدخل القشرة
  for (let k = 0; k <= 1; k += .002) { const x = lerp(sx, ex, k), y = lerp(sy, ey, k); if (Math.hypot(x - cx, y - cy) <= Rs) return [x, y]; }
  return [ex, ey];
}
MOTION.scene({ id: 'sunset',
  draw(t, lt, ctx) {
    const X = ctx.X, L15 = ctx.lineSpan('l15'), L16 = ctx.lineSpan('l16'), L18 = ctx.lineSpan('l18');
    const wLong = Z.wt(ctx, 'l16', 'أطول'), wSc = Z.wt(ctx, 'l17', 'يتشتت'), wRed = Z.wt(ctx, 'l18', 'بالأحمر');
    const dk = sio(prog(t, L15.s, L15.e + .6));
    Z.sky(X, { noon: 1 - dk, sunset: dk });
    const cx = 960, cy = 1600, R = 900, SH = 190, ex = 960, ey = 697;
    Z.earth(X, cx, cy, R, SH, 1, { shellFill: rgba('#FFFFFF', .14) });
    Z.txt(X, 'الغلاف الجوي', 1590, 470, { size: 30, weight: 500, alpha: .9 });
    // الشمس تنزل على قوس من فوق الراس للأفق
    const a = lerp(-Math.PI / 2, -Math.PI + .2, dk), sunX = ex + Math.cos(a) * 620, sunY = ey + Math.sin(a) * 620;
    Z.sun(X, sunX, sunY, 54, dk);
    Z.eye(X, ex, ey - 22, .6, 1, -.4 * dk);
    // مسار الظهر: قصير
    const kr = eo(prog(t, L16.s - .1, L16.s + .7));
    if (kr > 0) {
      const top = shellHit(ex, 140, ex, ey - 50, cx, cy, R + SH);
      Z.path(X, [[ex, 140], [ex, ey - 52]], kr, { width: 3, dash: [10, 10], head: false, alpha: .75 });
      Z.ruler(X, top[0], top[1], ex, ey - 48, kr, 0, { off: 46, step: 28 });
      Z.txt(X, 'الظهر', ex + 140, lerp(top[1], ey, .55), { size: 34, weight: 700, alpha: kr });
    }
    // مسار الغروب: طويل، والمسطرة تطول وتصفرّ
    const P0 = [sunX + 52, sunY + 4], P1 = [ex - 48, ey - 26];
    const ent = shellHit(P0[0], P0[1], P1[0], P1[1], cx, cy, R + SH);
    const kp = eo(prog(t, L16.s + .3, L16.s + 1.3)), kRed = eo(prog(t, L18.s, wRed + .6));
    if (kp > 0) {
      const N = 30; for (let i = 0; i < N; i++) {
        const k0 = i / N, k1 = (i + 1) / N; if (k0 > kp) break;
        const f = Math.min(k1, kp), col = mixc('#FFFFFF', mixc(C.orange, C.red, k0), kRed * Math.min(1, k0 * 1.4));
        X.save(); X.strokeStyle = col; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); X.moveTo(lerp(P0[0], P1[0], k0), lerp(P0[1], P1[1], k0)); X.lineTo(lerp(P0[0], P1[0], f), lerp(P0[1], P1[1], f)); X.stroke(); X.restore();
      }
      if (kp >= 1) Z.head(X, P1[0], P1[1], Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), 32, mixc('#FFFFFF', C.red, kRed));
    }
    const kL = sio(prog(t, wLong - .4, wLong + 1.6));
    Z.ruler(X, ent[0], ent[1], lerp(ent[0], P1[0], .93), lerp(ent[1], P1[1], .93), kL, kL, { off: 40, step: 28 });
    Z.txt(X, 'الغروب', lerp(ent[0], P1[0], .5), lerp(ent[1], P1[1], .5) + 120, { size: 34, weight: 700, alpha: eo(prog(t, wLong + .3, wLong + .9)) });
    // الأزرق يتشتت بعيد عن المسار
    for (let i = 0; i < 6; i++) {
      const f = .1 + i * .15, px = lerp(ent[0], P1[0], f), py = lerp(ent[1], P1[1], f);
      const k = eo(prog(t, wSc + i * .12, wSc + .8 + i * .12));
      Z.path(X, [[px, py - 14], [px + (i % 2 ? 46 : -30), py - 150 - (i % 3) * 30]], k, { width: 4, color: C.blue, alpha: .95 });
    }
  } });

/* 9 — ارجع لأول مشهد */
MOTION.scene({ id: 'recap',
  draw(t, lt, ctx) {
    const X = ctx.X, L19 = ctx.lineSpan('l19'), L20 = ctx.lineSpan('l20'), L21 = ctx.lineSpan('l21');
    const wMany = Z.wt(ctx, 'l20', 'تفرّق'), wPath = Z.wt(ctx, 'l21', 'مسار');
    const divX = lerp(W, W / 2, eo(prog(t, L19.s - .1, L19.s + .7)));
    splitSky(X, t, divX, { setSun: [300, 860] });
    Z.txt(X, 'الظهر', 1440, 120, { size: 40, weight: 500 }); Z.txt(X, 'الغروب', 480, 120, { size: 40, weight: 500, alpha: divX < W ? 1 : 0 });
    // الظهر: أزرق من جهات كثيرة للعين
    const focusR = 1 - .5 * eo(prog(t, L21.s - .1, L21.s + .4)), focusL = 1 - .5 * eo(prog(t, L20.s - .1, L20.s + .4)) * (1 - eo(prog(t, L21.s - .1, L21.s + .4)));
    const rx = 1440, ry = 900;
    Z.eye(X, rx, ry, .7, eo(prog(t, L20.s - .2, L20.s + .3)) * focusR, 0);
    const src = [[1100, 220], [1300, 160], [1560, 180], [1800, 260], [1850, 520], [1060, 480], [1700, 700], [1150, 700]];
    src.forEach((p, i) => Z.path(X, [p, [rx + (p[0] - rx) * .1, ry - 40 + (p[1] - ry) * .1]], eo(prog(t, wMany - .2 + i * .07, wMany + .6 + i * .07)), { width: 4, color: C.blue, alpha: focusR }));
    // الغروب: العين تطالع الشمس، والمسار أطول
    const lx = 640, ly = 905, kl = eo(prog(t, L21.s - .1, L21.s + .4));
    Z.eye(X, lx, ly, .7, kl * focusL, -.8);
    const kp = eo(prog(t, wPath - .3, wPath + 1));
    Z.path(X, [[360, 855], [lx - 40, ly - 10]], kp, { width: 5, color: mixc('#FFFFFF', C.orange, kp), alpha: focusL });
    Z.ruler(X, 360, 855, lx - 40, ly - 10, kp, kp, { off: -70, step: 26, alpha: focusL });
  } });

/* 10 — الأفق وفوقك */
MOTION.scene({ id: 'outro',
  draw(t, lt, ctx) {
    const X = ctx.X, L = ctx.lineSpan('l22'), wH = Z.wt(ctx, 'l22', 'الأفق'), wUp = Z.wt(ctx, 'l22', 'فوقك');
    Z.sky(X, { sunset: 1 }); clouds(X, t, .45, 4);
    Z.sun(X, 760, 925, 70, 1); Z.dunes(X, 935);
    const s = Z.skyStops({ sunset: 1 }), px = 1420;
    const probe = (y, col, k, name, ly) => {
      if (k <= 0) return;
      X.save(); X.globalAlpha = k; X.beginPath(); X.arc(px, y, 62 * (.9 + .1 * k), 0, 7); X.fillStyle = col; X.fill(); X.strokeStyle = '#FFFFFF'; X.lineWidth = 4; X.stroke(); X.restore();
      Z.txt(X, name, px - 110, ly, { size: 44, weight: 700, align: 'right', alpha: k });
    };
    const kh = eo(prog(t, wH - .1, wH + .5)), ku = eo(prog(t, wUp - .1, wUp + .5));
    if (ku > 0) Z.path(X, [[px, 770], [px, 250]], ku, { width: 3, dash: [10, 10], head: false, alpha: .85 });
    probe(840, s[3], kh, 'الأفق', 855);
    probe(180, s[0], ku, 'فوقك', 195);
    // ختام: نفس سؤال البداية
    const fin = L.e + .35;
    Z.rise(X, ctx, t, 'ليش السماء', 820, 430, fin, { size: 112 });
    Z.rise(X, ctx, t, 'زرقاء؟', 820, 560, fin + .12, { size: 112 });
  } });
