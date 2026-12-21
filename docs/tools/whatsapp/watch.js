// مراقبة جروب واتساب ويب (تبويب موجود في 9333) — قراءة بس، بدون ضغط:
//   node watch.js "<اسم الجروب>" [ساعات=12]
// كل 20 ث يقرأ الرسائل: إذا وصلت رسالة جديدة (من أحد غير اللي أرسلته أنا بالسكربت) يطبعها JSON ويطلع (exit 0)
// عشان Claude ينبّه. إذا الجروب مو مفتوح، يراقب عدّاد الغير مقروء بقائمة المحادثات.
// sent_ids.json: أرقام الرسائل اللي أرسلها السكربت (تنتجاهل). seen_ids.json: كل اللي انشاف قبل.
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const GROUP = process.argv[2], MAXH = +(process.argv[3] || 12);
const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e]+/g, ' ').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const F = n => path.join(__dirname, n);
const jr = (n, d) => { try { return JSON.parse(fs.readFileSync(F(n), 'utf8')); } catch (e) { return d; } };

async function snap(p) {
  return p.evaluate((G) => {
    const norm = s => (s || '').replace(/[\s\u00a0\u200e\u200f\u202a-\u202e]+/g, ' ').trim();
    const m = document.querySelector('#main'); const h = m && m.querySelector('header span[title], header span[dir="auto"]');
    const title = h ? norm(h.getAttribute('title') || h.textContent) : '';
    const out = { open: title === norm(G), rows: [], unread: null, preview: null };
    if (out.open) {
      out.rows = [...m.querySelectorAll('[role="row"]')].map(row => {
        const d = row.querySelector('[data-id]'); if (!d) return null;
        const labels = [...row.querySelectorAll('[aria-label]')].map(i => (i.getAttribute('aria-label') || '').trim());
        const mine = labels.some(l => /^(You:|Sent|Delivered|Read|Pending|أنت:|تم الإرسال|تم التسليم|تمت القراءة)$/.test(l));
        const voice = labels.some(l => /Voice message|رسالة صوتية/.test(l));
        const media = labels.some(l => /Picture-in-picture|Forward media|Play video/.test(l));
        const pre = row.querySelector('[data-pre-plain-text]');
        const txt = [...row.querySelectorAll('span.selectable-text')].map(s => s.textContent).join(' ').trim();
        const vis = norm(row.innerText).slice(0, 300);
        return { id: d.getAttribute('data-id'), mine, voice, media, meta: pre ? pre.getAttribute('data-pre-plain-text') : '', txt, vis };
      }).filter(Boolean);
    } else {
      const s = [...document.querySelectorAll('#pane-side span[title]')].find(x => norm(x.getAttribute('title')) === norm(G));
      const it = s && (s.closest('[role="listitem"], [role="row"]') || s.parentElement);
      if (it) {
        const badge = [...it.querySelectorAll('[aria-label]')].map(x => x.getAttribute('aria-label')).find(a => /unread|غير مقروء/.test(a || ''));
        out.unread = badge || null; out.preview = norm(it.innerText).slice(0, 200);
      }
    }
    return out;
  }, GROUP);
}

(async () => {
  const t0 = Date.now(); let seen = new Set(jr('seen_ids.json', [])); let lastPrev = null, first = true;
  while (Date.now() - t0 < MAXH * 3600e3) {
    let b = null;
    try {
      b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
      const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
      if (!p) { console.log(JSON.stringify({ event: 'no-whatsapp-tab' })); b.disconnect(); process.exit(0); }
      // التبويب إذا بالخلفية أو النافذة مغطّاة، كروم يجمّده ويعلّق القراءة. محاكاة التركيز تصحّيه طول ما الاتصال مفتوح.
      try { const cs = await p.target().createCDPSession(); await Promise.race([cs.send('Emulation.setFocusEmulationEnabled', { enabled: true }), sleep(5000)]); } catch (_) { }
      const s = await Promise.race([snap(p), sleep(15000).then(() => { throw new Error('snap-timeout'); })]);
      const sent = new Set(jr('sent_ids.json', []));
      if (s.open) {
        if (seen.size === 0) s.rows.forEach(r => seen.add(r.id));                    // أول مرة ينفتح: اللي موجود = قديم
        const fresh = s.rows.filter(r => !seen.has(r.id) && !sent.has(r.id));
        s.rows.forEach(r => seen.add(r.id)); fs.writeFileSync(F('seen_ids.json'), JSON.stringify([...seen].slice(-500)));
        if (fresh.length) { console.log(JSON.stringify({ event: 'new', at: new Date().toISOString(), messages: fresh })); b.disconnect(); process.exit(0); }
      } else {
        if (s.unread) { console.log(JSON.stringify({ event: 'unread-in-list', at: new Date().toISOString(), unread: s.unread, preview: s.preview })); b.disconnect(); process.exit(0); }
        lastPrev = s.preview;
      }
      first = false;
      b.disconnect();
    } catch (e) { try { b && b.disconnect(); } catch (_) { } }
    await sleep(20000);
  }
  console.log(JSON.stringify({ event: 'timeout', hours: MAXH }));
})();
