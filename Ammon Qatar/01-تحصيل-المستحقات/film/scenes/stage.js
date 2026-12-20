/* Ammon Qatar 01 — تحصيل المستحقات (2026-12-17، النسخة الثانية؛ 2026-12-19 صوت العميل: كابشن جديد + أرقام الخدمات 01/02/03)
   العميل رفض قلب الصفحات والكابشن الورقي والموسيقى ورجل الثوب ← 3 أشكال (film/opt.json → look: 1|2|3)
   لكل شكل كابشن وانتقال بين المراحل. داخل المرحلة: قطع نظيف على الكلمة بزوم صغير يستقر.
   الهوية: كحلي عمّون + ذهبي السهم + ورق كريمي. الخطوط: Noto Naskh Arabic (الكلام)، Reem Kufi (الاسم)، Playfair Display (الإنجليزي).
   اللقطات: فيديو حقيقي (Pexels) ملء الشاشة — فريماتها في film/footage (tools/footage.py)، وتنرسم عبر tools/render_v.js. */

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
  const C = { deep: '#011A4A', navy: '#01235E', royal: '#01327C', gold: '#DCAF5E', goldL: '#EFCB7C', goldD: '#BD8A3A', paper: '#F3EEE4', paperD: '#DCD2C0', ink: '#0A1B3F' };
  const AR = 'Noto Naskh Arabic', KU = 'Reem Kufi', EN = 'Playfair Display', NUM = 'Cinzel';   // NUM: أرقام متساوية الارتفاع (Playfair أرقامه نازلة)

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
  /* تعتيم أعلى (للشعار) وأسفل (للكابشن) بكحلي عمّون */
  function scrim(X) {
    let g = X.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, a(C.deep, .55)); g.addColorStop(1, a(C.deep, 0));
    X.fillStyle = g; X.fillRect(0, 0, W, 420);
    g = X.createLinearGradient(0, 900, 0, H); g.addColorStop(0, a(C.deep, 0)); g.addColorStop(.38, a(C.deep, .45)); g.addColorStop(.75, a(C.deep, .78)); g.addColorStop(1, a(C.deep, .88));
    X.fillStyle = g; X.fillRect(0, 900, W, H - 900);
  }

  /* ── الانتقال بين المراحل (3 أشكال، R.OPT.look) ── k: 0..1 · cur/nxt يرسمون اللقطتين ملء الشاشة */
  // 1 «شرائح الملف»: الجاية تطلع من تحت بست شرائح طولية، من اليمين لليسار
  function trStrips(X, k, cur, nxt) {
    cur();
    X.fillStyle = a(C.deep, .4 * sio(k)); X.fillRect(0, 0, W, H);
    const N = 6, sw = W / N;
    for (let i = 0; i < N; i++) {
      const ki = cio(prog(k, i * .075, i * .075 + .625)); if (ki <= 0) continue;
      const x = W - (i + 1) * sw, oy = (1 - ki) * H;
      X.save(); X.beginPath(); X.rect(x - .5, oy, sw + 1, H - oy + 1); X.clip(); X.translate(0, oy); nxt(); X.restore();
      if (ki < 1) { const g = X.createLinearGradient(0, oy - 60, 0, oy); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.38)'); X.fillStyle = g; X.fillRect(x, oy - 60, sw, 60); }
    }
  }
  // 2 «دفعة سريعة»: الجاية تدخل من اليسار وتدف الحالية لليمين (اتجاه القراءة العربية) مع موشن بلير
  function trPush(X, k, cur, nxt) {
    const S = 9, e = cio(k), sp = Math.max(0, cio(clamp(k + .05)) - cio(clamp(k - .05))) * 1.1;
    for (let j = 0; j < S; j++) {
      const es = clamp(e + (j / (S - 1) - .5) * sp);
      X.save(); X.globalAlpha = 1 / (j + 1);
      X.save(); X.translate(es * W, 0); cur(); X.restore();
      X.save(); X.translate((es - 1) * W, 0); nxt(); X.restore();
      X.restore();
    }
  }
  // 3 «زوم عبر اللقطة»: الحالية تقرب وتغبّش، والجاية تستقر من قريب
  function trZoom(X, k, cur, nxt) {
    const zA = sio(prog(k, 0, .6)), zB = sio(prog(k, .35, 1)), mixB = sio(prog(k, .32, .62));
    const z = (s, f) => { X.translate(W / 2, H / 2); X.scale(s, s); X.translate(-W / 2, -H / 2); };
    X.save(); z(1 + .45 * zA * zA); X.filter = `blur(${(16 * zA).toFixed(1)}px)`; cur(); X.restore();
    if (mixB > 0) { X.save(); X.globalAlpha = mixB; z(1.28 - .28 * zB); X.filter = `blur(${(16 * (1 - zB)).toFixed(1)}px)`; nxt(); X.restore(); }
  }
  const TRD = { 1: .72, 2: .46, 3: .56 };                 // مدة كل انتقال
  const tdur = () => TRD[R.OPT?.look || 1];
  function trans(X, k, cur, nxt) {
    if (k <= 0) return cur(); if (k >= 1) return nxt();
    const L = R.OPT?.look || 1;
    (L === 2 ? trPush : L === 3 ? trZoom : trStrips)(X, k, cur, nxt);
  }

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
  return { W, H, C, AR, KU, EN, NUM, a, clamp, prog, eo, qo, sio, cio, lerp, txt, measure, cover, footInit, prefetch, foot, fseq, fdraw, vframe, scrim, wrap, trans, tdur, TURN };
})();
MOTION.prefetch = (t, keep) => R.prefetch(t, keep);

/* ── الكابشن (3 أشكال، R.OPT.look) — المقاطع من النص المعتمد بالحرف، والتوقيت من الصوت؛ أول مقطع ظاهر من أول فريم ──
   1 «عنوان إعلاني»: Noto Kufi Arabic عريض أبيض، محاذاة يمين، وخط ذهبي طولي جنبه؛ كل سطر يطلع من تحت خطه.
   2 «شريط كحلي»: كل سطر على مستطيل كحلي حاد الزوايا بحافة ذهبية، يمتد من اليمين لليسار والكلام يدخل معه (Almarai).
   3 «سينمائي»: El Messiri بالوسط، فوقه خط ذهبي قصير بمعيّن، والسطر يوضح من غباش. */
// صوت العميل (2026-12-19): المقاطع على أرقام كلمات script.json؛ tag = رقم الخدمة فوق الكابشن (الخدمات الثلاث)
const CAPS = [
  { line: 'l1', a: 0, b: 4, first: true, maxW: 860 }, { line: 'l1', a: 5, b: 9 },
  { line: 'l2', a: 0, b: 3 }, { line: 'l2', a: 4, b: 7 }, { line: 'l2', a: 8, b: 9 },
  { line: 'l3', a: 0, b: 3, tag: '01' }, { line: 'l4', a: 0, b: 3, tag: '02' }, { line: 'l5', a: 0, b: 4, tag: '03' },
  { line: 'l6', a: 0, b: 3 }, { line: 'l6', a: 4, b: 9 }, { line: 'l6', a: 10, b: 11 }, { line: 'l6', a: 12, b: 15 },
  { line: 'l7', a: 0, b: 6 }, { line: 'l7', a: 7, b: 10 }, { line: 'l7', a: 11, b: 13, maxW: 860 }, { line: 'l7', a: 14, b: 18 },
  { line: 'l8', a: 0, b: 4 }, { line: 'l8', a: 5, b: 7 }, { line: 'l8', a: 8, b: 10 }, { line: 'l8', a: 11, b: 15 },
];
const LOOKS = {
  1: { family: 'Noto Kufi Arabic', weight: 800, size: 70, small: 60, maxW: 800, lh: 118, y0: 1330, xr: 920 },
  2: { family: 'Almarai', weight: 800, size: 68, small: 58, maxW: 780, lh: 122, y0: 1330, xr: 948 },
  3: { family: 'El Messiri', weight: 700, size: 82, small: 70, maxW: 860, lh: 112, y0: 1350, xc: 524 },
};
const clean = s => s.replace(/[.،,]+$/u, '');   // بلا نقطة/فاصلة بآخر المقطع (؟ تبقى)

function capDraw(X, t) {
  const { C, prog, eo, qo, sio, W } = R, L = LOOKS[R.OPT.look] || LOOKS[1], look = R.OPT.look || 1;
  let ci = -1; R.CAPS.forEach((c, i) => { if (c.first || t >= c.s - .12) ci = i; });
  if (ci < 0) return;
  const c = R.CAPS[ci];
  const kout = c.next != null ? qo(prog(t, c.next - .26, c.next - .1)) : qo(prog(t, R.outroS - .5, R.outroS - .25));
  if (kout >= 1) return;
  const ko = o => ({ family: L.family, weight: L.weight, size: c.size, ...o });
  const n = c.lines.length;
  if (look === 1) {
    const top = L.y0 - c.size * 1.05, bot = L.y0 + (n - 1) * L.lh + c.size * .42;
    const kb = c.first ? 1 : eo(prog(t, c.s - .14, c.s + .16));
    X.save(); X.globalAlpha = 1 - kout;
    X.fillStyle = C.gold; X.fillRect(L.xr + 24, top, 7, (bot - top) * kb);
    if (c.tag) {                                                   // رقم الخدمة: ذهبي صغير فوق الكلام، يطلع من تحت خطه
      const kt = eo(prog(t, c.s - .16, c.s + .24)), ty = top - 22;
      X.save(); X.beginPath(); X.rect(0, ty - 50, W, 62); X.clip();
      R.txt(X, c.tag, L.xr, ty + (1 - kt) * 46, { family: R.NUM, weight: 700, size: 44, color: C.goldL, align: 'right', dir: 'ltr', ls: 3, shadow: { blur: 16, y: 3, color: 'rgba(0,0,0,.5)' } });
      X.restore();
    }
    c.lines.forEach((ln, i) => {
      const k = c.first ? 1 : eo(prog(t, c.s - .08 + i * .09, c.s + .34 + i * .09)); if (k <= 0) return;
      const y = L.y0 + i * L.lh, oy = (1 - k) * c.size * 1.25 - kout * c.size * .6;
      X.save(); X.beginPath(); X.rect(0, y - c.size * 1.35, W, c.size * 1.9); X.clip();
      R.txt(X, ln, L.xr, y + oy, ko({ color: '#fff', align: 'right', shadow: { blur: 22, y: 4, color: 'rgba(0,0,0,.5)' } }));
      X.restore();
    });
    X.restore();
  } else if (look === 2) {
    c.lines.forEach((ln, i) => {
      const k = c.first ? 1 : eo(prog(t, c.s - .12 + i * .08, c.s + .26 + i * .08)); if (k <= 0) return;
      const tw = R.measure(X, ln, ko({})), pad = 44, bw = (tw + 2 * pad) * k * (1 - kout), bh = c.size * 1.62;
      const y = L.y0 + i * L.lh, top = y - c.size * 1.08, x1 = L.xr;
      if (bw < 1) return;
      X.save();
      X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 24; X.shadowOffsetY = 8;
      X.fillStyle = R.a(C.navy, .95); X.fillRect(x1 - bw, top, bw, bh);
      X.shadowColor = 'transparent'; X.fillStyle = C.gold; X.fillRect(x1 - bw - 7, top, 7, bh);
      X.beginPath(); X.rect(x1 - bw, top, bw, bh); X.clip();
      const kt = c.first ? 1 : eo(prog(t, c.s - .02 + i * .08, c.s + .36 + i * .08));
      R.txt(X, ln, x1 - pad + (1 - kt) * 70, y, ko({ color: '#fff', align: 'right', alpha: kt }));
      X.restore();
    });
  } else {
    const top = L.y0 - c.size * 1.25;
    const ka = c.first ? 1 : sio(prog(t, c.s - .12, c.s + .3));
    X.save(); X.globalAlpha = ka * (1 - kout);                                // خط ذهبي بنصه معيّن فوق الكلام
    const hw = 64 * ka; X.fillStyle = C.gold; X.fillRect(L.xc - hw, top - 6, hw * 2, 2);
    X.translate(L.xc, top - 5); X.rotate(Math.PI / 4); X.fillRect(-6, -6, 12, 12); X.restore();
    c.lines.forEach((ln, i) => {
      const k = c.first ? 1 : sio(prog(t, c.s - .1 + i * .12, c.s + .4 + i * .12)); if (k <= 0) return;
      const b = 14 * (1 - k) + 12 * kout;
      X.save(); if (b > .3) X.filter = `blur(${b.toFixed(1)}px)`;
      R.txt(X, ln, L.xc, L.y0 + 40 + i * L.lh - kout * 18, ko({ color: '#fff', align: 'center', alpha: k * (1 - kout), shadow: { blur: 26, y: 4, color: 'rgba(0,0,0,.55)' } }));
      X.restore();
    });
  }
}

MOTION.stage({
  window: () => null,
  async setup(ctx) {
    R.OPT = { look: 1 };
    try { R.OPT = { ...R.OPT, ...(await (await fetch(new URL('../opt.json', import.meta.url).href, { cache: 'no-store' })).json()) }; } catch (e) { }
    for (const f of ['800 64px "Noto Kufi Arabic"', '800 60px "Almarai"', '700 72px "El Messiri"', '700 110px "Reem Kufi"', '600 30px "Playfair Display"', '700 96px "Playfair Display"', '700 68px "Noto Naskh Arabic"', '700 100px "Cinzel"', '600 54px "Cinzel"'])
      await document.fonts.load(f);
    await R.footInit();
    R.logo = ctx.img('logo');
    const words = {}; ctx.timeline.vo.forEach(v => { words[v.id] = v.text.trim().split(/\s+/); });
    const X = document.createElement('canvas').getContext('2d');   // للقياس بس (ctx.X ما يكون جاهز بالـsetup)
    const L = LOOKS[R.OPT.look] || LOOKS[1];
    R.CAPS = CAPS.map(c => {
      const text = clean(words[c.line].slice(c.a, c.b + 1).join(' '));
      const mw = c.maxW || L.maxW;
      let size = L.size, o = { family: L.family, weight: L.weight, size }, lines = R.wrap(X, text, mw, o);
      if (lines.length > 2) { size = L.small; o = { ...o, size }; lines = R.wrap(X, text, mw, o); }
      return { ...c, text, lines, size, s: ctx.wordTime(c.line, c.a).s };
    });
    R.CAPS.forEach((c, i) => { c.next = R.CAPS[i + 1]?.s; });
    this.outroS = R.outroS = ctx.timeline.scenes.find(s => s.id === 'outro').start;
  },
  under() { },
  over(t, lt, ctx) {
    const { X } = ctx, { prog, qo } = R;
    const lg = 1 - qo(prog(t, this.outroS - .35, this.outroS - .05));   // الختام فيه الشعار كبير
    if (lg <= 0) return;
    X.save(); X.globalAlpha = lg; X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 20; X.shadowOffsetY = 6;
    X.drawImage(R.logo, 962 - 64, 196 - 64, 128, 128); X.restore();
  }
});
R.capDraw = capDraw;
