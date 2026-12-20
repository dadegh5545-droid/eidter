/* الفصل 01 (تكملة) — «تشوف متابعينك، وكل فيديو نزل، وأي فيديو جاب مشاهدات أكثر.»
   لوحة واحدة: فوق «متابعينك» رقم ثابت (بلا عدّاد) + أعمدة بألوان المنصات تطلع ورا بعض.
   تحت: رف الفيديوهات المنشورة يدخل واحد واحد بترتيب النشر ← على «وأي فيديو» الرف يعيد ترتيب نفسه
   من الأكثر مشاهدة (الكروت تتبادل بقوس) ← على «مشاهدات» الأول يطلع قدّام بإطار نعناعي ووسم «الأعلى مشاهدة». */
MOTION.scene({
  id: 'insights',
  setup() {
    // بترتيب النشر (الأحدث يمين)؛ v = مشاهدات
    this.V = [
      { k: 'gift', v: 3.1, pl: 'ig' }, { k: 'cup', v: 12, pl: 'tt' }, { k: 'plant', v: 1.4, pl: 'fb' },
      { k: 'cup', v: 48, pl: 'tt' }, { k: 'gift', v: 6.2, pl: 'yt' }, { k: 'plant', v: 2.7, pl: 'ig' },
    ];
    const ord = this.V.map((o, i) => i).sort((a, b) => this.V[b].v - this.V[a].v);
    ord.forEach((i, r) => this.V[i].rank = r);
    this.B = [['tt', 8.2], ['ig', 7.1], ['sc', 5.0], ['yt', 4.3], ['fb', 3.2], ['x', 1.8], ['li', 1.2]];
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, wf, plFill } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .03 * co(lt / ctx.scene.dur); X.translate(540, 1080); X.scale(dz, dz); X.translate(-540, -1080); }
    const L = i => ctx.wordTime('l8', i).s;
    const tF = wf(ctx, 'l8', 'متابعين', 1), tV = wf(ctx, 'l8', 'فيديو', 3, 2), tN = wf(ctx, 'l8', 'نزل', 4);
    const tS = wf(ctx, 'l8', 'واي', 5), tM = wf(ctx, 'l8', 'مشاهدات', 8);

    /* الكرت */
    const kc = eo(prog(lt, 0, .55)), CX = 90, CY = 560, CW = 900, CH = 900;
    AB.card(X, CX, CY + (1 - kc) * 40, CW, CH, { r: 36, fill: P.deep, alpha: kc, stroke: a(P.cream, .1) });
    if (kc > 0) {
      icon(X, 'chart', CX + CW - 50, CY + 62, 40, kc, P.mint, 5);
      ctx.text(X, 'لوحة حساباتك', CX + CW - 86, CY + 74, { family: 'body', weight: 700, size: 30, color: P.cream, align: 'right', alpha: kc });
      ctx.text(X, 'أرقام توضيحية', CX + 40, CY + 72, { family: 'body', weight: 500, size: 22, color: P.mut, align: 'left', alpha: kc });
      X.fillStyle = a(P.cream, .08 * kc); X.fillRect(CX + 40, CY + 110, CW - 80, 2);
    }

    /* متابعينك: رقم ثابت ينكشف بقناع + أعمدة */
    const kF = eo(prog(t, tF - .05, tF + .5));
    if (kF > 0) {
      X.save(); X.beginPath(); X.rect(560, CY + 130, 400, 200); X.clip();
      ctx.text(X, 'متابعينك', 930, CY + 180 + (1 - kF) * 40, { family: 'body', weight: 700, size: 30, color: P.mut, align: 'right', alpha: kF });
      ctx.text(X, '24.6K', 930, CY + 300 + (1 - kF) * 150, { family: 'num', weight: 800, size: 120, color: P.cream, align: 'right', dir: 'ltr' });
      X.restore();
    }
    const base = CY + 330, bw = 46, gap = 14, mx = 8.2;
    this.B.forEach(([id, v], j) => {
      const k = eo(prog(t, tF + .08 + j * .06, tF + .6 + j * .06)); if (k <= 0) return;
      const h = 190 * v / mx * k, x = 140 + j * (bw + gap);
      X.fillStyle = plFill(X, id, x, base - h, bw, h); AB.rr(X, x, base - h, bw, h, [8, 8, 0, 0]); X.fill();
      if (id === 'tt') { X.fillStyle = '#25F4EE'; X.fillRect(x, base - h, 4, h); X.fillStyle = '#FE2C55'; X.fillRect(x + bw - 4, base - h, 4, h); }
      if (id === 'x') { X.strokeStyle = a(P.cream, .3); X.lineWidth = 2; AB.rr(X, x, base - h, bw, h, [8, 8, 0, 0]); X.stroke(); }
      AB.mark(X, id, x + bw / 2, base + 30, 28, { color: a(P.cream, .85 * k), tt: false, outline: false });
    });
    if (kF > 0) { X.fillStyle = a(P.cream, .14 * kF); X.fillRect(130, base, 430, 2); }

    /* رف الفيديوهات */
    const kH = eo(prog(t, tV - .15, tV + .3));
    if (kH > 0) {
      ctx.text(X, 'فيديوهاتك المنشورة', 930, CY + 430, { family: 'body', weight: 700, size: 30, color: P.mut, align: 'right', alpha: kH });
      const ks = eo(prog(t, tS - .1, tS + .35));
      if (ks > 0) { X.save(); X.globalAlpha = ks; icon(X, 'eye', 186, CY + 418, 34, 1, P.mint, 4.5); X.restore(); ctx.text(X, 'الأكثر مشاهدة', 214, CY + 430, { family: 'body', weight: 700, size: 26, color: P.mint, align: 'left', alpha: ks }); }
    }
    const TWd = 130, THt = 231, slot = r => 960 - TWd - r * 150, Y0 = CY + 470;
    const q = qio(prog(t, tS - .05, tS + .75)), kTop = eo(prog(t, tM - .1, tM + .45));
    const items = this.V.map((o, i) => {
      const kin = eo(prog(t, tV - .05 + i * .07, tV + .4 + i * .07));
      const x = lerp(slot(i), slot(o.rank), q), lift = Math.sin(Math.PI * q) * 70 * (o.rank < i ? 1 : o.rank > i ? -1 : 0);
      return { o, i, kin, x, y: Y0 - lift + (1 - kin) * 60 };
    }).sort((A, B) => (A.o.rank === 0 ? 1 : 0) - (B.o.rank === 0 ? 1 : 0));   // الأول يترسم فوق
    items.forEach(({ o, kin, x, y }) => {
      if (kin <= 0) return;
      const top = o.rank === 0, s = top ? 1 + .3 * kTop : 1, dimK = top ? 1 : 1 - .5 * kTop;
      const cx = x + TWd / 2, cy = y + THt / 2 - (top ? 40 * kTop : 0);
      X.save(); X.globalAlpha = kin * dimK; X.translate(cx, cy); X.scale(s, s);
      if (top && kTop > 0) { X.save(); X.shadowColor = a(P.mint, .55 * kTop); X.shadowBlur = 50; X.strokeStyle = P.mint; X.lineWidth = 6; AB.rr(X, -TWd / 2 - 6, -THt / 2 - 6, TWd + 12, THt + 12, 18); X.stroke(); X.restore(); }
      X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 24; X.shadowOffsetY = 10; X.fillStyle = '#000'; AB.rr(X, -TWd / 2, -THt / 2, TWd, THt, 14); X.fill(); X.restore();
      AB.photo(X, ctx, o.k, -TWd / 2, -THt / 2, TWd, THt, 1.25);
      const g = X.createLinearGradient(0, THt * .05, 0, THt / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.65)'); X.fillStyle = g; AB.rr(X, -TWd / 2, -THt / 2, TWd, THt, 14); X.fill();
      X.fillStyle = plFill(X, o.pl, -TWd / 2, -THt / 2, TWd, 10); AB.rr(X, -TWd / 2, -THt / 2, TWd, 10, [14, 14, 0, 0]); X.fill();
      X.fillStyle = plFill(X, o.pl, -TWd / 2 + 10, -THt / 2 + 18, 36, 36); AB.rr(X, -TWd / 2 + 10, -THt / 2 + 18, 36, 36, 9); X.fill();
      AB.mark(X, o.pl, -TWd / 2 + 28, -THt / 2 + 36, 22, { tt: false });
      icon(X, 'play', -TWd / 2 + 26, THt / 2 - 28, 20, 1, '#fff', 3.5);
      ctx.text(X, `${o.v}K`, TWd / 2 - 14, THt / 2 - 18, { family: 'num', weight: 800, size: 28, color: '#fff', align: 'right', dir: 'ltr' });
      X.restore();
    });
    // وسم «الأعلى مشاهدة» فوق الأول
    if (kTop > 0) {
      const tx = Math.min(slot(0) + TWd / 2, 990 - 175), ty = Y0 + THt + 80;
      X.save(); X.globalAlpha = kTop; X.fillStyle = P.mint; AB.rr(X, tx - 150 + (1 - kTop) * 30, ty - 34, 300 - (1 - kTop) * 0, 68, 10); X.fill(); X.restore();
      ctx.text(X, '48K · الأعلى مشاهدة', tx + (1 - kTop) * 30, ty + 10, { family: 'body', weight: 800, size: 26, color: P.navy, alpha: kTop });
    }
    X.restore();

    /* العناوين */
    const hs = { size: 92, maxWidth: 1000 };
    /* من داخل التطبيق: «أفضل فيديوهاتك — الأكثر مشاهدةً…» + «النتائج: المتابعون والوصول» */
    { const ws = ctx.wordsOf('l8'), t0 = ws[ws.length - 1].e - .05;
      AB.proof(X, ctx, t, { img: 'p2', t0, w: 980, cy: 1130, hl: [{ kind: 'under', x: 434, y: 144, w: 630, h: 46, at: t0 + .45 }, { x: 14, y: 561, w: 1182, h: 249, at: t0 + .85, r: 30 }] }); }
    head(X, ctx, t, 'تشوف متابعينك،', 540, 420, { ...hs, line: 'l8', from: 0, out: L(2) - .16 });
    head(X, ctx, t, 'وكل فيديو نزل،', 540, 420, { ...hs, line: 'l8', from: 2, out: L(5) - .16 });
    head(X, ctx, t, 'وأي فيديو جاب مشاهدات أكثر.', 540, 420, { ...hs, size: 60, line: 'l8', from: 5 });
  },
});
