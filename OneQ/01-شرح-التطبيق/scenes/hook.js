/* 1 · الهوك — OneQ (l1 + l2)
   l1 «تبي تبدأ تمرين.. وما تدري من وين؟»: دمبل خطي (رسمة Hairline، hairline/dumbbell.js، مصوّرة فريمات) على أرضية عنابية
      بخطوط مائلة من تصميم الشاشات. على «تمرين» يرتفع ويلف، وعلى «وما تدري من وين؟» ينزل ويرجع مكانه.
   l2 «وَن كيو.. ناديك، ومدربك، بلمسة وحدة.»: الدمبل يبعد ويخفت، وشعار OneQ (من شاشة البداية) ينكشف: الاسم أول،
      ثم الجملة تحته تنمسح من اليمين كلمة كلمة مع الصوت. كل نص من facts.md. */
(() => {
  const NF = 118, CAP_FPS = 30, LIFT_AT = 1.0;   // بالمقطع المصوّر: المؤشر يوصل عند ~1.0 ث فيبدأ يرتفع
  const hatch = (X, P, a) => { X.save(); X.globalAlpha = a; X.strokeStyle = P.ink; X.lineWidth = 2; for (let i = -1400; i < 1300; i += 44) { X.beginPath(); X.moveTo(i, 0); X.lineTo(i + 1100, 1920); X.stroke(); } X.restore(); };
  window.OQ = { hatch };
  MOTION.scene({
    id: 'hook',
    setup(ctx) {
      const M = document.createElement('canvas').getContext('2d');
      this.a = ctx.text.layout(M, 'تبي تبدأ تمرين..', { family: 'display', weight: 700, size: 104 });
      this.b = ctx.text.layout(M, 'وما تدري من وين؟', { family: 'display', weight: 700, size: 104 });
    },
    draw(t, lt, ctx) {
      const { X, P, at } = ctx;
      const W = (l, i) => ctx.wordTime(l, i);
      X.fillStyle = P.bg; X.fillRect(0, 0, 1080, 1920);
      hatch(X, P, 0.06);
      const g = X.createRadialGradient(540, 1020, 40, 540, 1020, 760); g.addColorStop(0, 'rgba(201,162,126,0.20)'); g.addColorStop(1, 'rgba(201,162,126,0)');
      X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);

      // الدمبل: فريم المقطع المصوّر، مضبوط بحيث يبدأ الرفع مع «تمرين»
      const tLift = W('l1', 2).s - 0.05, L2 = W('l2', 0).s;
      const ct = t - (tLift - LIFT_AT), fi = Math.max(1, Math.min(NF, 1 + Math.floor(ct * CAP_FPS)));
      const out = at(t, L2 - 0.15, L2 + 0.45, 'cubicInOut');
      const din = at(lt, 0, 0.5, 'expoOut');
      if (out < 1) {
        const im = ctx.img('d' + fi), s = (1.02 + 0.03 * at(lt, 0, 4, 'sineInOut')) * (1 - 0.12 * out);
        X.save(); X.globalAlpha = din * (1 - out);
        X.translate(540, 1060 + 30 * out); X.scale(s * 1.22, s * 1.22); X.drawImage(im, -540, -400, 1080, 800); X.restore();
      }

      // l1: سطرين، كلمة كلمة مع الصوت، ويطلعون مع بداية l2
      const cap = (L, from, y) => ctx.text.drawLayout(X, L, 540, y, { perWord: (i) => {
        const w = W('l1', from + i), k = at(t, w.s - 0.07, w.s + 0.26, 'expoOut'), ko = at(t, L2 - 0.3, L2 + 0.1, 'cubicIn');
        return { clipUp: 1, dy: (1 - k) * 90 - ko * 40, alpha: (k > 0.001 ? 1 : 0) * (1 - ko), color: from + i === 2 ? P.acc : P.ink };
      } });
      if (t < L2 + 0.1) { cap(this.a, 0, 330); cap(this.b, 3, 460); }

      // l2: الشعار ينكشف — الاسم (أعلى 58٪ من الصورة) ثم الجملة تحته من اليمين مع الكلمات 1..5
      const k0 = at(t, L2 - 0.05, L2 + 0.5, 'expoOut');
      if (k0 > 0) {
        const im = ctx.img('logo'), w = 860, h = w * im.height / im.width, x = 540 - w / 2, y = 860 - h / 2;
        const split = 0.6;
        X.save(); X.globalAlpha = Math.min(1, k0 * 1.3);
        X.translate(540, y + h * 0.3); const sc = 0.9 + 0.1 * k0; X.scale(sc, sc); X.translate(-540, -(y + h * 0.3));
        X.beginPath(); X.rect(x - 20, y - 20 + (1 - k0) * 40, w + 40, h * split + 20); X.clip();
        X.drawImage(im, x, y + (1 - k0) * 40, w, h); X.restore();
        const s1 = W('l2', 2).s, e5 = W('l2', 5).e, kw = at(t, s1 - 0.1, e5, 'linear');
        if (kw > 0) { X.save(); X.beginPath(); const cx = x + w * (1 - kw); X.rect(cx, y + h * split, w * kw + 4, h * (1 - split) + 10); X.clip();
          X.drawImage(im, x, y, w, h); X.restore(); }
        // خط ذهبي تحت الاسم
        const kl = at(t, L2 + 0.2, L2 + 0.8, 'cubicOut');
        X.save(); X.globalAlpha = kl; X.fillStyle = P.acc; X.fillRect(540 - 90 * kl, y + h * split - 26, 180 * kl, 4); X.restore();
      }
      // DOHA · QATAR (من شاشة البداية)
      const kd = at(t, W('l2', 5).s, W('l2', 5).s + 0.5);
      if (kd > 0) ctx.text(X, 'DOHA · QATAR', 540, 1330, { family: 'num', weight: 600, size: 30, color: P.mut, dir: 'ltr', alpha: kd });
    },
  });
})();
