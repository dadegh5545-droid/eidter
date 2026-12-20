/* Any Business 08 — النسخة الإنجليزية (من v4، 2026-12-14): العناوين ltr، المنصات بالإنجليزي، الشعار يسار الاسم.
   مكتبة مشتركة (window.AB) + ستيج بلا نافذة: الفيلم ملء الشاشة، وفوقه هيدر الفصول (01 حساباتك · 02 محتواك · 03 رسايلك). */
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
    const key = [str, o.size, o.family || 'display', o.weight || 800, o.maxWidth || 0, o.lineHeight || 0].join('|');
    let L = LC.get(key);
    if (!L) { L = ctx.text.layout(X, str, { family: o.family || 'display', weight: o.weight || 800, size: o.size, maxWidth: o.maxWidth || 960, lineHeight: o.lineHeight || 1.22 }); LC.set(key, L); }
    return L;
  }
  function head(X, ctx, t, str, x, y, o = {}) {
    const L = lay(ctx, X, str, o), S = o.size;
    const T = i => o.times ? o.times[Math.min(i, o.times.length - 1)] : ctx.wordTime(o.line, (o.from || 0) + i).s;
    // مواقع الكلمات من layout (بلا رسم)، والرسم نفسه ltr كلمة كلمة: الفاصلة والنقطة و«…» تبقى يمين الكلمة
    const boxes = ctx.text.drawLayout(X, L, x, y, { align: o.align || 'center', perWord: () => ({ skip: true }) });
    boxes.forEach(b => {
      const i = b.i, s = T(i) - (o.lead ?? .05), k = eo(prog(t, s, s + (o.dur || .55)));
      if (k <= 0) return;
      let dy = (1 - k) * S * 1.8;
      if (o.out != null) { const ko = eo(prog(t, o.out + i * .025, o.out + .42 + i * .025)); if (ko >= .999) return; dy -= ko * S * 1.75; }
      X.save(); X.beginPath(); X.rect(b.x - 60, b.base - S * 1.12, b.w + 120, S * 1.5); X.clip();   // قناع: الكلمة تطلع من ورا خط ما يبان
      ctx.text(X, b.text, b.x, b.base + dy, { family: o.family || 'display', weight: o.weight || 800, size: S, color: (o.colorOf && o.colorOf(i)) || o.color || ctx.P.cream, align: 'left', dir: 'ltr', shadow: o.shadow });
      X.restore();
    });
    return boxes;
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
    mail: [rrp(8, 20, 84, 60, 8), [[10, 24], [50, 56], [90, 24]]],
    plus: [[[50, 18], [50, 82]], [[18, 50], [82, 50]]],
    eye: [[...arc(50, 92, 58, PI * 1.2, PI * 1.8, 30)], [...arc(50, 8, 58, PI * .2, PI * .8, 30)], arc(50, 50, 13, -PI / 2, PI * 1.5, 28)],
    spark: [[[50, 6], [58, 42], [94, 50], [58, 58], [50, 94], [42, 58], [6, 50], [42, 42], [50, 6]]],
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
    X.save(); X.font = `700 ${o.size || 26}px "${o.family || 'Inter'}"`; const w = X.measureText(str).width + (o.pad || 22) * 2, h = (o.size || 26) * 1.75;
    const x0 = o.align === 'left' ? x : o.align === 'center' ? x - w / 2 : x - w;
    if (o.alpha != null) X.globalAlpha *= o.alpha;
    X.fillStyle = o.fill || a(ctx.P.mint, .22); rr(X, x0, y - h / 2, w, h, o.r ?? 8); X.fill();
    X.restore();
    ctx.text(X, str, x0 + w / 2, y + (o.size || 26) * .36, { family: 'body', weight: 700, size: o.size || 26, color: o.color || ctx.P.teal, alpha: o.alpha });
    return w;
  }

  /* ── شعارات المنصات: Simple Icons 16.41 (CC0)، مسارات viewBox 24 ── */
  const LOGO = {"tt": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "ig": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "fb": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "yt": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "x": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", "gg": "M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998zm19.4643-6.0004L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644zM7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z", "sc": "M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z", "mt": "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z", "wa": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "li": "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"};
  const LP = {};
  /* mark(X, id, cx, cy, s, {color, alpha, tt}) — الشعار بلون واحد؛ تيك توك بإزاحة سماوي/وردي */
  function mark(X, id, cx, cy, s, o = {}) {
    const d = LOGO[id]; if (!d || s <= 0) return false;
    const p = LP[id] || (LP[id] = new Path2D(d));
    const col = o.color || (PL[id] && (PL[id].lc || PL[id].ink)) || '#FFFFFF';
    X.save(); if (o.alpha != null) X.globalAlpha *= o.alpha;
    const draw = (dx, dy, c) => { X.save(); X.translate(cx - s / 2 + dx, cy - s / 2 + dy); X.scale(s / 24, s / 24); X.fillStyle = c; X.fill(p); X.restore(); };
    if (id === 'tt' && o.tt !== false) { const off = Math.max(1, s * .035); draw(-off, -off, '#25F4EE'); draw(off, off, '#FE2C55'); }
    draw(0, 0, col);
    if (id === 'sc' && o.outline !== false) { X.save(); X.translate(cx - s / 2, cy - s / 2); X.scale(s / 24, s / 24); X.strokeStyle = o.outline || '#0B0B0D'; X.lineWidth = 1.1; X.lineJoin = 'round'; X.stroke(p); X.restore(); }
    X.restore(); return true;
  }

  /* ── المنصات: اسم + لون الهوية + الشعار ── */
  const PL = {
    tt: { name: 'TikTok', c: '#0B0B0D', ink: '#FFFFFF', tt: true },
    ig: { name: 'Instagram', c: '#DD2A7B', ink: '#FFFFFF', grad: ['#F9A23B', '#E1306C', '#8A3AB9'] },
    fb: { name: 'Facebook', c: '#1877F2', ink: '#FFFFFF' },
    yt: { name: 'YouTube', c: '#FF0033', ink: '#FFFFFF' },
    x: { name: 'X', c: '#F4F4F2', ink: '#0B0B0D' },
    gg: { name: 'Google Ads', c: '#FFFFFF', ink: '#1F1F1F', lc: '#4285F4' },
    sc: { name: 'Snapchat', c: '#FFFC00', ink: '#0B0B0D', lc: '#FFFFFF' },
    li: { name: 'LinkedIn', c: '#0A66C2', ink: '#FFFFFF' },
    mt: { name: 'Meta Business', c: '#0866FF', ink: '#FFFFFF' },
    wa: { name: 'WhatsApp', c: '#25D366', ink: '#FFFFFF' },
    web: { name: 'Your website', c: '#6FDCC9', ink: '#0A1F26', ic: 'web' },
  };
  function plFill(X, id, x, y, w, h) {
    const p = PL[id]; if (!p.grad) return p.c;
    const g = X.createLinearGradient(x, y + h, x + w, y); p.grad.forEach((c, i) => g.addColorStop(i / (p.grad.length - 1), c)); return g;
  }
  /* كرت منصة: مستطيل بزوايا خفيفة، الاسم بالنص؛ o.k = ظهور، o.ghost = فاضي منقّط، o.fill = نسبة الامتلاء (سائل من تحت) */
  function plat(X, ctx, id, x, y, w, h, o = {}) {
    const p = PL[id], r = o.r ?? 18, al = o.alpha ?? 1, size = o.size || Math.min(44, h * .36);
    if (al <= 0) return;
    X.save(); X.globalAlpha *= al;
    const fl = o.fill ?? 1;
    if (o.shadow !== false && fl > .02) { X.save(); X.shadowColor = 'rgba(0,0,0,.42)'; X.shadowBlur = 40; X.shadowOffsetY = 18; X.globalAlpha *= fl; X.fillStyle = plFill(X, id, x, y, w, h); rr(X, x, y, w, h, r); X.fill(); X.restore(); }
    if (fl < 1) {   // فاضي: إطار منقّط
      X.save(); X.strokeStyle = a('#F4EFE6', .42); X.lineWidth = 3; X.setLineDash([12, 9]); rr(X, x + 1.5, y + 1.5, w - 3, h - 3, r); X.stroke(); X.restore();
    }
    if (fl > 0) {
      X.save(); rr(X, x, y, w, h, r); X.clip();
      const top = y + h * (1 - fl), wave = fl < 1 ? 8 : 0, tt = (o.t || 0) * 6;
      X.beginPath(); X.moveTo(x - 2, y + h + 2); X.lineTo(x - 2, top);
      for (let i = 0; i <= 12; i++) X.lineTo(x + w * i / 12, top + Math.sin(i * .9 + tt) * wave);
      X.lineTo(x + w + 2, y + h + 2); X.closePath(); X.fillStyle = plFill(X, id, x, y, w, h); X.fill();
      X.restore();
    }
    const tk = o.textK ?? 1;
    if (tk > 0) {
      const ghost = fl < .5, col = ghost ? a('#F4EFE6', .55) : p.ink, has = !!LOGO[id];
      let tx = x + w / 2, ty = y + h / 2 + size * .36;
      if (has && o.square) {                                    // مربع: الشعار فوق والاسم تحت
        mark(X, id, x + w / 2, y + h * .42, h * .42, { color: ghost ? a('#F4EFE6', .5) : undefined, alpha: tk, tt: !ghost });
        ty = y + h * .84;
      } else if (has) {                                         // أفقي: الشعار يسار والاسم بالباقي
        const ls = o.logo || h * .46;
        mark(X, id, x + h * .5, y + h / 2, ls, { color: ghost ? a('#F4EFE6', .5) : undefined, alpha: tk, tt: !ghost });
        tx = x + h * .82 + (w - h * .82) / 2;
      }
      if (p.tt && !has && !ghost) { ctx.text(X, p.name, tx - 3, ty - 2, { family: 'display', weight: 800, size, color: '#25F4EE', alpha: tk * .9 }); ctx.text(X, p.name, tx + 3, ty + 2, { family: 'display', weight: 800, size, color: '#FE2C55', alpha: tk * .9 }); }
      ctx.text(X, p.name, tx, ty, { family: 'display', weight: 800, size, color: col, alpha: tk });
    }
    X.restore();
  }
  /* وقت كلمة بنصّها (أثبت من الرقم لو التفريغ قسم الكلمات غير): يدوّر أول كلمة فيها needle، وإلا الرقم */
  const norm = w => (w || '').toLowerCase().replace(/[\u064B-\u0652\u0640،,.؟?…!:;"'’‘]/g, '').replace(/[أإآ]/g, 'ا');
  function wf(ctx, line, needle, idx = 0, from = 0) {
    const ws = ctx.wordsOf(line), n = norm(needle);
    for (let i = from; i < ws.length; i++) if (norm(ws[i].w).includes(n)) return ws[i].s;
    return ctx.wordTime(line, idx).s;
  }

  /* صورة منتج مرسومة (كوب، هدية، نبتة) — للفيديوهات والصور المصغّرة */
  function photo(X, ctx, kind, x, y, w, h, zoom = 1) {
    const P = ctx.P;
    X.save(); AB.rr(X, x, y, w, h, Math.min(w, h) * .08); X.clip();
    X.translate(x + w / 2, y + h / 2); X.scale(zoom, zoom); X.translate(-w / 2, -h / 2);
    const s = Math.min(w, h);
    if (kind === 'cup') {
      X.fillStyle = P.sand; X.fillRect(-w, -h, w * 3, h * 3); X.fillStyle = AB.a(P.teal, .18); X.fillRect(-w, h * .68, w * 3, h);
      X.fillStyle = P.teal; AB.rr(X, w / 2 - s * .2, h * .36, s * .4, s * .36, [0, 0, s * .12, s * .12]); X.fill();
      X.strokeStyle = P.teal; X.lineWidth = s * .05; X.beginPath(); X.arc(w / 2 + s * .22, h * .5, s * .08, -1.4, 1.4); X.stroke();
      X.strokeStyle = AB.a(P.cream, .9); X.lineWidth = s * .03; X.lineCap = 'round';
      [-.08, .04].forEach(d => { X.beginPath(); X.moveTo(w / 2 + s * d, h * .3); X.bezierCurveTo(w / 2 + s * (d - .06), h * .22, w / 2 + s * (d + .06), h * .17, w / 2 + s * d, h * .1); X.stroke(); });
    } else if (kind === 'gift') {
      X.fillStyle = P.mint; X.fillRect(-w, -h, w * 3, h * 3);
      X.fillStyle = P.pink; X.fillRect(w / 2 - s * .26, h * .36, s * .52, s * .4); X.fillStyle = P.maroon; X.fillRect(w / 2 - s * .3, h * .3, s * .6, s * .1);
      X.fillStyle = P.cream; X.fillRect(w / 2 - s * .04, h * .3, s * .08, s * .46);
      X.strokeStyle = P.cream; X.lineWidth = s * .04; X.beginPath(); X.ellipse(w / 2 - s * .09, h * .26, s * .09, s * .05, -.5, 0, 7); X.stroke(); X.beginPath(); X.ellipse(w / 2 + s * .09, h * .26, s * .09, s * .05, .5, 0, 7); X.stroke();
    } else {
      X.fillStyle = P.pink; X.fillRect(-w, -h, w * 3, h * 3); X.fillStyle = AB.a(P.maroon, .35); X.fillRect(-w, h * .72, w * 3, h);
      X.fillStyle = P.cream; X.beginPath(); X.moveTo(w / 2 - s * .17, h * .5); X.lineTo(w / 2 + s * .17, h * .5); X.lineTo(w / 2 + s * .13, h * .8); X.lineTo(w / 2 - s * .13, h * .8); X.closePath(); X.fill();
      X.fillStyle = P.teal; [[-.12, .36, -.6], [.12, .36, .6], [0, .28, 0]].forEach(([dx, dy, r]) => { X.save(); X.translate(w / 2 + s * dx, h * dy); X.rotate(r); X.beginPath(); X.ellipse(0, 0, s * .07, s * .17, 0, 0, 7); X.fill(); X.restore(); });
    }
    X.restore();
  }

  const PROOFS = {"p1_connect":{"size":[1210,1772],"hl":[{"x":40,"y":175,"w":1130,"h":240,"kind":"box","delay":0.45},{"x":60,"y":445,"w":1100,"h":140,"kind":"box","delay":0.85},{"x":40,"y":1012,"w":1150,"h":715,"kind":"box","delay":1.2}],"tog":null},"p2_insights":{"size":[1210,1166],"hl":[{"x":50,"y":200,"w":470,"h":240,"kind":"box","delay":0.45},{"x":610,"y":931,"w":535,"h":180,"kind":"box","delay":0.9}],"tog":null},"p3_create":{"size":[1210,1344],"hl":[{"x":246,"y":356,"w":795,"h":38,"kind":"under","delay":0.45},{"x":66,"y":582,"w":1078,"h":158,"kind":"box","delay":0.85},{"x":18,"y":1012,"w":1180,"h":292,"kind":"box","delay":1.2}],"tog":null},"p4_inbox":{"size":[1210,1167],"hl":[{"x":60,"y":320,"w":1080,"h":208,"kind":"box","delay":0.45},{"x":80,"y":602,"w":1090,"h":260,"kind":"box","delay":0.85}],"tog":{"x":960,"y":995,"w":150,"h":87,"delay":1.5}},"p5_site":{"size":[1210,1317],"hl":[{"x":70,"y":255,"w":800,"h":54,"kind":"under","delay":0.45},{"x":70,"y":361,"w":1060,"h":186,"kind":"box","delay":0.8},{"x":70,"y":561,"w":1100,"h":430,"kind":"box","delay":1.1},{"x":60,"y":1037,"w":1085,"h":228,"kind":"box","delay":1.5}],"tog":null},"p6_ads":{"size":[1210,758],"hl":[{"x":18,"y":215,"w":1180,"h":240,"kind":"box","delay":0.45},{"x":18,"y":482,"w":1180,"h":240,"kind":"box","delay":0.85}],"tog":null},"p7_ai":{"size":[1210,1221],"hl":[{"x":15,"y":40,"w":1180,"h":330,"kind":"box","delay":0.45},{"x":15,"y":759,"w":1180,"h":210,"kind":"box","delay":0.9}],"tog":null},"p8_wa":{"size":[1210,1081],"hl":[{"x":885,"y":88,"w":285,"h":75,"kind":"box","delay":0.45},{"x":12,"y":410,"w":330,"h":72,"kind":"box","delay":0.85},{"x":12,"y":874,"w":1210,"h":175,"kind":"box","delay":1.25}],"tog":null}};   // من tools/app_proofs_en.py (KAMARA TRADING + Any Business، إنجليزي)
  /* proofAt(X, ctx, t, 'p1', t0, {w, cy, t1, pace}) — التمييزات والمفتاح من PROOFS (أوقاتها = t0 + delay) */
  const PKEY = { p1: 'p1_connect', p2: 'p2_insights', p3: 'p3_create', p4: 'p4_inbox', p5: 'p5_site', p6: 'p6_ads', p7: 'p7_ai', p8: 'p8_wa' };
  function proofAt(X, ctx, t, img, t0, o = {}) {
    const M = PROOFS[PKEY[img]], pc = o.pace || 1;
    const hl = M.hl.map(h => ({ x: h.x, y: h.y, w: h.w, h: h.h, kind: h.kind, at: t0 + h.delay * pc, r: 26 }));
    const tog = M.tog ? { x: M.tog.x, y: M.tog.y, w: M.tog.w, h: M.tog.h, at: t0 + M.tog.delay * pc } : undefined;
    const tap = tog && o.tap !== false ? { x: M.tog.x + M.tog.w * .7, y: M.tog.y + M.tog.h / 2, at: tog.at } : undefined;
  const pill = o.pill ? { ...o.pill, at: (tog ? tog.at : t0 + 1) + .05 } : undefined;
  return proof(X, ctx, t, { img, t0, t1: o.t1, w: o.w || 820, cy: o.cy || 1120, hl, tog, tap, pill });
  }
  /* ── «من داخل التطبيق»: لقطة حقيقية من Any Business (assets/app، من tools/app_proofs.py) تطلع بكرت فوق المشهد ──
     o = { img, t0 (دخول), t1 (خروج، اختياري — وإلا يطلع مع انتقال المشهد), w, cy,
           hl: [{ x, y, w, h, at, kind: 'box'|'under' }]  (إحداثيات بكسل الصورة),
           tog: { x, y, w, h, at }  (مفتاح يتفعّل: المسار يتلوّن والدائرة تروح يسار),
           pill: { x, y, w, h, at, str }  (شارة الحالة تتبدّل), tap: { x, y, at } (مؤشر يضغط) } */
  function proof(X, ctx, t, o) {
    const P = ctx.P, im = ctx.img(o.img); if (!im) return;
    const kin = eo(prog(t, o.t0, o.t0 + .55)), kout = o.t1 != null ? eio(prog(t, o.t1, o.t1 + .4)) : 0;
    const k = kin * (1 - kout); if (k <= 0) return;
    X.save(); X.fillStyle = a(P.night, .86 * Math.min(1, kin * 1.6) * (1 - kout)); X.fillRect(0, 0, W, H); X.restore();
    const W0 = o.w || 880, sc = W0 / im.width, H0 = im.height * sc;
    const cy = (o.cy || 1060) + (1 - kin) * 380 + kout * 220, x0 = 540 - W0 / 2, y0 = cy - H0 / 2;
    const ix = v => x0 + v * sc, iy = v => y0 + v * sc;
    X.save(); X.globalAlpha *= clamp(kin * 1.8) * (1 - kout);
    X.translate(540, cy); X.rotate((1 - kin) * -.07 + kout * .04); const s = .9 + .1 * kin; X.scale(s, s); X.translate(-540, -cy);
    // إطار جهاز غامق + الشاشة
    card(X, x0 - 16, y0 - 16, W0 + 32, H0 + 32, { fill: '#06141A', r: 50, blur: 90, sy: 40, shadowColor: 'rgba(0,0,0,.6)', stroke: a(P.mint, .28), lw: 2 });
    X.save(); rr(X, x0, y0, W0, H0, 36); X.clip(); X.drawImage(im, x0, y0, W0, H0);
    // لمعة تمرّ على الزجاج وقت الدخول
    const kg = prog(t, o.t0 + .15, o.t0 + 1.05);
    if (kg > 0 && kg < 1) { const gx = x0 - 300 + (W0 + 600) * kg, g = X.createLinearGradient(gx - 160, y0, gx + 160, y0 + 260); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(x0, y0, W0, H0); }
    // التمييز
    (o.hl || []).forEach(h => {
      const kh = co(prog(t, h.at, h.at + .45)); if (kh <= 0) return;
      const pulse = .5 + .5 * Math.sin((t - h.at) * 6);
      if (h.kind === 'under') {
        const wv = h.w * sc, xr = ix(h.x) + wv, yb = iy(h.y + h.h);        // y+h = أسفل النص بالضبط ← الخط تحته
        X.fillStyle = a(P.pink, .85); rr(X, ix(h.x), yb + 5, wv * kh, 8, 4); X.fill();
      } else {
        const bx = ix(h.x) - 8, by = iy(h.y) - 8, bw = h.w * sc + 16, bh = h.h * sc + 16, per = 2 * (bw + bh);
        X.fillStyle = a(P.pink, .08 * kh); rr(X, bx, by, bw, bh, h.r ?? 18); X.fill();
        X.save(); X.strokeStyle = P.pink; X.lineWidth = 5 + (kh >= 1 ? pulse * 1.5 : 0); X.setLineDash([per * kh, per]); X.lineCap = 'round';
        rr(X, bx, by, bw, bh, h.r ?? 18); X.stroke(); X.restore();
      }
    });
    if (o.pill) { const p = o.pill, kp = co(prog(t, p.at, p.at + .3)); if (kp > 0) {
      const px = ix(p.x), py = iy(p.y), pw = p.w * sc, ph = p.h * sc;
      X.fillStyle = '#FFFFFF'; X.fillRect(px - 4, py - 4, pw + 8, ph + 8);
      X.save(); X.globalAlpha *= kp; X.fillStyle = a(P.teal, .14); rr(X, px, py, pw, ph, ph / 2); X.fill();
      X.fillStyle = P.teal; X.beginPath(); X.arc(px + ph * .5, py + ph / 2, ph * .13, 0, 7); X.fill(); X.restore();
      ctx.text(X, p.str, px + pw / 2 + ph * .2, py + ph * .7, { family: 'body', weight: 700, size: ph * .5, color: P.teal, alpha: kp });
    } }
    if (o.tog) { const g = o.tog, kt = qio(prog(t, g.at, g.at + .3));
      const gx = ix(g.x), gy = iy(g.y), gw = g.w * sc, gh = g.h * sc;
      X.fillStyle = '#FFFFFF'; X.fillRect(gx - 3, gy - 3, gw + 6, gh + 6);
      X.fillStyle = mix('#C9D3D2', P.teal, kt); rr(X, gx, gy, gw, gh, gh / 2); X.fill();
      const kr = gh * .4, kx = lerp(gx + gh / 2, gx + gw - gh / 2, kt);
      X.save(); X.shadowColor = 'rgba(0,0,0,.25)'; X.shadowBlur = 6; X.shadowOffsetY = 2; X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(kx, gy + gh / 2, kr, 0, 7); X.fill(); X.restore();
    }
    X.restore();
    if (o.tap) { const tp = o.tap, kc = prog(t, tp.at - .55, tp.at), kk = prog(t, tp.at, tp.at + .5);
      if (kc > 0 && kk < 1) cursor(X, lerp(ix(tp.x) + 170, ix(tp.x), qio(kc)), lerp(iy(tp.y) + 230, iy(tp.y), qio(kc)), kk > 0 ? kk : 0, { ring: P.pink }); }
    X.restore();
    // الوسم فوق الكرت: شعار AB + «من داخل التطبيق»
    const kl = eo(prog(t, o.t0 + .2, o.t0 + .65)) * (1 - kout); if (kl > 0) {
      const ty = y0 - 62 + (1 - kl) * 16;
      X.save(); X.globalAlpha *= kl; X.font = '700 30px "Sora"'; const tw = X.measureText('Inside the app').width;
      const bw = tw + 120; X.fillStyle = a(P.mint, .16); rr(X, 540 - bw / 2, ty - 30, bw, 60, 30); X.fill(); X.restore();
      logo(X, ctx, 540 - bw / 2 + 34, ty, 40, { alpha: kl, shadow: false });
      ctx.text(X, 'Inside the app', 540 + 26, ty + 11, { family: 'display', weight: 700, size: 30, color: P.mint, alpha: kl });
    }
  }

  /* سلسلة عناوين: الإنجليزي سريع، فكل عنوان يثبت HOLD ثانية بعد ما تطلع آخر كلمة فيه،
     والعنوان اللي بعده يتأخر بقدرها (الكلمات المتأخرة تطلع ورا بعض بفارق بسيط). */
  function heads(X, ctx, t, list, HOLD = .55) {
    const its = list.map(([str, x, y, o]) => {
      const n = str.trim().split(/\s+/).length;
      const times = o.times ? o.times.slice() : Array.from({ length: n }, (_, i) => ctx.wordTime(o.line, (o.from || 0) + i).s);
      while (times.length < n) times.push(times[times.length - 1]);
      return { str, x, y, o: { ...o }, times };
    });
    its.forEach((it, k) => {
      const nx = its[k + 1], last = it.times[it.times.length - 1];
      let out = it.o.out ?? (nx ? nx.times[0] - .16 : null);
      if (out != null) out = Math.max(out, last + HOLD);
      it.o.out = out ?? undefined;
      if (nx && out != null) { let j = 0, prev = -1e9; nx.times = nx.times.map(v => { let w = v < out + .16 ? out + .16 + .05 * j++ : v; w = Math.max(w, prev); prev = w; return w; }); }
    });
    its.forEach(it => head(X, ctx, t, it.str, it.x, it.y, { ...it.o, times: it.times }));
  }
  return { photo, W, H, a, mix, rr, clamp, prog, eo, eio, co, qio, lerp, bg, head, heads, kick, card, icon, ICONS, logo, cursor, tag, lay, PL, plat, plFill, wf, LOGO, mark, proof, proofAt };
})();

/* ── الستيج: هيدر الفصول ── */
let CHAPTERS = null;   // تنحسب من التايملاين: 01 حساباتك (connect) · 02 موقعك (site) · 03 محتواك (insights→ai) · 04 رسايلك (wa→inbox)
MOTION.stage({
  window: () => null,
  setup(ctx) { },
  under(t, lt, ctx) { },
  over(t, lt, ctx) {
    const { X, P } = ctx, { eo, prog, a } = AB;
    if (!CHAPTERS) { const sc = id => ctx.timeline.scenes.find(s => s.id === id); CHAPTERS = [[sc('connect').start, sc('site').start, '01', 'Accounts'], [sc('site').start, sc('insights').start, '02', 'Website'], [sc('insights').start, sc('wa').start, '03', 'Content'], [sc('wa').start, sc('outro').start, '04', 'Messages']]; }
    for (const [s, e, n, lab] of CHAPTERS) {
      const ki = eo(prog(t, s + .04, s + .6)), ko = eo(prog(t, e - .32, e + .02));
      if (ki <= 0 || ko >= 1 || t >= e) continue;
      X.save(); X.beginPath(); X.rect(0, 168, 1080, 80); X.clip();
      const dy = (1 - ki) * 56 - ko * 56;
      ctx.text(X, n, 80, 222 + dy, { family: 'num', weight: 800, size: 30, color: P.mint, align: 'left', dir: 'ltr' });
      ctx.text(X, lab, 132, 222 + dy, { family: 'display', weight: 700, size: 31, color: P.cream, align: 'left', dir: 'ltr' });
      ctx.text(X, 'ANY BUSINESS', 1000, 220 + dy, { family: 'num', weight: 700, size: 22, color: a(P.cream, .55), align: 'right', dir: 'ltr', letterSpacing: 5 });
      X.restore();
      // خط رفيع بينهم يرتسم
      X.save(); X.font = '700 31px "Sora"'; const lw = X.measureText(lab).width; X.restore();
      const x1 = 132 + lw + 26, x0 = 780, kk = ki * (1 - ko);
      X.save(); X.strokeStyle = a(P.cream, .22); X.lineWidth = 2; X.beginPath(); X.moveTo(x1, 212); X.lineTo(x1 - (x1 - x0) * kk, 212); X.stroke(); X.restore();
    }
  },
});
