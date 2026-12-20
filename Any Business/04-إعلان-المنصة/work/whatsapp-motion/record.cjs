const fs=require('node:fs');const path=require('node:path');
const pup=require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const store=path.join(__dirname,'stream');fs.mkdirSync(store,{recursive:true});
(async()=>{
 const b=await pup.connect({browserURL:'http://127.0.0.1:9333',defaultViewport:null});
 let client, page, active=false;
 try{
  page=(await b.pages()).find(t=>t.url().includes('amplifyapp.com/app'));
  if(!page)throw new Error('Any Business application is closed');
  await page.setViewport({width:450,height:802,deviceScaleFactor:2});
  await page.bringToFront();
  const valid=await page.evaluate(()=>document.body.innerText.split('\n').some(s=>/وضع الدعم.*Any Business/.test(s)));
  if(!valid)throw new Error('The Any Business media workspace is not open');
  await page.evaluate(()=>{
   const style=document.createElement('style');style.id='motion-capture-mask';
   style.textContent='.motion-private,input,textarea,pre,code{visibility:hidden!important}@keyframes pulseRecord{0%{transform:translate(-50%,-50%) scale(.52);opacity:1}60%{opacity:.67}100%{transform:translate(-50%,-50%) scale(1.65);opacity:0}}';
   document.head.appendChild(style);
   const mask=()=>{
    for(const e of document.querySelectorAll('body *')){
     if(e.childElementCount!==0||e.classList.contains('motion-private'))continue;
     if(/mastaisshakh|[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}|\/api\/public\/bookings\/|\b[a-f0-9]{8}-[a-f0-9-]{27,}|\b\d{8,}\b/i.test(e.innerText||''))e.classList.add('motion-private');
    }
   };
   mask();window.captureMask=new MutationObserver(mask);window.captureMask.observe(document.body,{childList:true,subtree:true,characterData:true});
  });
  async function locate(name, bottom=false){
   return page.evaluate(([name,bottom])=>{
    const candidates=[...document.querySelectorAll('button,[role=tab],[role=button],a')].filter(e=>{
     const label=(e.getAttribute('aria-label')||e.innerText).trim().split('\n')[0];
     const box=e.getBoundingClientRect();return label===name&&box.width>8&&box.height>8&&(!bottom||box.y>660);
    });
    const visible=candidates.filter(e=>{
     const r=e.getBoundingClientRect(),x=Math.max(2,Math.min(innerWidth-2,r.x+r.width/2)),y=r.y+r.height/2;
     return y>=0&&y<innerHeight&&e.contains(document.elementFromPoint(x,y));
    });
    if(visible.length){
     const r=visible.at(-1).getBoundingClientRect();
     return [Math.max(4,Math.min(innerWidth-4,r.x+r.width/2)),r.y+r.height/2];
    }
    const candidate=candidates.at(-1);
    if(candidate)candidate.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});
    return null;
   },[name,bottom]);
  }
  async function tap(name,bottom=false,mark=true){
   let xy=await locate(name,bottom);
   if(!xy){await sleep(510);xy=await locate(name,bottom);}
   if(!xy)throw new Error('Visible control not found: '+name);
   if(mark)await page.evaluate(([x,y])=>{
    const ring=document.createElement('div');
    Object.assign(ring.style,{position:'fixed',left:x+'px',top:y+'px',width:'44px',height:'44px',
      borderRadius:'50%',border:'3px solid #10b981',boxShadow:'0 0 0 5px #d9fbee',
      background:'#56e9b743',pointerEvents:'none',zIndex:2147483647,animation:'pulseRecord .64s ease-out forwards'});
    document.body.appendChild(ring);setTimeout(()=>ring.remove(),680);
   },xy);
   await page.mouse.click(...xy);
  }
  if(new URL(page.url()).pathname!=='/app/'){
   await tap('اللوحة',true,false);
   await page.waitForFunction(()=>location.pathname==='/app/',{timeout:7500});
  }
  await sleep(650);
  client=await page.createCDPSession();
  const frames=[],marks=[];
  let origin=performance.now();
  client.on('Page.screencastFrame',event=>{
    client.send('Page.screencastFrameAck',{sessionId:event.sessionId}).catch(()=>{});
    frames.push({at:(performance.now()-origin)/1000,data:event.data});
  });
  await client.send('Page.startScreencast',{format:'jpeg',quality:89,maxWidth:900,maxHeight:1604,everyNthFrame:1});
  active=true;origin=performance.now();
  const at=async seconds=>{const remain=seconds*1000-(performance.now()-origin);if(remain>0)await sleep(remain);};
  const seen=(label)=>marks.push({label,at:(performance.now()-origin)/1000});
  await at(1.47);await tap('واتساب',true);seen('whatsapp');
  await page.waitForFunction(()=>location.pathname==='/app/whatsapp',{timeout:7500});
  await at(4.15);await tap('المحادثات');seen('chats');
  await at(9.30);await tap('القوالب');seen('templates');
  await at(15.10);await tap('الإعدادات');seen('settings');
  await at(18.25);
  await page.mouse.move(223,564);
  await page.mouse.wheel({deltaY:370});
  await at(22.2);
  await client.send('Page.stopScreencast');active=false;
  if(frames.length<18)throw new Error('The browser produced too few motion frames: '+frames.length);
  for(let i=0;i<frames.length;i++){
   const frame=frames[i],file=i.toString().padStart(4,'0')+'.jpg';
   fs.writeFileSync(path.join(store,file),Buffer.from(frame.data,'base64'));
   frame.file=file;delete frame.data;
  }
  fs.writeFileSync(path.join(__dirname,'capture.json'),JSON.stringify({frames,marks,duration:22.2},null,2));
  console.log(JSON.stringify({frames:frames.length,marks,duration:22.2}));
 }finally{
  if(active) await client?.send('Page.stopScreencast').catch(()=>{});
  if(page) await page.evaluate(()=>{window.captureMask?.disconnect();document.getElementById('motion-capture-mask')?.remove();document.querySelectorAll('.motion-private').forEach(e=>e.classList.remove('motion-private'));}).catch(()=>{});
  await b.disconnect();
 }
})().catch(e=>{console.error(e.message);process.exitCode=1});
