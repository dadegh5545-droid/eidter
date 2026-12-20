const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs');
(async () => {
  const lines = fs.readFileSync(process.argv[2], 'utf8').replace(/\r/g, '').split('\n').map(s => s.trim()).filter(Boolean);
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().includes('elevenlabs.io'));
  await p.bringToFront();
  await p.evaluate(() => { const e = document.querySelector("[contenteditable=true]"); e.focus(); const r = document.createRange(); r.selectNodeContents(e); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }); await new Promise(r => setTimeout(r, 600));
  const ae = await p.evaluate(() => { const a = document.activeElement; return a.tagName + ' ce=' + a.isContentEditable + ' role=' + a.getAttribute('role'); });
  console.log('focus', ae);
  for (let i = 0; i < lines.length; i++) {
    await p.evaluate(t => document.execCommand('insertText', false, t), lines[i]);
    if (i < lines.length - 1) { await p.keyboard.press('Enter'); }
    await new Promise(r => setTimeout(r, 150));
  }
  await new Promise(r => setTimeout(r, 800));
  const txt = await p.evaluate(() => { const a = document.activeElement; return (a.innerText || a.value || '').slice(0, 1200); });
  console.log(txt);
  await p.screenshot({ path: 's5.png' }); b.disconnect();
})();
