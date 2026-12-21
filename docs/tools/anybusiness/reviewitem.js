// قراءة بس: يفتح شركة ← «قيد المراجعة» ← يضغط كرت عنصر ويقرأ أزرار النافذة (ما يضغط شي منها) ثم يقفلها بزر «إغلاق»
const { connect, sleep, mask, openCompanyContent, clickTab } = require('./lib.js');
(async () => { const { b, p } = await connect(); const [company, tab, label, shot] = process.argv.slice(2);
  await openCompanyContent(p, company); await sleep(1200); await clickTab(p, tab); await sleep(1800);
  const ok = await p.evaluate((label) => { const els = [...document.querySelectorAll('[aria-label]')].filter(e => e.getAttribute('aria-label') === label && e.offsetParent !== null); if (!els.length) return 'none'; const e = els[0]; e.scrollIntoView({ block: 'center' }); e.click(); return 'ok-' + els.length; }, label);
  console.log(ok); await sleep(3500);
  const r = await p.evaluate(() => { const d = document.querySelector('[role="dialog"],[aria-modal="true"]'); if (!d) return { none: true, url: location.pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, '‹id›') };
    return { text: (d.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 60), btn: [...d.querySelectorAll('a,button,[role="button"],[role="link"],[role="menuitem"],[role="checkbox"],[role="switch"],input,textarea')].map(e => e.tagName + ':' + (e.getAttribute('aria-label') || e.innerText || e.getAttribute('placeholder') || '').trim().replace(/\s+/g, ' ').slice(0, 50)) }; });
  console.log(mask(JSON.stringify(r, null, 1))); await p.screenshot({ path: shot || 'reviewitem.png' });
  await p.evaluate(() => { const d = document.querySelector('[role="dialog"],[aria-modal="true"]'); if (!d) return; const x = [...d.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'إغلاق'); if (x) x.click(); });
  await sleep(800); console.log('dialog-closed', await p.evaluate(() => !document.querySelector('[role="dialog"],[aria-modal="true"]'))); b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
