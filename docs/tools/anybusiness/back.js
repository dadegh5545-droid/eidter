// يرجّع تبويب التطبيق لصفحة قائمة الشركات (تنقّل بس)
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null, targetFilter: t => t.type() === 'browser' || t.url().includes('amplifyapp.com') });
  const p = (await b.pages()).find(x => /amplifyapp\.com/.test(x.url()));
  await p.goto('https://main.d2j0gcz4dl8str.amplifyapp.com/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2500));
  console.log(await p.evaluate(() => location.pathname + ' | ' + (document.body.innerText || '').split('\n')[0]));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
