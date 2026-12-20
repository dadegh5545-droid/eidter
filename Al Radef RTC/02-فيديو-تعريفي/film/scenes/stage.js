/* Al Radef RTC 02 — فيديو تعريفي (2026-12-16) — نفس هوية 01 (مخطط هندسي) + الجديد: «من المخطط للحقيقة»
   (لقطة ترتسم أول خطوط مخطط ذهبية على ورق كحلي — خطوط حقيقية من حواف نفس اللقطة tools/edges.py — تطلع من تحت لفوق كأنها تنبني،
   وبعدين الصورة الحقيقية تنكشف تحت خط مسح ذهبي). الافتتاح والتسليم والختام.
   مكتبة مشتركة (window.R) + ستيج بلا نافذة.
   الشكل: «مخطط هندسي» (اختيار المستخدم رقم 1) — زوايا ذهبية رفيعة بأطراف الشاشة، وفوق الكابشن خط قياس ذهبي بأطراف وتدريج
   مع رقم الخدمة واسمها، والكلام (Changa) يطلع سطر سطر من تحت خطه. بلا كبسولات ولا تمييز كلمات ولا ارتداد.
   اللقطات: فيديو حقيقي (Pexels) ملء الشاشة — فريماتها في film/footage (tools/footage.py) وتنرسم عبر tools/render_v.js
   (MOTION.prefetch قبل كل فريم). نفس نظام كمارا (fseq): قطع نظيف على الكلمة بزوم صغير يستقر، أو ويب بموشن بلير بين الأقسام. */

const R = window.R = (() => {
  const W = 1080, H = 1920;
  const hx = h => { const n = parseInt(h.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const a = (h, al) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${al})`; };
  const clamp = (v, lo = 0, hi = 1) => v < lo ? lo : v > hi ? hi : v;
  const prog = (t, x, y) => clamp((t - x) / (y - x));
  const eo = k => k >= 1 ? 1 : k <= 0 ? 0 : 1 - Math.pow(2, -10 * k);
  const qo = k => 1 - Math.pow(1 - clamp(k), 4);
  const sio = k => -(Math.cos(Math.PI * clamp(k)) - 1) / 2;
  const lerp = (x, y, k) => x + (y - x) * k;
  const C = { navy: '#0E2A78', deep: '#071330', red: '#D7161E', gold: '#E9B93C', goldL: '#FFE08A', goldD: '#A8791A', mut: '#A9B8D6', ink: '#FFFFFF' };
  const F = 'Changa';

  function txt(X, str, x, y, o = {}) {
    X.save();
    X.font = `${o.weight ?? 700} ${o.size || 60}px "${o.family || F}"`;
    try { X.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
    X.direction = o.dir || (/[؀-ۿ]/.test(str) ? 'rtl' : 'ltr'); X.textAlign = o.align || 'center'; X.textBaseline = 'alphabetic';
    if (o.alpha != null) X.globalAlpha *= clamp(o.alpha);
    if (o.shadow) { X.shadowColor = o.shadow.color || 'rgba(0,0,0,.5)'; X.shadowBlur = o.shadow.blur ?? 20; X.shadowOffsetY = o.shadow.y ?? 6; }
    X.fillStyle = o.color || '#fff'; X.fillText(str, x, y);
    const w = X.measureText(str).width; X.restore(); return w;
  }
  function measure(X, str, o = {}) {
    X.save(); X.font = `${o.weight ?? 700} ${o.size || 60}px "${o.family || F}"`;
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
  function foot(shots, start, end) {
    shots.forEach((sh, i) => { if (!sh.vid) return; sh.use = { name: sh.vid, a: sh.bp ? sh.bp.r0 : sh.t < 0 ? start : sh.t, b: shots[i + 1] ? shots[i + 1].t : end, speed: sh.speed || 1 }; FOOT.uses.push(sh.use); });
  }

  /* لمبة تومض (لقطة «كهرباء معطّلة»): ظلمة متقطعة ثابتة (نفس النتيجة كل رندر) */
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  function flick(t) { const st = Math.floor(t * 15), r = hash(st); return r > .7 ? .78 : r > .56 ? .4 : 0; }

  const FWHIP = .3;
  function fdraw(X, sh, t, f, dx = 0) {
    const im = sh.vid ? vframe(sh.use, t) : null;
    X.save(); X.translate(dx, 0);
    if (im) cover(X, im, 0, 0, W, H, f[0], f[1], f[2]); else { X.fillStyle = C.deep; X.fillRect(0, 0, W, H); }
    if (sh.flicker) { const d = flick(t); if (d > 0) { X.fillStyle = `rgba(0,0,0,${d})`; X.fillRect(0, 0, W, H); } }
    X.restore();
  }
  /* تعتيم أعلى (للشعار) وأسفل (للكابشن) بلون كحلي غامق */
  function scrim(X) {
    let g = X.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, a(C.deep, .5)); g.addColorStop(1, a(C.deep, 0));
    X.fillStyle = g; X.fillRect(0, 0, W, 460);
    g = X.createLinearGradient(0, 860, 0, H); g.addColorStop(0, a(C.deep, 0)); g.addColorStop(.36, a(C.deep, .5)); g.addColorStop(.7, a(C.deep, .82)); g.addColorStop(1, a(C.deep, .9));
    X.fillStyle = g; X.fillRect(0, 860, W, H - 860);
  }
  /* ── «من المخطط للحقيقة»: sh.bp = {img, d0, d1, r0, r1} — d: الخطوط ترتسم من تحت لفوق، r: الصورة الحقيقية تنكشف تحت خط مسح ── */
  function paper(X, kg) {
    X.fillStyle = C.deep; X.fillRect(0, 0, W, H);
    if (kg <= 0) return;
    X.save(); X.fillStyle = C.goldL;
    for (let x = 30; x < W; x += 60) { X.globalAlpha = (x - 30) % 240 ? .05 : .1; X.fillRect(x, 0, 1, H); }
    for (let y = 30; y < H; y += 60) { X.globalAlpha = (y - 30) % 240 ? .05 : .1; X.fillRect(0, y, W, 1); }
    X.restore();
  }
  function scanLine(X, y, al, hot) {
    if (al <= 0 || y < -10 || y > H + 10) return;
    X.save(); X.globalAlpha = al;
    const g = X.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, a(C.goldL, 0)); g.addColorStop(.15, a(C.goldL, 1)); g.addColorStop(.85, a(C.goldL, 1)); g.addColorStop(1, a(C.goldL, 0));
    X.shadowColor = C.gold; X.shadowBlur = hot ? 26 : 16; X.fillStyle = g; X.fillRect(0, y - 1.5, W, 3);
    const h = X.createLinearGradient(0, y, 0, y + (hot ? 90 : 60)); h.addColorStop(0, a(C.gold, hot ? .22 : .14)); h.addColorStop(1, a(C.gold, 0));
    X.shadowBlur = 0; X.fillStyle = h; X.fillRect(0, y, W, hot ? 90 : 60);
    X.restore();
  }
  function bpDraw(X, ctx, sh, t, f) {
    const B = sh.bp, kd = sio(prog(t, B.d0, B.d1)), er = sio(prog(t, B.r0, B.r1));
    paper(X, 1);
    const yr = H * (1 - er);
    if (er > 0) { X.save(); X.beginPath(); X.rect(0, yr, W, H - yr); X.clip(); fdraw(X, sh, t, f); X.restore(); }
    const la = 1 - .5 * er - .5 * qo(prog(t, B.r1, B.r1 + .7));
    const yd = H * (1 - kd);
    if (la > 0 && kd > 0) {
      X.save(); X.globalAlpha = la; X.beginPath(); X.rect(0, yd, W, H - yd); X.clip();
      X.shadowColor = a(C.gold, .9); X.shadowBlur = 7;
      cover(X, ctx.img(B.img), 0, 0, W, H, f[0], f[1], f[2]);
      X.restore();
    }
    if (kd > 0 && kd < 1) scanLine(X, yd, Math.min(1, (1 - kd) * 6), false);
    if (er > 0 && er < 1) scanLine(X, yr, Math.min(1, (1 - er) * 5), true);
  }
  /* تتابع لقطات ملء الشاشة: [{t, vid, f0, f1, tr:'whip'|'cut', kick, flicker}] — t<0 = من بداية المشهد */
  function fseq(X, ctx, t, shots, endT) {
    let i = 0; while (i + 1 < shots.length && t >= shots[i + 1].t) i++;
    const st0 = sh => sh.t < 0 ? ctx.scene.start : sh.t;
    const kf = n => {
      const sh = shots[n], s = st0(sh), e = (shots[n + 1]?.t ?? endT ?? s + 3) + FWHIP, k = sio(prog(t, s, e));
      const f = sh.f0.map((v, j) => lerp(v, (sh.f1 || sh.f0)[j], k));
      if (sh.kick) f[2] *= 1 + sh.kick * (1 - eo(prog(t, s, s + 1.4)));
      if (n > 0 && (sh.tr || 'cut') === 'cut') f[2] *= 1 + .05 * (1 - eo(prog(t, s, s + .45)));
      return f;
    };
    const S = shots[i], whip = i > 0 && S.tr === 'whip', e = whip ? eo(prog(t, S.t, S.t + FWHIP)) : 1;
    if (whip && e < 1) {
      fdraw(X, shots[i - 1], t, kf(i - 1), e * W * .5);
      X.save(); X.fillStyle = a(C.deep, .35 * e); X.fillRect(0, 0, W, H); X.restore();
      fdraw(X, S, t, kf(i), -(1 - e) * W);
    } else if (S.bp) bpDraw(X, ctx, S, t, kf(i)); else fdraw(X, S, t, kf(i));
    scrim(X);
    return { i, e };
  }
  const fblurWins = (shots, start) => shots.filter(s => s.t > 0 && s.tr === 'whip').map(s => [s.t - start - .02, s.t - start + .24]);

  /* ── عناصر المخطط الهندسي ── */
  // زوايا ذهبية (L) بأطراف الشاشة — k يرسمها من الركن للخارج
  function corners(X, k, al = 1) {
    if (k <= 0 || al <= 0) return;
    const m = 44, L = 58 * qo(k);
    X.save(); X.globalAlpha = al; X.strokeStyle = C.gold; X.lineWidth = 3; X.lineCap = 'square';
    X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 6;
    [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(([x, y, sx, sy]) => {
      X.beginPath(); X.moveTo(x + sx * L, y); X.lineTo(x, y); X.lineTo(x, y + sy * L); X.stroke();
    });
    X.restore();
  }
  // خط قياس: من xr لليسار بطول len، يرتسم من اليمين (k)، بأطراف عمودية وتدريج صغير
  function dimLine(X, xr, y, len, k, al = 1) {
    if (k <= 0 || al <= 0) return;
    const e = qo(k), x0 = xr - len * e;
    X.save(); X.globalAlpha = al; X.fillStyle = C.gold;
    X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 5;
    X.fillRect(x0, y - 1, xr - x0, 2);
    X.fillRect(xr - 1, y - 12, 2, 24);                                   // طرف يمين
    if (e > .02) X.fillRect(x0 - 1, y - 12 * Math.min(1, e * 3), 2, 24 * Math.min(1, e * 3));   // طرف يسار يتحرك مع الخط
    for (let x = xr - 64; x > x0 + 10; x -= 64) X.fillRect(x - 1, y - 5, 2, 10);   // تدريج
    X.restore();
  }
  // عنوان الخدمة فوق خط القياس: رقم (يمين) + نقطة + اسم — يمسح من اليمين
  function label(X, lab, xr, y, k, al = 1) {
    if (!lab || k <= 0 || al <= 0) return;
    const e = qo(k);
    X.save(); X.globalAlpha = al;
    X.beginPath(); X.rect(0, y - 50, xr + 4, 70); X.clip();
    const o = { weight: 500, size: 34, color: C.goldL, align: 'right', shadow: { blur: 10, y: 2, color: 'rgba(0,0,0,.6)' } };
    const dy = (1 - e) * 44;
    if (lab.n) {
      const wn = txt(X, lab.n, xr, y + dy, { ...o, weight: 700, dir: 'ltr', color: C.gold });
      X.fillStyle = C.gold; X.beginPath(); X.arc(xr - wn - 20, y - 11 + dy, 4, 0, 6.283); X.fill();
      txt(X, lab.s, xr - wn - 40, y + dy, o);
    } else txt(X, lab.s, xr, y + dy, { ...o, dir: /[؀-ۿ]/.test(lab.s) ? 'rtl' : 'ltr', ls: /[؀-ۿ]/.test(lab.s) ? 0 : 3, size: lab.size || 30 });
    X.restore();
  }
  /* لف السطر (عربي) بعرض أقصى — وما يخلي كلمة يتيمة بالسطر الثاني */
  const WRAP = new Map();
  function wrap(X, text, maxW, o) {
    const key = [text, maxW, o.size].join('|'); let L = WRAP.get(key); if (L) return L;
    L = []; let line = '';
    for (const w of text.split(/\s+/)) { const tr = line ? line + ' ' + w : w; if (line && measure(X, tr, o) > maxW) { L.push(line); line = w; } else line = tr; }
    if (line) L.push(line);
    if (L.length === 2 && !L[1].includes(' ')) { const p = L[0].split(' '); if (p.length > 2) { L[1] = p.pop() + ' ' + L[1]; L[0] = p.join(' '); } }
    WRAP.set(key, L); return L;
  }
  return { W, H, C, F, a, clamp, paper, scanLine, bpDraw, prog, eo, qo, sio, lerp, txt, measure, cover, footInit, prefetch, foot, fseq, fdraw, fblurWins, vframe, scrim, corners, dimLine, label, wrap, flick };
})();
MOTION.prefetch = (t, keep) => R.prefetch(t, keep);

/* ── الكابشن: مقاطع من النص المعتمد بالحرف (التوقيت من الصوت) + عنوان الخدمة فوق خط القياس ──
   lab: {n:'01', s:'السباكة'} · labs: تغيّر العنوان مع كلمات معيّنة [[رقم الكلمة، عنوان]] */
const NAME = { s: 'AL RADEF TRADING & CONTRACTING' };
const CAPS = [
  { line: 'l1', a: 0, b: 4, first: true, labs: [[2, NAME]] },
  { line: 'l2', a: 0, b: 5, lab: { s: 'TRADING & CONTRACTING  ·  QATAR' } },
  { line: 'l3', a: 0, b: 5, labs: [[3, { n: '01', s: 'التوريد' }], [4, { n: '02', s: 'المقاولات' }], [5, { n: '03', s: 'المشاريع' }]] },
  { line: 'l3', a: 6, b: 10, labs: [[7, { s: 'الفكرة' }], [9, { s: 'التسليم' }]] },
  { line: 'l4', a: 0, b: 3, lab: { n: '04', s: 'الصيانة والتجديد' } },
  { line: 'l4', a: 4, b: 6, lab: { n: '04', s: 'السباكة' } },
  { line: 'l4', a: 7, b: 9, labs: [[7, { n: '04', s: 'الكهرباء' }], [9, { n: '04', s: 'الإضاءة' }]] },
  { line: 'l4', a: 10, b: 11, lab: { n: '04', s: 'الدهانات' } },
  { line: 'l4', a: 12, b: 13, lab: { n: '04', s: 'الديكورات الخشبية' } },
  { line: 'l4', a: 14, b: 16, labs: [[14, { n: '04', s: 'الدرج' }], [15, { n: '04', s: 'الرخام' }], [16, { n: '04', s: 'البلاط' }]] },
];
const CAP = { right: 930, maxW: 780, size: 84, lh: 1.2, y1: 1318, labY: 1168, dimY: 1200, dimLen: 640 };
const clean = s => s.replace(/[.،,]+$/u, '');   // بلا نقطة/فاصلة بآخر المقطع (؟ تبقى)

MOTION.stage({
  window: () => null,
  async setup(ctx) {
    await document.fonts.load('700 84px "Changa"'); await document.fonts.load('500 34px "Changa"'); await document.fonts.load('800 100px "Changa"');
    await R.footInit();
    const vo = ctx.timeline.vo;
    this.words = {}; vo.forEach(v => { this.words[v.id] = v.text.trim().split(/\s+/); });
    this.caps = CAPS.map(c => ({ ...c, text: clean(this.words[c.line].slice(c.a, c.b + 1).join(' ')), s: ctx.wordTime(c.line, c.a).s }));
    this.outroS = ctx.timeline.scenes.find(s => s.id === 'outro').start;
    this.caps.forEach((c, i) => { c.end = this.caps[i + 1] ? this.caps[i + 1].s - .05 : this.outroS - .15; });
    // عناوين الخدمات كخط زمني: كل تغيير = لحظة يرتسم فيها خط القياس من جديد
    this.labs = [];
    this.caps.forEach(c => {
      if (c.lab) this.labs.push({ t: c.s, lab: c.lab, end: c.end });
      if (c.labs) c.labs.forEach(([wi, lab]) => this.labs.push({ t: ctx.wordTime(c.line, wi).s - .04, lab, end: c.end }));
    });
    this.labs.forEach((l, i) => { const n = this.labs[i + 1]; if (n && n.t - l.end < .3) l.end = n.t - .02; });
  },
  under() { },
  over(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, qo } = R;
    const kOut = qo(prog(t, this.outroS - .25, this.outroS + .2));      // الختام له تصميمه
    // الزوايا الذهبية: ترتسم أول الفيلم وتبقى للآخر
    R.corners(X, prog(t, .05, .7));
    // الشعار بالركن فوق يمين (يختفي مع الختام — الختام فيه الشعار كبير)
    const lg = 1 - kOut;
    if (lg > 0) {
      const cx = 960, cy = 232, r = 70;
      X.save(); X.globalAlpha = lg * qo(prog(t, 0, .35));
      X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 20; X.shadowOffsetY = 6;
      X.drawImage(ctx.img('logo'), cx - r, cy - r, r * 2, r * 2);
      X.restore();
    }
    if (kOut >= 1) return;
    // عنوان الخدمة + خط القياس
    const L = this.labs.filter(l => l.t - .02 <= t && t < l.end + .12).pop();
    if (L) {
      const al = (1 - qo(prog(t, L.end - .02, L.end + .12))) * (1 - kOut);
      const prev = this.labs[this.labs.indexOf(L) - 1], cont = prev && L.t - prev.end < .35;   // عنوان ورا عنوان: الخط يرتسم من جديد بسرعة
      R.dimLine(X, CAP.right, CAP.dimY, CAP.dimLen, prog(t, L.t - .02, L.t + (cont ? .32 : .5)), al);
      R.label(X, L.lab, CAP.right, CAP.labY, prog(t, L.t + .04, L.t + .4), al);
    }
    // الكابشن: كل سطر يطلع من تحت خطه
    const cur = this.caps.filter(c => (c.first ? -1 : c.s - .08) <= t && t < c.end + .1).pop();
    if (!cur) return;
    const s = cur.first ? -1 : cur.s;
    const al = (1 - qo(prog(t, cur.end - .02, cur.end + .1))) * (1 - kOut);
    if (al <= 0) return;
    let sz = CAP.size, o = { weight: 700, size: sz, color: '#fff', align: 'right', shadow: { blur: 24, y: 4, color: 'rgba(0,0,0,.55)' } };
    let Ls = R.wrap(X, cur.text, CAP.maxW, o);
    if (Ls.length > 2) { sz = 72; o = { ...o, size: sz }; Ls = R.wrap(X, cur.text, CAP.maxW, o); }
    const lh = sz * CAP.lh;
    X.save(); X.globalAlpha = al;
    Ls.forEach((ln, i) => {
      const k = cur.first ? 1 : eo(prog(t, s - .05 + i * .08, s + .32 + i * .08)); if (k <= 0) return;
      const y = CAP.y1 + i * lh;
      X.save(); X.beginPath(); X.rect(0, y - sz * 1.05, 1080, sz * 1.78); X.clip();          // تحت الخط مساحة لنقاط الياء
      R.txt(X, ln, CAP.right, y + (1 - k) * sz * 1.15, o);
      X.restore();
    });
    X.restore();
  }
});
