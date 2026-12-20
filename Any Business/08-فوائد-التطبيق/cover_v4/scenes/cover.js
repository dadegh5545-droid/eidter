const PH_UI = {
  /* واجهة الرئيسية على كانفس 930×1920 (نسبة شاشة الجوال) */
  home(ctx, c) {
    const X = c.getContext('2d'), P = ctx.P, { rr, icon, a } = AB, W = c.width, H = c.height;
    X.clearRect(0, 0, W, H); X.save(); rr(X, 0, 0, W, H, 96); X.clip();
    X.fillStyle = P.paper; X.fillRect(0, 0, W, H);
    ctx.text(X, '9:41', 840, 78, { family: 'num', weight: 700, size: 34, color: P.inkd, dir: 'ltr' });
    X.fillStyle = P.inkd; rr(X, 70, 54, 54, 26, 7); X.fill(); X.fillRect(126, 62, 5, 10);
    for (let i = 0; i < 4; i++) { X.fillRect(150 + i * 13, 76 - 6 - i * 5, 8, 6 + i * 5); }
    // الهيدر
    X.fillStyle = P.teal; rr(X, 790, 150, 96, 96, 24); X.fill();
    ctx.text(X, 'AB', 838, 216, { family: 'num', weight: 800, size: 46, color: '#fff', dir: 'ltr' });
    ctx.text(X, 'إني بزنس', 764, 214, { family: 'display', weight: 800, size: 42, color: P.inkd, align: 'right' });
    X.fillStyle = a(P.inkd, .06); X.beginPath(); X.arc(112, 198, 46, 0, 7); X.fill();
    X.strokeStyle = P.inkd; X.lineWidth = 5; X.lineJoin = 'round'; X.beginPath(); X.moveTo(92, 214); X.quadraticCurveTo(96, 172, 112, 172); X.quadraticCurveTo(128, 172, 132, 214); X.closePath(); X.stroke();
    X.fillStyle = P.pink; X.beginPath(); X.arc(130, 176, 9, 0, 7); X.fill();
    ctx.text(X, 'صباح الخير', 862, 372, { family: 'display', weight: 800, size: 58, color: P.inkd, align: 'right' });
    ctx.text(X, 'كل شغلك في مكان واحد', 862, 430, { family: 'body', weight: 500, size: 34, color: '#6B7F80', align: 'right' });
    // كرت اليوم
    const g = X.createLinearGradient(0, 480, 0, 700); g.addColorStop(0, '#0E7A6E'); g.addColorStop(1, P.teal);
    X.fillStyle = g; rr(X, 68, 480, 794, 214, 40); X.fill();
    ctx.text(X, 'اليوم', 820, 540, { family: 'body', weight: 700, size: 32, color: a(P.cream, .8), align: 'right' });
    [['حسابات', '7'], ['رسائل', '34'], ['فيديو', '12']].forEach(([l, v], i) => {
      const x = 790 - i * 262;
      ctx.text(X, v, x, 640, { family: 'num', weight: 800, size: 64, color: '#fff', align: 'right', dir: 'ltr' });
      ctx.text(X, l, x - (v.length * 40 + 16), 636, { family: 'body', weight: 600, size: 30, color: a(P.cream, .85), align: 'right' });
    });
    // شبكة المزايا
    const tiles = [['حساباتك', 'link', P.mint], ['المحتوى', 'cam', P.pink], ['النشر', 'send', P.sand], ['الإحصائيات', 'chart', P.mint],
                   ['واتساب', 'chat', P.pink], ['الإيميل', 'mail', P.sand], ['المتابعين', 'users', P.mint], ['الفيديوهات', 'play', P.pink]];
    tiles.forEach(([l, ic, col], i) => {
      const cx = i % 2 === 0 ? 485 : 68, y = 740 + Math.floor(i / 2) * 252, w = 377, h = 228;
      X.fillStyle = a(col, col === P.sand ? .7 : .22); rr(X, cx, y, w, h, 34); X.fill();
      icon(X, ic, cx + w - 74, y + 72, 78, 1, P.inkd, 6.5);
      ctx.text(X, l, cx + w - 34, y + 188, { family: 'display', weight: 800, size: 40, color: P.inkd, align: 'right' });
    });
    // شريط سفلي
    X.fillStyle = '#FFFFFF'; X.fillRect(0, 1770, W, 150); X.fillStyle = a(P.inkd, .08); X.fillRect(0, 1770, W, 2);
    ['chart', 'mail', 'chat', 'link'].forEach((ic, i) => icon(X, ic, 140 + i * 216, 1838, 62, 1, i === 3 ? P.teal : '#8FA0A1', 6));
    X.restore();
  },
  splash(ctx, c) {
    const X = c.getContext('2d'), P = ctx.P, W = c.width, H = c.height;
    X.clearRect(0, 0, W, H); X.save(); AB.rr(X, 0, 0, W, H, 96); X.clip();
    X.fillStyle = P.deep; X.fillRect(0, 0, W, H);
    const g = X.createRadialGradient(W / 2, H * .41, 0, W / 2, H * .41, 1116); g.addColorStop(0, AB.a(P.teal, .55)); g.addColorStop(1, AB.a(P.teal, 0)); X.fillStyle = g; X.fillRect(0, 0, W, H);
    AB.logo(X, ctx, W / 2, H * .46, 353, {});
    X.restore();
  },
};
/* كفر ريل «فوائد التطبيق» v4 (ست منصات) — مبني على v3 (المعتمد: أ، والمنصات بدل الأيقونات) — ثلاث أفكار، كل وحدة بثانية:
   0–1 (أ) جوال 3D + أربع أيقونات · 1–2 (ب) حقول الهوك + السؤال + AB · 2–3 (ج) المربعات تتجمّع في AB 3D.
   كل المهم داخل المربع 1:1 (y 420→1500). العنوان ≥170 بكسل، والأيقونات ≥200. */
MOTION.scene({
  id: 'cover',
  setup(ctx) {
    const { THREE } = ctx, P = ctx.P;
    /* (أ) الجوال */
    this.D = 9.6 / Math.tan(15 * Math.PI / 180);
    const A = this.stA = ctx.stage3D({ fov: 30, camera: [0, 0, this.D], env: 'room', tone: 'neutral', bloom: { strength: .4, radius: .45, threshold: 1.1 } });
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-6, 8, 6); A.add(key);
    const rim = new THREE.DirectionalLight(0xbff7ec, 4.5); rim.position.set(9, 2, -4); A.add(rim);
    A.add(new THREE.AmbientLight(0xffffff, .25));
    const c = document.createElement('canvas'); c.width = 930; c.height = 1920; PH_UI.home(ctx, c);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    this.phone = new THREE.Group(); A.add(this.phone);
    this.phone.add(new THREE.Mesh(new ctx.RoundedBoxGeometry(5.0, 10.0, .5, 10, .64),
      new THREE.MeshPhysicalMaterial({ color: '#0C181C', metalness: .65, roughness: .26, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.1 })));
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(4.68, 9.68), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false }));
    scr.position.z = .252; this.phone.add(scr);
    const notch = new THREE.Mesh(new ctx.RoundedBoxGeometry(1.0, .3, .02, 4, .14), new THREE.MeshBasicMaterial({ color: '#000' }));
    notch.position.set(0, 4.55, .262); this.phone.add(notch);

    /* (ج) مربع AB + الأربعة */
    const C = this.stC = ctx.stage3D({ fov: 34, camera: [0, 0, 22], env: 'room', tone: 'neutral', exposure: .95 });
    const k2 = new THREE.DirectionalLight(0xffffff, .9); k2.position.set(-5, 6, 9); C.add(k2);
    const sp = new THREE.PointLight(0xffffff, 6, 12, 1.5); sp.position.set(-2.2, 2.6, 3); C.add(sp);
    this.tile = new THREE.Group(); C.add(this.tile);
    this.tile.add(new THREE.Mesh(new ctx.RoundedBoxGeometry(2.8, 2.8, .7, 8, .66), new THREE.MeshPhysicalMaterial({ color: '#DCE4E1', roughness: .32, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .45 })));
    const lc = document.createElement('canvas'); lc.width = lc.height = 512; const lx = lc.getContext('2d');
    ctx.text(lx, 'AB', 256, 318, { family: 'num', weight: 800, size: 230, color: P.teal, dir: 'ltr', letterSpacing: -4 });
    const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 8;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: lt, transparent: true, toneMapped: false }));
    face.position.z = .352; this.tile.add(face);
    const minis = [[P.mint, 'chat', P.navy], [P.pink, 'box', P.cream], [P.sand, 'mega', P.teal], [P.teal, 'note', P.cream]];
    this.minis = minis.map(([col, ic, ink]) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new ctx.RoundedBoxGeometry(1.35, 1.35, .32, 6, .3), new THREE.MeshPhysicalMaterial({ color: col, roughness: .3, clearcoat: .8, envMapIntensity: .7 })));
      const ic2 = document.createElement('canvas'); ic2.width = ic2.height = 256; AB.icon(ic2.getContext('2d'), ic, 128, 128, 150, 1, ink, 13);
      const it = new THREE.CanvasTexture(ic2); it.colorSpace = THREE.SRGBColorSpace;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: it, transparent: true, toneMapped: false }));
      f.position.z = .17; g.add(f); C.add(g); return g;
    });
  },
  /* عنوان سطرين بحجم واحد (≥170)، السطر الثاني بلون */
  title(X, ctx, l1, l2, y1, o = {}) {
    const P = ctx.P, f = s => ctx.text.fit(X, s, { family: 'display', weight: 900, box: { w: o.w || 960, h: 400 }, max: o.max || 210, min: 150, maxLines: 1 }).size;
    const S = Math.min(f(l1), f(l2)); this._S = S;
    const sh = o.shadow ? { blur: 40, y: 8, color: 'rgba(3,11,15,.6)' } : undefined;
    ctx.text(X, l1, 540, y1, { family: 'display', weight: 900, size: S, color: o.c1 || P.cream, shadow: sh });
    ctx.text(X, l2, 540, y1 + S * (o.lh || 1.18), { family: 'display', weight: 900, size: S, color: o.c2 || P.mint, shadow: sh });
    return S;
  },
  appTile(X, ctx, name, cx, cy, s, col, rot) {
    const P = ctx.P;
    X.save(); X.translate(cx, cy); X.rotate(rot);
    X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 50; X.shadowOffsetY = 22;
    X.fillStyle = col; AB.rr(X, -s / 2, -s / 2, s, s, s * .24); X.fill(); X.restore();
    X.save(); X.translate(cx, cy); X.rotate(rot);
    const ink = col === P.pink || col === P.teal ? P.cream : col === P.sand ? P.teal : P.navy;
    AB.icon(X, name, 0, 0, s * .58, 1, ink, s * .05);
    X.restore();
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { a, bg } = AB, v = Math.floor(t);
    if (v === 0) {
      /* ── (أ) ── */
      bg(X, ctx, 0, { l1: .14 });
      const gl = X.createRadialGradient(540, 1210, 0, 540, 1210, 720); gl.addColorStop(0, a(P.mint, .24)); gl.addColorStop(1, a(P.mint, 0)); X.fillStyle = gl; X.fillRect(0, 0, 1080, 1920);
      const sc = .7, cy = 1245;
      this.phone.scale.setScalar(sc); this.phone.position.set(0, -(cy - 960) / 100, 0); this.phone.rotation.set(.06, -.34, .03);
      // أيقونات ورا الجوال (يسار) ثم الجوال ثم قدّامه (يمين)
      // v3: المنصات (شعار + اسم) بدل الأيقونات (تيك توك وإنستغرام يسار، يوتيوب وفيسبوك يمين)
      const pt = (id, cx, cy, s, rot) => { X.save(); X.translate(cx, cy); X.rotate(rot); AB.plat(X, ctx, id, -s / 2, -s / 2, s, s, { r: s * .24, size: s * .15, square: true }); X.restore(); };
      // v4: ست منصات (تيك توك، إنستغرام، سناب يسار · يوتيوب، لينكدإن، فيسبوك يمين)
      pt('tt', 168, 985, 182, -.12);
      pt('sc', 150, 1205, 178, .08);
      pt('ig', 172, 1425, 180, -.06);
      this.stA.draw(X);
      pt('yt', 910, 1000, 180, .13);
      pt('li', 928, 1220, 176, -.07);
      pt('fb', 908, 1440, 178, .09);
      this.title(X, ctx, 'كلها في', 'تطبيق واحد', 580, { max: 200 });
    } else if (v === 1) {
      /* ── (ب) ── */
      const F = [[P.mint, 'chat', P.navy], [P.pink, 'box', P.cream], [P.sand, 'mega', P.teal], [P.teal, 'note', P.cream]];
      F.forEach(([c, ic, ink], j) => {   // يمين ← يسار مثل الهوك
        const x0 = 1080 - (j + 1) * 270; X.fillStyle = c; X.fillRect(x0, 0, 271, 1920);
        AB.icon(X, ic, x0 + 135, 560, 200, 1, ink, 15);
      });
      // لوحة السؤال
      X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 70; X.shadowOffsetY = 26; X.fillStyle = P.navy; X.fillRect(40, 720, 1000, 520); X.restore();
      this.title(X, ctx, 'في كم', 'تطبيق؟', 945, { w: 860, max: 230, c2: P.mint });
      // الجواب: واحد
      AB.logo(X, ctx, 540, 1400, 230, {});
    } else {
      /* ── (ج) ── */
      AB.bg(X, ctx, 0, { l1: .14 });
      const gl = X.createRadialGradient(540, 720, 0, 540, 720, 640); gl.addColorStop(0, a(P.mint, .26)); gl.addColorStop(1, a(P.mint, 0)); X.fillStyle = gl; X.fillRect(0, 0, 1080, 1920);
      const wy = (960 - 735) / 92;    // مركز المربع y≈735
      this.tile.position.set(0, wy, 0); this.tile.rotation.set(.1, -.32, .02); this.tile.scale.setScalar(1.05);
      const at = [[2.75, 2.15, 1.6, .5, .7, .3], [-2.85, 1.95, 1.9, -.6, -.5, -.25], [-2.6, -2.05, 1.4, .4, .6, .2], [2.7, -2.2, 2.1, -.45, -.7, -.3]];
      this.minis.forEach((m, i) => { const [x, y, z, rx, ry, rz] = at[i]; m.position.set(x, y + wy, z); m.rotation.set(rx, ry, rz); });
      this.stC.draw(X);
      // خطوط حركة خفيفة من الأربعة للمركز
      X.save(); X.strokeStyle = a(P.cream, .16); X.lineWidth = 10; X.lineCap = 'round';
      [[300, 500, 380, 580], [785, 520, 700, 595], [290, 960, 370, 885], [800, 975, 720, 900]].forEach(([x1, y1, x2, y2]) => { X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); X.stroke(); });
      X.restore();
      this.title(X, ctx, 'كلها في', 'تطبيق واحد', 1215);
    }
  },
});
