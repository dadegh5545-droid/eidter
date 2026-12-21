// جرد (قراءة بس): لكل شركة يفتح المحتوى، ولكل قائمة (جاهز/قيد المراجعة/مواد) يجمع أسماء العناصر بالتمرير وياخذ صور
//   node inv.js out.json "<شركة>" ...
const fs = require('fs'); const { connect, sleep, mask, openCompanyContent, clickTab } = require('./lib.js');
(async () => { const { b, p } = await connect(); const outFile = process.argv[2]; const names = process.argv.slice(3);
  const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
  for (const name of names) { try {
    await openCompanyContent(p, name); await sleep(1200);
    const counts = await p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+) جاهز · (\d+) مراجعة · (\d+) مادة/); return m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null; });
    const rec = { counts, lists: {} };
    for (const tab of ['جاهز', 'قيد المراجعة', 'مواد']) {
      await clickTab(p, tab); await sleep(1800);
      const n = await p.evaluate(() => { const els = [...document.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); els.sort((a, b) => b.scrollHeight - a.scrollHeight); const e = els[0]; window.__sc = e || null; if (!e) return 1; e.scrollTop = 0; return Math.ceil(e.scrollHeight / (e.clientHeight * 0.85)); });
      const seen = new Map(); const safe = name.replace(/[^\w]+/g, '_').slice(0, 14); const tkey = { 'جاهز': 'ready', 'قيد المراجعة': 'review', 'مواد': 'mat' }[tab];
      for (let i = 0; i < Math.min(n, 40); i++) { await p.evaluate((i) => { const e = window.__sc; if (e) e.scrollTop = i * e.clientHeight * 0.85; }, i); await sleep(650);
        const items = await p.evaluate(() => { const lib = [...document.querySelectorAll('*')].find(e => (e.innerText || '').trim().startsWith('ما رفعته الشركة (مكتبة الوسائط)') && e.children.length < 6); const libTop = lib ? lib.getBoundingClientRect().top + (window.__sc ? window.__sc.scrollTop : 0) : 1e9;
          return [...document.querySelectorAll('[aria-label]')].filter(e => /^(فيديو|صورة|ملف|مجلد|صوت|مستند)/.test(e.getAttribute('aria-label') || '') && e.offsetParent !== null).map(e => ({ label: e.getAttribute('aria-label'), txt: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50), y: Math.round(e.getBoundingClientRect().top + (window.__sc ? window.__sc.scrollTop : 0)), inLib: (e.getBoundingClientRect().top + (window.__sc ? window.__sc.scrollTop : 0)) > libTop })); });
        for (const it of items) seen.set(it.label + '@' + it.y, it);
        if (i < 7 && (tab === 'مواد' ? (counts && counts.mat > 0) : true)) await p.screenshot({ path: `inv/${safe}_${tkey}_${i + 1}.png` }); }
      await p.evaluate(() => { if (window.__sc) window.__sc.scrollTop = 0; });
      const all = [...seen.values()]; rec.lists[tab] = { list: all.filter(x => !x.inLib).map(x => ({ label: x.label, txt: x.txt })), lib: all.filter(x => x.inLib).map(x => ({ label: x.label, txt: x.txt })), pages: n };
    }
    out[name] = rec; fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
    console.log('==', name, JSON.stringify(counts), Object.entries(rec.lists).map(([k, v]) => `${k}:${v.list.length}+مكتبة${v.lib.length}(ص${v.pages})`).join(' | '));
  } catch (e) { console.log('==', name, 'ERR', e.message); } }
  b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
