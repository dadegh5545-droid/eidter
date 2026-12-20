/* 2 · الجوال + الختام (l3 → l6) — Any Business
   آيفون ثلاثي الأبعاد (نفس نموذج موشن كراج العروج) وعلى شاشته الموقع الحقيقي بالعربي:
   صفحة افتراضية = هيرو الموقع (لين خانة البحث — بدون صف العدّادات الأصفار) + قسم «لأصحاب الأعمال» كامل.
   l3 «سوّ صفحة لشركتك في الدليل»: الكاميرا تنزل على قسم أصحاب الأعمال والسطر «صفحتك في الدليل» ينوّر.
   l4 قص لكاميرا ثانية (punch cut) على «طلبات أونلاين تُتابع مباشرة» + كبسولتين: أونلاين · مباشرة (نقطة حيّة).
   l5 قص ثالث على «الرسائل والسير الذاتية في مكان واحد»: فقاعة رسالة + سيرة ذاتية يطيرون ويندمجون بمربع وارد واحد.
   l6 الجوال يلف لفة كاملة ← صفحة «أنشئ حساب شركتك» الحقيقية، إصبع يضغط «إنشاء الحساب»، والكاميرا تغوص بالزر
      ← كرت الختام: شعار AB + Any Business + «دليل الأعمال في قطر» + خانة بحث فيها Any Business + زر «أنشئ شركتك».
   الانتقال من الهوك: عقرب الساعة (clockWipe) حول الشعار. كل نص من facts.md. */
(() => {
  const SW_PX = 1179, SH_PX = 2527;
  const HERO_H = 910, GAP = 70, OWN0 = 3800, OWN_H = 1744, B0 = HERO_H + GAP, VH = B0 + OWN_H;   // صفحة افتراضية
  const V = y => B0 + (y - OWN0);                                   // من إحداثي الصفحة الأصلية لقسم أصحاب الأعمال
  const ROW = [V(4602), V(4740), V(4878)], OWN_HEAD = V(4140), SUBMIT = { x: 589, y: 2034 };
  const BW = 0.716, BH = 1.466, BD = 0.083, SW = BW - 0.06, SH = BH - 0.06;
  let ACC = '#6FDCC9';
  const rr = (Y, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); Y.beginPath(); Y.moveTo(x + r, y); Y.arcTo(x + w, y, x + w, y + h, r); Y.arcTo(x + w, y + h, x, y + h, r); Y.arcTo(x, y + h, x, y, r); Y.arcTo(x, y, x + w, y, r); Y.closePath(); };

  // ── انتقال «عقرب الساعة» من الهوك: المشهد الجديد ينكشف بدورة حول الشعار
  const clockWipe = (X, A, B, k) => {
    const s = A.width / 1080, cx = 540 * s, cy = 930 * s, R = 2400 * s, a0 = -Math.PI / 2;
    const kk = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, a1 = a0 + 6.2832 * kk;
    X.drawImage(A, 0, 0); if (kk <= 0.0005) return;
    X.save(); X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, R, a0, a1); X.closePath(); X.clip(); X.drawImage(B, 0, 0); X.restore();
    if (kk < 0.999) { X.save(); X.strokeStyle = ACC; X.lineWidth = 14 * s; X.lineCap = 'round'; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R); X.stroke();
      X.fillStyle = ACC; X.beginPath(); X.arc(cx, cy, 22 * s, 0, 6.2832); X.fill(); X.restore(); }
  };

  // ── أيقونات بالخط (مرسومة بالكود)
  const IC = {
    bag(X, x, y, s, c) { X.save(); X.strokeStyle = c; X.lineWidth = 5 * s; X.lineJoin = 'round'; X.lineCap = 'round'; rr(X, x - 20 * s, y - 12 * s, 40 * s, 34 * s, 6 * s); X.stroke();
      X.beginPath(); X.arc(x, y - 12 * s, 10 * s, Math.PI, 0); X.stroke(); X.beginPath(); X.moveTo(x - 8 * s, y + 5 * s); X.lineTo(x - 2 * s, y + 11 * s); X.lineTo(x + 9 * s, y - 1 * s); X.stroke(); X.restore(); },
    chat(X, x, y, s, c) { X.save(); X.strokeStyle = c; X.lineWidth = 5 * s; X.lineJoin = 'round'; X.lineCap = 'round'; rr(X, x - 24 * s, y - 20 * s, 48 * s, 34 * s, 12 * s); X.stroke();
      X.beginPath(); X.moveTo(x - 10 * s, y + 14 * s); X.lineTo(x - 16 * s, y + 25 * s); X.lineTo(x + 2 * s, y + 14 * s); X.stroke();
      X.fillStyle = c; [-10, 0, 10].forEach(d => { X.beginPath(); X.arc(x + d * s, y - 3 * s, 3.2 * s, 0, 6.2832); X.fill(); }); X.restore(); },
    doc(X, x, y, s, c) { X.save(); X.strokeStyle = c; X.lineWidth = 5 * s; X.lineJoin = 'round'; X.lineCap = 'round';
      X.beginPath(); X.moveTo(x - 18 * s, y - 26 * s); X.lineTo(x + 8 * s, y - 26 * s); X.lineTo(x + 20 * s, y - 14 * s); X.lineTo(x + 20 * s, y + 26 * s); X.lineTo(x - 18 * s, y + 26 * s); X.closePath(); X.stroke();
      X.beginPath(); X.arc(x + 1 * s, y - 8 * s, 6 * s, 0, 6.2832); X.stroke(); X.beginPath(); X.moveTo(x - 9 * s, y + 9 * s); X.quadraticCurveTo(x + 1 * s, y - 3 * s, x + 11 * s, y + 9 * s); X.stroke();
      X.beginPath(); X.moveTo(x - 9 * s, y + 17 * s); X.lineTo(x + 11 * s, y + 17 * s); X.stroke(); X.restore(); },
    tray(X, x, y, s, c) { X.save(); X.strokeStyle = c; X.lineWidth = 6 * s; X.lineJoin = 'round'; X.lineCap = 'round';
      X.beginPath(); X.moveTo(x - 34 * s, y + 4 * s); X.lineTo(x - 22 * s, y - 24 * s); X.lineTo(x + 22 * s, y - 24 * s); X.lineTo(x + 34 * s, y + 4 * s); X.lineTo(x + 34 * s, y + 26 * s); X.lineTo(x - 34 * s, y + 26 * s); X.closePath(); X.stroke();
      X.beginPath(); X.moveTo(x - 34 * s, y + 4 * s); X.lineTo(x - 12 * s, y + 4 * s); X.lineTo(x - 7 * s, y + 13 * s); X.lineTo(x + 7 * s, y + 13 * s); X.lineTo(x + 12 * s, y + 4 * s); X.lineTo(x + 34 * s, y + 4 * s); X.stroke(); X.restore(); },
    plus(X, x, y, s, c) { X.save(); X.strokeStyle = c; X.lineWidth = 4.5 * s; X.lineCap = 'round'; X.beginPath(); X.arc(x, y, 17 * s, 0, 6.2832); X.moveTo(x - 8 * s, y); X.lineTo(x + 8 * s, y); X.moveTo(x, y - 8 * s); X.lineTo(x, y + 8 * s); X.stroke(); X.restore(); },
  };

  // ── كبسولة زجاج غامق: أيقونة بدائرة تركوازية يمين + كلمة
  const chip = (ctx, X, x, y, label, icon, k, o = {}) => {
    if (k <= 0) return; const P = ctx.P, h = 112;
    X.font = ctx.font('display', 700, 54); const tw = X.measureText(label).width, w = tw + 200;
    X.save(); X.globalAlpha *= Math.min(1, k * 1.6); X.translate(x, y); const s = 0.9 + 0.1 * k; X.scale(s, s);
    X.save(); X.shadowColor = 'rgba(0,0,0,0.45)'; X.shadowBlur = 40; X.shadowOffsetY = 14; X.fillStyle = 'rgba(9,30,37,0.86)'; rr(X, -w / 2, -h / 2, w, h, h / 2); X.fill(); X.restore();
    X.strokeStyle = 'rgba(111,220,201,0.45)'; X.lineWidth = 2.5; rr(X, -w / 2, -h / 2, w, h, h / 2); X.stroke();
    X.fillStyle = o.dot ? P.hi : P.acc; X.beginPath(); X.arc(w / 2 - 62, 0, 38, 0, 6.2832); X.fill();
    if (o.dot) { const pu = (o.pulse || 0) % 1; X.strokeStyle = P.hi; X.globalAlpha *= 1 - pu; X.lineWidth = 4; X.beginPath(); X.arc(w / 2 - 62, 0, 38 + 34 * pu, 0, 6.2832); X.stroke(); X.globalAlpha /= Math.max(0.001, 1 - pu);
      X.fillStyle = '#fff'; X.beginPath(); X.arc(w / 2 - 62, 0, 12, 0, 6.2832); X.fill(); }
    else if (icon) icon(X, w / 2 - 62, 2, 0.95, P.onAcc);
    ctx.text(X, label, w / 2 - 122, 19, { family: 'display', weight: 700, size: 54, align: 'right', color: P.ink });
    X.restore();
  };

  MOTION.scene({
    id: 'phone',
    transition: { type: clockWipe, dur: 0.7 },
    setup(ctx) {
      const { THREE, P } = ctx; ACC = P.acc;
      // ── الصفحة الافتراضية مرة وحدة
      const home = ctx.img('home'), pg = (this.page = document.createElement('canvas')); pg.width = SW_PX; pg.height = VH;
      const g = pg.getContext('2d'); g.fillStyle = '#F3F6F7'; g.fillRect(0, 0, SW_PX, VH);
      g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(SW_PX, 0); g.lineTo(SW_PX, HERO_H - 96); g.arcTo(SW_PX, HERO_H, SW_PX - 96, HERO_H, 96); g.lineTo(96, HERO_H); g.arcTo(0, HERO_H, 0, HERO_H - 96, 96); g.closePath(); g.clip();
      g.drawImage(home, 0, 0, SW_PX, HERO_H, 0, 0, SW_PX, HERO_H); g.restore();
      g.drawImage(home, 0, OWN0, SW_PX, OWN_H, 0, B0, SW_PX, OWN_H);

      // ── الجوال (منقول من نموذج device3d.html — نفس موشن الكراج)
      const st = (this.st = ctx.stage3D({ fov: 30, camera: [0, 0, 5.3], env: 'room', tone: 'aces', exposure: 1.0 }));
      const key = new THREE.DirectionalLight(0xffffff, 2.0); key.position.set(3, 5, 6); st.scene.add(key);
      const rim = new THREE.DirectionalLight(new THREE.Color(P.acc), 2.6); rim.position.set(-5, 2, -4); st.scene.add(rim);
      const rim2 = new THREE.DirectionalLight(new THREE.Color(P.hi), 1.1); rim2.position.set(5, -1.5, -3); st.scene.add(rim2);
      st.scene.add(new THREE.AmbientLight(0xffffff, 0.12));
      this.scr = document.createElement('canvas'); this.scr.width = SW_PX; this.scr.height = SH_PX; this.sx = this.scr.getContext('2d');
      this.tex = new THREE.CanvasTexture(this.scr); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
      const shape = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
      const rig = (this.rig = new THREE.Group()); st.add(rig);
      const ti = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#2b3135'), metalness: 0.9, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.25, envMapIntensity: 1.0 });
      rig.add(new THREE.Mesh(new ctx.RoundedBoxGeometry(BW, BH, BD, 8, 0.1), ti));
      const front = new THREE.Mesh(new THREE.ShapeGeometry(shape(BW - 0.012, BH - 0.012, 0.095), 24), new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.3 }));
      front.position.z = BD / 2 + 0.0005; rig.add(front);
      const sg = new THREE.ShapeGeometry(shape(SW, SH, 0.07), 24), sp = sg.attributes.position, uv = [];
      for (let i = 0; i < sp.count; i++) uv.push(sp.getX(i) / SW + 0.5, sp.getY(i) / SH + 0.5);
      sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      const screen = (this.screen = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false })));
      screen.position.z = BD / 2 + 0.001; rig.add(screen);
      const glass = new THREE.Mesh(new THREE.ShapeGeometry(shape(BW - 0.012, BH - 0.012, 0.095), 24),
        new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.08, transparent: true, opacity: 0.06, clearcoat: 0.5, clearcoatRoughness: 0.15, envMapIntensity: 0.35 }));
      glass.position.z = BD / 2 + 0.002; rig.add(glass);
      const isl = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.15, 6, 16), new THREE.MeshBasicMaterial({ color: 0x000000 }));
      isl.rotation.z = Math.PI / 2; isl.scale.z = 0.05; isl.position.set(0, SH / 2 - 0.05, BD / 2 + 0.0015); rig.add(isl);
      const btn = (x, y, h) => { const b = new THREE.Mesh(new ctx.RoundedBoxGeometry(0.012, h, 0.03, 3, 0.005), ti); b.position.set(x, y, 0); rig.add(b); };
      btn(-BW / 2 - 0.004, 0.38, 0.06); btn(-BW / 2 - 0.004, 0.26, 0.11); btn(-BW / 2 - 0.004, 0.12, 0.11); btn(BW / 2 + 0.004, 0.2, 0.18);
      const bump = new THREE.Mesh(new ctx.RoundedBoxGeometry(0.36, 0.38, 0.03, 6, 0.06), new THREE.MeshPhysicalMaterial({ color: 0x1c2124, metalness: 0.4, roughness: 0.2, clearcoat: 1 }));
      bump.position.set(-BW / 2 + 0.22, BH / 2 - 0.23, -BD / 2 - 0.012); rig.add(bump);
      for (const [x, y] of [[-0.07, 0.08], [-0.07, -0.08], [0.08, 0]]) {
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.03, 32), new THREE.MeshPhysicalMaterial({ color: 0x0a0a0c, metalness: 0.8, roughness: 0.05, clearcoat: 1 }));
        l.rotation.x = Math.PI / 2; l.position.set(bump.position.x + x, bump.position.y + y, -BD / 2 - 0.03); rig.add(l);
      }

      // ── الكابشن: مقاس يناسب العرض (940 بكسل) — تخطيطات ثابتة
      const M = document.createElement('canvas').getContext('2d');
      const fit = (str, size) => { M.font = ctx.font('display', 700, size); const w = M.measureText(str).width; const s = Math.min(size, Math.floor(size * 940 / w)); return ctx.text.layout(M, str, { family: 'display', weight: 700, size: s, maxWidth: 2000 }); };
      this.cap = {
        l3a: fit('سوّ صفحة لشركتك', 104), l3b: fit('في الدليل', 104),
        l4a: fit('استقبل الطلبات أونلاين', 98), l4b: fit('وتابعها مباشرة', 98),
        l5a: fit('الرسائل والسير الذاتية', 98), l5b: fit('كلها في مكان واحد', 98),
        l6: fit('أنشئ شركتك الحين', 112),
      };
      this.word = ctx.text.layout(M, 'Any Business', { family: 'num', weight: 800, size: 132 });
    },

    draw(t, lt, ctx) {
      const { X, P, at, kf, E, THREE } = ctx;
      const W = (l, i) => ctx.wordTime(l, i).s, SPAN = l => ctx.lineSpan(l);
      const S0 = ctx.scene.start;
      const L3 = W('l3', 0), L4 = W('l4', 0), L5 = W('l5', 0), L6 = W('l6', 0);
      const tSpin0 = SPAN('l5').e - 0.08, tSpin1 = L6 + 0.18;            // لفة كاملة بين l5 و l6
      const tTap = W('l6', 2) + 0.36, tDive = W('l6', 3) - 0.1, tIris = W('l6', 3) + 0.05;
      const e = 0.001, TAU = Math.PI * 2;

      /* ── الخلفية ── */
      window.AB.bg(ctx, X, t, { pulse: 0.7 });
      const fl = X.createRadialGradient(540, 1640, 0, 540, 1640, 560); fl.addColorStop(0, 'rgba(111,220,201,0.16)'); fl.addColorStop(1, 'rgba(111,220,201,0)');
      X.fillStyle = fl; X.fillRect(0, 1000, 1080, 920);

      /* ── وضع الجوال: يدخل، وكل قص = زاوية جديدة ── */
      const ry = kf(t, [[S0 - 0.35, -1.05], [S0 + 0.5, -0.26, 'expoOut'], [L4 - e, -0.12, 'linear'], [L4, 0.2], [L5 - e, 0.12, 'linear'], [L5, -0.24],
        [tSpin0, -0.16, 'linear'], [tSpin1, TAU - 0.1, 'expoInOut'], [tDive, TAU - 0.04, 'linear'], [tIris + 0.4, TAU, 'cubicIn']]);
      const rx = kf(t, [[S0 - 0.35, 0.5], [S0 + 0.5, 0.08, 'expoOut'], [L4 - e, 0.05, 'linear'], [L4, 0.1], [L5 - e, 0.07, 'linear'], [L5, 0.04], [tSpin1, 0.05, 'linear'], [tIris + 0.4, 0, 'cubicIn']]);
      const rz = kf(t, [[S0 - 0.35, -0.22], [S0 + 0.5, 0.02, 'expoOut'], [tIris, 0, 'linear']]);
      const py = kf(t, [[S0 - 0.35, -2.7], [S0 + 0.55, 0, 'expoOut']]);
      this.rig.rotation.set(rx + 0.012 * Math.sin(lt * 0.9), ry + 0.018 * Math.cos(lt * 0.7), rz);
      const lift = kf(t, [[tSpin0, -0.2], [tSpin1, -0.04, 'expoInOut']]);   // l6: الجوال يرتفع عشان الزر يبعد عن أزرار المنصة
      this.rig.position.set(0, lift + py + 0.01 * Math.sin(lt * 1.1), 0);
      this.rig.updateMatrixWorld(true);
      const signup = ry > Math.PI;                                          // الوجه ورا وقت اللفة ← نبدّل الصفحة بدون ما ينشاف
      const scroll = signup ? 0 : kf(t, [[S0, 0], [W('l3', 1), 0, 'linear'], [W('l3', 3), 120, 'cubicInOut']]);
      const world = (fx, fy) => this.screen.localToWorld(new THREE.Vector3((fx - 0.5) * SW, (0.5 - fy) * SH, 0.002));

      /* ── الكاميرا: بعيد ← ينزل على القسم ← قص أقرب (l4) ← قص ثالث (l5) ← يرجع للفة ← الزر ← يغوص ── */
      const fV = kf(t, [[S0, 1250], [W('l3', 1) + 0.1, 1250, 'linear'], [W('l3', 3), 1700, 'expoInOut'], [L4 - e, 1760, 'linear'], [L4, ROW[1]], [L5 - e, ROW[1]], [L5, ROW[2]],
        [tSpin0, ROW[2]], [tSpin1, 1700, 'linear'], [tTap - 0.5, SUBMIT.y, 'cubicInOut']]);
      const fX = kf(t, [[S0, 0.5], [L4 - e, 0.5], [L4, 0.56], [L5 - e, 0.56], [L5, 0.46], [tSpin0, 0.46], [tSpin1, 0.5, 'linear']]);
      const kz = kf(t, [[S0, 0], [W('l3', 1) + 0.1, 0, 'linear'], [W('l3', 3), 0.42, 'expoInOut'], [L4 - e, 0.47, 'linear'], [L4, 0.64], [L5 - e, 0.69, 'linear'], [L5, 0.6], [tSpin0 - 0.1, 0.65, 'linear'],
        [tSpin1 - 0.05, 0, 'expoInOut'], [tTap - 0.55, 0, 'linear'], [tTap - 0.1, 0.06, 'cubicInOut'], [tDive, 0.1, 'linear'], [tIris + 0.32, 1, 'expoIn']]);
      const closeD = kf(t, [[S0, 2.35], [tDive, 2.35], [tIris + 0.32, 0.5, 'expoIn']]);
      const fy = (fV - scroll) / SH_PX, fw = world(fX, Math.min(0.98, Math.max(0.02, fy)));
      const baseD = 4.7, dist = baseD + (closeD - baseD) * kz;
      const offY = 270 * dist * 0.2679 / 960 * Math.min(1, kz * 2.2) * (1 - at(t, tDive, tIris + 0.15, 'cubicInOut'));   // النقطة تطلع تحت النص (فوق للكابشن والكبسولات)
      const tx = fw.x * kz, ty = 0.02 + (fw.y - 0.02) * kz + offY;
      const cam = this.st.camera; cam.position.set(tx, ty, dist); cam.lookAt(tx, ty, 0); cam.updateMatrixWorld(true);
      const proj = v => { const p = v.clone().project(cam); return [(p.x + 1) * 540, (1 - p.y) * 960]; };
      const rowPos = (i) => proj(world(0.52, (ROW[i] - scroll) / SH_PX));

      /* ── الشاشة ── */
      const Y = this.sx;
      if (!signup) {
        Y.drawImage(this.page, 0, scroll, SW_PX, SH_PX, 0, 0, SW_PX, SH_PX);
        const hl = [[W('l3', 4) - 0.15, L4], [L4, L5], [L5, tSpin0 + 0.3]];
        hl.forEach(([a, b], i) => {
          const k = (i === 0 ? at(t, a, a + 0.3, 'expoOut') : (t >= a ? 1 : 0)) * (t < b ? 1 : 0); if (k <= 0) return;
          const cy = ROW[i] - scroll;
          Y.save(); Y.globalAlpha = k; Y.fillStyle = 'rgba(111,220,201,0.16)'; rr(Y, 66, cy - 60, 1047, 120, 30); Y.fill();
          Y.strokeStyle = P.acc; Y.lineWidth = 6; rr(Y, 66, cy - 60, 1047, 120, 30); Y.stroke(); Y.restore();
        });
        const act = t < L4 ? 0 : t < L5 ? 1 : 2, ksp = at(t, W('l3', 4) - 0.15, W('l3', 4) + 0.35, 'cubicOut') * (1 - at(t, tSpin0 - 0.1, tSpin0 + 0.15, 'linear'));
        if (ksp > 0) { const cy = ROW[act] - scroll; Y.save(); Y.fillStyle = `rgba(4,16,20,${(t < L4 ? 0.55 : 0.72) * ksp})`; Y.beginPath(); Y.rect(0, 0, SW_PX, SH_PX); rr(Y, 66, cy - 60, 1047, 120, 30); Y.fill('evenodd'); Y.restore(); }
      } else {
        Y.fillStyle = '#F3F6F7'; Y.fillRect(0, 0, SW_PX, SH_PX);
        Y.drawImage(ctx.img('signup'), 0, 0, SW_PX, SH_PX, 0, 0, SW_PX, SH_PX);
        const fk = at(t, tTap, tTap + 0.05) * (1 - at(t, tTap + 0.05, tTap + 0.5));
        if (fk > 0) { Y.save(); Y.globalAlpha = 0.4 * fk; Y.fillStyle = '#fff'; rr(Y, 135, 1950, 909, 168, 40); Y.fill(); Y.restore(); }
        const kr = at(t, tTap, tTap + 0.6, 'expoOut');
        if (t > tTap && kr < 1) { Y.save(); Y.globalAlpha = 0.5 * (1 - kr); Y.strokeStyle = P.acc; Y.lineWidth = 10; rr(Y, 135 - 30 * kr, 1950 - 30 * kr, 909 + 60 * kr, 168 + 60 * kr, 44); Y.stroke(); Y.restore(); }
      }
      this.tex.needsUpdate = true;

      /* ── 3D ── */
      this.st.draw(X);

      /* ── 2D فوق ── */
      const zoomed = Math.min(1, kz * 1.6) * (1 - at(t, tIris - 0.2, tIris, 'linear'));
      if (zoomed > 0.01) { const tg = X.createLinearGradient(0, 120, 0, 820); tg.addColorStop(0, 'rgba(10,31,38,0.97)'); tg.addColorStop(0.62, 'rgba(10,31,38,0.9)'); tg.addColorStop(1, 'rgba(10,31,38,0)');
        X.save(); X.globalAlpha = zoomed; X.fillStyle = tg; X.fillRect(0, 0, 1080, 820); X.restore(); }

      // الكابشن: سطرين، كلمة كلمة مع الصوت، ويقعد بعد آخر كلمة (وعند القص يتبدّل مع القص)
      const cap = (L, line, from, y, acc, out) => {
        if (t < W(line, from) - 0.1) return; const ko = at(t, out, out + 0.4, 'cubicInOut'); if (ko >= 1) return;
        ctx.text.drawLayout(X, L, 540, y, { perWord: (i) => { const w = ctx.wordTime(line, from + i), k = at(t, w.s - 0.07, w.s + 0.24, 'expoOut');
          return { clipUp: 1, dy: (1 - k) * 110 - ko * 40, alpha: (k > 0.001 ? 1 : 0) * (1 - ko), color: acc.includes(i) ? P.acc : P.ink }; } });
      };
      if (t < L4) { cap(this.cap.l3a, 'l3', 0, 300, [2], SPAN('l3').e + 0.6); cap(this.cap.l3b, 'l3', 3, 425, [1], SPAN('l3').e + 0.6); }
      if (t >= L4 && t < L5) { cap(this.cap.l4a, 'l4', 0, 300, [2], 1e9); cap(this.cap.l4b, 'l4', 3, 425, [1], 1e9); }
      if (t >= L5) { const o5 = Math.min(SPAN('l5').e + 0.35, L6 - 0.45); cap(this.cap.l5a, 'l5', 0, 300, [], o5); cap(this.cap.l5b, 'l5', 3, 425, [3], o5); }
      if (t >= L6 - 0.1) cap(this.cap.l6, 'l6', 0, 330, [1], tDive - 0.05);

      // السطر النشط يطلع من الشاشة ككرت كبير يطفو (نفس بكسلات الموقع، مقروء) — ينزل لمكانه قبل كل قص
      const popRow = (i, tIn, tOut) => {
        if (t < tIn || t > tOut + 0.32) return null;
        const cyP = (ROW[i] - scroll) / SH_PX, pL = proj(world(66 / SW_PX, cyP)), pR = proj(world(1113 / SW_PX, cyP));
        const w0 = Math.hypot(pR[0] - pL[0], pR[1] - pL[1]), c0 = [(pL[0] + pR[0]) / 2, (pL[1] + pR[1]) / 2];
        const k = at(t, tIn, tIn + 0.55, 'expoOut'), ko = at(t, tOut, tOut + 0.3, 'cubicInOut');
        const TY = Math.max(800, c0[1] - 330), m = k * (1 - ko), W1 = 980;
        const cx = c0[0] + (540 - c0[0]) * m, cy = c0[1] + (TY - c0[1]) * m, w = w0 + (W1 - w0) * m, h = w * 120 / 1047;
        X.save(); X.globalAlpha = Math.min(1, k * 4) * (1 - at(t, tOut + 0.2, tOut + 0.32));
        X.save(); X.shadowColor = 'rgba(0,0,0,0.55)'; X.shadowBlur = 70 * m; X.shadowOffsetY = 30 * m; X.fillStyle = '#0A1F26'; rr(X, cx - w / 2, cy - h / 2, w, h, h * 0.25); X.fill(); X.restore();
        X.save(); rr(X, cx - w / 2, cy - h / 2, w, h, h * 0.25); X.clip(); X.drawImage(this.page, 66, ROW[i] - 60, 1047, 120, cx - w / 2, cy - h / 2, w, h);
        X.fillStyle = `rgba(111,220,201,${0.1 * m})`; X.fillRect(cx - w / 2, cy - h / 2, w, h); X.restore();
        X.strokeStyle = P.acc; X.lineWidth = 2 + 3 * m; rr(X, cx - w / 2, cy - h / 2, w, h, h * 0.25); X.stroke();
        X.restore();
        return { cx, cy, w, h, m };
      };
      popRow(0, W('l3', 4) - 0.12, L4 - 0.32);
      const c4 = popRow(1, L4 + 0.04, L5 - 0.32), c5 = popRow(2, L5 + 0.04, tSpin0 - 0.22);

      // l4: كبسولتين تلتصق بحافة الكرت: أونلاين (يمين) · مباشرة بنقطة حيّة (يسار)
      if (c4 && t < L5) {
        const ko = at(t, L5 - 0.32, L5 - 0.08, 'cubicIn'), y = c4.cy - c4.h / 2 - 62;
        X.save(); X.globalAlpha = 1 - ko;
        chip(ctx, X, c4.cx + c4.w / 2 - 190, y, 'أونلاين', IC.bag, at(t, W('l4', 2) - 0.06, W('l4', 2) + 0.4, 'expoOut'));
        chip(ctx, X, c4.cx - c4.w / 2 + 185, y, 'مباشرة', null, at(t, W('l4', 4) - 0.06, W('l4', 4) + 0.4, 'expoOut'), { dot: true, pulse: Math.max(0, t - W('l4', 4)) * 1.3 });
        X.restore();
      }
      // l5: رسالة (يمين) + سيرة ذاتية (يسار) فوق الكرت ← يندمجون بمربع وارد واحد بالنص
      if (c5) {
        const tAll = W('l5', 3), tOne = W('l5', 6), ko = at(t, tSpin0 - 0.32, tSpin0 - 0.05, 'cubicIn'), cyI = c5.cy - c5.h / 2 - 175;
        const mg = at(t, tAll - 0.05, tAll + 0.45, 'expoInOut');
        const icon = (tt, hx, draw, label) => {
          const k = at(t, tt - 0.05, tt + 0.45, 'expoOut'); if (k <= 0) return;
          const x0 = hx, y0 = cyI + 60 * (1 - k), xx = x0 + (540 - x0) * mg;
          X.save(); X.globalAlpha = Math.min(1, k * 1.6) * (1 - mg) * (1 - ko);
          const s = (0.9 + 0.1 * k) * (1 - 0.3 * mg); X.translate(xx, y0); X.scale(s, s);
          X.save(); X.shadowColor = 'rgba(0,0,0,0.45)'; X.shadowBlur = 40; X.shadowOffsetY = 14; X.fillStyle = 'rgba(9,30,37,0.9)'; rr(X, -95, -95, 190, 190, 52); X.fill(); X.restore();
          X.strokeStyle = 'rgba(111,220,201,0.5)'; X.lineWidth = 2.5; rr(X, -95, -95, 190, 190, 52); X.stroke();
          draw(X, 0, -16, 1.6, P.acc);
          ctx.text(X, label, 0, 64, { family: 'display', weight: 600, size: 30, color: '#CFEDE7' });
          X.restore();
        };
        icon(W('l5', 0), c5.cx + c5.w / 2 - 150, IC.chat, 'الرسائل');
        icon(W('l5', 1), c5.cx - c5.w / 2 + 150, IC.doc, 'السير الذاتية');
        const k1 = at(t, tAll + 0.2, tAll + 0.6, 'expoOut');
        if (k1 > 0) {
          const pu = at(t, tOne - 0.04, tOne + 0.1) * (1 - at(t, tOne + 0.1, tOne + 0.5, 'cubicOut'));
          X.save(); X.globalAlpha = Math.min(1, k1 * 1.5) * (1 - ko); X.translate(540, cyI); const s = (0.85 + 0.15 * k1) * (1 + 0.06 * pu); X.scale(s, s);
          X.save(); X.shadowColor = 'rgba(111,220,201,0.5)'; X.shadowBlur = 50 + 40 * pu; X.fillStyle = P.acc; rr(X, -105, -105, 210, 210, 58); X.fill(); X.restore();
          IC.tray(X, 0, 2, 1.8, P.onAcc);
          X.restore();
          const kr = at(t, tOne, tOne + 0.6, 'expoOut');
          if (kr > 0 && kr < 1) { X.save(); X.globalAlpha = (1 - kr) * 0.7 * (1 - ko); X.strokeStyle = P.acc; X.lineWidth = 6; X.beginPath(); X.arc(540, cyI, 115 + 150 * kr, 0, 6.2832); X.stroke(); X.restore(); }
        }
      }

      // l6: إصبع يضغط «إنشاء الحساب»
      if (signup) {
        const [bx, by] = proj(world(SUBMIT.x / SW_PX, SUBMIT.y / SH_PX)), s = tTap - 0.62, e2 = tTap + 0.55;
        if (t > s && t < e2) {
          const km = at(t, s, tTap - 0.05, 'cubicInOut'), x = 900 + (bx + 60 - 900) * km, y = 1580 + (by + 26 - 1580) * km;
          const press = at(t, tTap - 0.05, tTap) * (1 - at(t, tTap + 0.08, tTap + 0.22)), fa = 1 - at(t, tTap + 0.3, e2);
          X.save(); X.globalAlpha = fa;
          X.fillStyle = 'rgba(255,255,255,0.42)'; X.beginPath(); X.arc(x, y, 44 * (1 - 0.2 * press), 0, 6.283); X.fill();
          X.strokeStyle = 'rgba(255,255,255,0.95)'; X.lineWidth = 4; X.beginPath(); X.arc(x, y, 50 * (1 - 0.2 * press), 0, 6.283); X.stroke(); X.restore();
        }
      }

      /* ── كرت الختام: ينفتح من الزر بدائرة ── */
      if (t >= tIris) {
        const [bx, by] = signup ? proj(world(SUBMIT.x / SW_PX, SUBMIT.y / SH_PX)) : [540, 960];
        const kI = at(t, tIris, tIris + 0.5, 'expoIn'), R = 30 + 2300 * kI;
        X.save(); X.beginPath(); X.arc(bx, by, R, 0, 6.2832); X.clip();
        window.AB.bg(ctx, X, t, { pulse: 1 });
        const tA = W('l6', 4), tB = W('l6', 5);
        // الشعار
        const kL = at(t, tIris + 0.12, tIris + 0.75, 'expoOut');
        if (kL > 0) {
          const gl = X.createRadialGradient(540, 700, 0, 540, 700, 430); gl.addColorStop(0, `rgba(111,220,201,${0.36 * kL})`); gl.addColorStop(1, 'rgba(111,220,201,0)');
          X.fillStyle = gl; X.fillRect(0, 260, 1080, 900);
          const s = 0.8 + 0.2 * kL, sz = 270 * s;
          X.save(); X.globalAlpha = Math.min(1, kL * 1.5); X.shadowColor = 'rgba(0,0,0,0.45)'; X.shadowBlur = 50; X.shadowOffsetY = 20;
          X.drawImage(ctx.img('logo'), 540 - sz / 2, 700 - sz / 2 + 30 * (1 - kL), sz, sz); X.restore();
        }
        // الاسم مع الصوت
        ctx.text.drawLayout(X, this.word, 540, 1010, { perWord: (i) => { const k = at(t, (i ? tB : tA) - 0.06, (i ? tB : tA) + 0.32, 'expoOut'); return { clipUp: 1, dy: (1 - k) * 150, alpha: k > 0.001 ? 1 : 0, color: P.ink }; } });
        // الشارة
        const kb = at(t, tB + 0.2, tB + 0.6, 'expoOut');
        if (kb > 0) {
          const bw = 520, bh = 84, byy = 1118 + 24 * (1 - kb);
          X.save(); X.globalAlpha = kb; X.fillStyle = 'rgba(255,255,255,0.08)'; rr(X, 540 - bw / 2, byy - bh / 2, bw, bh, bh / 2); X.fill();
          X.strokeStyle = 'rgba(255,255,255,0.16)'; X.lineWidth = 2; X.stroke();
          X.fillStyle = P.hi; X.beginPath(); X.arc(540 + bw / 2 - 52, byy, 10, 0, 6.2832); X.fill();
          ctx.text(X, 'دليل الأعمال في قطر', 540 - 18, byy + 14, { family: 'display', weight: 600, size: 40, color: '#CFEDE7' }); X.restore();
        }
        // خانة البحث: «Any Business» ينكتب (نفس خانة الهوك)
        const ks = at(t, tB + 0.35, tB + 0.75, 'expoOut');
        if (ks > 0) {
          const q = 'Any Business', n = Math.round(q.length * at(t, tB + 0.6, tB + 1.05, 'linear')), cy = 1275 + 30 * (1 - ks);
          X.save(); X.globalAlpha = ks;
          X.save(); X.shadowColor = 'rgba(0,0,0,0.35)'; X.shadowBlur = 50; X.shadowOffsetY = 18; X.fillStyle = '#FFFFFF'; rr(X, 540 - 380, cy - 62, 760, 124, 62); X.fill(); X.restore();
          window.AB.lens(X, 540 + 380 - 62, cy - 5, 0.85, P.clay);
          if (n > 0) ctx.text(X, q.slice(0, n), 540 + 380 - 112, cy + 17, { family: 'num', weight: 700, size: 50, align: 'right', color: '#0F2530', dir: 'ltr' });
          if (n < q.length && Math.floor(t * 4) % 2 === 0) { X.font = ctx.font('num', 700, 50); const qw = X.measureText(q.slice(0, n)).width; X.fillStyle = P.clay; X.fillRect(540 + 380 - 118 - qw, cy - 29, 5, 58); }
          X.restore();
        }
        // زر «أنشئ شركتك» (نفس زر الموقع: أبيض + دائرة زائد)
        const kc = at(t, tB + 0.9, tB + 1.3, 'expoOut');
        if (kc > 0) {
          const cy = 1428 + 24 * (1 - kc), w = 480, h = 108;
          X.save(); X.globalAlpha = kc; X.fillStyle = P.acc; rr(X, 540 - w / 2, cy - h / 2, w, h, h / 2); X.fill();
          IC.plus(X, 540 + w / 2 - 66, cy, 1.25, P.onAcc);
          ctx.text(X, 'أنشئ شركتك', 540 - 36, cy + 17, { family: 'display', weight: 700, size: 48, color: P.onAcc }); X.restore();
        }
        X.restore();
        if (kI < 1) { X.save(); X.strokeStyle = P.acc; X.lineWidth = 10; X.globalAlpha = 1 - kI * 0.6; X.beginPath(); X.arc(bx, by, R, 0, 6.2832); X.stroke(); X.restore(); }
      }
    },
  });
})();
