/* «طلباتك وفريقك ورواتبهم وحساباتك… كلها قدامك.» — لحظة العمق (z-space).
   أربع كروت زجاجية تطير من العمق كل وحدة على كلمتها (الطلبات، الحضور، الرواتب، الحسابات) وتتوزع بالفراغ،
   وعلى «كلها قدامك» تتجمع بلوحة تحكم وحدة قدام الكاميرا. */
const OPS_TEX = {
  base(ctx, title, iconName, col) {
    const c = document.createElement('canvas'); c.width = 900; c.height = 620; const X = c.getContext('2d'), P = ctx.P;
    X.fillStyle = P.paper; AB.rr(X, 0, 0, 900, 620, 50); X.fill();
    X.fillStyle = AB.a(col, col === P.sand ? .9 : .28); AB.rr(X, 740, 40, 116, 116, 30); X.fill();
    AB.icon(X, iconName, 798, 98, 74, 1, P.inkd, 7);
    ctx.text(X, title, 712, 124, { family: 'display', weight: 800, size: 62, color: P.inkd, align: 'right' });
    return { c, X, P };
  },
  orders(ctx) {
    const { c, X, P } = OPS_TEX.base(ctx, 'الطلبات', 'box', P_(ctx).pink);
    [['جديد', '4', P.mint], ['قيد التنفيذ', '5', P.sand], ['جاهز', '8', P.pink]].forEach(([l, v, col], i) => {
      const x = 600 - i * 278; X.fillStyle = AB.a(col, col === P.sand ? .75 : .25); AB.rr(X, x, 210, 256, 350, 34); X.fill();
      ctx.text(X, v, x + 128, 400, { family: 'num', weight: 800, size: 150, color: P.inkd, dir: 'ltr' });
      ctx.text(X, l, x + 128, 500, { family: 'body', weight: 700, size: 40, color: P.inkd });
    });
    return c;
  },
  team(ctx) {
    const { c, X, P } = OPS_TEX.base(ctx, 'الحضور اليوم', 'cal', P_(ctx).sand);
    const ini = ['أ', 'م', 'خ', 'ن', 'س', 'ر', 'ع'];
    ini.forEach((s, i) => {
      const x = 800 - i * 116, y = 300, on = i !== 5;
      X.fillStyle = on ? P.teal : '#C9D3D3'; X.beginPath(); X.arc(x, y, 48, 0, 7); X.fill();
      ctx.text(X, s, x, y + 17, { family: 'display', weight: 800, size: 44, color: '#fff' });
      X.fillStyle = on ? '#2FC08A' : '#E5577E'; X.strokeStyle = P.paper; X.lineWidth = 7; X.beginPath(); X.arc(x + 34, y + 34, 14, 0, 7); X.stroke(); X.fill();
    });
    ctx.text(X, '6 من 7 حاضرين', 850, 480, { family: 'display', weight: 800, size: 54, color: P.inkd, align: 'right' });
    X.fillStyle = AB.a(P.inkd, .1); AB.rr(X, 50, 520, 800, 22, 11); X.fill(); X.fillStyle = P.teal; AB.rr(X, 50 + 800 / 7, 520, 800 * 6 / 7, 22, 11); X.fill();
    return c;
  },
  payroll(ctx) {
    const { c, X, P } = OPS_TEX.base(ctx, 'الرواتب', 'note', P_(ctx).mint);
    ['أحمد', 'مريم', 'خالد'].forEach((n, i) => {
      const y = 200 + i * 96; X.fillStyle = AB.a(P.inkd, .05); AB.rr(X, 44, y, 812, 80, 20); X.fill();
      ctx.text(X, n, 820, y + 54, { family: 'body', weight: 700, size: 40, color: P.inkd, align: 'right' });
      X.fillStyle = AB.a(P.mint, .4); AB.rr(X, 70, y + 14, 190, 52, 12); X.fill();
      ctx.text(X, 'مدفوع', 186, y + 52, { family: 'body', weight: 700, size: 32, color: P.teal }); AB.icon(X, 'check', 100, y + 40, 34, 1, P.teal, 5);
    });
    ctx.text(X, 'رواتب الشهر: تم الصرف', 850, 560, { family: 'display', weight: 800, size: 44, color: P.teal, align: 'right' });
    return c;
  },
  money(ctx) {
    const { c, X, P } = OPS_TEX.base(ctx, 'الحسابات', 'chart', P_(ctx).mint);
    const pts = [[60, 470], [190, 430], [320, 445], [450, 360], [580, 330], [710, 250], [840, 210]];
    const g = X.createLinearGradient(0, 200, 0, 540); g.addColorStop(0, AB.a(P.mint, .55)); g.addColorStop(1, AB.a(P.mint, 0));
    X.fillStyle = g; X.beginPath(); X.moveTo(60, 540); pts.forEach(p => X.lineTo(p[0], p[1])); X.lineTo(840, 540); X.closePath(); X.fill();
    X.strokeStyle = P.teal; X.lineWidth = 10; X.lineJoin = 'round'; X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.stroke();
    X.strokeStyle = P.pink; X.lineWidth = 7; X.setLineDash([16, 12]); X.beginPath(); [[60, 500], [320, 490], [580, 480], [840, 470]].forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.stroke(); X.setLineDash([]);
    X.fillStyle = P.teal; X.beginPath(); X.arc(840, 210, 14, 0, 7); X.fill();
    ctx.text(X, 'الإيرادات', 850, 590, { family: 'body', weight: 700, size: 32, color: P.teal, align: 'right' });
    ctx.text(X, 'المصروفات', 640, 590, { family: 'body', weight: 700, size: 32, color: P.pink, align: 'right' });
    return c;
  },
};
function P_(ctx) { return ctx.P; }
MOTION.scene({
  id: 'ops',
  setup(ctx) {
    const { THREE } = ctx;
    this.st = ctx.stage3D({ fov: 34, camera: [0, 0, 22], env: 'room', tone: 'neutral', bloom: { strength: .35, radius: .5, threshold: 1.3 } });
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-4, 6, 8); this.st.add(key);
    const mkTex = c => { const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 16; return tx; };
    const CW = 3.0, CH = 3.0 * 620 / 900;
    const slabMat = new THREE.MeshPhysicalMaterial({ color: '#EFE9DE', roughness: .35, clearcoat: 1, clearcoatRoughness: .15, envMapIntensity: .8 });
    this.cards = ['orders', 'team', 'payroll', 'money'].map((k, i) => {
      const g = new THREE.Group();
      const slab = new THREE.Mesh(new ctx.RoundedBoxGeometry(CW, CH, .12, 6, .16), slabMat); g.add(slab);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), new THREE.MeshBasicMaterial({ map: mkTex(OPS_TEX[k](ctx)), transparent: true, toneMapped: false }));
      face.position.z = .065; g.add(face);
      this.st.add(g); return g;
    });
    // لوحة خلفية للتجميع
    const bc = document.createElement('canvas'); bc.width = 1100; bc.height = 893; const bx = bc.getContext('2d'), P = ctx.P;
    bx.fillStyle = 'rgba(6,20,26,.92)'; AB.rr(bx, 0, 0, 1100, 893, 60); bx.fill(); bx.strokeStyle = 'rgba(244,239,230,.14)'; bx.lineWidth = 4; AB.rr(bx, 2, 2, 1096, 889, 58); bx.stroke();
    bx.fillStyle = '#fff'; AB.rr(bx, 975, 32, 84, 84, 20); bx.fill(); ctx.text(bx, 'AB', 1017, 89, { family: 'num', weight: 800, size: 40, color: P.teal, dir: 'ltr' });
    ctx.text(bx, 'لوحة شركتك', 950, 92, { family: 'display', weight: 800, size: 50, color: P.cream, align: 'right' });
    this.board = new THREE.Mesh(new THREE.PlaneGeometry(6.9, 5.6), new THREE.MeshBasicMaterial({ map: mkTex(bc), transparent: true, toneMapped: false, depthWrite: false }));
    this.board.position.z = -.4; this.st.add(this.board);
    this.EXP = [[-1.05, .8, 3.6, .1, .42, -.05], [1.25, -.45, 1.2, -.06, -.45, .04], [-1.2, -2.1, 4.6, .12, .5, .03], [1.15, -3.6, 2.4, -.14, -.34, -.05]];
    this.GRID = [[1.62, .55], [-1.62, .55], [1.62, -1.67], [-1.62, -1.67]];
    this.CW = CW; this.CH = CH;
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, kick } = AB;
    AB.bg(X, ctx, t, { l1: .09 });
    const W = i => ctx.wordTime('l9', i).s, kA = qio(prog(t, W(4) - .12, W(4) + .55)), kPush = qio(prog(t, W(5) - .1, 31.95));
    const cam = this.st.camera, orb = (1 - kA) * (Math.sin(lt * .5) * .18 - .1);
    cam.position.set(Math.sin(orb) * 22, .3 * (1 - kA), lerp(lerp(24.5, 22.5, co(prog(lt, 0, 3.4))), 22.6 - 1.1 * kPush, kA)); cam.lookAt(0, -.75 * (1 - kA) - .5 * kA, 0);
    this.cards.forEach((g, i) => {
      const k = eo(prog(t, W(i) - .14, W(i) + .55)), e = this.EXP[i], gr = this.GRID[i];
      const hover = Math.sin(t * 1.3 + i * 1.7) * .08 * (1 - kA);
      const ex = [e[0], e[1] + hover, e[2]], from = [e[0] * 3, e[1] * 2.2 - 1, -38];
      const p = [lerp(from[0], ex[0], k), lerp(from[1], ex[1], k), lerp(from[2], ex[2], k)];
      const q = [lerp(p[0], gr[0], kA), lerp(p[1], gr[1] - .5, kA), lerp(p[2], 0, kA)];
      g.position.set(q[0], q[1], q[2]);
      g.rotation.set(lerp(e[3] + (1 - k) * .9, 0, kA), lerp(e[4] + (1 - k) * -1.4, 0, kA), lerp(e[5], 0, kA));
      g.visible = k > 0.001;
      g.scale.setScalar(lerp(1, 1.04, kA));
    });
    const kb = eo(prog(t, W(4) + .05, W(4) + .6));
    this.board.visible = kb > .001; this.board.material.opacity = kb; this.board.scale.setScalar(.9 + .1 * kb); this.board.position.y = -.75;
    this.st.draw(X);
    // الكلمات وحدة وحدة
    const words = ['طلباتك', 'وفريقك', 'ورواتبهم', 'وحساباتك'];
    words.forEach((w, i) => head(X, ctx, t, w, 540, 445, { size: 150, times: [W(i)], out: i < 3 ? W(i + 1) - .16 : W(4) - .2, dur: .45 }));
    head(X, ctx, t, 'كلها قدامك.', 540, 445, { size: 136, line: 'l9', from: 4 });
    kick(X, ctx, t, 'أرقام توضيحية', 540, 1520, W(0) + .4, { size: 24, color: a(P.cream, .45) });
  },
});
