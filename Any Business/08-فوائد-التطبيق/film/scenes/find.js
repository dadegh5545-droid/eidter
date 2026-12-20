/* «عميلك يلقاك على قوقل والخرائط،» — خريطة ثلاثية الأبعاد مايلة والكاميرا تنزل عليها.
   بحث «كافيه قريب مني» ← دبابيس ← دبوس محلّك يطيح على «قوقل» ← كرت النتيجة على «والخرائط» ← خط الطريق يرتسم. */
MOTION.scene({
  id: 'find',
  setup(ctx) {
    const { THREE } = ctx, P = ctx.P, r = ctx.rng('map');
    this.st = ctx.stage3D({ fov: 40, camera: [0, 22, 14], env: null, tone: 'none' });
    // الخريطة: كانفس 2048
    const c = document.createElement('canvas'); c.width = c.height = 2048; const X = c.getContext('2d');
    X.fillStyle = '#0D2A33'; X.fillRect(0, 0, 2048, 2048);
    // البحر (زاوية) + خط الكورنيش
    X.fillStyle = '#081E26'; X.beginPath(); X.moveTo(2048, 0); X.lineTo(1250, 0); X.bezierCurveTo(1400, 380, 1900, 520, 2048, 980); X.closePath(); X.fill();
    X.strokeStyle = AB.a(P.mint, .22); X.lineWidth = 6; X.beginPath(); X.moveTo(1250, 0); X.bezierCurveTo(1400, 380, 1900, 520, 2048, 980); X.stroke();
    X.save(); X.translate(1024, 1024); X.rotate(-.21); X.translate(-1024, -1024);
    // مباني صغيرة
    for (let gx = -400; gx < 2500; gx += 150) for (let gy = -400; gy < 2500; gy += 150) {
      const k = r(); X.fillStyle = k < .1 ? AB.a(P.teal2, .9) : '#123540';
      if (k < .1) { X.beginPath(); X.roundRect(gx + 18, gy + 18, 114, 114, 18); X.fill(); continue; }
      for (let i = 0; i < 4; i++) { const w = r.range(30, 52), h = r.range(30, 52); X.fillRect(gx + 18 + (i % 2) * 58, gy + 18 + Math.floor(i / 2) * 58, w, h); }
    }
    // شوارع فرعية ورئيسية
    X.strokeStyle = '#1A4350'; X.lineWidth = 12;
    for (let v = -400; v < 2500; v += 150) { X.beginPath(); X.moveTo(v, -400); X.lineTo(v, 2500); X.stroke(); X.beginPath(); X.moveTo(-400, v); X.lineTo(2500, v); X.stroke(); }
    X.strokeStyle = '#25596A'; X.lineWidth = 30;
    [[-400, 950, 2500, 950], [1100, -400, 1100, 2500], [-400, 350, 2500, 350], [500, -400, 500, 2500]].forEach(([a, b, cc, d]) => { X.beginPath(); X.moveTo(a, b); X.lineTo(cc, d); X.stroke(); });
    X.restore();
    X.strokeStyle = '#2C6577'; X.lineWidth = 34; X.beginPath(); X.arc(900, 1250, 760, Math.PI * 1.05, Math.PI * 1.75); X.stroke();
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
    this.map = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ map: tex }));
    this.map.rotation.x = -Math.PI / 2; this.st.add(this.map);
    this.hero = new THREE.Vector3(.6, 0, -.4);
    this.others = [[-3.2, -2.6], [3.4, -3.8], [-1.6, 2.4], [4.2, .6], [-4.4, -.2], [2.2, 3.2], [-2.6, -5.2]].map(([x, z]) => new THREE.Vector3(x, 0, z));
    this.route = [[-3.0, 4.6], [-3.0, 1.4], [-.9, 1.4], [-.9, -.4], [.6, -.4]].map(([x, z]) => new THREE.Vector3(x, 0, z));
    this.v = new THREE.Vector3();
  },
  proj(p) { const v = this.v.copy(p).project(this.st.camera); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, kick, card, icon } = AB;
    X.fillStyle = P.navy; X.fillRect(0, 0, 1080, 1920);
    // الكاميرا: من فوق عالي ← تنزل وتميل وتلف شوي
    const kc = qio(prog(lt, 0, ctx.scene.dur + .3)), cam = this.st.camera;
    cam.position.set(lerp(-1.5, 1.2, kc), lerp(20, 10.5, kc), lerp(9, 9.2, kc));
    cam.lookAt(lerp(0, .4, kc), 0, lerp(-3.4, -1.6, kc)); cam.updateMatrixWorld();
    this.st.draw(X);
    // تظليل فوق وتحت (العنوان على كحلي نظيف)
    let g = X.createLinearGradient(0, 470, 0, 820); g.addColorStop(0, P.navy); g.addColorStop(1, a(P.navy, 0)); X.fillStyle = g; X.fillRect(0, 0, 1080, 820);
    g = X.createLinearGradient(0, 1480, 0, 1920); g.addColorStop(0, a(P.navy, 0)); g.addColorStop(1, a(P.navy, .92)); X.fillStyle = g; X.fillRect(0, 1480, 1080, 440);
    // دبابيس ثانية (رمادية) على «يلقاك»
    const w1 = ctx.wordTime('l4', 1).s;
    this.others.forEach((p, i) => {
      const k = eo(prog(t, w1 + i * .05, w1 + .35 + i * .05)); if (k <= 0) return;
      const [x, y] = this.proj(p); if (y < 700) return;
      X.save(); X.globalAlpha = .75 * k; X.fillStyle = P.gray; X.beginPath(); X.arc(x, y - 14 * k, 13 * k, 0, 7); X.fill();
      X.fillStyle = P.navy; X.beginPath(); X.arc(x, y - 14 * k, 5 * k, 0, 7); X.fill(); X.restore();
    });
    // الطريق يرتسم (من موقع العميل للمحل)
    const kr = co(prog(t, ctx.wordTime('l4', 4).s + .05, ctx.wordTime('l4', 4).s + .62));
    if (kr > 0) {
      const pts = this.route.map(p => this.proj(p));
      X.save(); X.shadowColor = a(P.mint, .8); X.shadowBlur = 24; ctx.drawPath(X, pts, kr, { width: 11, color: P.mint, cap: 'round' }); X.restore();
      const [ux, uy] = pts[0]; X.fillStyle = '#fff'; X.beginPath(); X.arc(ux, uy, 17, 0, 7); X.fill(); X.fillStyle = P.mint; X.beginPath(); X.arc(ux, uy, 11, 0, 7); X.fill();
    }
    // دبوس المحل يطيح على «قوقل»
    const w3 = ctx.wordTime('l4', 3).s, kf = prog(t, w3 - .12, w3 + .14);
    if (kf > 0) {
      const [x, y] = this.proj(this.hero), fall = (1 - kf * kf) * 520;
      const land = prog(t, w3 + .14, w3 + .9);
      if (land > 0 && land < 1) for (let j = 0; j < 2; j++) { const q = clamp(land * 1.3 - j * .3); if (q <= 0 || q >= 1) continue; X.save(); X.strokeStyle = a(P.pink, .7 * (1 - q)); X.lineWidth = 5; X.beginPath(); X.ellipse(x, y, 30 + 150 * eo(q), (30 + 150 * eo(q)) * .42, 0, 0, 7); X.stroke(); X.restore(); }
      X.save(); X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.ellipse(x, y, 30 * kf, 11 * kf, 0, 0, 7); X.fill(); X.restore();
      X.save(); X.translate(x, y - fall);
      X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 18; X.shadowOffsetY = 8;
      X.fillStyle = P.pink; X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(-16, -26, -46, -52, -46, -86); X.arc(0, -86, 46, Math.PI, 0); X.bezierCurveTo(46, -52, 16, -26, 0, 0); X.fill();
      X.shadowColor = 'transparent'; X.fillStyle = '#fff'; X.beginPath(); X.arc(0, -88, 24, 0, 7); X.fill();
      icon(X, 'store', 0, -88, 30, 1, P.pink, 4);
      X.restore();
      // اسم المحل جنب الدبوس
      const kl = eo(prog(t, w3 + .15, w3 + .6));
      if (kl > 0) { X.save(); X.globalAlpha = kl; X.fillStyle = P.deep; AB.rr(X, x + 58, y - 128 + (1 - kl) * 14, 150, 56, 10); X.fill(); X.restore(); ctx.text(X, 'محلّك', x + 133, y - 89 + (1 - kl) * 14, { family: 'body', weight: 700, size: 30, color: P.cream, alpha: kl }); }
    }
    // كرت البحث
    const ks = eo(prog(lt, .1, .6));
    if (ks > 0) {
      const y = 572 + (1 - ks) * -30;
      card(X, 120, y, 840, 100, { r: 22, alpha: ks, blur: 40, sy: 16 });
      icon(X, 'search', 900, y + 50, 40, 1, P.teal, 5.5);
      const L = AB.lay(ctx, X, 'كافيه قريب مني', { size: 36, family: 'body', weight: 600, maxWidth: 700 });
      ctx.text.drawLayout(X, L, 860, y + 63, { align: 'right', color: P.inkd, perWord: i => { const k = eo(prog(lt, .35 + i * .13, .6 + i * .13)); return { alpha: k, dx: (1 - k) * 18 }; } });
      kick(X, ctx, lt, 'مثال توضيحي', 160, y + 62, .5, { size: 22, color: '#8A9A9B', align: 'left', dy: 0 });
    }
    // كرت النتيجة على «والخرائط»
    const w4 = ctx.wordTime('l4', 4).s, kc2 = eo(prog(t, w4 - .05, w4 + .55));
    if (kc2 > 0) {
      const y = 1170 + (1 - kc2) * 160;
      card(X, 100, y, 860, 300, { r: 32, alpha: clamp(kc2 * 1.6) });
      X.save(); X.globalAlpha = clamp(kc2 * 1.6);
      X.fillStyle = P.teal; AB.rr(X, 770, y + 34, 150, 150, 26); X.fill(); icon(X, 'store', 845, y + 109, 78, 1, '#fff', 7);
      X.restore();
      ctx.text(X, 'محلّك', 735, y + 88, { family: 'display', weight: 800, size: 46, color: P.inkd, align: 'right', alpha: kc2 });
      ctx.text(X, 'مفتوح الآن', 735, y + 146, { family: 'body', weight: 700, size: 30, color: P.teal, align: 'right', alpha: kc2 });
      ctx.text(X, '· على بعد 1.2 كم', 575, y + 146, { family: 'body', weight: 500, size: 30, color: '#6B7F80', align: 'right', alpha: kc2 });
      const btn = [['الاتجاهات', true], ['اتصال', false], ['واتساب', false]];
      btn.forEach(([l, fill], i) => {
        const kb = eo(prog(t, w4 + .18 + i * .07, w4 + .6 + i * .07)); if (kb <= 0) return;
        const bw = 250, x0 = 920 - bw - i * (bw + 20), by = y + 208 + (1 - kb) * 20;
        X.save(); X.globalAlpha = kb;
        if (fill) { X.fillStyle = P.teal; AB.rr(X, x0, by, bw, 64, 14); X.fill(); } else { X.strokeStyle = AB.a(P.teal, .45); X.lineWidth = 3; AB.rr(X, x0, by, bw, 64, 14); X.stroke(); }
        X.restore();
        ctx.text(X, l, x0 + bw / 2, by + 43, { family: 'body', weight: 700, size: 30, color: fill ? '#fff' : P.teal, alpha: kb });
      });
    }
    // العنوان
    head(X, ctx, t, 'عميلك يلقاك', 540, 400, { size: 124, line: 'l4', from: 0, color: P.cream });
    head(X, ctx, t, 'على قوقل والخرائط', 540, 492, { size: 60, family: 'body', weight: 700, line: 'l4', from: 2, color: P.sand });
  },
});
