/* l5 — «وبالكمية اللي تحتاجها، حتى مية طن»: شوالات مكدّسة في سوق (فيديو ملء الشاشة)، و«100» ذهبي متدرّج يطلع من تحت خط مقصوص،
   تمرّ عليه لمعة، و«طن» جنبه، وتحتهم مسطرة قياس ترتسم. */
MOTION.scene({
  id: 'tons',
  setup(ctx) { this.shots = [{ t: -1, vid: 'sacks', f0: [.5, .45, 1.0], f1: [.5, .45, 1.08] }]; K.foot(this.shots, ctx.scene.start, ctx.scene.end); },
  draw(t, lt, ctx) {
    const { X } = ctx, { prog, eo, qo, a, C, F, lerp } = K, w = i => ctx.wordTime('l5', i);
    K.fseq(X, ctx, t, this.shots, ctx.scene.end);
    const k3 = qo(prog(t, w(3).s - .05, w(3).s + .3)), k4 = eo(prog(t, w(4).s - .06, w(4).s + .5)), k5 = eo(prog(t, w(5).s - .06, w(5).s + .45));
    if (k3 <= 0) return;
    const sh = X.createLinearGradient(0, 660, 0, 1180);
    sh.addColorStop(0, a(C.deep, 0)); sh.addColorStop(.55, a(C.deep, .55 * k3)); sh.addColorStop(1, a(C.deep, .9 * k3));
    X.fillStyle = sh; X.fillRect(0, 660, K.W, 520);
    const base = 1062, R = 910;
    const NUM = { family: F.en, weight: 800, size: 280, stretch: 'semi-condensed', ls: -6, dir: 'ltr', align: 'right' };
    const nw = K.measure(X, '100', NUM), UN = { family: F.title, weight: 800, size: 132, align: 'right' }, uw = K.measure(X, 'طن', UN);
    const gx = R - nw - 30;                      // «طن» يسار الرقم
    // «حتى»
    X.save(); X.beginPath(); X.rect(0, 716, K.W, 130); X.clip();
    K.txt(X, 'حتى', R, 812 + (1 - k3) * 80, { family: F.body, weight: 500, size: 64, color: '#fff', align: 'right' });
    X.restore();
    // «100» ذهبي متدرّج + لمعة (طبقة جانبية)
    if (k4 > 0) {
      const L = K.layer('num', K.W, 420), oy = base - 330;
      const gr = L.createLinearGradient(0, 60, 0, 340); gr.addColorStop(0, C.goldL); gr.addColorStop(.45, C.gold); gr.addColorStop(1, C.goldD);
      K.txt(L, '100', R, 330, { ...NUM, fill: gr });
      const sp = prog(t, w(4).s + .3, w(4).s + 1.0);
      if (sp > 0 && sp < 1) {
        L.globalCompositeOperation = 'source-atop';
        const sx = lerp(R - nw - 160, R + 160, sp), sg = L.createLinearGradient(sx - 90, 0, sx + 90, 0);
        sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.75)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
        L.save(); L.translate(sx, 200); L.transform(1, 0, -.35, 1, 0, 0); L.translate(-sx, -200); L.fillStyle = sg; L.fillRect(sx - 120, 0, 240, 420); L.restore();
      }
      X.save(); X.beginPath(); X.rect(0, oy, K.W, 362); X.clip();
      X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 40; X.shadowOffsetY = 12;
      X.drawImage(K.canvasOf('num'), 0, oy + (1 - k4) * 300);
      X.restore();
    }
    // «طن»
    X.save(); X.beginPath(); X.rect(0, base - 160, K.W, 196); X.clip();
    if (k5 > 0) K.txt(X, 'طن', gx, base - 6 + (1 - k5) * 170, { ...UN, color: '#fff', shadow: { blur: 30, y: 8, color: 'rgba(0,0,0,.45)' } });
    X.restore();
    // مسطرة قياس ترتسم من اليمين
    if (k5 > 0) {
      const L0 = gx - uw - 10, span = (R - L0) * k5, y = base + 46;
      X.fillStyle = C.red; X.fillRect(R - span, y, span, 5);
      X.fillStyle = a(C.gold, .85);
      for (let x = R, n = 0; x >= R - span; x -= 22, n++) { const h = n % 5 === 0 ? 20 : 10; X.fillRect(x - 1, y + 7, 2, h); }
    }
  }
});
