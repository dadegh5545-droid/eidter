// يرسم طبقات الكتابة (شفافة 1080×1920) بكروم headless — تشكيل عربي صحيح.
// node text.js <outDir> <fontKey> [parts]   parts: all | label | l1 | l2 | src
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const path = require('path'), fs = require('fs');
const FD = 'file:///C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/motion/fonts/';
const FONTS = {
  amiri:  { src: FD + 'AmiriQuran-Regular.ttf', size: 96, lh: 1.9 },
  ruqaa:  { src: FD + 'ArefRuqaa-Bold.ttf',     size: 104, lh: 1.75 },
  thuluth:{ src: 'file:///C:/Windows/Fonts/arabtype.ttf', size: 132, lh: 1.45 },
};
const SMALL = FD + 'AmiriQuran-Regular.ttf';
const TOP = 470;   // أعلى كتلة الكتابة (فوق الأفق، في السما)
const [, , OUT, KEY, PARTS = 'all'] = process.argv;
const F = FONTS[KEY];
const html = part => `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:H;src:url('${F.src}')}
@font-face{font-family:S;src:url('${SMALL}')}
html,body{margin:0;width:1080px;height:1920px;background:transparent}
.b{position:absolute;top:${TOP}px;left:60px;right:60px;text-align:center;color:#fff}
.sh{text-shadow:0 2px 4px rgba(0,0,0,.45),0 6px 30px rgba(10,20,40,.55)}
.label{font-family:S;font-size:44px;opacity:.92;letter-spacing:0;margin-bottom:${Math.round(F.size * .35)}px}
.l{font-family:H;font-size:${F.size}px;line-height:${F.lh}}
.src{font-family:S;font-size:40px;opacity:.85;margin-top:${Math.round(F.size * .35)}px}
.hide{visibility:hidden}
</style></head><body><div class="b sh">
<div class="label ${part === 'all' || part === 'label' ? '' : 'hide'}">قال رسول الله ﷺ</div>
<div class="l ${part === 'all' || part === 'l1' ? '' : 'hide'}">احْفَظِ اللَّهَ يَحْفَظْكَ،</div>
<div class="l ${part === 'all' || part === 'l2' ? '' : 'hide'}">احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ</div>
<div class="src ${part === 'all' || part === 'src' ? '' : 'hide'}">رواه الترمذي</div>
</div></body></html>`;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files', '--force-color-profile=srgb'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  fs.mkdirSync(OUT, { recursive: true });
  for (const part of PARTS.split(',')) {
    const hf = path.resolve(OUT, `_${KEY}_${part}.html`); fs.writeFileSync(hf, html(part));
    await p.goto('file:///' + hf.replace(/\\/g, '/'), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    const ok = await p.evaluate(() => [document.fonts.check('40px H'), document.fonts.check('40px S'), [...document.fonts].map(f => f.family + ':' + f.status).join(' ')]);
    console.log('fonts', ok.join(' | ')); fs.unlinkSync(hf);
    await new Promise(r => setTimeout(r, 150));
    const f = path.join(OUT, `${KEY}_${part}.png`); await p.screenshot({ path: f, omitBackground: true }); console.log('✓', f);
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
