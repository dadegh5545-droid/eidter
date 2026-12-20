/* l5 «ون كيو، قريبًا.» — الختام: يدخل بفتحة دائرية (قزحية) من مركز الشعار.
   القرص الكريمي بالمونوغرام، وحوله «حلقة الإطلاق» الذهبية تتعبّى من أول الختام لين كلمة «قريبًا» وتكتمل عليها وتنبض؛
   شعار OneQ ينكشف على «ون كيو»، وتحته «منصة الخدمات الأولى في قطر» (من موقعهم)، و«Coming soon» و«قريبًا» كبيرة،
   ولمعة تعبر «قريبًا» على ضربة الموسيقى الأخيرة، وoneq.qa. */
MOTION.scene({
  id: 'outro',
  transition: {
    dur: .55,
    type: (X, A, B, k) => {
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const s = A.width / R.W;
      X.drawImage(A, 0, 0);
      const e = R.cio(k), r = 1500 * e * s, cx = 540 * s, cy = 640 * s;
      X.save(); X.beginPath(); X.arc(cx, cy, Math.max(.1, r), 0, 7); X.clip(); X.drawImage(B, 0, 0); X.restore();
      if (k < 1) { X.strokeStyle = `rgba(224,168,103,${.9 * (1 - k)})`; X.lineWidth = 5 * s; X.shadowColor = 'rgba(224,168,103,.8)'; X.shadowBlur = 24 * s; X.beginPath(); X.arc(cx, cy, Math.max(.1, r), 0, 7); X.stroke(); }
      X.restore();
    }
  },
  setup(ctx) {
    this.st = ctx.scene.start; this.en = ctx.scene.end;
    const w = i => ctx.wordTime('l5', i).s;
    this.t1 = w(0); this.t2 = w(1); this.tQ = w(2);
    this.hit = (R.tHit ?? (ctx.wordTime('l2', 0).s - .04)) + 12;          // ضربة الموسيقى الثالثة (كل 6 ث)
    // «قريبًا» على كانفس جانبي عشان اللمعة
    const size = 196, f = { family: 'El Messiri', weight: 700, size };
    const m = document.createElement('canvas').getContext('2d'), tw = Math.ceil(R.measure(m, 'قريبًا', f)) + 120, th = Math.ceil(size * 1.9);
    const c = document.createElement('canvas'); c.width = tw; c.height = th; const Q = c.getContext('2d'), base = Math.round(th * .68);
    R.txt(Q, 'قريبًا', tw / 2, base, { ...f, color: R.C.cream });
    this.Q = { c, w: tw, h: th, base, size };
    this.sh = document.createElement('canvas'); this.sh.width = tw; this.sh.height = th;
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, qo, sio, cio, lerp, W } = R, st = this.st;
    R.bg(X, t, 600);
    const z = 1 + .03 * sio(prog(t, st, this.en));
    X.save(); X.translate(540, 900); X.scale(z, z); X.translate(-540, -900);

    const CX = 540, CY = 560;
    const rk = sio(prog(t, st + .05, this.tQ));                  // حلقة الإطلاق
    const done = prog(t, this.tQ, this.tQ + .9);
    R.ring(X, CX, CY, 206, rk, { lw: 8, glow: 18 + 30 * (done > 0 ? Math.pow(1 - done, 2) : 0), head: rk < 1 });
    if (done > 0 && done < 1) { X.save(); X.globalAlpha = .8 * (1 - done); X.strokeStyle = C.goldL; X.lineWidth = 4; X.beginPath(); X.arc(CX, CY, 206 + 220 * qo(done), 0, 7); X.stroke(); X.restore(); }
    R.disc(X, CX, CY, 172, 1, 1, 1);

    // شعار OneQ ينكشف من اليسار لليمين على «ون كيو»
    const wk = eo(prog(t, this.t1 - .06, this.t1 + .6)), wd = 470, ht = wd * 237 / 732, wx = 540 - wd / 2, wy = 880 - ht / 2;
    if (wk > 0) { X.save(); X.beginPath(); X.rect(wx - 20, wy - 30, (wd + 40) * wk, ht + 60); X.clip(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 22; X.shadowOffsetY = 6; X.drawImage(R.word, wx, wy, wd, ht); X.restore(); }
    const tg = eo(prog(t, this.t2 + .05, this.t2 + .6));
    if (tg > 0) R.txt(X, 'منصة الخدمات الأولى في قطر', 540, 1032 + 24 * (1 - tg), { size: 48, weight: 600, color: C.mut, alpha: tg });

    // «Coming soon» + «قريبًا»
    const kk = eo(prog(t, this.tQ - .3, this.tQ + .3));
    if (kk > 0) {
      const f = { family: 'Playfair', italic: true, weight: 600, size: 46, ls: 1 }, kw = R.measure(X, 'Coming soon', f), ky = 1236;
      R.txt(X, 'Coming soon', 540, ky, { ...f, color: C.gold, alpha: kk, dir: 'ltr', shadow: { blur: 14, y: 3, color: 'rgba(0,0,0,.45)' } });
      const rl = 90 * kk; X.save(); X.globalAlpha *= kk; X.strokeStyle = 'rgba(246,238,232,.6)'; X.lineWidth = 2;
      X.beginPath(); X.moveTo(540 - kw / 2 - 30, ky - 14); X.lineTo(540 - kw / 2 - 30 - rl, ky - 14); X.moveTo(540 + kw / 2 + 30, ky - 14); X.lineTo(540 + kw / 2 + 30 + rl, ky - 14); X.stroke(); X.restore();
    }
    const qk = eo(prog(t, this.tQ - .06, this.tQ + .5));
    if (qk > 0) {
      const Q = this.Q, y = 1452, oy = (1 - qk) * Q.size * .8;
      X.save(); X.beginPath(); X.rect(0, y - Q.size * 1.2, W, Q.size * 1.62); X.clip();
      X.save(); X.globalAlpha *= .35 + .65 * qk; X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 30; X.shadowOffsetY = 8; X.drawImage(Q.c, 540 - Q.w / 2, y + oy - Q.base); X.restore();
      const sk = prog(t, this.hit - .25, this.hit + .55);           // لمعة على الضربة الأخيرة
      if (sk > 0 && sk < 1) {
        const S = this.sh.getContext('2d'); S.setTransform(1, 0, 0, 1, 0, 0); S.globalCompositeOperation = 'source-over'; S.clearRect(0, 0, Q.w, Q.h);
        S.drawImage(Q.c, 0, 0); S.globalCompositeOperation = 'source-in';
        const sx = -120 + sio(sk) * (Q.w + 240), g = S.createLinearGradient(sx - 80, 0, sx + 80, 0);
        g.addColorStop(0, 'rgba(224,168,103,0)'); g.addColorStop(.5, 'rgba(255,214,160,1)'); g.addColorStop(1, 'rgba(224,168,103,0)');
        S.setTransform(1, 0, -.3, 1, Q.h * .15, 0); S.fillStyle = g; S.fillRect(-Q.h, 0, Q.w + Q.h * 2, Q.h); S.setTransform(1, 0, 0, 1, 0, 0); S.globalCompositeOperation = 'source-over';
        X.save(); X.globalAlpha *= .85; X.drawImage(this.sh, 540 - Q.w / 2, y + oy - Q.base); X.restore();
      }
      X.restore();
    }
    const uk = eo(prog(t, this.tQ + .5, this.tQ + 1.1));
    if (uk > 0) R.txt(X, 'oneq.qa', 540, 1650 + 18 * (1 - uk), { family: 'PlayfairR', weight: 600, size: 44, ls: 5, color: C.cream, alpha: uk * .92, dir: 'ltr' });
    X.restore();
  }
});
