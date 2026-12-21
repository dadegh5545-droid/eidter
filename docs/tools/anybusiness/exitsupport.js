// يطلع من وضع الدعم (زر «الخروج من وضع الدعم») ويتأكد إنه رجع لصفحات المالك
const { connect, sleep, BASE } = require('./lib.js');
(async () => { const { b, p } = await connect();
  const c = await p.evaluate(() => { const els = [...document.querySelectorAll('[aria-label="الخروج من وضع الدعم"]')].filter(e => e.offsetParent !== null); if (els.length !== 1) return 'found-' + els.length; els[0].click(); return 'ok'; });
  console.log('exit', c); await sleep(5000);
  let r = await p.evaluate(() => ({ url: location.pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, '‹id›'), support: /وضع الدعم/.test(document.body.innerText || ''), dlg: [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')].map(d => (d.innerText || '').trim().replace(/\n+/g, ' | ').slice(0, 200)) }));
  console.log(JSON.stringify(r));
  if (!r.support && !/\/app\/owner/.test(r.url)) { await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }); await sleep(4000); r = await p.evaluate(() => ({ url: location.pathname, support: /وضع الدعم/.test(document.body.innerText || '') })); console.log(JSON.stringify(r)); }
  await p.screenshot({ path: 'exitsupport.png' }); b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
