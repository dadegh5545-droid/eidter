// قراءة بس: يطبع بطاقات الشركات في صفحة المالك (الاسم وسطور البطاقة، والأرقام والإيميلات مغطّاة)
//   node listco.js [out.json]
const fs = require('fs');
const { connect, sleep, mask, BASE } = require('./lib.js');
(async () => {
  const { b, p } = await connect();
  const ds = await p.evaluate(() => document.querySelectorAll('[role="dialog"],[aria-modal="true"]').length);
  if (ds) throw new Error('dialog open');
  const banner = await p.evaluate(() => { const e = document.querySelector('[aria-label="الخروج من وضع الدعم"]'); return e ? 'support' : null; });
  if (banner) throw new Error('in support mode');
  await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 });
  let n = 0;
  for (let i = 0; i < 40; i++) {
    n = await p.evaluate(() => [...document.querySelectorAll('button,[role="button"]')].filter(e => /انضمت في/.test(e.innerText || '')).length);
    if (n) break; await sleep(1000);
  }
  await sleep(2500);
  // انزل لآخر الصفحة عشان أي بطاقات تتحمّل بالتمرير
  for (let i = 0; i < 6; i++) { await p.evaluate(() => { const s = document.scrollingElement || document.body; s.scrollTop = s.scrollHeight; [...document.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 40 && getComputedStyle(e).overflowY !== 'visible').forEach(e => { e.scrollTop = e.scrollHeight; }); }); await sleep(700); }
  const cards = await p.evaluate(() => [...document.querySelectorAll('button,[role="button"]')].filter(e => /انضمت في/.test(e.innerText || '')).map(e => (e.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)));
  const head = await p.evaluate(() => (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 14));
  console.log('head:', mask(head.join(' | ')).slice(0, 400));
  console.log('cards:', cards.length);
  cards.forEach((c, i) => console.log(String(i + 1).padStart(2, '0'), mask(c.join(' | ')).slice(0, 260)));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(cards.map(c => c.map(mask)), null, 1));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
