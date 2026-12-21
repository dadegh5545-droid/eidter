// قراءة وتنقّل بس: لكل شركة يفتح «المحتوى» ويقرأ عناصر «جاهز» و«قيد المراجعة» ومكتبة الوسائط (الاسم والمدة) — يكتب crawl.json
//   node crawl.js "<شركة1>" "<شركة2>" ...
const fs = require('fs');
const { connect, openCompanyContent, clickExact, clickTab, sleep, BASE } = require('./lib.js');
const readList = p => p.evaluate(() => {
  const btn = document.querySelector('button[aria-label="مجلد"]'); if (!btn) return { err: 'no-form' };
  let box = btn; while (box.parentElement && !/إضافة ملفات/.test(box.innerText || '')) box = box.parentElement;
  const items = []; let sib = box.nextElementSibling;
  while (sib) { for (const e of sib.querySelectorAll('[aria-label]')) { const a = e.getAttribute('aria-label') || ''; if (/^(فيديو|صورة|ملف|مجلد|صوت|مستند)\s*:/.test(a)) items.push({ label: a, txt: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60) }); }
    if (!sib.querySelector('[aria-label]') && (sib.innerText || '').trim()) items.push({ note: (sib.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 120) }); sib = sib.nextElementSibling; }
  const more = [...document.querySelectorAll('button,[role="button"]')].map(e => (e.innerText || '').trim()).filter(t => /عرض المزيد|تحميل المزيد|المزيد/.test(t));
  return { items, more };
});
(async () => {
  const names = process.argv.slice(2); const out = fs.existsSync('crawl.json') ? JSON.parse(fs.readFileSync('crawl.json', 'utf8')) : {};
  const { b, p } = await connect();
  for (const name of names) {
    try {
      await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 });
      await openCompanyContent(p, name);
      const c = await p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+)\s*جاهز\s*·\s*(\d+)\s*مراجعة\s*·\s*(\d+)\s*مادة/); return m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null; });
      const rec = { counts: c };
      for (const tab of ['جاهز', 'قيد المراجعة']) { await clickTab(p, tab); await sleep(1800); rec[tab] = await readList(p); }
      rec.library = await p.evaluate(() => { const h = [...document.querySelectorAll('*')].find(e => e.children.length === 0 && /^ما رفعته الشركة/.test((e.innerText || '').trim())); if (!h) return null;
        let card = h; while (card.parentElement && !/كل ما في مكتبة وسائط الشركة/.test(card.innerText || '')) card = card.parentElement; card = card.parentElement || card;
        return [...card.querySelectorAll('[aria-label]')].map(e => ({ label: e.getAttribute('aria-label'), txt: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 40) })).filter(x => /^(فيديو|صورة|ملف|صوت)\s*:/.test(x.label || '')); });
      out[name] = rec;
      console.log(name, JSON.stringify(c), '| ready', rec['جاهز'].items ? rec['جاهز'].items.length : rec['جاهز'].err, '| review', rec['قيد المراجعة'].items ? rec['قيد المراجعة'].items.length : rec['قيد المراجعة'].err, '| lib', rec.library ? rec.library.length : null);
    } catch (e) { console.log(name, 'ERR', e.message); out[name] = { err: e.message }; }
    fs.writeFileSync('crawl.json', JSON.stringify(out, null, 1));
  }
  await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 });
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
