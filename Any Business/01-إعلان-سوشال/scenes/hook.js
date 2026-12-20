/* 1 · الهوك (l1 + l2) — Any Business
   l1 «عندك مشروع في قطر؟»: عجلة كلمات (مطعم · متجر · شركة · مشروع — من وصف الموقع) تلف وتستقر على «مشروع» مع الصوت.
   l2 «خلّ الزباين يلقونك»: خانة البحث بشكل الموقع نفسه (أبيض + عدسة تركوازية + نصها الحقيقي)، «مشروعك» ينكتب، وكرت الشركة ينزل ودبوس.
   «على Any Business»: مربع الشعار AB ثلاثي الأبعاد (صورة الشعار من الموقع) يلف ويستقر + الاسم + شارة «دليل الأعمال في قطر».
   كل نص من facts.md. الخلفية: ألوان هيرو الموقع (تركوازي فوق يمين، عنابي تحت يسار، ودوائر الموقع). */
(() => {
  const rr = (Y, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); Y.beginPath(); Y.moveTo(x + r, y); Y.arcTo(x + w, y, x + w, y + h, r); Y.arcTo(x + w, y + h, x, y + h, r); Y.arcTo(x, y + h, x, y, r); Y.arcTo(x, y, x + w, y, r); Y.closePath(); };
  const rgba = (h, a) => { const c = h.replace('#', ''); return `rgba(${parseInt(c.slice(0, 2), 16)},${parseInt(c.slice(2, 4), 16)},${parseInt(c.slice(4, 6), 16)},${a})`; };

  /* أدوات مشتركة للمشهدين (المشهد الثاني ينحمّل بعد هذا الملف) */
  const AB = (window.AB = {
    rr, rgba,
    // خلفية الهوية: كحلي تركوازي + توهّج تركوازي فوق يمين + عنابي تحت يسار + دوائر الموقع
    bg(ctx, X, t, o = {}) {
      const P = ctx.P, d = o.drift == null ? 1 : o.drift;
      X.fillStyle = P.bg; X.fillRect(0, 0, 1080, 1920);
      const tx = 960 + 40 * Math.sin(t * 0.35) * d, ty = 150 + 30 * Math.cos(t * 0.3) * d;
      let g = X.createRadialGradient(tx, ty, 0, tx, ty, 1300);
      g.addColorStop(0, rgba(P.teal, 0.95)); g.addColorStop(0.42, rgba(P.teal, 0.38)); g.addColorStop(1, rgba(P.teal, 0));
      X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
      const mx = 90 - 30 * Math.sin(t * 0.28) * d, my = 1830 + 25 * Math.cos(t * 0.33) * d;
      g = X.createRadialGradient(mx, my, 0, mx, my, 1150);
      g.addColorStop(0, rgba(P.maroon, 1)); g.addColorStop(0.45, rgba(P.maroon, 0.45)); g.addColorStop(1, rgba(P.maroon, 0));
      X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
      const pu = ctx.beatPulse(t, 7) * (o.pulse == null ? 1 : o.pulse);
      X.save(); X.lineWidth = 2;
      [300, 470, 640, 810, 980].forEach((r, i) => { X.strokeStyle = `rgba(255,255,255,${0.075 - i * 0.01 + 0.03 * pu})`; X.beginPath(); X.arc(1000, 140, r + 10 * pu * (1 - i * 0.15), 0, 6.2832); X.stroke(); });
      X.restore();
    },
    // عدسة البحث (نفس أيقونة الموقع)
    lens(X, x, y, s, color) {
      X.save(); X.strokeStyle = color; X.lineWidth = 5.5 * s; X.lineCap = 'round';
      X.beginPath(); X.arc(x, y, 17 * s, 0, 6.2832); X.moveTo(x + 12.5 * s, y + 12.5 * s); X.lineTo(x + 25 * s, y + 25 * s); X.stroke(); X.restore();
    },
    // دبوس موقع
    pin(X, x, y, s, color) {
      X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = color;
      X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(-8, -18, -34, -38, -34, -64); X.arc(0, -64, 34, Math.PI, 0); X.bezierCurveTo(34, -38, 8, -18, 0, 0); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(0, -64, 13, 0, 6.2832); X.fill(); X.restore();
    },
    // خانة البحث بشكل الموقع: كبسولة بيضاء + عدسة تركوازية يمين
    searchPill(ctx, X, cx, cy, w, h, o = {}) {
      const P = ctx.P;
      X.save(); X.shadowColor = 'rgba(0,0,0,0.35)'; X.shadowBlur = 50; X.shadowOffsetY = 18;
      X.fillStyle = '#FFFFFF'; rr(X, cx - w / 2, cy - h / 2, w, h, h / 2); X.fill(); X.restore();
      AB.lens(X, cx + w / 2 - 70, cy - 6, h / 150, P.clay);
      if (o.placeholder && o.placeholder > 0) ctx.text(X, 'ابحث عن شركة أو خدمة أو منطقة…', cx + w / 2 - 125, cy + 14, { family: 'body', weight: 400, size: 39, align: 'right', color: '#7C8C92', alpha: o.placeholder, maxWidth: w - 190 });
      if (o.query) ctx.text(X, o.query, cx + w / 2 - 125, cy + 17, { family: 'display', weight: 600, size: 50, align: 'right', color: '#0F2530' });
      if (o.caret) { X.font = ctx.font('display', 600, 50); X.direction = 'rtl'; const qw = o.query ? X.measureText(o.query).width : 0; X.fillStyle = P.clay; X.fillRect(cx + w / 2 - 131 - qw, cy - 30, 5, 60); }
    },
  });

  MOTION.scene({
    id: 'hook',
    setup(ctx) {
      const { THREE } = ctx;
      // ── مربع الشعار ثلاثي الأبعاد: وجهه صورة الشعار الحقيقية من الموقع (أبيض + AB تركوازي، زوايا 30٪)
      const st = (this.st = ctx.stage3D({ fov: 30, camera: [0, 0, 6], env: 'room', tone: 'neutral', exposure: 1.0 }));
      const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2.5, 3, 5); st.scene.add(key);
      const rim = new THREE.DirectionalLight(new THREE.Color(ctx.P.acc), 2.4); rim.position.set(-4, 1.5, -2); st.scene.add(rim);
      const s = new THREE.Shape(), w = 1, r = 0.3, x0 = -0.5, y0 = -0.5;
      s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); s.lineTo(x0 + w, y0 + w - r);
      s.quadraticCurveTo(x0 + w, y0 + w, x0 + w - r, y0 + w); s.lineTo(x0 + r, y0 + w); s.quadraticCurveTo(x0, y0 + w, x0, y0 + w - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 5, curveSegments: 20 });
      geo.translate(0, 0, -0.08);
      const tex = new THREE.Texture(ctx.img('tile')); tex.colorSpace = THREE.SRGBColorSpace; tex.offset.set(0.5, 0.5); tex.anisotropy = 8; tex.needsUpdate = true;
      const face = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 0.55 });
      const side = new THREE.MeshPhysicalMaterial({ color: 0xf2f6f6, roughness: 0.3, clearcoat: 0.8, envMapIntensity: 0.7 });
      this.tile = new THREE.Mesh(geo, [face, side]); st.add(this.tile);
      // تخطيطات ثابتة
      const M = document.createElement('canvas').getContext('2d');
      this.capL2 = ctx.text.layout(M, 'خلّ الزباين يلقونك', { family: 'display', weight: 700, size: 104 });
      this.word = ctx.text.layout(M, 'Any Business', { family: 'num', weight: 800, size: 128 });
      this.reel = ['مطعم', 'متجر', 'شركة', 'مشروع'];
      M.font = ctx.font('display', 700, 170); this.reelW = this.reel.map(w => M.measureText(w).width);
    },

    draw(t, lt, ctx) {
      const { X, P, at, kf, E } = ctx;
      const W = (l, i) => ctx.wordTime(l, i).s;
      AB.bg(ctx, X, t);

      /* ═══ l1 — «عندك [مشروع] في قطر؟» ═══ */
      const t2 = W('l2', 0), out1 = at(t, t2 - 0.3, t2 + 0.06, 'cubicIn');
      if (out1 < 1) {
        X.save(); X.globalAlpha = 1 - out1; X.translate(0, -150 * out1);
        // «عندك»: موجودة من أول فريم (الكفر) وتستقر بنعومة
        const k0 = E.expoOut(Math.min(1, t / 0.5));
        X.save(); X.translate(540, 750); X.scale(1.04 - 0.04 * k0, 1.04 - 0.04 * k0); X.translate(-540, -750);
        ctx.text(X, 'عندك', 540, 800, { family: 'display', weight: 700, size: 150, color: P.ink }); X.restore();
        // العجلة: تلف من «مطعم» وتستقر على «مشروع» مع صوت الكلمة
        const land = W('l1', 1) - 0.04;
        const pos = tt => 3 * E.expoOut(Math.min(1, Math.max(0, tt) / land));
        const p = pos(t), H = 230, cy = 1015;
        const i0 = Math.min(3, Math.floor(p)), fr = p - i0;
        const ww = this.reelW[i0] + (this.reelW[Math.min(3, i0 + 1)] - this.reelW[i0]) * fr, pw = ww + 150;
        const sc = 1 + 0.05 * (1 - at(t, land, land + 0.35, 'cubicOut')) * at(t, land - 0.05, land, 'linear') + 0.03 * (1 - k0);
        X.save(); X.translate(540, cy); X.scale(sc, sc); X.translate(-540, -cy);
        X.save(); X.shadowColor = rgba(P.acc, 0.45); X.shadowBlur = 60; X.fillStyle = P.acc; rr(X, 540 - pw / 2, cy - H / 2, pw, H, 48); X.fill(); X.restore();
        X.save(); rr(X, 540 - pw / 2, cy - H / 2, pw, H, 48); X.clip();
        const vel = p - pos(t - 1 / 60), N = vel > 0.02 ? 5 : 1;   // غباش حركة للعجلة وهي سريعة
        for (let s = 0; s < N; s++) {
          const ps = s === 0 ? p : pos(t - s * 0.004);
          X.globalAlpha = s === 0 ? 1 : 0.35 / s;
          for (let j = 0; j < 4; j++) { const dy = (j - ps) * H; if (Math.abs(dy) > H * 1.1) continue; ctx.text(X, this.reel[j], 540, cy + 60 + dy, { family: 'display', weight: 700, size: 170, color: P.onAcc }); }
        }
        X.restore(); X.restore();
        // «في قطر؟» كلمة كلمة مع الصوت
        const L = ctx.text.layout(X, 'في قطر؟', { family: 'display', weight: 700, size: 150 });
        ctx.text.drawLayout(X, L, 540, 1280, { perWord: (i) => { const k = at(t, W('l1', 2 + i) - 0.06, W('l1', 2 + i) + 0.3, 'expoOut'); return { clipUp: 1, dy: (1 - k) * 170, alpha: k > 0.001 ? 1 : 0, color: i === 1 ? P.acc : P.ink }; } });
        // خط تحت «قطر»
        const ku = at(t, W('l1', 3) + 0.15, W('l1', 3) + 0.6, 'expoOut');
        if (ku > 0) { X.fillStyle = P.acc; rr(X, 540 - 230 * ku, 1332, 460 * ku, 10, 5); X.fill(); }
        X.restore();
      }

      /* ═══ l2 — «خلّ الزباين يلقونك» + البحث ═══ */
      const lEnd2 = ctx.lineSpan('l2').e, tOn = W('l2', 3), tAny = W('l2', 4);
      if (t >= t2 - 0.1) {
        // الكابشن فوق: كلمة كلمة
        ctx.text.drawLayout(X, this.capL2, 540, 480, { perWord: (i) => { const k = at(t, W('l2', i) - 0.07, W('l2', i) + 0.25, 'expoOut'); return { clipUp: 1, dy: (1 - k) * 120, alpha: k > 0.001 ? 1 : 0, color: i === 2 ? P.acc : P.ink }; } });
        // البحث + الكرت: يدخل، ينكتب، ينزل الكرت — ويطلع قبل الشعار
        const kin = at(t, t2 + 0.06, t2 + 0.5, 'expoOut'), kout = at(t, tOn - 0.3, tOn + 0.02, 'cubicIn');
        if (kin > 0 && kout < 1) {
          const cy = 880;
          X.save(); X.globalAlpha = Math.min(1, kin * 1.5) * (1 - kout);
          X.translate(540, cy + 300); const sc = (0.94 + 0.06 * kin) * (1 - 0.08 * kout); X.scale(sc, sc); X.translate(-540, -(cy + 300) + (1 - kin) * 70 + kout * 90);
          // الكرت (ينزل من تحت الخانة) — بشكل كروت الشركات بالموقع: غلاف تركوازي + مربع شعار أبيض + الاسم
          const tq0 = W('l2', 2) - 0.05, tq1 = tq0 + 0.42, tc = tq1 + 0.05;
          const kc = at(t, tc, tc + 0.55, 'expoOut');
          if (kc > 0) {
            const cx0 = 150, cw = 780, ctop = cy + 110 + 40 * (1 - kc), ch = 400;
            X.save(); X.globalAlpha *= Math.min(1, kc * 1.4);
            X.save(); X.shadowColor = 'rgba(0,0,0,0.4)'; X.shadowBlur = 60; X.shadowOffsetY = 24; X.fillStyle = '#FFFFFF'; rr(X, cx0, ctop, cw, ch, 44); X.fill(); X.restore();
            X.save(); rr(X, cx0, ctop, cw, ch, 44); X.clip();
            const gb = X.createLinearGradient(cx0, ctop, cx0 + cw, ctop + 170); gb.addColorStop(0, '#0B4F4A'); gb.addColorStop(1, P.clay);
            X.fillStyle = gb; X.fillRect(cx0, ctop, cw, 170);
            X.strokeStyle = 'rgba(255,255,255,0.12)'; X.lineWidth = 2; [90, 150, 210].forEach(rad => { X.beginPath(); X.arc(cx0 + 110, ctop + 30, rad, 0, 6.2832); X.stroke(); });
            X.restore();
            // مربع الشعار (أيقونة متجر)
            const lx = cx0 + cw - 210, ly = ctop + 95;
            X.save(); X.shadowColor = 'rgba(0,0,0,0.25)'; X.shadowBlur = 24; X.shadowOffsetY = 8; X.fillStyle = '#fff'; rr(X, lx, ly, 160, 160, 40); X.fill(); X.restore();
            X.save(); X.strokeStyle = P.clay; X.lineWidth = 8; X.lineJoin = 'round'; X.lineCap = 'round';
            X.beginPath(); X.moveTo(lx + 40, ly + 70); X.lineTo(lx + 48, ly + 42); X.lineTo(lx + 112, ly + 42); X.lineTo(lx + 120, ly + 70); X.closePath(); X.stroke();
            X.beginPath(); X.moveTo(lx + 48, ly + 74); X.lineTo(lx + 48, ly + 118); X.lineTo(lx + 112, ly + 118); X.lineTo(lx + 112, ly + 74); X.stroke();
            X.beginPath(); X.moveTo(lx + 72, ly + 118); X.lineTo(lx + 72, ly + 94); X.lineTo(lx + 88, ly + 94); X.lineTo(lx + 88, ly + 118); X.stroke(); X.restore();
            ctx.text(X, 'مشروعك', cx0 + cw - 50, ctop + 292, { family: 'display', weight: 700, size: 64, align: 'right', color: '#0F2530' });
            AB.pin(X, cx0 + cw - 66, ctop + 364, 0.42, '#7C8C92');
            ctx.text(X, 'قريب منك', cx0 + cw - 92, ctop + 362, { family: 'body', weight: 400, size: 38, align: 'right', color: '#7C8C92' });
            // دبوس وردي ينزل على الغلاف (لون نقطة الموقع)
            const kp = at(t, tc + 0.25, tc + 0.6, 'expoOut');
            if (kp > 0) { const py = ctop + 150 - 120 * (1 - kp); X.save(); X.globalAlpha *= Math.min(1, kp * 2); X.fillStyle = 'rgba(0,0,0,0.25)'; X.beginPath(); X.ellipse(cx0 + 230, ctop + 152, 26 * kp, 8 * kp, 0, 0, 6.2832); X.fill(); AB.pin(X, cx0 + 230, py, 1.05, P.hi); X.restore(); }
            X.restore();
          }
          // الخانة فوق الكرت
          const typed = ctx.text.typeSub('مشروعك', at(t, tq0, tq1, 'linear'));
          AB.searchPill(ctx, X, 540, cy, 860, 150, { placeholder: 1 - at(t, tq0 - 0.2, tq0, 'linear'), query: typed, caret: t > tq0 - 0.2 && t < tc + 0.3 && Math.floor(t * 4) % 2 === 0 });
          X.restore();
        }

        /* ═══ «على Any Business» — الشعار ═══ */
        if (t >= tOn - 0.1) {
          const tl0 = tOn + 0.04, kL = at(t, tl0, tl0 + 0.75, 'expoOut');
          // «على» صغيرة فوق الشعار
          const ka = at(t, tOn - 0.05, tOn + 0.25, 'expoOut');
          ctx.text(X, 'على', 540, 700, { family: 'display', weight: 500, size: 62, color: P.mut, alpha: ka });
          // توهّج تركوازي ورا المربع
          const gl = X.createRadialGradient(540, 930, 0, 540, 930, 420); gl.addColorStop(0, rgba(P.acc, 0.38 * kL)); gl.addColorStop(1, rgba(P.acc, 0));
          X.fillStyle = gl; X.fillRect(0, 490, 1080, 900);
          // المربع: يجي من العمق ويلف لين يواجه، ويتنفّس بعدها
          const ry = kf(t, [[tl0, -1.25], [tl0 + 0.8, 0, 'expoOut'], [tl0 + 3, 0.12, 'sineInOut']]);
          const rx = kf(t, [[tl0, 0.5], [tl0 + 0.8, 0, 'expoOut'], [tl0 + 3, -0.06, 'sineInOut']]);
          const z = kf(t, [[tl0, -4], [tl0 + 0.7, 0, 'expoOut']]);
          this.tile.rotation.set(rx, ry, 0); this.tile.position.set(0, 0.05 + 0.01 * Math.sin(lt * 2), z);
          this.tile.scale.setScalar(0.52 * (0.6 + 0.4 * kL));
          X.save(); X.globalAlpha = Math.min(1, kL * 3); this.st.draw(X); X.restore();
          // الاسم: Any ثم Business مع الصوت
          ctx.text.drawLayout(X, this.word, 540, 1262, { perWord: (i) => { const k = at(t, W('l2', 4 + i) - 0.06, W('l2', 4 + i) + 0.32, 'expoOut'); return { clipUp: 1, dy: (1 - k) * 150, alpha: k > 0.001 ? 1 : 0, color: P.ink }; } });
          // الشارة: نقطة وردية + «دليل الأعمال في قطر» (نفس شارة الموقع)
          const kb = at(t, W('l2', 5) + 0.18, W('l2', 5) + 0.6, 'expoOut');
          if (kb > 0) {
            const bw = 520, bh = 84, by = 1378 + 24 * (1 - kb);
            X.save(); X.globalAlpha = kb; X.fillStyle = 'rgba(255,255,255,0.08)'; rr(X, 540 - bw / 2, by - bh / 2, bw, bh, bh / 2); X.fill();
            X.strokeStyle = 'rgba(255,255,255,0.16)'; X.lineWidth = 2; X.stroke();
            X.fillStyle = P.hi; X.beginPath(); X.arc(540 + bw / 2 - 52, by, 10, 0, 6.2832); X.fill();
            ctx.text(X, 'دليل الأعمال في قطر', 540 - 18, by + 14, { family: 'display', weight: 600, size: 40, color: '#CFEDE7' });
            X.restore();
          }
        }
      }
    },
  });
})();
