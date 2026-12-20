// بحث واتساب ويب: يطبع أسماء المحادثات/الجروبات بالنتايج (سطر واحد) مع عنوان القسم — بدون فتح أو إرسال
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  for (const Q of process.argv.slice(2)) {
    const box = await p.$('#side [contenteditable="true"], #side input');
    await box.click({ clickCount: 3 }); await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control'); await p.keyboard.press('Backspace');
    await p.keyboard.type(Q, { delay: 50 }); await new Promise(r => setTimeout(r, 2500));
    const r = await p.evaluate(() => {
      const out = [];
      document.querySelectorAll('#pane-side [role="listitem"], #pane-side [role="row"], #pane-side > div > div > div > div').forEach(el => {
        const s = el.querySelector('span[title]'); if (!s) { const h = (el.textContent || '').trim(); if (h && h.length < 30 && !el.querySelector('img')) out.push('## ' + h); return; }
        const t = s.getAttribute('title'); if (t && !t.includes('\n') && t.length < 60) out.push(t);
      });
      return [...new Set(out)].slice(0, 25);
    });
    console.log(Q, '→', JSON.stringify(r));
  }
  const box = await p.$('#side [contenteditable="true"], #side input');
  await box.click({ clickCount: 3 }); await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control'); await p.keyboard.press('Backspace');
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
