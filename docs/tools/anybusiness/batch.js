// يرفع قائمة فيديوهات (plan.json) وحدة ورا وحدة لقائمة «قيد المراجعة» بصفحات الشركات، بعنوان لكل فيديو وبدون إخطار الشركة.
// يعيد قراءة plan.json بعد كل فيديو (تقدر تضيف عليه وهو شغّال). النتائج في results.json (المفتاح = مسار الملف).
const fs = require('fs'); const path = require('path');
const { connect, openCompanyContent, clickTab, sleep, mask, BASE } = require('./lib.js');
const counts = p => p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+)\s*جاهز\s*·\s*(\d+)\s*مراجعة\s*·\s*(\d+)\s*مادة/); return m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null; });
const jr = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const log = (...a) => console.log(new Date().toTimeString().slice(0, 8), ...a);
async function one(p, it) {
  if (!fs.existsSync(it.file)) throw new Error('no file');
  const sizeMB = fs.statSync(it.file).size / 1048576;
  const head = await p.evaluate(() => (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)[0]);
  const onPage = /\/app\/owner\/companies\/[0-9a-f-]{20,}/.test(new URL(p.url()).pathname) && head === it.company && /section=content/.test(p.url());
  if (!onPage) { await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }); await openCompanyContent(p, it.company); }
  await clickTab(p, 'قيد المراجعة'); await sleep(1200);
  if (!await p.evaluate(() => /محتوى منتهٍ ينتظر معتمِدًا/.test(document.body.innerText || ''))) throw new Error('not on review tab');
  const before = await counts(p); if (!before) throw new Error('no counters');
  const tSel = 'input[aria-label="العنوان (اختياري)"]';
  await p.$eval(tSel, e => e.scrollIntoView({ block: 'center' }));
  await p.click(tSel); await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control'); await p.keyboard.press('Backspace'); await sleep(200);
  if (await p.$eval(tSel, e => e.value) !== '') throw new Error('title not cleared');
  await p.type(tSel, it.title, { delay: 5 });
  if (await p.$eval(tSel, e => e.value) !== it.title) throw new Error('title mismatch');
  if (await p.$eval('textarea[aria-label="النص / ملاحظة (اختياري)"]', e => e.value)) throw new Error('note not empty');
  const cSel = '[role="checkbox"][aria-label="إخطار الشركة عند الجاهزية"]';
  if (await p.$eval(cSel, e => e.getAttribute('aria-checked')) !== 'false') { await p.click(cSel); await sleep(400); }
  if (await p.$eval(cSel, e => e.getAttribute('aria-checked')) !== 'false') throw new Error('STOP notify still on');
  const [fc] = await Promise.all([p.waitForFileChooser({ timeout: 20000 }), p.click('button[aria-label="صور وفيديو"]')]);
  await fc.accept([it.file]);
  const t0 = Date.now(); const maxMs = Math.max(240000, sizeMB * 40000); let after = before, err = '';
  while (Date.now() - t0 < maxMs) {
    await sleep(2500);
    const st = await p.evaluate(() => { const t = document.body.innerText || ''; const m = t.match(/(\d+)\s*جاهز\s*·\s*(\d+)\s*مراجعة\s*·\s*(\d+)\s*مادة/);
      const err = (t.match(/[^\n]*(تعذّر|تعذر|فشل|غير مدعوم|كبير جدًا|حدث خطأ)[^\n]*/g) || []).slice(0, 2).join(' / '); return { c: m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null, err }; }).catch(() => null);
    if (!st) continue; if (st.c) after = st.c;
    if (st.c && st.c.review > before.review) break;
    if (st.err) { err = st.err; break; }
  }
  const secs = Math.round((Date.now() - t0) / 1000);
  const ok = after.review === before.review + 1 && after.ready === before.ready;
  return { ok, before, after, secs, sizeMB: +sizeMB.toFixed(1), err: mask(err).slice(0, 160) };
}
(async () => {
  const { b, p } = await connect(); let fails = 0;
  for (;;) {
    const plan = jr('plan.json', []); const res = jr('results.json', {});
    const it = plan.find(x => !res[x.file]); if (!it) break;
    let r; try { r = await one(p, it); } catch (e) { r = { ok: false, err: e.message }; }
    r.company = it.company; r.title = it.title; r.at = new Date().toISOString();
    const res2 = jr('results.json', {}); res2[it.file] = r; fs.writeFileSync('results.json', JSON.stringify(res2, null, 1));
    log(r.ok ? 'OK ' : 'FAIL', it.company, '|', it.title, '|', (r.sizeMB || '?') + 'MB', (r.secs || '?') + 's', r.after ? JSON.stringify(r.after) : '', r.err || '');
    if (!r.ok) { fails++; if (/STOP/.test(r.err || '') || fails >= 3) { log('stopping after failures'); break; } await p.screenshot({ path: 'fail_' + fails + '.png' }).catch(() => {}); await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }).catch(() => {}); await sleep(2000); }
  }
  log('DONE'); b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
