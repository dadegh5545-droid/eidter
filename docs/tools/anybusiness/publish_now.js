// يضغط «النشر الآن» داخل نافذة «جاهز للنشر؟» بعد ما يطابق نصها مع posts.json كلمة كلمة. بدون --go يفحص بس وما يضغط.
// ضغطة وحدة بس، وما يعيد المحاولة أبد. بعد الضغط يراقب الصفحة ويسجّل كل تغيّر.
//   node publish_now.js posts.json "<الشركة>" "Facebook:ريل,Instagram:ريل" [--go]
const fs = require('fs');
const { connect, sleep, mask } = require('./lib.js');

(async () => {
  const { b, p } = await connect();
  const posts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const company = process.argv[3];
  const want = (process.argv[4] || '').split(',').filter(Boolean).map(s => s.split(':').join(' · '));
  const go = process.argv.includes('--go');
  const post = posts.find(x => x.company === company);
  if (!post) throw new Error('no post for ' + company);
  if (!want.length) throw new Error('no places given');
  const tag = company.replace(/[^\w]+/g, '_');

  const snap = () => p.evaluate(() => {
    const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')];
    const top = ds.length ? ds[ds.length - 1] : null;
    const lines = e => (e.innerText || '').split('\n').map(s => s.trim()).filter(Boolean);
    return {
      path: location.pathname,
      banner: ((document.body.innerText || '').match(/وضع الدعم · ([^\n]*)/) || [null, null])[1],
      dlg: ds.length,
      top: top ? lines(top).slice(0, 60) : null,
      btn: top ? [...top.querySelectorAll('button,[role="button"]')].filter(e => e.offsetParent !== null).map(e => (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\s+/g, ' ') + (e.disabled || e.getAttribute('aria-disabled') === 'true' ? '[off]' : '')).filter(Boolean) : [],
      page: lines(document.body).slice(0, 400),
    };
  });

  const s = await snap();
  if (s.path !== '/app/marketing/publish') throw new Error('not on composer: ' + s.path);
  if (s.banner !== company) throw new Error('banner mismatch: ' + s.banner);
  if (!s.top) throw new Error('no dialog');
  const L = s.top;
  if (L[0] !== 'جاهز للنشر؟') throw new Error('dialog head: ' + L[0]);
  if (!L.includes('سيُنشر فورًا')) throw new Error('not immediate');
  if (!L.includes(post.title)) throw new Error('title missing');
  let at = -1;
  for (const d of post.desc.split('\n').map(x => x.trim()).filter(Boolean)) {
    const i = L.indexOf(d, at + 1);
    if (i < 0) throw new Error('desc line missing/out of order: ' + d.slice(0, 30));
    at = i;
  }
  if (!L.includes(post.tags)) throw new Error('tags line missing');
  const PL = /^(Facebook|Instagram|TikTok|X \(Twitter\)|X|LinkedIn|Snapchat|YouTube) · /;
  const places = L.filter(x => PL.test(x));
  if (places.length !== want.length || !want.every(x => places.includes(x))) throw new Error('places mismatch: ' + JSON.stringify(places));
  // ما فيه سطر غير المتوقع (عنوان، نص، وسوم، أماكن، أزرار)
  const known = new Set(['جاهز للنشر؟', 'سيُنشر فورًا', 'فيديو', post.title, post.tags, 'النشر الآن', 'تعديل', 'إغلاق', ...post.desc.split('\n').map(x => x.trim()).filter(Boolean), ...want]);
  const extra = L.filter(x => !known.has(x));
  if (extra.length) throw new Error('unexpected lines: ' + JSON.stringify(extra).slice(0, 300));
  const pubBtns = s.btn.filter(x => x.replace('[off]', '') === 'النشر الآن');
  if (pubBtns.length !== 1 || /\[off\]/.test(pubBtns[0])) throw new Error('publish button: ' + JSON.stringify(s.btn));
  console.log('CHECK OK |', company, '|', places.join(' + '), '| lines', L.length);
  if (!go) { console.log('DRY (ما ضغطت)'); b.disconnect(); return; }

  const log = [];
  const t0 = Date.now();
  const c = await p.evaluate(() => {
    const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')];
    const top = ds[ds.length - 1];
    const els = [...top.querySelectorAll('button,[role="button"]')].filter(e => e.offsetParent !== null && (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\s+/g, ' ') === 'النشر الآن');
    if (els.length !== 1) return 'found-' + els.length;
    if (els[0].disabled || els[0].getAttribute('aria-disabled') === 'true') return 'disabled';
    els[0].click(); return 'ok';
  });
  console.log('CLICK', c, new Date().toTimeString().slice(0, 8));
  fs.writeFileSync('pub_' + tag + '.json', JSON.stringify({ company, clicked: c, at: new Date().toISOString(), log }, null, 1));
  if (c !== 'ok') { b.disconnect(); process.exit(2); }

  let last = '', stableSince = Date.now(), shots = 0;
  for (let i = 0; i < 240; i++) {
    await sleep(1000);
    let r; try { r = await snap(); } catch (e) { continue; }
    // سطور الصفحة اللي فيها حالة النشر
    const hot = r.page.filter(x => /نُشر|تم النشر|جارٍ|جاري|يُنشر|فشل|تعذّر|خطأ|لم يُنشر|قيد النشر|بانتظار|نجح|مجدول|أُرسل|رفع/.test(x)).slice(0, 14);
    const key = JSON.stringify([r.path, r.dlg, r.top ? r.top.slice(0, 30) : null, hot]);
    if (key !== last) {
      last = key; stableSince = Date.now();
      const rec = { t: Math.round((Date.now() - t0) / 1000), path: r.path, dlg: r.dlg, top: r.top ? r.top.slice(0, 30) : null, btn: r.btn, hot };
      log.push(rec);
      console.log('T+' + rec.t + 's', mask(JSON.stringify(rec)).slice(0, 1500));
      if (shots < 8) { await p.screenshot({ path: 'pub_' + tag + '_' + (shots++) + '.png' }).catch(() => {}); }
      fs.writeFileSync('pub_' + tag + '.json', JSON.stringify({ company, clicked: c, at: new Date(t0).toISOString(), log }, null, 1));
    }
    const still = (Date.now() - stableSince) / 1000;
    const busy = /جارٍ|جاري|يُنشر الآن|قيد النشر|يرفع/.test(key);
    if (i > 12 && still > 25 && !busy) break;
  }
  const end = await snap();
  fs.writeFileSync('pub_' + tag + '.json', JSON.stringify({ company, clicked: c, at: new Date(t0).toISOString(), log, end: { path: end.path, dlg: end.dlg, top: end.top, btn: end.btn, page: end.page.slice(0, 200) } }, null, 1));
  await p.screenshot({ path: 'pub_' + tag + '_end.png' }).catch(() => {});
  console.log('END', mask(JSON.stringify({ path: end.path, dlg: end.dlg, top: end.top ? end.top.slice(0, 30) : null, btn: end.btn })).slice(0, 1500));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
