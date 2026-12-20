/* OneQ 02 — «قريبًا» (2026-12-20، طلب مصطفى بجروب فوتين: «فيديو قصير تبع coming soon… سويه على كيفك بس لازم يطلع ممتاز»)
   كله مرسوم (بلا تصوير): عنابي OneQ + كريمي + ذهبي، شاشات التطبيق الحقيقية (دخول ضيف) داخل جوال.
   الكابشن «الختم الكريمي»: فوقه «Coming soon» ذهبي مائل (Playfair) بين خطين كريمي، والكلام El Messiri عريض كريمي.
   الجديد هالمرة: حلقة «الإطلاق» تتعبّى لين «قريبًا»، وبلاطات الخدمات تطلع من شاشة الجوال وتطير برّا. */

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
  const C = { maroon: '#5A0020', deep: '#22000B', wine: '#45001A', rose: '#6E0F30', cream: '#F6EEE8', gold: '#C8853A', goldL: '#E0A867', mut: '#E3D3CA' };
  const AR = 'El Messiri';

  function txt(X, str, x, y, o = {}) {
    X.save();
    X.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${o.size || 60}px "${o.family || AR}"`;
    try { X.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
    X.direction = o.dir || (/[؀-ۿ]/.test(str) ? 'rtl' : 'ltr'); X.textAlign = o.align || 'center'; X.textBaseline = 'alphabetic';
    if (o.alpha != null) X.globalAlpha *= clamp(o.alpha);
    if (o.shadow) { X.shadowColor = o.shadow.color || 'rgba(0,0,0,.5)'; X.shadowBlur = o.shadow.blur ?? 20; X.shadowOffsetY = o.shadow.y ?? 6; }
    X.fillStyle = o.color || C.cream; X.fillText(str, x, y);
    const w = X.measureText(str).width; X.restore(); return w;
  }
  function measure(X, str, o = {}) {
    X.save(); X.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${o.size || 60}px "${o.family || AR}"`;
    try { X.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
    const w = X.measureText(str).width; X.restore(); return w;
  }

  /* الخلفية: عنابي بتدرّج دائري، ولمعة ناعمة تعبر ببطء، وذرّات ذهبية صغيرة تطفو لفوق */
  const DUST = Array.from({ length: 34 }, (_, i) => { const r = n => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); }; return { x: r(1) * W, y: r(2) * H, s: 1.2 + r(3) * 2.6, v: 14 + r(4) * 30, p: r(5) * 6.28, al: .12 + r(6) * .3 }; });
  function bg(X, t, cy = 700) {
    const g = X.createRadialGradient(540, cy, 40, 540, cy, 1350);
    g.addColorStop(0, C.rose); g.addColorStop(.42, C.wine); g.addColorStop(1, C.deep);
    X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.save(); X.translate(540, 960); X.rotate(-.5);                     // لمعة عريضة مايلة تمشي ببطء
    const sx = -1500 + ((t * 120) % 3000), lg = X.createLinearGradient(sx - 420, 0, sx + 420, 0);
    lg.addColorStop(0, 'rgba(246,238,232,0)'); lg.addColorStop(.5, 'rgba(246,238,232,.045)'); lg.addColorStop(1, 'rgba(246,238,232,0)');
    X.fillStyle = lg; X.fillRect(-1600, -1600, 3200, 3200); X.restore();
    X.save();
    for (const d of DUST) {
      const y = ((d.y - t * d.v) % H + H) % H, x = d.x + Math.sin(t * .6 + d.p) * 14, al = d.al * (.6 + .4 * Math.sin(t * 1.3 + d.p));
      X.globalAlpha = al; X.fillStyle = C.goldL; X.beginPath(); X.arc(x, y, d.s, 0, 7); X.fill();
    }
    X.restore();
  }

  /* القرص الكريمي وفيه المونوغرام العنابي (شعار التطبيق) */
  function disc(X, cx, cy, r, al = 1, mk = 1, ms = 1) {
    if (r <= .5 || al <= 0) return;
    X.save(); X.globalAlpha *= al;
    X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = r * .35; X.shadowOffsetY = r * .08;
    const g = X.createRadialGradient(cx - r * .3, cy - r * .35, r * .1, cx, cy, r);
    g.addColorStop(0, '#FFFBF7'); g.addColorStop(1, '#EFE2D8');
    X.fillStyle = g; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fill(); X.restore();
    if (mk > 0 && R.mono) {
      X.save(); X.globalAlpha *= al * mk; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.clip();
      const s = r * 1.5 * ms; X.drawImage(R.mono, cx - s / 2, cy - s / 2 + r * .02, s, s); X.restore();
    }
  }
  /* حلقة ذهبية: track خافت + قوس يتعبّى من فوق باتجاه عقارب الساعة، وراسه نقطة تلمع */
  function ring(X, cx, cy, r, k, o = {}) {
    const lw = o.lw || 6, al = o.al ?? 1;
    X.save(); X.globalAlpha *= al; X.lineCap = 'round';
    if (o.track !== false) { X.strokeStyle = a(C.gold, .2); X.lineWidth = lw; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.stroke(); }
    if (k > 0) {
      const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * clamp(k);
      X.shadowColor = a(C.goldL, .8); X.shadowBlur = o.glow ?? 18;
      X.strokeStyle = C.gold; X.lineWidth = lw; X.beginPath(); X.arc(cx, cy, r, a0, a1); X.stroke();
      if (k < 1 && o.head !== false) {
        const hx2 = cx + Math.cos(a1) * r, hy = cy + Math.sin(a1) * r;
        X.shadowBlur = 26; X.fillStyle = '#FFF3E2'; X.beginPath(); X.arc(hx2, hy, lw * .95, 0, 7); X.fill();
      }
    }
    X.restore();
  }

  /* جوال: إطار داكن + شاشة (صورة 780×1688) — cx,cy مركز، w عرض الجوال كامل */
  const PH = { cx: 540, cy: 700, w: 440 };
  PH.h = Math.round(PH.w * 1688 / 780) + 28; PH.bz = 14;
  function phone(X, o) {
    const { cx, cy, w, h, bz } = { ...PH, ...o }, s = o.s ?? 1, rot = o.rot || 0, al = o.al ?? 1;
    if (al <= 0) return;
    X.save(); X.globalAlpha *= al; X.translate(cx, cy + (o.dy || 0)); X.rotate(rot); X.scale(s, s);
    X.save(); X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 70; X.shadowOffsetY = 34;
    X.fillStyle = '#14040A'; X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 66); X.fill(); X.restore();
    X.strokeStyle = 'rgba(246,238,232,.16)'; X.lineWidth = 2; X.beginPath(); X.roundRect(-w / 2 + 1, -h / 2 + 1, w - 2, h - 2, 65); X.stroke();
    const sw = w - bz * 2, sh = h - bz * 2;
    X.beginPath(); X.roundRect(-sw / 2, -sh / 2, sw, sh, 54); X.clip();
    if (o.screen) o.screen(X, -sw / 2, -sh / 2, sw, sh);
    X.fillStyle = '#0B0206'; X.beginPath(); X.roundRect(-58, -sh / 2 + 14, 116, 34, 17); X.fill();   // الجزيرة فوق
    const gl = X.createLinearGradient(-sw / 2, -sh / 2, sw / 2, sh / 2);              // انعكاس زجاج خفيف
    gl.addColorStop(0, 'rgba(255,255,255,.07)'); gl.addColorStop(.4, 'rgba(255,255,255,0)'); X.fillStyle = gl; X.fillRect(-sw / 2, -sh / 2, sw, sh);
    X.restore();
  }
  /* مكان نقطة من صورة الشاشة (بكسلات 780×1688) على الكانفس — للجوال الثابت بلا دوران */
  function scr(px, py, o = {}) {
    const { cx, cy, w, h, bz } = { ...PH, ...o }, sw = w - bz * 2, k = sw / 780;
    return { x: cx - sw / 2 + px * k, y: cy + (o.dy || 0) - (h - bz * 2) / 2 + py * k, k };
  }
  return { W, H, C, AR, a, clamp, prog, eo, qo, sio, cio, lerp, txt, measure, bg, disc, ring, phone, scr, PH };
})();

/* ── الكابشن «الختم الكريمي» — المقاطع من النص المعتمد بالحرف (أرقام كلمات script.json)، والتوقيت من الصوت.
   brk: السطر الثاني يبدأ من هالكلمة ويطلع وقت ما تنقال. logo: بدل الكلام شعار OneQ الكريمي (الصوت يقول «ون كيو»). */
const CAPS = [
  { line: 'l1', a: 0, b: 3, brk: 2, first: true },          // شي جديد / جاي لقطر
  { line: 'l2', a: 0, b: 1, logo: true },                   // ون كيو ← الشعار
  { line: 'l2', a: 2, b: 6, brk: 4 },                       // كل حجوزاتك / في مكان واحد
  { line: 'l3', a: 0, b: 3, brk: 2 },                       // نوادي رياضية / عيادات، وصالونات
  { line: 'l4', a: 0, b: 6, brk: 2 },                       // احجز، اشترك / وأهدِ من تحب في دقيقة
];
const LK = { family: 'El Messiri', weight: 700, size: 104, min: 78, maxW: 960, lh: 132, y0: 1478, ky: 1336 };
const clean = s => s.replace(/[.،,:]+$/u, '');

function kicker(X, t, al) {                                 // «Coming soon» ذهبي مائل بين خطين كريمي
  if (al <= 0) return;
  const f = { family: 'Playfair', italic: true, weight: 600, size: 46, ls: 1 }, w = R.measure(X, 'Coming soon', f), y = LK.ky;
  R.txt(X, 'Coming soon', 540, y, { ...f, color: R.C.gold, alpha: al, dir: 'ltr', shadow: { blur: 14, y: 3, color: 'rgba(0,0,0,.45)' } });
  X.save(); X.globalAlpha *= al; X.strokeStyle = 'rgba(246,238,232,.6)'; X.lineWidth = 2;
  X.beginPath(); X.moveTo(540 - w / 2 - 30, y - 14); X.lineTo(540 - w / 2 - 120, y - 14); X.moveTo(540 + w / 2 + 30, y - 14); X.lineTo(540 + w / 2 + 120, y - 14); X.stroke();
  X.restore();
}
function capDraw(X, t) {
  const { prog, eo, qo, W, C } = R, L = LK;
  const end = qo(prog(t, R.outroS - .12, R.outroS + .1));
  kicker(X, t, 1 - end);
  let ci = -1; R.CAPS.forEach((c, i) => { if (c.first || t >= c.s - .1) ci = i; });
  if (ci < 0) return;
  const c = R.CAPS[ci];
  const out = c.next != null ? qo(prog(t, c.next - .24, c.next - .08)) : end;
  if (out >= 1) return;
  if (c.logo) {                                           // شعار OneQ يتكشّف من اليسار لليمين
    const k = eo(prog(t, c.s - .04, c.s + .55)), wd = 500, ht = wd * 237 / 732, x = 540 - wd / 2, y = 1500 - ht / 2 - out * 40;
    X.save(); X.globalAlpha *= 1 - out; X.beginPath(); X.rect(x - 20, y - 30, (wd + 40) * k, ht + 60); X.clip();
    X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 24; X.shadowOffsetY = 6;
    const s = 1 + .05 * (1 - k); X.translate(540, 1500); X.scale(s, s); X.translate(-540, -1500);
    X.drawImage(R.word, x, y, wd, ht); X.restore();
    return;
  }
  c.lines.forEach((ln, i) => {
    const s0 = c.first && i === 0 ? -1 : (c.first ? -1 : c.ls[i]);
    const k = s0 < 0 ? 1 : eo(prog(t, s0 - .08, s0 + .42)); if (k <= 0) return;
    const y = L.y0 + i * L.lh, oy = (1 - k) * c.size * .9 - out * c.size * .4;
    X.save(); X.beginPath(); X.rect(0, y - c.size * 1.25, W, c.size * 1.7); X.clip();
    R.txt(X, ln, 540, y + oy, { family: L.family, weight: L.weight, size: c.size, color: C.cream, alpha: (1 - out) * (.35 + .65 * k), shadow: { blur: 24, y: 6, color: 'rgba(0,0,0,.5)' } });
    X.restore();
  });
}

MOTION.stage({
  window: () => null,
  async setup(ctx) {
    for (const f of ['700 104px "El Messiri"', '600 46px "El Messiri"', 'italic 600 46px "Playfair"', '600 40px "PlayfairR"', '700 60px "Changa"'])
      await document.fonts.load(f);
    R.mono = ctx.img('mono'); R.word = ctx.img('word'); R.onb = ctx.img('onb'); R.home = ctx.img('home');
    const words = {}; ctx.timeline.vo.forEach(v => { words[v.id] = v.text.trim().split(/\s+/); });
    const X = document.createElement('canvas').getContext('2d'), L = LK;
    R.CAPS = CAPS.map(c => {
      const ws = words[c.line].slice(c.a, c.b + 1);
      const parts = c.brk ? [ws.slice(0, c.brk - c.a), ws.slice(c.brk - c.a)] : [ws];
      const lines = parts.map(p => clean(p.join(' ')));
      const ls = (c.brk ? [c.a, c.brk] : [c.a]).map(i => ctx.wordTime(c.line, i).s);
      let size = L.size; while (size > L.min && Math.max(...lines.map(ln => R.measure(X, ln, { family: L.family, weight: L.weight, size }))) > L.maxW) size -= 2;
      return { ...c, lines, ls, size, s: ctx.wordTime(c.line, c.a).s };
    });
    R.CAPS.forEach((c, i) => { c.next = R.CAPS[i + 1]?.s; });
    R.outroS = ctx.timeline.scenes.find(s => s.id === 'outro').start;
  },
  under() { },
  over() { }
});
R.capDraw = capDraw;
