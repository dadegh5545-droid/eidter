// لكل فيديو: يفتح نافذة المعاينة وياخذ رابط جديد، يقفلها، وياخذ N فريمات على طول (قبل ما ينتهي الرابط). قراءة بس.
//   node dense.js outDir N startIndex "<label>" ...
const fs = require('fs'); const { spawn } = require('child_process');
const { connect, sleep, openCompanyContent } = require('./lib.js');
const outDir = process.argv[2]; const N = +process.argv[3]; const start = +process.argv[4]; const labels = process.argv.slice(5);
const grab = (jobs) => { let k = 0, fail = 0; const run = () => new Promise(res => { const next = () => { if (k >= jobs.length) return res(); const j = jobs[k++];
  if (fs.existsSync(j.o) && fs.statSync(j.o).size > 500) return next();
  const x = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', j.t, '-i', j.src, '-frames:v', '1', '-vf', 'scale=216:-2', '-q:v', '5', j.o]);
  const to = setTimeout(() => x.kill(), 80000); x.stderr.on('data', () => {}); x.on('close', c => { clearTimeout(to); if (c !== 0) fail++; next(); }); }; next(); });
  return Promise.all([run(), run(), run(), run()]).then(() => fail); };
(async () => {
  const { b, p } = await connect();
  if (process.env.COMPANY) { await p.reload({ waitUntil: 'domcontentloaded', timeout: 40000 }); await sleep(2500); await openCompanyContent(p, process.env.COMPANY); await sleep(1500); }
  const closeDlg = async () => { await p.evaluate(() => { const d = document.querySelector('[role="dialog"],[aria-modal="true"]'); if (!d) return; const x = [...d.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'إغلاق'); if (x) x.click(); }); await sleep(900); };
  await closeDlg();
  for (let li = 0; li < labels.length; li++) { const label = labels[li]; const idx = start + li;
    const ok = await p.evaluate((label) => { const els = [...document.querySelectorAll('[aria-label]')].filter(e => e.getAttribute('aria-label') === label); if (!els.length) return 'none'; const e = els[els.length - 1]; e.scrollIntoView({ block: 'center' }); e.click(); return 'ok'; }, label);
    if (ok !== 'ok') { console.log(idx, label, '→', ok); continue; }
    let r = null; for (let i = 0; i < 20; i++) { await sleep(600); r = await p.evaluate(() => { const d = document.querySelector('[role="dialog"],[aria-modal="true"]'); if (!d) return null; const v = d.querySelector('video'); return v ? { src: v.currentSrc || v.src, dur: v.duration, err: v.error ? v.error.code : null } : null; }); if (r && r.src && (r.dur || r.err)) break; }
    await closeDlg();
    if (!r || !r.src || !r.dur) { console.log(idx, label, 'no-src-or-dur', r ? 'err=' + r.err : ''); continue; }
    const jobs = []; for (let n = 1; n <= N; n++) jobs.push({ t: (r.dur * (n - 0.5) / N).toFixed(2), src: r.src, o: `${outDir}/v${idx}_${n}.jpg` });
    const fail = await grab(jobs); console.log(idx, label, 'dur', r.dur.toFixed(1), 'fail', fail);
  }
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
