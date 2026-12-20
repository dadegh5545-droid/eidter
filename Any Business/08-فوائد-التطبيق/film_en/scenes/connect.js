/* الفصل 01 (EN: «Connect all your accounts in one place…») — «اربط كل حساباتك في مكان واحد: تيك توك، إنستغرام، فيسبوك، سناب شات، يوتيوب، إكس، لينكدإن، ميتا للأعمال، وواتساب… وحتى إعلانات قوقل.»
              + «وما عندك حسابات؟ فريقنا يفتحها لك، ويربطها… وأنت ما تتعب بشي.»
   على «اربط» يطلع مربع AB بالنص. كل منصة تطير لمكانها حول المربع **على لحظة نطق اسمها**، وخيط ينمد من المربع ويطقّ عليها،
   وعدّاد «حسابات مربوطة» يزيد. «وحتى إعلانات قوقل» آخر كرت، بضربة أكبر.
   «وما عندك حسابات؟» الكروت تنصرف (السائل ينزل) وتبقى إطارات منقّطة والخيوط تنسحب ← «فريقنا» وسم الفريق
   ← «يفتحها لك» كل كرت يتعبّى من تحت بموجة ← «ويربطها» الخيوط ترجع ← «وأنت ما تتعب بشي» لقطة من داخل التطبيق. */
MOTION.scene({
  id: 'connect',
  setup(ctx) {
    // id · رقم الكلمة بـl4 (احتياط) · كلمة البحث · المكان (دائرة حول المربع، باتجاه عقارب الساعة من فوق)
    this.S = [
      { id: 'tt', key: 'tiktok', wi: 7, x: 540, y: 660 },
      { id: 'ig', key: 'instagram', wi: 8, x: 830, y: 800 },
      { id: 'fb', key: 'facebook', wi: 9, x: 872, y: 970 },
      { id: 'sc', key: 'snapchat', wi: 10, x: 872, y: 1215 },
      { id: 'yt', key: 'youtube', wi: 11, x: 830, y: 1390 },
      { id: 'x', key: 'x', wi: 12, x: 540, y: 1540 },
      { id: 'li', key: 'linkedin', wi: 13, x: 250, y: 1390 },
      { id: 'mt', key: 'meta', wi: 14, x: 204, y: 1215, w: 336, size: 28 },
      { id: 'wa', key: 'whatsapp', wi: 17, x: 208, y: 970 },
      { id: 'gg', key: 'google', wi: 20, x: 238, y: 800, w: 330, size: 30, big: true },
    ];
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, plat, wf, tag } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .03 * co(lt / ctx.scene.dur); X.translate(540, 1080); X.scale(dz, dz); X.translate(-540, -1080); }
    const L4 = i => ctx.wordTime('l4', i).s;
    const tA = L4(0), tM = wf(ctx, 'l4', 'place', 6), tEv = wf(ctx, 'l4', 'even', 19, 18);
    const tN = ctx.wordTime('l5', 0).s, tH = wf(ctx, 'l5', 'accounts', 1), tF = wf(ctx, 'l5', 'our', 3, 3), tO = wf(ctx, 'l5', 'creates', 5), tR = wf(ctx, 'l5', 'connects', 9), tY = wf(ctx, 'l5', 'you', 12, 11);
    const HX = 540, HY = 1090, TW = 282, TH = 96;

    /* حالة كل كرت */
    const st = this.S.map((s, i) => {
      const T = wf(ctx, 'l4', s.key, s.wi, 6);
      const dx = s.x - HX, dy = s.y - HY, dl = Math.hypot(dx, dy) || 1;
      const kIn = eo(prog(t, T - .2, T + .32));
      const x = s.x + dx / dl * (1 - kIn) * 760, y = s.y + dy / dl * (1 - kIn) * 760;
      const rot = (1 - kIn) * (dx >= 0 ? .45 : -.45);
      const kd = eo(prog(t, tH - .25 + i * .04, tH + .3 + i * .04));          // تنصرف
      const rT = tO - .05 + i * .07, kr = co(prog(t, rT, rT + .5));             // تتعبّى
      const fill = t < tO - .1 ? 1 - kd : kr;
      const kc1 = co(prog(t, T - .02, T + .34)) * (1 - eo(prog(t, tH - .3 + i * .03, tH + .2 + i * .03)));
      const lT = tR - .05 + i * .035, kc2 = co(prog(t, lT, lT + .35));
      return { s, i, T, x, y, rot, kIn, fill, lT, cable: Math.max(kc1, kc2), linked: (t > T + .3 && t < tH) || t > lT + .35, show: kIn > 0 };
    });

    /* الخيوط (ورا كل شي) */
    st.forEach(o => {
      if (!o.show || o.cable <= 0) return;
      const x0 = HX, y0 = HY, x1 = o.s.x, y1 = o.s.y, mx = (x0 + x1) / 2 + (y1 - y0) * .16, my = (y0 + y1) / 2 - (x1 - x0) * .16;
      const k = o.cable, N = 40, B = u => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1];
      X.save(); X.strokeStyle = a(P.mint, .5); X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();
      for (let j = 0; j <= N * k; j++) { const [px, py] = B(j / N); j ? X.lineTo(px, py) : X.moveTo(px, py); }
      X.stroke();
      if (o.linked && k >= 1) for (let d = 0; d < 2; d++) {        // بيانات تمشي من الحساب للمربع
        const u = 1 - ((t * .8 + o.i * .19 + d * .5) % 1), [px, py] = B(u);
        X.fillStyle = a(P.mint, .9 * Math.sin(Math.PI * u)); X.beginPath(); X.arc(px, py, 6, 0, 7); X.fill();
      }
      X.restore();
    });

    /* المربع AB بالنص: يتوهّج مع كل ربط */
    const kHub = eo(prog(t, tA - .12, tA + .42)), dim = eo(prog(t, tH - .1, tH + .5)) * (1 - eo(prog(t, tR - .05, tR + .4)));
    if (kHub > 0) {
      const pulse = Math.max(0, ...st.map(o => { const k = prog(t, o.T + .25, o.T + .8); return k > 0 && k < 1 ? (1 - k) * (o.s.big ? 1 : .6) : 0; }), ...[tM, tR + .3].map(t0 => { const k = prog(t, t0, t0 + .9); return k > 0 && k < 1 ? 1 - k : 0; }));
      const glow = .2 + .22 * pulse;
      const g = X.createRadialGradient(HX, HY, 0, HX, HY, 430); g.addColorStop(0, a(P.mint, glow * kHub * (1 - dim * .7))); g.addColorStop(1, a(P.mint, 0)); X.fillStyle = g; X.fillRect(0, HY - 430, 1080, 860);
      AB.logo(X, ctx, HX, HY, 200 * (.75 + .25 * kHub) * (1 + .04 * pulse), { alpha: kHub * (1 - dim * .6) });
    }

    /* الكروت */
    st.forEach(o => {
      if (!o.show) return;
      const tw = o.s.w || TW, bump = o.s.big ? 1 + .12 * Math.sin(Math.PI * prog(t, o.T + .15, o.T + .6)) : 1;
      X.save(); X.translate(o.x, o.y); X.rotate(o.rot); const sc = (.86 + .14 * o.kIn) * bump; X.scale(sc, sc);
      plat(X, ctx, o.s.id, -tw / 2, -TH / 2, tw, TH, { alpha: clamp(o.kIn * 1.6), fill: o.fill, t, size: o.s.size || 33 });
      // «+» على الكرت الفاضي وقت الفريق
      const kp = eo(prog(t, tF - .1 + o.i * .025, tF + .3 + o.i * .025)) * (1 - clamp(o.fill * 2.5));
      if (kp > 0) { X.fillStyle = a(P.mint, .95 * kp); X.beginPath(); X.arc(-tw / 2 + 28, -TH / 2 + 2, 21 * kp, 0, 7); X.fill(); icon(X, 'plus', -tw / 2 + 28, -TH / 2 + 2, 25 * kp, 1, P.navy, 5); }
      X.restore();
      // طقّة الربط: حلقة تتسع حول الكرت
      [o.T + .26, o.lT + .33].forEach(t0 => {
        const k = prog(t, t0, t0 + .5); if (k <= 0 || k >= 1) return;
        const e = eo(k) * (o.s.big ? 26 : 14);
        X.save(); X.strokeStyle = a(o.s.big ? P.pink : P.mint, .75 * (1 - k)); X.lineWidth = o.s.big ? 5 : 4; AB.rr(X, o.s.x - tw / 2 - e, o.s.y - TH / 2 - e, tw + e * 2, TH + e * 2, 22); X.stroke(); X.restore();
      });
    });

    /* تحت المربع: عدّاد المربوط ← وسم الفريق */
    const nL = st.filter(o => o.linked).length, kTeam = eo(prog(t, tF - .1, tF + .35)) * (1 - eo(prog(t, tR + .45, tR + .8)));
    const kCnt = nL >= 3 ? eo(prog(t, st[2].T + .3, st[2].T + .7)) * (1 - eo(prog(t, tH - .2, tH + .1))) : 0;
    const kCnt2 = eo(prog(t, tR + .55, tR + .9));
    const cntPop = Math.max(0, ...st.map(o => { const k = prog(t, o.T + .3, o.T + .55); return k > 0 && k < 1 ? Math.sin(Math.PI * k) : 0; }));
    if (kCnt > 0 || kCnt2 > 0) {
      const al = Math.max(kCnt, kCnt2), y = HY + 160;
      X.save(); X.translate(HX, y); X.scale(1 + .06 * cntPop * kCnt, 1 + .06 * cntPop * kCnt); X.translate(-HX, -y);
      tag(X, ctx, `${nL} accounts connected`, HX, y, { align: 'center', size: 28, fill: a(P.mint, .16), color: P.mint, alpha: al });
      X.restore();
    }
    if (kTeam > 0) {
      const y = HY + 160 + (1 - kTeam) * 20;
      X.save(); X.globalAlpha = kTeam; X.fillStyle = P.mint; AB.rr(X, HX - 196, y - 34, 392, 68, 10); X.fill(); X.restore();
      icon(X, 'users', HX - 152, y, 38, kTeam, P.navy, 5);
      ctx.text(X, 'Any Business team', HX + 24, y + 10, { family: 'display', weight: 700, size: 28, color: P.navy, alpha: kTeam });
    }
    X.restore();

    /* من داخل التطبيق: «ميتا للأعمال» + لينكدإن «يربطه فريقنا» + سناب شات — على «وأنت ما تتعب بشي» */
    { const t0 = tY - .12;
      AB.proofAt(X, ctx, t, 'p1', t0, { w: 760, cy: 1170 }); }

    /* العناوين */
    const hs = { size: 86, maxWidth: 990 };
    AB.heads(X, ctx, t, [
      ['Connect all your accounts', 540, 420, { ...hs, size: 68, line: 'l4', from: 0, out: L4(4) - .16 }],
      ['in one place', 540, 420, { ...hs, size: 96, line: 'l4', from: 4, out: tEv - .16 }],
      ['and even Google Ads.', 540, 420, { ...hs, size: 80, line: 'l4', from: 18, out: tN - .2, colorOf: i => i >= 2 ? P.mint : undefined }],
      ['No accounts yet?', 540, 420, { ...hs, size: 92, line: 'l5', from: 0, out: tF - .16 }],
      ['Our team creates them, connects them…', 540, 380, { ...hs, size: 66, line: 'l5', from: 3, times: [3, 4, 5, 6, 9, 10].map(i => ctx.wordTime('l5', i).s), out: tY - .1 }],
      ["You don't lift a finger.", 540, 420, { ...hs, size: 72, line: 'l5', from: 12, colorOf: i => i >= 3 ? P.mint : undefined }],
    ]);
  },
});
