const { connect, sleep, mask } = require('./lib.js');
(async () => { const { b, p } = await connect();
  const r = await p.evaluate(() => ({ url: location.pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, '‹id›') + location.search, head: (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 6),
    dlg: [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')].map(d => (d.innerText || '').trim().replace(/\n+/g, ' | ').slice(0, 300)),
    vids: [...document.querySelectorAll('video')].map(v => ({ dur: v.duration, rs: v.readyState, err: v.error ? v.error.code : null, has: !!(v.currentSrc || v.src) })) }));
  console.log(mask(JSON.stringify(r, null, 1))); await p.screenshot({ path: process.argv[2] || 'state.png' }); b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
