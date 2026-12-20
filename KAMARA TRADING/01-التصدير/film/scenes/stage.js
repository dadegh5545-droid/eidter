/* KAMARA TRADING 01 — تصدير المواشي والمحاصيل (2026-12-14، النسخة الاحترافية)
   مكتبة مشتركة (window.K) + ستيج بلا نافذة.
   الخطوط: Alexandria (العناوين) · Dubai (الكتابة) · Archivo بعرض موسّع (الإنجليزي والأرقام).
   - النسخة الثانية (بعد ما رفض العميل نسخة الصور): لقطات فيديو حقيقية (Pexels) ملء الشاشة كاملة عبر K.fseq — فريماتها في film/footage
     (tools/footage.py) وتنرسم بـtools/render_v.js. دوال الشريط القديمة (band/seq) باقية بس ما تنستخدم.
   - عنوان المنتج (عربي كبير + إنجليزي موسّع) داخل طبقة الصورة، فيتحرك معها.
   - الخريطة 3D: الدول مجسّمة، دول المصدر ترتفع ذهبية، أقواس شحن مضيئة، دبابيس حمراء.
   - فوق الكل: الشعار + شريط الكتابة (لسان أحمر باسم الشركة، شريط كحلي بحافة مائلة، الكلمة تطلع من تحت خط بـ7 فريمات). */
import MAP from './mapdata.js';

const FONT_URL = f => new URL('../assets/fonts/' + f, import.meta.url).href;

const K = window.K = (() => {
  const W = 1080, H = 1920, BAND = { y: 300, h: 880 };
  const hx = h => { const s = h.replace('#', ''); const n = parseInt(s, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const a = (h, al) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${al})`; };
  const clamp = (v, lo = 0, hi = 1) => v < lo ? lo : v > hi ? hi : v;
  const prog = (t, x, y) => clamp((t - x) / (y - x));
  const eo = k => k >= 1 ? 1 : k <= 0 ? 0 : 1 - Math.pow(2, -10 * k);          // expoOut
  const co = k => 1 - Math.pow(1 - clamp(k), 3);                                // cubicOut
  const qo = k => 1 - Math.pow(1 - clamp(k), 4);                                // quartOut
  const sio = k => -(Math.cos(Math.PI * clamp(k)) - 1) / 2;                     // sineInOut
  const eio = k => k <= 0 ? 0 : k >= 1 ? 1 : k < .5 ? Math.pow(2, 20 * k - 10) / 2 : (2 - Math.pow(2, -20 * k + 10)) / 2;
  const lerp = (x, y, k) => x + (y - x) * k;
  const C = { navy: '#0B1D4D', deep: '#061230', red: '#C8202F', gold: '#F5B82E', goldL: '#FFE29A', goldD: '#B8801A', mut: '#9FB0D0', ink: '#FFFFFF' };
  const F = { title: 'Alexandria', body: 'Dubai', en: 'ArchivoX' };

  /* نص حر: أي خط + عرض الحروف + تباعد (للإنجليزي الموسّع والعناوين) */
  function txt(X, str, x, y, o = {}) {
    X.save();
    X.font = `${o.weight ?? 700} ${o.size || 60}px "${o.family || F.title}"`;
    try { X.fontStretch = o.stretch || 'normal'; } catch (e) { }
    try { X.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
    X.direction = o.dir || (/[؀-ۿ]/.test(str) ? 'rtl' : 'ltr'); X.textAlign = o.align || 'center'; X.textBaseline = 'alphabetic';
    if (o.alpha != null) X.globalAlpha *= clamp(o.alpha);
    if (o.shadow) { X.shadowColor = o.shadow.color || 'rgba(0,0,0,.5)'; X.shadowBlur = o.shadow.blur ?? 20; X.shadowOffsetY = o.shadow.y ?? 6; }
    if (o.stroke) { X.lineJoin = 'round'; X.lineWidth = o.stroke.width; X.strokeStyle = o.stroke.color; X.strokeText(str, x, y); X.shadowColor = 'transparent'; }
    X.fillStyle = o.fill || o.color || '#fff'; X.fillText(str, x, y);
    const w = X.measureText(str).width; X.restore(); return w;
  }
  function measure(X, str, o = {}) {
    X.save(); X.font = `${o.weight ?? 700} ${o.size || 60}px "${o.family || F.title}"`;
    try { X.fontStretch = o.stretch || 'normal'; } catch (e) { } try { X.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
    const w = X.measureText(str).width; X.restore(); return w;
  }

  /* ── طبقات مؤقتة ── */
  const LAYS = {};
  const layer = (id, w = W, h = BAND.h) => { let c = LAYS[id]; if (!c) { c = LAYS[id] = document.createElement('canvas'); c.width = w; c.height = h; } const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.filter = 'none'; x.clearRect(0, 0, c.width, c.height); return x; };
  const canvasOf = id => LAYS[id];

  function cover(X, img, x, y, w, h, fx = .5, fy = .5, z = 1) {
    if (!img) return;
    const s = Math.max(w / img.width, h / img.height) * z, dw = img.width * s, dh = img.height * s;
    X.drawImage(img, x + (w - dw) * fx, y + (h - dh) * fy, dw, dh);
  }

  function backdrop(X, ctx, name, al = 1, dx = 0) {
    if (al <= 0) return;
    X.save(); X.globalAlpha = al;
    cover(X, ctx.img(name + '_bg'), -40 + dx, -40, W + 80, H + 80);
    const g = X.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a(C.deep, .6)); g.addColorStop(.3, a(C.deep, .22)); g.addColorStop(.6, a(C.deep, .4)); g.addColorStop(1, a(C.deep, .9));
    X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.restore();
  }

  /* عنوان المنتج داخل طبقة الصورة: خط ذهبي + إنجليزي موسّع، وتحته الاسم العربي الكبير */
  function tag(L, tg, k) {
    if (!tg || k <= 0) return;
    const R = 940, yE = 122, yA = 236;
    const sh = L.createRadialGradient(R - 150, 175, 10, R - 150, 175, 430);
    sh.addColorStop(0, a(C.deep, .62 * Math.min(1, k * 2))); sh.addColorStop(1, a(C.deep, 0));
    L.fillStyle = sh; L.fillRect(R - 150 - 440, 175 - 440, 880, 880);
    const k1 = qo(prog(k, 0, .7)), k2 = qo(prog(k, .15, 1));
    L.fillStyle = C.gold; L.fillRect(R - 52 * k1, yE - 9, 52 * k1, 3);
    txt(L, tg.en, R - 70, yE, { family: F.en, weight: 600, size: 25, stretch: 'expanded', ls: 7, color: C.gold, align: 'right', dir: 'ltr', alpha: k1 });
    L.save(); L.beginPath(); L.rect(0, yA - 150, W, 212); L.clip();
    txt(L, tg.ar, R, yA + (1 - k2) * (tg.size || 108) * 1.75, { family: F.title, weight: 800, size: tg.size || 108, color: '#fff', align: 'right', shadow: { blur: 30, y: 8, color: 'rgba(0,0,0,.45)' } });
    L.restore();
  }

  /* الصورة الواضحة في الشريط: dx إزاحة أفقية (للانتقال)، tagK ظهور العنوان */
  function band(X, ctx, name, f, o = {}) {
    const L = layer('band');
    cover(L, ctx.img(name), 0, 0, W, BAND.h, f[0], f[1], f[2]);
    if (o.tag) tag(L, o.tag, o.tagK ?? 1);
    L.globalCompositeOperation = 'destination-in';
    const g = L.createLinearGradient(0, 0, 0, BAND.h);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.09, 'rgba(0,0,0,1)'); g.addColorStop(.88, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    L.fillStyle = g; L.fillRect(0, 0, W, BAND.h);
    X.save(); X.globalAlpha = o.alpha ?? 1;
    X.drawImage(canvasOf('band'), o.dx || 0, BAND.y);
    X.restore();
  }

  /* تتابع لقطات: [{t, img, f0, f1, tag}] — t<0 = من بداية المشهد. اللقطة الجديدة تدخل من اليسار (ويب 0.34ث expoOut) والقديمة تطلع يمين وتبهت. */
  const WHIP = .34;
  function seq(X, ctx, t, shots, endT) {
    let i = 0; while (i + 1 < shots.length && t >= shots[i + 1].t) i++;
    const st0 = sh => sh.t < 0 ? ctx.scene.start : sh.t;
    const kf = n => { const sh = shots[n], e = (shots[n + 1]?.t ?? endT ?? st0(sh) + 3) + WHIP, k = sio(prog(t, st0(sh), e)), f = sh.f0.map((v, j) => lerp(v, (sh.f1 || sh.f0)[j], k)); if (sh.kick) f[2] *= 1 + sh.kick * (1 - eo(prog(t, st0(sh), st0(sh) + 1.5))); return f; };   // kick: زوم يستقر أول اللقطة (للهوك)
    const tk = n => { const sh = shots[n]; if (!sh.tag) return 0; const s = st0(sh) + (sh.tagDelay ?? .03); return prog(t, s, s + .45); };
    const S = shots[i], e = i > 0 ? eo(prog(t, S.t, S.t + WHIP)) : 1;
    if (i > 0 && e < 1) {
      backdrop(X, ctx, shots[i - 1].img, 1, e * 120);
      backdrop(X, ctx, S.img, e, -(1 - e) * 120);
      band(X, ctx, shots[i - 1].img, kf(i - 1), { dx: e * W * .55, alpha: 1 - e * .85, tag: shots[i - 1].tag, tagK: tk(i - 1) });
      band(X, ctx, S.img, kf(i), { dx: -(1 - e) * W, tag: S.tag, tagK: tk(i) });
    } else {
      backdrop(X, ctx, S.img);
      band(X, ctx, S.img, kf(i), { tag: S.tag, tagK: tk(i) });
    }
    return { i, e };
  }
  /* نوافذ الموشن بلير للانتقالات (بالوقت المحلي للمشهد) */
  const blurWins = (shots, start) => shots.filter(s => s.t > 0).map(s => [s.t - start - .02, s.t - start + .26]);

  /* ── لقطات الفيديو (النسخة الثانية): فريمات JPEG في film/footage تتحمّل قبل كل فريم (MOTION.prefetch عبر tools/render_v.js)،
     والرسم ملء الشاشة كاملة — بلا شريط ولا خلفية مغبّشة ── */
  const FOOT = { idx: {}, cache: new Map(), uses: [], LIM: 22, LIMK: 90 };
  const FURL = (n, i) => new URL(`../footage/${n}/f_${String(i).padStart(4, '0')}.jpg`, import.meta.url).href;
  async function footInit() { FOOT.idx = await (await fetch(new URL('../footage/index.json', import.meta.url).href, { cache: 'no-store' })).json(); }
  const fidx = (u, t) => { const c = FOOT.idx[u.name]; return Math.max(0, Math.min(c.n - 1, Math.round((t - u.a) * (u.speed || 1) * c.fps))); };
  function fload(url, keep) {
    let e = FOOT.cache.get(url);
    if (e) { FOOT.cache.delete(url); FOOT.cache.set(url, e); if (keep) e.keep = true; return e.p; }
    e = { img: null, keep: !!keep };
    e.p = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; })
      .then(im => im && im.decode ? im.decode().then(() => im, () => im) : im).then(im => { e.img = im; return im; });
    FOOT.cache.set(url, e); return e.p;
  }
  function ftrim() {
    const lim = [...FOOT.cache.values()].some(e => e.keep) ? FOOT.LIMK : FOOT.LIM;
    for (const [k, e] of FOOT.cache) { if (FOOT.cache.size <= lim) break; if (!e.keep || FOOT.cache.size > FOOT.LIMK) FOOT.cache.delete(k); }
  }
  async function prefetch(t, keep) {
    const urls = new Set();
    for (const u of FOOT.uses) if (t >= u.a - .7 && t <= u.b + .7) for (const dt of [-.03, 0, .03]) urls.add(FURL(u.name, fidx(u, t + dt)));
    await Promise.all([...urls].map(u => fload(u, keep)));
    ftrim();
  }
  function vframe(u, t) {
    const e = FOOT.cache.get(FURL(u.name, fidx(u, t)));
    if (e && e.img) return e.img;
    const pre = `/footage/${u.name}/`; let best = null;                      // احتياط: أقرب فريم محمّل من نفس اللقطة
    for (const [k, v] of FOOT.cache) if (v.img && k.includes(pre)) best = v.img;
    return best;
  }
  /* سجّل لقطات مشهد: كل لقطة فيها vid تاخذ نافذة [بدايتها، بداية اللي بعدها] */
  function foot(shots, start, end) {
    shots.forEach((sh, i) => { if (!sh.vid) return; sh.use = { name: sh.vid, a: sh.t < 0 ? start : sh.t, b: shots[i + 1] ? shots[i + 1].t : end, speed: sh.speed || 1 }; FOOT.uses.push(sh.use); });
  }

  /* تتابع لقطات ملء الشاشة: [{t, vid|img, f0, f1, tag, tr:'whip'|'cut', kick}] — t<0 = من بداية المشهد.
     whip: اللقطة الجديدة تدخل من اليسار بـ0.3ث مع موشن بلير · cut: قطع نظيف على الكلمة وزوم صغير يستقر (0.5ث). */
  const FWHIP = .3;
  function fdraw(X, ctx, sh, t, f, dx = 0, al = 1) {
    const im = sh.vid ? vframe(sh.use, t) : ctx.img(sh.img);
    X.save(); X.globalAlpha = al; X.translate(dx, 0);
    if (im) cover(X, im, 0, 0, W, H, f[0], f[1], f[2]); else { X.fillStyle = C.deep; X.fillRect(0, 0, W, H); }
    X.restore();
  }
  function scrim(X) {
    let g = X.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, a(C.deep, .62)); g.addColorStop(1, a(C.deep, 0));
    X.fillStyle = g; X.fillRect(0, 0, W, 520);
    g = X.createLinearGradient(0, 1000, 0, H); g.addColorStop(0, a(C.deep, 0)); g.addColorStop(.35, a(C.deep, .42)); g.addColorStop(1, a(C.deep, .88));
    X.fillStyle = g; X.fillRect(0, 1000, W, H - 1000);
  }
  function ftag(X, sh, k, dx = 0) {
    if (!sh.tag || k <= 0) return;
    const L = layer('ftag', W, 1000); L.translate(0, BAND.y); tag(L, sh.tag, k);   // طبقة من أعلى الشاشة عشان ظل العنوان ما ينقص بحافة
    X.drawImage(canvasOf('ftag'), dx, 0);
  }
  function fseq(X, ctx, t, shots, endT) {
    let i = 0; while (i + 1 < shots.length && t >= shots[i + 1].t) i++;
    const st0 = sh => sh.t < 0 ? ctx.scene.start : sh.t;
    const kf = n => {
      const sh = shots[n], s = st0(sh), e = (shots[n + 1]?.t ?? endT ?? s + 3) + FWHIP, k = sio(prog(t, s, e));
      const f = sh.f0.map((v, j) => lerp(v, (sh.f1 || sh.f0)[j], k));
      if (sh.kick) f[2] *= 1 + sh.kick * (1 - eo(prog(t, s, s + 1.5)));
      if (n > 0 && (sh.tr || 'cut') === 'cut') f[2] *= 1 + .06 * (1 - eo(prog(t, s, s + .5)));
      return f;
    };
    const tk = n => { const sh = shots[n]; if (!sh.tag) return 0; const s = st0(sh) + (sh.tagDelay ?? .03); return prog(t, s, s + .45); };
    const S = shots[i], whip = i > 0 && S.tr === 'whip', e = whip ? eo(prog(t, S.t, S.t + FWHIP)) : 1;
    if (whip && e < 1) {
      const P = shots[i - 1];
      fdraw(X, ctx, P, t, kf(i - 1), e * W * .5, 1);
      X.save(); X.fillStyle = a(C.deep, .35 * e); X.fillRect(0, 0, W, H); X.restore();
      fdraw(X, ctx, S, t, kf(i), -(1 - e) * W, 1);
      scrim(X);
      ftag(X, P, tk(i - 1) * (1 - e), e * W * .5); ftag(X, S, tk(i), -(1 - e) * W);
    } else {
      fdraw(X, ctx, S, t, kf(i));
      scrim(X);
      ftag(X, S, tk(i));
    }
    return { i, e };
  }
  const fblurWins = (shots, start) => shots.filter(s => s.t > 0 && s.tr === 'whip').map(s => [s.t - start - .02, s.t - start + .24]);

  /* نسب صور ويكيميديا: سطر صغير تحت الصورة */
  function credit(X, str, al, y) {
    if (!str || al <= 0) return;
    txt(X, str, 44, y || BAND.y + BAND.h - 20, { family: F.en, weight: 500, size: 17, stretch: 'semi-condensed', color: 'rgba(255,255,255,.62)', align: 'left', dir: 'ltr', alpha: al, shadow: { blur: 6, y: 1, color: 'rgba(0,0,0,.6)' } });
  }

  /* ── الخريطة 2D (لخلفية الختام بس) ── */
  const CS = Math.cos(17 * Math.PI / 180);
  let PATHS = null;
  function paths() {
    if (PATHS) return PATHS;
    PATHS = MAP.countries.map(c => { const p = new Path2D(); c.r.forEach(r => { p.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) p.lineTo(r[i], r[i + 1]); p.closePath(); }); return { iso: c.iso, p }; });
    return PATHS;
  }
  function map2D(X, cam, o = {}) {
    X.save(); X.globalAlpha = o.alpha ?? 1;
    X.translate(540, 700); X.scale(cam.s, cam.s); X.translate(-cam.lon * CS, cam.lat);
    for (const c of paths()) {
      const hi = (o.hi || {})[c.iso] || 0;
      X.fillStyle = hi ? a(C.gold, .5 * hi) : '#122a5f'; X.fill(c.p);
      X.strokeStyle = a('#3f66b8', .7); X.lineWidth = 1 / cam.s; X.stroke(c.p);
    }
    X.restore();
  }

  /* ── الخريطة 3D ── */
  const PT = { TCD: [18.7, 15.4], SEN: [-14.6, 14.6], BEN: [2.3, 9.6], JED: [39.17, 21.48], DOH: [51.53, 25.29], SAU: [44.5, 23.8] };
  const EN = { TCD: 'CHAD', SEN: 'SENEGAL', BEN: 'BENIN', JED: 'SAUDI ARABIA', DOH: 'DOHA' };
  const u = (lon, lat) => [lon * CS, lat];
  const DEPTH = .5, RAISE = 3.2;
  const ORIG = ['TCD', 'SEN', 'BEN'];

  function map3D(ctx) {
    const { THREE } = ctx, MS = ctx.project.mapStyle || 'navy';   // navy = الأصلي · sat = أقمار صناعية (ناسا) · clean = كحلي نظيف بلا توهّج
    const st = ctx.stage3D({ fov: 30, near: 1, far: 3000, camera: [0, -80, 150], env: 'room', tone: 'neutral', exposure: 1.0, bloom: MS === 'navy' ? { strength: .42, radius: .45, threshold: 1.1 } : { strength: .32, radius: .38, threshold: 1.6 }, samples: 4 });
    const S3 = st.scene;
    S3.fog = new THREE.Fog(0x061230, 150, 500);
    S3.add(new THREE.HemisphereLight(0xa8c0ff, 0x04091a, .7));
    const key = new THREE.DirectionalLight(0xffffff, 1.15); key.position.set(-50, -90, 140); S3.add(key);
    const warm = new THREE.DirectionalLight(0xffd49a, .55); warm.position.set(90, 30, 70); S3.add(warm);
    // البحر + خطوط الطول والعرض
    if (MS === 'sat') {
      // صورة الأرض الحقيقية (NASA Blue Marble، ملكية عامة): مقصوصة طول -70..120 وعرض -50..80، بنفس إسقاط الخريطة (x = lon·cos17°)
      const tex = new THREE.Texture(ctx.img('earth')); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.needsUpdate = true;
      const back = new THREE.Mesh(new THREE.PlaneGeometry(900, 600), new THREE.MeshBasicMaterial({ color: 0x06142e }));
      back.position.set(20, 10, -.1); S3.add(back);
      const earth = new THREE.Mesh(new THREE.PlaneGeometry(190 * CS, 130), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(.86, .88, .92) }));
      earth.position.set(25 * CS, 15, -.05); S3.add(earth);
    } else {
      const ocean = new THREE.Mesh(new THREE.PlaneGeometry(900, 600), new THREE.MeshStandardMaterial({ color: 0x0a1b45, roughness: .96, metalness: 0 }));
      ocean.position.set(20, 10, -.05); S3.add(ocean);
    }
    const gp = [];
    for (let lon = -80; lon <= 120; lon += 10) gp.push(lon * CS, -70, .02, lon * CS, 75, .02);
    for (let lat = -70; lat <= 75; lat += 10) gp.push(-80 * CS, lat, .02, 120 * CS, lat, .02);
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
    if (MS !== 'sat') S3.add(new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0x2a4c96, transparent: true, opacity: .32 })));
    // الدول
    const LAND = new THREE.Color(MS === 'clean' ? 0x1f3f8c : 0x173470), SIDE = new THREE.Color(0x0b1d4a), GOLD = new THREE.Color(MS === 'navy' ? 0xe0a52a : 0xf2b63a), GOLDS = new THREE.Color(0x8a5a12);
    const SAT = MS === 'sat';
    const top = new THREE.MeshStandardMaterial({ color: LAND, roughness: .82, metalness: .05, transparent: SAT, opacity: SAT ? 0 : 1 });
    const side = new THREE.MeshStandardMaterial({ color: SIDE, roughness: .9, transparent: SAT, opacity: SAT ? 0 : 1 });
    const border = new THREE.LineBasicMaterial({ color: SAT ? 0xffffff : MS === 'clean' ? 0x7fa2ec : 0x5f88dc, transparent: true, opacity: SAT ? .42 : MS === 'clean' ? .75 : .6 });
    const HI = {};
    for (const c of MAP.countries) {
      const shapes = c.r.map(r => { const s = new THREE.Shape(); s.moveTo(r[0], -r[1]); for (let i = 2; i < r.length; i += 2) s.lineTo(r[i], -r[i + 1]); return s; });
      const geo = new THREE.ExtrudeGeometry(shapes, { depth: DEPTH, bevelEnabled: false, curveSegments: 1 });
      const hi = ORIG.includes(c.iso);
      const g = new THREE.Group();
      const mt = hi ? top.clone() : top, ms = hi ? side.clone() : side;
      if (!SAT || hi) g.add(new THREE.Mesh(geo, [mt, ms]));
      const mb = hi ? new THREE.LineBasicMaterial({ color: 0xffe29a, transparent: true, opacity: 0 }) : border;
      c.r.forEach(r => { const pts = []; for (let i = 0; i < r.length; i += 2) pts.push(r[i], -r[i + 1], DEPTH + .015); const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.add(new THREE.LineLoop(lg, hi ? border : mb)); if (hi) g.add(new THREE.LineLoop(lg, mb)); });
      S3.add(g);
      if (hi) HI[c.iso] = { g, mt, ms, mb };
    }
    function raise(iso, k) {
      const h = HI[iso]; if (!h) return; k = clamp(k);
      h.g.scale.z = 1 + (RAISE - 1) * k;
      h.mt.color.copy(LAND).lerp(GOLD, k); h.ms.color.copy(SIDE).lerp(GOLDS, k); h.mb.opacity = .9 * k;
      if (MS === 'navy') { h.mt.metalness = .05 + .5 * k; h.mt.roughness = .82 - .42 * k; h.mt.emissive.setRGB(.42, .27, .02).multiplyScalar(.2 * k); }
      else { h.mt.metalness = 0; h.mt.roughness = .9; h.mt.emissive.setRGB(0, 0, 0); h.mt.color.multiplyScalar(lerp(1, .78, k)); }
      if (SAT) { h.mt.opacity = Math.min(1, k * 1.4) * .92; h.ms.opacity = Math.min(1, k * 1.4); h.mt.color.copy(GOLD).multiplyScalar(.8); h.ms.color.copy(GOLDS); }
    }
    const topZ = iso => DEPTH * (HI[iso] ? HI[iso].g.scale.z : 1);
    // الكاميرا: هدف (lon,lat) + بعد + ميلان + دوران
    function cam(lon, lat, D, tilt, az = 0) {
      const tr = tilt * Math.PI / 180, ar = az * Math.PI / 180, [tx, ty] = u(lon, lat);
      st.camera.position.set(tx + D * Math.sin(tr) * Math.sin(ar), ty - D * Math.sin(tr) * Math.cos(ar), D * Math.cos(tr));
      st.camera.up.set(0, 1, 0); st.camera.lookAt(tx, ty, 0); st.camera.updateMatrixWorld();
      S3.fog.near = D * .85; S3.fog.far = D * 2.7;
    }
    const v3 = new THREE.Vector3();
    function project(lon, lat, z = 0) { const [x, y] = u(lon, lat); v3.set(x, y, z).project(st.camera); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H, v3.z]; }
    // قوس شحن مضيء
    function arc(A, B, h, o = {}) {
      const a3 = new THREE.Vector3(...u(...A), o.za ?? DEPTH * RAISE + .1), b3 = new THREE.Vector3(...u(...B), o.zb ?? DEPTH + .1);
      const m = a3.clone().lerp(b3, .5); m.z += h;
      const curve = new THREE.QuadraticBezierCurve3(a3, m, b3), N = 180, R = o.r ?? .2, col = o.col || [2.4, 1.6, .42];
      const geo = new THREE.TubeGeometry(curve, N, R, 8, false);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(...col), toneMapped: false }));
      const head = new THREE.Mesh(new THREE.SphereGeometry(R * 2.6, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(4.5, 3.6, 1.8), toneMapped: false }));
      const gpts = []; for (let i = 0; i <= N; i++) { const p = curve.getPoint(i / N); gpts.push(p.x, p.y, DEPTH + .04); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(gpts, 3));
      const shadow = new THREE.Line(sg, new THREE.LineBasicMaterial({ color: 0xf5b82e, transparent: true, opacity: .28 }));
      S3.add(mesh, head, shadow);
      return { set(k, al = 1) { k = clamp(k); const n = Math.floor(k * N); geo.setDrawRange(0, n * 8 * 6); sg.setDrawRange(0, n + 1); mesh.visible = shadow.visible = n > 0 && al > 0; head.visible = k > 0 && k < 1 && al > 0; head.position.copy(curve.getPoint(k)); mesh.material.color.setRGB(col[0] * al, col[1] * al, col[2] * al); shadow.material.opacity = .28 * al; } };
    }
    // دبوس أحمر: عمود + رأس + حلقتين نابضتين
    function pin(P, o = {}) {
      const g = new THREE.Group(); const [x, y] = u(...P); g.position.set(x, y, 0); S3.add(g);
      const red = new THREE.Color(...(o.col || [2.1, .28, .34]));
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 1, 12), new THREE.MeshBasicMaterial({ color: red, toneMapped: false })); pole.rotation.x = Math.PI / 2; g.add(pole);
      const headM = new THREE.Mesh(new THREE.SphereGeometry(.62, 24, 16), new THREE.MeshStandardMaterial({ color: 0xc8202f, emissive: 0xc8202f, emissiveIntensity: 1.6, roughness: .3, metalness: .2 })); g.add(headM);
      const mkRing = (r0, r1) => new THREE.Mesh(new THREE.RingGeometry(r0, r1, 48), new THREE.MeshBasicMaterial({ color: red, toneMapped: false, transparent: true, side: THREE.DoubleSide }));
      const ring = mkRing(.9, 1.2), ring2 = mkRing(.9, 1.05); g.add(ring, ring2);
      const H0 = o.h ?? 3.2;
      return { set(k, t, base = DEPTH) {
        k = clamp(k); g.visible = k > 0; const hgt = H0 * eo(k);
        pole.scale.y = Math.max(.001, hgt); pole.position.z = base + hgt / 2; headM.position.z = base + hgt + .3; headM.scale.setScalar(.2 + .8 * eo(prog(k, .3, 1)));
        ring.position.z = ring2.position.z = base + .05;
        const f1 = ((t * .9) % 1 + 1) % 1, f2 = ((t * .9 + .5) % 1 + 1) % 1;
        ring.scale.setScalar(1 + 2.4 * f1); ring.material.opacity = (1 - f1) * k; ring2.scale.setScalar(1 + 2.4 * f2); ring2.material.opacity = (1 - f2) * k;
      }, top(base = DEPTH) { return base + H0 + .3; } };
    }
    // نقاط الشركاء: قوس قصير من مركز الدولة لنقطة مضيئة
    function partner(Pc, Pd) {
      const A = new THREE.Vector3(...u(...Pc), DEPTH * RAISE + .05), B = new THREE.Vector3(...u(...Pd), DEPTH * RAISE + .05), M = A.clone().lerp(B, .5); M.z += 1.4;
      const curve = new THREE.QuadraticBezierCurve3(A, M, B), N = 40;
      const geo = new THREE.TubeGeometry(curve, N, .07, 6, false);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.0, 1.6), toneMapped: false }));
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.6, 1.8), toneMapped: false }));
      dot.position.copy(B); S3.add(mesh, dot);
      return { set(k) { k = clamp(k); geo.setDrawRange(0, Math.floor(k * N) * 6 * 6); mesh.visible = k > 0; dot.visible = k > .9; dot.scale.setScalar(Math.max(.01, eo(prog(k, .9, 1)))); } };
    }
    return { st, THREE, raise, topZ, cam, project, arc, pin, partner };
  }

  /* اسم على الخريطة: نقطة + خط قائد ذهبي يطلع لفوق، والاسم العربي (Alexandria) فوقه والإنجليزي الموسّع بينهم — بلا حدود غامقة */
  function mapLabel(X, p, ar, en, k, o = {}) {
    if (k <= 0) return;
    const e = qo(k), x = p[0] + (o.dx || 0), y0 = p[1], yl = y0 - (o.lead ?? 58) * e, size = o.size || 46;
    const sh = { blur: 14, y: 3, color: 'rgba(2,8,26,.9)' }, ya = yl - (en ? 40 : 14);
    X.save(); X.globalAlpha = clamp(k * 1.6);
    const hw = Math.max(measure(X, ar, { family: F.title, weight: 700, size }), 90) * .75 + 40;
    const hg = X.createRadialGradient(x, ya - size * .3, 4, x, ya - size * .3, hw);
    hg.addColorStop(0, 'rgba(4,10,30,.55)'); hg.addColorStop(1, 'rgba(4,10,30,0)');
    X.fillStyle = hg; X.fillRect(x - hw, ya - size * .3 - hw, hw * 2, hw * 2);
    X.strokeStyle = a(C.goldL, .9); X.lineWidth = 2; X.beginPath(); X.moveTo(p[0], y0); X.lineTo(x, yl); X.stroke();
    X.fillStyle = C.goldL; X.beginPath(); X.arc(p[0], y0, 4.5, 0, 6.283); X.fill();
    if (en) txt(X, en, x, yl - 12, { family: F.en, weight: 600, size: 17, stretch: 'expanded', ls: 5, color: C.gold, align: 'center', dir: 'ltr', shadow: sh });
    txt(X, ar, x, ya, { family: F.title, weight: 700, size, color: '#fff', align: 'center', shadow: sh });
    X.restore();
  }

  /* خلفية تحت الـ3D + تعتيم فوق/تحت فوقه */
  function mapUnder(X) {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1a44'); g.addColorStop(1, '#040b22');
    X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  function mapOver(X) {
    const g = X.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a(C.deep, .85)); g.addColorStop(.14, a(C.deep, 0)); g.addColorStop(.56, a(C.deep, 0)); g.addColorStop(.66, a(C.deep, .6)); g.addColorStop(1, a(C.deep, .97));
    X.fillStyle = g; X.fillRect(0, 0, W, H);
  }

  return { W, H, BAND, C, F, a, clamp, prog, eo, co, qo, sio, eio, lerp, txt, measure, layer, canvasOf, cover, backdrop, band, seq, blurWins, credit, map2D, map3D, mapLabel, mapUnder, mapOver, PT, EN, u, ORIG,
    footInit, prefetch, foot, fseq, fdraw, ftag, scrim, fblurWins, vframe };
})();
MOTION.prefetch = (t, keep) => K.prefetch(t, keep);

/* ── شريط الكتابة: المقاطع (الكلمات من النص المعتمد بالحرف، التوقيت من الصوت) ── */
const CAPS = [
  { line: 'l1', a: 0, b: 4, first: true, maxW: 560 }, { line: 'l1', a: 5, b: 9 },
  { line: 'l2', a: 0, b: 3 }, { line: 'l2', a: 4, b: 6, gold: [4, 5, 6] }, { line: 'l2', a: 7, b: 10 },
  { line: 'l3', a: 0, b: 2, gold: [2] }, { line: 'l3', a: 3, b: 5, gold: [3, 4, 5] },
  { line: 'l4', a: 0, b: 4, gold: [2, 3, 4] }, { line: 'l4', a: 5, b: 8 },
  { line: 'l5', a: 0, b: 2 }, { line: 'l5', a: 3, b: 5, gold: [4, 5] },
  { line: 'l6', a: 0, b: 4, gold: [4] }, { line: 'l6', a: 5, b: 7, gold: [7] }, { line: 'l6', a: 8, b: 10, gold: [10] }, { line: 'l6', a: 11, b: 15, gold: [13, 14, 15] },
  { line: 'l7', a: 0, b: 3 },
];
const BAR = { y: 1222, right: 940, maxW: 790, size: 60, lh: 1.36 };

/* ── أشكال الكابشن البديلة (project.capStyle؛ 'bar' = شريط البث الأصلي): الجملة كاملة تطلع مرة وحدة — بلا تمييز كلمات ولا كبسولات ولا ارتداد ──
   cine  = سينمائي: أبيض بلا خلفية، ظل ناعم، بالنص تحت
   strip = شرائط بيضاء: كل سطر على شريط أبيض مستقيم بكتابة كحلي، يمسح من اليمين، وحافته حمراء
   big   = عنوان كبير: Alexandria عريض بالنص، كل سطر يطلع من تحت خطه */
const WRAP = new Map();
function wrap(X, text, maxW, o) {
  const key = [text, maxW, o.size, o.family].join('|'); let L = WRAP.get(key); if (L) return L;
  L = []; let line = '';
  for (const w of text.split(/\s+/)) { const tr = line ? line + ' ' + w : w; if (line && K.measure(X, tr, o) > maxW) { L.push(line); line = w; } else line = tr; }
  if (line) L.push(line);
  const ws = text.split(/\s+/), ci = ws.findIndex((w, i) => i > 0 && i < ws.length - 1 && /[،,]$/.test(w));   // سطرين وفيه فاصلة بالنص؟ اقسم عندها
  if (L.length === 2 && ci > 0) { const A = ws.slice(0, ci + 1).join(' '), B = ws.slice(ci + 1).join(' '); if (K.measure(X, A, o) <= maxW && K.measure(X, B, o) <= maxW) { L = [A, B]; WRAP.set(key, L); return L; } }
  if (L.length === 2 && !L[1].includes(' ')) { const a = L[0].split(' '); if (a.length > 2) { L[1] = a.pop() + ' ' + L[1]; L[0] = a.join(' '); } }   // لا تخلي كلمة يتيمة
  WRAP.set(key, L); return L;
}
function capAlt(X, ctx, t, cur, kout, mode) {
  if (!cur) return;
  const { C, F, prog, eo, qo } = K, s = cur.first ? -1 : cur.s;
  const kin = cur.first ? 1 : qo(prog(t, s - .06, s + .16)), al = (1 - qo(prog(t, cur.end - .03, cur.end + .09))) * (1 - kout);
  if (kin <= 0 || al <= 0) return;
  X.save(); X.globalAlpha = al;
  if (mode === 'cine') {
    const o = { family: F.body, weight: 700, size: 72, color: '#fff', align: 'center', shadow: { blur: 26, y: 4, color: 'rgba(0,0,0,.85)' } };
    const L = wrap(X, cur.text, 900, o), lh = 72 * 1.4, y0 = 1330 - (L.length - 1) * lh;
    X.globalAlpha = al * kin;
    L.forEach((ln, i) => K.txt(X, ln, 540, y0 + i * lh + (1 - kin) * 20, o));
  } else if (mode === 'strip') {
    const o = { family: F.body, weight: 700, size: 58, color: C.navy, align: 'right' };
    const L = wrap(X, cur.text, 800, o), h = 92, gap = 10, R = 1000, y0 = 1238;
    L.forEach((ln, i) => {
      const k = cur.first ? 1 : qo(prog(t, s - .06 + i * .07, s + .22 + i * .07)); if (k <= 0) return;
      const w = K.measure(X, ln, o) + 60, y = y0 + i * (h + gap);
      X.save(); X.beginPath(); X.rect(R - w * k, y, w * k + 14, h); X.clip();
      X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 24; X.shadowOffsetY = 6;
      X.fillStyle = '#fff'; X.fillRect(R - w, y, w, h); X.shadowColor = 'transparent';
      X.fillStyle = C.red; X.fillRect(R, y, 14, h);
      K.txt(X, ln, R - 30, y + h * .7, o);
      X.restore();
    });
  } else if (mode === 'big') {
    let sz = 80, o = { family: F.title, weight: 800, size: sz, color: '#fff', align: 'center', shadow: { blur: 26, y: 6, color: 'rgba(0,0,0,.7)' } };
    let L = wrap(X, cur.text, 880, o);
    if (L.length > 2) { sz = 68; o = { ...o, size: sz }; L = wrap(X, cur.text, 880, o); }            // ثلاث أسطر؟ صغّر شوي وخلها سطرين
    const lh = sz * 1.34, y0 = 1320 - (L.length - 1) * lh, CX = 478;                                  // بعيد عن عمود أزرار الريلز يمين
    L.forEach((ln, i) => {
      const k = cur.first ? 1 : eo(prog(t, s - .05 + i * .07, s + .3 + i * .07)); if (k <= 0) return;
      const y = y0 + i * lh;
      X.save(); X.beginPath(); X.rect(0, y - sz * 1.05, 1080, sz * 1.72); X.clip();               // تحت الخط مساحة لنقاط الياء
      K.txt(X, ln, CX, y + (1 - k) * sz * 1.1, o);
      X.restore();
    });
  }
  X.restore();
}

MOTION.stage({
  window: () => null,
  async setup(ctx) {
    const ff = new FontFace('ArchivoX', `url(${FONT_URL('Archivo-VF.ttf')})`, { weight: '100 900', stretch: '62% 125%' });
    document.fonts.add(await ff.load());
    await K.footInit();
    await document.fonts.load('500 60px "Dubai"'); await document.fonts.load('700 60px "Dubai"'); await document.fonts.load('800 60px "Alexandria"');
    const vo = ctx.timeline.vo;
    this.words = {}; vo.forEach(v => { this.words[v.id] = v.text.trim().split(/\s+/); });
    this.caps = CAPS.map(c => ({ ...c, text: this.words[c.line].slice(c.a, c.b + 1).join(' '), s: ctx.wordTime(c.line, c.a).s }));
    this.tOut = ctx.lineSpan(vo[vo.length - 1].id).s - .05;
    this.caps.forEach((c, i) => { c.end = this.caps[i + 1] ? this.caps[i + 1].s - .06 : this.tOut; });
    this.L = new Map();
  },
  under() { },
  over(t, lt, ctx) {
    const { X } = ctx, { C, F, a, prog, eo, qo, lerp } = K;
    // الشعار بالركن (يختفي مع الختام)
    const outroS = ctx.timeline.scenes.find(s => s.id === 'outro').start;
    const lg = 1 - prog(t, outroS - .05, outroS + .25);
    if (lg > 0) {
      X.save(); X.globalAlpha = lg;
      X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 22; X.shadowOffsetY = 6;
      X.fillStyle = '#fff'; X.beginPath(); X.arc(124, 238, 62, 0, 6.283); X.fill(); X.shadowColor = 'transparent';
      X.beginPath(); X.arc(124, 238, 60, 0, 6.283); X.clip(); K.cover(X, ctx.img('logo'), 124 - 65, 238 - 65, 130, 130);
      X.restore();
    }
    const kout = eo(prog(t, this.tOut, this.tOut + .4));
    if (kout >= 1) return;
    const lay = c => { let Lt = this.L.get(c.text); if (!Lt) { Lt = ctx.text.layout(X, c.text, { family: F.body, weight: 500, size: BAR.size, maxWidth: c.maxW || BAR.maxW, lineHeight: BAR.lh }); this.L.set(c.text, Lt); } return Lt; };
    const cur = this.caps.filter(c => (c.first ? -1 : c.s - .08) <= t && t < c.end + .06).pop();
    const mode = ctx.project.capStyle || 'bar';
    if (mode !== 'bar') return capAlt(X, ctx, t, cur, kout, mode);
    const ci = this.caps.indexOf(cur), prev = ci > 0 ? this.caps[ci - 1] : cur;
    const hOf = c => c ? (lay(c).lines.length > 1 ? 222 : 140) : 140;
    const bh = cur ? lerp(hOf(prev), hOf(cur), qo(prog(t, cur.s - .1, cur.s + .14))) : 140;
    const y0 = BAR.y + kout * 460;
    X.save();
    X.beginPath(); X.rect(0, BAR.y - 70, K.W, 1620 - BAR.y + 70); X.clip();
    // لسان أحمر باسم الشركة (حافة مائلة)
    const ty = y0 - 50;
    const TA = { family: F.body, weight: 700, size: 30, color: '#fff', align: 'right' }, TE = { family: F.en, weight: 600, size: 13, stretch: 'expanded', ls: 3, color: 'rgba(255,255,255,.78)', align: 'right', dir: 'ltr' };
    if (!this.tabW) this.tabW = [K.measure(X, 'كمارا للتجارة', TA), K.measure(X, 'KAMARA TRADING', TE)];
    const xr = 936, xe = xr - this.tabW[0] - 32, tl = xe - this.tabW[1] - 30;
    const tab = () => { X.beginPath(); X.moveTo(1080, ty); X.lineTo(tl + 16, ty); X.lineTo(tl, y0); X.lineTo(1080, y0); X.closePath(); };
    X.fillStyle = C.red; tab(); X.fill();
    K.txt(X, 'كمارا للتجارة', xr, ty + 36, TA);
    X.fillStyle = C.gold; X.save(); X.translate(xr - this.tabW[0] - 16, ty + 25); X.rotate(Math.PI / 4); X.fillRect(-3.5, -3.5, 7, 7); X.restore();
    K.txt(X, 'KAMARA TRADING', xe, ty + 31, TE);
    // لمعة على اللسان أول الفيلم
    const gl = prog(t, .25, 1.15);
    if (gl > 0 && gl < 1) { X.save(); tab(); X.clip(); const gx = lerp(1180, tl - 100, gl); const gg = X.createLinearGradient(gx - 60, 0, gx + 60, 0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,255,255,.4)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = gg; X.fillRect(gx - 80, ty, 160, 50); X.restore(); }
    // الشريط الكحلي (حافة مائلة يسار) + خط أحمر فوقه + فاصل ذهبي يمين
    const g = X.createLinearGradient(0, 0, K.W, 0); g.addColorStop(0, a(C.navy, .86)); g.addColorStop(1, a(C.navy, .96));
    X.fillStyle = g; X.beginPath(); X.moveTo(1080, y0); X.lineTo(64, y0); X.lineTo(36, y0 + bh); X.lineTo(1080, y0 + bh); X.closePath(); X.fill();
    X.fillStyle = C.red; X.fillRect(64, y0, 1016, 4);
    X.fillStyle = a(C.gold, .9); X.fillRect(976, y0 + 30, 4, bh - 60);
    // المقطع الحالي: كل كلمة تطلع من تحت خطها بـ7 فريمات
    if (cur) {
      const Lt = lay(cur), nl = Lt.lines.length, by = y0 + (nl > 1 ? 92 : 96);
      const out = qo(prog(t, cur.end - .04, cur.end + .1));
      X.save(); X.beginPath(); X.rect(40, y0 + 6, 1000, bh - 6); X.clip();
      ctx.text.drawLayout(X, Lt, BAR.right, by, {
        align: 'right', color: C.ink,
        perWord: i => {
          const wi = cur.a + i, s = cur.first ? -1 : ctx.wordTime(cur.line, wi).s;
          const k = eo(prog(t, s - .05, s + .07));
          if (k <= 0) return { skip: true };
          const gold = cur.gold && cur.gold.includes(wi);
          return { clipUp: 1, dy: (1 - k) * BAR.size * .85 - out * 40, alpha: 1 - out, color: gold ? C.gold : C.ink };
        }
      });
      X.restore();
    }
    X.restore();
  }
});
