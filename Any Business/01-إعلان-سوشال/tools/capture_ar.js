// يصوّر Any Business بالعربي (localStorage ab.language="ar") بمقاس آيفون 393×852 ×3 + نسخة كمبيوتر
// node capture_ar.js <outDir>
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const OUT = path.resolve(process.argv[2] || 'web');
const BASE = 'https://main.d2j0gcz4dl8str.amplifyapp.com/app';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--lang=ar'] });
  const page = await browser.newPage();
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem('ab.language', '"ar"'); } catch (e) {} });
  const go = async (u, w, h, dpr, mobile) => {
    await page.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: mobile, hasTouch: mobile });
    await page.setUserAgent(mobile ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
                                   : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36');
    await page.goto(u, { waitUntil: 'networkidle2', timeout: 90000 }).catch(() => {});
    await sleep(2500);
  };
  // الجوال: الصفحة الرئيسية كاملة (العنصر اللي يتمرّر قد يكون داخلي، فنكبّر الشاشة لطول المحتوى)
  await go(BASE + '/', 393, 852, 3, true);
  let H = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, ...[...document.querySelectorAll('*')].map(e => e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY) ? e.scrollHeight : 0)));
  H = Math.min(H, 852 * 12);
  await page.setViewport({ width: 393, height: H, deviceScaleFactor: 3, isMobile: true, hasTouch: true }); await sleep(2000);
  await page.screenshot({ path: path.join(OUT, 'home_full.png') });
  await page.setViewport({ width: 393, height: 852, deviceScaleFactor: 3, isMobile: true, hasTouch: true }); await sleep(1500);
  await page.screenshot({ path: path.join(OUT, 'home_top.png') });
  // صفحة إنشاء الحساب
  await go(BASE + '/sign-up', 393, 852, 3, true);
  let H2 = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewport({ width: 393, height: Math.min(H2, 852 * 3), deviceScaleFactor: 3, isMobile: true, hasTouch: true }); await sleep(1500);
  await page.screenshot({ path: path.join(OUT, 'signup_full.png') });
  // الكمبيوتر
  await go(BASE + '/', 1440, 900, 2, false);
  await page.screenshot({ path: path.join(OUT, 'desktop_hero.png') });
  const info = await page.evaluate(() => {
    const css = (el, p) => el ? getComputedStyle(el)[p] : null;
    const pick = s => [...document.querySelectorAll(s)].slice(0, 12).map(e => ({ t: (e.innerText || '').trim().slice(0, 60), bg: css(e, 'backgroundColor'), bgi: css(e, 'backgroundImage').slice(0, 300), c: css(e, 'color'), f: css(e, 'fontFamily') }));
    return { lang: document.documentElement.lang, body: { bg: css(document.body, 'backgroundColor'), font: css(document.body, 'fontFamily') }, h1: pick('h1'), buttons: pick('button'), header: pick('header,section,[class*="hero" i]'), icon: [...document.querySelectorAll('link[rel*="icon"]')].map(l => l.href) };
  });
  fs.writeFileSync(path.join(OUT, 'site.json'), JSON.stringify(info, null, 1));
  await browser.close();
  console.log('تم', OUT);
})();
