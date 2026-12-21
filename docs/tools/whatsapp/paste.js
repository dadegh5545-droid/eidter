// رسالة طويلة بلصقة وحدة بدل الكتابة حرف حرف (أسرع، وبدون تحويل «- » و«1. » لقوائم):
//   node paste.js fill <ملف نص> "<اسم المحادثة>"  → يمسح خانة الكتابة، يلصق النص، ويصوّر (wa_fill.png) — بدون إرسال
//   node paste.js clear "<اسم المحادثة>"           → يمسح خانة الكتابة بس
//   node paste.js enter "<اسم المحادثة>"           → يضغط إرسال للي بالخانة، ويحفظ رقم الرسالة بـ sent_ids.json
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2); const mode = args[0];
const chat = mode === 'fill' ? args[2] : args[1];
const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  await p.bringToFront();
  try { const cs = await p.target().createCDPSession(); await cs.send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch (_) { }
  const title = await p.evaluate(() => { const t = document.querySelector('#main header span[title], #main header span[dir="auto"]'); return t ? (t.getAttribute('title') || t.textContent) : ''; });
  if (norm(title) !== norm(chat)) throw new Error('open chat is not the target: ' + norm(title).slice(0, 40));
  const box = await p.$('#main footer div[contenteditable="true"]');
  if (!box) throw new Error('no compose box');
  const boxText = () => p.evaluate(() => { const e = document.querySelector('#main footer div[contenteditable="true"]'); return e ? e.innerText : ''; });
  if (mode === 'fill' || mode === 'clear') {
    await box.click(); await sleep(200);
    for (let i = 0; i < 3 && norm(await boxText()); i++) {
      await p.keyboard.down('Control'); await p.keyboard.press('KeyA'); await p.keyboard.up('Control');
      await p.keyboard.press('Backspace'); await sleep(300);
    }
    if (norm(await boxText())) throw new Error('could not clear the box');
    if (mode === 'fill') {
      const txt = fs.readFileSync(path.resolve(args[1]), 'utf8').replace(/\r\n/g, '\n').trim();
      await p.evaluate((t) => {
        const e = document.querySelector('#main footer div[contenteditable="true"]'); e.focus();
        const dt = new DataTransfer(); dt.setData('text/plain', t);
        e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
      }, txt);
      await sleep(1200);
      // نرفع الخانة لأولها عشان الصورة تبين البداية
      await p.screenshot({ path: path.join(__dirname, 'wa_fill.png') });
      const got = await boxText();
      console.log(JSON.stringify({ filled: true, srcLines: txt.split('\n').length, boxChars: norm(got).length, srcChars: norm(txt).length }));
    } else console.log(JSON.stringify({ cleared: true }));
  } else if (mode === 'enter') {
    if (!norm(await boxText())) throw new Error('box is empty');
    const ids = () => p.evaluate(() => [...document.querySelectorAll('#main [role="row"] [data-id]')].map(d => d.getAttribute('data-id')));
    const before = await ids();
    await box.click(); await sleep(200);
    await p.keyboard.press('Enter'); await sleep(4000);
    const nw = (await ids()).filter(x => !before.includes(x));
    const sf = path.join(__dirname, 'sent_ids.json'); let s = []; try { s = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch (e) { }
    fs.writeFileSync(sf, JSON.stringify([...s, ...nw]));
    console.log(JSON.stringify({ sent: nw.length > 0, ids: nw.length, boxLeft: norm(await boxText()).length }));
  }
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
