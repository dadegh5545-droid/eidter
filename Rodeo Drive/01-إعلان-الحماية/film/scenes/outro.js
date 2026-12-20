/* l7 «احجز موعدك على الواتساب» — الختام (2026-12-20) فوق التشالنجر الأسود بالمعرض (مسوّد):
   شعار RD بشارته والاسم والخدمات، بعدين «احجز موعدك على الواتساب» على خط قياس (نفس الكابشن)،
   وتحته **لوحة سيارة قطرية** تنقلب وتركب، ورقم الواتساب ينكتب عليها رقم رقم، وإطارها مكتوب عليه شعارهم «STAY SAFE WITH US»
   (نفس إطارات اللوحات اللي يركّبونها بلقطاتهم). (الجديد هالمرة: بطاقة النهاية لوحة سيارة.)
   كل النصوص من facts.md: رقم الحجز من النبذة، والموقع من منشور بورش كايين. */
const OUT = {
  ar: 'روديو درايف', en: 'RODEO DRIVE',
  svc: 'حماية الطلاء · تغيير اللون · تظليل · سيراميك · تلميع', call: 'احجز موعدك على الواتساب',
  num: '3320 2409', web: 'www.rodeodrive.qa', city: 'الدوحة، قطر', frame: 'STAY SAFE WITH US',
};
const PLATE_T = 1.5;                               // ثواني من بداية الختام: اللوحة تبدأ تنقلب (نفس PLATE_T في mix.py)

MOTION.scene({
  id: 'outro',
  transition: {                                   // نفس انتقال «مسحة الفيلم» بين الفيلم والختام
    dur: .74,
    type: (X, A, B, k) => {
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const s = A.width / R.W; X.scale(s, s);
      R.trans(X, k, () => X.drawImage(A, 0, 0, R.W, R.H), () => X.drawImage(B, 0, 0, R.W, R.H));
      X.restore();
    }
  },
  setup(ctx) {
    this.st = ctx.scene.start;
    this.tc = ctx.wordTime('l7', 0).s;            // بداية «احجز»
    this.bg = { t: this.st - .5, vid: 'outro', f0: [.5, .55, 1.0] };
    R.foot([this.bg], this.st - .5, ctx.scene.end + .2);
    const X = document.createElement('canvas').getContext('2d');
    this.svcSize = 38; while (this.svcSize > 28 && R.measure(X, OUT.svc, { family: R.AR, weight: 500, size: this.svcSize }) > 960) this.svcSize -= 1;
    // اللوحة تنرسم مرة على كانفس جانبي (بدون الرقم) — الرقم ينكتب فوقها وقت التشغيل
    const PW = 820, PH = 236, c = document.createElement('canvas'); c.width = PW * 2; c.height = PH * 2;
    const P = c.getContext('2d'); P.scale(2, 2);
    const rr = (x, y, w, h, r) => { P.beginPath(); P.roundRect(x, y, w, h, r); };
    let g = P.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#2A2E36'); g.addColorStop(.5, '#0E1014'); g.addColorStop(1, '#1D2026');
    rr(0, 0, PW, PH, 26); P.fillStyle = g; P.fill();                                   // الإطار (أسود كروم)
    P.lineWidth = 2; P.strokeStyle = 'rgba(220,226,235,.55)'; rr(1, 1, PW - 2, PH - 2, 25); P.stroke();
    const ix = 22, iy = 18, iw = PW - 44, ih = 160;
    g = P.createLinearGradient(0, iy, 0, iy + ih); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#E9ECF0');
    rr(ix, iy, iw, ih, 12); P.fillStyle = g; P.fill();                                 // اللوحة البيضا
    P.save(); rr(ix, iy, iw, ih, 12); P.clip();
    P.fillStyle = '#8A1538'; P.fillRect(ix, iy, 170, ih);                              // شريط قطر العنابي بتسنينة
    P.fillStyle = '#FFFFFF';
    for (let i = 0; i < 9; i++) { const y0 = iy + i * ih / 9; P.beginPath(); P.moveTo(ix + 170, y0); P.lineTo(ix + 184, y0 + ih / 18); P.lineTo(ix + 170, y0 + ih / 9); P.closePath(); P.fill(); }
    P.restore();
    P.lineWidth = 3; P.strokeStyle = '#111'; rr(ix + 6, iy + 6, iw - 12, ih - 12, 8); P.stroke();
    P.fillStyle = '#fff'; P.textAlign = 'center'; P.direction = 'rtl';
    P.font = '700 50px "Readex Pro"'; P.fillText('قطر', ix + 85, iy + 76);
    P.direction = 'ltr'; P.font = '700 25px "Archivo"'; try { P.letterSpacing = '4px'; } catch (e) { }
    P.fillText('QATAR', ix + 87, iy + 120);
    P.font = '600 17px "Archivo"'; try { P.letterSpacing = '6px'; } catch (e) { }
    P.fillStyle = 'rgba(225,230,238,.92)'; P.fillText(OUT.frame, PW / 2, PH - 16);
    for (const sx of [ix + 228, ix + iw - 30]) {                                         // براغي
      const sg = P.createRadialGradient(sx - 2, iy + 26, 1, sx, iy + 28, 9); sg.addColorStop(0, '#fff'); sg.addColorStop(1, '#8E96A3');
      P.beginPath(); P.arc(sx, iy + 28, 8, 0, 7); P.fillStyle = sg; P.fill();
    }
    this.numSize = 104; while (this.numSize > 60 && [...OUT.num].reduce((p, ch) => p + R.measure(X, ch, { family: R.NUM, weight: 800, size: this.numSize }) + 4, -4) > 520) this.numSize -= 2;
    this.plate = c; this.PW = PW; this.PH = PH; this.numX = ix + 170 + (iw - 170) / 2 + 8; this.numY = iy + ih / 2 + 38;
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, sio, cio, W, H } = R, st = this.st;
    R.fdraw(X, this.bg, t, [.5, .55, 1.0 + .05 * sio(prog(t, st - .4, ctx.scene.end))]);
    X.fillStyle = R.a(C.deep, .64); X.fillRect(0, 0, W, H);
    let g = X.createLinearGradient(0, 900, 0, H); g.addColorStop(0, R.a(C.deep, 0)); g.addColorStop(1, R.a(C.deep, .6));
    X.fillStyle = g; X.fillRect(0, 900, W, H - 900);

    const up = (str, x, y, k, o) => {               // سطر ينكشف من تحت خطه
      if (k <= 0) return; X.save(); X.beginPath(); X.rect(0, y - o.size * 1.3, W, o.size * 1.85); X.clip();
      R.txt(X, str, x, y + (1 - k) * o.size * 1.15, { align: 'center', shadow: { blur: 20, y: 4, color: 'rgba(0,0,0,.55)' }, ...o }); X.restore();
    };

    // ── الشارة: تكبر بهدوء، وحلقة كروم تنرسم حولها، ولمعة تعبرها مرة ──
    const kb = eo(prog(t, st + .12, st + .75)), BX = 540, BY = 400, BR = 112;
    if (kb > 0) {
      const r = BR * (.84 + .16 * kb);
      X.save(); X.globalAlpha = kb; R.badge(X, BX, BY, r);
      const ks = prog(t, st + 4.3, st + 5.1);
      if (ks > 0 && ks < 1) {
        X.save(); X.beginPath(); X.arc(BX, BY, r, 0, 7); X.clip();
        const sx = BX - r * 1.6 + ks * r * 3.2, sg = X.createLinearGradient(sx - 60, 0, sx + 60, 0);
        sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.32)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
        X.fillStyle = sg; X.fillRect(BX - r, BY - r, r * 2, r * 2); X.restore();
      }
      const kr = cio(prog(t, st + .2, st + 1.0));
      X.lineWidth = 4; X.strokeStyle = C.gold; X.shadowColor = R.a(C.blue, .8); X.shadowBlur = 16;
      X.beginPath(); X.arc(BX, BY, r + 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * kr); X.stroke();
      X.restore();
    }
    // ── الاسم والخدمات ──
    up(OUT.ar, 540, 650, eo(prog(t, st + .4, st + .88)), { family: R.AR, weight: 700, size: 92, color: '#fff' });
    const ke = sio(prog(t, st + .6, st + 1.1));
    if (ke > 0) R.txt(X, OUT.en, 540, 718, { family: R.EN, weight: 600, size: 28, ls: 12, color: R.a(C.gold, .9), alpha: ke, dir: 'ltr' });
    up(OUT.svc, 540, 796, eo(prog(t, st + .8, st + 1.25)), { family: R.AR, weight: 500, size: this.svcSize, color: R.a('#FFFFFF', .92) });

    // ── «احجز موعدك على الواتساب» على خط قياس (نفس الكابشن) ──
    const tc = this.tc;
    up(OUT.call, 540, 985, eo(prog(t, tc - .1, tc + .35)), { family: R.AR, weight: 700, size: 64, color: '#fff' });
    const kd = eo(prog(t, tc + .05, tc + .6));
    if (kd > 0) R.dimLine(X, 170, 910, 1044, kd, null, 0, 1);

    // ── اللوحة: تنقلب من نايمة لواقفة (حول محورها الأفقي) وتركب بهدوء، والرقم ينكتب عليها رقم رقم ──
    const t0 = st + PLATE_T, kp = cio(prog(t, t0, t0 + .62));
    if (kp > 0) {
      const PX = 540, PY = 1250, sc = .96 + .04 * kp, th = (1 - kp) * Math.PI * .46;
      const cy = Math.cos(th), pw = this.PW * sc, ph = this.PH * sc;
      X.save(); X.globalAlpha = Math.min(1, kp * 1.6);
      X.translate(PX, PY + (1 - kp) * 60);
      X.save(); X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 40 * kp; X.shadowOffsetY = 18 * kp;
      // منظور بسيط: الحافة البعيدة أضيق شوي وقت الانقلاب (شرائح أفقية)
      const N = 24, sh = this.plate.height / N;
      for (let i = 0; i < N; i++) {
        const v = i / N, wsc = 1 - (1 - v) * .12 * Math.sin(th);
        X.drawImage(this.plate, 0, i * sh, this.plate.width, sh + 1, -pw * wsc / 2, (-ph / 2 + v * ph) * cy, pw * wsc, (ph / N) * cy + 1);
      }
      X.restore();
      // الرقم: كل خانة تطلع من تحت داخل اللوحة
      if (kp >= 1) {
        const nx = (this.numX - this.PW / 2) * sc, ny = (this.numY - this.PH / 2) * sc, f = { family: R.NUM, weight: 800, size: this.numSize * sc, ls: 0 };
        const adv = [...OUT.num].map(ch => R.measure(X, ch, f) + 4 * sc), tot = adv.reduce((p, q) => p + q, 0) - 4 * sc; let x = nx - tot / 2;
        X.save(); X.beginPath(); X.rect(-pw / 2 + 200 * sc, -ph / 2 + 24 * sc, pw - 240 * sc, 150 * sc); X.clip();
        [...OUT.num].forEach((ch, i) => {
          const cw = adv[i] - 4 * sc, k = eo(prog(t, t0 + .5 + i * .055, t0 + .82 + i * .055));
          if (k > 0 && ch !== ' ') R.txt(X, ch, x + cw / 2, ny + (1 - k) * 120 * sc, { ...f, color: '#0B0D11', dir: 'ltr', align: 'center' });
          x += adv[i];
        });
        X.restore();
        const kl = prog(t, t0 + 1.6, t0 + 2.3);                                       // لمعة كروم تعبر اللوحة مرة
        if (kl > 0 && kl < 1) {
          X.save(); X.beginPath(); X.roundRect(-pw / 2, -ph / 2, pw, ph, 26 * sc); X.clip();
          const sx = -pw / 2 - 200 + kl * (pw + 400), sg = X.createLinearGradient(sx - 90, 0, sx + 90, 0);
          sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.38)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
          X.transform(1, 0, -.35, 1, 0, 0); X.fillStyle = sg; X.fillRect(-pw, -ph, pw * 2, ph * 2); X.restore();
        }
      }
      X.restore();
    }
    // ── الموقع والمدينة ──
    const kw = eo(prog(t, t0 + 1.0, t0 + 1.45));
    if (kw > 0) R.txt(X, OUT.web, 540, 1452, { family: R.EN, weight: 600, size: 36, ls: 2, color: R.a(C.gold, .95), alpha: kw, dir: 'ltr', shadow: { blur: 16, y: 3, color: 'rgba(0,0,0,.5)' } });
    up(OUT.city, 540, 1516, eo(prog(t, t0 + 1.15, t0 + 1.6)), { family: R.AR, weight: 500, size: 34, color: R.a('#FFFFFF', .88) });
  }
});
