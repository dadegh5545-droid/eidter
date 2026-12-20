// خطوات على تبويب ElevenLabs في 9333:  node do.js out.png '<steps json>'
// steps: [{"click":"نص الزر"}, {"clickSel":"css"}, {"type":"نص","sel":"css"}, {"key":"Escape"}, {"wait":1500}, {"eval":"js"}]
// click يدوّر على زر/رابط/عنصر role=button أو option نصّه يطابق (يطابق كامل أول، بعدين يحتوي).
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const OUT = process.argv[2], steps = JSON.parse(process.argv[3] || '[]');
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().includes('elevenlabs.io'));
  await p.bringToFront();
  for (const s of steps) {
    if (s.wait) await sleep(s.wait);
    if (s.key) { await p.keyboard.press(s.key); await sleep(500); }
    if (s.xy) { await p.mouse.click(s.xy[0], s.xy[1]); console.log('clickedXY', s.xy); await sleep(s.after || 1200); }
    if (s.click) {
      const r = await p.evaluate((T, nth) => {
        const norm = x => (x || '').replace(/\s+/g, ' ').trim();
        const els = [...document.querySelectorAll('button, a, [role="button"], [role="option"], [role="menuitem"], [role="tab"], li, label')]
          .filter(e => e.offsetParent !== null || e.getClientRects().length);
        let m = els.filter(e => norm(e.innerText) === T || norm(e.getAttribute('aria-label')) === T);
        if (!m.length) m = els.filter(e => norm(e.innerText).includes(T) || norm(e.getAttribute('aria-label')).includes(T));
        m.sort((a, b2) => norm(a.innerText).length - norm(b2.innerText).length);
        const e = m[nth || 0]; if (!e) return 'not-found:' + T;
        e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect();
        return { x: r.x + r.width / 2, y: r.y + r.height / 2, tag: e.tagName, txt: norm(e.innerText).slice(0, 60), n: m.length };
      }, s.click, s.nth);
      if (typeof r === 'string') { console.log(r); continue; }
      await p.mouse.click(r.x, r.y); console.log('clicked', JSON.stringify(r)); await sleep(s.after || 1200);
    }
    if (s.clickSel) {
      const h = await p.$(s.clickSel); if (!h) { console.log('no-sel', s.clickSel); continue; }
      await h.click(); console.log('clickedSel', s.clickSel); await sleep(s.after || 1000);
    }
    if (s.type !== undefined) {
      const h = await p.$(s.sel); if (!h) { console.log('no-sel', s.sel); continue; }
      await h.click(); await sleep(300);
      if (s.clear) { await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control'); await p.keyboard.press('Backspace'); }
      if (s.paste) { await p.evaluate((t) => document.execCommand('insertText', false, t), s.type); }
      else await p.keyboard.type(s.type, { delay: 20 });
      console.log('typed'); await sleep(800);
    }
    if (s.eval) { const r = await p.evaluate(s.eval); console.log('eval', JSON.stringify(r).slice(0, 1500)); }
  }
  await sleep(500);
  await p.screenshot({ path: OUT });
  b.disconnect();
})();
