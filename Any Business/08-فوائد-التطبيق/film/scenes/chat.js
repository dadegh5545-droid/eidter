/* «يراسلك واتساب، ويجيه الرد فورًا… حتى نص الليل.»
   محادثة واتساب داخل التطبيق: رسالة العميل ← «يكتب…» ← رد المساعد الذكي فورًا (وسم «رد تلقائي»).
   على «حتى نص الليل» الدنيا تظلم ونجوم وهلال، وساعة تلف بسرعة من 9 بالليل لين 2:14 الفجر. */
MOTION.scene({
  id: 'chat',
  setup(ctx) {
    const r = ctx.rng('stars');
    this.stars = Array.from({ length: 70 }, () => ({ x: r.range(20, 1060), y: r.range(160, 1900), s: r.range(1.2, 3.4), ph: r.range(0, 6.28) }));
  },
  bubble(X, ctx, str, side, y, k, o = {}) {
    const P = ctx.P, size = 32, lines = str.split('\n');
    X.save(); X.font = `500 ${size}px "IBM Plex Sans Arabic"`;
    const tw = Math.max(...lines.map(l => X.measureText(l).width)); X.restore();
    const w = Math.max(tw + 56, 230), h = 40 + lines.length * 46 + 28;
    const x = side === 'in' ? 930 - w : 150;
    X.save(); X.globalAlpha *= k; X.translate(0, (1 - k) * 26);
    X.shadowColor = 'rgba(0,0,0,.08)'; X.shadowBlur = 6; X.shadowOffsetY = 2;
    X.fillStyle = side === 'in' ? '#FFFFFF' : P.out; AB.rr(X, x, y, w, h, 22); X.fill(); X.shadowColor = 'transparent';
    lines.forEach((l, i) => ctx.text(X, l, x + w - 28, y + 58 + i * 46, { family: 'body', weight: 500, size, color: P.inkd, align: 'right' }));
    ctx.text(X, '2:14 ص', x + 26, y + h - 18, { family: 'body', weight: 500, size: 21, color: '#7D8E8F', align: 'left' });
    if (side === 'out') { X.strokeStyle = '#2AA3D9'; X.lineWidth = 3; X.lineCap = 'round'; [0, 11].forEach(d => { X.beginPath(); X.moveTo(x + 112 + d, y + h - 26); X.lineTo(x + 118 + d, y + h - 20); X.lineTo(x + 130 + d, y + h - 33); X.stroke(); }); }
    X.restore();
    return h;
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, card, icon, mix } = AB;
    const N0 = ctx.wordTime('l5', 5).s, F4 = ctx.wordTime('l5', 4).s, L7 = ctx.wordTime('l5', 7).s;   // «حتى» · «فورًا» · «الليل»
    const kN = eo(prog(t, N0 - .07, N0 + .71));
    AB.bg(X, ctx, t, { base: mix(P.navy, P.night, kN), l1: .11 * (1 - kN), l2: .42 - .3 * kN });
    X.save(); { const dz = 1 + .028 * AB.co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }   // دفعة كاميرا بطيئة
    // نجوم + هلال
    if (kN > 0) {
      this.stars.forEach((s, i) => { const tw = .55 + .45 * Math.sin(t * 2.4 + s.ph); X.fillStyle = a(P.cream, kN * tw * .8 * clamp((t - (N0 - .07) - i * .006) * 3)); X.beginPath(); X.arc(s.x, s.y, s.s, 0, 7); X.fill(); });
      const km = eo(prog(t, N0 + .21, N0 + .91));
      if (km > 0) { X.save(); X.globalAlpha = km; X.shadowColor = a(P.cream, .6); X.shadowBlur = 40; X.fillStyle = P.cream; X.beginPath(); X.arc(962, 330 + (1 - km) * 30, 40, 0, 7); X.fill(); X.globalCompositeOperation = 'destination-out'; X.shadowColor = 'transparent'; X.beginPath(); X.arc(982, 316 + (1 - km) * 30, 36, 0, 7); X.fill(); X.restore(); }
    }
    // الكرت
    const kc = eo(prog(lt, 0, .6)), sc = .94 + .06 * kc;
    X.save(); X.translate(540, 1025); X.scale(sc, sc); X.translate(-540, -1025);
    card(X, 110, 600, 860, 850, { r: 40, fill: P.chatbg, alpha: kc });
    X.save(); AB.rr(X, 110, 600, 860, 850, 40); X.clip(); X.globalAlpha = kc;
    X.fillStyle = '#FFFFFF'; X.fillRect(110, 600, 860, 120); X.fillRect(110, 1335, 860, 115);
    X.fillStyle = a(P.inkd, .08); X.fillRect(110, 719, 860, 2); X.fillRect(110, 1335, 860, 2);
    X.restore();
    // هيدر المحادثة
    X.save(); X.globalAlpha = kc;
    X.fillStyle = P.mint; X.beginPath(); X.arc(890, 660, 36, 0, 7); X.fill();
    ctx.text(X, 'ع', 890, 674, { family: 'display', weight: 800, size: 34, color: P.navy });
    ctx.text(X, 'عميل جديد', 838, 652, { family: 'body', weight: 700, size: 33, color: P.inkd, align: 'right' });
    ctx.text(X, 'متصل الآن', 838, 692, { family: 'body', weight: 500, size: 24, color: P.teal, align: 'right' });
    icon(X, 'chat', 175, 660, 44, 1, P.teal, 5); ctx.text(X, 'واتساب', 212, 671, { family: 'body', weight: 700, size: 28, color: P.teal, align: 'left' });
    // شريط المساعد تحت: مفتاح مفعّل
    ctx.text(X, 'المساعد الذكي يرد عنك', 915, 1404, { family: 'body', weight: 700, size: 30, color: P.inkd, align: 'right' });
    const ko = eo(prog(lt, .5, .8));
    X.fillStyle = AB.mix('#C9D3D3', P.teal, ko); AB.rr(X, 160, 1370, 96, 50, 25); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.arc(lerp(185, 231, ko), 1395, 20, 0, 7); X.fill();
    X.restore();
    // الرسائل
    const wV = ctx.wordTime('l5', 1).s, wR = ctx.wordTime('l5', 3).s;
    this.bubble(X, ctx, 'السلام عليكم، عندكم موعد بكرة؟', 'in', 752, eo(prog(t, wV - .05, wV + .4)));
    // «يكتب…»
    const kt = prog(t, wR - .62, wR - .05);
    if (kt > 0 && kt < 1) { X.save(); X.globalAlpha = clamp(kt * 6) * clamp((1 - kt) * 8); X.fillStyle = P.out; AB.rr(X, 150, 900, 130, 70, 22); X.fill();
      for (let i = 0; i < 3; i++) { const b = .5 + .5 * Math.sin(t * 14 - i * .9); X.fillStyle = a(P.teal, .45 + .5 * b); X.beginPath(); X.arc(190 + i * 26, 935 - b * 6, 8, 0, 7); X.fill(); } X.restore(); }
    const kr = eo(prog(t, wR - .05, wR + .35));
    if (kr > 0) {
      X.save(); X.globalAlpha = kr; icon(X, 'bolt', 172, 878, 30, 1, P.teal, 4); X.restore();
      ctx.text(X, 'رد تلقائي · المساعد الذكي', 196, 888, { family: 'body', weight: 700, size: 24, color: P.teal, align: 'left', alpha: kr });
      this.bubble(X, ctx, 'وعليكم السلام، إي متوفر.\nأحجز لك الساعة 5 العصر؟', 'out', 904, kr);
    }
    this.bubble(X, ctx, 'تمام، احجز لي.', 'in', 1074, eo(prog(t, F4 + .25, F4 + .65)));
    this.bubble(X, ctx, 'تم الحجز ✓ نشوفك بكرة.', 'out', 1196, eo(prog(t, L7 + .04, L7 + .44)));
    X.restore();
    // ساعة الليل
    const kk = eo(prog(t, N0 - .03, N0 + .41));
    if (kk > 0) {
      const cx = 196, cy = 640, R = 86 * kk;
      X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 40; X.shadowOffsetY = 16; X.fillStyle = P.deep; X.beginPath(); X.arc(cx, cy, R, 0, 7); X.fill(); X.restore();
      X.save(); X.strokeStyle = a(P.cream, .9); X.lineWidth = 5 * kk; X.beginPath(); X.arc(cx, cy, R - 4, 0, 7); X.stroke();
      for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; X.strokeStyle = a(P.cream, .5); X.lineWidth = 3; X.beginPath(); X.moveTo(cx + Math.cos(an) * R * .72, cy + Math.sin(an) * R * .72); X.lineTo(cx + Math.cos(an) * R * .82, cy + Math.sin(an) * R * .82); X.stroke(); }
      const mins = lerp(21 * 60, 26 * 60 + 14, co(prog(t, N0 + .01, N0 + .86)));
      const ah = (mins / 60 % 12) / 12 * Math.PI * 2 - Math.PI / 2, am = (mins % 60) / 60 * Math.PI * 2 - Math.PI / 2;
      X.lineCap = 'round'; X.strokeStyle = P.cream; X.lineWidth = 8 * kk; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(ah) * R * .42, cy + Math.sin(ah) * R * .42); X.stroke();
      X.strokeStyle = P.mint; X.lineWidth = 5 * kk; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(am) * R * .64, cy + Math.sin(am) * R * .64); X.stroke();
      X.fillStyle = P.mint; X.beginPath(); X.arc(cx, cy, 8 * kk, 0, 7); X.fill(); X.restore();
      const h = Math.floor(mins / 60) % 12 || 12, m = Math.floor(mins % 60);
      X.save(); X.fillStyle = a(P.night, .9 * kk); AB.rr(X, cx - 78, cy + 98, 156, 56, 10); X.fill(); X.restore();
      ctx.text(X, `${h}:${String(m).padStart(2, '0')} ${mins >= 24 * 60 ? 'ص' : 'م'}`, cx, cy + 138, { family: 'num', weight: 800, size: 32, color: P.cream, alpha: kk });
    }
    // العناوين
    head(X, ctx, t, 'يراسلك واتساب،', 540, 430, { size: 104, maxWidth: 1000, line: 'l5', from: 0, out: ctx.wordTime('l5', 2).s - .16 });
    head(X, ctx, t, 'ويجيه الرد فورًا…', 540, 430, { size: 104, maxWidth: 1000, line: 'l5', from: 2, out: ctx.wordTime('l5', 5).s - .16 });
    head(X, ctx, t, 'حتى نص الليل.', 540, 430, { size: 104, maxWidth: 1000, line: 'l5', from: 5 });
    X.restore();
  },
});
