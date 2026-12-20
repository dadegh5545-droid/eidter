/* Any Business 08 v3 — «السوشال ميديا في تطبيق واحد» (بعد ملاحظات العميل 2026-12-14).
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
        return { clip: b ? { x: b.x - 60, y: b.base - S * 1.32, w: b.w + 120, h: S * 2.0 } : undefined, dy, color: o.colorOf ? o.colorOf(i) : undefined, shadow: o.shadow };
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
    X.save(); X.font = `700 ${o.size || 26}px "${o.family || 'IBM Plex Sans Arabic'}"`; const w = X.measureText(str).width + (o.pad || 22) * 2, h = (o.size || 26) * 1.75;
    const x0 = o.align === 'left' ? x : o.align === 'center' ? x - w / 2 : x - w;
    if (o.alpha != null) X.globalAlpha *= o.alpha;
    X.fillStyle = o.fill || a(ctx.P.mint, .22); rr(X, x0, y - h / 2, w, h, o.r ?? 8); X.fill();
    X.restore();
    ctx.text(X, str, x0 + w / 2, y + (o.size || 26) * .36, { family: 'body', weight: 700, size: o.size || 26, color: o.color || ctx.P.teal, alpha: o.alpha });
    return w;
  }

  /* ── شعارات المنصات: Simple Icons 16.41 (CC0)، مسارات viewBox 24 ── */
  const LOGO = {"tt": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "ig": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "fb": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "yt": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "x": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", "gg": "M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998zm19.4643-6.0004L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644zM7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z"};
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
    X.restore(); return true;
  }

  /* ── المنصات: اسم + لون الهوية + الشعار ── */
  const PL = {
    tt: { name: 'تيك توك', c: '#0B0B0D', ink: '#FFFFFF', tt: true },
    ig: { name: 'إنستغرام', c: '#DD2A7B', ink: '#FFFFFF', grad: ['#F9A23B', '#E1306C', '#8A3AB9'] },
    fb: { name: 'فيسبوك', c: '#1877F2', ink: '#FFFFFF' },
    yt: { name: 'يوتيوب', c: '#FF0033', ink: '#FFFFFF' },
    x: { name: 'إكس', c: '#F4F4F2', ink: '#0B0B0D' },
    gg: { name: 'إعلانات قوقل', c: '#FFFFFF', ink: '#1F1F1F', lc: '#4285F4' },
    web: { name: 'موقعك', c: '#6FDCC9', ink: '#0A1F26', ic: 'web' },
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
      } else if (has) {                                         // أفقي: الشعار يمين والاسم بالباقي
        const ls = o.logo || h * .46;
        mark(X, id, x + w - h * .5, y + h / 2, ls, { color: ghost ? a('#F4EFE6', .5) : undefined, alpha: tk, tt: !ghost });
        tx = x + (w - h * .82) / 2;
      }
      if (p.tt && !has && !ghost) { ctx.text(X, p.name, tx - 3, ty - 2, { family: 'display', weight: 800, size, color: '#25F4EE', alpha: tk * .9 }); ctx.text(X, p.name, tx + 3, ty + 2, { family: 'display', weight: 800, size, color: '#FE2C55', alpha: tk * .9 }); }
      ctx.text(X, p.name, tx, ty, { family: 'display', weight: 800, size, color: col, alpha: tk });
    }
    X.restore();
  }
  /* وقت كلمة بنصّها (أثبت من الرقم لو التفريغ قسم الكلمات غير): يدوّر أول كلمة فيها needle، وإلا الرقم */
  const norm = w => (w || '').replace(/[\u064B-\u0652\u0640،,.؟?…!]/g, '').replace(/[أإآ]/g, 'ا');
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
        X.fillStyle = a(P.pink, .85); rr(X, xr - wv * kh, yb + 5, wv * kh, 8, 4); X.fill();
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
      const kr = gh * .4, kx = lerp(gx + gw - gh / 2, gx + gh / 2, kt);
      X.save(); X.shadowColor = 'rgba(0,0,0,.25)'; X.shadowBlur = 6; X.shadowOffsetY = 2; X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(kx, gy + gh / 2, kr, 0, 7); X.fill(); X.restore();
    }
    X.restore();
    if (o.tap) { const tp = o.tap, kc = prog(t, tp.at - .55, tp.at), kk = prog(t, tp.at, tp.at + .5);
      if (kc > 0 && kk < 1) cursor(X, lerp(ix(tp.x) + 170, ix(tp.x), qio(kc)), lerp(iy(tp.y) + 230, iy(tp.y), qio(kc)), kk > 0 ? kk : 0, { ring: P.pink }); }
    X.restore();
    // الوسم فوق الكرت: شعار AB + «من داخل التطبيق»
    const kl = eo(prog(t, o.t0 + .2, o.t0 + .65)) * (1 - kout); if (kl > 0) {
      const ty = y0 - 62 + (1 - kl) * 16;
      X.save(); X.globalAlpha *= kl; X.font = '800 30px "Noto Kufi Arabic"'; const tw = X.measureText('من داخل التطبيق').width;
      const bw = tw + 120; X.fillStyle = a(P.mint, .16); rr(X, 540 - bw / 2, ty - 30, bw, 60, 30); X.fill(); X.restore();
      logo(X, ctx, 540 + bw / 2 - 34, ty, 40, { alpha: kl, shadow: false });
      ctx.text(X, 'من داخل التطبيق', 540 - 26, ty + 11, { family: 'display', weight: 800, size: 30, color: P.mint, alpha: kl });
    }
  }

  return { photo, W, H, a, mix, rr, clamp, prog, eo, eio, co, qio, lerp, bg, head, kick, card, icon, ICONS, logo, cursor, tag, lay, PL, plat, plFill, wf, LOGO, mark, proof };
})();

/* ── الستيج: هيدر الفصول ── */
let CHAPTERS = null;   // تنحسب من التايملاين: 01 حساباتك (connect→create)، 02 محتواك (create→inbox)، 03 رسايلك (inbox→outro)
MOTION.stage({
  window: () => null,
  setup(ctx) { },
  under(t, lt, ctx) { },
  over(t, lt, ctx) {
    const { X, P } = ctx, { eo, prog, a } = AB;
    if (!CHAPTERS) { const sc = id => ctx.timeline.scenes.find(s => s.id === id); CHAPTERS = [[sc('connect').start, sc('create').start, '01', 'حساباتك'], [sc('create').start, sc('inbox').start, '02', 'محتواك'], [sc('inbox').start, sc('outro').start, '03', 'رسايلك']]; }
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
