const fs=require('node:fs');
const pth=require('node:path');
const puppeteer=require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const shots=pth.join(__dirname,'screen');fs.mkdirSync(shots,{recursive:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const top=[
 ['dashboard','لوحة المعلومات','/app/'],['whatsapp','واتساب','/app/whatsapp'],
 ['email','البريد','/app/mail'],['orders','طلبات العملاء','/app/orders'],
 ['leads','جهات الاتصال والعملاء المحتملون','/app/customers'],['catalog','الخدمات والمنتجات','/app/catalog'],
 ['public','الصفحة العامة','/app/storefront'],['marketing','التسويق','/app/marketing'],
 ['accounts','الحسابات المربوطة','/app/accounts'],['comments','التعليقات','/app/comments'],
 ['ai','المساعد الذكي','/app/assistant'],['website','الموقع','/app/website'],
 ['attendance','الحضور','/app/attendance'],['requests','الطلبات','/app/requests'],
 ['hr','الموارد البشرية والرواتب','/app/hr'],['team','الفريق','/app/team'],
 ['roles','الأدوار والصلاحيات','/app/access'],['accounting','المحاسبة','/app/accounting'],['settings','الإعدادات','/app/settings'],
];
const extras={
 dashboard:[['dashboard-sales','مبيعات اليوم|اليوم:|مختصرات|الاختصارات'],['dashboard-tools','تصوير إيصال|إضافة إيصال|أضف مصروف|فاتورة جديدة|مصروف جديد'],['dashboard-lower','ابنِ موقعك|احمِ|رواتب|الحضور اليوم']],
 whatsapp:[['whatsapp-lower','ردود|المساعد|افتح الإعدادات']],
 marketing:[['marketing-create','استوديو المحتوى|طلبات الفيديو'],['marketing-grow','إعلانات Google ويوتيوب|إعلانات ميتا'],['marketing-measure','زوار الموقع|المجدولة والمنشورة']],
 website:[['website-map','الملف التجاري على Google']],
 accounting:[['accounting-buttons','قيد يومية|مصروف'],['accounting-books','الفواتير وعروض الأسعار|الدفاتر']],
};
(async()=>{const browser=await puppeteer.connect({browserURL:'http://127.0.0.1:9333',defaultViewport:null});try{
 const page=(await browser.pages()).find(p=>p.url().includes('amplifyapp.com'));if(!page)throw Error('The Any Business workspace is not open');
 await page.setViewport({width:1510,height:940,deviceScaleFactor:1});await page.bringToFront();
 const verified=await page.evaluate(()=>document.body.innerText.split('\n').some(line=>/وضع الدعم\s*[·-]\s*Any Business/.test(line)));
 if(!verified)throw Error('The media support workspace is not active');
 const nav=async(label,route)=>{
  const current=()=>new URL(page.url()).pathname;
  for(let i=0;i<3&&current()!==route;i++){
    const pressed=await page.evaluate(label=>{const tab=[...document.querySelectorAll('[role=tab]')].find(e=>e.getClientRects().length&&e.innerText.trim()===label);if(!tab)return false;tab.click();return true;},label);
    if(pressed&&await page.waitForFunction(route=>location.pathname===route,{timeout:4500},route).then(()=>true).catch(()=>false))break;
    const before=current();
    await page.evaluate(()=>[...document.querySelectorAll('button')].findLast(e=>e.getClientRects().length&&/^(رجوع|عودة|العودة|Back)$/.test((e.getAttribute('aria-label')||e.innerText).trim()))?.click());
    await pause(450);if(before===current()){await page.evaluate(()=>history.back());await pause(500);}
  }
  return current()===route;
 };
 const save=async(name,x=24,width=1190,height=758)=>{
  const css=await page.addStyleTag({content:'.record-private{visibility:hidden!important}'});
  await page.evaluate(()=>{
    const p=/mastaisshakh|[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}|\/api\/public\/bookings\/|\b[a-f0-9]{8}-[a-f0-9-]{27,}|\b\d{8,}\b/i;
    document.querySelectorAll('input,textarea,pre,code,body *').forEach(e=>{
      if(e.matches('input,textarea,pre,code')||(e.childElementCount===0&&p.test(e.innerText||'')))e.classList.add('record-private');
    });
  });
  try{await page.screenshot({path:pth.join(shots,name+'.jpg'),type:'jpeg',quality:92,clip:{x,y:58,width,height}});}
  finally{await css.evaluate(e=>e.remove());await page.evaluate(()=>document.querySelectorAll('.record-private').forEach(e=>e.classList.remove('record-private')));}
 };
 const center=async pattern=>page.evaluate(pattern=>{
  const r=new RegExp(pattern,'i');
  const found=[...document.querySelectorAll('body *')].filter(e=>{
   if(e.childElementCount!==0||!e.getClientRects().length||e.closest('[aria-hidden=true]'))return false;
   const b=e.getBoundingClientRect();return b.left>=30&&b.right<1215&&r.test(e.innerText?.trim()||'')&&e.innerText?.length<70;
  }).at(-1);
  if(!found)return false; found.scrollIntoView({block:'center',behavior:'instant'});return true;
 },pattern);
 for(const [key,label,route] of top){
  if(!await nav(label,route)){console.log('Skipped',key);continue;}
  await pause(key==='dashboard'?1350:900);
  await page.evaluate(()=>{for(const e of document.querySelectorAll('div')){const r=e.getBoundingClientRect();if(e.scrollTop>0&&r.width>720&&r.left<150&&r.top<130){e.scrollTop=0;}}});
  await pause(380);
  await save(key);console.log('Captured',key);
  for(const [name,pattern] of extras[key]||[]){
   if(await center(pattern)){await pause(500);await save(name);console.log('Captured',name);}
  }
 }
}finally{await browser.disconnect();}})().catch(e=>{console.error(e.message);process.exitCode=1});
