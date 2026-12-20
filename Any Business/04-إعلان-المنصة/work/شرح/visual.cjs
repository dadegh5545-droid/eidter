const fs=require('node:fs');
const path=require('node:path');
const pup=require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const dir=__dirname;
const root=path.resolve(dir,'../../../..');
const jobs=JSON.parse(fs.readFileSync(path.join(dir,process.env.AB_TUTORIAL_JOBS||'jobs.json'),'utf8'));
const load=(name,mime)=>'data:'+mime+';base64,'+fs.readFileSync(name).toString('base64');
const font=weight=>load(path.join(root,'Mama Food/01-إعلان-التوصيل/public/assets/fonts/Tajawal-'+weight+'.ttf'),'font/ttf');
const logo=load(path.join(root,'Any Business/01-إعلان-سوشال/assets/logo_tile.png'),'image/png');
const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const fallback={'dashboard-sales':'dashboard','dashboard-tools':'dashboard','dashboard-lower':'dashboard','whatsapp-lower':'whatsapp','campaigns':'email',
'order-new':'orders','catalog-new':'catalog','marketing-create':'marketing','marketing-grow':'marketing','marketing-measure':'results',
'schedule':'publish','website-map':'maps','attendance-reports':'attendance','requests-new':'requests',
'instagram':'accounts','facebook':'accounts','google-ads':'google','accounting-buttons':'accounting','accounting-books':'accounting','accounting-reports':'accounting'};
const resolve=(name)=>{
 const files=[path.join(dir,'screen',name+'.jpg'),path.join(dir,'..','captures',name+'.jpg')];
 if(fallback[name]) files.push(path.join(dir,'screen',fallback[name]+'.jpg'),path.join(dir,'..','captures',fallback[name]+'.jpg'));
 return files.find(f=>fs.existsSync(f));
};
const css=[
 '@font-face{font-family:Tajawal;src:url('+font('Bold')+');font-weight:700}',
 '@font-face{font-family:Tajawal;src:url('+font('Black')+');font-weight:900}',
 '*{box-sizing:border-box}body{margin:0;background:#f4f7f3;color:#193630;font-family:Tajawal,Arial,sans-serif}',
 'main{width:1920px;height:1080px;overflow:hidden;position:relative;background:#f4f7f3}',
 'header{position:absolute;top:48px;left:64px;right:64px;height:64px;display:flex;align-items:center;justify-content:space-between}',
 '.brand{display:flex;gap:16px;align-items:center;font:700 28px Segoe UI,sans-serif}.brand img{width:52px;height:52px;border-radius:11px}',
 '.module{direction:rtl;color:#536e63;font-size:30px;border-right:3px solid #43866e;padding:6px 15px 0}',
 '.app{position:absolute;left:62px;top:160px;width:1170px;height:790px;border:1px solid #dae5dc;overflow:hidden;border-radius:25px;background:white;box-shadow:0 12px 32px #14372a0d}',
 '.app small{height:45px;display:block;direction:rtl;text-align:right;padding:8px 18px 0;color:#49675a;font-size:22px;border-bottom:1px solid #e6eee8}',
 '.app img{display:block;width:100%;height:calc(100% - 45px);object-fit:contain;object-position:center top}',
 '.copy{direction:rtl;position:absolute;right:64px;top:196px;width:555px;text-align:right}',
 'h1{font-size:74px;line-height:1.09;margin:0 0 23px;font-weight:900;letter-spacing:-.4px}',
 '.explain{margin-top:20px;background:white;border:1px solid #dde8df;border-radius:19px;padding:21px 23px 16px}.explain strong{display:block;color:#527064;font-size:25px;line-height:1.1;margin-bottom:7px}.explain span{display:block;color:#173a30;font-size:39px;line-height:1.15}',
 '.outcome{background:#e5f0e7;border-color:#e3eee4}',
 'footer{position:absolute;left:64px;right:64px;bottom:55px;background:#e2ece2;border-radius:10px;height:5px;direction:rtl}footer i{display:block;height:100%;background:#4e987d;border-radius:10px}',
 '.example{position:absolute;left:62px;top:160px;width:1170px;height:790px;border-radius:25px;background:#e5f0e7;display:grid;align-content:center;padding:75px;gap:25px;direction:rtl}',
 '.example b{font-size:68px}.example span{font-size:42px;color:#41685a}.example em{font-style:normal;font-size:25px;color:#4b6d60}',
].join('\n');
function html(job,scene,i){
 const asset=resolve(scene.asset);
 const visual=asset?'<div class="app"><small>واجهة Any Business · مساحة العرض</small><img src="'+load(asset,'image/jpeg')+'"></div>':
   '<div class="example"><em>مسار توضيحي</em><b>'+escape(scene.title)+'</b><span>'+escape(scene.step)+'</span></div>';
 if(!asset)console.log('Diagram for '+scene.asset);
 return '<!doctype html><html lang="ar"><meta charset="utf-8"><style>'+css+'</style><main><header><div class="brand"><img src="'+logo+'">Any Business</div><div class="module">'+escape(job.title)+'</div></header>'+visual+
   '<div class="copy"><h1>'+escape(scene.title)+'</h1><div class="explain"><strong>كيف تستخدمه</strong><span>'+escape(scene.step)+'</span></div><div class="explain outcome"><strong>كيف يفيدك</strong><span>'+escape(scene.benefit)+'</span></div></div><footer><i style="width:'+((i+1)*100/job.scenes.length)+'%"></i></footer></main></html>';
}
(async()=>{
 const output=path.join(dir,'frames');fs.mkdirSync(output,{recursive:true});
 const headless=process.env.AB_TUTORIAL_HEADLESS==='1';
 const browser=headless
  ? await pup.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-gpu'],defaultViewport:{width:1920,height:1080}})
  : await pup.connect({browserURL:'http://127.0.0.1:9333',defaultViewport:{width:1920,height:1080}});
 let page,count=0;
 try{
  page=await browser.newPage();await page.setViewport({width:1920,height:1080,deviceScaleFactor:1});
  for(const job of jobs){
   if(process.argv[2]&&process.argv[2]!==job.code)continue;
   for(const [i,scene] of job.scenes.entries()){
    await page.setContent(html(job,scene,i),{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:path.join(output,scene.frame+'.jpg'),type:'jpeg',quality:93,captureBeyondViewport:false});count++;
   }
   console.log('Rendered',job.code,job.scenes.length);
  }
 }finally{if(page)await page.close();if(headless)await browser.close();else await browser.disconnect();}
 console.log('Cards',count);
})().catch(e=>{console.error(e.message);process.exitCode=1});


