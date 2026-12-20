// مواقع العناصر بلقطات الجوال (بكسل ×3) — لنفس شروط capture_ar.js
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const BASE = 'https://main.d2j0gcz4dl8str.amplifyapp.com/app';
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--lang=ar'] });
  const p = await b.newPage();
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('ab.language', '"ar"'); } catch (e) {} });
  await p.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1');
  const boxes = async (labels) => p.evaluate((labels) => {
    const out = {};
    for (const [k, txt, tag] of labels) {
      const els = [...document.querySelectorAll(tag || '*')].filter(e => (e.innerText || e.placeholder || '').trim().startsWith(txt) || (e.placeholder || '').startsWith(txt));
      els.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
      const all = els.map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.x * 3), Math.round((r.y + scrollY) * 3), Math.round(r.width * 3), Math.round(r.height * 3)]; });
      out[k] = all.slice(0, 3);
    }
    return out;
  }, labels);
  await p.setViewport({ width: 393, height: 1848, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await p.goto(BASE + '/', { waitUntil: 'networkidle2', timeout: 90000 }).catch(() => {}); await new Promise(r => setTimeout(r, 2500));
  console.log('HOME', JSON.stringify(await boxes([['badge', 'دليل الأعمال في قطر'], ['title', 'اكتشف الأعمال', 'h1'], ['search', 'ابحث عن شركة', 'input'], ['stats', '2'], ['createHero', 'أنشئ شركتك', 'button'], ['ownersH', 'أضف نشاطك', 'h1'], ['ownersTag', 'لأصحاب الأعمال'], ['row1', 'صفحتك في الدليل'], ['row2', 'طلبات أونلاين'], ['row3', 'الرسائل والسير'], ['tabs', 'الشركات']])));
  console.log('docH', await p.evaluate(() => document.documentElement.scrollHeight * 3));
  await p.setViewport({ width: 393, height: 852, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await p.goto(BASE + '/sign-up', { waitUntil: 'networkidle2', timeout: 90000 }).catch(() => {}); await new Promise(r => setTimeout(r, 2500));
  console.log('SIGNUP', JSON.stringify(await boxes([['title', 'أنشئ حساب شركتك'], ['submit', 'إنشاء الحساب', 'button'], ['email', 'البريد الإلكتروني']])));
  await b.close();
})();
