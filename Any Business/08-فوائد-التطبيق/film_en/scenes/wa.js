/* الفصل 04 — «وواتساب الأعمال الرسمي، إيه بي آي، مربوط بميتا… قوالب معتمدة، ورسايل جماعية لكل عملائك.»
   «وواتساب» مربع واتساب الأعمال يطلع بالنص ← «الرسمي» وسم «الحساب الرسمي» ← «إيه بي آي» يتزحزح يمين وتطلع شريحة API على الخيط
   ← «بميتا» الخيط يوصل لمربع ميتا ونبضة تمشي عليه ← «قوالب معتمدة» كرت قالب رسالة وختم «معتمد من ميتا»
   ← «ورسايل جماعية لكل عملائك» القالب يصغر بالنص وتطير منه رسايل لحلقة عملاء، كل واحد يوصله ✓✓
   ← آخر السطر: لقطة من داخل التطبيق (ربط ميتا + الرسائل الجماعية). */
MOTION.scene({
  id: 'wa',
  setup(ctx) {
    const r = ctx.rng('wa'), cols = ['#F7B267', '#7FB2FF', '#F4845F', '#9BE3C9', '#C3A6FF', '#FFD166', '#80CED7'];
    this.C = Array.from({ length: 14 }, (_, i) => ({ an: -Math.PI / 2 + i * Math.PI * 2 / 14, c: cols[i % cols.length], d: r.range(0, .05) }));
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, rr, tag } = AB;
    const G = '#25D366', GD = '#128C7E', MB = '#0866FF';
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .025 * co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }
    const W = i => ctx.wordTime('l12', i).s;
    const t0 = W(0), tOff = W(2), tApi = W(5), tLink = W(6), tMeta = W(8), tTpl = W(9), tOk = W(10), tBc = W(12), tAll = W(15);
    const kFade = 1 - eo(prog(t, tBc - .35, tBc + .05));   // الوسمين تحت المربعات يروحون قبل حلقة العملاء

    /* الصف العلوي: ميتا ◄── API ──► واتساب الأعمال */
    const RY = 770, kMove = qio(prog(t, tApi - .2, tApi + .35));
    const hx = lerp(540, 310, kMove), HS = 176;
    const mx = 770, MS = 156;
    // الخيط
    const kC1 = co(prog(t, tApi - .05, tApi + .3)), kC2 = co(prog(t, tLink - .05, tMeta + .1));
    const xa = hx + HS / 2 + 6, xb = mx - MS / 2 - 6;
    if (kC1 > 0) {
      const xe = kC2 > 0 ? lerp(540, xb, kC2) : 540;
      X.save(); X.strokeStyle = a(G, .75); X.lineWidth = 6; X.lineCap = 'round';
      X.beginPath(); X.moveTo(xa, RY); X.lineTo(lerp(xa, 540, kC1), RY); if (kC2 > 0) X.lineTo(xe, RY); X.stroke(); X.restore();
      // نبضات تمشي على الخيط بعد الربط
      if (t > tMeta + .1) for (let j = 0; j < 3; j++) { const f = ((t - tMeta) * .9 + j / 3) % 1, x = lerp(xa, xb, f); X.fillStyle = a('#FFFFFF', .9 * Math.sin(Math.PI * f)); X.beginPath(); X.arc(x, RY, 7, 0, 7); X.fill(); }
    }
    // مربع واتساب الأعمال
    const kH = eo(prog(t, t0 - .1, t0 + .45));
    if (kH > 0) {
      const pop = 1 + .08 * Math.sin(Math.PI * prog(t, t0, t0 + .35));
      X.save(); X.globalAlpha *= kH; X.translate(hx, RY); X.scale(pop * (.7 + .3 * kH), pop * (.7 + .3 * kH));
      X.shadowColor = a(G, .45); X.shadowBlur = 60; X.fillStyle = G; rr(X, -HS / 2, -HS / 2, HS, HS, 44); X.fill(); X.shadowColor = 'transparent';
      X.restore();
      AB.mark(X, 'wa', hx, RY - 8 * kH, 96 * (.7 + .3 * kH), { color: '#FFFFFF', alpha: kH });
      // حرف B صغير (واتساب الأعمال)
      X.save(); X.globalAlpha *= kH; X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(hx + HS / 2 - 26, RY + HS / 2 - 26, 24, 0, 7); X.fill(); X.restore();
      ctx.text(X, 'B', hx + HS / 2 - 26, RY + HS / 2 - 17, { family: 'num', weight: 800, size: 28, color: GD, dir: 'ltr', alpha: kH });
      ctx.text(X, 'WhatsApp Business', hx, RY + HS / 2 + 50, { family: 'display', weight: 800, size: 32, color: P.cream, alpha: kH });
    }
    // «الحساب الرسمي»
    const kOf = eo(prog(t, tOff - .05, tOff + .35));
    if (kOf > 0) {
      const ring = prog(t, tOff, tOff + .7);
      if (ring < 1) { X.save(); X.strokeStyle = a(G, .7 * (1 - ring)); X.lineWidth = 4; rr(X, hx - HS / 2 - 14 - 30 * ring, RY - HS / 2 - 14 - 30 * ring, HS + 28 + 60 * ring, HS + 28 + 60 * ring, 52 + 20 * ring); X.stroke(); X.restore(); }
      tag(X, ctx, 'Official account', hx, RY + HS / 2 + 108 + (1 - kOf) * 14, { align: 'center', size: 27, alpha: kOf * kFade, fill: a(G, .2), color: '#9BF0BF' });
    }
    // شريحة API على الخيط
    const kA = eo(prog(t, tApi, tApi + .4));
    if (kA > 0) {
      const s = .6 + .4 * kA, glow = .5 + .5 * Math.sin(t * 5);
      X.save(); X.globalAlpha *= kA; X.translate(540, RY); X.scale(s, s);
      X.shadowColor = a(G, .3 + .3 * glow); X.shadowBlur = 30; X.fillStyle = '#0B1420'; rr(X, -82, -40, 164, 80, 18); X.fill(); X.shadowColor = 'transparent';
      X.strokeStyle = G; X.lineWidth = 3; rr(X, -82, -40, 164, 80, 18); X.stroke(); X.restore();
      ctx.text(X, '</> API', 540, RY + 12, { family: 'num', weight: 800, size: 32 * (.6 + .4 * kA), color: '#9BF0BF', dir: 'ltr', alpha: kA });
    }
    // مربع ميتا
    const kM = eo(prog(t, tMeta - .15, tMeta + .3));
    if (kM > 0) {
      const pop = 1 + .1 * Math.sin(Math.PI * prog(t, tMeta - .05, tMeta + .3));
      X.save(); X.globalAlpha *= kM; X.translate(mx, RY); X.scale(pop * (.6 + .4 * kM), pop * (.6 + .4 * kM));
      X.shadowColor = a(MB, .45); X.shadowBlur = 50; X.fillStyle = MB; rr(X, -MS / 2, -MS / 2, MS, MS, 40); X.fill(); X.shadowColor = 'transparent'; X.restore();
      AB.mark(X, 'mt', mx, RY, 92 * (.6 + .4 * kM), { color: '#FFFFFF', alpha: kM });
      ctx.text(X, 'Meta', mx, RY + MS / 2 + 50, { family: 'display', weight: 800, size: 32, color: P.cream, alpha: kM });
      const kOk = eo(prog(t, tMeta + .2, tMeta + .5));
      if (kOk > 0) { X.save(); X.globalAlpha *= kOk; X.fillStyle = G; X.beginPath(); X.arc(mx + MS / 2 - 14, RY - MS / 2 + 14, 24 * kOk, 0, 7); X.fill(); X.restore(); icon(X, 'check', mx + MS / 2 - 14, RY - MS / 2 + 14, 28 * kOk, 1, '#FFFFFF', 5); }
      tag(X, ctx, 'Connected', mx, RY + MS / 2 + 108 + (1 - kOk) * 14, { align: 'center', size: 27, alpha: kOk * kFade, fill: a(MB, .22), color: '#A9C8FF' });
    }

    /* كرت القالب ← يصغر بالنص وقت الرسايل الجماعية */
    const kT = eo(prog(t, tTpl - .15, tTpl + .4)), kSh = qio(prog(t, tBc - .25, tBc + .3));
    const TCX = 540, TCY = lerp(1190, 1300, kSh), TW = 660, TH = 330, ts = (.9 + .1 * kT) * lerp(1, .58, kSh);
    // حلقة العملاء
    const RX = 420, RYr = 330, RCX = 540, RCY = 1300;
    const kRing = eo(prog(t, tBc - .2, tBc + .4));
    this.C.forEach((c, i) => {
      if (kRing <= 0) return;
      const ki = eo(prog(t, tBc - .15 + i * .025, tBc + .35 + i * .025)); if (ki <= 0) return;
      const x = RCX + Math.cos(c.an) * RX * lerp(.7, 1, ki), y = RCY + Math.sin(c.an) * RYr * lerp(.7, 1, ki);
      const send = tBc + .2 + i * .075, arrive = send + .45, kArr = prog(t, arrive, arrive + .25);
      // الرسالة الطايرة
      const f = prog(t, send, arrive);
      if (f > 0 && f < 1) {
        const ff = co(f), bx = lerp(TCX, x, ff), by = lerp(TCY, y, ff) - Math.sin(Math.PI * f) * 40;
        X.save(); X.globalAlpha *= 1 - clamp((f - .85) / .15); X.fillStyle = '#D9FDD3'; rr(X, bx - 26, by - 17, 52, 34, 10); X.fill();
        X.fillStyle = a(GD, .55); rr(X, bx - 16, by - 7, 32, 5, 2); X.fill(); rr(X, bx - 16, by + 3, 22, 5, 2); X.fill(); X.restore();
      }
      // العميل
      X.save(); X.globalAlpha *= ki;
      X.fillStyle = kArr > 0 ? AB.mix('#1C2B36', '#173A2C', kArr) : '#1C2B36'; X.beginPath(); X.arc(x, y, 36, 0, 7); X.fill();
      X.strokeStyle = kArr > 0 ? a(G, kArr) : a(P.cream, .14); X.lineWidth = 3.5; X.beginPath(); X.arc(x, y, 36, 0, 7); X.stroke();
      X.fillStyle = c.c; X.beginPath(); X.arc(x, y - 9, 11, 0, 7); X.fill(); X.beginPath(); X.ellipse(x, y + 17, 19, 13, 0, Math.PI, 0); X.fill();
      X.restore();
      // ✓✓ زرقا لما توصل
      if (kArr > 0) {
        const cx = x + 30, cy = y + 28;
        X.save(); X.globalAlpha *= kArr * ki; X.fillStyle = '#0B1420'; X.beginPath(); X.arc(cx, cy, 17, 0, 7); X.fill();
        X.strokeStyle = '#53BDEB'; X.lineWidth = 3.2; X.lineCap = 'round'; X.lineJoin = 'round';
        [[-9, 0], [-2, 0]].forEach(([dx]) => { X.beginPath(); X.moveTo(cx + dx - 2, cy); X.lineTo(cx + dx + 2, cy + 5); X.lineTo(cx + dx + 10, cy - 5); X.stroke(); });
        X.restore();
      }
    });
    // كرت القالب
    if (kT > 0) {
      X.save(); X.globalAlpha *= clamp(kT * 1.4); X.translate(TCX, TCY + (1 - kT) * 60); X.scale(ts, ts); X.translate(-TW / 2, -TH / 2);
      X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 50; X.shadowOffsetY = 20; X.fillStyle = '#0E1A22'; rr(X, 0, 0, TW, TH, 30); X.fill(); X.shadowColor = 'transparent';
      // الرأس
      X.fillStyle = a(G, .16); rr(X, 0, 0, TW, 74, [30, 30, 0, 0]); X.fill();
      AB.icon(X, 'note', 44, 37, 32, 1, '#9BF0BF', 4);
      ctx.text(X, "Message template · Today's offer", 76, 48, { family: 'display', weight: 800, size: 24, color: P.cream, align: 'left' });
      // الفقاعة
      X.fillStyle = '#D9FDD3'; rr(X, 40, 100, TW - 80, 150, [4, 22, 22, 22]); X.fill();
      ctx.text(X, "Hi Ahmed, today's offer is here!", 70, 152, { family: 'body', weight: 700, size: 27, color: '#111B21', align: 'left' });
      ctx.text(X, 'A special discount for our customers.', 70, 200, { family: 'body', weight: 600, size: 24, color: '#3B4A54', align: 'left' });
      ctx.text(X, '9:41', TW - 70, 236, { family: 'num', weight: 500, size: 18, color: '#667781', align: 'right', dir: 'ltr' });
      // زر القالب
      X.fillStyle = '#FFFFFF'; rr(X, 40, 262, TW - 80, 48, 14); X.fill();
      ctx.text(X, 'Order now', TW / 2, 294, { family: 'display', weight: 800, size: 24, color: '#027EB5' });
      X.restore();
      // ختم «معتمد من ميتا»
      const kSt = prog(t, tOk - .05, tOk + .3), kSs = eo(kSt);
      if (kSs > 0 && kSh < 1) {
        const sx = TCX + TW / 2 * ts - 120 * ts, sy = TCY - TH / 2 * ts + 18 * ts, sc = lerp(1.8, 1, kSs) * ts / .9;
        X.save(); X.globalAlpha *= kSs * (1 - kSh); X.translate(sx, sy); X.rotate(-.14); X.scale(sc, sc);
        X.strokeStyle = G; X.lineWidth = 4; rr(X, -150, -34, 300, 68, 12); X.stroke(); X.fillStyle = 'rgba(14,26,34,.92)'; rr(X, -150, -34, 300, 68, 12); X.fill(); X.fillStyle = a(G, .14); rr(X, -150, -34, 300, 68, 12); X.fill();
        X.restore();
        X.save(); X.translate(sx, sy); X.rotate(-.14); X.scale(sc, sc);
        ctx.text(X, 'Approved by Meta', 0, 10, { family: 'display', weight: 800, size: 28, color: '#9BF0BF', alpha: kSs * (1 - kSh) });
        X.restore();
      }
    }
    // «رسالة جماعية»
    const kBt = eo(prog(t, tAll - .1, tAll + .3));
    if (kBt > 0) tag(X, ctx, 'One message… to all your customers', 540, 1735 + (1 - kBt) * 14, { align: 'center', size: 26, alpha: kBt, fill: a(G, .2), color: '#9BF0BF' });
    X.restore();

    /* من داخل التطبيق: الرسائل الجماعية + ربط ميتا (WABA) */
    { const ws = ctx.wordsOf('l12'), tp = ws[ws.length - 1].e - .05;
      AB.proofAt(X, ctx, t, 'p8', tp, { w: 900, cy: 1130 }); }

    /* العناوين */
    const hs = { size: 80, maxWidth: 1040 };
    AB.heads(X, ctx, t, [
      ['Plus the official WhatsApp Business', 540, 380, { ...hs, size: 72, line: 'l12', from: 0, out: W(5) - .16, colorOf: i => (i === 3 || i === 4) ? '#5BE38D' : undefined }],
      ['API, connected to Meta…', 540, 420, { ...hs, size: 76, line: 'l12', from: 5, out: W(9) - .16, colorOf: i => i === 3 ? '#7FB2FF' : undefined }],
      ['approved templates,', 540, 420, { ...hs, size: 90, line: 'l12', from: 9, out: W(11) - .16 }],
      ['and bulk messages to all your customers.', 540, 380, { ...hs, size: 66, line: 'l12', from: 11 }],
    ]);
  },
});
