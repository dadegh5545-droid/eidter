/* 2 · الجوال — OneQ (l3 → l6). آيفون 3D (نفس الموديل من إعلان Any Business) وعلى شاشته شاشات التصميم الحقيقية (×2):
   l3 «اختار هدفك: بناء عضلات، خسارة وزن، أو لياقة»: الرئيسية، الكاميرا تقرّب على شبكة الأهداف، وكل مربع ينوّر مع كلمته.
   l4 «واكتشف أفضل النوادي والمدربين في قطر»: الرئيسية تنزل لـ«نوادٍ مقترحة لك» و«ابدأ مع مدرب شخصي».
   l5 «شوف مرافق النادي وخططه.. واشترك»: صفحة النادي تدخل من اليسار (تطبيق عربي)، تنزل للمرافق والخطط، وإصبع يضغط «اشترك الآن».
   l6 «وتم اشتراكك بنجاح!»: شاشة النجاح، وعلامة الصح تنبض. ولا رقم أو سعر بالكابشن (facts.md). */
(() => {
  const SW_PX = 780, SH_PX = 1672;
  const BW = 0.716, BH = 1.466, BD = 0.083, SW = BW - 0.06, SH = BH - 0.06;
  const GOALS = [[401, 938, 353, 182], [41, 938, 335, 182], [401, 1145, 353, 182]];   // بناء العضلات · خسارة الوزن · لياقة (شاشة الرئيسية ×2)
  const HOME_MAX = 2960 - SH_PX, CLUB_MAX = 2600 - SH_PX, BTN = [40, 2430 - CLUB_MAX, 508, 114], CHECK = [390, 269];
  const rr = (Y, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); Y.beginPath(); Y.moveTo(x + r, y); Y.arcTo(x + w, y, x + w, y + h, r); Y.arcTo(x + w, y + h, x, y + h, r); Y.arcTo(x, y + h, x, y, r); Y.arcTo(x, y, x + w, y, r); Y.closePath(); };
  MOTION.scene({
    id: 'phone',
    setup(ctx) {
      const { THREE, P } = ctx;
      const st = (this.st = ctx.stage3D({ fov: 30, camera: [0, 0, 4.7], env: 'room', tone: 'aces', exposure: 1.0 }));
      const key = new THREE.DirectionalLight(0xffffff, 2.0); key.position.set(3, 5, 6); st.scene.add(key);
      const rim = new THREE.DirectionalLight(new THREE.Color(P.acc), 2.4); rim.position.set(-5, 2, -4); st.scene.add(rim);
      const rim2 = new THREE.DirectionalLight(new THREE.Color(P.hi), 1.0); rim2.position.set(5, -1.5, -3); st.scene.add(rim2);
      st.scene.add(new THREE.AmbientLight(0xffffff, 0.12));
      this.scr = document.createElement('canvas'); this.scr.width = SW_PX; this.scr.height = SH_PX; this.sx = this.scr.getContext('2d');
      this.tex = new THREE.CanvasTexture(this.scr); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
      const shape = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
      const rig = (this.rig = new THREE.Group()); st.add(rig);
      const ti = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#3a3236'), metalness: 0.9, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.25, envMapIntensity: 1.0 });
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
      const M = document.createElement('canvas').getContext('2d');
      const fit = (str, size) => { M.font = ctx.font('display', 700, size); const w = M.measureText(str).width; const s = Math.min(size, Math.floor(size * 940 / w)); return ctx.text.layout(M, str, { family: 'display', weight: 700, size: s, maxWidth: 2000 }); };
      this.cap = { l3: fit('اختار هدفك', 104), l4a: fit('أفضل النوادي والمدربين', 92), l4b: fit('في قطر', 92), l5a: fit('شوف المرافق والخطط', 94), l5b: fit('واشترك من التطبيق', 94), l6: fit('تم اشتراكك بنجاح', 104) };
    },
    draw(t, lt, ctx) {
      const { X, P, at, kf, THREE } = ctx;
      const W = (l, i) => ctx.wordTime(l, i), S = (l) => ctx.lineSpan(l), S0 = ctx.scene.start;
      const L3 = S('l3'), L4 = S('l4'), L5 = S('l5'), L6 = S('l6');
      const tClub = L5.s - 0.2, tDone = L6.s - 0.12, tTap = W('l5', 4).s + 0.12;

      X.fillStyle = P.bg; X.fillRect(0, 0, 1080, 1920); window.OQ.hatch(X, P, 0.05);
      const fl = X.createRadialGradient(540, 1700, 0, 540, 1700, 620); fl.addColorStop(0, 'rgba(201,162,126,0.18)'); fl.addColorStop(1, 'rgba(201,162,126,0)');
      X.fillStyle = fl; X.fillRect(0, 1000, 1080, 920);

      /* ── الشاشة ── */
      const Y = this.sx; Y.fillStyle = '#FFFCF7'; Y.fillRect(0, 0, SW_PX, SH_PX);
      const home = kf(t, [[S0, 0], [L4.s - 0.15, 0], [W('l4', 3).s, HOME_MAX, 'cubicInOut']]);
      const club = kf(t, [[tClub, 0], [W('l5', 1).s, 0], [W('l5', 3).s + 0.3, CLUB_MAX, 'cubicInOut']]);
      const sh = (key, scroll, dx, a = 1) => { Y.save(); Y.globalAlpha = a; Y.drawImage(ctx.img(key), 0, scroll, SW_PX, SH_PX, dx, 0, SW_PX, SH_PX); Y.restore(); };
      const kc = at(t, tClub, tClub + 0.45, 'cubicInOut'), kd = at(t, tDone, tDone + 0.35, 'cubicOut');
      if (kc < 1) {
        sh('home', home, kc * SW_PX * 0.3);
        // الأهداف تنوّر مع كلماتها
        [[2, 0], [4, 1], [7, 2]].forEach(([wi, gi]) => { const a = W('l3', wi).s, k = at(t, a - 0.05, a + 0.3, 'expoOut') * (1 - at(t, L4.s - 0.2, L4.s + 0.1)); if (k <= 0) return;
          const [x, y, w, h] = GOALS[gi], yy = y - home, p = 1 + 0.06 * Math.sin(Math.PI * at(t, a, a + 0.4));
          Y.save(); Y.translate(x + w / 2 + kc * SW_PX * 0.3, yy + h / 2); Y.scale(p, p); Y.globalAlpha = k; Y.strokeStyle = P.acc; Y.lineWidth = 10; rr(Y, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 40); Y.stroke(); Y.restore(); });
        if (kc > 0) { Y.save(); Y.fillStyle = `rgba(0,0,0,${0.35 * kc})`; Y.fillRect(0, 0, SW_PX, SH_PX); Y.restore();
          Y.save(); Y.shadowColor = 'rgba(0,0,0,0.35)'; Y.shadowBlur = 40; sh('club', club, -SW_PX * (1 - kc)); Y.restore(); }
      } else {
        sh('club', club, 0);
        // الضغطة على «اشترك الآن»
        const [bx, by, bw, bh] = BTN, kp = at(t, tTap, tTap + 0.08) * (1 - at(t, tTap + 0.12, tTap + 0.5));
        if (kp > 0) { Y.save(); Y.globalAlpha = 0.35 * kp; Y.fillStyle = '#000'; rr(Y, bx, by, bw, bh, 26); Y.fill(); Y.restore(); }
        const kr = at(t, tTap, tTap + 0.65, 'expoOut');
        if (t > tTap && kr < 1) { Y.save(); Y.globalAlpha = 0.6 * (1 - kr); Y.strokeStyle = P.acc; Y.lineWidth = 10; rr(Y, bx - 30 * kr, by - 30 * kr, bw + 60 * kr, bh + 60 * kr, 30); Y.stroke(); Y.restore(); }
        if (kd > 0) { Y.save(); Y.globalAlpha = kd; Y.translate(SW_PX / 2, SH_PX / 2); const s = 0.94 + 0.06 * kd; Y.scale(s, s); Y.drawImage(ctx.img('done'), -SW_PX / 2, -SH_PX / 2, SW_PX, SH_PX); Y.restore();
          const kk = at(t, L6.s + 0.05, L6.s + 0.9, 'expoOut');
          if (kk > 0 && kk < 1) { Y.save(); Y.globalAlpha = 0.7 * (1 - kk); Y.strokeStyle = '#2E7D4F'; Y.lineWidth = 12; Y.beginPath(); Y.arc(CHECK[0], CHECK[1], 70 + 110 * kk, 0, 6.2832); Y.stroke(); Y.restore(); } }
      }
      this.tex.needsUpdate = true;

      /* ── وضع الجوال والكاميرا ── */
      const ry = kf(t, [[S0 - 0.3, -0.95], [S0 + 0.6, -0.24, 'expoOut'], [L4.s, -0.12, 'sineInOut'], [tClub, 0.16, 'sineInOut'], [tDone, 0.1, 'sineInOut'], [L6.e + 0.3, 0, 'sineInOut']]);
      const rx = kf(t, [[S0 - 0.3, 0.45], [S0 + 0.6, 0.07, 'expoOut'], [L6.e, 0.03, 'sineInOut']]);
      const py = kf(t, [[S0 - 0.3, -2.6], [S0 + 0.6, -0.12, 'expoOut']]);
      this.rig.rotation.set(rx + 0.01 * Math.sin(lt * 0.9), ry + 0.015 * Math.cos(lt * 0.7), 0);
      this.rig.position.set(0, py + 0.01 * Math.sin(lt * 1.1), 0); this.rig.updateMatrixWorld(true);
      const world = (fx, fy) => this.screen.localToWorld(new THREE.Vector3((fx - 0.5) * SW, (0.5 - fy) * SH, 0.002));
      const kz = kf(t, [[S0, 0], [W('l3', 1).s, 0], [W('l3', 2).s, 0.3, 'cubicInOut'], [L4.s - 0.1, 0.32, 'linear'], [L4.s + 0.5, 0.08, 'cubicInOut'], [tTap - 0.6, 0.08], [tTap - 0.1, 0.3, 'cubicInOut'], [tDone, 0.3], [tDone + 0.5, 0, 'cubicInOut']]);
      const fx = kf(t, [[S0, 0.5], [W('l3', 2).s, 0.5], [tTap - 0.6, 0.5], [tTap - 0.1, 0.38, 'cubicInOut'], [tDone + 0.5, 0.5, 'cubicInOut']]);
      const fy = kf(t, [[S0, 0.5], [W('l3', 1).s, 0.5], [W('l3', 2).s, 0.68, 'cubicInOut'], [L4.s + 0.5, 0.5, 'cubicInOut'], [tTap - 0.6, 0.5], [tTap - 0.1, 1.02, 'cubicInOut'], [tDone + 0.5, 0.5, 'cubicInOut']]);
      const fw = world(fx, fy), dist = 5.2 - 2.5 * kz;
      const tx = fw.x * kz, ty = fw.y * kz + 0.1 * (1 - kz) + 0.18 * kz;
      const cam = this.st.camera; cam.position.set(tx, ty, dist); cam.lookAt(tx, ty, 0); cam.updateMatrixWorld(true);
      const proj = (v) => { const p = v.clone().project(cam); return [(p.x + 1) * 540, (1 - p.y) * 960]; };
      this.st.draw(X);

      /* ── الإصبع على الزر ── */
      const kf1 = at(t, tTap - 0.45, tTap - 0.05, 'cubicOut') * (1 - at(t, tTap + 0.35, tTap + 0.7));
      if (kf1 > 0) { const [px, pyy] = proj(world((BTN[0] + BTN[2] / 2) / SW_PX, (BTN[1] + BTN[3] / 2) / SH_PX)), down = at(t, tTap - 0.08, tTap);
        X.save(); X.globalAlpha = kf1; X.translate(px + 18 + (1 - kf1) * 160, pyy + 18 + (1 - kf1) * 200 - 10 * down);
        X.fillStyle = 'rgba(246,238,232,0.92)'; X.beginPath(); X.ellipse(0, 0, 46, 58, -0.5, 0, 6.2832); X.fill();
        X.strokeStyle = 'rgba(62,0,24,0.5)'; X.lineWidth = 4; X.stroke(); X.restore(); }

      /* ── الكابشن فوق: كلمة كلمة مع الصوت، ويتبدّل مع السطر الجاي ── */
      const zoomFade = Math.min(1, kz * 2.4);
      if (zoomFade > 0.01) { const tg = X.createLinearGradient(0, 120, 0, 700); tg.addColorStop(0, 'rgba(62,0,24,0.96)'); tg.addColorStop(0.65, 'rgba(62,0,24,0.88)'); tg.addColorStop(1, 'rgba(62,0,24,0)');
        X.save(); X.globalAlpha = zoomFade; X.fillStyle = tg; X.fillRect(0, 0, 1080, 700); X.restore(); }
      const cap = (L, line, map, y, out, hiIdx = -1) => {
        if (t < W(line, map[0]).s - 0.1) return; const ko = at(t, out - 0.25, out + 0.1, 'cubicIn'); if (ko >= 1) return;
        ctx.text.drawLayout(X, L, 540, y, { perWord: (i) => { const w = W(line, map[Math.min(i, map.length - 1)]), k = at(t, w.s - 0.07, w.s + 0.24, 'expoOut');
          return { clipUp: 1, dy: (1 - k) * 80 - ko * 30, alpha: (k > 0.001 ? 1 : 0) * (1 - ko), color: i === hiIdx ? P.acc : P.ink }; } });
      };
      cap(this.cap.l3, 'l3', [0, 1], 300, L4.s, 1);
      cap(this.cap.l4a, 'l4', [1, 2, 3], 270, tClub, 1); cap(this.cap.l4b, 'l4', [4, 5], 390, tClub, 1);
      cap(this.cap.l5a, 'l5', [0, 1, 3], 270, tDone, -1); cap(this.cap.l5b, 'l5', [4, 5, 6], 390, tDone, 0);
      cap(this.cap.l6, 'l6', [0, 1, 2], 320, L6.e + 0.6, 2);
      // كبسولات الأهداف (l3) على جنب الجوال، كل وحدة مع كلمتها
      [['بناء عضلات', 2, 250, 1250], ['خسارة وزن', 4, 800, 1160], ['لياقة', 7, 250, 1440]].forEach(([s, wi, x, y]) => {
        const a = W('l3', wi).s, k = at(t, a - 0.05, a + 0.35, 'expoOut') * (1 - at(t, L4.s - 0.25, L4.s + 0.05)); if (k <= 0) return;
        X.save(); X.globalAlpha = k; X.translate(x, y + (1 - k) * 30); X.font = ctx.font('display', 700, 46); const w = X.measureText(s).width + 64;
        X.shadowColor = 'rgba(0,0,0,0.35)'; X.shadowBlur = 24; X.fillStyle = P.acc; rr(X, -w / 2, -40, w, 80, 40); X.fill(); X.shadowBlur = 0;
        ctx.text(X, s, 0, 16, { family: 'display', weight: 700, size: 46, color: P.onAcc }); X.restore(); });
    },
  });
})();
