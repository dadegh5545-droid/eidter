// يعبّي صفحة النشر المفتوحة (وضع الدعم) من posts.json ويختار الأماكن. ما ينشر: يوقف قبل «مراجعة» إلا إذا --review (يفتح شاشة المراجعة بس).
//   node compose.js posts.json "<الشركة>" "<أماكن: Facebook:ريل,Instagram:ريل,TikTok:فيديو>" [--review]
const fs = require('fs');
const { connect, sleep, mask } = require('./lib.js');

(async () => {
  const { b, p } = await connect();
  const posts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const company = process.argv[3];
  const want = (process.argv[4] || '').split(',').filter(Boolean).map(s => s.split(':'));
  const review = process.argv.includes('--review');
  const post = posts.find(x => x.company === company);
  if (!post) throw new Error('no post for ' + company);

  const st = await p.evaluate(() => ({
    path: location.pathname,
    banner: ((document.body.innerText || '').match(/وضع الدعم · ([^\n]*)/) || [null, null])[1],
    media: [...document.querySelectorAll('button,[role="button"]')].map(e => (e.getAttribute('aria-label') || '').trim()).filter(s => s.startsWith('إزالة ')),
    dlg: document.querySelectorAll('[role="dialog"],[aria-modal="true"]').length,
  }));
  if (st.path !== '/app/marketing/publish') throw new Error('not on composer: ' + st.path);
  if (st.banner !== company) throw new Error('banner mismatch: ' + st.banner);
  if (st.media.length !== 1 || st.media[0] !== 'إزالة ' + post.media) throw new Error('media mismatch: ' + JSON.stringify(st.media));
  if (st.dlg) throw new Error('dialog open');

  const cdp = await p.target().createCDPSession();
  const fill = async (aria, text) => {
    const sel = 'input[aria-label="' + aria + '"],textarea[aria-label="' + aria + '"],input[placeholder="' + aria + '"],textarea[placeholder="' + aria + '"]';
    const hs = [];
    for (const h of await p.$$(sel)) { if (await h.evaluate(e => e.offsetParent !== null)) hs.push(h); }
    if (hs.length !== 1) throw new Error('field «' + aria + '» found ' + hs.length);
    const h = hs[0];
    await h.evaluate(e => { e.scrollIntoView({ block: 'center' }); e.focus(); });
    await sleep(300);
    await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control');
    await p.keyboard.press('Backspace');
    await sleep(250);
    await cdp.send('Input.insertText', { text });
    await sleep(500);
    const v = await h.evaluate(e => e.value);
    if (v !== text) throw new Error('field «' + aria + '» value mismatch: len ' + v.length + ' vs ' + text.length);
  };
  await fill('العنوان', post.title);
  await fill('الوصف', post.desc);
  await fill('الوسوم', post.tags);
  await p.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
  await sleep(600);

  // خريطة: كل مربع اختيار مع اسم المنصة اللي فوقه
  const map = () => p.evaluate(() => {
    const P = ['Facebook', 'Instagram', 'TikTok', 'X (Twitter)', 'LinkedIn', 'Snapchat', 'YouTube'];
    let cur = null; const out = []; let i = 0;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    let e;
    while ((e = w.nextNode())) {
      if (e.getAttribute('role') === 'checkbox' && e.offsetParent !== null) {
        e.setAttribute('data-cbi', String(i));
        out.push({ i: i++, platform: cur, label: (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\s+/g, ' '), checked: e.getAttribute('aria-checked'), off: e.getAttribute('aria-disabled') === 'true' || e.disabled === true });
      } else if (!e.children.length && P.includes((e.textContent || '').trim())) {
        cur = (e.textContent || '').trim();
      }
    }
    return out;
  });
  let m = await map();
  console.log('places', JSON.stringify(m.map(x => x.platform + ':' + x.label + (x.off ? '(off)' : '') + '=' + x.checked)));
  for (const [plat, kind] of want) {
    const c = m.filter(x => x.platform === plat && x.label === kind);
    if (c.length !== 1) throw new Error('place ' + plat + ':' + kind + ' found ' + c.length);
    if (c[0].off) throw new Error('place disabled ' + plat + ':' + kind);
    if (c[0].checked !== 'true') {
      await p.evaluate((i) => { const e = document.querySelector('[data-cbi="' + i + '"]'); e.scrollIntoView({ block: 'center' }); e.click(); }, c[0].i);
      await sleep(700);
    }
  }
  m = await map();
  const SUB = ['إظهار الريل في الصفحة الرئيسية أيضًا'];
  const tagsOn = m.filter(x => x.platform === null && x.checked === 'true').map(x => x.label);
  const subOn = m.filter(x => x.platform !== null && SUB.includes(x.label)).map(x => x.platform + ':' + x.label + '=' + x.checked);
  const on = m.filter(x => x.platform !== null && !SUB.includes(x.label) && x.checked === 'true').map(x => x.platform + ':' + x.label);
  const exp = want.map(x => x.join(':'));
  console.log('tags', JSON.stringify(tagsOn)); console.log('sub-options', JSON.stringify(subOn)); console.log('checked', JSON.stringify(on));
  if (on.length !== exp.length || !exp.every(x => on.includes(x))) throw new Error('checked set mismatch');

  const when = await p.evaluate(() => [...document.querySelectorAll('[role="radio"]')].filter(e => e.offsetParent !== null).map(e => (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 20) + '=' + e.getAttribute('aria-checked')));
  console.log('radios', JSON.stringify(when));
  const vals = await p.evaluate(() => [...document.querySelectorAll('input,textarea')].filter(e => e.offsetParent !== null).map(e => (e.getAttribute('aria-label') || e.placeholder || '') + ':' + (e.value || '').length));
  console.log('fields', JSON.stringify(vals));

  if (!review) { console.log('FILLED (ما ضغطت مراجعة)'); b.disconnect(); return; }

  const c = await p.evaluate(() => {
    const els = [...document.querySelectorAll('button,[role="button"]')].filter(e => e.offsetParent !== null && (e.getAttribute('aria-label') || e.innerText || '').trim() === 'مراجعة');
    if (els.length !== 1) return 'found-' + els.length;
    if (els[0].disabled || els[0].getAttribute('aria-disabled') === 'true') return 'disabled';
    els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok';
  });
  console.log('review-click', c);
  await sleep(5000);
  const r = await p.evaluate(() => {
    const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')];
    const root = ds.length ? ds[ds.length - 1] : document.body;
    return {
      path: location.pathname, dlg: ds.length,
      text: (root.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 90),
      btn: [...root.querySelectorAll('button,[role="button"]')].filter(e => e.offsetParent !== null).map(e => (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60) + (e.disabled || e.getAttribute('aria-disabled') === 'true' ? '[off]' : '')).filter(Boolean).slice(0, 40),
    };
  });
  fs.writeFileSync('review_' + company.replace(/[^\w]+/g, '_') + '.json', JSON.stringify(r, null, 1));
  console.log('REVIEW', mask(JSON.stringify(r)));
  await p.screenshot({ path: 'review.png' });
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
