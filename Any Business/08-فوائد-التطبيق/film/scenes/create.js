/* الفصل الثاني — «وأنت؟ محتواك ينصنع من صورك، وينزل على كل حساباتك بضغطة.»
   «وأنت؟» على حقل وردي كامل (نداء للهوك) ← الحقل ينكمش ويصير استوديو المحتوى ← صورك تطير وتصير فيديو عمودي
   ← الفيديو يتوصّل بحساباتك الستة ← «انشر على الكل» ← علامات صح ورا بعض. */
MOTION.scene({
  id: 'create',
  photo(X, ctx, kind, x, y, w, h, zoom = 1) {
    const P = ctx.P;
    X.save(); AB.rr(X, x, y, w, h, Math.min(w, h) * .08); X.clip();
    X.translate(x + w / 2, y + h / 2); X.scale(zoom, zoom); X.translate(-w / 2, -h / 2);
    const s = Math.min(w, h);
    if (kind === 'cup') {
      X.fillStyle = P.sand; X.fillRect(-w, -h, w * 3, h * 3); X.fillStyle = AB.a(P.teal, .18); X.fillRect(-w, h * .68, w * 3, h);
      X.fillStyle = P.teal; AB.rr(X, w / 2 - s * .2, h * .36, s * .4, s * .36, [0, 0, s * .12, s * .12]); X.fill();
      X.strokeStyle = P.teal; X.lineWidth = s * .05; X.beginPath(); X.arc(w / 2 + s * .22, h * .5, s * .08, -1.4, 1.4); X.stroke();
      X.strokeStyle = AB.a(P.cream, .9); X.lineWidth = s * .03; X.lineCap = 'round';
      [-.08, .04].forEach(d => { X.beginPath(); X.moveTo(w / 2 + s * d, h * .3); X.bezierCurveTo(w / 2 + s * (d - .06), h * .22, w / 2 + s * (d + .06), h * .17, w / 2 + s * d, h * .1); X.stroke(); });
    } else if (kind === 'gift') {
      X.fillStyle = P.mint; X.fillRect(-w, -h, w * 3, h * 3);
      X.fillStyle = P.pink; X.fillRect(w / 2 - s * .26, h * .36, s * .52, s * .4); X.fillStyle = P.maroon; X.fillRect(w / 2 - s * .3, h * .3, s * .6, s * .1);
      X.fillStyle = P.cream; X.fillRect(w / 2 - s * .04, h * .3, s * .08, s * .46);
      X.strokeStyle = P.cream; X.lineWidth = s * .04; X.beginPath(); X.ellipse(w / 2 - s * .09, h * .26, s * .09, s * .05, -.5, 0, 7); X.stroke(); X.beginPath(); X.ellipse(w / 2 + s * .09, h * .26, s * .09, s * .05, .5, 0, 7); X.stroke();
    } else {
      X.fillStyle = P.pink; X.fillRect(-w, -h, w * 3, h * 3); X.fillStyle = AB.a(P.maroon, .35); X.fillRect(-w, h * .72, w * 3, h);
      X.fillStyle = P.cream; X.beginPath(); X.moveTo(w / 2 - s * .17, h * .5); X.lineTo(w / 2 + s * .17, h * .5); X.lineTo(w / 2 + s * .13, h * .8); X.lineTo(w / 2 - s * .13, h * .8); X.closePath(); X.fill();
      X.fillStyle = P.teal; [[-.12, .36, -.6], [.12, .36, .6], [0, .28, 0]].forEach(([dx, dy, r]) => { X.save(); X.translate(w / 2 + s * dx, h * dy); X.rotate(r); X.beginPath(); X.ellipse(0, 0, s * .07, s * .17, 0, 0, 7); X.fill(); X.restore(); });
    }
    X.restore();
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, cursor, mix } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .028 * AB.co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }   // دفعة كاميرا بطيئة
    const W = i => ctx.wordTime('l7', i).s, W1 = W(1);
    /* ── «وأنت؟» على الحقل الوردي ثم الحقل يصير كرت الاستوديو ── */
    const kin = eo(prog(lt, -.02, .3)), km = qio(prog(t, W1 - .39, W1 + .21));
    const C = { x: lerp(0, 110, km), y: lerp(0, 600, km), w: lerp(1080, 860, km), h: lerp(1920, 860, km), r: lerp(0, 40, km) };
    X.save();
    if (km <= 0) { X.beginPath(); const tx = 1500 - kin * 2600; X.moveTo(tx, 0); X.lineTo(2600, 0); X.lineTo(2600, 1920); X.lineTo(tx + 900, 1920); X.closePath(); X.clip(); }
    if (km > .2) { X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 80 * km; X.shadowOffsetY = 36 * km; }
    X.fillStyle = mix(P.pink, P.deep, eo(prog(t, W1 - .14, W1 + .36))); AB.rr(X, C.x, C.y, C.w, C.h, C.r); X.fill();
    X.restore();
    if (t < W1 + .16) head(X, ctx, t, 'وأنت؟', 540, 1110, { size: 330, times: [W(0)], color: P.cream, out: W1 - .36, dur: .6 });
    if (km >= 1) { X.save(); X.strokeStyle = a(P.cream, .1); X.lineWidth = 2; AB.rr(X, C.x, C.y, C.w, C.h, C.r); X.stroke(); X.restore(); }
    /* ── الاستوديو ── */
    const kS = eo(prog(t, W1 + .11, W1 + .56));
    if (kS > 0) {
      ctx.text(X, 'استوديو المحتوى', 925, 662, { family: 'body', weight: 700, size: 30, color: P.cream, align: 'right', alpha: kS });
      icon(X, 'cam', 160, 652, 40, kS, P.pink, 5);
      ctx.text(X, 'مثال توضيحي', 205, 662, { family: 'body', weight: 500, size: 22, color: P.mut, align: 'left', alpha: kS });
      X.fillStyle = a(P.cream, .08 * kS); X.fillRect(140, 690, 800, 2);
    }
    // الفيديو: إطار عمودي يرتسم على «ينصنع» ثم يزحف يسار على «وينزل»
    const kV = eo(prog(t, W(2) - .1, W(2) + .4)), kL = qio(prog(t, W(5) - .1, W(5) + .4));
    const VW = 300, VH = 533, vx = lerp(390, 150, kL), vy = 730;
    if (kV > 0) {
      X.save(); X.globalAlpha = kV; X.fillStyle = '#000'; AB.rr(X, vx, vy, VW, VH, 26); X.fill(); X.restore();
      const kf = eo(prog(t, W(4) + .2, W(4) + .6));
      if (kf > 0) {
        X.save(); X.globalAlpha = kf; this.photo(X, ctx, 'cup', vx, vy, VW, VH, 1.15 + .12 * prog(t, W(4), W(9) + .6)); X.restore();
        X.save(); X.globalAlpha = kf; const g = X.createLinearGradient(0, vy + VH * .55, 0, vy + VH); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); X.fillStyle = g; AB.rr(X, vx, vy, VW, VH, 26); X.fill(); X.restore();
        ctx.text(X, 'عرض اليوم', vx + VW - 26, vy + VH - 70, { family: 'display', weight: 800, size: 38, color: '#fff', align: 'right', alpha: kf });
        X.fillStyle = a('#FFFFFF', .35 * kf); X.fillRect(vx + 24, vy + VH - 34, VW - 48, 5);
        X.fillStyle = a('#FFFFFF', kf); X.fillRect(vx + VW - 24 - (VW - 48) * prog(t, W(4) + .3, ctx.scene.end), vy + VH - 34, (VW - 48) * prog(t, W(4) + .3, ctx.scene.end), 5);
      }
      X.save(); X.globalAlpha = kV; X.strokeStyle = a(P.cream, .5); X.lineWidth = 3; X.setLineDash([14, 10]); X.lineDashOffset = -t * 40; if (kf >= 1) X.setLineDash([]);
      AB.rr(X, vx, vy, VW, VH, 26); if (kf < 1) X.stroke(); X.restore();
    }
    // الصور تطير وتنزل بالشريط تحت الفيديو
    const kinds = ['cup', 'gift', 'plant'], from = [[-260, 820], [1300, 700], [540, 2100]];
    kinds.forEach((k, i) => {
      const s0 = W(3) + i * .09, q = qio(prog(t, s0, s0 + .5)); if (q <= 0) return;
      const tx = vx + 10 + i * 96, ty = vy + VH + 22, tw = 86, th = 86;
      const x = lerp(from[i][0], tx, q), y = lerp(from[i][1], ty, q), s = lerp(2.4, 1, q), rot = (1 - q) * [-.4, .35, .2][i];
      X.save(); X.translate(x + tw / 2, y + th / 2); X.rotate(rot); X.scale(s, s);
      X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 20; X.shadowOffsetY = 8; X.fillStyle = '#fff'; AB.rr(X, -tw / 2 - 5, -th / 2 - 5, tw + 10, th + 10, 10); X.fill(); X.restore();
      X.save(); X.translate(x + tw / 2, y + th / 2); X.rotate(rot); X.scale(s, s); this.photo(X, ctx, k, -tw / 2, -th / 2, tw, th); X.restore();
    });
    // الحسابات
    const plats = ['إنستغرام', 'تيك توك', 'فيسبوك', 'سناب شات', 'يوتيوب', 'لينكدإن'];
    const pub = W(9), kP = prog(t, pub + .12, pub + .22);
    plats.forEach((p, i) => {
      const s0 = W(5) + .05 + i * .07, k = eo(prog(t, s0, s0 + .45)); if (k <= 0) return;
      const x = 490, y = 730 + i * 92, w = 440, h = 78;
      // خط توصيل من الفيديو
      const kl = co(prog(t, s0 + .1, s0 + .5));
      X.save(); X.strokeStyle = a(P.mint, .35); X.lineWidth = 2.5;
      const x0 = vx + VW, y0 = vy + VH / 2, x1 = x, y1 = y + h / 2;
      X.beginPath(); X.moveTo(x0, y0); const xm = lerp(x0, x1, kl), ym = lerp(y0, y1, kl * kl * (3 - 2 * kl));
      X.bezierCurveTo(lerp(x0, (x0 + x1) / 2, kl), y0, lerp(x0, (x0 + x1) / 2, kl), lerp(y0, y1, kl), xm, ym); X.stroke(); X.restore();
      X.save(); X.globalAlpha = k; X.translate((1 - k) * 80, 0);
      X.fillStyle = a(P.cream, .08); AB.rr(X, x, y, w, h, 14); X.fill();
      ctx.text(X, p, x + w - 26, y + 50, { family: 'body', weight: 700, size: 30, color: P.cream, align: 'right' });
      const kc = eo(prog(t, pub + .2 + i * .06, pub + .5 + i * .06));
      if (kc > 0) { X.fillStyle = mix(P.deep, P.mint, kc); X.beginPath(); X.arc(x + 44, y + h / 2, 22, 0, 7); X.fill(); icon(X, 'check', x + 44, y + h / 2, 30, kc, P.navy, 4.5); }
      else { X.strokeStyle = a(P.cream, .3); X.lineWidth = 2.5; X.beginPath(); X.arc(x + 44, y + h / 2, 20, 0, 7); X.stroke(); }
      X.restore();
    });
    // زر «انشر على الكل»
    const kBt = eo(prog(t, W(5) + .5, W(5) + .9));
    if (kBt > 0) {
      const press = prog(t, pub + .05, pub + .2), bs = 1 - .035 * Math.sin(Math.PI * press), done = eo(prog(t, pub + .2, pub + .5));
      X.save(); X.globalAlpha = kBt; X.translate(540, 1385); X.scale(bs, bs); X.translate(-540, -1385);
      X.fillStyle = mix(P.mint, P.cream, done * .0); AB.rr(X, 150, 1340, 780, 90, 18); X.fill(); X.restore();
      ctx.text(X, done > .5 ? 'تم النشر على 6 حسابات' : 'انشر على الكل', 540, 1398, { family: 'display', weight: 800, size: 34, color: P.navy, alpha: kBt });
      const cxp = ctx.kf(t, [[pub - .5, 900], [pub, 600, 'cubicInOut']]), cyp = ctx.kf(t, [[pub - .5, 1560], [pub, 1395, 'cubicInOut']]);
      if (t > pub - .5 && t < pub + .9) cursor(X, cxp, cyp, press > 0 ? prog(t, pub + .05, pub + .45) : 0, { ring: P.mint, fill: P.navy });
    }
    // العناوين
    head(X, ctx, t, 'محتواك ينصنع من صورك،', 540, 395, { size: 86, line: 'l7', from: 1, maxWidth: 980, out: W(5) - .18 });
    head(X, ctx, t, 'وينزل على كل حساباتك بضغطة.', 540, 395, { size: 86, line: 'l7', from: 5, maxWidth: 980 });
    X.restore();
  },
});
