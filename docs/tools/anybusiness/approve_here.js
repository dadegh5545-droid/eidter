// يعتمد عنصر واحد من «قيد المراجعة» في صفحة الشركة المفتوحة حاليًا (بدون تنقّل). يتأكد من اسم الشركة والعنوان والعدّادات.
//   node approve_here.js "<الشركة>" "<العنوان>" [--go]
const { connect, sleep, mask, clickTab } = require('./lib.js');
(async () => { const { b, p } = await connect(); const company = process.argv[2], title = process.argv[3], go = process.argv.includes('--go');
  const head = await p.evaluate(() => (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)[0]);
  if (head !== company) throw new Error('wrong page: ' + head);
  const counts = () => p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+) جاهز · (\d+) مراجعة · (\d+) مادة/); return m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null; });
  const dlgs = () => p.evaluate(() => document.querySelectorAll('[role="dialog"],[aria-modal="true"]').length);
  if (await dlgs()) throw new Error('a dialog is already open');
  let c0 = null; for (let i = 0; i < 40 && !c0; i++) { c0 = await counts(); if (!c0) await sleep(1000); } if (!c0) throw new Error('no counters'); console.log('before', JSON.stringify(c0));
  await clickTab(p, 'قيد المراجعة'); await sleep(2500);
  const label = 'فيديو: ' + title; let ok = 'found-0';
  for (let k = 0; k < 60 && ok === 'found-0'; k++) {
    ok = await p.evaluate((label) => { const els = [...document.querySelectorAll('button[aria-label]')].filter(e => e.getAttribute('aria-label') === label && e.offsetParent !== null && /قيد المراجعة/.test(e.innerText || '')); if (els.length !== 1) return 'found-' + els.length; els[0].scrollIntoView({ block: 'center' }); return 'ok'; }, label);
    if (ok === 'found-0') { await p.evaluate((k) => { const els = [...document.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); els.sort((a, b) => b.scrollHeight - a.scrollHeight); const e = els[0]; if (e) e.scrollTop = Math.min(e.scrollHeight, ((k % 6) + 1) * e.clientHeight * 0.6); }, k); await sleep(1500); }
  }
  if (ok !== 'ok') throw new Error('card ' + ok);
  await sleep(600);
  await p.evaluate((label) => { const e = [...document.querySelectorAll('button[aria-label]')].find(e => e.getAttribute('aria-label') === label && e.offsetParent !== null && /قيد المراجعة/.test(e.innerText || '')); e.click(); }, label);
  let d = null; for (let i = 0; i < 20; i++) { await sleep(700); d = await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; if (!d) return null; const L = (d.innerText || '').split('\n').map(s => s.trim()).filter(Boolean); return { head: L.slice(0, 6), approve: [...d.querySelectorAll('button')].filter(e => (e.innerText || '').trim() === 'موافقة').length, btns: [...d.querySelectorAll('button')].map(e => (e.innerText || e.getAttribute('aria-label') || '').trim()).filter(Boolean) }; }); if (d && d.approve === 1) break; }
  console.log('dialog', mask(JSON.stringify(d)));
  if (!d || d.head[0] !== title || !d.head.includes('بانتظار الموافقة') || d.approve !== 1) { await p.screenshot({ path: 'approve_here_fail.png' }); throw new Error('dialog mismatch'); }
  if (!go) { console.log('DRY (ما ضغطت شي)'); await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; const x = [...d.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'إغلاق'); if (x) x.click(); }); b.disconnect(); return; }
  await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; [...d.querySelectorAll('button')].find(e => (e.innerText || '').trim() === 'موافقة').click(); });
  let c1 = null, state = ''; for (let i = 0; i < 40; i++) { await sleep(1200); c1 = await counts(); state = await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; return d ? (d.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 5).join(' | ') : ''; }); if (c1 && c1.ready === c0.ready + 1 && c1.review === c0.review - 1) break; }
  console.log('after', JSON.stringify(c1), '|', mask(state));
  const good = !!(c1 && c1.ready === c0.ready + 1 && c1.review === c0.review - 1);
  await p.screenshot({ path: 'approve_here_last.png' });
  for (let i = 0; i < 3 && await dlgs(); i++) { await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; const x = [...d.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'إغلاق'); if (x) x.click(); }); await sleep(900); }
  console.log(good ? 'OK' : 'NOT-VERIFIED'); b.disconnect(); process.exit(good ? 0 : 3); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
