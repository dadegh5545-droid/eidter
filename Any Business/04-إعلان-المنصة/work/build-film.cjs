const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');

const work = __dirname;
const root = path.resolve(work, '../../..');
const frames = path.join(work, 'cards');
const live = path.join(work, 'captures');
const scenes = JSON.parse(fs.readFileSync(path.join(work, 'film-scenes.json'), 'utf8').replace(/^\ufeff/, ''));
const readAsset = (file, type) => fs.existsSync(file) ? 'data:'+type+';base64,'+fs.readFileSync(file).toString('base64') : '';
const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
const font = weight => readAsset(path.join(root,'Mama Food/01-إعلان-التوصيل/public/assets/fonts/Tajawal-'+weight+'.ttf'),'font/ttf');
const logo = readAsset(path.join(root,'Any Business/01-إعلان-سوشال/assets/logo_tile.png'),'image/png');
const hero = readAsset(path.join(work,'salon-hero.png'),'image/png');
const css = [
  '@font-face{font-family:Tajawal;src:url('+font('Bold')+');font-weight:700}',
  '@font-face{font-family:Tajawal;src:url('+font('Black')+');font-weight:900}',
  '*{box-sizing:border-box} body{margin:0;background:#071e21;color:#eff8f1;font-family:Tajawal,"Segoe UI",sans-serif}',
  '.stage{width:1920px;height:1080px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 21% 44%,#16484b,#0b2e33 51%,#071e21 85%)}',
  '.grid{position:absolute;inset:0;background:linear-gradient(#89b4ae15 1px,transparent 1px),linear-gradient(90deg,#89b4ae15 1px,transparent 1px);background-size:104px 104px;opacity:.32;mask-image:linear-gradient(90deg,#000,transparent 75%)}',
  '.photo{position:absolute;inset:0;background-size:cover;background-position:center 51%}',
  '.shade{position:absolute;inset:0;background:linear-gradient(90deg,#041a1de8 0%,#061b1de0 19%,#0a1d1c84 45%,#041a1d12 74%),linear-gradient(0deg,#06191ce3 0%,transparent 37%)}',
  'header{position:absolute;left:104px;right:104px;top:64px;height:57px;display:flex;justify-content:space-between;align-items:center;z-index:3}',
  '.brand{display:flex;gap:17px;align-items:center;color:white;font-family:"Segoe UI",sans-serif;font-size:28px;font-weight:700;letter-spacing:-.6px}.brand img{width:54px;height:54px;border-radius:13px;object-fit:contain;background:white}',
  '.hero .chapter,.message .chapter{background:#06252bd9;border-radius:4px;padding-left:15px}.chapter{font-size:27px;color:#c1e9d9;border-right:3px solid #71ecc1;padding:7px 18px 1px;direction:rtl}',
  'h1{font-size:69px;line-height:1.07;font-weight:900;margin:0;letter-spacing:-.2px}.copy{direction:rtl;position:absolute;width:538px;right:105px;top:230px;text-align:right}',
  '.copy .line{height:5px;width:81px;background:#89eccc;margin:29px 0 32px auto;border-radius:5px}',
  '.points{display:grid;gap:18px}.point{padding:10px 15px 4px 0;border-right:2px solid #63b999;color:#cde7db;font-size:31px;line-height:1.18}',
  '.window{position:absolute;left:104px;top:186px;width:1080px;height:670px;background:#edf5f1;overflow:hidden;border-radius:25px;box-shadow:0 33px 64px #041315b0;border:1px solid #c7e1d57d}',
  '.window-bar{height:41px;background:#0c292d;display:flex;align-items:center;padding:0 19px;gap:9px;color:#cce3db;font-size:17px;direction:ltr}.dot{border-radius:50%;width:8px;height:8px;background:#70ad9b}.window-bar span:last-child{margin-left:auto;direction:rtl}.window img{width:100%;height:calc(100% - 41px);object-fit:contain;object-position:center top}',
  '.cards{position:absolute;top:365px;left:105px;right:105px;display:flex;direction:rtl;gap:28px}.card{flex:1;color:#e9f7ed;border:1px solid #70bcaa55;background:linear-gradient(150deg,#1e4a4d,#123337);padding:41px 34px 27px;border-radius:26px;min-height:245px}.card strong{display:block;font-size:48px;margin:18px 0 19px}.card span{display:block;font-size:32px;color:#bfe3d5;line-height:1.2}.accent{display:block;width:60px;height:5px;background:#89eccc;border-radius:6px}',
  '.center-title{position:absolute;left:105px;right:105px;top:208px;font-size:75px;text-align:right;direction:rtl}',
  '.hero-copy{position:absolute;left:105px;top:289px;width:718px;direction:rtl;text-align:right}.hero-copy h1{font-size:103px;line-height:1.1}.hero-copy .accent{margin:0 0 25px auto}',
  '.phone{position:absolute;left:194px;top:175px;width:610px;height:680px;background:#e8f4e9;border-radius:55px;border:12px solid #12292b;box-shadow:0 24px 56px #021b21aa;color:#13343b;padding:34px 26px;direction:rtl}.phone b{display:block;border-bottom:2px solid #cbded4;font-size:32px;padding:12px 7px 20px}.bubble{border-radius:21px;background:white;margin:34px 0;padding:19px 22px 15px;font-size:37px}.bubble:nth-of-type(even){background:#cbefdb;margin-right:55px}.bubble small{display:block;font-size:23px;color:#365d57}',
  '.message .copy{width:815px;top:316px}.message .copy h1{font-size:91px}',
  '.close .copy{width:1250px;right:235px;top:265px}.close .copy h1{font-size:115px}.close .points{display:flex;justify-content:flex-start;gap:40px}.close .point{font-size:34px;padding-right:22px}',
  '.caption{position:absolute;left:105px;right:105px;bottom:75px;border-top:1px solid #a5cfb889;background:#081d22ca;padding:18px 28px 9px;border-radius:0 0 15px 15px;min-height:73px;direction:rtl;font-size:35px;line-height:1.28;text-align:center}',
  '.progress{position:absolute;left:105px;right:105px;bottom:44px;display:flex;gap:7px}.progress span{height:3px;flex:1;background:#78a79a44}.progress .seen{background:#9cdac59c}.progress .current{background:#9efbce}',
  '.tag{display:inline-block;direction:rtl;background:#d0f4df;color:#0d3033;padding:9px 16px 4px;font-size:24px;border-radius:8px;margin-top:26px}',
].join('\n');

function content(scene,index) {
  const photo = (scene.mode === 'hero' || scene.mode === 'message') && hero ? '<div class="photo" style="background-image:url('+hero+')"></div><div class="shade"></div>' : '';
  const asset = scene.asset ? readAsset(path.join(live, scene.asset+'.jpg'),'image/jpeg') : '';
  const points = (scene.items || []).map(item=>'<div class="point">'+esc(item)+'</div>').join('');
  const copy = '<div class="copy"><h1>'+esc(scene.title)+'</h1><div class="line"></div><div class="points">'+points+'</div></div>';
  let visual = '';
  if(scene.mode==='hero') visual='<div class="hero-copy"><div class="accent"></div><h1>'+esc(scene.title)+'</h1><span class="tag">مشهد توضيحي</span></div>';
  if(scene.mode==='screen' && asset) visual='<div class="window"><div class="window-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span>واجهة التطبيق · شركة العرض</span></div><img src="'+asset+'"></div>'+copy;
  if(scene.mode==='screen' && !asset) {
    visual='<h1 class="center-title">'+esc(scene.title)+'</h1><div class="cards">'+(scene.items||[]).map(item=>'<div class="card"><i class="accent"></i><strong style="font-size:39px">'+esc(item)+'</strong></div>').join('')+'</div>';
  }
  if(scene.mode==='discovery') visual='<h1 class="center-title">'+esc(scene.title)+'</h1><div class="cards">'+scene.items.map(([label,detail])=>'<div class="card"><i class="accent"></i><strong>'+esc(label)+'</strong><span>'+esc(detail)+'</span></div>').join('')+'</div>';
  if(scene.mode==='message') visual='<div class="phone"><b>محادثة واتساب</b>'+scene.items.map(([label,message])=>'<div class="bubble"><small>'+esc(label)+'</small>'+esc(message)+'</div>').join('')+'<span class="tag">مثال توضيحي</span></div><div class="copy"><h1>'+esc(scene.title)+'</h1></div>';
  if(scene.mode==='close') visual=copy;
  const musicCredit=scene.mode==="close" ? '<div style="position:absolute;left:105px;bottom:124px;font:16px Segoe UI;color:#94b9b3">Music: Inspiring Corporate · Soundrider/Dope · CC BY 3.0</div>' : ""; const progress=scenes.map((_,i)=>'<span class="'+(i===index?'current':i<index?'seen':'')+'"></span>').join('');
  return '<!doctype html><html lang="ar"><meta charset="utf-8"><style>'+css+'</style><main class="stage '+esc(scene.mode)+'"><div class="grid"></div>'+photo+'<header><div class="brand">'+(logo?'<img src="'+logo+'">':'')+'Any Business</div><div class="chapter">'+esc(scene.part)+'</div></header>'+visual+musicCredit+'<div class="caption">'+esc(scene.caption)+'</div><div class="progress">'+progress+'</div></main></html>';
}

(async()=>{
  fs.mkdirSync(frames,{recursive:true});
  const browser=await puppeteer.connect({browserURL:'http://127.0.0.1:9333',defaultViewport:{width:1920,height:1080}});
  let page;
  try{
    page=await browser.newPage();
    await page.setViewport({width:1920,height:1080,deviceScaleFactor:1});
    for(const [index,scene] of scenes.entries()){
      if(process.argv[2]!==undefined&&index!==Number(process.argv[2]))continue;
      await page.setContent(content(scene,index),{waitUntil:'load'});
      await page.evaluate(()=>document.fonts.ready);
      const filename=String(index).padStart(2,'0')+'.jpg';
      await page.screenshot({path:path.join(frames,filename),type:'jpeg',quality:93,captureBeyondViewport:false});
      process.stdout.write(filename+' '+scene.mode+' '+(scene.asset&&fs.existsSync(path.join(live,scene.asset+'.jpg'))?'capture':'')+'\n');
    }
  }finally{if(page)await page.close();await browser.disconnect();}
})().catch(error=>{console.error(error.message);process.exitCode=1});

