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
 const click=async pattern=>page.evaluate(pattern=>{
  const r=new RegExp(pattern);
  const matches=[...document.querySelectorAll('button,[role=tab],[role=button],a')].filter(e=>{
   if(!e.getClientRects().length||e.closest('[aria-hidden=true]'))return false;
   return r.test((e.getAttribute('aria-label')||e.innerText).trim().split('\n')[0]);
  });
  const e=matches.at(-1);if(!e)return false;e.click();return true;
 },pattern);
 const location=()=>new URL(page.url()).pathname;
 if(await nav('لوحة المعلومات','/app/')){
  await pause(750);await save('dashboard-open',3,1502,785);
  const words=await page.evaluate(()=>document.body.innerText.split('\n').map(x=>x.trim()).filter(s=>/المبيعات|الطلبات اليوم|الدفع|اليوم|قيد/.test(s)&&s.length<62&&!/@/.test(s)).slice(0,25));
  console.log('Dashboard selectors',JSON.stringify(words));
  if(await center('^المبيعات حتى الآن$|^الطلبات اليوم$|^في الانتظار$|^مبيعات اليوم$|^الطلبات المفتوحة$|^مبيعاتك$|^المبيعات اليوم$|^قيد التنفيذ$')){
    await pause(350);await save('dashboard-sales');console.log('Captured dashboard-sales');
  }
 }
 const work=[
  ['طلبات العملاء','/app/orders','^طلب جديد$','order-new','/app/orders/new'],
  ['الخدمات والمنتجات','/app/catalog','^إضافة خدمة أو منتج$|^أضف خدمة أو منتج$','catalog-new','/app/catalog/new'],
  ['التسويق','/app/marketing','^المجدولة والمنشورة[.]','schedule','/app/marketing/schedule'],
  ['التسويق','/app/marketing','^حملات البريد[.]','campaigns','/app/marketing/email'],
  ['الحضور','/app/attendance','^التقارير$','attendance-reports','/app/attendance/'],
  ['الطلبات','/app/requests','^طلب جديد$','requests-new','/app/requests/new'],
  ['الأدوار والصلاحيات','/app/access','^دور جديد$','role-new','/app/access/roles/new'],
  ['المحاسبة','/app/accounting','^التقارير$','accounting-reports','/app/accounting/reports'],
 ];
 for(const [label,base,button,key,to] of work){
  if(!await nav(label,base)){console.log('Missing entry',key);continue;}
  await pause(650);
  if(!await click(button)){console.log('Missing button',key);continue;}
  const ready=await page.waitForFunction(to=>location.pathname.startsWith(to),{timeout:5500},to).then(()=>true).catch(()=>false);
  if(!ready){console.log('Different route',key,location());continue;}
  await pause(1000);
  await save(key,150,1200,762);console.log('Captured',key);
 }
}finally{await browser.disconnect();}})().catch(e=>{console.error(e.message);process.exitCode=1});

