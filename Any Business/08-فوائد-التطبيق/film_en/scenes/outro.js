/* الختام — سكتة، ثم مربعات تسع منصات تطير من الأطراف وتتجمّع
   وتصير مربع AB الأبيض (تسع منصات ← تطبيق واحد)، لمعة ضوء، «إني بزنس»، ثم «كل حساباتك ورسايلك… في تطبيق واحد.» و«ابدأ اليوم». */
MOTION.scene({
  id: 'outro',
  setup(ctx) {
    const { THREE } = ctx, P = ctx.P;
    this.st = ctx.stage3D({ fov: 34, camera: [0, 0, 22], env: 'room', tone: 'neutral', exposure: .95 });
    const st = this.st;
    const key = new THREE.DirectionalLight(0xffffff, .9); key.position.set(-5, 6, 9); st.add(key);
    this.spot = new THREE.PointLight(0xffffff, 0, 12, 1.5); st.add(this.spot);
    // مربع AB
    this.tile = new THREE.Group(); st.add(this.tile);
    const body = new THREE.Mesh(new ctx.RoundedBoxGeometry(2.8, 2.8, .7, 8, .66), new THREE.MeshPhysicalMaterial({ color: '#DCE4E1', roughness: .32, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .45 }));
    this.tile.add(body);
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
    ctx.text(x, 'AB', 256, 318, { family: 'num', weight: 800, size: 230, color: P.teal, dir: 'ltr', letterSpacing: -4 });
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false }));
    face.position.z = .352; this.tile.add(face);
    // مربعات المنصات الخمس
    // تسع منصات من الأطراف ← شبكة 3×3 تنضغط في مربع AB
    const ids = ['tt', 'ig', 'sc', 'fb', 'yt', 'x', 'li', 'wa', 'mt'];
    const cols = ids.map(id => id === 'ig' ? '#DD2A7B' : AB.PL[id].c);
    const from = ids.map((id, i) => { const an = -Math.PI / 2 + i * Math.PI * 2 / ids.length + .3; return [Math.cos(an) * 6.4, Math.sin(an) * 7.4, 1.6 + (i % 3) * .6]; });
    this.minis = cols.map((col, i) => {
      const m = new THREE.Group();
      m.add(new THREE.Mesh(new ctx.RoundedBoxGeometry(1.0, 1.0, .26, 6, .22), new THREE.MeshPhysicalMaterial({ color: col, roughness: .3, clearcoat: .8, envMapIntensity: .7 })));
      const lc = document.createElement('canvas'); lc.width = lc.height = 256; AB.mark(lc.getContext('2d'), ids[i], 128, 128, 150, {});
      const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace;
      const lf = new THREE.Mesh(new THREE.PlaneGeometry(.88, .88), new THREE.MeshBasicMaterial({ map: lt, transparent: true, toneMapped: false })); lf.position.z = .14; m.add(lf);
      m.userData = { from: from[i], to: [(i % 3 - 1) * .78, (1 - Math.floor(i / 3)) * .78, i === 4 ? .15 : 0] }; st.add(m); return m;
    });
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, kick, icon } = AB;
    const W = (l, i) => ctx.wordTime(l, i).s, hit = W('l15', 0) - .02;
    // الخلفية تظلم بالسكتة ثم تنفتح بالضربة
    const kOpen = eo(prog(t, hit, hit + .9));
    X.fillStyle = P.night; X.fillRect(0, 0, 1080, 1920);
    X.save(); X.globalAlpha = kOpen; AB.bg(X, ctx, t, { l1: .14 }); X.restore();
    const gl = X.createRadialGradient(540, 690, 0, 540, 690, 700); gl.addColorStop(0, a(P.mint, .22 * kOpen)); gl.addColorStop(1, a(P.mint, 0)); X.fillStyle = gl; X.fillRect(0, 0, 1080, 1920);
    // المربعات تتجمع على الضربة
    const cy = (690 - 960) / -142.8 * 1;   // y بالعالم لمركز الشاشة 690
    this.minis.forEach((m, i) => {
      const u = m.userData, k = prog(t, ctx.scene.start - .02, hit), q = k * k * (3 - 2 * k) * k;
      const p = [lerp(u.from[0], u.to[0], q), lerp(u.from[1], u.to[1], q) + cy, lerp(u.from[2], u.to[2], q)];
      m.position.set(p[0], p[1], p[2]); m.rotation.set((1 - q) * 3 * (i % 2 ? 1 : -1), (1 - q) * 4, (1 - q) * 2);
      const gone = prog(t, hit, hit + .12); m.scale.setScalar(Math.max(.001, 1 - gone)); m.visible = gone < 1;
    });
    const kT = eo(prog(t, hit, hit + .6)), wob = co(prog(t, hit, 45));
    this.tile.visible = t >= hit;
    this.tile.position.set(0, cy, 0); this.tile.scale.setScalar(Math.max(.001, .7 + .3 * kT));
    this.tile.rotation.set(.18 * (1 - kT) + Math.sin(t * .8) * .03, -.5 * (1 - kT) + .22 * Math.sin((t - hit) * .7) * kT, 0);
    // لمعة: ضوء نقطي يعدّي على المربع
    const ks = prog(t, hit + .25, hit + 1.4); this.spot.intensity = 9 * Math.sin(Math.PI * ks); this.spot.position.set(lerp(-4, 4, ks), cy + lerp(2, -1, ks), 3);
    this.st.camera.position.z = 22 - 1.4 * AB.co(prog(t, hit, 45)); this.st.camera.lookAt(0, 0, 0);   // دفعة بطيئة للختام
    this.st.draw(X);
    // وميض الضربة
    const kfl = prog(t, hit, hit + .35); if (kfl > 0 && kfl < 1) { X.fillStyle = a(P.cream, .5 * Math.pow(1 - kfl, 3)); X.fillRect(0, 0, 1080, 1920); }
    // الاسم + الشعار اللاتيني
    head(X, ctx, t, 'Any Business', 540, 1030, { size: 128, line: 'l15', from: 0, maxWidth: 1060 });
    kick(X, ctx, t, 'YOUR BUSINESS · ONE APP', 548, 1112, W('l15', 1) + .3, { family: 'num', weight: 700, size: 28, color: P.mint, ls: 10, dir: 'ltr' });
    // السطر الأخير
    head(X, ctx, t, 'Your accounts, your website, your videos, your messages…', 540, 1210, { size: 42, line: 'l16', from: 0, family: 'display', weight: 700, maxWidth: 900, color: P.sand });
    head(X, ctx, t, 'all in one app.', 540, 1356, { size: 64, line: 'l16', from: 8, family: 'display', weight: 800, maxWidth: 1000, color: P.mint });
    // زر «Start today»
    const tS = W('l16', 12), tD = W('l16', 13);
    const kc = eo(prog(t, tS - .1, tS + .45));
    if (kc > 0) {
      const w = 560 * (.6 + .4 * kc), h = 124, y = 1430;
      X.save(); X.globalAlpha = kc; X.shadowColor = a(P.mint, .45); X.shadowBlur = 50; X.fillStyle = P.mint; AB.rr(X, 540 - w / 2, y, w, h, 22); X.fill(); X.restore();
      head(X, ctx, t, 'Start today', 505, y + 84, { size: 56, line: 'l16', from: 12, color: P.navy, dur: .45 });
      X.save(); X.globalAlpha = kc; X.strokeStyle = P.navy; X.lineWidth = 7; X.lineCap = 'round'; X.lineJoin = 'round';
      const ax = 540 + w / 2 - 66 + 14 * Math.sin(Math.max(0, t - tD) * 4) * eo(prog(t, tD, tD + .3));
      X.beginPath(); X.moveTo(ax - 34, y + 62); X.lineTo(ax, y + 62); X.moveTo(ax - 16, y + 44); X.lineTo(ax, y + 62); X.lineTo(ax - 16, y + 80); X.stroke(); X.restore();
    }
  },
});
