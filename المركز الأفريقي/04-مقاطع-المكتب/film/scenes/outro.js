/* l6 «زورونا في مكتبنا، أو تواصلوا معنا اليوم» — الختام (2026-12-20) فوق الواجهة المضيئة على شاشتهم (مكحّلة):
   الشعار بشارته والاسم والخدمات، بعدين الدعوة على خط قياس (نفس الكابشن)،
   وتحتها **لوحة نحاسية على باب المكتب** (إطار مشطوف وأربع براغي) والأرقام الثلاثة محفورة فيها، ولمعة تعبرها، وتحتها العنوان بدبوس.
   (الجديد هالمرة: بطاقة النهاية لوحة باب نحاسية — تكمّل باب البداية.)
   الأرقام والعنوان من facts.md (قرار المستخدم 2026-11-21): بلا إنستغرام ولا إيميل. */
const OUT = {
  ar1: 'المركز الأفريقي', ar2: 'للاستشارات الهندسية', en: 'AFRICAN CENTER FOR ENGINEERING CONSULTANCY',
  svc: 'تصميم  ·  إشراف  ·  استشارات', call1: 'زورونا في مكتبنا', call2: 'أو تواصلوا معنا اليوم',
  nums: ['7019 0099', '3110 3327', '4482 0523'], addr: 'الريان، شارع الشافي، مقابل بنك دخان، الدوحة',
};
const NUM_T = [2.55, 2.95, 3.35];                 // ثواني من بداية الختام (نفس OUT_NUM في mix.py)

MOTION.scene({
  id: 'outro',
  transition: {                                   // نفس انتقال الباب المنزلق
    dur: .74,
    type: (X, A, B, k) => {
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const s = A.width / R.W; X.scale(s, s);
      R.trans(X, k, () => X.drawImage(A, 0, 0, R.W, R.H), () => X.drawImage(B, 0, 0, R.W, R.H));
      X.restore();
    }
  },
  setup(ctx) {
    this.st = ctx.scene.start;
    this.t1 = ctx.wordTime('l6', 0).s;            // «زورونا»
    this.t2 = ctx.wordTime('l6', 3).s;            // «أو تواصلوا»
    this.bg = { t: this.st - .5, vid: 'outbg', f0: [.5, .5, 1.0] };
    R.foot([this.bg], this.st - .5, ctx.scene.end + .2);
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, sio, cio, W, H } = R, st = this.st;
    R.fdraw(X, this.bg, t, [.5, .5, 1.04 + .05 * sio(prog(t, st - .4, ctx.scene.end))]);
    X.fillStyle = R.a(C.deep, .72); X.fillRect(0, 0, W, H);
    let g = X.createRadialGradient(540, 760, 120, 540, 900, 1250); g.addColorStop(0, R.a(C.navy, 0)); g.addColorStop(1, R.a(C.deep, .6));
    X.fillStyle = g; X.fillRect(0, 0, W, H);

    const up = (str, x, y, k, o) => {               // سطر ينكشف من تحت خطه
      if (k <= 0) return; X.save(); X.beginPath(); X.rect(0, y - o.size * 1.3, W, o.size * 1.85); X.clip();
      R.txt(X, str, x, y + (1 - k) * o.size * 1.15, { align: 'center', shadow: { blur: 20, y: 4, color: 'rgba(0,0,0,.5)' }, ...o }); X.restore();
    };

    // ── الشارة: تكبر بهدوء، وإطارها الذهبي ينرسم دوري ──
    const kb = eo(prog(t, st + .12, st + .75)), BX = 540, BY = 330, BR = 108;
    if (kb > 0) {
      const r = BR * (.82 + .18 * kb);
      X.save(); X.globalAlpha = kb;
      X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 30; X.shadowOffsetY = 8;
      X.beginPath(); X.arc(BX, BY, r, 0, 7); X.fillStyle = C.navy; X.fill(); X.restore();
      X.save(); X.beginPath(); X.arc(BX, BY, r - 5, 0, 7); X.clip(); X.drawImage(R.logo, BX - r * 1.06, BY - r * 1.06, r * 2.12, r * 2.12); X.restore();
      const kr = cio(prog(t, st + .2, st + 1.0));
      X.lineWidth = 6; X.strokeStyle = C.gold; X.beginPath(); X.arc(BX, BY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * kr); X.stroke();
      X.restore();
    }
    // ── الاسم والخدمات ──
    up(OUT.ar1, 540, 560, eo(prog(t, st + .42, st + .9)), { family: R.AR, weight: 700, size: 84, color: '#fff' });
    up(OUT.ar2, 540, 644, eo(prog(t, st + .55, st + 1.03)), { family: R.AR, weight: 600, size: 54, color: C.goldL });
    const ke = sio(prog(t, st + .8, st + 1.3));
    if (ke > 0) R.txt(X, OUT.en, 540, 698, { family: R.EN, weight: 600, size: 22, ls: 3.2, color: R.a('#DCE6F2', .82), alpha: ke, dir: 'ltr' });
    up(OUT.svc, 540, 772, eo(prog(t, st + 1.0, st + 1.45)), { family: R.AR, weight: 500, size: 38, color: '#fff' });

    // ── الدعوة بالصوت: «زورونا في مكتبنا» ثم «أو تواصلوا معنا اليوم»، وتحتها خط قياس ──
    up(OUT.call1, 540, 900, eo(prog(t, this.t1 - .1, this.t1 + .35)), { family: R.AR, weight: 700, size: 64, color: '#fff' });
    up(OUT.call2, 540, 984, eo(prog(t, this.t2 - .1, this.t2 + .35)), { family: R.AR, weight: 700, size: 56, color: C.goldL });
    const kd = eo(prog(t, this.t2 + .05, this.t2 + .6));
    if (kd > 0) R.dimLine(X, 200, 880, 1036, kd, null, 0, 1);

    // ── اللوحة النحاسية: تطلع من تحت، إطار مشطوف وأربع براغي، والأرقام محفورة ──
    const PL = 170, PR = 910, PT = 1100, PB = 1530, kp = eo(prog(t, st + 1.75, st + 2.45));
    if (kp > 0) {
      const oy = (1 - kp) * 90;
      X.save(); X.globalAlpha = kp; X.translate(0, oy);
      X.save(); X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 40; X.shadowOffsetY = 14;
      g = X.createLinearGradient(PL, PT, PR, PB); g.addColorStop(0, '#8C6423'); g.addColorStop(.5, '#B88A3E'); g.addColorStop(1, '#7A5519');
      X.fillStyle = g; X.beginPath(); X.roundRect(PL, PT, PR - PL, PB - PT, 18); X.fill(); X.restore();
      g = X.createLinearGradient(PL, PT, PL + 120, PB); g.addColorStop(0, '#E9C77E'); g.addColorStop(.45, '#D4A853'); g.addColorStop(1, '#B9893A');   // الوجه
      X.fillStyle = g; X.beginPath(); X.roundRect(PL + 16, PT + 16, PR - PL - 32, PB - PT - 32, 10); X.fill();
      X.strokeStyle = 'rgba(90,60,15,.55)'; X.lineWidth = 2.5; X.beginPath(); X.roundRect(PL + 40, PT + 40, PR - PL - 80, PB - PT - 80, 6); X.stroke();
      X.strokeStyle = 'rgba(255,240,200,.45)'; X.lineWidth = 1.5; X.beginPath(); X.roundRect(PL + 43, PT + 43, PR - PL - 86, PB - PT - 86, 5); X.stroke();
      for (const [sx, sy] of [[PL + 30, PT + 30], [PR - 30, PT + 30], [PL + 30, PB - 30], [PR - 30, PB - 30]]) {   // البراغي
        const sg = X.createRadialGradient(sx - 3, sy - 3, 1, sx, sy, 10); sg.addColorStop(0, '#FFF0C8'); sg.addColorStop(1, '#8C6423');
        X.fillStyle = sg; X.beginPath(); X.arc(sx, sy, 9, 0, 7); X.fill();
        X.strokeStyle = 'rgba(70,45,10,.8)'; X.lineWidth = 2; X.beginPath(); X.moveTo(sx - 5, sy + 3); X.lineTo(sx + 5, sy - 3); X.stroke();
      }
      const RH = (PB - PT - 80) / 3;
      for (let i = 1; i < 3; i++) {                                        // فواصل محفورة بين الأرقام
        const y = PT + 40 + RH * i; X.strokeStyle = 'rgba(90,60,15,.45)'; X.lineWidth = 2; X.beginPath(); X.moveTo(PL + 120, y); X.lineTo(PR - 120, y); X.stroke();
        X.strokeStyle = 'rgba(255,240,200,.4)'; X.lineWidth = 1; X.beginPath(); X.moveTo(PL + 120, y + 2); X.lineTo(PR - 120, y + 2); X.stroke();
      }
      OUT.nums.forEach((n, i) => {                                         // رقم محفور: ضوء تحت + كحلي فوق
        const k = eo(prog(t, st + NUM_T[i] - .08, st + NUM_T[i] + .36)); if (k <= 0) return;
        const cy = PT + 40 + RH * i + RH / 2 + 26;
        X.save(); X.beginPath(); X.rect(PL + 50, cy - 80, PR - PL - 100, 110); X.clip();
        const yy = cy + (1 - k) * 60;
        R.txt(X, n, 540, yy + 2, { family: R.NUM, weight: 700, size: 76, ls: 3, color: 'rgba(255,244,214,.55)', dir: 'ltr' });
        R.txt(X, n, 540, yy, { family: R.NUM, weight: 700, size: 76, ls: 3, color: C.ink, dir: 'ltr' });
        X.restore();
      });
      const ks = prog(t, st + 4.3, st + 5.2);                              // لمعة تعبر اللوحة مرة
      if (ks > 0 && ks < 1) {
        X.save(); X.beginPath(); X.roundRect(PL + 16, PT + 16, PR - PL - 32, PB - PT - 32, 10); X.clip();
        const sx = PL - 200 + ks * (PR - PL + 400);
        const sg = X.createLinearGradient(sx - 110, PT, sx + 110, PB); sg.addColorStop(0, 'rgba(255,250,230,0)'); sg.addColorStop(.5, 'rgba(255,250,230,.5)'); sg.addColorStop(1, 'rgba(255,250,230,0)');
        X.fillStyle = sg; X.fillRect(PL, PT, PR - PL, PB - PT); X.restore();
      }
      X.restore();
    }
    // ── العنوان: دبوس ذهبي ينزل والسطر يطلع ──
    const ka = eo(prog(t, st + 3.85, st + 4.3));
    if (ka > 0) {
      const aw = R.measure(X, OUT.addr, { family: R.AR, weight: 500, size: 36 }), ax = 540 + 26, py = 1640;
      up(OUT.addr, ax, py, ka, { family: R.AR, weight: 500, size: 36, color: '#fff' });
      const px = ax + aw / 2 + 26, pin = py - 14 - (1 - ka) * 30;
      X.save(); X.globalAlpha = ka; X.fillStyle = C.gold;
      X.beginPath(); X.arc(px, pin - 8, 13, Math.PI * .85, Math.PI * .15); X.lineTo(px, pin + 16); X.closePath(); X.fill();
      X.fillStyle = C.deep; X.beginPath(); X.arc(px, pin - 8, 5, 0, 7); X.fill(); X.restore();
    }
  }
});
