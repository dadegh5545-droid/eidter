/* Any Business 08 — «فوائد التطبيق».
   مكتبة مشتركة (window.AB) + ستيج بلا نافذة: الفيلم ملء الشاشة، وفوقه هيدر الفصول ثابت (01 لعميلك · 02 لك أنت · 03 فريقنا معك). */
const AB = window.AB = (() => {
  const W = 1080, H = 1920;
  const hx = h => { const s = h.replace('#', ''); const n = parseInt(s.length === 3 ? s.split('').map(c => c + c).join('') : s, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const a = (h, al) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${al})`; };
  const mix = (h1, h2, k) => { const A = hx(h1), B = hx(h2); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
  const rr = (X, x, y, w, h, r) => { X.beginPath(); X.roundRect(x, y, w, h, r); };
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const eo = k => k >= 1 ? 1 : k <= 0 ? 0 : 1 - Math.pow(2, -10 * k);              // expoOut
  const eio = k => k <= 0 ? 0 : k >= 1 ? 1 : k < .5 ? Math.pow(2, 20 * k - 10) / 2 : (2 - Math.pow(2, -20 * k + 10)) / 2;
  const co = k => 1 - Math.pow(1 - clamp(k), 3);                                    // cubicOut
  const qio = k => { k = clamp(k); return k < .5 ? 8 * k * k * k * k : 1 - Math.pow(-2 * k + 2, 4) / 2; };   // quartInOut
  const lerp = (x, y, k) => x + (y - x) * k;

  /* ── خلفية: كحلي بإضاءتين ناعمتين (مفتاح نعناعي فوق، بركة تيل تحت) ── */
  function bg(X, ctx, t, o = {}) {
    const P = ctx.P;
    X.fillStyle = o.base || P.navy; X.fillRect(0, 0, W, H);
    const lx = 800 + 50 * Math.sin(t * .35), g1 = X.createRadialGradient(lx, 360, 0, lx, 360, 1050);
    g1.addColorStop(0, a(P.mint, o.l1 ?? .11)); g1.addColorStop(1, a(P.mint, 0)); X.fillStyle = g1; X.fillRect(0, 0, W, H);
    const g2 = X.createRadialGradient(170, 1600, 0, 170, 1600, 1150);
    g2.addColorStop(0, a(P.teal, o.l2 ?? .42)); g2.addColorStop(1, a(P.teal, 0)); X.fillStyle = g2; X.fillRect(0, 0, W, H);
  }

  /* ── نص حركي: كل كلمة تطلع من تحت خط مقصوص على وقت نطقها، وتطلع لفوق عند out ── */
  const LC = new Map();
  function lay(ctx, X, str, o) {
    const key = [str, o.size, o.family || 'display', o.weight || 900, o.maxWidth || 0, o.lineHeight || 0].join('|');
    let L = LC.get(key);
    if (!L) { L = ctx.text.layout(X, str, { family: o.family || 'display', weight: o.weight || 900, size: o.size, maxWidth: o.maxWidth || 960, lineHeight: o.lineHeight || 1.22 }); LC.set(key, L); }
    return L;
  }
  function head(X, ctx, t, str, x, y, o = {}) {
    const L = lay(ctx, X, str, o), S = o.size;
    const T = i => o.times ? o.times[Math.min(i, o.times.length - 1)] : ctx.wordTime(o.line, (o.from || 0) + i).s;
    return ctx.text.drawLayout(X, L, x, y, {
      align: o.align || 'center', color: o.color || ctx.P.cream, perWord: (i, _w, box) => {
        const boxes_ = () => box;
        const s = T(i) - (o.lead ?? .05), k = eo(prog(t, s, s + (o.dur || .55)));
        if (k <= 0) return { alpha: 0 };
        let dy = (1 - k) * S * 1.8;
        if (o.out != null) { const ko = eo(prog(t, o.out + i * .025, o.out + .42 + i * .025)); if (ko >= .999) return { alpha: 0 }; dy -= ko * S * 1.75; }
        // قناع صارم: من فوق الحروف (همزة/شدّة) لين تحت النقاط السفلية بشوي — الكلمة تطلع من ورا خط ما يبان
        const b = boxes_(i);
        return { clip: b ? { x: b.x - 60, y: b.base - S * 1.32, w: b.w + 120, h: S * 1.74 } : undefined, dy, color: o.colorOf ? o.colorOf(i) : undefined, shadow: o.shadow };
      }
    });
  }
  /* سطر صغير (kicker / label): ينزلق ويظهر */
  function kick(X, ctx, t, str, x, y, s, o = {}) {
    const k = eo(prog(t, s, s + .5)); if (k <= 0) return;
    let al = k; if (o.out != null) al *= 1 - prog(t, o.out, o.out + .25); if (al <= 0) return;
    ctx.text(X, str, x + (o.dx || 0) * (1 - k), y + (o.dy ?? 22) * (1 - k), { family: o.family || 'body', weight: o.weight || 700, size: o.size || 36, color: o.color || ctx.P.mut, alpha: al * (o.alpha ?? 1), align: o.align || 'center', letterSpacing: o.ls, dir: o.dir });
  }

  /* ── كرت واجهة ── */
  function card(X, x, y, w, h, o = {}) {
    X.save(); if (o.alpha != null) X.globalAlpha *= o.alpha;
    if (o.shadow !== false) { X.shadowColor = o.shadowColor || 'rgba(0,0,0,.42)'; X.shadowBlur = o.blur ?? 80; X.shadowOffsetY = o.sy ?? 36; }
    X.fillStyle = o.fill || '#FBF8F2'; rr(X, x, y, w, h, o.r ?? 34); X.fill(); X.restore();
    if (o.stroke) { X.save(); if (o.alpha != null) X.globalAlpha *= o.alpha; X.strokeStyle = o.stroke; X.lineWidth = o.lw || 2; rr(X, x, y, w, h, o.r ?? 34); X.stroke(); X.restore(); }
  }

  /* ── أيقونات خطّية ترتسم (نقاط بمربع 0..100) ── */
  const arc = (cx, cy, r, a0, a1, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const t = a0 + (a1 - a0) * i / n; p.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } return p; };
  const rrp = (x, y, w, h, r) => [...arc(x + w - r, y + r, r, -Math.PI / 2, 0, 10), ...arc(x + w - r, y + h - r, r, 0, Math.PI / 2, 10), ...arc(x + r, y + h - r, r, Math.PI / 2, Math.PI, 10), ...arc(x + r, y + r, r, Math.PI, Math.PI * 1.5, 10), [x + w - r, y]];
  const PI = Math.PI;
  const ICONS = {
    chat: [[...arc(50, 46, 36, PI * .72, PI * 2.62, 60)], [[33.5, 78], [18, 88], [24.5, 70]], [[36, 46], [36.5, 46]], [[50, 46], [50.5, 46]], [[64, 46], [64.5, 46]]],
    box: [[[50, 12], [88, 30], [50, 48], [12, 30], [50, 12]], [[12, 30], [12, 72], [50, 90], [88, 72], [88, 30]], [[50, 48], [50, 90]], [[31, 21], [69, 39], [69, 52]]],
    mega: [[[14, 40], [30, 40], [76, 16], [76, 84], [30, 60], [14, 60], [14, 40]], [[30, 40], [30, 60]], [[30, 60], [38, 86], [48, 86], [42, 63]], [[86, 38], [95, 31]], [[88, 50], [98, 50]], [[86, 62], [95, 69]]],
    note: [rrp(6, 24, 88, 52, 8), arc(50, 50, 13, -PI / 2, PI * 1.5, 30), [[18, 38], [26, 38]], [[74, 62], [82, 62]]],
    pin: [[...arc(50, 40, 27, PI * .82, PI * 2.18, 50), [50, 92], arc(50, 40, 27, PI * .82, PI * .82, 1)[0]], arc(50, 40, 10, -PI / 2, PI * 1.5, 24)],
    link: [rrp(6, 34, 52, 32, 16), rrp(42, 34, 52, 32, 16)],
    web: [rrp(6, 14, 88, 72, 8), [[6, 31], [94, 31]], [[16, 22.5], [17, 22.5]], [[24, 22.5], [25, 22.5]], [[32, 22.5], [33, 22.5]], [[20, 46], [62, 46]], [[20, 58], [80, 58]], [[20, 70], [50, 70]]],
    cam: [rrp(6, 28, 88, 56, 10), [[32, 28], [39, 16], [61, 16], [68, 28]], arc(50, 56, 17, -PI / 2, PI * 1.5, 36), [[79, 40], [80, 40]]],
    cal: [rrp(10, 18, 80, 70, 9), [[10, 37], [90, 37]], [[31, 9], [31, 26]], [[69, 9], [69, 26]], [[28, 52], [29, 52]], [[50, 52], [51, 52]], [[72, 52], [73, 52]], [[28, 70], [29, 70]], [[50, 70], [51, 70]]],
    check: [[[22, 53], [42, 72], [79, 31]]],
    users: [arc(40, 32, 15, -PI / 2, PI * 1.5, 30), [...arc(40, 86, 30, PI, PI * 2, 30)], arc(72, 38, 11, -PI / 2, PI * 1.5, 24), [[66, 58], ...arc(74, 86, 22, PI * 1.28, PI * 2, 20)]],
    chart: [[[12, 12], [12, 88], [92, 88]], [[22, 70], [40, 50], [56, 60], [86, 24]], [[72, 24], [86, 24], [86, 38]]],
    store: [[[10, 40], [18, 14], [82, 14], [90, 40]], [[10, 40], ...arc(23, 40, 13, PI, 0, 10).reverse().reverse()], rrp(14, 40, 72, 48, 3), rrp(40, 60, 20, 28, 2)],
    search: [arc(42, 42, 27, -PI / 2, PI * 1.5, 40), [[61, 61], [88, 88]]],
    play: [[[34, 22], [80, 50], [34, 78], [34, 22]]],
    send: [[[10, 46], [90, 12], [60, 90], [46, 56], [10, 46]], [[46, 56], [90, 12]]],
    moon: [[...arc(50, 50, 36, PI * .3, PI * 1.7, 40), ...arc(66, 42, 30, PI * 1.55, PI * .45, 40).reverse().reverse()]],
    bolt: [[[56, 8], [24, 56], [48, 56], [42, 92], [76, 40], [52, 40], [56, 8]]],
  };
  function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
  /* icon(X, name, cx, cy, size, k(0..1 رسم), color, lw) */
  function icon(X, name, cx, cy, s, k = 1, color = '#fff', lw) {
    const paths = ICONS[name]; if (!paths || k <= 0) return;
    const sc = s / 100, n = paths.length;
    X.save(); X.translate(cx - s / 2, cy - s / 2); X.scale(sc, sc);
    X.strokeStyle = color; X.lineWidth = (lw || s * .075) / sc; X.lineCap = 'round'; X.lineJoin = 'round';
    paths.forEach((p, j) => {
      const kj = clamp(k * n - j * .65, 0, 1); if (kj <= 0) return;      // المسارات ورا بعض (متداخلة)
      const L = polyLen(p), target = L * kj; let acc = 0;
      X.beginPath(); X.moveTo(p[0][0], p[0][1]);
      for (let i = 1; i < p.length; i++) {
        const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
        if (acc + d >= target) { const f = d ? (target - acc) / d : 0; X.lineTo(lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)); break; }
        X.lineTo(p[i][0], p[i][1]); acc += d;
      }
      X.stroke();
    });
    X.restore();
  }

  /* ── شعار AB مرسوم (بدل الصورة: أنظف بأي مقاس) ── */
  function logo(X, ctx, cx, cy, s, o = {}) {
    X.save(); X.translate(cx, cy); if (o.rot) X.rotate(o.rot); if (o.alpha != null) X.globalAlpha *= o.alpha;
    if (o.shadow !== false) { X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = s * .25; X.shadowOffsetY = s * .1; }
    X.fillStyle = o.tile || '#FFFFFF'; rr(X, -s / 2, -s / 2, s, s, s * .24); X.fill();
    X.shadowColor = 'transparent';
    ctx.text(X, 'AB', 0, s * .19, { family: 'num', weight: 800, size: s * .5, color: o.ink || ctx.P.teal, dir: 'ltr', letterSpacing: -s * .01 });
    X.restore();
  }

  /* مؤشر الماوس + نقرة (دائرة تتسع) */
  function cursor(X, x, y, click = 0, o = {}) {
    if (click > 0 && click < 1) { X.save(); X.strokeStyle = a(o.ring || '#0B6B61', .55 * (1 - click)); X.lineWidth = 5; X.beginPath(); X.arc(x, y, 14 + 46 * eo(click), 0, PI * 2); X.stroke(); X.restore(); }
    const s = o.s || 1.25 * (1 - .12 * Math.sin(PI * clamp(click * 2.2)));
    X.save(); X.translate(x, y); X.scale(s, s);
    X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 14; X.shadowOffsetY = 6;
    X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 40); X.lineTo(10, 30); X.lineTo(17, 46); X.lineTo(24, 43); X.lineTo(17, 28); X.lineTo(30, 28); X.closePath();
    X.fillStyle = o.fill || '#0A1F26'; X.fill(); X.shadowColor = 'transparent'; X.strokeStyle = '#FFFFFF'; X.lineWidth = 3; X.stroke();
    X.restore();
  }

  /* وسم صغير بزوايا حادة (مو كبسولة) */
  function tag(X, ctx, str, x, y, o = {}) {
    X.save(); X.font = `700 ${o.size || 26}px "${o.family || 'IBM Plex Sans Arabic'}"`; const w = X.measureText(str).width + (o.pad || 22) * 2, h = (o.size || 26) * 1.75;
    const x0 = o.align === 'left' ? x : o.align === 'center' ? x - w / 2 : x - w;
    if (o.alpha != null) X.globalAlpha *= o.alpha;
    X.fillStyle = o.fill || a(ctx.P.mint, .22); rr(X, x0, y - h / 2, w, h, o.r ?? 8); X.fill();
    X.restore();
    ctx.text(X, str, x0 + w / 2, y + (o.size || 26) * .36, { family: 'body', weight: 700, size: o.size || 26, color: o.color || ctx.P.teal, alpha: o.alpha });
    return w;
  }

  return { W, H, a, mix, rr, clamp, prog, eo, eio, co, qio, lerp, bg, head, kick, card, icon, ICONS, logo, cursor, tag, lay };
})();

/* ── الستيج: هيدر الفصول ── */
let CHAPTERS = null;   // تنحسب من التايملاين: 01 من «find» لين «create»، 02 من «محتواك» لين «team»، 03 لين «outro»
MOTION.stage({
  window: () => null,
  setup(ctx) { },
  under(t, lt, ctx) { },
  over(t, lt, ctx) {
    const { X, P } = ctx, { eo, prog, a } = AB;
    if (!CHAPTERS) { const sc = id => ctx.timeline.scenes.find(s => s.id === id); CHAPTERS = [[sc('find').start, sc('create').start, '01', 'لعميلك'], [ctx.wordTime('l7', 1).s - .09, sc('team').start, '02', 'لك أنت'], [sc('team').start, sc('outro').start, '03', 'فريقنا معك']]; }
    for (const [s, e, n, lab] of CHAPTERS) {
      const ki = eo(prog(t, s + .04, s + .6)), ko = eo(prog(t, e - .32, e + .02));
      if (ki <= 0 || ko >= 1 || t >= e) continue;
      X.save(); X.beginPath(); X.rect(0, 168, 1080, 80); X.clip();
      const dy = (1 - ki) * 56 - ko * 56;
      ctx.text(X, n, 1000, 222 + dy, { family: 'num', weight: 800, size: 30, color: P.mint, align: 'right', dir: 'ltr' });
      ctx.text(X, lab, 948, 222 + dy, { family: 'body', weight: 700, size: 33, color: P.cream, align: 'right' });
      ctx.text(X, 'ANY BUSINESS', 80, 220 + dy, { family: 'num', weight: 700, size: 22, color: a(P.cream, .55), align: 'left', dir: 'ltr', letterSpacing: 5 });
      X.restore();
      // خط رفيع بينهم يرتسم
      X.save(); X.font = '700 33px "IBM Plex Sans Arabic"'; const lw = X.measureText(lab).width; X.restore();
      const x1 = 948 - lw - 26, x0 = 300, kk = ki * (1 - ko);
      X.save(); X.strokeStyle = a(P.cream, .22); X.lineWidth = 2; X.beginPath(); X.moveTo(x1, 212); X.lineTo(x1 - (x1 - x0) * kk, 212); X.stroke(); X.restore();
    }
  },
});
