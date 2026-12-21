// يفتح صفحة شركة (تبويب المحتوى) من قائمة المالك، ويعيد التحميل إذا القائمة فاضية
//   node opencompany.js "<الشركة>"
const { connect, sleep, mask, BASE, openCompanyContent } = require('./lib.js');
(async () => { const { b, p } = await connect(); const company = process.argv[2];
  const ds = await p.evaluate(() => document.querySelectorAll('[role="dialog"],[aria-modal="true"]').length); if (ds) throw new Error('dialog open');
  let done = false, err = '';
  for (let a = 0; a < 4 && !done; a++) {
    try {
      await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }); await sleep(2500);
      let n = 0; for (let i = 0; i < 12; i++) { n = await p.evaluate(() => [...document.querySelectorAll('button,[role="button"]')].filter(e => /انضمت في/.test(e.innerText || '')).length); if (n) break; await sleep(1500); }
      if (!n) { console.log('blank-list → reload'); await p.reload({ waitUntil: 'domcontentloaded', timeout: 40000 }); await sleep(4000); }
      await openCompanyContent(p, company); done = true;
    } catch (e) { err = e.message; console.log('try', a, mask(err).slice(0, 100)); await sleep(2000); }
  }
  if (!done) throw new Error('open failed: ' + err);
  let c = null; for (let i = 0; i < 40 && !c; i++) { c = await p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+) جاهز · (\d+) مراجعة · (\d+) مادة/); return m ? m[0] : null; }); if (!c) await sleep(1000); }
  console.log('opened', company, '|', c); b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
