// قراءة بس: لكل شركة يدخل وضع الدعم (من أول عنصر «جاهز» ← «فتح في مكتبتهم»)، يقرأ من /app/marketing عدد حسابات التواصل المربوطة، ثم يطلع من وضع الدعم.
//   node acct_survey.js out.json "<شركة>" …
const fs = require('fs'); const { connect, sleep, mask, BASE, openCompanyContent, clickTab } = require('./lib.js');
(async () => { const { b, p } = await connect(); const out = process.argv[2]; const names = process.argv.slice(3); const res = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
  const banner = () => p.evaluate(() => ((document.body.innerText || '').match(/وضع الدعم · ([^\n]*)/) || [null, null])[1]);
  const exitSupport = async () => { if (!(await banner())) return true; const c = await p.evaluate(() => { const els = [...document.querySelectorAll('[aria-label="الخروج من وضع الدعم"]')].filter(e => e.offsetParent !== null); if (els.length !== 1) return 'found-' + els.length; els[0].click(); return 'ok'; }); if (c !== 'ok') throw new Error('exit ' + c); for (let i = 0; i < 40; i++) { await sleep(1000); if (!(await banner()) && !/جارٍ الخروج/.test(await p.evaluate(() => document.body.innerText || ''))) return true; } throw new Error('still in support'); };
  for (const name of names) { if (res[name] && res[name].ok) continue; const rec = { ok: false }; res[name] = rec;
    try { await exitSupport();
      let opened = false, err = ''; for (let a = 0; a < 3 && !opened; a++) { try { await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }); await sleep(2500); await openCompanyContent(p, name); opened = true; } catch (e) { err = e.message; await p.reload({ waitUntil: 'domcontentloaded', timeout: 40000 }).catch(() => {}); await sleep(3000); } } if (!opened) throw new Error('open: ' + err);
      rec.counters = await p.evaluate(() => ((document.body.innerText || '').match(/\d+ جاهز · \d+ مراجعة · \d+ مادة/) || [''])[0]);
      await clickTab(p, 'جاهز'); await sleep(1800); let ok = 'found-0';
      for (let k = 0; k < 30 && ok === 'found-0'; k++) { ok = await p.evaluate(() => { const els = [...document.querySelectorAll('button[aria-label]')].filter(e => /^(فيديو|صورة)\s*:/.test(e.getAttribute('aria-label')) && e.offsetParent !== null && /جاهز/.test(e.innerText || '')); if (!els.length) return 'found-0'; els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok:' + els[0].getAttribute('aria-label'); }); if (ok === 'found-0') await sleep(1500); }
      if (!ok.startsWith('ok')) throw new Error('no ready card'); rec.via = ok.slice(3);
      let d = 0; for (let i = 0; i < 20 && d !== 1; i++) { await sleep(700); d = await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const dd = ds[ds.length - 1]; if (!dd) return 0; return [...dd.querySelectorAll('button,[role="button"]')].filter(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'فتح في مكتبتهم').length; }); }
      if (d !== 1) throw new Error('no open-in-library button');
      await p.evaluate(() => { const ds = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')]; const dd = ds[ds.length - 1]; [...dd.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'فتح في مكتبتهم').click(); });
      let bn = null; for (let i = 0; i < 30; i++) { await sleep(1000); bn = await banner(); if (bn && /\/app\/marketing/.test(p.url())) break; } rec.banner = bn; if (!bn) throw new Error('support mode not entered');
      await p.goto(BASE + '/app/accounts', { waitUntil: 'domcontentloaded', timeout: 40000 }); let seg = null;
      for (let i = 0; i < 45 && !seg; i++) { await sleep(1000); seg = await p.evaluate(() => { const t = (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean); const i = t.lastIndexOf('حساباتك'); const j = t.indexOf('جهّز حساباتك'); if (i < 0 || !/مربوط/.test(t.slice(i, i + 12).join(' '))) return null; return t.slice(i + 2, j > i ? j : i + 70); }); }
      await sleep(2500); if (seg) seg = await p.evaluate(() => { const t = (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean); const i = t.lastIndexOf('حساباتك'); const j = t.indexOf('جهّز حساباتك'); return t.slice(i + 2, j > i ? j : i + 70); });
      rec.banner2 = await banner(); const lab = seg; const P = ['إنستغرام', 'فيسبوك', 'تيك توك', 'إكس', 'لينكدإن', 'سناب شات', 'يوتيوب', 'إعلانات Google', 'واتساب']; rec.platforms = {};
      if (seg) { let cur = null; for (const s of seg) { if (P.includes(s)) { cur = s; rec.platforms[cur] = []; } else if (cur && !/^(افتح الحساب|افصل|اربط.*|يربطه فريقنا|المتابعة عبر Google)$/.test(s)) rec.platforms[cur].push(s); } }
      await exitSupport(); rec.ok = !!lab;
    } catch (e) { rec.err = e.message; await p.screenshot({ path: 'survey_fail.png' }).catch(() => {}); try { await exitSupport(); } catch (e2) { rec.err += ' | exit: ' + e2.message; } }
    fs.writeFileSync(out, JSON.stringify(res, null, 1)); console.log(rec.ok ? 'OK ' : 'FAIL', name, '|', mask(JSON.stringify(rec)));
  }
  const still = await banner(); console.log('in-support-now:', still); if (!still) { await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }).catch(() => {}); }
  b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
