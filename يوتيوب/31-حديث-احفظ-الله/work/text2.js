// النسخة الطويلة (بصوت الخميس): طبقات شفافة 1080×1920 لكل سطر، تطلع مع نطقه.
// node text2.js <outDir> [parts]   parts: all | label | intro | l1 | l2 | l3 | l4 | src
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const path = require('path'), fs = require('fs');
const FD = 'file:///C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/motion/fonts/';
const FONT = FD + 'AmiriQuran-Regular.ttf';
const TOP = +(process.env.TOP || 330), SIZE = +(process.env.SIZE || 86), LH = 1.72;
const [, , OUT, PARTS = 'all'] = process.argv;
const ROWS = [
  ['label', 'قال رسول الله ﷺ'],
  ['intro', 'يَا غُلَامُ، إِنِّي أُعَلِّمُكَ كَلِمَاتٍ:'],
  ['l1', 'احْفَظِ اللَّهَ يَحْفَظْكَ،'],
  ['l2', 'احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ،'],
  ['l3', 'إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ،'],
  ['l4', 'وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ'],
  ['src', 'رواه الترمذي'],
];
const html = part => `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:H;src:url('${FONT}')}
html,body{margin:0;width:1080px;height:1920px;background:transparent}
.b{position:absolute;top:${TOP}px;left:50px;right:50px;text-align:center;color:#fff;font-family:H;
 text-shadow:0 2px 4px rgba(0,0,0,.5),0 6px 30px rgba(10,20,40,.6)}
.label{font-size:44px;opacity:.92;margin-bottom:6px}
.intro{font-size:58px;line-height:1.8;opacity:.96;margin-bottom:${Math.round(SIZE * .15)}px}
.l1,.l2,.l3,.l4{font-size:${SIZE}px;line-height:${LH};white-space:nowrap}
.src{font-size:40px;opacity:.85;margin-top:${Math.round(SIZE * .3)}px}
.hide{visibility:hidden}
</style></head><body><div class="b">
${ROWS.map(([k, t]) => `<div class="${k} ${part === 'all' || part === k ? '' : 'hide'}">${t}</div>`).join('\n')}
</div></body></html>`;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files', '--force-color-profile=srgb'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  fs.mkdirSync(OUT, { recursive: true });
  for (const part of PARTS.split(',')) {
    const hf = path.resolve(OUT, `_long_${part}.html`); fs.writeFileSync(hf, html(part));
    await p.goto('file:///' + hf.replace(/\\/g, '/'), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    const info = await p.evaluate(() => [document.fonts.check('40px H'), ...[...document.querySelectorAll('.b>div')].map(d => d.className.split(' ')[0] + ':' + Math.round(d.getBoundingClientRect().top) + '-' + Math.round(d.getBoundingClientRect().bottom) + ' w' + Math.round(d.scrollWidth))]);
    if (part === 'all') console.log(info.join(' | ')); fs.unlinkSync(hf);
    await new Promise(r => setTimeout(r, 150));
    await p.screenshot({ path: path.join(OUT, `long_${part}.png`), omitBackground: true });
  }
  await b.close(); console.log('done', PARTS);
})().catch(e => { console.error(e); process.exit(1); });
