// دوال مشتركة لتبويب تطبيق Any Business (كروم 9333)
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const BASE = 'https://main.d2j0gcz4dl8str.amplifyapp.com';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const mask = s => String(s).replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '‹email›').replace(/\+?\d[\d\s-]{6,}\d/g, m => { const d = m.replace(/\D/g, ''); return (d.length <= 8 && /^(19|20)\d\d/.test(d) && /\s/.test(m)) || d.length < 7 ? m : '‹رقم›'; });
async function connect() {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null, targetFilter: t => t.type() === 'browser' || t.url().includes('amplifyapp.com') });
  const p = (await b.pages()).find(x => /amplifyapp\.com/.test(x.url()));
  if (!p) throw new Error('no-app-tab');
  await p.bringToFront();
  // النافذة إذا مغطّاة أو الشاشة مقفولة، كروم يوقف رسم الصفحة (القوائم تطلع فاضية). محاكاة التركيز تخلّيها ترسم طول ما السكربت متصل.
  try { const s = await p.target().createCDPSession(); await s.send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch (e) {}
  return { b, p };
}
// يفتح صفحة الشركة من قائمة المالك باسمها بالضبط، ثم تبويب «المحتوى»
async function openCompanyContent(p, name) {
  if (!/\/app\/owner\/companies$/.test(new URL(p.url()).pathname)) { await p.goto(BASE + '/app/owner/companies', { waitUntil: 'domcontentloaded', timeout: 40000 }); }
  await p.waitForFunction(() => /انضمت في/.test(document.body.innerText || ''), { timeout: 90000 }); await sleep(800);
  const ok = await p.evaluate((name) => {
    const cards = [...document.querySelectorAll('button,[role="button"]')].filter(e => /انضمت في/.test(e.innerText || ''));
    const m = cards.filter(card => (card.innerText || '').split('\n').map(s => s.trim()).includes(name));
    if (m.length !== 1) return 'cards-' + m.length; m[0].scrollIntoView({ block: 'center' }); m[0].click(); return 'ok';
  }, name);
  if (ok !== 'ok') throw new Error('company ' + name + ': ' + ok);
  await p.waitForFunction(() => /\/app\/owner\/companies\/[0-9a-f-]{20,}/.test(location.pathname), { timeout: 20000 }); await sleep(1500);
  let head = ''; for (let i = 0; i < 30; i++) { head = await p.evaluate(() => (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)[0]); if (head === name) break; await sleep(500); }
  if (head !== name) throw new Error('opened wrong page: ' + head);
  await clickExact(p, 'المحتوى', '[role="tab"]'); await sleep(2000);
}
// يضغط عنصر نصه يطابق بالضبط (لازم يكون واحد بس)
async function clickExact(p, label, sel = 'a,button,[role="tab"],[role="button"]') {
  const r = await p.evaluate((label, sel) => {
    const els = [...document.querySelectorAll(sel)].filter(e => (e.innerText || '').trim() === label && e.offsetParent !== null);
    if (els.length !== 1) return 'found-' + els.length; els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok';
  }, label, sel);
  if (r !== 'ok') throw new Error('click «' + label + '»: ' + r);
}
// يضغط تبويب قائمة المحتوى (جاهز / قيد المراجعة / مواد) حتى لو جنب اسمه عدّاد
async function clickTab(p, label) {
  const r = await p.evaluate((label) => {
    const els = [...document.querySelectorAll('[role="tab"]')].filter(e => { const t = (e.innerText || '').trim().replace(/\s+/g, ' '); return (t === label || (t.startsWith(label) && /^[\s\d٠-٩()]+$/.test(t.slice(label.length)))) && e.offsetParent !== null; });
    if (els.length !== 1) return 'found-' + els.length + ':' + [...document.querySelectorAll('[role="tab"]')].map(e => (e.innerText || '').trim().replace(/\s+/g, ' ')).join('|');
    els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok';
  }, label);
  if (r !== 'ok') throw new Error('tab «' + label + '»: ' + r);
}
module.exports = { puppeteer, BASE, sleep, mask, connect, openCompanyContent, clickExact, clickTab };
