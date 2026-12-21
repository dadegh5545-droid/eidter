// من صفحة الشركة المفتوحة: يفتح عنصر «جاهز» بعنوانه ويضغط «فتح في مكتبتهم» (يدخل وضع الدعم على صفحة الملف). تنقّل بس.
//   node enter_here.js "<الشركة>" "<العنوان>"
const { connect, sleep, mask, clickTab } = require('./lib.js');
(async () => { const { b, p } = await connect(); const [company, title] = process.argv.slice(2);
  const head = await p.evaluate(() => (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)[0]); if (head !== company) throw new Error('wrong page: ' + head);
  await clickTab(p, 'جاهز'); await sleep(2000); const label = 'فيديو: ' + title; let ok = 'found-0';
  for (let k = 0; k < 30 && ok === 'found-0'; k++) { ok = await p.evaluate((label) => { const els = [...document.querySelectorAll('button[aria-label]')].filter(e => e.getAttribute('aria-label') === label && e.offsetParent !== null && /جاهز/.test(e.innerText || '')); if (els.length !== 1) return 'found-' + els.length; els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok'; }, label); if (ok === 'found-0') await sleep(1500); }
  if (ok !== 'ok') throw new Error('card ' + ok);
  let d = null; for (let i = 0; i < 20; i++) { await sleep(700); d = await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; if (!d) return null; const L = (d.innerText || '').split('\n').map(s => s.trim()).filter(Boolean); return { head: L.slice(0, 3), open: [...d.querySelectorAll('button,[role="button"]')].filter(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'فتح في مكتبتهم').length }; }); if (d && d.open === 1) break; }
  console.log('dialog', mask(JSON.stringify(d))); if (!d || d.head[0] !== title || d.open !== 1) throw new Error('dialog mismatch');
  await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; [...d.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'فتح في مكتبتهم').click(); });
  let r = null; for (let i = 0; i < 30; i++) { await sleep(1000); r = await p.evaluate(() => ({ url: location.pathname.replace(/[0-9a-f]{32}/g, '‹id›').replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, '‹id›'), support: ((document.body.innerText || '').match(/وضع الدعم[^\n]*/) || [''])[0] })); if (/marketing/.test(r.url) && r.support) break; }
  console.log(mask(JSON.stringify(r))); await sleep(2500); await p.screenshot({ path: 'enter_here.png' }); b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
