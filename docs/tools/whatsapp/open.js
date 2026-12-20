// يفتح محادثة من القائمة باسمها ويطبع آخر الرسائل:  node open.js "<اسم>" [عدد=8]
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const [G, N] = process.argv.slice(2);
const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e]+/g, ' ').trim();
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  const cur = await p.evaluate(() => { const t = document.querySelector('#main header span[title], #main header span[dir="auto"]'); return t ? (t.getAttribute('title') || t.textContent) : ''; });
  if (norm(cur) !== norm(G)) {
    const r = await p.evaluate((G) => {
      const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e]+/g, ' ').trim();
      const s = [...document.querySelectorAll('#pane-side span[title]')].find(x => norm(x.getAttribute('title')) === norm(G));
      if (!s) return null; const it = s.closest('[role="listitem"], [role="row"]') || s; it.scrollIntoView({ block: 'center' });
      const q = it.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 };
    }, G);
    if (!r) { console.log('not-in-list'); b.disconnect(); return; }
    await p.mouse.click(r.x, r.y); await new Promise(r => setTimeout(r, 2500));
  }
  const rows = await p.evaluate((n) => [...document.querySelectorAll('#main [role="row"]')].slice(-n).map(r => {
    const pre = r.querySelector('[data-pre-plain-text]'); const d = r.querySelector('[data-id]');
    const voice = [...r.querySelectorAll('[aria-label]')].some(e => /Voice message/.test(e.getAttribute('aria-label') || ''));
    return { id: d && d.getAttribute('data-id'), meta: pre ? pre.getAttribute('data-pre-plain-text') : '', voice, txt: r.innerText.replace(/\s+/g, ' ').slice(0, 600) };
  }), +(N || 8));
  console.log(JSON.stringify(rows, null, 1)); b.disconnect();
})();
