// الفرامل: السؤال ينكتب ← الآلة ترتسم بالحبر ← الديسك يلف ← (l2) الدواسة تنداس والزيت يمشي بالليّة للكاليبر
// ← (l3) البستم يدفع الفحمة فوق، والثانية تحت، على الديسك ← (l4) الديسك يبطّي لين يوقف ويحمر (حرارة)
// ← (l5) الفحمة تتآكل (تنحف). كل لحظة على صوتها (lineSpan). الحقائق: facts.md
import { loadMachine, drawItem, frame } from './_iso.js';
const MX = 70, MY = 560, ZOOM = 1.22;

const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

MOTION.scene({ id: 'brake',
  async setup(ctx) {
    Object.assign(this, await loadMachine(ctx, 'brake.json', { t0: 0.45, span: 1.6, seed: 'brake' }));
    const path = this.W.LINE.slice().reverse();              // من الماستر للكاليبر
    const acc = [0]; for (let i = 1; i < path.length; i++) acc.push(acc[i - 1] + d3(path[i - 1], path[i]));
    this.path = path; this.acc = acc; this.plen = acc[acc.length - 1];
    this.thetaCache = { t: -1, th: 0 };
  },
  pointOnPath(s) {
    const { path, acc } = this; s = Math.max(0, Math.min(this.plen, s));
    for (let i = 1; i < path.length; i++) if (s <= acc[i]) { const k = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1), a = path[i - 1], b = path[i];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
    return path[path.length - 1];
  },
  draw(t, lt, ctx) {
    const { X, P: C, at, clamp, lerp } = ctx, W = this.W;
    const t0 = t - lt, loc = (a) => a - t0;
    const l2 = ctx.lineSpan('l2'), l3 = ctx.lineSpan('l3'), l4 = ctx.lineSpan('l4'), l5 = ctx.lineSpan('l5');
    X.fillStyle = C.bg; X.fillRect(0, 0, ctx.W, ctx.H);
    frame(ctx, X, lt, { fig: 1, title: 'الفرامل', sub: 'ديسك وكاليبر', top: 'شلون توقف سيارتك لما تدوس الفرامل؟', ask: 'اشرح لي شلون تشتغل الفرامل',
      steps: [[loc(l2.s), loc(l3.s), '1', 'تدوس الفرامل.. والزيت يوصل للكاليبر'],
              [loc(l3.s), loc(l4.s), '2', 'البستم يضغط الفحمات على الديسك'],
              [loc(l4.s), loc(l5.s), '3', 'الاحتكاك يحوّل الحركة حرارة.. ويوقف'],
              [loc(l5.s), 99, '4', 'الفحمات تتآكل.. افحصها عندنا']] });

    const rev = lt < 2.6;
    const press = at(t, l2.s + 0.1, l2.s + 0.6, 'cubicOut') * (1 - at(t, l5.s, l5.s + 0.5, 'cubicInOut'));
    const flow = at(t, l2.s + 0.3, l2.s + 1.7, 'cubicInOut');
    const grip = at(t, l3.s + 0.15, l3.s + 0.7, 'cubicOut') * (1 - at(t, l5.s, l5.s + 0.5, 'cubicInOut'));
    const slow = at(t, l4.s, l4.s + 1.5, 'cubicOut');
    const heat = at(t, l4.s + 0.2, l4.s + 1.4) * (1 - at(t, l5.s + 0.6, l5.s + 2.2));
    const wear = at(t, l5.s + 0.5, l5.s + 1.8, 'cubicInOut');

    // زاوية الديسك = تكامل السرعة (يلف بعد الرسم، ويبطّي مع الاحتكاك)
    const omega = (tt) => { const ll = tt - t0; const spin = clamp((ll - 2.2) / 0.8, 0, 1); return 6.2 * spin * spin * (1 - at(tt, l4.s, l4.s + 1.5, 'cubicOut')); };
    let th = 0; for (let s = t0; s < t; s += 1 / 120) th += omega(s) / 120;

    const mix = (k) => { const a = [0x8A, 0x84, 0x7A], b = [0xE5, 0x4B, 0x1F]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`; };
    const tint = (tag) => (tag === 'disc' && heat > 0) ? ['#F07A3A', heat * 0.55] : (tag === 'pad' && heat > 0) ? ['#F07A3A', heat * 0.7] : null;
    const zz = (dz) => this.mv(0, 0, dz);

    const iso = this.iso;
    // الكاميرا: نظرة كاملة ← (l3) زوم على الكاليبر ← (l4) ترجع للديسك ← (l5) زوم على الفحمة
    const lerp2 = (a, b, k) => a + (b - a) * k;
    const pCal = iso([W.PIST.c[0] - 4, W.PIST.c[1], 54]), pPad = iso([W.PAD.x + 14, W.PAD.y + 19, 56]), pDisc = iso([W.DISC.c[0] + 34, W.DISC.c[1] + 6, 50]);
    const c3 = at(t, l3.s - 0.15, l3.s + 0.65, 'cubicInOut') * (1 - at(t, l4.s - 0.1, l4.s + 0.7, 'cubicInOut'));
    const c4 = at(t, l4.s - 0.1, l4.s + 0.7, 'cubicInOut') * (1 - at(t, l5.s - 0.1, l5.s + 0.7, 'cubicInOut'));
    const c5 = at(t, l5.s - 0.1, l5.s + 0.7, 'cubicInOut');
    let z = ZOOM * (1 + 0.04 * at(lt, 2.4, 9, 'sineInOut')), fx = 500, fy = 380;
    const blend = (k, zz, p) => { if (k <= 0) return; z = lerp2(z, zz, k); fx = lerp2(fx, p[0], k); fy = lerp2(fy, p[1], k); };
    blend(c3, 2.5, pCal); blend(c4, 1.6, pDisc); blend(c5, 2.7, pPad);
    const AXc = MX + 500, AYc = MY + 360, toS = (p) => [(p[0] - fx) * z + AXc, (p[1] - fy) * z + AYc];
    X.save(); X.beginPath(); X.roundRect(34, 532, 1012, 836, 10); X.clip();
    X.translate(AXc, AYc); X.scale(z, z); X.translate(-fx, -fy);

    this.L.back.forEach(it => drawItem(ctx, X, lt, it, { rev, tint }));

    // الثقوب والصواميل (تدور مع الديسك)
    const fa = rev ? at(lt, 1.7, 2.3) : 1;
    if (fa > 0) {
      const [cx, cy] = W.DISC.c, top = W.DISC.z1 + 0.15;
      const circ = (px, py, pz, r, n = 14) => { X.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * 6.283, p = iso([px + r * Math.cos(a), py + r * Math.sin(a), pz]); i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]); } X.closePath(); };
      X.save(); X.globalAlpha = fa;
      for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 12; i++) {
        const a = th + i * 6.283 / 12 + ring * 0.26, r = ring ? 62 : 54;
        circ(cx + r * Math.cos(a), cy + r * Math.sin(a), top, 2.6); X.fillStyle = 'rgba(43,41,37,0.72)'; X.fill();
      }
      for (let i = 0; i < 5; i++) { const a = th + i * 6.283 / 5; circ(cx + 17 * Math.cos(a), cy + 17 * Math.sin(a), W.HUB.z1 + 0.2, 3.6, 6);
        X.fillStyle = '#EEE8DD'; X.fill(); X.strokeStyle = '#2B2925'; X.lineWidth = 1.4; X.stroke(); }
      // خط مرجع على الحافة يبيّن اللف
      const pa = iso([cx + 30 * Math.cos(th + 1), cy + 30 * Math.sin(th + 1), top]), pb = iso([cx + 72 * Math.cos(th + 1), cy + 72 * Math.sin(th + 1), top]);
      X.strokeStyle = 'rgba(43,41,37,0.35)'; X.lineWidth = 2; X.beginPath(); X.moveTo(pa[0], pa[1]); X.lineTo(pb[0], pb[1]); X.stroke();
      X.restore();
    }
    // الحرارة: توهّج على حزام الاحتكاك
    if (heat > 0) {
      const p = iso([W.DISC.c[0] + 58, W.DISC.c[1], W.DISC.z1]);
      const g = X.createRadialGradient(p[0], p[1], 4, p[0], p[1], 170);
      g.addColorStop(0, `rgba(255,120,40,${0.55 * heat})`); g.addColorStop(1, 'rgba(255,120,40,0)');
      X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = g; X.beginPath(); X.ellipse(p[0], p[1], 190, 95, 0, 0, 6.283); X.fill(); X.restore();
    }

    // الفحمة السفلية تطلع، والعلوية + البستم ينزلون (2.5 وحدة = الفجوة)
    const g1 = zz(2.5 * grip), g2 = zz(-2.5 * grip);
    this.T.padBot.forEach(it => drawItem(ctx, X, lt, it, { rev, tint, dx: g1[0], dy: g1[1] }));
    this.L.mid.forEach(it => drawItem(ctx, X, lt, it, { rev, tint }));
    this.T.piston.forEach(it => drawItem(ctx, X, lt, it, { rev, dx: g2[0], dy: g2[1] }));
    if (wear < 1) this.T.padTop.forEach(it => drawItem(ctx, X, lt, it, { rev, tint, dx: g2[0], dy: g2[1], alpha: 1 - wear }));
    if (wear > 0) this.T.padTopWorn.forEach(it => drawItem(ctx, X, lt, it, { tint, dx: g2[0], dy: g2[1], alpha: wear }));

    this.L.front.forEach(it => drawItem(ctx, X, lt, it, { rev }));

    // الدواسة + ذراع الدفع (تنداس مع l2)
    const pa = rev ? at(lt, 1.9, 2.4) : 1;
    if (pa > 0) {
      const [px, py, pz] = W.PEDAL.pivot, ang = (58 - 26 * press) * Math.PI / 180;
      const end = [px, py + W.PEDAL.len * Math.cos(ang), pz + W.PEDAL.len * Math.sin(ang)];
      const mid = [px, py + W.PEDAL.len * 0.32 * Math.cos(ang), pz + W.PEDAL.len * 0.32 * Math.sin(ang)];
      const P0 = iso([px, py, pz]), P1 = iso(end), Pm = iso(mid), Pr = iso([px + 4, W.MC.y + W.MC.d, 28]);
      X.save(); X.globalAlpha = pa; X.lineCap = 'round';
      X.strokeStyle = '#8A847A'; X.lineWidth = 4; X.beginPath(); X.moveTo(Pm[0], Pm[1]); X.lineTo(Pr[0], Pr[1]); X.stroke();
      X.strokeStyle = '#2B2925'; X.lineWidth = 7; X.beginPath(); X.moveTo(P0[0], P0[1]); X.lineTo(P1[0], P1[1]); X.stroke();
      const f0 = iso([px - 12, end[1], end[2]]), f1 = iso([px + 12, end[1], end[2]]);
      X.strokeStyle = press > 0.05 ? C.acc : '#2B2925'; X.lineWidth = 13; X.beginPath(); X.moveTo(f0[0], f0[1]); X.lineTo(f1[0], f1[1]); X.stroke();
      X.fillStyle = '#FFFDF9'; X.strokeStyle = '#2B2925'; X.lineWidth = 2; X.beginPath(); X.arc(P0[0], P0[1], 6, 0, 6.283); X.fill(); X.stroke();
      // سهم «دوس» فوق الدواسة
      const ka = at(t, l2.s - 0.1, l2.s + 0.2) * (1 - at(t, l3.s - 0.2, l3.s));
      if (ka > 0) { const b = iso([px, end[1], end[2] + 26]), dy = 10 * Math.sin(lt * 9);
        X.globalAlpha = ka; X.fillStyle = C.acc; X.beginPath(); X.moveTo(b[0], b[1] + 18 + dy); X.lineTo(b[0] - 14, b[1] - 2 + dy); X.lineTo(b[0] - 5, b[1] - 2 + dy); X.lineTo(b[0] - 5, b[1] - 22 + dy); X.lineTo(b[0] + 5, b[1] - 22 + dy); X.lineTo(b[0] + 5, b[1] - 2 + dy); X.lineTo(b[0] + 14, b[1] - 2 + dy); X.closePath(); X.fill(); }
      X.restore();
    }

    // الزيت: نقاط حمرا تمشي بالليّة من الماستر للكاليبر
    const fl = flow * (1 - at(t, l4.e, l4.e + 0.6));
    if (fl > 0) {
      const head = this.plen * flow, gap = 9;
      X.save(); X.fillStyle = C.acc;
      for (let s = (lt * 40) % gap; s < head; s += gap) { const p = iso(this.pointOnPath(s)); X.globalAlpha = fl * Math.min(1, (head - s) / 20 + 0.3); X.beginPath(); X.arc(p[0], p[1], 3.3, 0, 6.283); X.fill(); }
      X.restore();
    }

    X.restore();
    // أسماء القطع (تطلع مع خطوتها) — بحجم ثابت على الشاشة مهما كان الزوم
    const label = (txt, w3, dxl, dyl, a) => { if (a <= 0) return; const p = toS(iso(w3)), q = [p[0] + dxl, p[1] + dyl];
      X.save(); X.globalAlpha = a; X.strokeStyle = C.acc; X.lineWidth = 2; X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(q[0], q[1]); X.stroke();
      X.fillStyle = C.acc; X.beginPath(); X.arc(p[0], p[1], 4, 0, 6.283); X.fill();
      X.font = ctx.font('body', 800, 30); const w = X.measureText(txt).width + 30;
      X.fillStyle = '#1B1A17'; X.beginPath(); X.roundRect(q[0] - w / 2, q[1] - 26 + (dyl < 0 ? -18 : 18), w, 44, 22); X.fill(); X.restore();
      ctx.text(X, txt, q[0], q[1] + 6 + (dyl < 0 ? -18 : 18), { family: 'body', weight: 800, size: 30, color: '#FFF', alpha: a }); };
    const k1 = at(t, l2.s + 0.2, l2.s + 0.6, 'expoOut') * (1 - at(t, l3.s - 0.3, l3.s));
    const k2 = at(t, l3.s + 0.2, l3.s + 0.6, 'expoOut') * (1 - at(t, l4.s - 0.3, l4.s));
    const k3 = at(t, l4.s + 0.2, l4.s + 0.6, 'expoOut') * (1 - at(t, l5.s - 0.3, l5.s));
    const k4 = at(t, l5.s + 0.3, l5.s + 0.7, 'expoOut');
    label('الماستر', [W.MC.x + 20, W.MC.y + 10, 40], -10, -90, k1);
    label('ليّة الزيت', [104, 50, 6], 40, 80, k1);
    label('البستم', [W.PIST.c[0], W.PIST.c[1], 72], 110, -150, k2);
    label('الفحمة', [W.PAD.x, W.PAD.y + W.PAD.d, 57], -150, 150, k2);
    label('الديسك', [W.DISC.c[0] - 40, W.DISC.c[1] + 40, W.DISC.z1], -90, 110, k3);
    label('الفحمة تنحف', [W.PAD.x, W.PAD.y + W.PAD.d, 57], -120, 150, k4);
  } });
