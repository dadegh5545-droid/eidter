/* 2 · الجوال — لقطة وحدة بلا قطع (ونشوت): آيفون ثلاثي الأبعاد حقيقي (معدن تيتانيوم أسود + زجاج + جزيرة + أزرار + كاميرات)
   وعلى شاشته موقع الكراج الحقيقي (لقطات web/ و web2/) يتمرّر مع الكلام:
   l2 يطلع من تحت ويلف · l3 الرابط ينكتب · l4 الكاميرا تقرّب على «Booking Now» وإصبع يضغط · l5 فقاعة الواتساب
   l6 الشاشة تنزل لقائمة الخدمات وكل خدمة تطير من سطرها لكبسولة فوق · l7 خطوات الشغل: الأرقام 1·2·3 تنطبع على مربعاتهم الحمرا
   l8 التواصل والدوام · وبالأخير الكاميرا تدخل نقطة حمرا (23 زوم داخل النقطة) ← كرت الختام.
   الأرقام والكلام على الشاشة كلها من facts.md. نموذج الآيفون منقول من motion/device3d.html (نفس البلقن). */
(() => {
  const SW_PX = 1179, SH_PX = 2527;                         // كانفس الشاشة (نسبة شاشة الآيفون 0.4666)
  const A_H = 7777, B_H = 3132, C_H = 3003;                 // صفحة افتراضية: الموقع (لين قائمة الخدمات) ← شريط خطوات الشغل ← شريط التواصل
  const B0 = A_H, C0 = A_H + B_H;
  const BTN = { x: 60, y: 1614, w: 455, h: 162 };           // زر Booking Now بلقطة الموقع
  const ROWS = [6381, 6495, 6609];                          // Engine Work · Denting · Painting
  const SQ = [360, 1368, 2229], SQX = 591;                  // مربعات خطوات الشغل الحمرا (مراكزها)
  const STREET = 976, HOURS = [2488, 2605];                 // سطر Street 16 وأسطر الدوام بشريط التواصل
  const ABOUT = 5250, WORK_S = [0, 280, 605], CONTACT_S = 476;
  const BW = 0.716, BH = 1.466, BD = 0.083, SW = BW - 0.06, SH = BH - 0.06;

  const rr = (Y, x, y, w, h, r) => { Y.beginPath(); Y.moveTo(x + r, y); Y.arcTo(x + w, y, x + w, y + h, r); Y.arcTo(x + w, y + h, x, y + h, r); Y.arcTo(x, y + h, x, y, r); Y.arcTo(x, y, x + w, y, r); Y.closePath(); };

  MOTION.scene({
    id: 'phone',
    setup(ctx) {
      const { THREE, P } = ctx;
      const st = (this.st = ctx.stage3D({ fov: 30, camera: [0, 0.1, 5], env: 'room', tone: 'aces', exposure: 1.0 }));
      const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(3, 5, 6); st.scene.add(key);
      const rim = new THREE.DirectionalLight(new THREE.Color(P.acc), 2.2); rim.position.set(-5, 2, -4); st.scene.add(rim);
      const rim2 = new THREE.DirectionalLight(new THREE.Color(P.acc), 1.2); rim2.position.set(5, -1.5, -3); st.scene.add(rim2);
      st.scene.add(new THREE.AmbientLight(0xffffff, 0.12));

      // الشاشة: كانفس يتبدل كل فريم
      this.scr = document.createElement('canvas'); this.scr.width = SW_PX; this.scr.height = SH_PX; this.sx = this.scr.getContext('2d');
      this.tex = new THREE.CanvasTexture(this.scr); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;

      const shape = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
      const rig = (this.rig = new THREE.Group()); st.add(rig);
      const ti = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#2a2b30'), metalness: 0.9, roughness: 0.32, clearcoat: 0.35, clearcoatRoughness: 0.25, envMapIntensity: 1.0 });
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
      const bump = new THREE.Mesh(new ctx.RoundedBoxGeometry(0.36, 0.38, 0.03, 6, 0.06), new THREE.MeshPhysicalMaterial({ color: 0x1c1d20, metalness: 0.4, roughness: 0.2, clearcoat: 1 }));
      bump.position.set(-BW / 2 + 0.22, BH / 2 - 0.23, -BD / 2 - 0.012); rig.add(bump);
      for (const [x, y] of [[-0.07, 0.08], [-0.07, -0.08], [0.08, 0]]) {
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.03, 32), new THREE.MeshPhysicalMaterial({ color: 0x0a0a0c, metalness: 0.8, roughness: 0.05, clearcoat: 1 }));
        l.rotation.x = Math.PI / 2; l.position.set(bump.position.x + x, bump.position.y + y, -BD / 2 - 0.03); rig.add(l);
      }
      this.v3 = new THREE.Vector3();
      // الكبسولات والكابشن: تخطيطات ثابتة تنحسب مرة
      const X = document.createElement('canvas').getContext('2d');   // ctx.X ما يكون جاهز بالـsetup
      this.caps = {
        l2: ctx.text.layout(X, 'احجز موعدك وانت بمكانك', { family: 'display', weight: 800, size: 84 }),
        l3: ctx.text.layout(X, 'ادخل موقع كراج العروج', { family: 'display', weight: 800, size: 84 }),
        l4: ctx.text.layout(X, 'اضغط: احجز الحين', { family: 'display', weight: 800, size: 92 }),
        l5: ctx.text.layout(X, 'يفتح لك الواتساب على طول', { family: 'display', weight: 800, size: 80 }),
        l8a: ctx.text.layout(X, 'شارع 16 بالمنطقة الصناعية', { family: 'display', weight: 800, size: 80 }),
        l8b: ctx.text.layout(X, 'دوامنا كل يوم', { family: 'display', weight: 800, size: 96 }),
      };
    },

    draw(t, lt, ctx) {
      const { X, P, at, kf, E, THREE } = ctx;
      const W = (l, i) => ctx.wordTime(l, i).s, WE = (l, i) => ctx.wordTime(l, i).e, SPAN = (l) => ctx.lineSpan(l);
      const S0 = ctx.scene.start, S1 = ctx.scene.end;
      const tTap = (W('l4', 1) + W('l4', 2)) / 2;

      /* ── 2D تحت: ستوديو غامق وإضاءة حمرا ورا الجوال ── */
      X.fillStyle = P.bg; X.fillRect(0, 0, 1080, 1920);
      const g = X.createRadialGradient(540, 1060, 30, 540, 1060, 900);
      g.addColorStop(0, 'rgba(176,20,27,0.55)'); g.addColorStop(0.5, 'rgba(176,20,27,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
      X.save(); X.globalAlpha = 0.07; X.strokeStyle = P.ink; X.lineWidth = 2;
      for (let i = 0; i < 9; i++) { const y = 1660 + i * i * 9; X.beginPath(); X.moveTo(0, y); X.lineTo(1080, y); X.stroke(); }
      X.restore();

      /* ── وضع الجوال (كل مفتاح على كلمة) ── */
      const l5s = W('l5', 0), l6s = W('l6', 0), l7s = W('l7', 0), l8s = W('l8', 0);
      const ry = kf(t, [[S0, -1.2], [S0 + 1.15, -0.4, 'expoOut'], [W('l3', 0) - 0.1, -0.33, 'linear'], [W('l3', 0) + 0.6, -0.12], [W('l4', 0), -0.08, 'linear'], [W('l4', 0) + 0.55, 0],
        [l5s + 0.1, 0, 'linear'], [l5s + 0.8, 0.34], [l6s - 0.5, 0.3, 'linear'], [l6s + 0.25, -0.24], [l7s - 0.35, -0.22, 'linear'], [l7s + 0.35, 0.2], [l8s - 0.35, 0.18, 'linear'], [l8s + 0.35, -0.2], [S1, -0.14, 'linear']]);
      const rx = kf(t, [[S0, 0.55], [S0 + 1.15, 0.1, 'expoOut'], [W('l4', 0), 0.06, 'linear'], [W('l4', 0) + 0.55, 0], [l5s + 0.8, 0.07], [S1, 0.05, 'linear']]);
      const rz = kf(t, [[S0, -0.22], [S0 + 1.15, 0.02, 'expoOut'], [S1, 0, 'linear']]);
      const py = kf(t, [[S0, -2.3], [S0 + 1.05, 0, 'expoOut']]);
      const px = kf(t, [[l5s + 0.1, 0], [l5s + 0.8, -0.27], [SPAN('l5').e + 0.2, -0.27, 'linear'], [l6s + 0.1, 0]]);
      const drift = 0.012 * Math.sin(lt * 1.1);
      this.rig.rotation.set(rx + 0.015 * Math.sin(lt * 0.9), ry + 0.02 * Math.cos(lt * 0.7), rz);
      this.rig.position.set(px, py + drift, 0);
      this.rig.updateMatrixWorld(true);
      const world = (fx, fy) => this.screen.localToWorld(new THREE.Vector3((fx - 0.5) * SW, (0.5 - fy) * SH, 0.002));

      /* ── التمرير (صفحة افتراضية) ── */
      const scroll = kf(t, [[0, 0], [l6s - 0.42, 0, 'linear'], [l6s + 0.25, ABOUT], [l7s - 0.32, ABOUT, 'linear'], [l7s + 0.05, B0 + WORK_S[0]],
        [W('l7', 2) - 0.2, B0 + WORK_S[0], 'linear'], [W('l7', 2) + 0.3, B0 + WORK_S[1]], [W('l7', 5) - 0.15, B0 + WORK_S[1], 'linear'], [W('l7', 5) + 0.35, B0 + WORK_S[2]],
        [l8s - 0.32, B0 + WORK_S[2], 'linear'], [l8s + 0.05, C0], [W('l8', 4) - 0.25, C0, 'linear'], [W('l8', 4) + 0.25, C0 + CONTACT_S]]);

      /* ── الكاميرا: بعد ثابت + تقريب على الزر وقت l4 ── */
      const btnFx = (BTN.x + BTN.w / 2) / SW_PX, btnFy = (BTN.y + BTN.h / 2 - scroll) / SH_PX;
      const bw = world(btnFx, btnFy);
      const kz = kf(t, [[W('l4', 0) - 0.08, 0], [W('l4', 0) + 0.55, 1, 'expoInOut'], [l5s + 0.15, 1, 'linear'], [l5s + 0.85, 0, 'cubicInOut']]);
      const baseD = kf(t, [[S0, 5.1], [W('l3', 0) - 0.1, 5.1, 'linear'], [W('l3', 0) + 0.7, 4.85], [l5s + 0.85, 5.35, 'linear'], [l6s + 0.25, 4.95], [S1, 4.95, 'linear']]);
      const dist = baseD + (2.15 - baseD) * kz;
      const tx = 0 + (bw.x - 0) * kz, ty = 0.12 + (bw.y + 0.06 - 0.12) * kz;
      const cam = this.st.camera; cam.position.set(tx, ty, dist); cam.lookAt(tx, ty, 0); cam.updateMatrixWorld(true);
      const proj = (v) => { const p = v.clone().project(cam); return [(p.x + 1) * 540, (1 - p.y) * 960]; };

      /* ── محتوى الشاشة ── */
      const Y = this.sx, site = ctx.img('site'), work = ctx.img('work'), contact = ctx.img('contact');
      Y.fillStyle = '#ffffff'; Y.fillRect(0, 0, SW_PX, SH_PX);
      const seg = (img, v0, h) => { const a = Math.max(scroll, v0), b = Math.min(scroll + SH_PX, v0 + h); if (b > a) Y.drawImage(img, 0, a - v0, SW_PX, b - a, 0, a - scroll, SW_PX, b - a); };
      seg(site, 0, A_H); seg(work, B0, B_H); seg(contact, C0, C_H);
      // ضغطة الزر: وميض أبيض على الزر نفسه
      const fl = at(t, tTap, tTap + 0.05) * (1 - at(t, tTap + 0.05, tTap + 0.45));
      if (fl > 0) { Y.save(); Y.globalAlpha = 0.45 * fl; Y.fillStyle = '#fff'; Y.fillRect(BTN.x, BTN.y - scroll, BTN.w, BTN.h); Y.restore(); }
      // سطور الخدمات تنوّر وقت ما تنقال
      const l6out = SPAN('l6').e + 0.45;
      ROWS.forEach((ry0, i) => {
        const k = at(t, W('l6', i + 1) - 0.1, W('l6', i + 1) + 0.2, 'expoOut') * (1 - at(t, l6out, l6out + 0.4));
        if (k <= 0) return;
        Y.save(); Y.globalAlpha = k; Y.fillStyle = 'rgba(239,59,58,0.16)'; rr(Y, 36, ry0 - scroll - 52, 700, 104, 18); Y.fill();
        Y.fillStyle = P.acc; Y.fillRect(36, ry0 - scroll - 52, 10, 104); Y.restore();
      });
      // أرقام الخطوات تنطبع على المربعات الحمرا
      [W('l7', 0), W('l7', 2), W('l7', 6)].forEach((ts, i) => {
        const k = at(t, ts - 0.05, ts + 0.3, 'expoOut'); if (k <= 0) return;
        const cy = B0 + SQ[i] - scroll; if (cy < -200 || cy > SH_PX + 200) return;
        Y.save(); Y.translate(SQX, cy); const s = 0.75 + 0.25 * k; Y.scale(s, s); Y.globalAlpha = k;
        ctx.text(Y, String(i + 1), 0, 82, { family: 'num', weight: 900, size: 230, color: '#ffffff', dir: 'ltr' }); Y.restore();
      });
      // التواصل: إطار على Street 16 ثم على الدوام
      const box = (vy, h, s0, s1) => { const k = at(t, s0 - 0.05, s0 + 0.3, 'expoOut') * (1 - at(t, s1, s1 + 0.3)); if (k <= 0) return;
        Y.save(); Y.globalAlpha = k; Y.strokeStyle = P.acc; Y.lineWidth = 9; rr(Y, 120, vy - scroll - h / 2, 900, h, 22); Y.stroke(); Y.restore(); };
      box(C0 + STREET, 130, l8s, W('l8', 4) - 0.1);
      box(C0 + (HOURS[0] + HOURS[1]) / 2 - 10, 270, W('l8', 4) + 0.2, S1);
      this.tex.needsUpdate = true;

      /* ── 3D ── */
      this.st.draw(X);

      /* ── 2D فوق: الكابشن والكبسولات والإصبع والفقاعة ── */
      if (kz > 0.01) { const tg = X.createLinearGradient(0, 120, 0, 760); tg.addColorStop(0, 'rgba(11,11,13,0.97)'); tg.addColorStop(0.6, 'rgba(11,11,13,0.95)'); tg.addColorStop(1, 'rgba(11,11,13,0)');
        X.save(); X.globalAlpha = kz; X.fillStyle = tg; X.fillRect(0, 0, 1080, 760); X.restore(); }   // الكابشن ينقرا فوق الموقع وقت التقريب
      const cap = (L, line, from, y, red, out) => {
        const s0 = W(line, from); if (t < s0 - 0.1) return;
        const ko = at(t, out, out + 0.4, 'cubicInOut'); if (ko >= 1) return;
        ctx.text.drawLayout(X, L, 540, y, { perWord: (i) => {
          const w = ctx.wordTime(line, from + i), k = at(t, w.s - 0.07, w.s + 0.2, 'expoOut');
          return { reveal: k, alpha: (k > 0 ? 1 : 0) * (1 - ko), dy: (1 - k) * 22 - ko * 34, color: red.includes(i) ? P.acc : P.ink };
        } });
      };
      const outOf = (line, next) => Math.min(SPAN(line).e + 0.45, next != null ? W(next, 0) + 0.1 : 1e9);
      cap(this.caps.l2, 'l2', 0, 360, [3], outOf('l2', 'l3'));
      cap(this.caps.l3, 'l3', 0, 360, [2, 3], outOf('l3', 'l4'));
      cap(this.caps.l4, 'l4', 0, 360, [1, 2], outOf('l4', 'l5'));
      cap(this.caps.l5, 'l5', 0, 360, [3, 4], outOf('l5', 'l6'));
      cap(this.caps.l8a, 'l8', 0, 360, [1], W('l8', 4) - 0.15);
      cap(this.caps.l8b, 'l8', 4, 360, [1, 2], S1 + 1);   // يبقى — الكاميرا تاخذه معها بالدخول

      // l3: الرابط ينكتب بكبسولة متصفح
      {
        const s = W('l3', 1), o3 = outOf('l3', 'l4'), a = at(t, s - 0.1, s + 0.25, 'expoOut') * (1 - at(t, o3, o3 + 0.4));
        if (a > 0) {
          const url = 'aluroojgarage.com', n = Math.round(url.length * at(t, s + 0.05, WE('l3', 3), 'linear'));
          X.save(); X.globalAlpha = a; X.translate(0, (1 - a) * 18);
          X.fillStyle = 'rgba(22,22,26,0.92)'; rr(X, 250, 420, 580, 84, 42); X.fill(); X.strokeStyle = 'rgba(255,255,255,0.14)'; X.lineWidth = 2; X.stroke();
          X.fillStyle = P.acc; rr(X, 290, 452, 26, 22, 5); X.fill(); X.strokeStyle = P.acc; X.lineWidth = 5; X.beginPath(); X.arc(303, 452, 9, Math.PI, 0); X.stroke();
          ctx.text(X, url.slice(0, n), 336, 476, { family: 'num', weight: 600, size: 38, color: P.ink, align: 'left', dir: 'ltr' });
          if (n < url.length && Math.floor(t * 4) % 2 === 0) { X.font = ctx.font('num', 600, 38); const cw = X.measureText(url.slice(0, n)).width; X.fillStyle = P.acc; X.fillRect(340 + cw, 446, 4, 40); }
          X.restore();
        }
      }

      // l4: إصبع يدخل ويضغط الزر (بديل الماوس على الجوال)
      {
        const [bx, by] = proj(bw), s = W('l4', 0) + 0.15, e = tTap + 0.75;
        if (t > s && t < e) {
          const km = at(t, s, tTap - 0.06, 'cubicInOut'), x = 930 + (bx - 930) * km, y = 1560 + (by + 24 - 1560) * km;
          const press = at(t, tTap - 0.06, tTap) * (1 - at(t, tTap + 0.08, tTap + 0.22)), fa = 1 - at(t, tTap + 0.45, e);
          X.save(); X.globalAlpha = fa;
          if (t > tTap) { const kr = at(t, tTap, tTap + 0.55, 'expoOut'); X.globalAlpha = fa * (1 - kr); X.strokeStyle = P.acc; X.lineWidth = 7; X.beginPath(); X.arc(bx, by, 46 + 120 * kr, 0, 6.283); X.stroke(); X.globalAlpha = fa; }
          X.fillStyle = 'rgba(255,255,255,0.42)'; X.beginPath(); X.arc(x, y, 44 * (1 - 0.2 * press), 0, 6.283); X.fill();
          X.strokeStyle = 'rgba(255,255,255,0.95)'; X.lineWidth = 4; X.beginPath(); X.arc(x, y, 50 * (1 - 0.2 * press), 0, 6.283); X.stroke();
          X.restore();
        }
      }

      // l5: فقاعة الواتساب — النص الحقيقي اللي يفتحه الزر
      {
        const s = W('l5', 2) - 0.12, o5 = outOf('l5', 'l6'), k = at(t, s, s + 0.45, 'expoOut'), ko = at(t, o5, o5 + 0.4, 'cubicIn');
        if (k > 0 && ko < 1) {
          const [bx, by] = proj(bw), cx = 760, cy = 760;
          const x = bx + (cx - bx) * k, y = by + (cy - by) * k, sc = 0.94 + 0.06 * k;
          X.save(); X.globalAlpha = Math.min(1, k * 1.6) * (1 - ko); X.translate(x, y - ko * 40); X.scale(sc, sc);
          X.fillStyle = P.card; rr(X, -250, -150, 500, 300, 34); X.fill(); X.strokeStyle = 'rgba(255,255,255,0.12)'; X.lineWidth = 2; X.stroke();
          X.fillStyle = P.acc; X.beginPath(); X.arc(178, -92, 34, 0, 6.283); X.fill();
          X.fillStyle = '#fff'; X.beginPath(); X.ellipse(178, -95, 19, 16, 0, 0, 6.283); X.fill(); X.beginPath(); X.moveTo(166, -84); X.lineTo(160, -72); X.lineTo(176, -82); X.fill();
          ctx.text(X, 'واتساب', 126, -80, { family: 'display', weight: 800, size: 40, color: P.ink, align: 'right' });
          ctx.text(X, 'كراج العروج', 126, -38, { family: 'display', weight: 600, size: 28, color: P.mut, align: 'right' });
          const msg = 'Hi, Al Urooj Garage team !', n = Math.round(msg.length * at(t, s + 0.3, s + 1.1, 'linear'));
          X.fillStyle = '#ffffff'; rr(X, -222, 0, 444, 110, 26); X.fill();
          ctx.text(X, msg.slice(0, n), -198, 62, { family: 'num', weight: 600, size: 30, color: P.bg, align: 'left', dir: 'ltr' });
          if (n >= msg.length) { X.strokeStyle = P.acc; X.lineWidth = 4; X.lineCap = 'round'; for (const d of [0, 12]) { X.beginPath(); X.moveTo(150 + d, 88); X.lineTo(158 + d, 96); X.lineTo(172 + d, 80); X.stroke(); } }
          X.restore();
        }
      }

      // l6: كل خدمة تطير من سطرها بالموقع لكبسولة فوق (المكاين · السمكرة · الصبغ)
      {
        const words = ['المكاين', 'السمكرة', 'الصبغ'], TY = 400, FS = 50, PAD = 120, GAP = 22;
        X.font = ctx.font('display', 800, FS); const CW = words.map((w) => X.measureText(w).width + PAD), TOT = CW.reduce((a, b) => a + b, 0) + GAP * 2;
        const TX = []; { let r = 540 + TOT / 2; CW.forEach((w) => { TX.push(r - w / 2); r -= w + GAP; }); }   // من اليمين لليسار، وكل كبسولة بعرض كلمتها
        words.forEach((wd, i) => {
          const ts = W('l6', i + 1), k = at(t, ts - 0.06, ts + 0.42, 'expoOut'); if (k <= 0) return;
          const ko = at(t, l6out + i * 0.06, l6out + 0.4 + i * 0.06, 'cubicIn'); if (ko >= 1) return;
          const [sx, sy] = proj(world(300 / SW_PX, (ROWS[i] - scroll) / SH_PX));
          const mx = (sx + TX[i]) / 2, my = Math.min(sy, TY) - 260;
          const bz = (u) => [(1 - u) * (1 - u) * sx + 2 * (1 - u) * u * mx + u * u * TX[i], (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * my + u * u * TY];
          const tr = []; for (let j = 0; j <= 24; j++) tr.push(bz(j / 24 * k));
          const ta = 1 - at(t, ts + 0.4, ts + 0.8);
          if (ta > 0) { X.save(); X.globalAlpha = ta * 0.85; ctx.drawPath(X, tr, 1, { width: 6, color: P.acc, cap: 'round' }); X.restore(); }
          const [x, y] = bz(k), sc = 0.45 + 0.55 * k;
          X.save(); X.globalAlpha = Math.min(1, k * 2) * (1 - ko); X.translate(x, y - ko * 50); X.scale(sc, sc);
          const w = CW[i];
          X.fillStyle = P.acc; rr(X, -w / 2, -52, w, 104, 52); X.fill();
          X.strokeStyle = '#fff'; X.lineWidth = 7; X.lineCap = 'round'; X.lineJoin = 'round';
          X.beginPath(); X.moveTo(w / 2 - 54, -2); X.lineTo(w / 2 - 44, 10); X.lineTo(w / 2 - 27, -12); X.stroke();
          ctx.text(X, wd, -22, 18, { family: 'display', weight: 800, size: FS, color: '#fff' });
          X.restore();
        });
      }

      // l7: خانة ثابتة — كل خطوة تاخذ مكان اللي قبلها، ورقمها بدائرة حمرا
      {
        const keys = [[W('l7', 0) - 0.05, 'نسمع مشكلتك'], [W('l7', 2) - 0.05, 'نصلّحها خطوة خطوة'], [W('l7', 5) - 0.05, 'لين تطلع مرتاح']];
        const o7 = outOf('l7', 'l8'), ko = at(t, o7, o7 + 0.4, 'cubicInOut');
        if (t >= keys[0][0] && ko < 1) {
          X.save(); X.globalAlpha = 1 - ko;
          const r = ctx.text.slot(X, t, keys, { x: 500, y: 380, size: 86, family: 'display', weight: 800, color: P.ink, dur: 0.45 });
          if (r.i >= 0) {
            X.font = ctx.font('display', 800, 86); const tw = X.measureText(keys[r.i][1]).width;
            const bx = 500 + tw / 2 + 74, kb = at(t, keys[r.i][0], keys[r.i][0] + 0.3, 'expoOut');
            X.save(); X.translate(bx, 350); X.scale(0.8 + 0.2 * kb, 0.8 + 0.2 * kb); X.globalAlpha *= kb;
            X.fillStyle = P.acc; X.beginPath(); X.arc(0, 0, 52, 0, 6.283); X.fill();
            ctx.text(X, String(r.i + 1), 0, 24, { family: 'num', weight: 900, size: 68, color: '#fff', dir: 'ltr' }); X.restore();
          }
          X.restore();
        }
      }

      // l8: سطر صغير بأوقات الدوام تحت «دوامنا كل يوم»
      {
        const s = W('l8', 4) + 0.35, a = at(t, s, s + 0.35, 'expoOut');
        if (a > 0) ctx.text(X, 'السبت – الخميس 8 ص – 9:30 م  ·  الجمعة 4 م – 9:30 م', 540, 455, { family: 'display', weight: 600, size: 34, color: P.mut, alpha: a });
      }

      /* ── أول المشهد: يفتح من الأحمر (تكملة زوم الهوك) ── */
      const io = at(t, S0, S0 + 0.5, 'expoOut');
      if (io < 1) { X.save(); X.fillStyle = P.acc; X.beginPath(); X.rect(0, 0, 1080, 1920); X.moveTo(540 + 1300 * io, 980); X.arc(540, 980, 1300 * io, 0, 6.283); X.fill('evenodd'); X.restore(); }

      /* ── آخر المشهد: نقطة حمرا على الشاشة والكاميرا تدخلها ← كرت الختام ── */
      const ds = S1 - 0.42;
      if (t > ds - 0.75) {
        const [dx, dy] = proj(world(0.5, 0.42)), kd = at(t, ds, S1, 'expoIn'), z = Math.pow(90, kd), r = 30 * at(t, ds - 0.7, ds - 0.3, 'expoOut');
        if (kd > 0) { const snap = document.createElement('canvas'); snap.width = X.canvas.width; snap.height = X.canvas.height; snap.getContext('2d').drawImage(X.canvas, 0, 0);
          X.save(); X.resetTransform(); X.clearRect(0, 0, X.canvas.width, X.canvas.height); X.restore();
          X.save(); X.translate(dx, dy); X.scale(z, z); X.translate(-dx, -dy); X.drawImage(snap, 0, 0, snap.width, snap.height, 0, 0, 1080, 1920); X.fillStyle = P.acc; X.beginPath(); X.arc(dx, dy, r, 0, 6.283); X.fill(); X.restore();
        } else if (r > 0) { X.fillStyle = P.acc; X.beginPath(); X.arc(dx, dy, r, 0, 6.283); X.fill(); }
      }
    },
  });
})();
