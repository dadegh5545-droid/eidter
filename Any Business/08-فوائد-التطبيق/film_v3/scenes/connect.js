/* الفصل 01 — «اربط كل حساباتك في مكان واحد… حتى قوقل وموقعك.» + «وما عندك حسابات؟ فريقنا يفتحها لك، ويربطها.»
   المنصات الخمس مبعثرة ومايلة ← على «اربط» يطلع مربع AB بالنص وتنمد منه خيوط تسحب كل منصة لمكانها (طقّة حلقة)،
   وبيانات تمشي بالخيوط ← «حتى قوقل وموقعك» يطيرون (كرت قوقل يطلع باسم «إعلانات قوقل» وشعارها) من تحت وينربطون (كرت إعلانات قوقل أعرض).
   «وما عندك حسابات؟» الكروت تنصرف (السائل ينزل) وتبقى إطارات منقّطة، والخيوط تنسحب ←
   «فريقنا» وسم الفريق تحت المربع ← «يفتحها لك» كل كرت يتعبّى من تحت بموجة ← «ويربطها» الخيوط ترجع كلها. */
MOTION.scene({
  id: 'connect',
  setup(ctx) {
    const r = ctx.rng('connect');
    this.S = [
      { id: 'x', x: 540, y: 650 }, { id: 'tt', x: 250, y: 800 }, { id: 'ig', x: 830, y: 800 },
      { id: 'fb', x: 195, y: 1110 }, { id: 'yt', x: 885, y: 1110 },
      { id: 'gg', x: 285, y: 1430, late: 'قوقل', li: 7, w: 340, size: 31 }, { id: 'web', x: 790, y: 1430, late: 'موقعك', li: 8 },
    ].map(s => ({ ...s, dx: r.range(-120, 120), dy: r.range(-80, 80), rot: r.range(-.3, .3), ph: r.range(0, 6.28) }));
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, plat, wf, tag } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .03 * co(lt / ctx.scene.dur); X.translate(540, 1080); X.scale(dz, dz); X.translate(-540, -1080); }
    const L4 = i => ctx.wordTime('l4', i).s, L5 = i => ctx.wordTime('l5', i).s;
    const tA = L4(0), tM = wf(ctx, 'l4', 'مكان', 4);
    const tN = L5(0), tH = wf(ctx, 'l5', 'حسابات', 2), tF = wf(ctx, 'l5', 'فريقنا', 3), tO = wf(ctx, 'l5', 'يفتحها', 4), tR = wf(ctx, 'l5', 'يربطها', 6);
    const HX = 540, HY = 1090, TW = 272, TH = 100;

    /* حالة كل كرت */
    const st = this.S.map((s, i) => {
      const late = !!s.late, tL = late ? wf(ctx, 'l4', s.late, s.li) : 0;
      const kIn = late ? qio(prog(t, tL - .3, tL + .15)) : eo(prog(lt, .04 + i * .06, .5 + i * .06));
      const cT = late ? tL + .02 : tA + .12 + i * .085;                       // لحظة الربط
      const q = late ? 1 : qio(prog(t, cT - .18, cT + .32));
      const drift = (1 - q) * 10;
      let x = lerp(s.x + s.dx + Math.sin(t * 1.3 + s.ph) * drift, s.x, q), y = lerp(s.y + s.dy + Math.cos(t * 1.1 + s.ph) * drift, s.y, q);
      if (late) y += (1 - kIn) * 620;
      const rot = s.rot * (1 - q) * (late ? 0 : 1) + (late ? (1 - kIn) * (s.x < 540 ? -.35 : .35) : 0);
      const kd = eo(prog(t, tH - .25 + i * .05, tH + .3 + i * .05));          // تنصرف
      const rT = tO - .05 + i * .1, kr = co(prog(t, rT, rT + .5));             // تتعبّى
      const fill = t < tO - .1 ? 1 - kd : kr;
      const kc1 = co(prog(t, cT - .18, cT + .28)) * (1 - eo(prog(t, tH - .3 + i * .04, tH + .2 + i * .04)));
      const lT = tR - .05 + i * .045, kc2 = co(prog(t, lT, lT + .35));
      return { s, i, x, y, rot, kIn, cT, fill, rT, lT, cable: Math.max(kc1, kc2), linked: (t > cT + .28 && t < tH) || t > lT + .35, show: kIn > 0 };
    });

    /* الخيوط (ورا كل شي) */
    st.forEach(o => {
      if (!o.show || o.cable <= 0) return;
      const x0 = HX, y0 = HY, x1 = o.x, y1 = o.y, mx = (x0 + x1) / 2 + (y1 - y0) * .18, my = (y0 + y1) / 2 - (x1 - x0) * .18;
      const k = o.cable, N = 40;
      X.save(); X.strokeStyle = a(P.mint, .55); X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();
      for (let j = 0; j <= N * k; j++) { const u = j / N, px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1; j ? X.lineTo(px, py) : X.moveTo(px, py); }
      X.stroke();
      // بيانات تمشي من الحساب للمربع
      if (o.linked && k >= 1) for (let d = 0; d < 2; d++) {
        const u = 1 - ((t * .8 + o.i * .19 + d * .5) % 1), px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1;
        X.fillStyle = a(P.mint, .9 * Math.sin(Math.PI * u)); X.beginPath(); X.arc(px, py, 6, 0, 7); X.fill();
      }
      X.restore();
    });

    /* المربع AB بالنص */
    const kHub = eo(prog(t, tA - .12, tA + .42)), dim = eo(prog(t, tH - .1, tH + .5)) * (1 - eo(prog(t, tR - .05, tR + .4)));
    if (kHub > 0) {
      const glow = .22 + .2 * Math.max(...[tM, tR + .3].map(t0 => { const k = prog(t, t0, t0 + .9); return k > 0 && k < 1 ? 1 - k : 0; }));
      const g = X.createRadialGradient(HX, HY, 0, HX, HY, 420); g.addColorStop(0, a(P.mint, glow * kHub * (1 - dim * .7))); g.addColorStop(1, a(P.mint, 0)); X.fillStyle = g; X.fillRect(0, HY - 420, 1080, 840);
      AB.logo(X, ctx, HX, HY, 200 * (.75 + .25 * kHub), { alpha: kHub * (1 - dim * .6) });
    }

    /* الكروت */
    st.forEach(o => {
      if (!o.show) return;
      X.save(); X.translate(o.x, o.y); X.rotate(o.rot); X.scale(.9 + .1 * o.kIn, .9 + .1 * o.kIn);
      const tw = o.s.w || TW;
      plat(X, ctx, o.s.id, -tw / 2, -TH / 2, tw, TH, { alpha: o.kIn, fill: o.fill, t, size: o.s.size || 34 });
      // «+» على الكرت الفاضي وقت الفريق
      const kp = eo(prog(t, tF - .1 + o.i * .03, tF + .3 + o.i * .03)) * (1 - clamp(o.fill * 2.5));
      if (kp > 0) { X.fillStyle = a(P.mint, .95 * kp); X.beginPath(); X.arc(-tw / 2 + 30, -TH / 2 + 2, 22 * kp, 0, 7); X.fill(); icon(X, 'plus', -tw / 2 + 30, -TH / 2 + 2, 26 * kp, 1, P.navy, 5); }
      X.restore();
      // طقّة الربط: حلقة تتسع حول الكرت
      [o.cT + .26, o.lT + .33].forEach((t0, j) => {
        const k = prog(t, t0, t0 + .5); if (k <= 0 || k >= 1) return;
        const tw = o.s.w || TW; X.save(); X.strokeStyle = a(P.mint, .7 * (1 - k)); X.lineWidth = 4; AB.rr(X, o.x - tw / 2 - 14 * eo(k), o.y - TH / 2 - 14 * eo(k), tw + 28 * eo(k), TH + 28 * eo(k), 22); X.stroke(); X.restore();
      });
    });

    /* تحت المربع: عدد المربوط ← وسم الفريق */
    const nL = st.filter(o => o.linked).length, kTeam = eo(prog(t, tF - .1, tF + .35)) * (1 - eo(prog(t, tR + .45, tR + .8)));
    const kCnt = eo(prog(t, tA + .5, tA + .9)) * (1 - eo(prog(t, tH - .2, tH + .1)));
    const kCnt2 = eo(prog(t, tR + .55, tR + .9));
    if (kCnt > 0) tag(X, ctx, `${nL} حسابات مربوطة`, HX, HY + 162, { align: 'center', size: 28, fill: a(P.mint, .16), color: P.mint, alpha: kCnt });
    if (kCnt2 > 0) tag(X, ctx, `${nL} حسابات مربوطة`, HX, HY + 162, { align: 'center', size: 28, fill: a(P.mint, .16), color: P.mint, alpha: kCnt2 });
    if (kTeam > 0) {
      const y = HY + 162 + (1 - kTeam) * 20;
      X.save(); X.globalAlpha = kTeam; X.fillStyle = P.mint; AB.rr(X, HX - 190, y - 36, 380, 72, 10); X.fill(); X.restore();
      icon(X, 'users', HX + 140, y, 42, kTeam, P.navy, 5);
      ctx.text(X, 'فريق إني بزنس', HX - 22, y + 11, { family: 'display', weight: 800, size: 32, color: P.navy, alpha: kTeam });
    }
    X.restore();

    /* من داخل التطبيق: «لنجهّز حساباتك… ويربطها فريقنا لك» + «يربطه فريقنا» تحت كل حساب */
    { const ws = ctx.wordsOf('l5'), t0 = ws[ws.length - 1].e - .05;
      AB.proof(X, ctx, t, { img: 'p1', t0, w: 960, cy: 1215, hl: [{ kind: 'under', x: 136, y: 180, w: 268, h: 46, at: t0 + .45 }, { x: 412, y: 850, w: 297, h: 79, at: t0 + .85, r: 24 }] }); }

    /* العناوين */
    const hs = { size: 94, maxWidth: 1000 };
    head(X, ctx, t, 'اربط كل حساباتك', 540, 420, { ...hs, line: 'l4', from: 0, out: L4(3) - .16 });
    head(X, ctx, t, 'في مكان واحد…', 540, 420, { ...hs, line: 'l4', from: 3, out: L4(6) - .16 });
    head(X, ctx, t, 'حتى قوقل وموقعك.', 540, 420, { ...hs, size: 84, line: 'l4', from: 6, out: tN - .2 });
    head(X, ctx, t, 'وما عندك حسابات؟', 540, 420, { ...hs, line: 'l5', from: 0, out: tF - .16 });
    head(X, ctx, t, 'فريقنا يفتحها لك، ويربطها.', 540, 420, { ...hs, size: 84, line: 'l5', from: 3 });
  },
});
