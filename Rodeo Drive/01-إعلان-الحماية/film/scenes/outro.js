/* l8 «تواصل معنا اليوم» — الختام (2026-12-19) فوق بيت ومسبح (مكحّل):
   الشعار بشارته والاسم والخدمات، بعدين «تواصل معنا اليوم» على خط قياس (نفس الكابشن)،
   وتحته **مخطط بيت** ينرسم بخطوط ذهبية (جدار خارجي مزدوج، جدارين داخل، وأبواب تنفتح) — بكل غرفة رقم من الأرقام الثلاثة،
   وتحت المخطط العنوان. (الجديد هالمرة: بطاقة النهاية مخطط هندسي.)
   الأرقام والعنوان من facts.md (قرار المستخدم 2026-11-21): بلا إنستغرام ولا إيميل. */
const OUT = {
  ar1: 'المركز الأفريقي', ar2: 'للاستشارات الهندسية', en: 'AFRICAN CENTER FOR ENGINEERING CONSULTANCY',
  svc: 'تصميم  ·  إشراف  ·  استشارات', call: 'تواصل معنا اليوم',
  nums: ['7019 0099', '3110 3327', '4482 0523'], addr: 'الريان، شارع الشافي، مقابل بنك دخان، الدوحة',
};
const NUM_T = [2.55, 2.95, 3.35];                 // ثواني من بداية الختام (نفس OUT_NUM في mix.py)

MOTION.scene({
  id: 'outro',
  transition: {                                   // نفس انتقال الفرجار بين الفيلم والختام
    dur: .74,
    type: (X, A, B, k) => {
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const s = A.width / R.W; X.scale(s, s);
      R.trans(X, k, () => X.drawImage(A, 0, 0, R.W, R.H), () => X.drawImage(B, 0, 0, R.W, R.H));
      X.restore();
    }
  },
  setup(ctx) {
    this.st = ctx.scene.start;
    this.tc = ctx.wordTime('l8', 0).s;            // بداية «تواصل»
    this.bg = { t: this.st - .5, vid: 'pool', f0: [.5, .55, 1.0] };
    R.foot([this.bg], this.st - .5, ctx.scene.end + .2);
    const X = document.createElement('canvas').getContext('2d');
    this.callW = R.measure(X, OUT.call, { family: R.AR, weight: 700, size: 66 });
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, qo, sio, cio, W, H } = R, st = this.st;
    R.fdraw(X, this.bg, t, [.5, .55, 1.0 + .05 * sio(prog(t, st - .4, ctx.scene.end))]);
    X.fillStyle = R.a(C.deep, .66); X.fillRect(0, 0, W, H);
    let g = X.createLinearGradient(0, 900, 0, H); g.addColorStop(0, R.a(C.deep, 0)); g.addColorStop(1, R.a(C.deep, .55));
    X.fillStyle = g; X.fillRect(0, 900, W, H - 900);

    const up = (str, x, y, k, o) => {               // سطر ينكشف من تحت خطه
      if (k <= 0) return; X.save(); X.beginPath(); X.rect(0, y - o.size * 1.3, W, o.size * 1.85); X.clip();
      R.txt(X, str, x, y + (1 - k) * o.size * 1.15, { align: 'center', shadow: { blur: 20, y: 4, color: 'rgba(0,0,0,.5)' }, ...o }); X.restore();
    };

    // ── الشارة: تكبر بهدوء، وإطارها الذهبي ينرسم دوري مثل الفرجار ──
    const kb = eo(prog(t, st + .12, st + .75)), BX = 540, BY = 380, BR = 116;
    if (kb > 0) {
      const r = BR * (.82 + .18 * kb);
      X.save(); X.globalAlpha = kb;
      X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 30; X.shadowOffsetY = 8;
      X.beginPath(); X.arc(BX, BY, r, 0, 7); X.fillStyle = C.navy; X.fill(); X.restore();
      X.save(); X.beginPath(); X.arc(BX, BY, r - 5, 0, 7); X.clip(); X.drawImage(R.logo, BX - r * 1.06, BY - r * 1.06, r * 2.12, r * 2.12);
      const ks = prog(t, st + 4.4, st + 5.3);                                  // لمعة تعبر الشعار مرة
      if (ks > 0 && ks < 1) { const sx = BX - r * 1.6 + ks * r * 3.2, sg = X.createLinearGradient(sx - 60, 0, sx + 60, 0);
        sg.addColorStop(0, 'rgba(255,240,200,0)'); sg.addColorStop(.5, 'rgba(255,240,200,.35)'); sg.addColorStop(1, 'rgba(255,240,200,0)');
        X.fillStyle = sg; X.fillRect(BX - r, BY - r, r * 2, r * 2); }
      X.restore();
      const kr = cio(prog(t, st + .2, st + 1.0));
      X.lineWidth = 6; X.strokeStyle = C.gold; X.beginPath(); X.arc(BX, BY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * kr); X.stroke();
      X.restore();
    }
    // ── الاسم والخدمات ──
    up(OUT.ar1, 540, 620, eo(prog(t, st + .42, st + .9)), { family: R.AR, weight: 700, size: 86, color: '#fff' });
    up(OUT.ar2, 540, 708, eo(prog(t, st + .55, st + 1.03)), { family: R.AR, weight: 600, size: 56, color: C.goldL });
    const ke = sio(prog(t, st + .8, st + 1.3));
    if (ke > 0) R.txt(X, OUT.en, 540, 764, { family: R.EN, weight: 600, size: 23, ls: 3.2, color: R.a('#DCE6F2', .82), alpha: ke, dir: 'ltr' });
    up(OUT.svc, 540, 842, eo(prog(t, st + 1.0, st + 1.45)), { family: R.AR, weight: 500, size: 40, color: '#fff' });

    // ── «تواصل معنا اليوم» على خط قياس (نفس الكابشن) ──
    const tc = this.tc;
    up(OUT.call, 540, 990, eo(prog(t, tc - .1, tc + .35)), { family: R.AR, weight: 700, size: 66, color: '#fff' });
    const PL = 190, PR = 890, kd = eo(prog(t, tc + .05, tc + .6));
    if (kd > 0) R.dimLine(X, PL, PR, 1048, kd, null, 0, 1);

    // ── مخطط البيت: جدار خارجي مزدوج ينرسم حول المحيط، جدارين داخل، وأبواب تنفتح ──
    const PT = 1110, PB = 1530, RH = (PB - PT) / 3;
    const kw = cio(prog(t, st + 1.55, st + 2.35)), ki = cio(prog(t, st + 2.0, st + 2.5)), kdr = eo(prog(t, st + 2.3, st + 2.9));
    const rect = (x0, y0, x1, y1, k) => {             // مستطيل ينرسم من فوق يمين عكس عقارب الساعة بنسبة k
      const P = [[x1, y0], [x0, y0], [x0, y1], [x1, y1], [x1, y0]], segs = [];
      let tot = 0; for (let i = 0; i < 4; i++) { const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); segs.push(l); tot += l; }
      let left = tot * k; X.beginPath(); X.moveTo(P[0][0], P[0][1]);
      for (let i = 0; i < 4 && left > 0; i++) { const f = Math.min(1, left / segs[i]); X.lineTo(P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f); left -= segs[i]; }
      X.stroke();
    };
    if (kw > 0) {
      X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 10;
      X.fillStyle = R.a(C.navy, .55 * sio(prog(t, st + 1.9, st + 2.6))); X.fillRect(PL, PT, PR - PL, PB - PT);
      X.strokeStyle = C.gold; X.lineWidth = 5; rect(PL, PT, PR, PB, kw);
      X.lineWidth = 1.6; X.strokeStyle = R.a(C.goldL, .8); rect(PL + 11, PT + 11, PR - 11, PB - 11, kw);
      X.restore();
    }
    const DX0 = PR - 150, DW = 96;                    // فتحة الباب بكل جدار داخلي (يمين)
    for (let r = 1; r <= 2; r++) {
      if (ki <= 0) break;
      const y = PT + r * RH, xe = PL + (PR - PL) * ki;
      X.save(); X.strokeStyle = C.gold; X.lineWidth = 3;
      X.beginPath(); X.moveTo(PL, y); X.lineTo(Math.min(xe, DX0), y); if (xe > DX0 + DW) { X.moveTo(DX0 + DW, y); X.lineTo(xe, y); } X.stroke();
      if (kdr > 0) {                                  // الباب: ضلفة تنفتح وقوس رفيع يرسم مسارها
        const ang = -Math.PI / 2 * kdr;
        X.lineWidth = 2.5; X.beginPath(); X.moveTo(DX0, y); X.lineTo(DX0 + Math.cos(ang) * DW, y + Math.sin(ang) * DW); X.stroke();
        X.lineWidth = 1.2; X.setLineDash([6, 6]); X.beginPath(); X.arc(DX0, y, DW, ang, 0); X.stroke(); X.setLineDash([]);
      }
      X.restore();
    }
    // ── رقم بكل غرفة (رقم الغرفة صغير بالزاوية، والهاتف كبير بالنص) ──
    OUT.nums.forEach((n, i) => {
      const k = eo(prog(t, st + NUM_T[i] - .08, st + NUM_T[i] + .36)); if (k <= 0) return;
      const cy = PT + RH * i + RH / 2;
      R.txt(X, '0' + (i + 1), PL + 30, PT + RH * i + 42, { family: R.EN, weight: 600, size: 22, ls: 2, color: R.a(C.goldL, .9), alpha: k, align: 'left', dir: 'ltr' });
      X.save(); X.beginPath(); X.rect(PL + 12, cy - 60, PR - PL - 24, 100); X.clip();
      R.txt(X, n, 540, cy + 24 + (1 - k) * 70, { family: R.NUM, weight: 700, size: 70, ls: 2, color: '#fff', dir: 'ltr', shadow: { blur: 16, y: 3, color: 'rgba(0,0,0,.5)' } });
      X.restore();
    });
    // ── العنوان: دبوس ذهبي ينزل والسطر يطلع ──
    const ka = eo(prog(t, st + 3.85, st + 4.3));
    if (ka > 0) {
      const aw = R.measure(X, OUT.addr, { family: R.AR, weight: 500, size: 36 }), ax = 540 + 26, py = 1622;
      up(OUT.addr, ax, py, ka, { family: R.AR, weight: 500, size: 36, color: '#fff' });
      const px = ax + aw / 2 + 26, pin = py - 14 - (1 - ka) * 30;
      X.save(); X.globalAlpha = ka; X.fillStyle = C.gold;
      X.beginPath(); X.arc(px, pin - 8, 13, Math.PI * .85, Math.PI * .15); X.lineTo(px, pin + 16); X.closePath(); X.fill();
      X.fillStyle = C.deep; X.beginPath(); X.arc(px, pin - 8, 5, 0, 7); X.fill(); X.restore();
    }
  }
});
