// قراءة بس: لقطة لتبويب التطبيق + أي سطور فيها حالة رفع أو خطأ — بدون ضغط
const { connect, mask } = require('./lib.js');
(async () => {
  const { b, p } = await connect();
  const r = await p.evaluate(() => { const t = document.body.innerText || ''; const m = t.match(/(\d+)\s*جاهز\s*·\s*(\d+)\s*مراجعة\s*·\s*(\d+)\s*مادة/);
    const lines = t.split('\n').map(s => s.trim()).filter(Boolean); const i = lines.findIndex(l => /^أي نوع من الملفات/.test(l));
    return { url: location.pathname + location.search, counts: m ? m[0] : null, around: lines.slice(Math.max(0, i - 12), i + 6), title: (document.querySelector('input[aria-label="العنوان (اختياري)"]') || {}).value }; });
  await p.screenshot({ path: process.argv[2] || 'peek.png' });
  console.log(mask(JSON.stringify(r, null, 1)).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, '‹id›')); b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
