// يفتح محادثة عن طريق خانة البحث (للي مو ظاهرين بالقائمة):  node open2.js "<كلمة البحث>" "<الاسم بالضبط>" [عدد=10]
// يكتب بالبحث، يضغط على النتيجة اللي اسمها مطابق بالضبط، يطبع عنوان المحادثة وآخر الرسائل، ويمسح البحث — بدون إرسال
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const [Q, NAME, N] = process.argv.slice(2);
const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  await p.bringToFront();
  const clear = async () => { const box = await p.$('#side [contenteditable="true"], #side input'); await box.click({ clickCount: 3 }); await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control'); await p.keyboard.press('Backspace'); };
  await clear(); await p.keyboard.type(Q, { delay: 50 }); await sleep(2500);
  const hits = await p.evaluate((NAME) => {
    const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim();
    const ss = [...document.querySelectorAll('#pane-side span[title]')].filter(x => norm(x.getAttribute('title')) === norm(NAME));
    return ss.map(s => { const it = s.closest('[role="listitem"], [role="row"]') || s; const q = it.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; });
  }, NAME);
  if (hits.length !== 1) { console.log(JSON.stringify({ matches: hits.length })); await clear(); b.disconnect(); return; }
  await p.mouse.click(hits[0].x, hits[0].y); await sleep(3000);
  const title = await p.evaluate(() => { const t = document.querySelector('#main header span[title], #main header span[dir="auto"]'); return t ? (t.getAttribute('title') || t.textContent) : ''; });
  const rows = await p.evaluate((n) => [...document.querySelectorAll('#main [role="row"]')].slice(-n).map(r => {
    const pre = r.querySelector('[data-pre-plain-text]');
    return { meta: pre ? pre.getAttribute('data-pre-plain-text') : '', txt: r.innerText.replace(/\s+/g, ' ').slice(0, 400) };
  }), +(N || 10));
  await clear();
  console.log(JSON.stringify({ title: norm(title), rows }, null, 1)); b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
