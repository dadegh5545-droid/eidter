// اعتماد قائمة عناصر من «قيد المراجعة» (ينقلها إلى «جاهز») وحدة وحدة، مع تحقق قبل وبعد. يكمل من وين وقف.
//   node approve_batch.js approve_plan.json approve_results.json
const fs = require('fs'); const { connect, sleep, mask, openCompanyContent, clickTab } = require('./lib.js');
(async () => { const { b, p } = await connect(); const plan = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const resFile = process.argv[3];
  const res = fs.existsSync(resFile) ? JSON.parse(fs.readFileSync(resFile, 'utf8')) : []; const done = new Set(res.filter(r => r.ok).map(r => r.company + '|' + r.title));
  const counts = () => p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+) جاهز · (\d+) مراجعة · (\d+) مادة/); return m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null; });
  const closeDlg = async () => { for (let i = 0; i < 3; i++) { const n = await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; if (!d) return 0; const x = [...d.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'إغلاق'); if (x) x.click(); return ds.length; }); if (!n) return true; await sleep(900); } return !(await p.evaluate(() => document.querySelector('[role="dialog"],[aria-modal="true"]'))); };
  let fails = 0;
  for (const c of plan) { const todo = c.titles.filter(t => !done.has(c.company + '|' + t)); if (!todo.length) continue;
    try { await openCompanyContent(p, c.company); } catch (e) { console.log('retry-open', e.message.slice(0, 60)); await p.goto(require('./lib.js').BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }); await sleep(1500); await p.reload({ waitUntil: 'domcontentloaded', timeout: 40000 }); await sleep(5000); await openCompanyContent(p, c.company); } await sleep(1200);
    for (const title of todo) { const rec = { company: c.company, title, ok: false, at: new Date().toISOString() };
      try { await closeDlg(); const c0 = await counts(); if (!c0) throw new Error('no counters');
        await clickTab(p, 'قيد المراجعة'); await sleep(1800);
        const label = 'فيديو: ' + title;
        let ok = 'found-0';
        for (let k = 0; k < 50 && ok === 'found-0'; k++) {
          ok = await p.evaluate((label) => { const els = [...document.querySelectorAll('[aria-label]')].filter(e => e.getAttribute('aria-label') === label && e.offsetParent !== null && /قيد المراجعة/.test(e.innerText || '')); if (els.length !== 1) return 'found-' + els.length; els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok'; }, label);
          if (ok === 'found-0') { await p.evaluate((k) => { const els = [...document.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); els.sort((a, b) => b.scrollHeight - a.scrollHeight); const e = els[0]; if (e) e.scrollTop = Math.min(e.scrollHeight, ((k % 8) + 1) * e.clientHeight * 0.7); }, k); await sleep(1500); }
        }
        if (ok !== 'ok') throw new Error('card ' + ok); 
        let d = null; for (let i = 0; i < 12; i++) { await sleep(700); d = await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; if (!d) return null; const L = (d.innerText || '').split('\n').map(s => s.trim()).filter(Boolean); return { head: L.slice(0, 6), approve: [...d.querySelectorAll('button')].filter(e => (e.innerText || '').trim() === 'موافقة').length }; }); if (d && d.approve === 1) break; }
        if (!d || d.head[0] !== title || !d.head.includes('بانتظار الموافقة') || d.approve !== 1) throw new Error('dialog mismatch ' + JSON.stringify(d));
        await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; [...d.querySelectorAll('button')].find(e => (e.innerText || '').trim() === 'موافقة').click(); });
        let c1 = null, state = ''; for (let i = 0; i < 30; i++) { await sleep(1200); c1 = await counts(); state = await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const d = ds[ds.length - 1]; return d ? (d.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(2, 3).join('') : ''; }); if (c1 && c1.ready === c0.ready + 1 && c1.review === c0.review - 1) break; }
        rec.before = c0; rec.after = c1; rec.state = state; rec.ok = !!(c1 && c1.ready === c0.ready + 1 && c1.review === c0.review - 1);
        if (!rec.ok) throw new Error('counters did not move: ' + JSON.stringify(c1) + ' ' + state);
        await closeDlg();
      } catch (e) { rec.err = e.message; fails++; await p.screenshot({ path: `approve_fail_${fails}.png` }).catch(() => {}); await closeDlg().catch(() => {}); }
      res.push(rec); fs.writeFileSync(resFile, JSON.stringify(res, null, 1));
      console.log(rec.ok ? 'OK ' : 'FAIL', c.company, '|', title, '|', JSON.stringify(rec.after || {}), rec.err ? mask(rec.err).slice(0, 200) : '');
      if (fails >= 2) { console.log('STOP: too many failures'); b.disconnect(); process.exit(2); }
    } }
  console.log('DONE'); b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
