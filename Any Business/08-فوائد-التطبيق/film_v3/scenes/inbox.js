/* الفصل 03 — «وكل رسايل حساباتك تنزل في واتساب واحد، وفي إيميلك داخل التطبيق.»
              + «والذكاء الاصطناعي يرد عليهم تلقائي… حتى نص الليل.»
   فوق: رسايل مبعثرة من المنصات الخمس (كل وحدة بشريط لون منصتها) ← على «تنزل» تطيح وحدة وحدة داخل صندوق واحد
   وتصير صفوف محادثات ← على «إيميلك» التبويب ينزلق من «واتساب» لـ«الإيميل» والصفوف تنقلب رسائل بريد
   ← «الذكاء الاصطناعي» مفتاح المساعد يشتغل ← «يرد عليهم» كل صف ياخذ «رد تلقائي ✓✓» ورا بعض
   ← «حتى نص الليل» الدنيا تظلم، نجوم وهلال، والساعة تلف من 9 بالليل لين 2:14 الفجر. */
MOTION.scene({
  id: 'inbox',
  setup(ctx) {
    const r = ctx.rng('inbox');
    this.stars = Array.from({ length: 70 }, () => ({ x: r.range(20, 1060), y: r.range(160, 1900), s: r.range(1.2, 3.4), ph: r.range(0, 6.28) }));
    this.M = [
      { pl: 'ig', msg: 'عندكم توصيل؟', sub: 'استفسار عن التوصيل', x: 290, y: 595, rot: -.05 },
      { pl: 'tt', msg: 'كم السعر؟', sub: 'سؤال عن الأسعار', x: 800, y: 600, rot: .06 },
      { pl: 'fb', msg: 'وين موقعكم؟', sub: 'طلب الموقع', x: 270, y: 865, rot: .04 },
      { pl: 'yt', msg: 'فيه عرض اليوم؟', sub: 'عن العروض', x: 790, y: 870, rot: -.06 },
      { pl: 'x', msg: 'متى تفتحون؟', sub: 'أوقات الدوام', x: 540, y: 732, rot: .03 },
    ];
  },
  bubble(X, ctx, m, x, y, k, rot) {
    const P = ctx.P, size = 34;
    X.save(); X.font = `600 ${size}px "IBM Plex Sans Arabic"`; const tw = X.measureText(m.msg).width; X.restore();
    const w = tw + 80, h = 86;
    X.save(); X.globalAlpha *= k; X.translate(x, y); X.rotate(rot); X.scale(.85 + .15 * k, .85 + .15 * k);
    X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 30; X.shadowOffsetY = 12;
    X.fillStyle = '#FFFFFF'; AB.rr(X, -w / 2, -h / 2, w, h, 18); X.fill(); X.shadowColor = 'transparent';
    X.fillStyle = AB.plFill(X, m.pl, w / 2 - 14, -h / 2, 14, h); AB.rr(X, w / 2 - 14, -h / 2, 14, h, [0, 18, 18, 0]); X.fill();
    ctx.text(X, m.msg, w / 2 - 36, 12, { family: 'body', weight: 600, size, color: P.inkd, align: 'right' });
    AB.mark(X, m.pl, w / 2 - 26, -h / 2 - 22, 24, { color: AB.a(P.cream, .9), tt: false });
    ctx.text(X, AB.PL[m.pl].name, w / 2 - 46, -h / 2 - 14, { family: 'body', weight: 700, size: 24, color: AB.a(P.cream, .75), align: 'right' });
    X.restore();
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, mix, wf, plFill } = AB;
    const A = i => ctx.wordTime('l8', i).s, B = i => ctx.wordTime('l9', i).s;
    const tR = wf(ctx, 'l8', 'رسايل', 1), tT = wf(ctx, 'l8', 'تنزل', 3), tWa = wf(ctx, 'l8', 'واتساب', 5), tE = wf(ctx, 'l8', 'ايميلك', 8);
    const tAI = B(0), tRep = wf(ctx, 'l9', 'يرد', 2), N0 = wf(ctx, 'l9', 'حتى', 5);
    const kN = eo(prog(t, N0 - .07, N0 + .71));
    AB.bg(X, ctx, t, { base: mix(P.navy, P.night, kN), l1: .11 * (1 - kN), l2: .42 - .3 * kN });
    X.save(); { const dz = 1 + .028 * co(lt / ctx.scene.dur); X.translate(540, 1100); X.scale(dz, dz); X.translate(-540, -1100); }
    /* نجوم + هلال */
    if (kN > 0) {
      this.stars.forEach((s, i) => { const tw = .55 + .45 * Math.sin(t * 2.4 + s.ph); X.fillStyle = a(P.cream, kN * tw * .8 * clamp((t - (N0 - .07) - i * .006) * 3)); X.beginPath(); X.arc(s.x, s.y, s.s, 0, 7); X.fill(); });
      const km = eo(prog(t, N0 + .21, N0 + .91));
      if (km > 0) { X.save(); X.globalAlpha = km; X.shadowColor = a(P.cream, .6); X.shadowBlur = 40; X.fillStyle = P.cream; X.beginPath(); X.arc(962, 330 + (1 - km) * 30, 40, 0, 7); X.fill(); X.globalCompositeOperation = 'destination-out'; X.shadowColor = 'transparent'; X.beginPath(); X.arc(982, 316 + (1 - km) * 30, 36, 0, 7); X.fill(); X.restore(); }
    }
    /* الصندوق الموحّد */
    const CX = 110, CY = 950, CW = 860, CH = 600, RH = 82, R0 = CY + 92;
    const kc = eo(prog(t, tT - .45, tT + .05));
    if (kc > 0) {
      X.save(); X.translate(0, (1 - kc) * 120);
      AB.card(X, CX, CY, CW, CH, { r: 36, fill: P.chatbg, alpha: kc });
      X.save(); AB.rr(X, CX, CY, CW, CH, 36); X.clip(); X.globalAlpha = kc;
      X.fillStyle = '#FFFFFF'; X.fillRect(CX, CY, CW, 84); X.fillRect(CX, CY + CH - 92, CW, 92);
      X.fillStyle = a(P.inkd, .08); X.fillRect(CX, CY + 84, CW, 2); X.fillRect(CX, CY + CH - 92, CW, 2);
      // التبويبات
      const ks = qio(prog(t, tE - .15, tE + .35));
      const tabs = [['واتساب', 'chat', 800], ['الإيميل', 'mail', 520]];
      tabs.forEach(([lab, ic, x], j) => {
        const on = j === 0 ? 1 - ks : ks, col = mix('#7D8E8F', P.teal, on);
        icon(X, ic, x + 70, CY + 42, 34, 1, col, 4.5);
        ctx.text(X, lab, x + 44, CY + 53, { family: 'body', weight: 800, size: 30, color: col, align: 'right' });
      });
      const ux = lerp(800 - 60, 520 - 60, ks); X.fillStyle = P.teal; X.fillRect(ux - 20, CY + 78, 170, 6);
      // الصفوف: محادثات واتساب ← تنزلق يمين وتدخل رسائل البريد من يسار
      const night = kN > .5;
      this.M.forEach((m, i) => {
        const land = tT + .1 + i * .13, kl = prog(t, land + .38, land + .5); if (kl <= 0) return;
        const y = R0 + i * RH, repK = eo(prog(t, tRep + i * .12, tRep + .3 + i * .12));
        for (const [mode, off] of [['wa', ks * CW], ['em', -(1 - ks) * CW]]) {
          if (Math.abs(off) >= CW) continue;
          X.save(); X.translate(off, 0); X.globalAlpha = kc * kl;
          if (i) { X.fillStyle = a(P.inkd, .07); X.fillRect(CX + 30, y, CW - 60, 1.5); }
          if (mode === 'wa') { X.fillStyle = plFill(X, m.pl, CX + CW - 82, y + 15, 52, 52); X.beginPath(); X.arc(CX + CW - 56, y + RH / 2, 26, 0, 7); X.fill();
            if (m.pl === 'x') { X.strokeStyle = a(P.inkd, .2); X.lineWidth = 2; X.stroke(); }
            AB.mark(X, m.pl, CX + CW - 56, y + RH / 2, 26, { tt: false }); }
          else { X.fillStyle = a(P.teal, .12); X.beginPath(); X.arc(CX + CW - 56, y + RH / 2, 26, 0, 7); X.fill(); icon(X, 'mail', CX + CW - 56, y + RH / 2, 30, 1, P.teal, 4);
            X.fillStyle = plFill(X, m.pl, CX + CW - 48, y + RH / 2 + 6, 24, 24); X.beginPath(); X.arc(CX + CW - 36, y + RH / 2 + 18, 12, 0, 7); X.fill(); AB.mark(X, m.pl, CX + CW - 36, y + RH / 2 + 18, 13, { tt: false }); }
          const title = mode === 'wa' ? `عميل · ${AB.PL[m.pl].name}` : `${AB.PL[m.pl].name} · ${m.sub}`;
          ctx.text(X, title, CX + CW - 100, y + 34, { family: 'body', weight: 700, size: 25, color: P.inkd, align: 'right' });
          ctx.text(X, m.msg, CX + CW - 100, y + 68, { family: 'body', weight: 500, size: 25, color: '#5E7273', align: 'right' });
          if (repK > 0) {
            X.save(); X.globalAlpha *= repK; X.fillStyle = a(P.teal, .14); AB.rr(X, CX + 26, y + 22, 196, 40, 8); X.fill(); X.restore();
            ctx.text(X, 'رد تلقائي ✓✓', CX + 124, y + 50, { family: 'body', weight: 800, size: 22, color: P.teal, alpha: kc * kl * repK });
          } else ctx.text(X, night ? '2:14 ص' : '9:12 م', CX + 34, y + 50, { family: 'num', weight: 600, size: 22, color: '#7D8E8F', align: 'left' });
          X.restore();
        }
      });
      X.restore();
      // شريط المساعد الذكي تحت
      X.save(); X.globalAlpha = kc;
      const ko = eo(prog(t, tAI - .1, tAI + .3));
      icon(X, 'spark', CX + CW - 52, CY + CH - 46, 34, 1, mix('#7D8E8F', P.teal, ko), 4);
      ctx.text(X, 'المساعد الذكي يرد عنك', CX + CW - 84, CY + CH - 35, { family: 'body', weight: 700, size: 29, color: P.inkd, align: 'right' });
      X.fillStyle = mix('#C9D3D3', P.teal, ko); AB.rr(X, CX + 40, CY + CH - 71, 96, 50, 25); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(lerp(CX + 65, CX + 111, ko), CY + CH - 46, 20, 0, 7); X.fill();
      if (ko > 0 && ko < 1) { X.strokeStyle = a(P.teal, .5 * (1 - ko)); X.lineWidth = 4; X.beginPath(); X.arc(CX + 88, CY + CH - 46, 40 + 40 * ko, 0, 7); X.stroke(); }
      X.restore();
      X.restore();
    }
    /* الرسايل المبعثرة فوق ← تطيح بالصندوق */
    this.M.forEach((m, i) => {
      const k = eo(prog(t, tR - .2 + i * .09, tR + .25 + i * .09)); if (k <= 0) return;
      const land = tT + .1 + i * .13, kf = prog(t, land, land + .45); if (kf >= 1) return;
      const g = kf * kf, tx = 540, ty = R0 + i * RH + RH / 2;
      const x = lerp(m.x + Math.sin(t * 1.4 + i) * 6 * (1 - kf), tx, g), y = lerp(m.y + Math.cos(t * 1.2 + i) * 6 * (1 - kf), ty, g);
      this.bubble(X, ctx, m, x, y, k * (1 - clamp((kf - .8) * 5)), m.rot * (1 - g));
    });
    /* ساعة الليل */
    const kk = eo(prog(t, N0 - .03, N0 + .41));
    if (kk > 0) {
      const cx = 196, cy = 690, R = 86 * kk;
      X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 40; X.shadowOffsetY = 16; X.fillStyle = P.deep; X.beginPath(); X.arc(cx, cy, R, 0, 7); X.fill(); X.restore();
      X.save(); X.strokeStyle = a(P.cream, .9); X.lineWidth = 5 * kk; X.beginPath(); X.arc(cx, cy, R - 4, 0, 7); X.stroke();
      for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; X.strokeStyle = a(P.cream, .5); X.lineWidth = 3; X.beginPath(); X.moveTo(cx + Math.cos(an) * R * .72, cy + Math.sin(an) * R * .72); X.lineTo(cx + Math.cos(an) * R * .82, cy + Math.sin(an) * R * .82); X.stroke(); }
      const mins = lerp(21 * 60, 26 * 60 + 14, co(prog(t, N0 + .01, N0 + .86)));
      const ah = (mins / 60 % 12) / 12 * Math.PI * 2 - Math.PI / 2, am = (mins % 60) / 60 * Math.PI * 2 - Math.PI / 2;
      X.lineCap = 'round'; X.strokeStyle = P.cream; X.lineWidth = 8 * kk; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(ah) * R * .42, cy + Math.sin(ah) * R * .42); X.stroke();
      X.strokeStyle = P.mint; X.lineWidth = 5 * kk; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(am) * R * .64, cy + Math.sin(am) * R * .64); X.stroke();
      X.fillStyle = P.mint; X.beginPath(); X.arc(cx, cy, 8 * kk, 0, 7); X.fill(); X.restore();
      const h = Math.floor(mins / 60) % 12 || 12, mm = Math.floor(mins % 60);
      X.save(); X.fillStyle = a(P.night, .9 * kk); AB.rr(X, cx - 78, cy + 98, 156, 56, 10); X.fill(); X.restore();
      ctx.text(X, `${h}:${String(mm).padStart(2, '0')} ${mins >= 24 * 60 ? 'ص' : 'م'}`, cx, cy + 138, { family: 'num', weight: 800, size: 32, color: P.cream, alpha: kk });
    }
    X.restore();
    /* العناوين */
    const hs = { size: 92, maxWidth: 1000 };
    /* من داخل التطبيق (بين l8 وl9): «البريد — تقرؤه وترد عليه هنا» + مفتاح «الرد على التعليقات تلقائيًا» يتفعّل */
    { const ws = ctx.wordsOf('l8'), t0 = ws[ws.length - 1].e - .05, t1 = B(0) - .45;
      AB.proof(X, ctx, t, { img: 'p4', t0, t1, w: 880, cy: 1150, hl: [{ x: 0, y: 30, w: 1210, h: 413, at: t0 + .4, r: 40 }],
        tog: { x: 100, y: 912, w: 150, h: 90, at: t0 + .95 }, pill: { x: 378, y: 522, w: 164, h: 64, at: t0 + 1.0, str: 'مفعّل' }, tap: { x: 175, y: 957, at: t0 + .95 } }); }
    head(X, ctx, t, 'وكل رسايل حساباتك', 540, 420, { ...hs, line: 'l8', from: 0, out: A(3) - .16 });
    head(X, ctx, t, 'تنزل في واتساب واحد،', 540, 420, { ...hs, line: 'l8', from: 3, out: A(7) - .16 });
    head(X, ctx, t, 'وفي إيميلك داخل التطبيق.', 540, 420, { ...hs, size: 84, line: 'l8', from: 7, out: B(0) - .2 });
    head(X, ctx, t, 'والذكاء الاصطناعي', 540, 420, { ...hs, line: 'l9', from: 0, out: B(2) - .16 });
    head(X, ctx, t, 'يرد عليهم تلقائي…', 540, 420, { ...hs, line: 'l9', from: 2, out: B(5) - .16 });
    head(X, ctx, t, 'حتى نص الليل.', 540, 420, { ...hs, size: 104, line: 'l9', from: 5 });
  },
});
