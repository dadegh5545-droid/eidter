/* الفصل 03 — «وتبي تسويه بنفسك؟ فيديو بالذكاء الاصطناعي… تكتب فكرتك، وهو يكتب الكلام ويختار اللقطات، ويطلع لك فيديو جاهز.»
   استوديو بنفسجي (نفس لون «أنشئ بالذكاء الاصطناعي» بالتطبيق): «بالذكاء الاصطناعي» وهج شفق يمرّ وشرارة ترتسم
   ← «تكتب فكرتك» الفكرة تنكتب بشريط الأوامر ← «وهو» زر الإرسال ← «يكتب الكلام» سطور النص تنكتب + موجة صوت
   ← «ويختار اللقطات» شبكة 6 لقطات، 3 تاخذ صح والباقي يبهت ← «ويطلع لك فيديو جاهز» المختارة تطير وتصير فيديو جاهز ✓. */
MOTION.scene({
  id: 'ai',
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, wf, rr, cursor } = AB;
    const PU = '#6B3FD3', PU2 = '#B79CFF';
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .025 * co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }
    const W = i => ctx.wordTime('l11', i).s;
    const tAI = wf(ctx, 'l11', 'بالذكاء', 4), tType = wf(ctx, 'l11', 'تكتب', 6), tSend = wf(ctx, 'l11', 'وهو', 8), tScr = wf(ctx, 'l11', 'يكتب', 9, 9);
    const tPick = wf(ctx, 'l11', 'ويختار', 11), tOut = wf(ctx, 'l11', 'ويطلع', 13), tReady = wf(ctx, 'l11', 'جاهز', 16);

    /* الكرت */
    const CX0 = 70, CY0 = 540, CW = 940, CH = 1190, kc = eo(prog(lt, 0, .55));
    AB.card(X, CX0, CY0 + (1 - kc) * 40, CW, CH, { r: 40, fill: '#0B1420', alpha: kc, stroke: a(PU2, .22) });
    if (kc <= 0) { X.restore(); return; }
    // شفق بنفسجي يمرّ على «بالذكاء الاصطناعي»
    const kAu = prog(t, tAI - .2, tAI + 1.4), kGlow = eo(prog(t, tAI - .2, tAI + .5));
    X.save(); rr(X, CX0, CY0, CW, CH, 40); X.clip();
    const gg = X.createRadialGradient(540, CY0 + 40, 0, 540, CY0 + 40, 760); gg.addColorStop(0, a(PU, .45 * kGlow)); gg.addColorStop(1, a(PU, 0)); X.fillStyle = gg; X.fillRect(CX0, CY0, CW, CH);
    if (kAu > 0 && kAu < 1) { const ax = lerp(CX0 - 400, CX0 + CW + 400, co(kAu)); const g = X.createLinearGradient(ax - 260, 0, ax + 260, 0); g.addColorStop(0, a(PU2, 0)); g.addColorStop(.5, a(PU2, .22)); g.addColorStop(1, a(PU2, 0)); X.fillStyle = g; X.fillRect(CX0, CY0, CW, CH); }
    X.restore();
    // الرأس
    icon(X, 'spark', CX0 + CW - 58, CY0 + 62, 46, Math.max(kc * .4, eo(prog(t, tAI - .1, tAI + .5))), PU2, 5);
    ctx.text(X, 'أنشئ بالذكاء الاصطناعي', CX0 + CW - 100, CY0 + 74, { family: 'display', weight: 800, size: 34, color: P.cream, align: 'right', alpha: kc });
    ctx.text(X, 'مثال توضيحي', CX0 + 40, CY0 + 72, { family: 'body', weight: 500, size: 22, color: P.mut, align: 'left', alpha: kc });

    /* كرة الذكاء بالنص (قبل ما تطلع اللوحات) */
    { const kOrb = eo(prog(lt, .15, .8)) * (1 - eo(prog(t, tScr - .55, tScr - .1))), boost = eo(prog(t, tAI - .15, tAI + .45));
      if (kOrb > 0) {
        const ox = 540, oy = CY0 + 640 - 120 * eo(prog(t, tType - .5, tType)), R = (120 + 30 * boost) * (.85 + .15 * kOrb) * (1 + .03 * Math.sin(t * 3));
        X.save(); X.globalAlpha *= kOrb;
        const g = X.createRadialGradient(ox, oy, 0, ox, oy, R * 2.2); g.addColorStop(0, a(PU2, .55)); g.addColorStop(.35, a(PU, .35)); g.addColorStop(1, a(PU, 0)); X.fillStyle = g; X.beginPath(); X.arc(ox, oy, R * 2.2, 0, 7); X.fill();
        X.fillStyle = a('#1A1030', .9); X.beginPath(); X.arc(ox, oy, R, 0, 7); X.fill();
        X.strokeStyle = a(PU2, .5 + .3 * boost); X.lineWidth = 4; X.beginPath(); X.arc(ox, oy, R, 0, 7); X.stroke();
        for (let j = 0; j < 8; j++) { const an = t * (.6 + boost * .6) + j * Math.PI / 4, rr2 = R + 46 + 10 * Math.sin(t * 2 + j); X.fillStyle = a(j % 2 ? PU2 : P.mint, .8); X.beginPath(); X.arc(ox + Math.cos(an) * rr2, oy + Math.sin(an) * rr2, 6, 0, 7); X.fill(); }
        X.restore();
        icon(X, 'spark', ox, oy, R * 1.05, kOrb, PU2, 6);
      } }

    /* شريط الأوامر */
    const kPr = eo(prog(t, tType - .45, tType - .05));
    if (kPr > 0) {
      const x = CX0 + 30, y = CY0 + 120, w = CW - 60, h = 100;
      X.save(); X.globalAlpha *= kPr; X.fillStyle = '#FFFFFF'; rr(X, x, y, w, h, 24); X.fill();
      X.strokeStyle = a(PU, .55 + .3 * Math.sin(t * 4)); X.lineWidth = 3; rr(X, x, y, w, h, 24); X.stroke(); X.restore();
      const idea = 'إعلان لقهوتنا الجديدة، بأسلوب دافي', n = Math.round(idea.length * clamp(prog(t, tType - .05, tType + .9)));
      const str = idea.slice(0, n);
      if (n === 0) ctx.text(X, 'اكتب فكرتك…', x + w - 30, y + 62, { family: 'body', weight: 600, size: 32, color: '#9AA5A6', align: 'right', alpha: kPr });
      else ctx.text(X, str, x + w - 30, y + 62, { family: 'body', weight: 700, size: 32, color: P.inkd, align: 'right', alpha: kPr });
      X.save(); X.font = '700 32px "IBM Plex Sans Arabic"'; const tw = n ? X.measureText(str).width : 0; X.restore();
      if (t < tSend && Math.sin(t * 10) > -.3) { X.fillStyle = a(PU, kPr); X.fillRect(x + w - 34 - tw, y + 28, 3, 46); }
      // زر الإرسال
      const press = prog(t, tSend - .05, tSend + .15), sent = eo(prog(t, tSend, tSend + .3));
      X.save(); X.globalAlpha *= kPr; X.translate(x + 56, y + 50); X.scale(1 - .08 * Math.sin(Math.PI * press), 1 - .08 * Math.sin(Math.PI * press));
      X.fillStyle = AB.mix(PU, '#22C55E', 0); X.beginPath(); X.arc(0, 0, 34, 0, 7); X.fill(); X.restore();
      icon(X, 'send', x + 56, y + 50, 34, kPr, '#FFFFFF', 4.5);
      const cxp = ctx.kf(t, [[tSend - .55, 320], [tSend - .05, x + 66, 'cubicInOut']]), cyp = ctx.kf(t, [[tSend - .55, 900], [tSend - .05, y + 60, 'cubicInOut']]);
      if (t > tSend - .55 && t < tSend + .6) cursor(X, cxp, cyp, press > 0 ? prog(t, tSend - .05, tSend + .4) : 0, { ring: PU2, fill: P.navy });
      // شرارات تطلع من الزر بعد الإرسال
      if (sent > 0 && sent < 1) for (let j = 0; j < 8; j++) { const an = j * Math.PI / 4, r = 40 + 60 * sent; X.fillStyle = a(PU2, 1 - sent); X.beginPath(); X.arc(x + 56 + Math.cos(an) * r, y + 50 + Math.sin(an) * r, 5, 0, 7); X.fill(); }
    }

    /* الكلام (يمين) */
    const PX = 545, PY = CY0 + 250, PWd = 435, PHt = 430;
    const kS = eo(prog(t, tScr - .3, tScr + .15));
    if (kS > 0) {
      X.save(); X.globalAlpha *= kS; X.fillStyle = a(P.cream, .06); rr(X, PX, PY, PWd, PHt, 24); X.fill(); X.restore();
      icon(X, 'note', PX + PWd - 40, PY + 44, 34, kS, PU2, 4);
      ctx.text(X, 'الكلام', PX + PWd - 72, PY + 54, { family: 'display', weight: 800, size: 28, color: P.cream, align: 'right', alpha: kS });
      const lines = ['صباحك أحلى…', 'مع قهوتنا الجديدة', 'اطلبها الحين!'];
      lines.forEach((ln, j) => {
        const s0 = tScr + .05 + j * .32, n = Math.round(ln.length * clamp(prog(t, s0, s0 + .3)));
        if (n <= 0) return;
        ctx.text(X, ln.slice(0, n), PX + PWd - 30, PY + 130 + j * 62, { family: 'body', weight: 700, size: 30, color: AB.mix(P.cream, PU2, j === 2 ? .6 : 0), align: 'right', alpha: kS });
      });
      // موجة صوت
      const kW = eo(prog(t, tScr + .9, tScr + 1.3));
      if (kW > 0) for (let j = 0; j < 30; j++) {
        const hh = (10 + 34 * Math.abs(Math.sin(j * 1.7 + t * 6) * Math.sin(j * .5 + 1))) * kW, x = PX + 30 + j * 12.8;
        X.fillStyle = a(PU2, .85 * kS); rr(X, x, PY + 360 - hh / 2, 6, hh, 3); X.fill();
      }
    }

    /* اللقطات (يسار) */
    const GX = CX0 + 30, GY = PY, GW = 435;
    const kG = eo(prog(t, tPick - .45, tPick - .05));
    const pick = [0, 2, 4], kinds = ['cup', 'gift', 'plant', 'gift', 'cup', 'plant'];
    const TW = 128, THt = 150, gap = 13;
    const cell = j => ({ x: GX + GW - 15 - TW - (j % 3) * (TW + gap), y: GY + 82 + Math.floor(j / 3) * (THt + gap) });
    if (kG > 0) {
      X.save(); X.globalAlpha *= kG; X.fillStyle = a(P.cream, .06); rr(X, GX, GY, GW, PHt, 24); X.fill(); X.restore();
      icon(X, 'cam', GX + GW - 40, GY + 44, 34, kG, PU2, 4);
      ctx.text(X, 'اللقطات', GX + GW - 72, GY + 54, { family: 'display', weight: 800, size: 28, color: P.cream, align: 'right', alpha: kG });
    }
    const kFly = qio(prog(t, tOut - .1, tOut + .55));
    const OX = 540 - 135, OY = CY0 + 720, OW = 270, OH = 450;
    kinds.forEach((kd, j) => {
      const c = cell(j), kj = eo(prog(t, tPick - .4 + j * .05, tPick + .0 + j * .05)); if (kj <= 0) return;
      const isP = pick.includes(j), kChk = isP ? eo(prog(t, tPick + .1 + pick.indexOf(j) * .17, tPick + .4 + pick.indexOf(j) * .17)) : 0;
      const dimK = isP ? 0 : eo(prog(t, tPick + .5, tPick + .9));
      let x = c.x, y = c.y, w = TW, h = THt, al = kj * (1 - dimK * .7);
      if (isP && kFly > 0) { const q = pick.indexOf(j); x = lerp(c.x, OX + 20 + q * 80, kFly); y = lerp(c.y, OY + 60 + q * 40, kFly); al *= 1 - clamp((kFly - .7) / .3); }
      if (!isP) al *= 1 - kFly;
      if (al <= 0) return;
      X.save(); X.globalAlpha *= al; AB.photo(X, ctx, kd, x, y, w, h, 1.2 + j * .05);
      if (kChk > 0) { X.strokeStyle = P.mint; X.lineWidth = 5; rr(X, x, y, w, h, 12); X.stroke(); X.fillStyle = P.mint; X.beginPath(); X.arc(x + w - 22, y + 22, 18 * kChk, 0, 7); X.fill(); icon(X, 'check', x + w - 22, y + 22, 22 * kChk, 1, P.navy, 4); }
      X.restore();
    });

    /* الفيديو الجاهز (تحت بالنص) */
    const kO = eo(prog(t, tOut + .1, tOut + .6));
    // حلقة «يجهّز» قبل الجاهز
    if (kFly > 0 && kO < 1) { const pr = clamp(prog(t, tOut, tReady)); X.save(); X.strokeStyle = a(PU2, .3); X.lineWidth = 8; X.beginPath(); X.arc(540, OY + OH / 2, 70, 0, 7); X.stroke(); X.strokeStyle = PU2; X.lineCap = 'round'; X.beginPath(); X.arc(540, OY + OH / 2, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pr); X.stroke(); X.restore(); }
    if (kO > 0) {
      X.save(); X.globalAlpha *= kO; X.translate(540, OY + OH / 2); const s = .85 + .15 * kO; X.scale(s, s); X.translate(-540, -(OY + OH / 2));
      X.shadowColor = a(PU, .6); X.shadowBlur = 60; X.fillStyle = '#000'; rr(X, OX, OY, OW, OH, 24); X.fill(); X.shadowColor = 'transparent';
      // ثلاث لقطات ورا بعض داخل الفيديو
      const seg = Math.floor(((t - tOut) * 1.6) % 3), kd = ['cup', 'plant', 'gift'][Math.max(0, seg)];
      AB.photo(X, ctx, kd, OX, OY, OW, OH, 1.15 + .05 * Math.sin(t));
      const g = X.createLinearGradient(0, OY + OH * .5, 0, OY + OH); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.65)'); X.fillStyle = g; rr(X, OX, OY, OW, OH, 24); X.fill();
      ctx.text(X, 'صباحك أحلى…', OX + OW - 20, OY + OH - 58, { family: 'display', weight: 800, size: 28, color: '#FFFFFF', align: 'right' });
      const pp = prog(t, tOut + .4, ctx.scene.end); X.fillStyle = a('#FFFFFF', .35); X.fillRect(OX + 20, OY + OH - 30, OW - 40, 5); X.fillStyle = '#FFFFFF'; X.fillRect(OX + OW - 20 - (OW - 40) * pp, OY + OH - 30, (OW - 40) * pp, 5);
      X.restore();
      const kRd = eo(prog(t, tReady - .1, tReady + .3));
      if (kRd > 0) {
        X.save(); X.globalAlpha *= kRd; X.translate(0, (1 - kRd) * 14); X.fillStyle = P.mint; rr(X, OX + OW + 26, OY + 26, 170, 56, 14); X.fill(); X.restore();
        ctx.text(X, 'جاهز ✓', OX + OW + 111, OY + 64, { family: 'display', weight: 800, size: 27, color: P.navy, alpha: kRd });
        X.save(); X.globalAlpha *= kRd; X.fillStyle = a(P.cream, .1); rr(X, OX - 196, OY + 26, 170, 56, 14); X.fill(); X.restore();
        ctx.text(X, '9:16', OX - 111, OY + 64, { family: 'num', weight: 800, size: 26, color: P.cream, alpha: kRd, dir: 'ltr' });
      }
    }
    X.restore();

    /* من داخل التطبيق: استوديو المحتوى — «يكتب الكلام ويختار اللقطات» + «أنشئ بالذكاء الاصطناعي» */
    { const ws = ctx.wordsOf('l11'), t0 = ws[ws.length - 1].e - .05;
      AB.proof(X, ctx, t, { img: 'p7', t0, w: 860, cy: 1130, hl: [{ x: 225, y: 478, w: 705, h: 120, at: t0 + .4, r: 22 }, { kind: 'under', x: 330, y: 1062, w: 805, h: 72, at: t0 + .8 }] }); }

    /* العناوين */
    const hs = { size: 90, maxWidth: 1040 };
    head(X, ctx, t, 'وتبي تسويه بنفسك؟', 540, 420, { ...hs, line: 'l11', from: 0, out: W(3) - .16 });
    head(X, ctx, t, 'فيديو بالذكاء الاصطناعي…', 540, 420, { ...hs, size: 76, line: 'l11', from: 3, out: W(6) - .16, colorOf: i => i > 0 ? PU2 : undefined });
    head(X, ctx, t, 'تكتب فكرتك،', 540, 420, { ...hs, line: 'l11', from: 6, out: W(8) - .16 });
    head(X, ctx, t, 'وهو يكتب الكلام ويختار اللقطات،', 540, 420, { ...hs, size: 60, line: 'l11', from: 8, out: W(13) - .16 });
    head(X, ctx, t, 'ويطلع لك فيديو جاهز.', 540, 420, { ...hs, size: 80, line: 'l11', from: 13 });
  },
});
