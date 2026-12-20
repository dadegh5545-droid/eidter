/* ليش السماء زرقاء؟ — شكل «السماء هي الشاشة» (اختاره المستخدم 2026-12-15)
   مكتبة مشتركة window.Z + ستيج بلا نافذة، والكابشن تحت (ترجمة سطر بسطر، بلا مربعات ولا تلوين كلمة).
   الخطوط: Readex Pro (العناوين والتسميات) · Almarai (الكابشن).
   الألوان: السماء نفسها (ظهر / غروب / فضاء) + خطوط بيضاء رفيعة، والأزرق والأحمر للضوء بس. */

const Z = window.Z = (() => {
  const W = 1920, H = 1080;
  const clamp = (v, lo = 0, hi = 1) => v < lo ? lo : v > hi ? hi : v;
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const eo = k => (k = clamp(k)) >= 1 ? 1 : 1 - Math.pow(2, -10 * k);           // expoOut
  const co = k => 1 - Math.pow(1 - clamp(k), 3);                                  // cubicOut
  const qo = k => 1 - Math.pow(1 - clamp(k), 4);                                  // quartOut
  const sio = k => -(Math.cos(Math.PI * clamp(k)) - 1) / 2;                       // sineInOut
  const hx = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
  const rgba = (h, al) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${al})`; };
  const C = { white: '#FFFFFF', blue: '#4FB0FF', blueD: '#1D5FD0', red: '#FF5A3C', orange: '#FF9A3D', sunC: '#FFF8E6', sunW: '#FFB15A', ink: '#0B1626', ground: '#0B1626' };

  /* السماء: أربع وقفات (فوق → الأفق) لكل وقت، وتنمزج */
  const SK = {
    noon:   ['#0B47AA', '#2E7AD4', '#7DB6EC', '#C9E3F8'],
    sunset: ['#1F4C93', '#6F8FB8', '#F0A35C', '#E5602E'],
    space:  ['#02050B', '#050B18', '#08142A', '#0C1D3A'],
    dusk:   ['#0E2A5E', '#3D5C93', '#D98D58', '#C9532C'],
  };
  function skyStops(m) {               // m = {noon:1} أو {noon:.4, sunset:.6}
    const keys = Object.keys(m); let tot = 0; keys.forEach(k => tot += m[k]);
    return [0, 1, 2, 3].map(i => { let acc = null, w = 0; for (const k of keys) { const kk = m[k] / (tot || 1); if (kk <= 0) continue; acc = acc ? mixc(acc, SK[k][i], kk / (w + kk)) : SK[k][i]; w += kk; } return acc || SK.noon[i]; });
  }
  function sky(X, m, o = {}) {
    const s = skyStops(m), y0 = o.y0 ?? 0, y1 = o.y1 ?? H;
    const g = X.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, s[0]); g.addColorStop(.42, s[1]); g.addColorStop(.82, s[2]); g.addColorStop(1, s[3]);
    X.fillStyle = g; X.fillRect(o.x ?? 0, y0, o.w ?? W, y1 - y0);
    if (o.stars) {                      // نجوم ثابتة للفضاء
      X.save(); X.globalAlpha = o.stars;
      for (let i = 0; i < 160; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678; const x = (a - Math.floor(a)) * W, y = (b - Math.floor(b)) * H * .8; X.fillStyle = '#FFFFFF'; X.globalAlpha = o.stars * (.25 + (i % 5) * .12); X.fillRect(x, y, i % 7 ? 2 : 3, i % 7 ? 2 : 3); }
      X.restore();
    }
  }
  /* الشمس: قرص بلا توهّج، وحلقة رفيعة، ودفء 0..1 */
  function sun(X, x, y, r, warm = 0, al = 1) {
    X.save(); X.globalAlpha *= al;
    X.beginPath(); X.arc(x, y, r, 0, 7); X.fillStyle = mixc(C.sunC, C.sunW, warm); X.fill();
    X.beginPath(); X.arc(x, y, r * 1.45, 0, 7); X.strokeStyle = rgba('#FFFFFF', .28); X.lineWidth = 2; X.stroke();
    X.restore();
  }
  /* أرض: كثبان منخفضة بالسيلويت */
  function dunes(X, y, col = C.ground, al = 1, x0 = 0, w = W) {
    X.save(); X.globalAlpha *= al; X.fillStyle = col; X.beginPath(); X.moveTo(x0, H);
    for (let x = x0; x <= x0 + w + 10; x += 10) X.lineTo(x, y + Math.sin(x * .004 + 1.3) * 16 + Math.sin(x * .011) * 7);
    X.lineTo(x0 + w, H); X.closePath(); X.fill(); X.restore();
  }
  /* نص حر */
  function txt(X, str, x, y, o = {}) {
    X.save();
    X.font = `${o.weight ?? 600} ${o.size || 40}px "${o.family || 'Readex Pro'}"`;
    X.direction = /[؀-ۿ]/.test(str) ? 'rtl' : 'ltr'; X.textAlign = o.align || 'center'; X.textBaseline = 'alphabetic';
    if (o.alpha != null) X.globalAlpha *= clamp(o.alpha);
    if (o.shadow !== false) { X.shadowColor = o.shadowColor || 'rgba(4,14,32,.45)'; X.shadowBlur = o.shadowBlur ?? 14; X.shadowOffsetY = 2; }
    X.fillStyle = o.color || '#FFFFFF'; X.fillText(str, x, y);
    const w = X.measureText(str).width; X.restore(); return w;
  }
  /* عنوان يطلع كلمة كلمة من تحت خط (قناع)، كل كلمة بعد الثانية بـ0.07 ث */
  function rise(X, ctx, t, str, x, y, s, o = {}) {
    const L = ctx.text.layout(X, str, { family: o.family || 'Readex Pro', weight: o.weight || 700, size: o.size || 96, maxWidth: o.maxWidth || 1600, lineHeight: o.lh || 1.18 });
    const out = o.out ?? 1e9;
    ctx.text.drawLayout(X, L, x, y, { align: o.align || 'right', color: o.color || '#FFFFFF', perWord: i => {
      const k = eo(prog(t, s + i * (o.stagger ?? .07), s + i * (o.stagger ?? .07) + .5));
      const ko = sio(prog(t, out, out + .4));
      return { clipUp: 1, dy: (1 - k) * (o.size || 96) * .9 - ko * 30, alpha: (k > 0 ? 1 : 0) * (1 - ko), shadow: { blur: 16, y: 2, color: 'rgba(4,14,32,.4)' } };
    } });
  }
  /* خط مرسوم جزئيًا (k من 0 لـ1) مع رأس سهم */
  function path(X, pts, k, o = {}) {
    k = clamp(k); if (k <= 0) return null;
    const seg = []; let tot = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
    let left = tot * k, tip = pts[0], ang = 0;
    X.save(); X.globalAlpha *= o.alpha ?? 1; X.strokeStyle = o.color || '#FFFFFF'; X.lineWidth = o.width || 3; X.lineCap = 'round'; X.lineJoin = 'round';
    if (o.dash) X.setLineDash(o.dash);
    X.beginPath(); X.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length && left > 0; i++) {
      const l = seg[i - 1], f = Math.min(1, left / l), a = pts[i - 1], b = pts[i];
      tip = [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      X.lineTo(tip[0], tip[1]); left -= l;
    }
    X.stroke(); X.setLineDash([]);
    if (o.head !== false && k > .02) head(X, tip[0], tip[1], ang, o.headSize || (o.width || 3) * 6, o.color || '#FFFFFF');
    X.restore(); return tip;
  }
  function head(X, x, y, ang, s, col) {
    X.save(); X.translate(x, y); X.rotate(ang); X.beginPath(); X.moveTo(s * .25, 0); X.lineTo(-s * .8, -s * .42); X.lineTo(-s * .55, 0); X.lineTo(-s * .8, s * .42); X.closePath(); X.fillStyle = col; X.fill(); X.restore();
  }
  /* موجة تمشي (phase = الزمن) بين نقطتين، مرسومة لين k */
  function wave(X, x0, y0, x1, y1, lam, amp, col, lw, k = 1, phase = 0, o = {}) {
    k = clamp(k); if (k <= 0) return null;
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, end = L * k;
    X.save(); X.globalAlpha *= o.alpha ?? 1; X.beginPath();
    let px = x0, py = y0;
    for (let s = 0; s <= end; s += 2) {
      const env = Math.min(1, s / 30, (L - s) / 30 + (k < 1 ? 1 : 0));
      const off = Math.sin((s / lam) * 6.2832 - phase) * amp * env;
      px = x0 + ux * s + nx * off; py = y0 + uy * s + ny * off;
      s ? X.lineTo(px, py) : X.moveTo(px, py);
    }
    X.strokeStyle = col; X.lineWidth = lw; X.lineCap = 'round'; X.stroke();
    if (o.head && k > .05) head(X, x0 + ux * end, y0 + uy * end, Math.atan2(uy, ux), lw * 5.5, col);
    X.restore(); return [x0 + ux * end, y0 + uy * end];
  }
  /* عين بخطوط بيضاء */
  function eye(X, x, y, s = 1, al = 1, look = 0) {
    X.save(); X.globalAlpha *= al; X.translate(x, y); X.scale(s, s);
    X.beginPath(); X.moveTo(-46, 0); X.quadraticCurveTo(0, -38, 46, 0); X.quadraticCurveTo(0, 38, -46, 0); X.closePath();
    X.fillStyle = '#FFFFFF'; X.fill();
    X.beginPath(); X.arc(look * 10, 0, 15, 0, 7); X.fillStyle = C.ink; X.fill();
    X.beginPath(); X.arc(look * 10 + 5, -5, 4, 0, 7); X.fillStyle = '#FFFFFF'; X.fill();
    X.restore();
  }
  /* جزيء هواء: ذرتين ملتصقتين */
  function molecule(X, x, y, r, rot = 0, al = 1, col = '#FFFFFF') {
    X.save(); X.globalAlpha *= al; X.translate(x, y); X.rotate(rot);
    X.fillStyle = rgba(col, .9); X.strokeStyle = rgba('#0B2A5A', .35); X.lineWidth = Math.max(1, r * .12);
    for (const d of [-.62, .62]) { X.beginPath(); X.arc(d * r, 0, r, 0, 7); X.fill(); X.stroke(); }
    X.restore();
  }
  /* تسمية بخط رفيع (leader) */
  function label(X, str, x, y, tx, ty, k, o = {}) {
    if (k <= 0) return;
    const kk = co(k);
    X.save(); X.globalAlpha *= (o.alpha ?? 1) * clamp(k * 3);
    X.strokeStyle = rgba('#FFFFFF', .8); X.lineWidth = 2;
    X.beginPath(); X.moveTo(x, y); X.lineTo(lerp(x, tx, kk), lerp(y, ty, kk)); X.stroke();
    X.beginPath(); X.arc(x, y, 5, 0, 7); X.fillStyle = '#FFFFFF'; X.fill();
    X.restore();
    txt(X, str, tx + (o.dx ?? 0), ty + (o.dy ?? -14), { size: o.size || 34, weight: o.weight || 500, align: o.align || 'center', alpha: (o.alpha ?? 1) * eo(prog(k, .35, 1)), color: o.color });
  }
  /* المسطرة (الجديد هالمرة): بار على طول خط بين نقطتين، بعلامات، ولونها أبيض ← برتقالي */
  function ruler(X, x0, y0, x1, y1, k, warm = 0, o = {}) {
    k = clamp(k); if (k <= 0) return;
    const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0), len = L * k, col = mixc('#FFFFFF', C.orange, warm);
    X.save(); X.translate(x0, y0); X.rotate(ang); X.globalAlpha *= o.alpha ?? 1;
    const off = o.off ?? 46;
    X.fillStyle = rgba(col, .16); X.fillRect(0, off - 12, len, 24);
    X.strokeStyle = col; X.lineWidth = 2.5; X.beginPath(); X.moveTo(0, off - 12); X.lineTo(len, off - 12); X.stroke();
    const step = o.step || 34;
    for (let s = 0, i = 0; s <= len; s += step, i++) { X.beginPath(); X.moveTo(s, off - 12); X.lineTo(s, off - 12 + (i % 5 ? 10 : 22)); X.stroke(); }
    X.beginPath(); X.moveTo(0, off - 22); X.lineTo(0, off + 12); X.stroke();
    if (k > .02) { X.beginPath(); X.moveTo(len, off - 22); X.lineTo(len, off + 12); X.stroke(); }
    X.restore();
  }
  /* الأرض بمقطع عرضي + قشرة الغلاف الجوي */
  function earth(X, cx, cy, R, shell, al = 1, o = {}) {
    X.save(); X.globalAlpha *= al;
    X.beginPath(); X.arc(cx, cy, R + shell, 0, 7); X.fillStyle = o.shellFill || 'rgba(150,200,255,.16)'; X.fill();
    X.beginPath(); X.arc(cx, cy, R + shell, 0, 7); X.strokeStyle = 'rgba(255,255,255,.65)'; X.lineWidth = 2; X.setLineDash([10, 9]); X.stroke(); X.setLineDash([]);
    X.beginPath(); X.arc(cx, cy, R, 0, 7); X.fillStyle = o.land || '#0B1626'; X.fill();
    X.restore();
  }
  /* توقيت كلمة بالنص: أول كلمة فيها needle (أو بداية السطر) */
  function wt(ctx, line, needle, which = 's') {
    const ws = ctx.wordsOf(line) || [];
    if (needle != null) { const i = ws.findIndex(w => (w.w || '').includes(needle)); if (i >= 0) return ws[i][which]; }
    const sp = ctx.lineSpan(line); return which === 'e' ? sp.e : sp.s;
  }
  return { W, H, clamp, prog, lerp, eo, co, qo, sio, mixc, rgba, C, SK, skyStops, sky, sun, dunes, txt, rise, path, head, wave, eye, molecule, label, ruler, earth, wt };
})();

/* ── الكابشن: ترجمة تحت، سطر بسطر، حرفيًا من النص ── */
function buildChunks(vo) {
  const out = [];
  for (const L of vo || []) {
    const ws0 = L.words || [], sw = (L.text || '').split(/\s+/).filter(Boolean);
    const ws = sw.length === ws0.length ? ws0.map((w, i) => ({ ...w, w: sw[i] })) : ws0;   // نص الكابشن حرفيًا من السكربت (بالفواصل)
    let cur = [];
    const push = () => { if (cur.length) out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = []; };
    ws.forEach((w, i) => {
      cur.push(w);
      const left = ws.length - 1 - i, punct = /[،,:؟.!]$/.test(w.w);
      if (left === 0) push();
      else if ((cur.length >= 7 && left >= 2) || (punct && cur.length >= 3 && left >= 2)) push();
    });
  }
  out.forEach((c, i) => { const n = out[i + 1]; c.text = c.words.map(w => w.w).join(' ').replace(/[.]$/, ''); c.out = n && n.s - c.e < .8 ? n.s - .02 : c.e + .45; });
  return out;
}

MOTION.stage({
  window: () => null,
  setup(ctx) { this.chunks = buildChunks(ctx.timeline && ctx.timeline.vo); },
  over(t, lt, ctx) {
    const X = ctx.X, c = this.chunks.find(c => t >= c.s - .06 && t < c.out);
    // تدرّج غامق خفيف ورا الكابشن (ثابت طول الفيلم)
    const g = X.createLinearGradient(0, 860, 0, 1080); g.addColorStop(0, 'rgba(3,10,24,0)'); g.addColorStop(1, 'rgba(3,10,24,.42)');
    X.fillStyle = g; X.fillRect(0, 860, Z.W, 220);
    if (!c) return;
    const a = Z.co(Z.prog(t, c.s - .06, c.s + .1)) * (1 - Z.prog(t, c.out - .12, c.out));
    Z.txt(X, c.text, Z.W / 2, 1022, { family: 'Almarai', weight: 700, size: 46, alpha: a, shadowColor: 'rgba(0,0,0,.65)', shadowBlur: 10 });
  },
});
