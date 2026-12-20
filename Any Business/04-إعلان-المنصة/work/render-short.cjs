const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');

const work = __dirname;
const root = path.resolve(work, '../../..');
const scenes = JSON.parse(fs.readFileSync(path.join(work,'short-revision.json'),'utf8').replace(/^\ufeff/,''));
const frames = path.join(work,'short-cards');
const get = (location, mime) => 'data:'+mime+';base64,'+fs.readFileSync(location).toString('base64');
const font = (weight) => get(path.join(root,'Mama Food/01-إعلان-التوصيل/public/assets/fonts/Tajawal-'+weight+'.ttf'),'font/ttf');
const logo = get(path.join(root,'Any Business/01-إعلان-سوشال/assets/logo_tile.png'),'image/png');
const photo = get(path.join(work,'salon-hero.png'),'image/png');
const capture = asset => get(path.join(work,'captures',asset+'.jpg'),'image/jpeg');
const esc = value => String(value).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

const css = [
  '@font-face{font-family:Tajawal;src:url('+font('Bold')+');font-weight:700}',
  '@font-face{font-family:Tajawal;src:url('+font('Black')+');font-weight:900}',
  '*{box-sizing:border-box}body{margin:0;font:700 34px Tajawal,Arial,sans-serif;color:#1e3831;direction:rtl}',
  'main{width:1920px;height:1080px;position:relative;overflow:hidden;background:#f8f8f1}',
  'header{position:absolute;left:93px;top:65px;display:flex;direction:ltr;align-items:center;gap:14px;font:700 29px Segoe UI,sans-serif;letter-spacing:-.4px}header img{width:55px;height:55px;border-radius:12px}',
  'h1{font-size:101px;font-weight:900;line-height:1.08;letter-spacing:-1px;margin:0}.note{color:#456b60;font-size:42px;margin:23px 0 0;line-height:1.22}',
  '.hero-photo{position:absolute;left:87px;top:164px;height:748px;width:834px;border-radius:31px;object-fit:cover;object-position:74% 49%}',
  '.hero-copy{position:absolute;right:108px;top:263px;width:805px}.hero-copy h1{font-size:124px}',
  '.hero-copy .note{font-size:53px;margin-top:20px}',
  '.chips{display:flex;align-items:center;gap:11px;margin-top:43px;flex-wrap:wrap}.chip{background:white;border:1px solid #e1e8dc;color:#33574e;border-radius:12px;padding:10px 14px 4px;font-size:30px;white-space:nowrap}',
  '.summary{position:absolute;top:172px;right:99px;left:99px}.summary h1{font-size:83px}.grid{display:grid;gap:18px;grid-template-columns:repeat(4,1fr);margin-top:75px}',
  '.tile{min-height:339px;padding:34px 29px 17px;background:white;border:1px solid #e4e7dc;border-radius:24px}.tile b{display:block;font-size:47px;margin:39px 0 13px;white-space:nowrap}.tile p{font-size:34px;line-height:1.2;color:#456b60;margin:0}.mark{width:13px;height:64px;border-radius:12px;display:block}',
  '.feature{position:absolute;right:103px;top:286px;width:630px}.feature h1{font-size:87px}.feature .note{font-size:41px}.pill{display:inline-block;background:#e7eee5;border-radius:11px;font-size:28px;padding:9px 14px 3px;color:#456356;margin-top:25px}',
  '.app{position:absolute;left:87px;top:180px;width:1010px;height:695px;box-shadow:0 20px 60px #263e3017;background:white;border:1px solid #d9e4d8;border-radius:24px;overflow:hidden}',
  '.app small{display:block;height:47px;border-bottom:1px solid #e3e8de;padding:9px 20px 4px;font-size:21px;color:#527163}.app img{display:block;width:100%;height:calc(100% - 47px);object-fit:contain;object-position:center top}',
  '.light-panel{position:absolute;left:87px;top:191px;width:1010px;height:646px;background:#edf1e9;border-radius:28px;padding:65px 60px}',
  '.search-box{height:99px;background:white;border:1px solid #dfe6dd;border-radius:55px;display:flex;align-items:center;padding:6px 33px 0;font-size:43px;gap:22px}',
  '.search-box i{width:23px;height:23px;border:4px solid #4d6e61;border-radius:100%;display:inline-block;position:relative;margin-bottom:7px}.search-box i:after{content:"";position:absolute;top:14px;left:-10px;width:14px;height:4px;background:#4d6e61;transform:rotate(45deg)}',
  '.ad-box{background:white;border-radius:19px;padding:23px 33px 22px;margin-top:26px}.ad-box b{display:block;font-size:41px;margin-top:6px}.ad-box span{font-size:24px;color:#536b5d}',
  '.chat{position:absolute;left:105px;top:165px;width:872px;height:714px;border:1px solid #e0e8d9;background:#e7f0e4;border-radius:31px;padding:49px}.chat>strong{font-size:42px;display:block;margin-bottom:36px}',
  '.bubble{background:white;border-radius:22px;padding:24px 27px 12px;font-size:42px}.bubble+div{background:#cbebd5;margin:23px 104px 0 0}.flow{position:absolute;left:97px;top:237px;width:930px;display:grid;gap:20px}.flow span{display:block;border:1px solid #e0e7dc;background:white;font-size:44px;border-radius:22px;padding:24px 38px 10px}.flow span:last-child{background:#dbece2}',
  '.closing{position:absolute;top:310px;right:110px;left:110px;text-align:center}.closing h1{font-size:113px}.closing .note{display:inline-block;background:#114d3e;color:white;font-size:40px;padding:15px 33px 6px;border-radius:13px;margin-top:34px}',
  'footer{position:absolute;bottom:54px;left:92px;right:92px;height:4px;border-radius:8px;background:#e0e9dd;overflow:hidden;direction:rtl}footer div{height:100%;background:#4c8b72;border-radius:8px}',
  '.credit{position:absolute;bottom:80px;left:97px;font:16px Segoe UI;color:#627d6f}',
].join('\n');

const platforms = [['إنستغرام','اعرض خدماتك بالصور والريلز','#aa456d'],['فيسبوك','انشر عروضك وروّج لمنشوراتك','#426bc1'],['تيك توك','عرّف الناس بشغلك بفيديو قصير','#273b35'],['Google Ads','اظهر وقت ما يبحث العميل عن خدمتك','#b07c2b']];
const app = asset => '<div class="app"><small>واجهة Any Business · شركة العرض</small><img src="'+capture(asset)+'"></div>';
const feature = (scene, label) => '<div class="feature"><h1>'+esc(scene.title)+'</h1><div class="note">'+esc(scene.note)+'</div>'+(label?'<span class="pill">'+esc(label)+'</span>':'')+'</div>';
function html(scene,index) {
  let view='';
  switch(scene.type){
    case 'hero':
      view='<img class="hero-photo" src="'+photo+'"><div class="hero-copy"><h1>'+esc(scene.title)+'</h1><div class="note">'+esc(scene.note)+'</div><div class="chips">'+platforms.map(([name])=>'<span class="chip">'+esc(name)+'</span>').join('')+'</div></div>';
      break;
    case 'channels':
      view='<section class="summary"><h1>'+esc(scene.title)+'</h1><div class="grid">'+platforms.map(([name,benefit,color])=>'<div class="tile"><i class="mark" style="background:'+color+'"></i><b>'+esc(name)+'</b><p>'+esc(benefit)+'</p></div>').join('')+'</div></section>';
      break;
    case 'meta':
      view=app(scene.asset)+feature(scene,'الإعلان بعد ربط ميتا');
      break;
    case 'screen':
      view=app(scene.asset)+feature(scene);
      break;
    case 'search':
      view='<div class="light-panel"><div class="search-box"><i></i>صالون قريب مني</div><div class="ad-box"><span>بحث Google</span><b>يظهر إعلان نشاطك عند البحث</b></div><div class="ad-box"><span>خرائط Google</span><b>يعرف العميل مكانك وطريقة التواصل</b></div></div>'+feature(scene,'مثال توضيحي');
      break;
    case 'message':
      view='<div class="chat"><strong>واتساب الأعمال</strong><div class="bubble">عندكم موعد الخميس؟</div><div class="bubble">إيه، أي وقت يناسبك؟</div></div>'+feature(scene,'محادثة توضيحية');
      break;
    case 'flow':
      view='<div class="flow"><span>القناة اللي اكتشفك فيها</span><span>الاستفسار اللي وصل لفريقك</span><span>المتابعة في جهات الاتصال</span></div>'+feature(scene);
      break;
    case 'close':
      view='<div class="closing"><h1>'+esc(scene.title)+'</h1><div class="note">'+esc(scene.note)+'</div></div><span class="credit">Music: Inspiring Corporate · Soundrider/Dope · CC BY 3.0</span>';
      break;
  }
  return '<!doctype html><html lang="ar"><meta charset="utf-8"><style>'+css+'</style><main><header><img src="'+logo+'">Any Business</header>'+view+'<footer><div style="width:'+((index+1)*100/scenes.length)+'%"></div></footer></main>';
}
(async()=>{
  fs.mkdirSync(frames,{recursive:true});
  const browser=await puppeteer.connect({browserURL:'http://127.0.0.1:9333',defaultViewport:{width:1920,height:1080}});
  let page;
  try{
    page=await browser.newPage();
    await page.setViewport({width:1920,height:1080,deviceScaleFactor:1});
    for(const [index,scene] of scenes.entries()){
      await page.setContent(html(scene,index),{waitUntil:'load'});
      await page.evaluate(()=>document.fonts.ready);
      const name=String(index).padStart(2,'0')+'.jpg';
      await page.screenshot({path:path.join(frames,name),type:'jpeg',quality:95,captureBeyondViewport:false});
      console.log(name,scene.type);
    }
  }finally{if(page)await page.close();await browser.disconnect();}
})().catch(error=>{console.error(error.message);process.exitCode=1});
