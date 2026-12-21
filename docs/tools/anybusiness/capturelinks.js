// قراءة بس: في صفحة المنشور المفتوحة يلقط روابط «فتح على …» بدون ما يطلع من التطبيق.
// يوقّف أي تنقّل لموقع برّا (يسجّل عنوانه ويلغيه) ويبدّل window.open مؤقتًا.
//   node capturelinks.js "<الشركة>" [published.json]
const fs = require('fs');
const { connect, sleep } = require('./lib.js');
(async () => {
  const { b, p } = await connect();
  const company = process.argv[2]; const out = process.argv[3] || 'published.json';
  const st = await p.evaluate(() => ({ path: location.pathname, banner: ((document.body.innerText || '').match(/وضع الدعم · ([^\n]*)/) || [null, null])[1] }));
  if (!/^\/app\/marketing\/posts\//.test(st.path)) throw new Error('not on a post page: ' + st.path);
  if (st.banner !== company) throw new Error('banner mismatch: ' + st.banner);
  const got = [];
  const onReq = req => {
    try {
      const u = req.url();
      if (req.isNavigationRequest() && req.frame() === p.mainFrame() && !/amplifyapp\.com/.test(u)) { got.push(u); req.abort('aborted').catch(() => {}); }
      else req.continue().catch(() => {});
    } catch (e) { try { req.continue().catch(() => {}); } catch (e2) {} }
  };
  await p.setRequestInterception(true);
  p.on('request', onReq);
  const links = [];
  try {
    await p.evaluate(() => { window.__opened = []; window.__origOpen = window.open; window.open = (u) => { window.__opened.push(String(u)); return null; }; });
    const labels = await p.evaluate(() => [...new Set([...document.querySelectorAll('button')].filter(e => e.offsetParent !== null && /^فتح على /.test((e.getAttribute('aria-label') || e.innerText || '').trim())).map(e => (e.getAttribute('aria-label') || e.innerText || '').trim()))]);
    for (const label of labels) {
      const before = got.length;
      const nOpen = await p.evaluate(() => window.__opened.length);
      await p.evaluate((label) => { const e = [...document.querySelectorAll('button')].find(e => e.offsetParent !== null && (e.getAttribute('aria-label') || e.innerText || '').trim() === label); e.scrollIntoView({ block: 'center' }); e.click(); }, label);
      await sleep(2500);
      let href = got.length > before ? got[got.length - 1] : null;
      if (!href) { const o = await p.evaluate(() => window.__opened).catch(() => []); if (o.length > nOpen) href = o[o.length - 1]; }
      links.push({ label, href });
    }
  } finally {
    p.off('request', onReq);
    await p.setRequestInterception(false).catch(() => {});
    await p.evaluate(() => { if (window.__origOpen) { window.open = window.__origOpen; delete window.__origOpen; delete window.__opened; } }).catch(() => {});
  }
  const after = await p.evaluate(() => location.href);
  if (!/amplifyapp\.com/.test(after)) console.log('WARN left the app:', after.replace(/[?#].*$/, ''));
  const res = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
  res[company] = Object.assign(res[company] || {}, { links });
  fs.writeFileSync(out, JSON.stringify(res, null, 1));
  console.log('LINKS', company, JSON.stringify(links.map(l => l.label + ' → ' + (l.href || 'null').replace(/[?#].*$/, ''))));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
