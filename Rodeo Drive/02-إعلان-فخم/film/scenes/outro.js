/* l6 «كلّمنا الحين على الواتساب، الرقم قدامك.» — الختام (2026-12-20) فوق الأخضر بالليل (بطيء ومسوّد):
   الشارة بحلقة كروم، «روديو درايف» كروم، بعدين «كلّمنا الحين / على الواتساب» بنفس الكابشن،
   وتحتها **كرت أسود لامع فيه رقم الواتساب، مغطّى بفيلم حماية (PPF) حليبي** — وعلى «الرقم قدامك» الفيلم ينقشع من زاويته
   وينطوي على نفسه ويطير، والرقم يبان كروم وتعبره لمعة. (الجديد هالمرة: الرقم ينكشف بنزع فيلم الحماية — نفس شغلهم.)
   كل النصوص من facts.md: الرقم من نبذتهم، والموقع من منشور بورش كايين. */
const OUT = { ar: 'روديو درايف', en: 'RODEO DRIVE', cc: '+974', num: '3320 2409', wa: 'WHATSAPP', web: 'www.rodeodrive.qa', city: 'الدوحة، قطر' };
const CARD = { x: 110, y: 1010, w: 860, h: 300 };

MOTION.scene({
  id: 'outro',
  transition: {                                   // نفس «ومضة الفلاش» بين الفيلم والختام
    dur: .5,
    type: (X, A, B, k) => {
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const s = A.width / R.W; X.scale(s, s);
      R.trans(X, k, () => X.drawImage(A, 0, 0, R.W, R.H), () => X.drawImage(B, 0, 0, R.W, R.H));
      X.restore();
    }
  },
  setup(ctx) {
    this.st = ctx.scene.start;
    const wt = i => ctx.wordTime('l6', i).s;
    this.t1 = wt(0); this.t2 = wt(2); this.tn = wt(4);   // «كلّمنا» «على» «الرقم»
    this.bg = { t: this.st - .5, vid: 'outro', f0: [.5, .62, 1.1] };
    R.foot([this.bg], this.st - .5, ctx.scene.end + .2);
    const ch = (s, z, o) => R.chromeText(s, z, o);
    this.T = {
      ar: ch(OUT.ar, 96), l1: ch('كلّمنا الحين', 92), l2: ch('على الواتساب', 92),
      num: ch(OUT.num, 150, { family: 'Archivo', weight: 800, dir: 'ltr', ls: 2 }),
    };
    // الفيلم (وجهه) — حليبي شفاف، مطبوع عليه اسمهم مثل ورق البطانة، وحافته بيضا
    const { w, h } = CARD, M = 16, fw = w + M * 2, fh = h + M * 2;
    const mk = () => { const c = document.createElement('canvas'); c.width = fw * 2; c.height = fh * 2; const X = c.getContext('2d'); X.scale(2, 2); return [c, X]; };
    let [c, F] = mk();
    F.beginPath(); F.roundRect(0, 0, fw, fh, 34); F.clip();
    let g = F.createLinearGradient(0, 0, fw, fh); g.addColorStop(0, 'rgba(236,240,248,.86)'); g.addColorStop(.5, 'rgba(214,222,236,.80)'); g.addColorStop(1, 'rgba(232,237,246,.86)');
    F.fillStyle = g; F.fillRect(0, 0, fw, fh);
    F.save(); F.translate(fw / 2, fh / 2); F.rotate(-.33); F.fillStyle = 'rgba(96,108,128,.20)'; F.font = '700 20px "Cinzel"'; F.textAlign = 'center';
    try { F.letterSpacing = '7px'; } catch (e) { }
    for (let r = -6; r <= 6; r++) F.fillText('RODEO DRIVE  ·  PAINT PROTECTION FILM  ·  RODEO DRIVE  ·  PAINT PROTECTION FILM', (r % 2) * 120, r * 46);
    F.restore();
    g = F.createLinearGradient(0, 0, fw, 0); g.addColorStop(.25, 'rgba(255,255,255,0)'); g.addColorStop(.4, 'rgba(255,255,255,.45)'); g.addColorStop(.5, 'rgba(255,255,255,0)');
    F.fillStyle = g; F.fillRect(0, 0, fw, fh);
    F.lineWidth = 3; F.strokeStyle = 'rgba(255,255,255,.75)'; F.beginPath(); F.roundRect(1.5, 1.5, fw - 3, fh - 3, 33); F.stroke();
    this.film = c;
    [c, F] = mk();                                            // ظهر الفيلم (اللي ينطوي) — أبيض أكثف
    F.beginPath(); F.roundRect(0, 0, fw, fh, 34); F.clip();
    g = F.createLinearGradient(0, 0, fw, fh); g.addColorStop(0, 'rgba(250,251,253,.97)'); g.addColorStop(1, 'rgba(222,228,238,.97)');
    F.fillStyle = g; F.fillRect(0, 0, fw, fh);
    this.back = c; this.fw = fw; this.fh = fh; this.fx = CARD.x - M; this.fy = CARD.y - M;
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, sio, cio, qo, W, H } = R, st = this.st;
    R.fdraw(X, this.bg, t, [.5, .62, 1.1 + .05 * sio(prog(t, st - .4, ctx.scene.end))]);
    X.fillStyle = R.a(C.deep, .66); X.fillRect(0, 0, W, H);
    let g = X.createLinearGradient(0, 700, 0, H); g.addColorStop(0, R.a(C.deep, 0)); g.addColorStop(1, R.a(C.deep, .55));
    X.fillStyle = g; X.fillRect(0, 700, W, H - 700);

    const up = (T, y, k, ks, size) => {              // سطر كروم يطلع من تحت خطه، ولمعة تعبره
      if (k <= 0) return; X.save(); X.beginPath(); X.rect(0, y - size * 1.3, W, size * 1.75); X.clip();
      R.shineDraw(X, T, 540, y + (1 - k) * size, ks, 1); X.restore();
    };

    // ── الشارة: تكبر بهدوء، وحلقة كروم تنرسم حولها ──
    const kb = eo(prog(t, st + .1, st + .7)), BX = 540, BY = 300, BR = 96;
    if (kb > 0) {
      const r = BR * (.86 + .14 * kb);
      X.save(); X.globalAlpha = kb; R.badge(X, BX, BY, r);
      const kr = cio(prog(t, st + .18, st + 1.0));
      X.lineWidth = 3; X.strokeStyle = C.gold; X.shadowColor = R.a(C.blue, .8); X.shadowBlur = 16;
      X.beginPath(); X.arc(BX, BY, r + 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * kr); X.stroke();
      X.restore();
    }
    up(this.T.ar, 520, eo(prog(t, st + .3, st + .75)), prog(t, st + .6, st + 1.3), 96);
    const ke = sio(prog(t, st + .5, st + 1.0));
    if (ke > 0) R.txt(X, OUT.en, 540 + 6, 584, { family: 'Cinzel', weight: 700, size: 28, ls: 12, color: R.a(C.gold, .9), alpha: ke, dir: 'ltr' });

    // ── «كلّمنا الحين / على الواتساب» — نفس الكابشن، كل سطر على كلمته ──
    up(this.T.l1, 760, eo(prog(t, this.t1 - .08, this.t1 + .34)), prog(t, this.t1 + .2, this.t1 + .85), 92);
    up(this.T.l2, 878, eo(prog(t, this.t2 - .08, this.t2 + .34)), prog(t, this.t2 + .2, this.t2 + .85), 92);

    // ── الكرت: أسود لامع بإطار كروم، يطلع من تحت ──
    const kc = eo(prog(t, this.t2 + .1, this.t2 + .65)); if (kc <= 0) return;
    const { x, y, w, h } = CARD, dy = (1 - kc) * 70;
    X.save(); X.globalAlpha = kc; X.translate(0, dy);
    X.save(); X.shadowColor = 'rgba(0,0,0,.7)'; X.shadowBlur = 50; X.shadowOffsetY = 20;
    g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1A1D24'); g.addColorStop(.5, '#08090C'); g.addColorStop(1, '#121419');
    X.beginPath(); X.roundRect(x, y, w, h, 30); X.fillStyle = g; X.fill(); X.restore();
    g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#F3F5F8'); g.addColorStop(.5, '#7E8794'); g.addColorStop(1, '#E3E7EC');
    X.lineWidth = 2.5; X.strokeStyle = g; X.beginPath(); X.roundRect(x + 1, y + 1, w - 2, h - 2, 29); X.stroke();
    X.save(); X.beginPath(); X.roundRect(x, y, w, h, 30); X.clip();                       // انعكاس مايل ثابت على الأسود
    g = X.createLinearGradient(x, y, x + w * .6, y + h); g.addColorStop(.35, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.07)'); g.addColorStop(.62, 'rgba(255,255,255,0)');
    X.fillStyle = g; X.fillRect(x, y, w, h); X.restore();
    // داخل الكرت: «● WHATSAPP · +974» والرقم كبير كروم
    const lab = OUT.wa + '   ' + OUT.cc, lf = { family: 'Cinzel', weight: 700, size: 30, ls: 8 }, lw = R.measure(X, lab, lf);
    X.beginPath(); X.arc(540 - lw / 2 - 18, y + 82, 9, 0, 7); X.fillStyle = '#25D366'; X.shadowColor = 'rgba(37,211,102,.8)'; X.shadowBlur = 14; X.fill(); X.shadowBlur = 0;
    R.txt(X, lab, 540 + 10, y + 92, { ...lf, color: C.gold, dir: 'ltr' });
    const kp = prog(t, this.tn - .12, this.tn + 1.05), ksh = prog(t, this.tn + 1.0, this.tn + 1.7);
    R.shineDraw(X, this.T.num, 540, y + 232, ksh, 1);

    // ── فيلم الحماية: يغطّي الكرت، زاويته فوق يمين ترتفع شوي، وعلى «الرقم» ينقشع وينطوي ويطير ──
    const fx = this.fx, fy = this.fy, fw = this.fw, fh = this.fh, L = Math.hypot(fw, fh);
    const ux = -fw / L, uy = fh / L, cx = fx + fw, cy = fy;                  // الزاوية واتجاه النزع (لتحت يسار)
    const tease = 46 * eo(prog(t, this.t2 + .7, this.t2 + 1.1));
    const s = tease + (L * 1.04 - tease) * cio(kp);
    const kf = 1 - qo(prog(t, this.tn + .85, this.tn + 1.25));              // الفيلم المنزوع يختفي بعد ما يخلص
    const half = (sgn) => {                                                   // نص المستوى: sgn=+1 الباقي، -1 المنزوع
      const px = cx + ux * s, py = cy + uy * s, vx = -uy, vy = ux, B = 3000;
      X.beginPath(); X.moveTo(px + vx * B, py + vy * B); X.lineTo(px - vx * B, py - vy * B);
      X.lineTo(px - vx * B + sgn * ux * B, py - vy * B + sgn * uy * B); X.lineTo(px + vx * B + sgn * ux * B, py + vy * B + sgn * uy * B); X.closePath();
    };
    const rect = () => { X.beginPath(); X.roundRect(fx, fy, fw, fh, 34); };
    if (s < L * 1.04) {                                                       // الجزء اللي باقي لاصق
      X.save(); rect(); X.clip(); half(1); X.clip();
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = `blur(${Math.round(9 * X.canvas.width / W)}px)`; X.drawImage(X.canvas, 0, 0); X.restore();   // الفيلم «فروستد»: اللي تحته مغبّش
      X.drawImage(this.film, fx, fy, fw, fh); X.restore();
    }
    if (s > 1 && kf > 0) {                                                    // الطيّة: انعكاس الجزء المنزوع حول خط الطي
      const k0 = s + (cx * ux + cy * uy), drift = qo(prog(t, this.tn + .7, this.tn + 1.25));
      X.save(); X.globalAlpha *= kf;
      X.translate(-drift * 120, drift * 180);
      X.transform(1 - 2 * ux * ux, -2 * ux * uy, -2 * ux * uy, 1 - 2 * uy * uy, 2 * k0 * ux, 2 * k0 * uy);
      rect(); X.clip(); half(-1); X.clip();
      X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 30; X.drawImage(this.back, fx, fy, fw, fh); X.restore();
      const px = cx + ux * s, py = cy + uy * s;                               // تظليل الانحناء: لمعة بيضا عند الطيّة وتغمق بعيد عنها
      g = X.createLinearGradient(px, py, px - ux * 160, py - uy * 160);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.08, 'rgba(255,255,255,.2)'); g.addColorStop(.5, 'rgba(150,160,178,.25)'); g.addColorStop(1, 'rgba(120,130,150,.05)');
      X.fillStyle = g; X.fillRect(fx - 400, fy - 400, fw + 800, fh + 800);
      X.restore();
    }
    X.restore();

    // ── «الرقم قدامك» تحت الكرت، والموقع والمدينة ──
    const kq = eo(prog(t, this.tn - .05, this.tn + .4));
    if (kq > 0) {
      X.save(); X.beginPath(); X.rect(0, 1360, W, 110); X.clip();
      R.txt(X, 'الرقم قدامك', 540, 1430 + (1 - kq) * 70, { family: 'Reem Kufi', weight: 700, size: 60, color: '#FFFFFF', shadow: { blur: 20, y: 4, color: 'rgba(0,0,0,.6)' } });
      X.restore();
    }
    const kw = eo(prog(t, this.tn + 1.0, this.tn + 1.45));
    if (kw > 0) R.txt(X, OUT.web, 540, 1560, { family: 'Archivo', weight: 600, size: 36, ls: 2, color: R.a(C.gold, .95), alpha: kw, dir: 'ltr', shadow: { blur: 16, y: 3, color: 'rgba(0,0,0,.5)' } });
    const kt = eo(prog(t, this.tn + 1.15, this.tn + 1.6));
    if (kt > 0) R.txt(X, OUT.city, 540, 1622, { family: 'Readex Pro', weight: 500, size: 34, color: '#FFFFFF', alpha: kt * .88 });
  }
});
