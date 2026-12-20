const fs=require('node:fs'),path=require('node:path');
const pup=require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const dir=__dirname,root=path.resolve(dir,'../../../..');
const data=(file,mime)=>'data:'+mime+';base64,'+fs.readFileSync(file).toString('base64');
const font=(style)=>data(path.join(root,'Mama Food/01-إعلان-التوصيل/public/assets/fonts/Tajawal-'+style+'.ttf'),'font/ttf');
const logo=data(path.join(root,'Any Business/01-إعلان-سوشال/assets/logo_tile.png'),'image/png');
const shared='@font-face{font-family:T;src:url('+font('Bold')+');font-weight:700}@font-face{font-family:T;src:url('+font('Black')+');font-weight:900}*{box-sizing:border-box}body{margin:0;font-family:T,Arial,sans-serif}';
const stage='<!doctype html><meta charset="utf-8"><style>'+shared+
'main{width:1080px;height:1920px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 52% 41%,#153e38,#0b2828 49%,#081c21 83%);color:#f5fcf6}'+
'.brand{position:absolute;top:81px;left:76px;display:flex;align-items:center;gap:14px;font:700 28px Segoe UI,sans-serif}.brand img{width:48px;height:48px;border-radius:10px}'+
'.title{position:absolute;top:168px;left:46px;right:46px;font-size:87px;font-weight:900;text-align:center;direction:rtl;line-height:1.04}'+
'.chip{position:absolute;top:287px;left:50%;transform:translateX(-50%);border:1px solid #6ebda78c;background:#18463d;color:#c3f3e2;font:700 29px Segoe UI,sans-serif;border-radius:28px;padding:11px 25px}'+
'.phone{position:absolute;top:379px;left:243px;width:594px;height:993px;border-radius:47px;background:#061414;box-shadow:0 42px 67px #020d1080,0 0 65px #55c39e28;border:2px solid #517e71}'+
'.volume{position:absolute;top:542px;left:238px;width:5px;height:79px;background:#60867e;border-radius:4px}.lock{position:absolute;top:590px;right:237px;width:6px;height:100px;background:#60867e;border-radius:4px}'+
'.tag{position:absolute;top:1390px;left:50%;transform:translateX(-50%);color:#b6e4d5;font-size:25px;direction:rtl}.line{position:absolute;bottom:112px;left:83px;right:83px;border-top:1px solid #638d7e77}'+
'.foot{position:absolute;bottom:52px;text-align:center;left:20px;right:20px;font-size:25px;color:#b2d4c6;direction:rtl}</style>'+
'<main><div class="brand"><img src="'+logo+'">Any Business</div><div class="title">ردّ وتابع من مكان واحد</div><div class="chip">WhatsApp Business API</div><span class="phone"></span><span class="volume"></span><span class="lock"></span><div class="tag">تسجيل من واجهة التطبيق · شركة العرض</div><div class="line"></div><div class="foot">المحادثات والقوالب بعد ربط رقم واتساب للأعمال</div></main>';
const notes=[
 ['افتح واتساب','ادخل من الشريط السفلي','01'],
 ['تابع المحادثات','ردّ على الاستفسار مع فريقك','02'],
 ['استخدم القوالب المعتمدة','اختصر كتابة الردود المتكررة','03'],
 ['راجع الربط والاختبار','تأكّد إن الرقم جاهز لاستقبال الرسائل','04'],
];
function card([title,desc,id]){
 return '<!doctype html><meta charset="utf-8"><style>'+shared+
 'body{background:transparent}section{margin:15px;width:886px;height:252px;background:#f5fbf5;border:1px solid #c2e6d6;border-radius:37px;position:relative;color:#143830;padding:32px 33px;text-align:right;direction:rtl}'+
 'b{font-size:65px;font-weight:900;display:block;line-height:1.1;margin-top:12px}p{font-size:35px;color:#316254;margin:13px 0 0}'+
 'i{position:absolute;left:29px;top:78px;background:#d8f0e4;color:#17493d;border-radius:21px;font-size:33px;padding:14px 17px 6px;font-style:normal;direction:ltr}</style>'+
 '<section><b>'+title+'</b><p>'+desc+'</p></section>';
}
(async()=>{
 const b=await pup.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']});
 try{
  const p=await b.newPage();
  await p.setViewport({width:1080,height:1920,deviceScaleFactor:1});
  await p.setContent(stage,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:path.join(dir,'stage.png')});
  await p.setViewport({width:916,height:282,deviceScaleFactor:1});
  for(let i=0;i<notes.length;i++){
   await p.setContent(card(notes[i]),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
   await p.screenshot({path:path.join(dir,'note-'+i+'.png'),omitBackground:true});
  }
  console.log('Motion plates rendered');
 }finally{await b.close();}
})().catch(e=>{console.error(e.message);process.exitCode=1});

