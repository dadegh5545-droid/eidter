/* الفصل 02 — «ونسوي لك الفيديو… وينزل على كل منصاتك بضغطة.»
   استوديو المحتوى: على «ونسوي» عدسة تصوير (زوايا + REC + وقت) فوق لقطة المنتج ← على «الفيديو» غالق أبيض
   والإطار يصير فيديو جاهز بعنوان وشريط تشغيل ← «وينزل» الفيديو يزحف يسار والمنصات الخمس تطلع يمين بخيوط
   ← «بضغطة» الماوس يضغط «انشر على الكل» وعلامات صح ورا بعض ← «تم النشر على 5 منصات». */
MOTION.scene({
  id: 'create',
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, cursor, mix, wf, plFill } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .028 * co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }
    const W = i => ctx.wordTime('l9', i).s;
    const t0 = W(0), tV = wf(ctx, 'l9', 'الفيديو', 3), tD = wf(ctx, 'l9', 'وينزل', 4), pub = wf(ctx, 'l9', 'بضغطة', 8);
    /* كرت الاستوديو */
    const kc = eo(prog(lt, 0, .55));
    AB.card(X, 110, 600 + (1 - kc) * 40, 860, 860, { r: 40, fill: P.deep, alpha: kc, stroke: a(P.cream, .1) });
    if (kc > 0) {
      ctx.text(X, 'استوديو المحتوى', 925, 662, { family: 'body', weight: 700, size: 30, color: P.cream, align: 'right', alpha: kc });
      icon(X, 'cam', 160, 652, 40, kc, P.pink, 5);
      ctx.text(X, 'مثال توضيحي', 205, 662, { family: 'body', weight: 500, size: 22, color: P.mut, align: 'left', alpha: kc });
      X.fillStyle = a(P.cream, .08 * kc); X.fillRect(140, 690, 800, 2);
    }
    /* الفيديو */
    const kL = qio(prog(t, tD - .1, tD + .45));
    const VW = 300, VH = 533, vx = lerp(390, 150, kL), vy = 730;
    const kV = eo(prog(lt, .1, .55)), kDone = eo(prog(t, tV - .02, tV + .3));
    if (kV > 0) {
      X.save(); X.globalAlpha = kV; X.fillStyle = '#000'; AB.rr(X, vx, vy, VW, VH, 26); X.fill();
      AB.photo(X, ctx, 'cup', vx, vy, VW, VH, lerp(1.45, 1.15, co(prog(t, t0 - .2, tV + .1))) + .1 * prog(t, tV, ctx.scene.end));
      X.restore();
      // عدسة التصوير (قبل «الفيديو»)
      const kR = eo(prog(t, t0 - .15, t0 + .3)) * (1 - kDone);
      if (kR > 0) {
        X.save(); X.globalAlpha = kR; X.strokeStyle = '#FFFFFF'; X.lineWidth = 5; X.lineCap = 'square';
        const m = 26 + (1 - kR) * 20, L = 44;
        [[vx + m, vy + m, 1, 1], [vx + VW - m, vy + m, -1, 1], [vx + m, vy + VH - m, 1, -1], [vx + VW - m, vy + VH - m, -1, -1]].forEach(([x, y, sx, sy]) => { X.beginPath(); X.moveTo(x, y + sy * L); X.lineTo(x, y); X.lineTo(x + sx * L, y); X.stroke(); });
        // تركيز: مربع صغير بالنص
        const fk = .5 + .5 * Math.sin(t * 9);
        X.strokeStyle = a('#FFFFFF', .5 + .4 * fk); X.lineWidth = 3; X.strokeRect(vx + VW / 2 - 40, vy + VH / 2 - 40, 80, 80);
        X.fillStyle = a('#FF3B30', .55 + .45 * (Math.sin(t * 7) > 0 ? 1 : 0)); X.beginPath(); X.arc(vx + VW - 70, vy + 62, 10, 0, 7); X.fill();
        X.restore();
        const sec = Math.max(0, Math.floor((t - t0 + .2) * 1)) ;
        ctx.text(X, 'REC', vx + VW - 52, vy + 72, { family: 'num', weight: 800, size: 24, color: '#fff', align: 'left', dir: 'ltr', alpha: kR });
        ctx.text(X, `00:0${Math.min(9, sec)}`, vx + 40, vy + 72, { family: 'num', weight: 700, size: 24, color: '#fff', align: 'left', dir: 'ltr', alpha: kR });
      }
      // غالق: وميض أبيض على «الفيديو»
      const kSh = prog(t, tV - .04, tV + .22); if (kSh > 0 && kSh < 1) { X.save(); X.fillStyle = a('#FFFFFF', .85 * Math.pow(1 - kSh, 2)); AB.rr(X, vx, vy, VW, VH, 26); X.fill(); X.restore(); }
      // فيديو جاهز: تدرّج + عنوان + شريط تشغيل
      if (kDone > 0) {
        X.save(); X.globalAlpha = kDone; const g = X.createLinearGradient(0, vy + VH * .55, 0, vy + VH); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); X.fillStyle = g; AB.rr(X, vx, vy, VW, VH, 26); X.fill(); X.restore();
        ctx.text(X, 'عرض اليوم', vx + VW - 26, vy + VH - 70, { family: 'display', weight: 800, size: 38, color: '#fff', align: 'right', alpha: kDone });
        const pp = prog(t, tV + .2, ctx.scene.end);
        X.fillStyle = a('#FFFFFF', .35 * kDone); X.fillRect(vx + 24, vy + VH - 34, VW - 48, 5);
        X.fillStyle = a('#FFFFFF', kDone); X.fillRect(vx + VW - 24 - (VW - 48) * pp, vy + VH - 34, (VW - 48) * pp, 5);
        X.save(); X.globalAlpha = kDone; X.fillStyle = P.mint; AB.rr(X, vx + 20, vy + 22, 112, 40, 8); X.fill(); X.restore();
        ctx.text(X, 'جاهز ✓', vx + 76, vy + 50, { family: 'body', weight: 800, size: 22, color: P.navy, alpha: kDone });
      }
    }
    /* المنصات */
    const plats = ['ig', 'tt', 'sc', 'fb', 'yt', 'x', 'li'], n = plats.length;
    plats.forEach((id, i) => {
      const s0 = tD + .05 + i * .06, k = eo(prog(t, s0, s0 + .45)); if (k <= 0) return;
      const x = 490, y = 730 + i * 80, w = 440, h = 68;
      const kl = co(prog(t, s0 + .1, s0 + .5));
      X.save(); X.strokeStyle = a(P.mint, .35); X.lineWidth = 2.5;
      const x0 = vx + VW, y0 = vy + VH / 2, x1 = x, y1 = y + h / 2;
      X.beginPath(); X.moveTo(x0, y0); const xm = lerp(x0, x1, kl), ym = lerp(y0, y1, kl * kl * (3 - 2 * kl));
      X.bezierCurveTo(lerp(x0, (x0 + x1) / 2, kl), y0, lerp(x0, (x0 + x1) / 2, kl), lerp(y0, y1, kl), xm, ym); X.stroke(); X.restore();
      X.save(); X.globalAlpha = k; X.translate((1 - k) * 80, 0);
      X.fillStyle = a(P.cream, .08); AB.rr(X, x, y, w, h, 12); X.fill();
      X.fillStyle = plFill(X, id, x + w - 64, y + 11, 46, 46); AB.rr(X, x + w - 64, y + 11, 46, 46, 11); X.fill();
      if (id === 'x') { X.strokeStyle = a(P.cream, .25); X.lineWidth = 2; AB.rr(X, x + w - 64, y + 11, 46, 46, 11); X.stroke(); }
      AB.mark(X, id, x + w - 41, y + h / 2, 27, { tt: false });
      ctx.text(X, AB.PL[id].name, x + w - 82, y + 45, { family: 'body', weight: 700, size: 29, color: P.cream, align: 'right' });
      const kc2 = eo(prog(t, pub + .2 + i * .05, pub + .5 + i * .05));
      if (kc2 > 0) { X.fillStyle = mix(P.deep, P.mint, kc2); X.beginPath(); X.arc(x + 40, y + h / 2, 20, 0, 7); X.fill(); icon(X, 'check', x + 40, y + h / 2, 26, kc2, P.navy, 4.5); }
      else { X.strokeStyle = a(P.cream, .3); X.lineWidth = 2.5; X.beginPath(); X.arc(x + 40, y + h / 2, 18, 0, 7); X.stroke(); }
      X.restore();
    });
    /* زر «انشر على الكل» */
    const kBt = eo(prog(t, tD + .5, tD + .9));
    if (kBt > 0) {
      const press = prog(t, pub + .05, pub + .2), bs = 1 - .035 * Math.sin(Math.PI * press), done = eo(prog(t, pub + .2, pub + .5));
      X.save(); X.globalAlpha = kBt; X.translate(540, 1385); X.scale(bs, bs); X.translate(-540, -1385);
      X.fillStyle = P.mint; AB.rr(X, 150, 1340, 780, 90, 14); X.fill(); X.restore();
      ctx.text(X, done > .5 ? `تم النشر على ${n} منصات` : 'انشر على الكل', 540, 1398, { family: 'display', weight: 800, size: 34, color: P.navy, alpha: kBt });
      const cxp = ctx.kf(t, [[pub - .5, 900], [pub, 600, 'cubicInOut']]), cyp = ctx.kf(t, [[pub - .5, 1560], [pub, 1395, 'cubicInOut']]);
      if (t > pub - .5 && t < pub + .9) cursor(X, cxp, cyp, press > 0 ? prog(t, pub + .05, pub + .45) : 0, { ring: P.mint, fill: P.navy });
    }
    X.restore();
    /* العناوين */
    /* من داخل التطبيق: «طلبات الفيديو — يصنعه فريقنا» + «النشر: على كل الحسابات معًا» */
    { const ws = ctx.wordsOf('l9'), t0 = ws[ws.length - 1].e - .05;
      AB.proof(X, ctx, t, { img: 'p3', t0, w: 950, cy: 1150, hl: [{ x: 12, y: 34, w: 1186, h: 654, at: t0 + .45, r: 40 }, { x: 14, y: 735, w: 1182, h: 255, at: t0 + .85, r: 30 }] }); }
    head(X, ctx, t, 'وفريقنا يسوي لك الفيديو…', 540, 420, { size: 68, line: 'l9', from: 0, maxWidth: 1000, out: tD - .18 });
    head(X, ctx, t, 'وينزل على كل منصاتك بضغطة وحدة.', 540, 420, { size: 74, line: 'l9', from: 4, maxWidth: 1000 });
  },
});
