// يفتح مساحة سوسو (وضع الدعم) من صفحة الشركات، ثم يضغط سلسلة نصوص داخل التطبيق
const puppeteer=require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.connect({browserURL:'http://127.0.0.1:9333',defaultViewport:null});const id=fs.readFileSync(__dirname+'/../work/hq/tab.txt','utf8').trim();let p;for(const t of b.targets())if(t.type()==='page'&&t._targetId===id)p=await t.page();
await p.setViewport({width:1920,height:1080,deviceScaleFactor:2});await p.bringToFront();
if(!process.argv.includes('--stay')){
await p.goto('https://main.d2j0gcz4dl8str.amplifyapp.com/app/owner/companies',{waitUntil:'domcontentloaded'});await sleep(3500);
console.log(await p.evaluate(()=>{const cards=[...document.querySelectorAll('button')].filter(e=>(e.innerText||'').includes('soso-ladies-salon'));const c=cards.sort((a,b)=>a.innerText.length-b.innerText.length)[0];if(!c)return 'no card';const btn=[...c.parentElement.querySelectorAll('button')].find(x=>/فتح مساحة العمل|Open workspace/.test(x.innerText));if(!btn)return 'no btn';btn.click();return 'ws';}));await sleep(4000);}
for(const step of process.argv.slice(2).filter(x=>x!=='--stay')){
 if(/^(اربط|نشر|حذف|خروج|تسجيل الخروج|حذف الحساب|انشر الآن)$/.test(step)){console.log('BLOCKED',step);break;}
 if(step.startsWith('shot:')){await p.screenshot({path:__dirname+'/../work/hq/'+step.slice(5)+'.png'});console.log('SHOT',step.slice(5));continue;}
 const r=await p.evaluate((txt)=>{const c=[...document.querySelectorAll('button,a,[role=button]')].filter(e=>{const t=(e.innerText||'').trim().replace(/^[^\u0600-\u06FFA-Za-z0-9]+/,'');return t.startsWith(txt)&&e.getBoundingClientRect().height>0;});if(!c.length)return 'none';const e=c.sort((a,b)=>a.innerText.length-b.innerText.length)[0];e.scrollIntoView({block:'center'});e.click();return 'clicked '+e.innerText.trim().slice(0,30).replace(/\s+/g,' ');},step);
 console.log(step,'->',r);await sleep(3200);}
console.log(p.url());b.disconnect();})();
