/* المركز الأفريقي للاستشارات الهندسية 03 — إعلان يجيب زبائن (2026-12-19، طلب مصطفى بجروب فوتين)
   مبني على محرّك فيلم عمّون (لقطات Pexels ملء الشاشة + كابشن مرسوم + انتقال بين المراحل)، بهوية المركز:
   كحلي #052F57 + ذهبي #D4A853، الخط Readex Pro (عربي) وArchivo (أرقام/إنجليزي).
   الكابشن «خط القياس» (اختاره مصطفى: الشكل 2): الكلام أبيض يمين، وتحته خط قياس هندسي ذهبي بعلامتين وسهمين،
   واسم الخدمة (تصميم/إشراف/استشارات) بفتحة في نصه. الانتقال «فرجار» (الجديد هالمرة). */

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
  const C = { deep: '#031D38', navy: '#052F57', royal: '#0A3F73', gold: '#D4A853', goldL: '#E9C77E', goldD: '#B08636', paper: '#F2EEE6', ink: '#061B33' };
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
  /* تعتيم أعلى (للشعار) وأسفل (للكابشن) بكحلي المركز */
  function scrim(X) {
    let g = X.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, a(C.deep, .55)); g.addColorStop(1, a(C.deep, 0));
    X.fillStyle = g; X.fillRect(0, 0, W, 420);
    g = X.createLinearGradient(0, 900, 0, H); g.addColorStop(0, a(C.deep, 0)); g.addColorStop(.38, a(C.deep, .45)); g.addColorStop(.75, a(C.deep, .78)); g.addColorStop(1, a(C.deep, .88));
    X.fillStyle = g; X.fillRect(0, 900, W, H - 900);
  }

  /* ── الانتقال بين المراحل: «فرجار» — ذراع ذهبية تلف حول مركز الشاشة مثل الفرجار، واللي تمسحه يكشف اللقطة الجاية،
     ويبقى أثر قوس ذهبي رفيع (خط القلم) يختفي بآخر الحركة ── k: 0..1 */
  function trCompass(X, k, cur, nxt) {
    const cx = W / 2, cy = H * .46, RR = 1250, a0 = -Math.PI / 2, e = cio(k), th = e * Math.PI * 2;
    cur();
    X.fillStyle = a(C.deep, .28 * Math.sin(Math.PI * k)); X.fillRect(0, 0, W, H);
    if (th > .002) { X.save(); X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, RR, a0, a0 + th); X.closePath(); X.clip(); nxt(); X.restore(); }
    if (k >= 1) return;
    const fade = 1 - sio(prog(k, .82, 1)), ang = a0 + th;
    X.save(); X.globalAlpha = fade;
    const g = X.createLinearGradient(cx, cy, cx + Math.cos(ang) * RR, cy + Math.sin(ang) * RR);   // الذراع: ذهبي يخف للأطراف
    g.addColorStop(0, a(C.goldL, .95)); g.addColorStop(.55, a(C.gold, .7)); g.addColorStop(1, a(C.gold, 0));
    X.shadowColor = a(C.gold, .6); X.shadowBlur = 18; X.strokeStyle = g; X.lineWidth = 4;
    X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(ang) * RR, cy + Math.sin(ang) * RR); X.stroke();
    X.shadowBlur = 0; X.strokeStyle = a(C.goldL, .85); X.lineWidth = 2.5;               // خط القلم: قوس على نص قطر 300
    X.beginPath(); X.arc(cx, cy, 300, a0, ang); X.stroke();
    X.fillStyle = C.goldL; X.beginPath(); X.arc(cx + Math.cos(ang) * 300, cy + Math.sin(ang) * 300, 6, 0, 7); X.fill();
    X.strokeStyle = C.gold; X.lineWidth = 3; X.beginPath(); X.arc(cx, cy, 13, 0, 7); X.stroke();   // محور الفرجار
    X.fillStyle = C.goldL; X.beginPath(); X.arc(cx, cy, 4.5, 0, 7); X.fill();
    X.restore();
  }
  const tdur = () => .74;
  function trans(X, k, cur, nxt) { if (k <= 0) return cur(); if (k >= 1) return nxt(); trCompass(X, k, cur, nxt); }

  /* تتابع لقطات ملء الشاشة: [{t, vid, f0, f1, turn}] — turn=true: بداية مرحلة جديدة (انتقال) وغيرها قطع نظيف على الكلمة */
  const TURN = .75;                                       // أقصى مدة انتقال (تمديد تشغيل اللقطة)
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
  function badge(X, cx, cy, r) {                                // الشعار (خلفيته كحلية) داخل شارة كحلية بإطار ذهبي
    X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 20; X.shadowOffsetY = 6;
    X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fillStyle = C.navy; X.fill(); X.restore();
    X.save(); X.beginPath(); X.arc(cx, cy, r - 4, 0, 7); X.clip(); X.drawImage(R.logo, cx - r * 1.06, cy - r * 1.06, r * 2.12, r * 2.12); X.restore();
    X.save(); X.beginPath(); X.arc(cx, cy, r, 0, 7); X.lineWidth = Math.max(3, r * .055); X.strokeStyle = C.gold; X.stroke(); X.restore();
  }
  return { badge, W, H, C, AR, KU, EN, NUM, a, clamp, prog, eo, qo, sio, cio, lerp, txt, measure, cover, footInit, prefetch, foot, fseq, fdraw, vframe, scrim, wrap, trans, tdur, TURN };
})();
MOTION.prefetch = (t, keep) => R.prefetch(t, keep);

/* ── الكابشن «خط القياس» — المقاطع من النص المعتمد بالحرف (أرقام كلمات script.json)، والتوقيت من الصوت؛ أول مقطع ظاهر من أول فريم.
   tag: الكلمة الأولى (اسم الخدمة) تنكتب على خط القياس بدل ما تنكتب بالكلام. */
const CAPS = [
  { line: 'l1', a: 0, b: 6, first: true },
  { line: 'l2', a: 0, b: 5 }, { line: 'l2', a: 6, b: 9 },
  { line: 'l3', a: 0, b: 5, brk: 2 }, { line: 'l3', a: 6, b: 11, brk: 3 },
  { line: 'l4', a: 0, b: 6, tag: true, brk: 2 }, { line: 'l5', a: 0, b: 6, tag: true }, { line: 'l6', a: 0, b: 6, tag: true, brk: 3 },
  { line: 'l7', a: 0, b: 4 },
];
const LK = { family: 'Readex Pro', weight: 700, size: 70, small: 60, maxW: 860, lh: 102, y0: 1350, xr: 1000 };
const clean = s => s.replace(/[.،,:]+$/u, '');   // بلا نقطة/فاصلة/نقطتين بآخر المقطع (؟ تبقى)

function dimLine(X, xl, xr, y, kd, lab, kl, al) {   // خط قياس: علامتين طرفيتين + خط ينمد من النص للأطراف + سهمين + كلمة بفتحة
  const { C } = R, mx = (xl + xr) / 2, half = (xr - xl) / 2 * kd;
  X.save(); X.globalAlpha *= al; X.fillStyle = C.gold; X.strokeStyle = C.gold; X.lineWidth = 3; X.lineCap = 'butt';
  X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 10; X.shadowOffsetY = 2;
  const kt = R.eo(R.prog(kd, .7, 1));
  if (kt > 0) { X.beginPath(); X.moveTo(xl, y + 22); X.lineTo(xl, y + 22 - 56 * kt); X.moveTo(xr, y + 22); X.lineTo(xr, y + 22 - 56 * kt); X.stroke(); }
  const gap = lab ? (R.measure(X, lab, { family: 'Readex Pro', weight: 700, size: 38 }) + 40) * kl : 0;
  const L0 = mx - half, R0 = mx + half;
  X.beginPath();
  if (gap > 0) { if (mx - gap / 2 > L0) { X.moveTo(L0, y); X.lineTo(mx - gap / 2, y); } if (mx + gap / 2 < R0) { X.moveTo(mx + gap / 2, y); X.lineTo(R0, y); } }
  else { X.moveTo(L0, y); X.lineTo(R0, y); }
  X.stroke();
  if (kd > .15) {                                                   // سهمين على أطراف الخط
    const ar = (x, d) => { X.beginPath(); X.moveTo(x, y); X.lineTo(x + d * 24, y - 9); X.lineTo(x + d * 24, y + 9); X.closePath(); X.fill(); };
    ar(L0 + 1, 1); ar(R0 - 1, -1);
  }
  X.restore();
  if (lab && kl > 0) R.txt(X, lab, mx, y + 13 + (1 - kl) * 10, { family: 'Readex Pro', weight: 700, size: 38, color: R.C.goldL, alpha: kl * al, shadow: { blur: 14, y: 2, color: 'rgba(0,0,0,.55)' } });
}

function capDraw(X, t) {
  const { prog, eo, qo, W } = R, L = LK;
  let ci = -1; R.CAPS.forEach((c, i) => { if (c.first || t >= c.s - .12) ci = i; });
  if (ci < 0) return;
  const c = R.CAPS[ci];
  const kout = c.next != null ? qo(prog(t, c.next - .26, c.next - .1)) : qo(prog(t, R.outroS - .5, R.outroS - .25));
  if (kout >= 1) return;
  const o = { family: L.family, weight: L.weight, size: c.size }, n = c.lines.length;
  const ts = c.ts ?? c.s;                                          // وقت الكلام (بعد اسم الخدمة)
  c.lines.forEach((ln, i) => {
    const k = c.first ? 1 : eo(prog(t, ts - .08 + i * .09, ts + .34 + i * .09)); if (k <= 0) return;
    const y = L.y0 + i * L.lh, oy = (1 - k) * c.size * 1.25 + kout * c.size * .5;
    X.save(); X.beginPath(); X.rect(0, y - c.size * 1.35, W, c.size * 1.9); X.clip();
    R.txt(X, ln, L.xr, y + oy, { ...o, color: '#fff', align: 'right', shadow: { blur: 22, y: 4, color: 'rgba(0,0,0,.5)' } });
    X.restore();
  });
  const yd = L.y0 + (n - 1) * L.lh + 62;
  const kd = c.first ? 1 : eo(prog(t, c.s - .1, c.s + .42)), kl = c.first ? 1 : eo(prog(t, c.s - .02, c.s + .3));
  dimLine(X, L.xr - c.w, L.xr, yd, kd, c.lab, kl, 1 - kout);
}

MOTION.stage({
  window: () => null,
  async setup(ctx) {
    for (const f of ['700 70px "Readex Pro"', '700 38px "Readex Pro"', '500 30px "Readex Pro"', '700 60px "Archivo"', '600 26px "Archivo"'])
      await document.fonts.load(f);
    await R.footInit();
    R.logo = ctx.img('logo');
    const words = {}; ctx.timeline.vo.forEach(v => { words[v.id] = v.text.trim().split(/\s+/); });
    const X = document.createElement('canvas').getContext('2d');   // للقياس بس
    const L = LK;
    R.CAPS = CAPS.map(c => {
      const ws = words[c.line].slice(c.a, c.b + 1);
      const lab = c.tag ? clean(ws[0]) : null, text = clean((c.tag ? ws.slice(1) : ws).join(' '));
      const mw = c.maxW || L.maxW;
      let size = L.size, o = { family: L.family, weight: L.weight, size }, lines = R.wrap(X, text, mw, o);
      if (lines.length > 2) { size = L.small; o = { ...o, size }; lines = R.wrap(X, text, mw, o); }
      if (c.brk) { const tw = text.split(' '); lines = [tw.slice(0, c.brk).join(' '), tw.slice(c.brk).join(' ')]; }   // كسر السطر يدوي (عند معنى الجملة)
      const w = Math.max(...lines.map(ln => R.measure(X, ln, o)));
      return { ...c, text, lab, lines, size, w, s: ctx.wordTime(c.line, c.a).s, ts: c.tag ? ctx.wordTime(c.line, c.a + 1).s : null };
    });
    R.CAPS.forEach((c, i) => { c.next = R.CAPS[i + 1]?.s; });
    this.outroS = R.outroS = ctx.timeline.scenes.find(s => s.id === 'outro').start;
  },
  under() { },
  over(t, lt, ctx) {
    const { X } = ctx, { prog, qo } = R;
    const lg = 1 - qo(prog(t, this.outroS - .35, this.outroS - .05));   // الختام فيه الشعار كبير
    if (lg <= 0) return;
    X.save(); X.globalAlpha = lg; R.badge(X, 968, 190, 64); X.restore();
  }
});
R.capDraw = capDraw; R.dimLine = dimLine;
