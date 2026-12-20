/* l5–l6 — «الرادف للتجارة والمقاولات. ابنِ بثقة.» + «اطلب عرض سعرك الحين، اتصل علينا أو راسلنا واتساب.»
   ختام «من المخطط للحقيقة»: أفق الدوحة وقت الغروب يرتسم خطوط مخطط ذهبية والشعار فوق بحلقة ذهبية،
   الاسم مع «الرادف»، وعلى «ابنِ بثقة» الأفق ينكشف حقيقي تحت خط المسح؛ بعدها «اطلب عرض سعرك الحين» والرقم مع «اتصل». */
const OUT = { ar: 'الرادف للتجارة والمقاولات', en: 'AL RADEF TRADING & CONTRACTING W.L.L', phone: '6626 7596' };
MOTION.scene({
  id: 'outro',
  setup(ctx) {
    const b3 = ctx.wordTime('l5', 3).s - .06, d1 = Math.min(b3 - .05, ctx.scene.start + 1.25);
    this.bg = { t: -1, vid: 'sky', bp: { img: 'edge_sky', d0: ctx.scene.start - .2, d1, r0: b3, r1: b3 + .9 } };
    R.foot([this.bg], ctx.scene.start - .5, ctx.scene.end + .2);
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, a, prog, eo, qo, sio, lerp, W, H } = R, w5 = i => ctx.wordTime('l5', i), w6 = i => ctx.wordTime('l6', i);
    // الخلفية: المخطط ← الأفق الحقيقي، وبعد الانكشاف تعتيم كحلي للكتابة
    const f = [.5, .5, lerp(1.0, 1.06, sio(prog(lt, 0, ctx.scene.dur)))];
    R.bpDraw(X, ctx, this.bg, t, f);
    const kt = qo(prog(t, this.bg.bp.r0 + .3, this.bg.bp.r1 + .6));
    if (kt > 0) { X.fillStyle = a(C.deep, .38 * kt); X.fillRect(0, 0, W, H); }
    let g = X.createLinearGradient(0, 960, 0, H); g.addColorStop(0, a(C.deep, 0)); g.addColorStop(.3, a(C.deep, .72)); g.addColorStop(1, a(C.deep, .94));
    X.fillStyle = g; X.fillRect(0, 960, W, H - 960);
    g = X.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, a(C.deep, .55)); g.addColorStop(1, a(C.deep, 0));
    X.fillStyle = g; X.fillRect(0, 0, W, 420);
    // الشعار فوق + حلقة ذهبية + لمعة
    const kl = qo(prog(lt, .05, .75)), Rr = 112, cx = 540, cy = 212, sc = .93 + .07 * kl;
    if (kl > 0) {
      X.save(); X.globalAlpha = Math.min(1, kl * 1.4);
      X.translate(cx, cy); X.scale(sc, sc); X.translate(-cx, -cy);
      X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 40; X.shadowOffsetY = 14;
      X.drawImage(ctx.img('logo'), cx - Rr, cy - Rr, Rr * 2, Rr * 2);
      X.shadowColor = 'transparent';
      const sw = prog(lt, .8, 1.6);
      if (sw > 0 && sw < 1) {
        X.save(); X.beginPath(); X.arc(cx, cy, Rr * .97, 0, 6.283); X.clip();
        const sx = lerp(cx - Rr - 120, cx + Rr + 120, sw), sg = X.createLinearGradient(sx - 50, 0, sx + 50, 0);
        sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.45)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
        X.translate(sx, cy); X.transform(1, 0, -.4, 1, 0, 0); X.translate(-sx, -cy); X.fillStyle = sg; X.fillRect(sx - 70, cy - Rr - 30, 140, 2 * Rr + 60);
        X.restore();
      }
      X.restore();
      const kr = sio(prog(lt, .25, 1.3)), gr = X.createLinearGradient(cx - Rr, cy - Rr, cx + Rr, cy + Rr);
      gr.addColorStop(0, C.goldL); gr.addColorStop(.35, C.gold); gr.addColorStop(.7, C.goldD); gr.addColorStop(1, C.goldL);
      X.save(); X.strokeStyle = gr; X.lineWidth = 3.5; X.lineCap = 'round';
      X.beginPath(); X.arc(cx, cy, Rr + 18, -Math.PI / 2, -Math.PI / 2 - 6.283 * kr, true); X.stroke();
      X.strokeStyle = a(C.gold, .35); X.lineWidth = 2; X.beginPath(); X.arc(cx, cy, Rr + 31, -Math.PI / 2, -Math.PI / 2 + 6.283 * kr); X.stroke();
      X.restore();
    }
    // الاسم مع «الرادف»
    const s0 = w5(0).s, k1 = qo(prog(t, s0 - .08, s0 + .42)), k2 = qo(prog(t, s0 + .2, s0 + .85));
    X.save(); X.beginPath(); X.rect(0, 1040, W, 120); X.clip();
    if (k1 > 0) R.txt(X, OUT.ar, 540, 1125 + (1 - k1) * 110, { weight: 800, size: 72, color: '#fff', shadow: { blur: 20, y: 4, color: 'rgba(0,0,0,.6)' } });
    X.restore();
    if (k2 > 0) R.txt(X, OUT.en, 540, 1186, { weight: 500, size: 25, ls: lerp(12, 5, k2), color: C.gold, dir: 'ltr', alpha: k2 });
    R.dimLine(X, 790, 1228, 500, prog(t, s0 + .3, s0 + .9));
    // «ابنِ بثقة» (الكسرة نرسمها بنفسنا: Changa يرسمها نقطة صغيرة)
    const s3 = w5(3).s, k3 = eo(prog(t, s3 - .05, s3 + .35));
    X.save(); X.beginPath(); X.rect(0, 1250, W, 170); X.clip();
    if (k3 > 0) {
      const o = { weight: 800, size: 112, color: '#fff', shadow: { blur: 28, y: 6, color: 'rgba(0,0,0,.6)' } }, y = 1362 + (1 - k3) * 130;
      const wa = R.measure(X, 'ابن', o), wb = R.measure(X, 'بثقة', o), sp = R.measure(X, ' ', o), tot = wa + sp + wb, xr = 540 + tot / 2;
      R.txt(X, 'ابن', xr, y, { ...o, align: 'right' }); R.txt(X, 'بثقة', xr - wa - sp, y, { ...o, align: 'right' });
      const nx = xr - wa + R.measure(X, 'ن', o) * .42, ny = y + 33;
      X.save(); X.fillStyle = '#fff'; X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 12; X.translate(nx, ny); X.rotate(-.42); X.fillRect(-18, -5.3, 36, 10.6); X.restore();
    }
    X.restore();
    // «اطلب عرض سعرك الحين» + الرقم مع «اتصل» + «اتصال · واتساب» مع «راسلنا»
    const t0 = w6(0).s, k4 = qo(prog(t, t0 - .05, t0 + .4));
    if (k4 > 0) R.txt(X, 'اطلب عرض سعرك الحين', 540, 1452 + (1 - k4) * 26, { weight: 500, size: 46, color: C.goldL, alpha: k4, shadow: { blur: 14, y: 3, color: 'rgba(0,0,0,.6)' } });
    const t4 = w6(4).s, k5 = eo(prog(t, t4 - .1, t4 + .35)), k6 = qo(prog(t, w6(7).s - .1, w6(7).s + .4));
    if (k5 > 0) {
      X.save(); X.beginPath(); X.rect(0, 1478, W, 130); X.clip();
      R.txt(X, OUT.phone, 540, 1576 + (1 - k5) * 110, { weight: 700, size: 98, ls: 4, color: '#fff', dir: 'ltr', shadow: { blur: 24, y: 5, color: 'rgba(0,0,0,.6)' } });
      X.restore();
      X.save(); X.globalAlpha = k5; X.fillStyle = C.gold; X.fillRect(540 - 220 * k5, 1612, 440 * k5, 2); X.restore();
    }
    if (k6 > 0) R.txt(X, 'اتصال  ·  واتساب', 540, 1670 + (1 - k6) * 20, { weight: 600, size: 38, color: C.gold, alpha: k6 });
  }
});
