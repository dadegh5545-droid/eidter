const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  const r = await p.evaluate(() => {
    const m = document.querySelector('#main'), mr = m.getBoundingClientRect();
    return [...m.querySelectorAll('[role="row"]')].slice(-5).map(row => {
      const d = row.querySelector('[data-id]'); const pre = row.querySelector('[data-pre-plain-text]');
      const bub = d ? d.getBoundingClientRect() : row.getBoundingClientRect();
      const txt = [...row.querySelectorAll('span.selectable-text')].map(s => s.textContent).join(' ').slice(0, 70);
      const icons = [...row.querySelectorAll('[data-icon]')].map(i => i.getAttribute('data-icon')).slice(0, 8);
      const labels = [...row.querySelectorAll('[aria-label]')].map(i => i.getAttribute('aria-label')).filter(x => x && x.length < 50).slice(0, 6);
      return { pre: pre && pre.getAttribute('data-pre-plain-text'), side: (bub.left - mr.left) / mr.width, wRel: bub.width / mr.width, txt, icons, labels };
    });
  });
  console.log(JSON.stringify(r, null, 1));
  b.disconnect();
})();
