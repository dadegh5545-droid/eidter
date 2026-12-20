/* الظهور (على دروب الموسيقى 4.84): جوال زجاجي ثلاثي الأبعاد يبدأ بنفس مكان ومقاس الجوال المرسوم بالهوك (قطع مطابق)،
   ينفتح التطبيق على شاشته، ويلف ويرجع لورا، وأيقونات المزايا (حسابات، فيديو، رسائل، إيميل) تطلع منه وتدور حوله. فوقه «إني بزنس». */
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
MOTION.scene({
  id: 'reveal',
  setup(ctx) {
    const { THREE } = ctx, P = ctx.P;
    this.D = 9.6 / Math.tan(15 * Math.PI / 180);
    this.st = ctx.stage3D({ fov: 30, camera: [0, 0, this.D], env: 'room', tone: 'neutral', bloom: { strength: .55, radius: .45, threshold: 1.1 } });
    const st = this.st;
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-6, 8, 6); st.add(key);
    this.rim = new THREE.DirectionalLight(0xbff7ec, 6); this.rim.position.set(9, 2, -4); st.add(this.rim);
    st.add(new THREE.AmbientLight(0xffffff, .25));
    const mk = (draw) => { const c = document.createElement('canvas'); c.width = 930; c.height = 1920; draw(ctx, c); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; };
    this.phone = new THREE.Group(); st.add(this.phone);
    this.body = new THREE.Mesh(new ctx.RoundedBoxGeometry(5.0, 10.0, .5, 10, .64),
      new THREE.MeshPhysicalMaterial({ color: '#0C181C', metalness: .65, roughness: .26, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.1 }));
    this.phone.add(this.body);
    const sg = new THREE.PlaneGeometry(4.68, 9.68);
    this.home = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: mk(PH_UI.home), transparent: true, toneMapped: false }));
    this.home.position.z = .252; this.phone.add(this.home);
    this.splash = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: mk(PH_UI.splash), transparent: true, toneMapped: false, depthWrite: false }));
    this.splash.position.z = .254; this.phone.add(this.splash);
    // لمعة الزجاج
    const gc = document.createElement('canvas'); gc.width = 512; gc.height = 64; const gx = gc.getContext('2d');
    const gg = gx.createLinearGradient(0, 0, 512, 0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.42, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,255,255,.55)'); gg.addColorStop(.58, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
    gx.fillStyle = gg; gx.fillRect(0, 0, 512, 64);
    const gt = new THREE.CanvasTexture(gc); gt.wrapS = THREE.ClampToEdgeWrapping;
    this.glare = new THREE.Mesh(new THREE.PlaneGeometry(4.68, 9.68), new THREE.MeshBasicMaterial({ map: gt, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .0 }));
    this.glare.position.z = .258; this.glare.rotation.z = 0; this.phone.add(this.glare); this.gt = gt;
    // النوتش
    const notch = new THREE.Mesh(new ctx.RoundedBoxGeometry(1.0, .3, .02, 4, .14), new THREE.MeshBasicMaterial({ color: '#000' }));
    notch.position.set(0, 4.55, .262); this.phone.add(notch);
    // أيقونات المزايا تطلع من الجوال وتدور حوله
    const ic = [['chat', P.mint], ['play', P.pink], ['link', P.sand], ['mail', P.mint], ['cam', P.pink], ['chart', P.sand]];
    this.orbs = ic.map(([name, col], i) => {
      const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
      x.fillStyle = 'rgba(10,31,38,.92)'; AB.rr(x, 8, 8, 240, 240, 56); x.fill(); x.strokeStyle = AB.a(col, .55); x.lineWidth = 4; AB.rr(x, 8, 8, 240, 240, 56); x.stroke();
      AB.icon(x, name, 128, 128, 130, 1, col, 12);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false, depthWrite: false }));
      const ang = i / ic.length * Math.PI * 2 + .4;
      m.userData = { ang, rad: 5.3 + (i % 2) * .6, y: [3.2, -1.4, 1.2, -3.6, -.2, 2.4][i], d: i * .045 };
      st.add(m); return m;
    });
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, a, head, bg, kick } = AB, D = this.D;
    bg(X, ctx, t, { l1: .13 });
    // توهّج ورا الجوال ينبض مع الإيقاع
    const bp = ctx.beatPulse(t, 7);
    const gl = X.createRadialGradient(540, 1150, 0, 540, 1150, 760); gl.addColorStop(0, a(P.mint, .16 + .06 * bp)); gl.addColorStop(1, a(P.mint, 0)); X.fillStyle = gl; X.fillRect(0, 0, 1080, 1920);
    // حركة الجوال
    const k0 = eo(prog(lt, .02, .7)), k1 = co(prog(lt, .55, 2.6));
    const zb = -3.2 * qio(prog(lt, .02, .9));
    const ppu = 100 * D / (D - zb);                       // بكسل لكل وحدة عند عمق الجوال
    const cy = 1090 + (1160 - 1090) * qio(prog(lt, .02, .9));
    this.phone.position.set(0, -(cy - 960) / ppu, zb);
    this.phone.rotation.set(.13 * k0 - .05 * k1, -.62 * k0 + .38 * k1, .035 * k0);
    this.splash.material.opacity = 1 - eo(prog(lt, .06, .42));
    this.splash.visible = this.splash.material.opacity > .002;
    // لمعة تعبر الشاشة
    const kg = prog(lt, .3, 1.05);
    this.glare.material.opacity = kg > 0 && kg < 1 ? .9 : 0; this.gt.offset.x = .6 - 1.2 * co(kg);
    this.rim.intensity = 2.5 + 2.5 * Math.sin(Math.PI * prog(lt, .1, 1.2));
    // الأيقونات
    this.orbs.forEach((m, i) => {
      const u = m.userData, k = eo(prog(lt, .12 + u.d, .95 + u.d));
      const ang = u.ang + lt * .32;
      m.position.set(Math.cos(ang) * u.rad * k, (u.y * k) - (cy - 960) / ppu * .6, zb - 1.7 + Math.sin(ang) * 1.2 * k);
      m.scale.setScalar(Math.max(.001, k));
      m.lookAt(0, m.position.y, D);
      m.material.opacity = clamp(k * 1.3) * (.7 + .3 * Math.sin(ang));
    });
    this.st.draw(X);
    // الاسم
    head(X, ctx, t, 'إني بزنس', 540, 430, { size: 168, line: 'l3', from: 0, color: P.cream, dur: .55, maxWidth: 1060 });
    kick(X, ctx, t, 'ANY BUSINESS', 548, 528, ctx.wordTime('l3', 1).s + .25, { family: 'num', weight: 700, size: 30, color: P.mint, ls: 16, dir: 'ltr' });
  },
});
