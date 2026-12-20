/* روديو درايف 02 — إعلان فخم (2026-12-20، طلب مصطفى بجروب فوتين: «افخم منه بكابشن تاني وما يكون غامض وبموسيقى فايرل… يخلي الواحد يتواصل»)
   نفس محرّك 01 (لقطات ملء الشاشة + كابشن مرسوم + انتقال بين المراحل)، بهوية روديو: أسود + كروم فضي + أزرق.
   الكابشن «لمعة الكروم» (اختاره مصطفى، الشكل 1): Reem Kufi عريض بالنص بتعبئة كروم وظل أسود، وفوقه سطر إنجليزي صغير Cinzel
   بين خطين كروم؛ السطر يطلع من تحت خطه وتعبره لمعة وحدة.
   الانتقال «ومضة الفلاش» (الجديد هالمرة): اللقطة تندفع لقدّام بزوم شعاعي وتبيضّ بومضة كاميرا وخط ضوء أفقي أزرق،
   واللي بعدها تستقر من زوم — على ضربات الفونك. */

const R = window.R = (() => {
  const W = 1080, H = 1920;
  const hx = h => { const n = parseInt(h.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const a = (h, al) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${al})`; };
  const clamp = (v, lo = 0, hi = 1) => v < lo ? lo : v > hi ? hi : v;
  const prog = (t, x, y) => clamp((t - x) / (y - x));
  const eo = k => k >= 1 ? 1 : k <= 0 ? 0 : 1 - Math.pow(2, -10 * k);
  const qo = k => 1 - Math.pow(1 - clamp(k), 4);
  const sio = k => -(Math.cos(Math.PI * clamp(k)) - 1) / 2;
  const cio = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const lerp = (x, y, k) => x + (y - x) * k;
  const C = { deep: '#06070A', navy: '#0D1016', royal: '#3B55F5', blue: '#3B55F5', blueL: '#A9B6FF', gold: '#D9DEE5', goldL: '#F3F5F8', goldD: '#8E96A3', paper: '#F2F4F7', ink: '#06070A' };
  const AR = 'Readex Pro', KU = 'Readex Pro', EN = 'Archivo', NUM = 'Archivo';

  function txt(X, str, x, y, o = {}) {
    X.save();
    X.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${o.size || 60}px "${o.family || AR}"`;
    try { X.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
    X.direction = o.dir || (/[؀-ۿ]/.test(str) ? 'rtl' : 'ltr'); X.textAlign = o.align || 'center'; X.textBaseline = 'alphabetic';
    if (o.alpha != null) X.globalAlpha *= clamp(o.alpha);
    if (o.shadow) { X.shadowColor = o.shadow.color || 'rgba(0,0,0,.5)'; X.shadowBlur = o.shadow.blur ?? 20; X.shadowOffsetY = o.shadow.y ?? 6; }
    X.fillStyle = o.color || '#fff'; X.fillText(str, x, y);
    const w = X.measureText(str).width; X.restore(); return w;
  }
  function measure(X, str, o = {}) {
    X.save(); X.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${o.size || 60}px "${o.family || AR}"`;
    try { X.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
    const w = X.measureText(str).width; X.restore(); return w;
  }
  function cover(X, img, x, y, w, h, fx = .5, fy = .5, z = 1) {
    if (!img) return;
    const s = Math.max(w / img.width, h / img.height) * z, dw = img.width * s, dh = img.height * s;
    X.drawImage(img, x + (w - dw) * fx, y + (h - dh) * fy, dw, dh);
  }

  /* ── لقطات الفيديو: فريمات JPEG تتحمّل قبل كل فريم ── */
  const FOOT = { idx: {}, cache: new Map(), uses: [], LIM: 24, LIMK: 140 };
  const FURL = (n, i) => new URL(`../footage/${n}/f_${String(i).padStart(4, '0')}.jpg`, import.meta.url).href;
  async function footInit() { FOOT.idx = await (await fetch(new URL('../footage/index.json', import.meta.url).href, { cache: 'no-store' })).json(); }
  const fidx = (u, t) => { const c = FOOT.idx[u.name]; return Math.max(0, Math.min(c.n - 1, Math.round((t - u.a) * (u.speed || 1) * c.fps))); };
  function fload(url, keep) {
    let e = FOOT.cache.get(url);
    if (e) { FOOT.cache.delete(url); FOOT.cache.set(url, e); if (keep) e.keep = true; return e.p; }
    e = { img: null, keep: !!keep };
    e.p = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; })
      .then(im => im && im.decode ? im.decode().then(() => im, () => im) : im).then(im => { e.img = im; return im; });
    FOOT.cache.set(url, e); return e.p;
  }
  function ftrim() {
    const lim = [...FOOT.cache.values()].some(e => e.keep) ? FOOT.LIMK : FOOT.LIM;
    for (const [k, e] of FOOT.cache) { if (FOOT.cache.size <= lim) break; if (!e.keep || FOOT.cache.size > FOOT.LIMK) FOOT.cache.delete(k); }
  }
  async function prefetch(t, keep) {
    const urls = new Set();
    for (const u of FOOT.uses) if (t >= u.a - .7 && t <= u.b + .7) for (const dt of (keep ? [0] : [-.034, 0, .034])) urls.add(FURL(u.name, fidx(u, t + dt)));
    await Promise.all([...urls].map(u => fload(u, keep)));
    ftrim();
  }
  function vframe(u, t) {
    const e = FOOT.cache.get(FURL(u.name, fidx(u, t)));
    if (e && e.img) return e.img;
    const pre = `/footage/${u.name}/`; let best = null;
    for (const [k, v] of FOOT.cache) if (v.img && k.includes(pre)) best = v.img;
    return best;
  }
  // u.a = بداية تشغيل اللقطة؛ اللقطة اللي تنقلب صفحتها تكمل تشتغل لين تخلص القلبة (b + TURN)
  function foot(shots, start, end) {
    shots.forEach((sh, i) => { if (!sh.vid) return; sh.use = { name: sh.vid, a: sh.t < 0 ? start : sh.t, b: (shots[i + 1] ? shots[i + 1].t : end) + TURN, speed: sh.speed || 1 }; FOOT.uses.push(sh.use); });
  }

  function fdraw(X, sh, t, f) {
    const im = sh.vid ? vframe(sh.use, t) : null;
    if (im) { X.save(); if (sh.flip) { X.translate(W, 0); X.scale(-1, 1); } cover(X, im, 0, 0, W, H, f[0], f[1], f[2]); X.restore(); }   // flip: مرآة (عشان الوجه ما يجي تحت الشعار)
    else { X.fillStyle = C.deep; X.fillRect(0, 0, W, H); }
    if (sh.dim) { X.fillStyle = a(C.deep, sh.dim); X.fillRect(0, 0, W, H); }
  }
  /* تعتيم أعلى (للشعار) وأسفل (للكابشن) بأسود روديو */
  function scrim(X) {
    let g = X.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, a(C.deep, .55)); g.addColorStop(1, a(C.deep, 0));
    X.fillStyle = g; X.fillRect(0, 0, W, 420);
    g = X.createLinearGradient(0, 860, 0, H); g.addColorStop(0, a(C.deep, 0)); g.addColorStop(.3, a(C.deep, .5)); g.addColorStop(.6, a(C.deep, .8)); g.addColorStop(1, a(C.deep, .9));
    X.fillStyle = g; X.fillRect(0, 860, W, H - 860);
  }

  /* ── الانتقال بين المراحل: «ومضة الفلاش» — k: 0..1
     النص الأول: اللقطة الحالية تندفع لقدّام (زوم 1→1.2) بنسخ مكبّرة شفافة (زوم شعاعي) والشاشة تبيضّ؛
     النص الثاني: اللقطة الجاية تطلع من الومضة وتستقر من زوم 1.14→1، وخط ضوء أفقي (أنامورفيك) أزرق يلمع وينطفي ── */
  function grab(X) {
    const c = X.canvas;
    if (!R.off || R.off.width !== c.width || R.off.height !== c.height) { R.off = document.createElement('canvas'); R.off.width = c.width; R.off.height = c.height; R.offX = R.off.getContext('2d'); }
    R.offX.setTransform(1, 0, 0, 1, 0, 0); R.offX.clearRect(0, 0, c.width, c.height); R.offX.drawImage(c, 0, 0); return R.off;
  }
  function zblur(X, img, z, spread, n) {
    X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const cw = X.canvas.width, ch = X.canvas.height;
    for (let i = 0; i < n; i++) {
      const s = z * (1 + spread * i / Math.max(1, n - 1)); X.globalAlpha = i === 0 ? 1 : .42 * (1 - i / n);
      X.drawImage(img, cw / 2 - cw * s / 2, ch * .47 - ch * s * .47, cw * s, ch * s);
    }
    X.restore();
  }
  function trFlash(X, k, cur, nxt) {
    const M = .42;
    if (k < M) { const q = k / M, e = q * q * q; cur(); zblur(X, grab(X), 1 + .2 * e, .07 * e, 6); }
    else { const q = (k - M) / (1 - M), e = 1 - Math.pow(1 - q, 3); nxt(); zblur(X, grab(X), 1.14 - .14 * e, .06 * (1 - e), 5); }
    const fl = k < M ? Math.pow(k / M, 2.2) * .72 : .72 * Math.pow(1 - (k - M) / (1 - M), 2.4);
    X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const cw = X.canvas.width, ch = X.canvas.height, sc = cw / W;
    X.fillStyle = `rgba(246,248,255,${fl})`; X.fillRect(0, 0, cw, ch);
    const ks = Math.max(0, 1 - Math.abs(k - M) / .34);                       // خط الضوء الأفقي
    if (ks > 0) {
      const y = ch * .47, g = X.createLinearGradient(0, 0, cw, 0);
      g.addColorStop(0, 'rgba(120,145,255,0)'); g.addColorStop(.5, `rgba(235,240,255,${.95 * ks})`); g.addColorStop(1, 'rgba(120,145,255,0)');
      X.shadowColor = a(C.blue, .95 * ks); X.shadowBlur = 40 * sc;
      X.fillStyle = g; X.fillRect(0, y - 3 * sc, cw, 6 * sc);
      X.globalAlpha = .5 * ks; X.fillRect(0, y - 16 * sc, cw, 32 * sc);
    }
    X.restore();
  }
  const tdur = () => .5;
  function trans(X, k, cur, nxt) { if (k <= 0) return cur(); if (k >= 1) return nxt(); trFlash(X, k, cur, nxt); }

  /* تتابع لقطات ملء الشاشة: [{t, vid, f0, f1, turn}] — turn=true: بداية مرحلة جديدة (انتقال) وغيرها قطع نظيف على الكلمة */
  const TURN = .55;                                       // أقصى مدة انتقال (تمديد تشغيل اللقطة)
  function shotF(ctx, shots, n, t, endT) {
    const sh = shots[n], s = sh.t < 0 ? ctx.scene.start : sh.t, e = (shots[n + 1]?.t ?? endT ?? s + 3) + TURN, k = sio(prog(t, s, e));
    const f = sh.f0.map((v, j) => lerp(v, (sh.f1 || sh.f0)[j], k));
    if (n > 0 && !sh.turn) f[2] *= 1 + .045 * (1 - eo(prog(t, s, s + .45)));   // قطع: زوم صغير يستقر
    return f;
  }
  function fseq(X, ctx, t, shots, endT) {
    let i = 0; while (i + 1 < shots.length && t >= shots[i + 1].t) i++;
    const S = shots[i], D = tdur();
    const page = n => { fdraw(X, shots[n], t, shotF(ctx, shots, n, t, endT)); scrim(X); };
    const cur = () => page(i - 1), nxt = () => page(i);
    if (i > 0 && S.turn && t < S.t + D) trans(X, prog(t, S.t, S.t + D), cur, nxt);
    else nxt();
    if (R.capDraw) R.capDraw(X, t);
    return i;
  }

  /* لف السطر (عربي) بعرض أقصى — وما يخلي كلمة يتيمة بالسطر الثاني */
  const WRAP = new Map();
  function wrap(X, text, maxW, o) {
    const key = [text, maxW, o.size, o.family].join('|'); let L = WRAP.get(key); if (L) return L;
    L = []; let line = '';
    for (const w of text.split(/\s+/)) { const tr = line ? line + ' ' + w : w; if (line && measure(X, tr, o) > maxW) { L.push(line); line = w; } else line = tr; }
    if (line) L.push(line);
    if (L.length === 2 && !L[1].includes(' ')) { const p = L[0].split(' '); if (p.length > 2) { L[1] = p.pop() + ' ' + L[1]; L[0] = p.join(' '); } }
    for (let i = 0; i + 1 < L.length; i++) {                     // لا يخلص السطر بحرف ربط («أو»، «على»…) — ينزل مع كلمته
      const p = L[i].split(' '), last = p[p.length - 1];
      if (p.length > 1 && /^(أو|و|على|في|عن|مع|ما|لا|من|إلى)$/.test(last) && measure(X, last + ' ' + L[i + 1], o) <= maxW) { p.pop(); L[i] = p.join(' '); L[i + 1] = last + ' ' + L[i + 1]; }
    }
    WRAP.set(key, L); return L;
  }
  function badge(X, cx, cy, r) {                                // شعار RD (خلفيته سودا وحلقاته فضية) بشارة سودا بظل
    X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 22; X.shadowOffsetY = 6;
    X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fillStyle = '#000'; X.fill(); X.restore();
    X.save(); X.beginPath(); X.arc(cx, cy, r, 0, 7); X.clip(); X.drawImage(R.logo, cx - r * 1.03, cy - r * 1.03, r * 2.06, r * 2.06); X.restore();
  }
  return { badge, W, H, C, AR, KU, EN, NUM, a, clamp, prog, eo, qo, sio, cio, lerp, txt, measure, cover, footInit, prefetch, foot, fseq, fdraw, vframe, scrim, wrap, trans, tdur, TURN };
})();
MOTION.prefetch = (t, keep) => R.prefetch(t, keep);

/* ── الكابشن «لمعة الكروم» — المقاطع من النص المعتمد بالحرف (أرقام كلمات script.json)، والتوقيت من الصوت؛ أول مقطع ظاهر من أول فريم.
   k: السطر الإنجليزي الصغير فوق الكلام (من نبذتهم وإطارات لوحاتهم) — يبقى ثابت لين يتغيّر. */
const CAPS = [
  { line: 'l1', a: 0, b: 1, first: true, k: 'LUXURY AUTOMOTIVE PROTECTION' },
  { line: 'l1', a: 2, b: 7, brk: 3, k: 'LUXURY AUTOMOTIVE PROTECTION' },
  { line: 'l2', a: 0, b: 2, k: 'STAY SAFE WITH US' },
  { line: 'l2', a: 3, b: 5, k: 'PAINT PROTECTION FILM' }, { line: 'l2', a: 6, b: 8, k: 'PAINT PROTECTION FILM' },
  { line: 'l3', a: 0, b: 2, k: 'COLOR CHANGE' }, { line: 'l3', a: 3, b: 5, k: 'COLOR CHANGE' }, { line: 'l3', a: 6, b: 8, k: 'COLOR CHANGE' },
  { line: 'l4', a: 0, b: 2, brk: 2, k: 'TINT · CERAMIC' }, { line: 'l4', a: 3, b: 5, k: 'DETAILING' },
  { line: 'l5', a: 0, b: 2, brk: 2, k: 'RODEO DRIVE' },
]
const LK = { family: 'Reem Kufi', weight: 700, size: 108, small: 92, maxW: 960, lh: 122, y0: 1392, ky: 1262 };
const clean = s => s.replace(/[.،,:]+$/u, '');   // بلا نقطة/فاصلة/نقطتين بآخر المقطع (؟ تبقى)
// Reem Kufi يرفع نقطتين الياء قبل الحاء فتنقرا «تحميها» ← كشيدة بينهم ترجّع النقط تحت (نفس الكلمة)
const disp = s => s.replace(/يح/g, 'يـح');

/* نص كروم على كانفس جانبي (بلا ظل — الظل ينرسم وقت الرسم): تدرّج أبيض ← فضي فاتح ← فضي */
function chromeText(str, size, o = {}) {
  const f = { family: o.family || LK.family, weight: o.weight || LK.weight, size, ls: o.ls || 0 };
  const m = document.createElement('canvas').getContext('2d'), w = Math.ceil(R.measure(m, str, f)) + 80, h = Math.ceil(size * 1.9);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const X = c.getContext('2d');
  const base = Math.round(h * .66);
  const g = X.createLinearGradient(0, base - size * .8, 0, base + size * .2);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(.55, '#F1F3F6'); g.addColorStop(1, '#B9C0CA');
  R.txt(X, str, w / 2, base, { ...f, color: g, align: 'center', dir: o.dir });
  return { c, w, h, base };
}
function shineDraw(X, T, x, y, k, al) {                // يرسم نص الكروم، ولمعة مايلة تعبره مرة (من اليمين لليسار) لما 0<k<1
  X.save(); X.globalAlpha *= al;
  X.shadowColor = 'rgba(0,0,0,.62)'; X.shadowBlur = 28; X.shadowOffsetY = 6;
  X.drawImage(T.c, x - T.w / 2, y - T.base); X.restore();
  if (k <= 0 || k >= 1) return;
  if (!R.shC) { R.shC = document.createElement('canvas'); R.shX = R.shC.getContext('2d'); }
  const c = R.shC, S = R.shX; if (c.width < T.w || c.height < T.h) { c.width = Math.max(c.width, T.w); c.height = Math.max(c.height, T.h); }
  S.setTransform(1, 0, 0, 1, 0, 0); S.globalCompositeOperation = 'source-over'; S.clearRect(0, 0, c.width, c.height);
  S.drawImage(T.c, 0, 0); S.globalCompositeOperation = 'source-in';
  const sx = T.w + 120 - R.sio(k) * (T.w + 240), g = S.createLinearGradient(sx - 70, 0, sx + 70, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  S.setTransform(1, 0, -.32, 1, T.h * .16, 0); S.fillStyle = g; S.fillRect(-T.h, 0, T.w + T.h * 2, T.h);
  S.setTransform(1, 0, 0, 1, 0, 0); S.globalCompositeOperation = 'source-over';
  X.save(); X.globalAlpha *= al * .9; X.globalCompositeOperation = 'lighter'; X.drawImage(c, 0, 0, T.w, T.h, x - T.w / 2, y - T.base, T.w, T.h); X.restore();
}
function kicker(X, c, t, kout) {                       // السطر الإنجليزي بين خطين كروم: يدخل بتباعد حروف يضيق، ويبقى لين يتغيّر
  if (!c.k) return;
  const { prog, eo } = R, k = c.kfirst ? 1 : eo(prog(t, c.ks - .1, c.ks + .5)), ko = c.kout != null ? R.qo(prog(t, c.kout - .26, c.kout - .1)) : kout;
  const al = k * (1 - ko); if (al <= 0) return;
  const ls = 9 + 10 * (1 - k), f = { family: 'Cinzel', weight: 700, size: 30, ls }, w = R.measure(X, c.k, f) - ls, y = LK.ky;
  R.txt(X, c.k, 540 + ls / 2, y, { ...f, color: R.C.gold, alpha: al, dir: 'ltr', shadow: { blur: 14, y: 2, color: 'rgba(0,0,0,.6)' } });
  const rl = 60 * eo(prog(t, c.ks + .05, c.ks + .55)) * (c.kfirst ? 0 : 1) + (c.kfirst ? 60 : 0);
  X.save(); X.globalAlpha *= al; X.strokeStyle = R.C.gold; X.lineWidth = 2; X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 8;
  X.beginPath(); X.moveTo(540 - w / 2 - 24, y - 10); X.lineTo(540 - w / 2 - 24 - rl, y - 10); X.moveTo(540 + w / 2 + 24, y - 10); X.lineTo(540 + w / 2 + 24 + rl, y - 10); X.stroke();
  X.restore();
}

function capDraw(X, t) {
  const { prog, eo, qo, W } = R, L = LK;
  let ci = -1; R.CAPS.forEach((c, i) => { if (c.first || t >= c.s - .12) ci = i; });
  if (ci < 0) return;
  const c = R.CAPS[ci];
  const kout = c.next != null ? qo(prog(t, c.next - .26, c.next - .1)) : qo(prog(t, R.outroS - .1, R.outroS + .14));   // الأخير يبقى لين ومضة الختام
  kicker(X, c, t, qo(prog(t, R.outroS - .1, R.outroS + .14)));
  if (kout >= 1) return;
  c.T.forEach((T, i) => {
    const k = c.first ? 1 : eo(prog(t, c.s - .08 + i * .1, c.s + .36 + i * .1)); if (k <= 0) return;
    const y = L.y0 + i * L.lh, oy = (1 - k) * c.size * 1.0 - kout * c.size * .35;
    X.save(); X.beginPath(); X.rect(0, y - c.size * 1.3, W, c.size * 1.75); X.clip();
    const ks = prog(t, c.s + .22 + i * .12, c.s + .9 + i * .12);
    shineDraw(X, T, 540, y + oy, c.first ? prog(t, .25, .95) : ks, 1 - kout);
    X.restore();
  });
}

MOTION.stage({
  window: () => null,
  async setup(ctx) {
    for (const f of ['700 108px "Reem Kufi"', '700 92px "Reem Kufi"', '700 30px "Cinzel"', '700 70px "Readex Pro"', '500 30px "Readex Pro"', '700 60px "Archivo"', '600 26px "Archivo"'])
      await document.fonts.load(f);
    await R.footInit();
    R.logo = ctx.img('logo');
    const words = {}; ctx.timeline.vo.forEach(v => { words[v.id] = v.text.trim().split(/\s+/); });
    const X = document.createElement('canvas').getContext('2d');   // للقياس بس
    const L = LK;
    R.CAPS = CAPS.map(c => {
      const ws = words[c.line].slice(c.a, c.b + 1), text = clean(ws.join(' '));
      let lines = (c.brk ? [clean(ws.slice(0, c.brk).join(' ')), clean(ws.slice(c.brk).join(' '))] : [text]).map(disp);
      let size = L.size; const fit = () => Math.max(...lines.map(ln => R.measure(X, ln, { family: L.family, weight: L.weight, size })));
      while (size > 72 && fit() > L.maxW) size -= 2;
      return { ...c, text, lines, size, T: lines.map(ln => chromeText(ln, size)), s: ctx.wordTime(c.line, c.a).s };
    });
    R.CAPS.forEach((c, i) => {                                   // السطر الإنجليزي: يدخل مع أول مقطع بمجموعته، ويطلع قبل مقطع بسطر غيره
      const p = R.CAPS[i - 1];
      c.ks = p && p.k === c.k ? p.ks : c.s; c.kfirst = p && p.k === c.k ? p.kfirst : !!c.first;
    });
    R.CAPS.forEach((c, i) => { const n = R.CAPS[i + 1]; c.kout = n && n.k !== c.k ? n.s : (n ? null : null); });
    R.CAPS.forEach((c, i) => { c.next = R.CAPS[i + 1]?.s; });
    this.outroS = R.outroS = ctx.timeline.scenes.find(s => s.id === 'outro').start;
  },
  under() { },
  over(t, lt, ctx) {
    const { X } = ctx, { prog, qo } = R;
    const lg = 1 - qo(prog(t, this.outroS - .1, this.outroS + .14));   // الختام فيه الشعار كبير
    if (lg <= 0) return;
    X.save(); X.globalAlpha = lg; R.badge(X, 968, 190, 64); X.restore();
  }
});
R.capDraw = capDraw; R.chromeText = chromeText; R.shineDraw = shineDraw;
