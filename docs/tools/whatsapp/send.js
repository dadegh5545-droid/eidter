// إرسال فيديو بجروب واتساب ويب (تبويب موجود في 9333) — على مرحلتين عشان أتأكد قبل الإرسال:
//   node send.js attach <ملف> "<اسم الجروب>"   → يتأكد إن المحادثة المفتوحة هي الجروب، يرفق الملف، ويصوّر المعاينة (wa_preview.png)
//   node send.js send "<الرسالة>" "<اسم الجروب>" → يكتب الرسالة تحت الفيديو ويضغط إرسال، وينتظر لين يخلص الرفع
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const path = require('path');
const [mode, arg, group] = process.argv.slice(2);
const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e]+/g, ' ').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
// سطر جديد داخل الرسالة = Shift+Enter (Enter لحاله يرسل)
async function typeMulti(p, txt) { const L = txt.replace(/\\n/g, '\n').split('\n'); for (let i = 0; i < L.length; i++) { if (i) { await p.keyboard.down('Shift'); await p.keyboard.press('Enter'); await p.keyboard.up('Shift'); } if (L[i]) await p.keyboard.type(L[i], { delay: 20 }); } }
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  if (!p) throw new Error('no whatsapp tab');
  await p.bringToFront();
  const title = await p.evaluate(() => { const h = document.querySelector('#main header'); const t = h && h.querySelector('span[title], span[dir="auto"]'); return t ? (t.getAttribute('title') || t.textContent) : ''; });
  if (norm(title) !== norm(group)) throw new Error('open chat is not the group: ' + norm(title).slice(0, 40));
  if (mode === 'attach') {
    const att = await p.$('#main footer [aria-label="Attach"], #main footer [aria-label="إرفاق"]');   // زر الإرفاق تحت فقط (مو الهيدر)
    if (!att) throw new Error('no attach button');
    const menuOpen = await p.evaluate(() => !!document.querySelector('[role="menu"] [role="menuitem"]'));
    if (!menuOpen) { await att.click(); await sleep(1200); }
    // «Photos & videos» من القائمة → نافذة اختيار الملف (نلتقطها ونعطيها الملف)
    const items = await p.$$('[role="menu"] [role="menuitem"]');
    let item = null;
    for (const h of items) { const tx = await h.evaluate(e => e.textContent || ''); if (/Photos & videos|الصور والفيديو|الصور ومقاطع الفيديو/.test(tx)) { item = h; break; } }
    if (!item) throw new Error('no Photos & videos item');
    const [fc] = await Promise.all([p.waitForFileChooser({ timeout: 10000 }), item.click()]);
    await fc.accept([path.resolve(arg)]);
    await sleep(6000);
    await p.screenshot({ path: path.join(__dirname, 'wa_preview.png') });
    const cap = await p.$('div[contenteditable="true"][aria-label*="caption" i], div[contenteditable="true"][aria-label*="شرح"], div[contenteditable="true"][aria-label*="تعليق"]');
    console.log(JSON.stringify({ attached: true, captionBox: !!cap }));
  } else if (mode === 'text') {
    // رسالة نصية عادية بخانة الكتابة تحت، وتنحفظ رقمها بـ sent_ids.json عشان المراقبة تتجاهلها
    const fs = require('fs');
    const before = await p.evaluate(() => [...document.querySelectorAll('#main [role="row"] [data-id]')].map(d => d.getAttribute('data-id')));
    const box = await p.$('#main footer div[contenteditable="true"]');
    if (!box) throw new Error('no compose box');
    await box.click(); await sleep(250);
    await typeMulti(p, arg); await sleep(400);
    await p.keyboard.press('Enter'); await sleep(3500);
    const after = await p.evaluate(() => [...document.querySelectorAll('#main [role="row"] [data-id]')].map(d => d.getAttribute('data-id')));
    const nw = after.filter(x => !before.includes(x));
    const sf = path.join(__dirname, 'sent_ids.json'); let s = []; try { s = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch (e) { }
    fs.writeFileSync(sf, JSON.stringify([...s, ...nw]));
    console.log(JSON.stringify({ sentText: nw.length > 0, ids: nw.length }));
  } else if (mode === 'send') {
    const cap = await p.$('div[contenteditable="true"][aria-label*="caption" i], div[contenteditable="true"][aria-label*="شرح"], div[contenteditable="true"][aria-label*="تعليق"]');
    if (!cap) throw new Error('no caption box (preview not open)');
    await cap.click(); await sleep(300);
    await typeMulti(p, arg); await sleep(600);
    const fs = require('fs');
    const ids = () => p.evaluate(() => [...document.querySelectorAll('#main [role="row"] [data-id]')].map(d => d.getAttribute('data-id')));
    const before = await ids();
    const btn = await p.$('[aria-label="Send"], [aria-label="إرسال"], span[data-icon="send"], span[data-icon="wds-ic-send-filled"]');
    if (btn) await btn.click(); else await p.keyboard.press('Enter');
    // انتظار لين آخر رسالة طالعة حالتها Sent/Delivered/Read (يعني خلص الرفع)
    let ok = false;
    for (let i = 0; i < 160; i++) {
      await sleep(3000);
      const st = await p.evaluate(() => {
        const rows = [...document.querySelectorAll('#main [role="row"]')]; const last = rows[rows.length - 1];
        if (!last) return 'none';
        const L = [...last.querySelectorAll('[aria-label]')].map(e => (e.getAttribute('aria-label') || '').trim());
        if (L.some(l => /^(Sent|Delivered|Read)$/.test(l) || /تم الإرسال|تم إرسالها|تم التسليم|تم تسليمها|تمت قراءتها|تمت القراءة/.test(l))) return 'sent';
        if (L.some(l => /^Pending$/.test(l) || /قيد الانتظار|في الانتظار/.test(l))) return 'pending';
        return 'uploading';
      });
      if (st === 'sent') { ok = true; break; }
      if (i % 10 === 0) console.log('status', st);
    }
    const nw = (await ids()).filter(x => !before.includes(x));
    const sf = path.join(__dirname, 'sent_ids.json'); let s = []; try { s = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch (e) { }
    fs.writeFileSync(sf, JSON.stringify([...s, ...nw]));
    console.log(JSON.stringify({ sent: ok, ids: nw.length }));
  }
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
