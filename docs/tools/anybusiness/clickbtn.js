// يضغط زر واحد بنصه بالضبط (لازم يكون واحد وظاهر ومفعّل) ثم ينتظر
//   node clickbtn.js "<النص>" [waitMs] [selector]
const { connect, sleep } = require('./lib.js');
(async () => { const { b, p } = await connect(); const label = process.argv[2]; const wait = +(process.argv[3] || 4000); const sel = process.argv[4] || 'button,[role="button"],a,[role="link"],[role="tab"],[role="radio"],[role="checkbox"],[role="switch"],[role="menuitem"]';
  const c = await p.evaluate((label, sel) => { const scope = (() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; return ds.length ? ds[ds.length - 1] : document; })();
    const els = [...scope.querySelectorAll(sel)].filter(e => e.offsetParent !== null && (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\s+/g, ' ') === label);
    if (els.length !== 1) return 'found-' + els.length; if (els[0].disabled || els[0].getAttribute('aria-disabled') === 'true') return 'disabled'; els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok'; }, label, sel);
  console.log('click «' + label + '»:', c); if (c !== 'ok') { b.disconnect(); process.exit(2); } await sleep(wait); b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
