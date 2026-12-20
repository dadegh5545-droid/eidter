// يرسم كل موشن فريم فريم بخلفية شفافة ثم ProRes 4444 بقناة شفافية — كاب كت يقبلها طبقة فوق
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),{pathToFileURL}=require('url');
const [W,SKILL,only,mode]=process.argv.slice(2), FPS=30;
function pup(){for(const p of [process.env.PUPPETEER_PATH,path.join(SKILL,'node_modules/puppeteer-core'),'puppeteer-core','puppeteer',path.join(process.cwd(),'node_modules/puppeteer-core')]){
  if(!p)continue;try{return require(p)}catch(e){}}throw new Error('ما لقيت puppeteer-core — ثبّته بمجلد السكل: npm i puppeteer-core');}
function chrome(){if(process.env.CHROME_PATH)return process.env.CHROME_PATH;const LA=process.env.LOCALAPPDATA||'',PF=process.env.ProgramFiles||'C:/Program Files';
  for(const c of ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',PF+'/Google/Chrome/Application/chrome.exe',LA+'/Google/Chrome/Application/chrome.exe',
    PF+'/Microsoft/Edge/Application/msedge.exe','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'])if(c&&fs.existsSync(c))return c;
  throw new Error('ما لقيت كروم — حدّد CHROME_PATH');}
const plan=JSON.parse(fs.readFileSync(path.join(W,'plan.resolved.json'),'utf8'));
(async()=>{
  const br=await pup().launch({executablePath:chrome(),headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--font-render-hinting=none','--force-color-profile=srgb']});
  const pg=await br.newPage();pg.on('pageerror',e=>console.error('[موشن] '+e.message));
  await pg.setViewport({width:1080,height:1920,deviceScaleFactor:1});let cur='';
  fs.mkdirSync(path.join(W,'overlays'),{recursive:true});fs.mkdirSync(path.join(W,'stills'),{recursive:true});
  for(const o of plan.overlays){
    if(only&&only!=='all'&&o.name!==only)continue;
    const page=o.html||path.join(W,'_capcut','overlay.html');
    if(page!==cur){await pg.goto(pathToFileURL(page).href,{waitUntil:'networkidle0'});await pg.evaluate(()=>document.fonts.ready);cur=page;}
    await pg.evaluate(o=>window.setup(o),o);
    const N=Math.round(o.dur*FPS),dir=path.join(W,'_capcut','frames',o.name);
    if(mode==='stills'){for(const f of [0.5,0.9]){await pg.evaluate(t=>window.render(t),Math.round(N*f)/FPS);
      await pg.screenshot({path:path.join(W,'stills',`${o.name}_${Math.round(f*100)}.png`),omitBackground:true});}console.log('✓',o.name,'لقطتين');continue;}
    fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
    for(let i=0;i<N;i++){await pg.evaluate(t=>window.render(t),i/FPS);await pg.screenshot({path:path.join(dir,String(i).padStart(4,'0')+'.png'),omitBackground:true});}
    execFileSync('ffmpeg',['-v','error','-y','-framerate',String(FPS),'-i',path.join(dir,'%04d.png'),'-c:v','prores_ks','-profile:v','4444',
      '-pix_fmt','yuva444p10le','-vendor','apl0',path.join(W,'overlays',o.name+'.mov')]);
    fs.rmSync(dir,{recursive:true,force:true});console.log('✓',o.name,N,'فريم');
  }
  await br.close();
})().catch(e=>{console.error('⛔',e.message);process.exit(1)});
