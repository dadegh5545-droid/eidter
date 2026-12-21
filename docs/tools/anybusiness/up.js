// يرفع فيديو واحد لقائمة «قيد المراجعة» بصفحة شركة في Any Business (صفحة المالك)، بعنوان، وبدون إخطار الشركة
//   node up.js "<اسم الشركة بالتطبيق>" "<العنوان>" "<مسار الملف>" [--dry] [--stay]
//   --dry  : يعبّي النموذج ويصوّر بدون رفع        --stay : لا يعيد فتح الشركة إذا الصفحة مفتوحة عليها
const fs = require('fs'); const path = require('path');
const { connect, openCompanyContent, clickExact, clickTab, sleep, mask } = require('./lib.js');
const counts = p => p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+)\s*جاهز\s*·\s*(\d+)\s*مراجعة\s*·\s*(\d+)\s*مادة/); return m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null; });
(async () => {
  const [company, title, file] = process.argv.slice(2); const dry = process.argv.includes('--dry'); const stay = process.argv.includes('--stay');
  if (!fs.existsSync(file)) throw new Error('no file: ' + file);
  const sizeMB = fs.statSync(file).size / 1048576;
  const { b, p } = await connect();
  const head = await p.evaluate(() => (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)[0]);
  const onPage = /\/app\/owner\/companies\/[0-9a-f-]{20,}/.test(new URL(p.url()).pathname) && head === company && /section=content/.test(p.url());
  if (!(stay && onPage)) await openCompanyContent(p, company);
  await clickTab(p, 'قيد المراجعة'); await sleep(1500);
  const desc = await p.evaluate(() => /محتوى منتهٍ ينتظر معتمِدًا/.test(document.body.innerText || ''));
  if (!desc) throw new Error('not on review tab');
  const before = await counts(p); if (!before) throw new Error('no counters');
  // العنوان
  const tSel = 'input[aria-label="العنوان (اختياري)"]';
  await p.$eval(tSel, e => e.scrollIntoView({ block: 'center' }));
  await p.click(tSel); await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control'); await p.keyboard.press('Backspace'); await sleep(200);
  if (await p.$eval(tSel, e => e.value) !== '') throw new Error('title not cleared');
  await p.type(tSel, title, { delay: 8 });
  const tv = await p.$eval(tSel, e => e.value); if (tv !== title) throw new Error('title mismatch: ' + tv);
  // النص/الملاحظة لازم فاضي
  const nv = await p.$eval('textarea[aria-label="النص / ملاحظة (اختياري)"]', e => e.value); if (nv) throw new Error('note not empty');
  // إخطار الشركة: لازم مطفي
  const cSel = '[role="checkbox"][aria-label="إخطار الشركة عند الجاهزية"]';
  if (await p.$eval(cSel, e => e.getAttribute('aria-checked')) !== 'false') { await p.click(cSel); await sleep(400); }
  const cv = await p.$eval(cSel, e => e.getAttribute('aria-checked')); if (cv !== 'false') throw new Error('notify still on: ' + cv);
  await sleep(300); await p.screenshot({ path: 'up_form.png' });
  console.log(JSON.stringify({ company, title, file: path.basename(file), sizeMB: +sizeMB.toFixed(1), before, notify: cv, dry }));
  if (dry) { b.disconnect(); return; }
  const [fc] = await Promise.all([p.waitForFileChooser({ timeout: 20000 }), p.click('button[aria-label="صور وفيديو"]')]);
  console.log('chooser multiple=' + fc.isMultiple()); await fc.accept([file]);
  // انتظر لين يزيد عدّاد المراجعة (أو تطلع رسالة خطأ)
  const t0 = Date.now(); const maxMs = Math.max(180000, sizeMB * 30000); let after = before, lastMsg = '';
  while (Date.now() - t0 < maxMs) {
    await sleep(3000);
    const st = await p.evaluate(() => { const t = document.body.innerText || ''; const m = t.match(/(\d+)\s*جاهز\s*·\s*(\d+)\s*مراجعة\s*·\s*(\d+)\s*مادة/);
      const busy = (t.match(/[^\n]*(جارٍ|جاري|يرفع|رفع \d|٪|%)[^\n]*/g) || []).slice(0, 3).join(' / '); const err = (t.match(/[^\n]*(تعذّر|فشل|خطأ|غير مدعوم|كبير جدًا)[^\n]*/g) || []).slice(0, 2).join(' / ');
      return { c: m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null, busy, err }; });
    const msg = (st.busy || '') + (st.err ? ' ERR:' + st.err : ''); if (msg && msg !== lastMsg) { console.log(Math.round((Date.now() - t0) / 1000) + 's', mask(msg).slice(0, 200)); lastMsg = msg; }
    if (st.c) after = st.c;
    if (st.c && (st.c.review > before.review || st.c.ready > before.ready || st.c.mat > before.mat)) break;
    if (st.err) break;
  }
  await sleep(1500); await p.screenshot({ path: 'up_done.png' });
  const tAfter = await p.$eval(tSel, e => e.value).catch(() => '?');
  console.log(JSON.stringify({ ok: after.review === before.review + 1 && after.ready === before.ready && after.mat === before.mat, after, secs: Math.round((Date.now() - t0) / 1000), titleBoxAfter: tAfter }));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
