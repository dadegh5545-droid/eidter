/* l1–l4 — OneQ 02 «قريبًا»:
   l1 «شي جديد جاي لقطر»: حلقة ذهبية تنرسم حول ظل المونوغرام (شي جاي… ما ندري شنو).
   l2 «ون كيو» (ضربة الموسيقى): القرص الكريمي ينفتح والمونوغرام يبان، والكابشن يصير شعار OneQ؛
      «كل حجوزاتك في مكان واحد»: الشعار يطلع شارة فوق، والجوال يطلع من تحت على شاشة الترحيب حقتهم (نفس الجملة).
   l3 «نوادي رياضية، عيادات، وصالونات»: الشاشة الرئيسية (ضيف)، وكل بلاطة تطلع من الجوال وتطير برّا على كلمتها.
   l4 «احجز، اشترك، وأهدِ» (ضربة الموسيقى الثانية): الجوال يرجع لورا، وثلاث كروت كريمي تنفرد كالمروحة على كلماتها؛ الهدية ذهبية مثل كرت هديتهم. */
MOTION.scene({
  id: 'film',
  setup(ctx) {
    const w = (l, i) => ctx.wordTime(l, i).s;
    this.tHit = w('l2', 0) - .04; this.tKul = w('l2', 2);
    this.tiles = [
      { px: 36, py: 412, at: w('l3', 0), to: [182, 560], rot: -.09 },     // النوادي الرياضية
      { px: 528, py: 412, at: w('l3', 2), to: [900, 520], rot: .08 },     // العيادات
      { px: 528, py: 672, at: w('l3', 3), to: [906, 900], rot: -.06 },    // الصالونات
    ];
    this.tNaw = w('l3', 0); this.tB = w('l4', 0);
    this.cards = [
      { lab: 'احجز', en: 'Book', ic: 'cal', at: w('l4', 0), to: [792, 700], rot: .1 },
      { lab: 'اشترك', en: 'Subscribe', ic: 'rep', at: w('l4', 1), to: [540, 650], rot: 0 },
      { lab: 'أهدِ', en: 'Gift', ic: 'gift', at: w('l4', 2), to: [288, 700], rot: -.1, gold: true },
    ];
    R.tHit = this.tHit;
  },
  draw(t, lt, ctx) {
    const { X } = ctx, { C, prog, eo, qo, sio, cio, lerp, clamp } = R;
    R.bg(X, t, 660);
    const tHit = this.tHit, tKul = this.tKul, tB = this.tB;

    // ── الجوال (من «كل») ──
    const pk = eo(prog(t, tKul + .1, tKul + .9)), dk = cio(prog(t, tB - .28, tB + .32));
    if (pk > 0) {
      const hk = cio(prog(t, this.tNaw - .14, this.tNaw + .3));
      R.phone(X, {
        dy: (1 - pk) * 1150 + dk * 40, rot: (1 - pk) * -.14, s: 1 - .1 * dk, al: 1 - .72 * dk,
        screen: (S, x, y, w, h) => {
          if (hk < 1) { S.drawImage(R.onb, x + w * .35 * hk, y, w, h); if (hk > 0) { S.fillStyle = `rgba(0,0,0,${.4 * hk})`; S.fillRect(x, y, w, h); } }
          if (hk > 0) { S.save(); S.shadowColor = 'rgba(0,0,0,.4)'; S.shadowBlur = 30; S.drawImage(R.home, x - w * (1 - hk), y, w, h); S.restore(); }
        }
      });
    }

    // ── البلاطات: تطلع من مكانها بالشاشة وتطير برّا الجوال ──
    const te = cio(prog(t, tB - .32, tB + .04));
    this.tiles.forEach((T, i) => {
      const f = cio(prog(t, T.at - .05, T.at + .5)); if (f <= 0 || te >= 1) return;
      const p = R.scr(T.px + 109, T.py + 116), s = lerp(p.k, 1.22, f) * (1 - .2 * te);
      const x = lerp(p.x, T.to[0], f) + (T.to[0] < 540 ? -1 : 1) * 140 * te, y = lerp(p.y, T.to[1], f) - 70 * Math.sin(Math.PI * f);
      X.save(); X.globalAlpha *= 1 - te; X.translate(x, y); X.rotate(T.rot * f); X.scale(s, s);
      X.shadowColor = `rgba(0,0,0,${.15 + .4 * f})`; X.shadowBlur = 10 + 40 * f; X.shadowOffsetY = 4 + 18 * f;
      X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-109, -116, 218, 232, 32); X.fill(); X.shadowColor = 'transparent';
      X.save(); X.beginPath(); X.roundRect(-109, -116, 218, 232, 32); X.clip(); X.drawImage(R.home, T.px, T.py, 218, 232, -109, -116, 218, 232); X.restore();
      X.globalAlpha *= f; X.strokeStyle = R.a(C.gold, .85); X.lineWidth = 3 / s * 1.2; X.beginPath(); X.roundRect(-108, -115, 216, 230, 31); X.stroke();
      X.restore();
    });

    // ── الكروت الثلاثة (l4) ──
    this.cards.forEach(Cd => {
      const f = eo(prog(t, Cd.at - .06, Cd.at + .6)); if (f <= 0) return;
      const sg = Cd.to[0] < 540 ? -1 : Cd.to[0] > 540 ? 1 : 0;
      X.save(); X.globalAlpha *= clamp(f * 2.2); X.translate(Cd.to[0] + sg * 60 * (1 - f), Cd.to[1] + 560 * (1 - f)); X.rotate(Cd.rot + sg * .3 * (1 - f));
      card(X, Cd); X.restore();
    });

    // ── الحلقة والقرص (l1–l2) ──
    const m = cio(prog(t, tKul - .12, tKul + .4));           // القرص يطلع شارة فوق
    const cx = 540, cy = lerp(640, 122, m), r = lerp(214, 52, m);
    if (t < tHit) {                                            // ظل المونوغرام قبل ما ينكشف
      const s = 214 * 1.5; X.save(); X.globalAlpha = .55 * qo(prog(t, 0, .6)); X.drawImage(R.mono, cx - s / 2, cy - s / 2, s, s); X.restore();
    }
    const rk = sio(prog(t, .02, tHit));
    R.ring(X, cx, cy, lerp(238, 62, m), rk, { lw: lerp(6, 3, m), al: 1 - .2 * m, head: t < tHit, glow: lerp(18, 8, m) });
    const dkk = eo(prog(t, tHit, tHit + .5));
    R.disc(X, cx, cy, r * dkk, 1, qo(prog(t, tHit + .08, tHit + .5)), 1 + .12 * (1 - eo(prog(t, tHit + .05, tHit + .7))));
    const sw = prog(t, tHit, tHit + .8);                       // موجة ذهبية من الضربة
    if (sw > 0 && sw < 1) { X.save(); X.globalAlpha = .7 * (1 - sw); X.strokeStyle = C.goldL; X.lineWidth = 3; X.beginPath(); X.arc(540, 640, 238 + 300 * qo(sw), 0, 7); X.stroke(); X.restore(); }
    if (sw > 0 && sw < 1) { X.save(); X.globalAlpha = .28 * Math.pow(1 - sw, 2); X.fillStyle = '#FFF6EC'; X.fillRect(0, 0, R.W, R.H); X.restore(); }

    R.capDraw(X, t);
  }
});

/* كرت كريمي (أو ذهبي للهدية) بأيقونة خط ونص — 290×370 حول (0,0) */
function card(X, Cd) {
  const { C } = R, w = 290, h = 370;
  X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 50; X.shadowOffsetY = 22;
  const g = X.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  if (Cd.gold) { g.addColorStop(0, '#DDA15C'); g.addColorStop(1, '#B46E2B'); } else { g.addColorStop(0, '#FCF7F3'); g.addColorStop(1, '#EBDDD2'); }
  X.fillStyle = g; X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 36); X.fill(); X.restore();
  X.save(); X.strokeStyle = Cd.gold ? 'rgba(255,240,220,.5)' : 'rgba(200,133,58,.45)'; X.lineWidth = 2; X.beginPath(); X.roundRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 28); X.stroke(); X.restore();
  const fg = Cd.gold ? C.cream : C.maroon, ic = Cd.gold ? 'rgba(255,248,240,.22)' : C.maroon;
  X.fillStyle = ic; X.beginPath(); X.arc(0, -62, 62, 0, 7); X.fill();
  X.save(); X.translate(0, -62); X.strokeStyle = Cd.gold ? '#FFF8F0' : C.cream; X.lineWidth = 5; X.lineCap = 'round'; X.lineJoin = 'round'; icon(X, Cd.ic); X.restore();
  R.txt(X, Cd.lab, 0, 74, { size: 78, weight: 700, color: fg });
  X.fillStyle = Cd.gold ? 'rgba(255,248,240,.7)' : C.gold; X.fillRect(-28, 100, 56, 3);
  R.txt(X, Cd.en, 0, 146, { family: 'Playfair', italic: true, weight: 600, size: 36, color: Cd.gold ? '#FFF3E4' : C.gold, dir: 'ltr' });
}
function icon(X, k) {
  X.beginPath();
  if (k === 'cal') {
    X.roundRect(-26, -22, 52, 48, 9); X.moveTo(-26, -8); X.lineTo(26, -8);
    X.moveTo(-13, -30); X.lineTo(-13, -16); X.moveTo(13, -30); X.lineTo(13, -16);
    X.moveTo(-10, 8); X.lineTo(-2, 16); X.lineTo(12, 2);
  } else if (k === 'rep') {
    const r = 23, arr = (a0, a1) => {
      X.moveTo(Math.cos(a0) * r, Math.sin(a0) * r); X.arc(0, 0, r, a0, a1);
      const px = Math.cos(a1) * r, py = Math.sin(a1) * r, dx = -Math.sin(a1), dy = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1);
      X.moveTo(px - dx * 11 + nx * 8, py - dy * 11 + ny * 8); X.lineTo(px, py); X.lineTo(px - dx * 11 - nx * 8, py - dy * 11 - ny * 8);
    };
    arr(-2.9, -.25); arr(.24, 2.9);
  } else {
    X.roundRect(-24, -4, 48, 32, 5); X.rect(-28, -17, 56, 13); X.moveTo(0, -17); X.lineTo(0, 28);
    X.moveTo(0, -17); X.bezierCurveTo(-6, -34, -24, -32, -16, -20); X.lineTo(0, -17);
    X.moveTo(0, -17); X.bezierCurveTo(6, -34, 24, -32, 16, -20); X.lineTo(0, -17);
  }
  X.stroke();
}
