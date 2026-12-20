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
