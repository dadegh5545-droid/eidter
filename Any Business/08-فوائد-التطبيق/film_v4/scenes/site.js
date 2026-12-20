/* الفصل 02 — «وتبي موقع إلكتروني لشركتك أو مطعمك؟ نصمّمه، ونستضيفه، ونطلقه لك.»
              + «موقع تعريفي أو متجر إلكتروني… باسمك الخاص، ويطلع لعملائك في قوقل.»
   «موقع» متصفح يرتسم إطاره ← «لشركتك» موقع شركة يتركّب قطعة قطعة ← «مطعمك» مسحة تقلبه موقع مطعم (طبق + منيو)
   ← «نصمّمه» خطوط تصميم ومقابض حول العنوان، «ونستضيفه» قفل https بشريط العنوان، «ونطلقه» نقطة خضراء «الموقع شغّال»
   ← «موقع تعريفي أو متجر» المتصفح يصغر يسار ومتجر يدخل يمين ← «باسمك الخاص» شريط عنوان كبير يكتب matamak.qa حرف حرف
   ← «ويطلع لعملائك في قوقل» لقطة من داخل التطبيق (باقة الموقع + نطاقك + Search Console + الملف التجاري على Google). */
MOTION.scene({
  id: 'site',
  /* موقع مرسوم بمقاس أساسي 840×900 (الشريط العلوي 64) */
  site(X, ctx, t, kind, k) {
    const P = ctx.P, { a, rr, eo, prog, clamp, icon } = AB;
    const up = (i, y) => (1 - eo(clamp(k * 1.6 - i * .18))) * 40;            // كل قطعة تطلع ورا اللي قبلها
    const al = i => clamp(k * 1.6 - i * .18);
    const S = kind === 'rs' ? { bg: '#471F34', acc: P.pink, ink: P.cream, title: 'مطعمك', sub: 'أطباق بيتية طازجة كل يوم', cta: 'اطلب الآن' }
      : { bg: '#0B6B61', acc: P.mint, ink: '#FFFFFF', title: 'شركتك', sub: 'حلول احترافية لعملائك', cta: 'تواصل معنا' };
    // النافبار
    X.save(); X.globalAlpha *= al(0); X.translate(0, up(0));
    X.fillStyle = S.bg; rr(X, 774, 86, 42, 42, 10); X.fill();
    ctx.text(X, S.title, 760, 117, { family: 'display', weight: 800, size: 26, color: P.inkd, align: 'right' });
    X.fillStyle = a(P.inkd, .25); [0, 1, 2].forEach(j => { rr(X, 40 + j * 92, 101, 72, 12, 6); X.fill(); });
    X.restore();
    // الهيرو
    X.save(); X.globalAlpha *= al(1); X.translate(0, up(1));
    const g = X.createLinearGradient(0, 150, 0, 480); g.addColorStop(0, S.bg); g.addColorStop(1, AB.mix(S.bg, '#000000', .25));
    X.fillStyle = g; rr(X, 30, 150, 780, 330, 24); X.fill();
    ctx.text(X, S.title, 770, 280, { family: 'display', weight: 900, size: 76, color: S.ink, align: 'right' });
    ctx.text(X, S.sub, 770, 336, { family: 'body', weight: 600, size: 28, color: a(S.ink, .82), align: 'right' });
    X.fillStyle = S.acc; rr(X, 560, 376, 210, 62, 14); X.fill();
    ctx.text(X, S.cta, 665, 416, { family: 'display', weight: 800, size: 25, color: kind === 'rs' ? '#FFFFFF' : P.navy });
    if (kind === 'rs') {                       // طبق من فوق
      const cx = 200, cy = 315;
      X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.ellipse(cx + 8, cy + 14, 118, 112, 0, 0, 7); X.fill();
      X.fillStyle = '#F4EFE6'; X.beginPath(); X.arc(cx, cy, 116, 0, 7); X.fill();
      X.fillStyle = '#E2DACB'; X.beginPath(); X.arc(cx, cy, 88, 0, 7); X.fill();
      X.fillStyle = '#E9B949'; X.beginPath(); X.arc(cx, cy, 78, 0, 7); X.fill();
      [[-30, -18, 20], [18, -30, 17], [28, 16, 21], [-14, 26, 18], [-38, 20, 14]].forEach(([dx, dy, r]) => { X.fillStyle = '#8A4B2A'; X.beginPath(); X.arc(cx + dx, cy + dy, r, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.18)'; X.beginPath(); X.arc(cx + dx - r * .3, cy + dy - r * .3, r * .35, 0, 7); X.fill(); });
      [[4, -6], [-50, -2], [44, -10], [6, 48], [-22, -44]].forEach(([dx, dy]) => { X.fillStyle = '#3F9A5B'; X.beginPath(); X.ellipse(cx + dx, cy + dy, 7, 4, dx * .1, 0, 7); X.fill(); });
    } else {
      X.fillStyle = a('#FFFFFF', .12); rr(X, 92, 200, 220, 230, 20); X.fill();
      icon(X, 'store', 202, 312, 140, 1, '#FFFFFF', 7);
    }
    X.restore();
    // صف الخدمات / المنيو
    const rows = kind === 'rs' ? [['مشاوي', '45 ر.ق'], ['برياني', '38 ر.ق'], ['حلى', '22 ر.ق']] : [['خدماتنا', 'chart'], ['فريقنا', 'users'], ['أعمالنا', 'check']];
    rows.forEach(([nm, v], j) => {
      X.save(); X.globalAlpha *= al(2 + j * .5); X.translate(0, up(2 + j * .5));
      const x = 560 - j * 265, y = 510;
      X.fillStyle = '#F1ECE3'; rr(X, x, y, 250, 200, 20); X.fill();
      if (kind === 'rs') {
        X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(x + 125, y + 70, 46, 0, 7); X.fill();
        X.fillStyle = ['#8A4B2A', '#E9B949', P.pink][j]; X.beginPath(); X.arc(x + 125, y + 70, 32, 0, 7); X.fill();
        ctx.text(X, nm, x + 125, y + 150, { family: 'display', weight: 800, size: 28, color: P.inkd });
        ctx.text(X, v, x + 125, y + 186, { family: 'body', weight: 700, size: 24, color: P.pink });
      } else {
        X.fillStyle = a(P.teal, .14); rr(X, x + 90, y + 28, 70, 70, 16); X.fill();
        icon(X, v, x + 125, y + 63, 44, 1, P.teal, 5);
        ctx.text(X, nm, x + 125, y + 146, { family: 'display', weight: 800, size: 28, color: P.inkd });
        X.fillStyle = a(P.inkd, .16); rr(X, x + 55, y + 166, 140, 10, 5); X.fill();
      }
      X.restore();
    });
    // تذييل
    X.save(); X.globalAlpha *= al(4); X.fillStyle = a(P.inkd, .1); rr(X, 30, 750, 780, 2, 1); X.fill();
    X.fillStyle = a(P.inkd, .18); [0, 1, 2, 3].forEach(j => { rr(X, 620 - j * 150, 790, 120, 12, 6); X.fill(); }); X.restore();
  },
  /* متجر بمقاس 840×900 */
  store(X, ctx, k) {
    const P = ctx.P, { a, rr, clamp, eo, icon } = AB;
    const al = i => clamp(k * 1.6 - i * .15), up = i => (1 - eo(al(i))) * 40;
    X.save(); X.globalAlpha *= al(0);
    X.fillStyle = P.pink; rr(X, 774, 86, 42, 42, 10); X.fill();
    ctx.text(X, 'متجرك', 760, 117, { family: 'display', weight: 800, size: 26, color: P.inkd, align: 'right' });
    // سلة
    X.strokeStyle = P.inkd; X.lineWidth = 4; X.lineJoin = 'round'; X.beginPath(); X.moveTo(40, 94); X.lineTo(52, 94); X.lineTo(62, 124); X.lineTo(92, 124); X.lineTo(100, 102); X.lineTo(56, 102); X.stroke();
    X.fillStyle = P.pink; X.beginPath(); X.arc(100, 90, 11, 0, 7); X.fill(); ctx.text(X, '2', 100, 96, { family: 'num', weight: 800, size: 15, color: '#fff', dir: 'ltr' });
    X.restore();
    const items = [['cup', 'قهوة مختصة', '25 ر.ق'], ['gift', 'بوكس هدايا', '120 ر.ق'], ['plant', 'نبتة مكتب', '60 ر.ق'], ['cup', 'كوب حراري', '45 ر.ق']];
    items.forEach(([kd, nm, pr], j) => {
      const x = j % 2 === 0 ? 432 : 30, y = 160 + Math.floor(j / 2) * 360;
      X.save(); X.globalAlpha *= al(1 + j * .6); X.translate(0, up(1 + j * .6));
      X.fillStyle = '#FFFFFF'; rr(X, x, y, 378, 340, 22); X.fill(); X.strokeStyle = a(P.inkd, .08); X.lineWidth = 2; rr(X, x, y, 378, 340, 22); X.stroke();
      AB.photo(X, ctx, kd, x + 14, y + 14, 350, 190, 1);
      ctx.text(X, nm, x + 360, y + 248, { family: 'display', weight: 800, size: 28, color: P.inkd, align: 'right' });
      ctx.text(X, pr, x + 360, y + 292, { family: 'body', weight: 700, size: 25, color: P.teal, align: 'right' });
      X.fillStyle = P.teal; rr(X, x + 18, y + 262, 112, 52, 12); X.fill(); icon(X, 'plus', x + 74, y + 288, 26, 1, '#fff', 5);
      X.restore();
    });
  },
  /* إطار المتصفح: فاضي، والمحتوى يترسم داخله بـfn */
  browser(X, ctx, x, y, sc, kFrame, o, fn) {
    const P = ctx.P, { a, rr, clamp } = AB, W = 840, H = 900;
    if (kFrame <= 0) return;
    X.save(); X.translate(x, y); X.scale(sc, sc);
    // ظل + ورق
    X.save(); X.globalAlpha *= clamp(kFrame * 1.4); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 80; X.shadowOffsetY = 34;
    X.fillStyle = P.paper; rr(X, 0, 0, W, H, 34); X.fill(); X.restore();
    // الإطار يرتسم
    if (kFrame < 1) { const per = 2 * (W + H); X.save(); X.strokeStyle = P.mint; X.lineWidth = 4; X.setLineDash([per * kFrame, per]); rr(X, 0, 0, W, H, 34); X.stroke(); X.restore(); }
    X.save(); X.globalAlpha *= clamp(kFrame * 1.4);
    X.save(); rr(X, 0, 0, W, H, 34); X.clip();
    X.fillStyle = '#ECE5D8'; X.fillRect(0, 0, W, 64);
    [P.pink, '#E9C46A', P.mint].forEach((c, j) => { X.fillStyle = c; X.beginPath(); X.arc(34 + j * 26, 32, 8, 0, 7); X.fill(); });
    X.fillStyle = '#FFFFFF'; rr(X, 150, 14, 600, 36, 18); X.fill();
    // شريط العنوان: قفل + الحالة
    if (o.lock > 0) { X.save(); X.globalAlpha *= o.lock; X.strokeStyle = P.teal; X.lineWidth = 3; X.beginPath(); X.arc(186, 28, 7, Math.PI, 0); X.stroke(); X.fillStyle = P.teal; rr(X, 176, 28, 20, 15, 3); X.fill(); X.restore();
      ctx.text(X, 'https://', 206, 39, { family: 'num', weight: 600, size: 17, color: P.teal, align: 'left', dir: 'ltr', alpha: o.lock }); }
    if (o.live > 0) { X.fillStyle = a('#22C55E', o.live); X.beginPath(); X.arc(724, 32, 8, 0, 7); X.fill();
      ctx.text(X, 'شغّال', 706, 39, { family: 'body', weight: 700, size: 18, color: '#15803D', align: 'right', alpha: o.live }); }
    X.translate(0, 0); fn();
    X.restore();
    X.restore();
    X.restore();
  },
  draw(t, lt, ctx) {
    const { X, P } = ctx, { eo, co, qio, prog, clamp, lerp, a, head, icon, wf, rr, cursor } = AB;
    AB.bg(X, ctx, t);
    X.save(); { const dz = 1 + .025 * co(lt / ctx.scene.dur); X.translate(540, 1000); X.scale(dz, dz); X.translate(-540, -1000); }
    const A = i => ctx.wordTime('l6', i).s, B = i => ctx.wordTime('l7', i).s;
    const tSite = wf(ctx, 'l6', 'موقع', 1), tCo = wf(ctx, 'l6', 'لشركتك', 3), tRs = wf(ctx, 'l6', 'مطعمك', 5);
    const tDes = wf(ctx, 'l6', 'نصممه', 6), tHost = wf(ctx, 'l6', 'ونستضيفه', 7), tLau = wf(ctx, 'l6', 'ونطلقه', 8);
    const tProf = B(0), tStore = wf(ctx, 'l7', 'متجر', 3), tName = wf(ctx, 'l7', 'باسمك', 5), tUp = wf(ctx, 'l7', 'ويطلع', 7);

    /* المتصفح الرئيسي: يصغر ويروح يسار على «موقع تعريفي» */
    const kF = eo(prog(t, tSite - .15, tSite + .55));
    const kS = qio(prog(t, tProf - .1, tProf + .55));
    const bx = lerp(120, 64, kS), by = lerp(540, 640, kS), bs = lerp(1, .5, kS);
    const kLock = eo(prog(t, tHost, tHost + .35)), kLive = eo(prog(t, tLau + .1, tLau + .45));
    const kCo = prog(t, tCo - .1, tCo + 1.1), kWipe = qio(prog(t, tRs - .12, tRs + .4)), kRs = prog(t, tRs - .05, tRs + .9);
    this.browser(X, ctx, bx, by, bs, kF, { lock: kLock, live: kLive }, () => {
      X.save(); X.beginPath(); X.rect(0, 64, 840 * (1 - kWipe), 836); X.clip(); this.site(X, ctx, t, 'co', kCo); X.restore();
      if (kWipe > 0) {
        X.save(); X.beginPath(); X.rect(840 * (1 - kWipe), 64, 840 * kWipe + 2, 836); X.clip(); X.fillStyle = P.paper; X.fillRect(0, 64, 840, 836); this.site(X, ctx, t, 'rs', Math.max(kRs, .6 + .4 * kRs)); X.restore();
        if (kWipe < 1) { X.fillStyle = P.mint; X.fillRect(840 * (1 - kWipe) - 3, 64, 6, 836); }
      }
      // «نصمّمه»: خطوط تصميم ومقابض حول العنوان
      const kD = eo(prog(t, tDes - .05, tDes + .35)) * (1 - eo(prog(t, tHost + .1, tHost + .5)));
      if (kD > 0) {
        X.save(); X.globalAlpha *= kD; X.strokeStyle = P.pink; X.lineWidth = 2; X.setLineDash([10, 8]);
        [[30, 0, 30, 900], [810, 0, 810, 900], [0, 150, 840, 150], [0, 480, 840, 480]].forEach(([x0, y0, x1, y1]) => { X.beginPath(); X.moveTo(x0, y0); X.lineTo(x1, y1); X.stroke(); });
        X.setLineDash([]); X.lineWidth = 3; X.strokeRect(540, 215, 245, 140);
        [[540, 215], [785, 215], [540, 355], [785, 355]].forEach(([x, y]) => { X.fillStyle = '#FFFFFF'; X.fillRect(x - 8, y - 8, 16, 16); X.strokeRect(x - 8, y - 8, 16, 16); });
        X.restore();
      }
    });
    /* «نصمّمه / ونستضيفه / ونطلقه»: ثلاث خطوات تحت المتصفح */
    const steps = [['تصميم', 'spark', tDes], ['استضافة', 'box', tHost], ['إطلاق', 'send', tLau]];
    const kOutSteps = eo(prog(t, tProf - .2, tProf + .2));
    steps.forEach(([nm, ic, T0], j) => {
      const k = eo(prog(t, T0 - .1, T0 + .35)) * (1 - kOutSteps); if (k <= 0) return;
      const w = 262, x = 818 - j * 278 - w / 2 + 131, y = 1500 + (1 - k) * 30;
      X.save(); X.globalAlpha *= k; X.fillStyle = a(P.mint, .14); rr(X, x - w / 2 + 2, y, w - 4, 92, 16); X.fill();
      X.strokeStyle = a(P.mint, .5); X.lineWidth = 2; rr(X, x - w / 2 + 2, y, w - 4, 92, 16); X.stroke(); X.restore();
      icon(X, ic, x + 82, y + 46, 40, k, P.mint, 4.5);
      ctx.text(X, nm, x + 48, y + 57, { family: 'display', weight: 800, size: 31, color: P.cream, align: 'right', alpha: k });
      const kc = eo(prog(t, T0 + .2, T0 + .5)) * (1 - kOutSteps);
      if (kc > 0) { X.fillStyle = a(P.mint, kc); X.beginPath(); X.arc(x - 84, y + 46, 20, 0, 7); X.fill(); icon(X, 'check', x - 84, y + 46, 26, kc, P.navy, 4.5); }
    });
    // «الموقع شغّال» يطلع فوق المتصفح على «ونطلقه»
    const kL = eo(prog(t, tLau + .15, tLau + .5)) * (1 - kOutSteps);
    if (kL > 0) {
      X.save(); X.globalAlpha *= kL; X.translate(0, (1 - kL) * 20);
      X.fillStyle = '#22C55E'; rr(X, 360, 1418, 360, 60, 30); X.fill();
      X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(684, 1448, 9, 0, 7); X.fill();
      const pr = prog(t, tLau + .5, tLau + 1.5); if (pr > 0 && pr < 1) { X.strokeStyle = a('#22C55E', .6 * (1 - pr)); X.lineWidth = 4; rr(X, 360 - 20 * pr, 1418 - 20 * pr, 360 + 40 * pr, 60 + 40 * pr, 30 + 20 * pr); X.stroke(); }
      X.restore();
      ctx.text(X, 'موقعك شغّال الحين', 524, 1458, { family: 'display', weight: 800, size: 27, color: '#FFFFFF', alpha: kL });
    }

    /* «أو متجر إلكتروني»: متجر يدخل يمين */
    const kSt = eo(prog(t, tStore - .2, tStore + .45));
    if (kSt > 0) this.browser(X, ctx, lerp(1180, 596, kSt), 640, .5, 1, { lock: 1, live: 1 }, () => this.store(X, ctx, prog(t, tStore - .1, tStore + 1.1)));
    // وسوم النوعين
    const kT1 = eo(prog(t, tProf + .1, tProf + .5)), kT2 = eo(prog(t, tStore + .05, tStore + .45));
    const hiL = 1 - eo(prog(t, tStore - .1, tStore + .3)) * .5;
    if (kT1 > 0) AB.tag(X, ctx, 'موقع تعريفي', 274, 596, { align: 'center', size: 30, fill: a(P.mint, .18 + .1 * hiL), color: P.mint, alpha: kT1 });
    if (kT2 > 0) AB.tag(X, ctx, 'متجر إلكتروني', 806, 596, { align: 'center', size: 30, fill: a(P.pink, .22), color: '#F7A3BA', alpha: kT2 });

    /* «باسمك الخاص»: شريط عنوان كبير يكتب الدومين */
    const kN = eo(prog(t, tName - .2, tName + .3));
    if (kN > 0) {
      const y = 1250 + (1 - kN) * 40, w = 820, x = 540 - w / 2;
      X.save(); X.globalAlpha *= kN; X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 50; X.shadowOffsetY = 20;
      X.fillStyle = '#FFFFFF'; rr(X, x, y, w, 120, 60); X.fill(); X.restore();
      // قفل
      X.save(); X.globalAlpha *= kN; X.strokeStyle = P.teal; X.lineWidth = 5; X.beginPath(); X.arc(x + 70, y + 54, 13, Math.PI, 0); X.stroke(); X.fillStyle = P.teal; rr(X, x + 52, y + 54, 36, 28, 6); X.fill(); X.restore();
      const dom = 'www.matamak.qa', n = Math.round(dom.length * clamp(prog(t, tName + .05, tName + .05 + dom.length * .055)));
      const str = dom.slice(0, n);
      X.save(); X.font = '700 52px Inter'; const tw = X.measureText(str).width; const tw2 = X.measureText(dom.slice(0, Math.min(n, 11))).width; X.restore();
      ctx.text(X, dom.slice(0, Math.min(n, 11)), x + 122, y + 78, { family: 'num', weight: 700, size: 52, color: P.inkd, align: 'left', dir: 'ltr', alpha: kN });
      if (n > 11) ctx.text(X, dom.slice(11, n), x + 122 + tw2, y + 78, { family: 'num', weight: 800, size: 52, color: P.teal, align: 'left', dir: 'ltr', alpha: kN });
      if (Math.sin(t * 9) > -.2 || n < dom.length) { X.fillStyle = a(P.teal, kN); X.fillRect(x + 128 + tw, y + 34, 4, 56); }
      // وسم «اسمك»
      const kk = eo(prog(t, tName + .85, tName + 1.2));
      if (kk > 0) AB.tag(X, ctx, 'دومينك الخاص', x + w - 30, y + 60, { align: 'right', size: 26, fill: a(P.teal, .14), color: P.teal, alpha: kk * kN });
    }
    X.restore();

    /* من داخل التطبيق: باقة الموقع + «يجدونك على Google» — على «ويطلع لعملائك في قوقل» */
    { const t0 = tUp - .12;
      AB.proof(X, ctx, t, { img: 'p5', t0, w: 860, cy: 1120, hl: [{ kind: 'under', x: 190, y: 240, w: 935, h: 75, at: t0 + .45 }, { x: 180, y: 915, w: 960, h: 485, at: t0 + .95, r: 30 }] }); }

    /* العناوين */
    const hs = { size: 90, maxWidth: 1000 };
    head(X, ctx, t, 'وتبي موقع إلكتروني', 540, 420, { ...hs, line: 'l6', from: 0, out: A(3) - .16 });
    head(X, ctx, t, 'لشركتك أو مطعمك؟', 540, 420, { ...hs, line: 'l6', from: 3, out: A(6) - .16, colorOf: i => i === 2 ? P.pink : undefined });
    head(X, ctx, t, 'نصمّمه، ونستضيفه، ونطلقه لك.', 540, 420, { ...hs, size: 62, maxWidth: 1040, line: 'l6', from: 6, out: B(0) - .16 });
    head(X, ctx, t, 'موقع تعريفي أو متجر إلكتروني…', 540, 420, { ...hs, size: 58, maxWidth: 1040, line: 'l7', from: 0, out: B(5) - .16 });
    head(X, ctx, t, 'باسمك الخاص،', 540, 420, { ...hs, line: 'l7', from: 5, out: B(7) - .16 });
    head(X, ctx, t, 'ويطلع لعملائك في قوقل.', 540, 420, { ...hs, size: 66, maxWidth: 1040, line: 'l7', from: 7, colorOf: i => i === 3 ? P.mint : undefined });
  },
});
