/* الفصل 03 — «وتروّج أي فيديو بإعلانات ميتا أو إعلانات قوقل… من نفس المكان.»
   فيديو بالنص فوق ← «وتروّج» الماوس يضغط «روّج» وموجات وصول تطلع من الفيديو وتضوّي جمهور حوله (نقاط تشتعل لما تعدّيها الموجة)
   ← «ميتا» لوحة إعلانات ميتا تطلع يمين (فيسبوك + إنستغرام + معاينة «ممول») بخيط من الفيديو
   ← «قوقل» لوحة إعلانات قوقل يسار (يوتيوب + نتيجة بحث «إعلان») ← «من نفس المكان» لقطة من داخل التطبيق (انمُ: إعلانات ميتا + Google ويوتيوب). */
MOTION.scene({
  id: 'ads',
  setup(ctx) {
    const r = ctx.rng('ads');
    this.D = Array.from({ length: 46 }, () => { const an = r.range(0, Math.PI * 2), rd = r.range(230, 560); return { an, rd, s: r.range(5, 9), ph: r.range(0, 6.28) }; });
  },
  panel(X, ctx, t, kind, x, y, w, h, k) {
    const P = ctx.P, { a, rr, clamp, eo, prog } = AB;
    if (k <= 0) return;
    X.save(); X.globalAlpha *= clamp(k * 1.5); X.translate(0, (1 - k) * 80);
    X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 60; X.shadowOffsetY = 26; X.fillStyle = P.paper; rr(X, x, y, w, h, 28); X.fill(); X.restore();
    const meta = kind === 'meta', brand = meta ? '#0866FF' : '#4285F4';
    // الرأس
    X.fillStyle = meta ? '#0866FF' : '#FFFFFF'; rr(X, x + w - 84, y + 22, 62, 62, 16); X.fill();
    if (!meta) { X.strokeStyle = a(P.inkd, .1); X.lineWidth = 2; rr(X, x + w - 84, y + 22, 62, 62, 16); X.stroke(); }
    AB.mark(X, meta ? 'mt' : 'gg', x + w - 53, y + 53, 40, { color: meta ? '#FFFFFF' : '#4285F4' });
    ctx.text(X, meta ? 'إعلانات ميتا' : 'إعلانات قوقل', x + w - 100, y + 64, { family: 'display', weight: 800, size: 30, color: P.inkd, align: 'right' });
    // المنصات
    const pl = meta ? [['fb', 'فيسبوك'], ['ig', 'إنستغرام']] : [['yt', 'يوتيوب'], ['search', 'بحث قوقل']];
    pl.forEach(([id, nm], j) => {
      const kj = eo(prog(t, this.T[kind] + .25 + j * .12, this.T[kind] + .6 + j * .12)); if (kj <= 0) return;
      const cw = (w - 56) / 2, cx = x + w - 22 - cw - j * (cw + 12), cy = y + 104;
      X.save(); X.globalAlpha *= kj; X.fillStyle = '#F1ECE3'; rr(X, cx, cy, cw, 56, 14); X.fill();
      if (id === 'search') AB.icon(X, 'search', cx + cw - 30, cy + 28, 28, 1, '#4285F4', 4);
      else { X.fillStyle = AB.plFill(X, id, cx + cw - 46, cy + 12, 32, 32); rr(X, cx + cw - 46, cy + 12, 32, 32, 8); X.fill(); AB.mark(X, id, cx + cw - 30, cy + 28, 20, { tt: false }); }
      ctx.text(X, nm, cx + cw - 56, cy + 37, { family: 'body', weight: 700, size: 22, color: P.inkd, align: 'right' });
      X.restore();
    });
    // معاينة الإعلان
    const kp = eo(prog(t, this.T[kind] + .45, this.T[kind] + .9));
    if (kp > 0) {
      X.save(); X.globalAlpha *= kp; const px = x + 22, py = y + 180, pw = w - 44, ph = h - 202;
      X.fillStyle = '#FFFFFF'; rr(X, px, py, pw, ph, 18); X.fill(); X.strokeStyle = a(P.inkd, .08); X.lineWidth = 2; rr(X, px, py, pw, ph, 18); X.stroke();
      if (meta) {
        X.fillStyle = P.teal; X.beginPath(); X.arc(px + pw - 34, py + 34, 18, 0, 7); X.fill();
        ctx.text(X, 'AB', px + pw - 34, py + 41, { family: 'num', weight: 800, size: 15, color: '#fff', dir: 'ltr' });
        ctx.text(X, 'شركتك', px + pw - 62, py + 32, { family: 'display', weight: 800, size: 20, color: P.inkd, align: 'right' });
        ctx.text(X, 'ممول', px + pw - 62, py + 56, { family: 'body', weight: 600, size: 17, color: '#65676B', align: 'right' });
        AB.photo(X, ctx, 'gift', px + 14, py + 70, pw - 28, ph - 140, 1.1);
        X.fillStyle = '#E4E6EB'; rr(X, px + 14, py + ph - 58, pw - 28, 44, 10); X.fill();
        ctx.text(X, 'اطلب الآن', px + pw / 2, py + ph - 29, { family: 'display', weight: 800, size: 20, color: P.inkd });
      } else {
        // نتيجة بحث + فيديو يوتيوب
        X.fillStyle = '#F1F3F4'; rr(X, px + 14, py + 14, pw - 28, 44, 22); X.fill();
        AB.icon(X, 'search', px + pw - 40, py + 36, 22, 1, '#5F6368', 3.5);
        ctx.text(X, 'مطعم في الدوحة', px + pw - 64, py + 44, { family: 'body', weight: 600, size: 19, color: '#202124', align: 'right' });
        ctx.text(X, 'إعلان', px + pw - 18, py + 92, { family: 'body', weight: 800, size: 17, color: '#202124', align: 'right' });
        ctx.text(X, 'matamak.qa', px + pw - 74, py + 92, { family: 'num', weight: 500, size: 16, color: '#4D5156', align: 'right', dir: 'ltr' });
        ctx.text(X, 'مطعمك — اطلب أطيب الأطباق', px + pw - 18, py + 124, { family: 'display', weight: 800, size: 21, color: '#1A0DAB', align: 'right' });
        X.fillStyle = a('#202124', .12); rr(X, px + 40, py + 142, pw - 58, 9, 4); X.fill(); rr(X, px + 90, py + 160, pw - 108, 9, 4); X.fill();
        const vy = py + 186, vh = ph - 200;
        AB.photo(X, ctx, 'cup', px + 14, vy, pw - 28, vh, 1.15);
        X.fillStyle = 'rgba(0,0,0,.55)'; rr(X, px + pw - 84, vy + 10, 62, 26, 6); X.fill();
        ctx.text(X, 'إعلان', px + pw - 53, vy + 29, { family: 'body', weight: 800, size: 15, color: '#FFDF6B' });
        X.fillStyle = '#FF0033'; rr(X, px + pw / 2 - 30, vy + vh / 2 - 21, 60, 42, 12); X.fill();
        X.fillStyle = '#FFFFFF'; X.beginPath(); X.moveTo(px + pw / 2 - 8, vy + vh / 2 - 11); X.lineTo(px + pw / 2 + 12, vy + vh / 2); X.lineTo(px + pw / 2 - 8, vy + vh / 2 + 11); X.closePath(); X.fill();
      }
      X.restore();
    }
    X.restore();
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, wf, rr, cursor } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .025 * co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }
    const W = i => ctx.wordTime('l10', i).s;
    const tB = W(0), tMeta = wf(ctx, 'l10', 'ميتا', 4), tG = wf(ctx, 'l10', 'قوقل', 7), tSame = wf(ctx, 'l10', 'من', 8, 8);
    this.T = { meta: tMeta - .25, google: tG - .3 };
    const click = tB + .35;

    /* الفيديو */
    const VW = 300, VH = 534, vx = 540 - VW / 2, vy = 560, CX = 540, CY = vy + VH / 2;
    const kV = eo(prog(lt, 0, .5));
    // موجات الوصول + الجمهور
    const kR = prog(t, click, click + .2);
    if (kR > 0) {
      for (let j = 0; j < 4; j++) {
        const ph = ((t - click) * .7 - j * .25); if (ph < 0) continue; const f = ph % 1, rad = 170 + f * 520;
        X.save(); X.strokeStyle = a(P.mint, .38 * (1 - f)); X.lineWidth = 3; X.beginPath(); X.arc(CX, CY, rad, 0, 7); X.stroke(); X.restore();
      }
      this.D.forEach(d => {
        const lit = clamp(((t - click) * .7 * 520 - (d.rd - 170)) / 60), x = CX + Math.cos(d.an) * d.rd, y = CY + Math.sin(d.an) * d.rd * 1.1;
        if (y < 520 || y > 1720) return;
        X.fillStyle = lit > 0 ? AB.mix('#3B5A60', P.mint, lit) : '#3B5A60'; X.globalAlpha = .9 * kV;
        X.beginPath(); X.arc(x, y - d.s * .9, d.s * .55, 0, 7); X.fill();                    // راس
        X.beginPath(); X.ellipse(x, y + d.s * .5, d.s * .85, d.s * .6, 0, Math.PI, 0); X.fill();   // كتوف
        X.globalAlpha = 1;
      });
    }
    if (kV > 0) {
      const pulse = Math.max(0, Math.sin(Math.PI * prog(t, click, click + .5)));
      X.save(); X.globalAlpha = kV; X.translate(CX, CY); X.scale(1 + .03 * pulse, 1 + .03 * pulse); X.translate(-CX, -CY);
      X.shadowColor = kR > 0 ? a(P.mint, .55) : 'rgba(0,0,0,.5)'; X.shadowBlur = 70; X.shadowOffsetY = kR > 0 ? 0 : 30;
      X.fillStyle = '#000'; rr(X, vx, vy, VW, VH, 26); X.fill(); X.shadowColor = 'transparent';
      AB.photo(X, ctx, 'gift', vx, vy, VW, VH, 1.25 - .1 * prog(t, ctx.scene.start, ctx.scene.end));
      const g = X.createLinearGradient(0, vy + VH * .55, 0, vy + VH); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); X.fillStyle = g; rr(X, vx, vy, VW, VH, 26); X.fill();
      ctx.text(X, 'عرض اليوم', vx + VW - 24, vy + VH - 60, { family: 'display', weight: 800, size: 36, color: '#fff', align: 'right' });
      X.restore();
      // زر «روّج»
      const kBt = eo(prog(lt, .15, .6)), press = prog(t, click, click + .18), bs = 1 - .05 * Math.sin(Math.PI * press), on = eo(prog(t, click + .1, click + .4));
      X.save(); X.globalAlpha = kBt; X.translate(CX, vy + VH + 70); X.scale(bs, bs);
      X.fillStyle = AB.mix(P.cream, P.mint, on); rr(X, -150, -42, 300, 84, 42); X.fill(); X.restore();
      icon(X, 'bolt', CX + 92, vy + VH + 70, 38, kBt, P.navy, 5);
      ctx.text(X, on > .5 ? 'يتروّج الحين' : 'روّج', CX - 18, vy + VH + 81, { family: 'display', weight: 800, size: 30, color: P.navy, alpha: kBt });
      const cxp = ctx.kf(t, [[click - .6, 860], [click, CX + 40, 'cubicInOut']]), cyp = ctx.kf(t, [[click - .6, 1500], [click, vy + VH + 80, 'cubicInOut']]);
      if (t > click - .6 && t < click + .8) cursor(X, cxp, cyp, press > 0 ? prog(t, click, click + .45) : 0, { ring: P.mint, fill: P.navy });
    }
    /* اللوحتين: ميتا يمين، قوقل يسار — بخيوط من الفيديو */
    const PW = 450, PH = 520, PY = 1230;
    [['meta', 1040 - PW, this.T.meta], ['google', 40, this.T.google]].forEach(([kind, x, T0]) => {
      const k = eo(prog(t, T0, T0 + .5)); if (k <= 0) return;
      const kl = co(prog(t, T0 - .05, T0 + .4)), x0 = CX, y0 = vy + VH + 112, x1 = x + PW / 2, y1 = PY;
      X.save(); X.strokeStyle = a(kind === 'meta' ? '#5B9BFF' : P.mint, .6); X.lineWidth = 3; X.setLineDash([2, 10]); X.lineCap = 'round';
      X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo(x1, y0, lerp(x0, x1, kl), lerp(y0, y1, kl)); X.stroke(); X.restore();
      this.panel(X, ctx, t, kind, x, PY, PW, PH, k);
    });
    X.restore();

    /* من داخل التطبيق: «انمُ» إعلانات ميتا + إعلانات Google ويوتيوب — على «من نفس المكان» */
    { const t0 = tSame - .1;
      AB.proof(X, ctx, t, { img: 'p6', t0, w: 960, cy: 1110, hl: [{ x: 15, y: 215, w: 1180, h: 250, at: t0 + .4, r: 40 }, { x: 15, y: 508, w: 1180, h: 245, at: t0 + .8, r: 40 }] }); }

    /* العناوين */
    const hs = { size: 90, maxWidth: 1040 };
    head(X, ctx, t, 'وتروّج أي فيديو', 540, 420, { ...hs, line: 'l10', from: 0, out: W(3) - .16 });
    head(X, ctx, t, 'بإعلانات ميتا أو إعلانات قوقل…', 540, 420, { ...hs, size: 62, line: 'l10', from: 3, out: tSame - .16, colorOf: i => i === 1 ? '#7FB2FF' : i === 4 ? P.mint : undefined });
    head(X, ctx, t, 'من نفس المكان.', 540, 420, { ...hs, size: 92, line: 'l10', from: 8 });
  },
});
