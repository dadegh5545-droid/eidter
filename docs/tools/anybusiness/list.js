// قراءة بس: قائمة الشركات من صفحة المالك (الاسم، الحالة، عدد الجاهز والمواد، آخر محتوى) — بدون أي ضغط، والإيميلات مغطّاة
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null, targetFilter: t => t.type() === 'browser' || t.url().includes('amplifyapp.com') });
  const p = (await b.pages()).find(x => /amplifyapp\.com/.test(x.url()));
  const r = await p.evaluate(() => {
    const cards = [...document.querySelectorAll('button,[role="button"]')].filter(e => /انضمت في/.test(e.innerText || ''));
    return cards.map(card => {
      const lines = (card.innerText || '').split('\n').map(s => s.trim()).filter(Boolean);
      const pick = re => (lines.find(l => re.test(l)) || '');
      const name = lines.find(l => l.length > 2 && !/@/.test(l)) || '';
      return { name, state: pick(/^(نشطة|مغلقة|قيد الإعداد)$/), by: pick(/أنشأناها|سجّلت/), rev: pick(/قيد المراجعة/), ready: pick(/جاهز$/), mat: pick(/مادة$/), logo: pick(/شعار/), last: (pick(/آخر محتوى/).split('·')[1] || '').replace('آخر محتوى', '').trim() };
    });
  });
  r.forEach((c, i) => console.log(String(i + 1).padStart(2), '|', c.name.padEnd(40), '|', c.state, '|', c.by, '|', c.rev, '|', c.ready, '|', c.mat, '|', c.last));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
