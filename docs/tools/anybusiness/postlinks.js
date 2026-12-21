// قراءة بس: من صفحة المنشور المفتوحة (/app/marketing/posts/<id>) يقرأ حالة كل منصة ورابط «فتح على …»، ويحفظها في published.json
//   node postlinks.js "<الشركة>" [published.json]
const fs = require('fs');
const { connect, sleep, mask } = require('./lib.js');
(async () => {
  const { b, p } = await connect();
  const company = process.argv[2]; const out = process.argv[3] || 'published.json';
  const res = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
  let r = null;
  for (let i = 0; i < 30; i++) {
    r = await p.evaluate(() => {
      const L = (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean);
      const PL = /^(Facebook|Instagram|TikTok|X \(Twitter\)|X|LinkedIn|Snapchat|YouTube) · /;
      const banner = ((document.body.innerText || '').match(/وضع الدعم · ([^\n]*)/) || [null, null])[1];
      const places = [];
      L.forEach((x, i) => { if (PL.test(x)) places.push({ place: x, status: L.slice(i + 1, i + 4).filter(y => !PL.test(y)).slice(0, 2) }); });
      const links = [...document.querySelectorAll('a[href]')].filter(a => /^فتح على /.test((a.getAttribute('aria-label') || a.innerText || '').trim())).map(a => ({ label: (a.getAttribute('aria-label') || a.innerText || '').trim(), href: a.href }));
      return { path: location.pathname, banner, head: L.slice(0, 8), places, links, busy: /جارٍ النشر/.test(document.body.innerText || '') };
    });
    if (!r.busy && r.places.length) break; await sleep(2000);
  }
  if (!/^\/app\/marketing\/posts\//.test(r.path)) throw new Error('not on a post page: ' + r.path);
  if (r.banner !== company) throw new Error('banner mismatch: ' + r.banner);
  res[company] = { post: r.path.split('/').pop(), at: new Date().toISOString(), head: r.head, places: r.places, links: r.links, busy: r.busy };
  fs.writeFileSync(out, JSON.stringify(res, null, 1));
  console.log('POST', company, '|', mask(JSON.stringify({ places: r.places, links: r.links.map(l => l.label + ' → ' + l.href.replace(/\?.*$/, '')), busy: r.busy })));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
