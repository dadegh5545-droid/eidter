// تصوير شاشات بدقة عالية من نافذة كروم المنفصلة (منفذ 9333) — تبويب خاص فينا، ما يلمس تبويبات المستخدم.
// usage: node hq.js '<json actions>'
// actions: {goto:url} {wait:ms} {waitText:"..."} {click:"text"} {clickSel:"css"} {clickXY:[x,y]} {type:"text"} {key:"Escape"}
//          {scroll:[x,y,dy]} {shot:"name"} {list:true} (يطبع الأزرار والنصوص القابلة للضغط مع مواقعها)
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'work', 'hq');
const TAB = path.join(OUT, 'tab.txt');
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const acts = JSON.parse(process.argv[2] || '[]');
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  let p = null;
  if (fs.existsSync(TAB)) {
    const id = fs.readFileSync(TAB, 'utf8').trim();
    for (const t of b.targets()) if (t.type() === 'page' && t._targetId === id) p = await t.page();
  }
  if (!p) {
    p = await b.newPage();
    fs.writeFileSync(TAB, p.target()._targetId);
  }
  await p.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });
  await p.bringToFront();
  const cdp = await p.target().createCDPSession();
  await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  for (const a of acts) {
    // حماية: أي ضغطة بالموقع (clickXY/jsClickXY) أو أي خطوة inDialog لازم يكون هدفها داخل نافذة مفتوحة، وما تكون زر حذف/إزالة/إنشاء
    if (a.inDialog || a.clickXY || a.jsClickXY) {
      const xy = a.clickXY || a.jsClickXY || null;
      const g = await p.evaluate((xy, needDlg) => {
        const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
        const dlgs = [...document.querySelectorAll('[role=dialog]')].filter(vis);
        if (needDlg && !dlgs.length) return 'NO_DIALOG';
        if (!xy) return 'ok';
        const t = document.elementFromPoint(xy[0], xy[1]);
        if (!t) return 'NO_TARGET';
        if (needDlg && !dlgs.some((d) => d.contains(t))) return 'OUTSIDE_DIALOG';
        const EXACT = ['إنشاء رمز', 'تعيين أصول', 'حفظ', 'حفظ التغييرات', 'نشر', 'انشر', 'انشر هذا', 'إلغاء الرموز', 'Create system user', 'إنشاء تطبيق', 'تأكيد', 'إرسال'];
        const PREFIX = /^(إزالة|حذف|Remove|Delete|Revoke)/;
        for (let e = t, i = 0; e && i < 6; e = e.parentElement, i++) {
          const lab = ((e.getAttribute && e.getAttribute('aria-label')) || '').trim();
          const txt = (e.innerText || '').trim();
          if (EXACT.includes(lab) || EXACT.includes(txt) || PREFIX.test(lab) || PREFIX.test(txt)) return 'DANGER:' + (lab || txt).slice(0, 30);
        }
        return 'ok';
      }, xy, a.needDialog !== false && (a.inDialog || !!a.jsClickXY));
      if (g !== 'ok') { console.log('ABORT', g, JSON.stringify(a)); break; }
    }
    if (a.goto) { await p.goto(a.goto, { waitUntil: 'domcontentloaded', timeout: 60000 }); await sleep(3500); }
    if (a.wait) await sleep(a.wait);
    if (a.waitText) await p.waitForFunction((t) => document.body.innerText.includes(t), { timeout: 20000 }, a.waitText);
    if (a.click || a.clickSel) {
      // ممنوعات: أي زر يغيّر حساب المستخدم فعليًا (حفظ/إنشاء/حذف/إلغاء رموز/نشر)
      const DANGER = ['إلغاء الرموز', 'إزالة صلاحية الوصول', 'إزالة', 'حذف', 'حفظ', 'حفظ التغييرات', 'نشر', 'انشر', 'تأكيد', 'تعيين أصول', 'Create system user', 'إرسال', 'Publish'];
      const DANGER_IN_DIALOG = ['إنشاء رمز', 'إنشاء تطبيق', 'إنشاء', 'Create'];
      if (a.click && (DANGER.includes(a.click) || (a.inDialog && DANGER_IN_DIALOG.includes(a.click))) && !a.force) { console.log('BLOCKED', a.click); continue; }
      const ok = await p.evaluate((txt, sel, inDialog) => {
        const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
        const dlgs = [...document.querySelectorAll('[role=dialog]')].filter(vis);
        const root = inDialog ? dlgs[dlgs.length - 1] : document;
        if (!root) return false;
        let el = null;
        if (sel) el = [...root.querySelectorAll(sel)].find(vis);
        else {
          const cands = [...root.querySelectorAll('[role=button],button,a,[role=menuitem],[role=tab],[role=option],[role=link],[role=checkbox],[role=radio],div,span')]
            .filter((e) => vis(e) && e.innerText && e.innerText.trim() === txt);
          el = cands.sort((x, y) => x.getBoundingClientRect().width * x.getBoundingClientRect().height - y.getBoundingClientRect().width * y.getBoundingClientRect().height)[0];
        }
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return [r.x + r.width / 2, r.y + r.height / 2];
      }, a.click || null, a.clickSel || null, !!a.inDialog);
      if (!ok) { console.log('NOT FOUND', a.click || a.clickSel); continue; }
      await p.mouse.click(ok[0], ok[1]); await sleep(a.after || 1800);
    }
    if (a.jsClick) {
      const r = await p.evaluate((txt) => {
        const all = [...document.querySelectorAll('div,span')].filter((e) => e.innerText && e.innerText.trim().startsWith(txt));
        let el = all.sort((x, y) => x.innerText.length - y.innerText.length)[0];
        if (!el) return 'none';
        let t = el;
        for (let i = 0; i < 6 && t; i++, t = t.parentElement) {
          const cs = getComputedStyle(t);
          if (cs.cursor === 'pointer' || t.getAttribute('tabindex') === '0' || t.getAttribute('role')) break;
        }
        t = t || el;
        for (const ev of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) t.dispatchEvent(new MouseEvent(ev, { bubbles: true, cancelable: true, view: window }));
        return t.tagName + ' role=' + t.getAttribute('role') + ' tab=' + t.getAttribute('tabindex');
      }, a.jsClick);
      console.log('jsClick', r); await sleep(a.after || 1500);
    }
    if (a.jsClickXY) {
      const r = await p.evaluate((x, y) => {
        let t = document.elementFromPoint(x, y); if (!t) return 'none';
        const first = t;
        for (let i = 0; i < 6 && t; i++, t = t.parentElement) {
          const cs = getComputedStyle(t);
          if (cs.cursor === 'pointer' || t.getAttribute('tabindex') === '0' || ['option', 'checkbox', 'radio', 'button', 'menuitem', 'row'].includes(t.getAttribute('role'))) break;
        }
        t = t || first;
        for (const ev of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) t.dispatchEvent(new MouseEvent(ev, { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y }));
        return t.tagName + ' role=' + t.getAttribute('role') + ' txt=' + (t.innerText || '').slice(0, 40).replace(/\s+/g, ' ');
      }, a.jsClickXY[0], a.jsClickXY[1]);
      console.log('jsClickXY', r); await sleep(a.after || 1500);
    }
    if (a.pick) {
      // يفتح قائمة منسدلة (بنص الحقل) ويختار خيار بنصه — الخيار الأقرب للحقل (مو اللي في الصفحة ورا النافذة)
      const fire = (t, x, y) => { for (const ev of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) t.dispatchEvent(new MouseEvent(ev, { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y })); };
      const opened = await p.evaluate((txt, fireSrc) => {
        const fire = eval(fireSrc);
        const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
        const dl = [...document.querySelectorAll('[role=dialog]')].filter(vis); const root = dl.length ? dl[dl.length - 1] : document;
        const el = [...root.querySelectorAll('div,span')].filter((e) => vis(e) && e.innerText && e.innerText.trim().startsWith(txt)).sort((x, y) => x.innerText.length - y.innerText.length)[0];
        if (!el) return null;
        const r = el.getBoundingClientRect(); fire(el, r.x + r.width / 2, r.y + r.height / 2);
        return [r.x, r.y, r.width, r.height];
      }, a.pick.open, fire.toString());
      if (!opened) { console.log('PICK: field not found'); break; }
      await sleep(a.pick.wait || 2200);
      if (a.pick.type) { await p.keyboard.type(a.pick.type, { delay: 50 }); await sleep(1800); }
      if (a.pick.shot) { await p.screenshot({ path: path.join(OUT, a.pick.shot + '.png') }); console.log('SHOT', a.pick.shot); }
      for (const opt of a.pick.options || []) {
        const r2 = await p.evaluate((opt, fy, fireSrc) => {
          const fire = eval(fireSrc);
          const top = (e) => { while (e.parentElement && e.parentElement !== document.body) e = e.parentElement; return e; };
          const dl = [...document.querySelectorAll('[role=dialog]')].filter((d) => d.getBoundingClientRect().height > 0);
          const dTop = dl.length ? top(dl[dl.length - 1]) : null;
          const inLayer = (e) => !dTop || dl.some((d) => d.contains(e)) || (dTop.compareDocumentPosition(top(e)) & Node.DOCUMENT_POSITION_FOLLOWING) || top(e) === dTop;
          const c = [...document.querySelectorAll('div,span,label')].filter((e) => e.innerText && e.innerText.trim() === opt && e.getBoundingClientRect().height > 0 && inLayer(e));
          if (!c.length) return 'no ' + opt;
          c.sort((x, y) => Math.abs(x.getBoundingClientRect().y - fy) - Math.abs(y.getBoundingClientRect().y - fy));
          const r = c[0].getBoundingClientRect(); if (Math.abs(r.y - fy) > 420) return 'far ' + opt;
          const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
          let u = document.elementFromPoint(cx, cy) || c[0];
          for (let i = 0; i < 6 && u; i++, u = u.parentElement) { const cs = getComputedStyle(u); if (cs.cursor === 'pointer' || ['option', 'checkbox', 'row', 'menuitem'].includes(u.getAttribute('role'))) break; }
          fire(u || c[0], cx, cy); return 'checked ' + opt;
        }, opt, opened[1], fire.toString());
        console.log('PICK', r2); await sleep(900);
      }
      if (a.pick.shot2) { await p.screenshot({ path: path.join(OUT, a.pick.shot2 + '.png') }); console.log('SHOT', a.pick.shot2); }
      const res = a.pick.option ? await p.evaluate((opt, fy, fireSrc) => {
        const fire = eval(fireSrc);
        const top = (e) => { while (e.parentElement && e.parentElement !== document.body) e = e.parentElement; return e; };
          const dl = [...document.querySelectorAll('[role=dialog]')].filter((d) => d.getBoundingClientRect().height > 0);
          const dTop = dl.length ? top(dl[dl.length - 1]) : null;
          const inLayer = (e) => !dTop || dl.some((d) => d.contains(e)) || (dTop.compareDocumentPosition(top(e)) & Node.DOCUMENT_POSITION_FOLLOWING) || top(e) === dTop;
          const c = [...document.querySelectorAll('div,span')].filter((e) => e.innerText && e.innerText.trim() === opt && e.getBoundingClientRect().height > 0 && inLayer(e));
        if (!c.length) return 'no option';
        c.sort((x, y) => Math.abs(x.getBoundingClientRect().y - fy) - Math.abs(y.getBoundingClientRect().y - fy));
        const t = c[0]; const r = t.getBoundingClientRect();
        if (Math.abs(r.y - fy) > 260) return 'option too far';
        const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
        let u = document.elementFromPoint(cx, cy) || t;
        for (let i = 0; i < 6 && u; i++, u = u.parentElement) { const cs = getComputedStyle(u); if (cs.cursor === 'pointer' || ['option', 'checkbox', 'radio', 'row', 'menuitem'].includes(u.getAttribute('role'))) break; }
        fire(u || t, cx, cy); return 'picked at ' + Math.round(r.y) + ' via ' + (u ? u.tagName + '/' + u.getAttribute('role') : 'text');
      }, a.pick.option, opened[1], fire.toString()) : 'multi';
      console.log('PICK', res); await sleep(1500);
    }
    if (a.tap) {
      // ضغطة DOM على عنصر بنصه بالضبط (أو aria-label) داخل آخر نافذة مفتوحة — الموقع يُحسب بنفس التشغيل
      const BAD = ['إنشاء رمز', 'تعيين أصول', 'حفظ', 'حفظ التغييرات', 'نشر', 'انشر', 'انشر هذا', 'إلغاء الرموز', 'Create system user', 'إنشاء تطبيق', 'تأكيد', 'إرسال'];
      if (BAD.includes(a.tap) && !a.force) { console.log('BLOCKED', a.tap); break; }
      const r = await p.evaluate((txt, inDialog) => {
        const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0 && q.bottom > 0 && q.top < innerHeight; };
        const dl = [...document.querySelectorAll('[role=dialog]')].filter(vis);
        const root = inDialog ? dl[dl.length - 1] : document;
        if (!root) return 'no dialog';
        const c = [...root.querySelectorAll('div,span,a,button,[role=button]')].filter((e) => vis(e) && (((e.innerText || '').trim() === txt) || (e.getAttribute('aria-label') || '').trim() === txt));
        if (!c.length) return 'not found';
        c.sort((x, y) => x.getBoundingClientRect().width * x.getBoundingClientRect().height - y.getBoundingClientRect().width * y.getBoundingClientRect().height);
        let t = c[0];
        for (let i = 0; i < 4 && t; i++) { if (getComputedStyle(t).cursor === 'pointer' || t.getAttribute('role') === 'button') break; t = t.parentElement; }
        t = t || c[0];
        const q = t.getBoundingClientRect(); const x = q.x + q.width / 2, y = q.y + q.height / 2;
        for (const ev of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) t.dispatchEvent(new MouseEvent(ev, { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y }));
        return 'tapped ' + txt;
      }, a.tap, !!a.inDialog);
      console.log('TAP', r); await sleep(a.after || 1800);
    }
    if (a.clickXY) { await p.mouse.click(a.clickXY[0], a.clickXY[1]); await sleep(a.after || 1800); }
    if (a.type) { await p.keyboard.type(a.type, { delay: 40 }); await sleep(800); }
    if (a.key) { await p.keyboard.press(a.key); await sleep(1200); }
    if (a.scroll) { await p.mouse.move(a.scroll[0], a.scroll[1]); await p.mouse.wheel({ deltaY: a.scroll[2] }); await sleep(1200); }
    if (a.shot) {
      await p.screenshot({ path: path.join(OUT, a.shot + '.png') });
      // أماكن المعلومات الحساسة (أرقام طويلة، إيميلات، أرقام جوال) عشان نغطيها
      const sens = await p.evaluate(() => {
        const RX = /(\+?\d[\d\s-]{8,}\d)|([\w.+-]+@[\w-]+\.[\w.]+)/g;
        const out = [];
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = w.nextNode())) {
          const s = n.nodeValue; let m; RX.lastIndex = 0;
          while ((m = RX.exec(s))) {
            const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
            for (const q of r.getClientRects()) if (q.width > 2 && q.bottom > 0 && q.top < innerHeight) out.push([q.x, q.y, q.width, q.height, m[0].slice(0, 4)]);
          }
        }
        for (const e of document.querySelectorAll('input,textarea')) {
          const v = e.value || ''; const q = e.getBoundingClientRect();
          if (q.width > 0 && q.bottom > 0 && q.top < innerHeight && /(\d{9,})|(@)/.test(v)) out.push([q.x, q.y, q.width, q.height, 'input']);
        }
        return out;
      });
      fs.writeFileSync(path.join(OUT, a.shot + '.json'), JSON.stringify(sens));
      console.log('SHOT', a.shot, 'sensitive:', sens.length);
    }
    if (a.list) {
      const items = await p.evaluate((inDialog) => {
        const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
        const dlgs = [...document.querySelectorAll('[role=dialog]')].filter(vis);
        const root = inDialog && dlgs.length ? dlgs[dlgs.length - 1] : document;
        return [...root.querySelectorAll('[role=button],button,a,[role=menuitem],[role=tab],[role=option],[role=checkbox],[role=radio],input,[role=combobox],[role=row],[role=gridcell]')]
          .filter(vis).map((e) => { const r = e.getBoundingClientRect(); return `${Math.round(r.x)},${Math.round(r.y)},${Math.round(r.width)}x${Math.round(r.height)} ${e.tagName.toLowerCase()} ${(e.innerText || e.value || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 50)}`; })
          .filter((x) => !/ $/.test(x)).slice(0, 120);
      }, !!a.inDialog);
      console.log(items.join('\n'));
    }
  }
  console.log('URL', p.url());
  b.disconnect();
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
