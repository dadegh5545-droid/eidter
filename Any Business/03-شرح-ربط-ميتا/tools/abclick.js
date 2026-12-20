// يضغط زر/رابط في Any Business يبدأ نصه بنص معيّن (DOM click)، ممنوع: اربط/نشر/حذف/خروج
const puppeteer=require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');const fs=require('fs');
(async()=>{const b=await puppeteer.connect({browserURL:'http://127.0.0.1:9333',defaultViewport:null});const id=fs.readFileSync(__dirname+'/../work/hq/tab.txt','utf8').trim();let p;for(const t of b.targets())if(t.type()==='page'&&t._targetId===id)p=await t.page();
await p.setViewport({width:1920,height:1080,deviceScaleFactor:2});
const txt=process.argv[2];
if(/^(اربط|نشر|انشر الآن|حذف|خروج|تسجيل الخروج|حذف الحساب)$/.test(txt)){console.log('BLOCKED');process.exit(0);}
const r=await p.evaluate((txt)=>{const c=[...document.querySelectorAll('button,a,[role=button]')].filter(e=>(e.innerText||'').trim().replace(/^\W+/,'').startsWith(txt));if(!c.length)return 'none';const e=c.sort((a,b)=>a.innerText.length-b.innerText.length)[0];e.scrollIntoView({block:'center'});e.click();return 'clicked '+e.innerText.trim().slice(0,40);},txt);
console.log(r);await new Promise(r=>setTimeout(r,3500));console.log(p.url());b.disconnect();})();
