const fs=require('node:fs');
const path=require('node:path');
const {once}=require('node:events');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const pup=require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const dir=__dirname, p=path.resolve(dir,'../..'), root=path.resolve(p,'../..');
const live=path.join(root,'Any Business/04-إعلان-المنصة/work/whatsapp-motion');
const file=f=>pathToFileURL(f).href;
const source=JSON.parse(fs.readFileSync(path.join(live,'capture.json'),'utf8'));
const rec=source.frames.filter(f=>f.at<3.4||(f.at>8.9&&f.at<10.6)).map(f=>({t:Math.max(f.at,0),url:file(path.join(live,'stream',f.file))}));
if(rec.length<25)throw Error('Not enough live capture frames');
const words=JSON.parse(fs.readFileSync(path.join(p,'vo/words.json'),'utf8').replace(/^\ufeff/,''));
const html='<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#102f30}canvas{display:block}'+
  '@font-face{font-family:Dubai;src:url("'+file(path.join(p,'fonts/DUBAI-REGULAR.TTF'))+'");font-weight:400 500}'+
  '@font-face{font-family:Dubai;src:url("'+file(path.join(p,'fonts/DUBAI-BOLD.TTF'))+'");font-weight:700 900}</style>'+
  '<canvas id="film" width="1080" height="1920"></canvas><script>window.words='+JSON.stringify(words)+';window.payload='+JSON.stringify(rec)+';</script><script src="motion.js"></script>';
const doc=path.join(dir,'preview.html');fs.writeFileSync(doc,html,'utf8');
(async()=>{
 const browser=await pup.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',
     args:['--allow-file-access-from-files','--disable-gpu'],defaultViewport:{width:1080,height:1920}});
 let enc;
 try{
  const page=await browser.newPage();
  await page.goto(file(doc),{waitUntil:'load'});
  await page.evaluate(async()=>{
   await Promise.all([document.fonts.load('400 48px Dubai','واتساب'),document.fonts.load('700 48px Dubai','واتساب')]);
   window.recording=await Promise.all(window.payload.map(async entry=>{const image=new Image();image.src=entry.url;await image.decode();return {t:entry.t,image}}));
   if(typeof drawFrame!=='function')throw new Error('Renderer did not load');
  });
  const preview=process.argv.includes('--preview');
  if(preview){
    for(const [i,t] of [1.50,4.66,9.78,14.89,18.82,25.1].entries()){
      await page.evaluate(t=>drawFrame(t),t);
      await page.screenshot({path:path.join(dir,'sample-'+i+'.jpg'),type:'jpeg',quality:91});
    }
    console.log('Six sample frames rendered');
    return;
  }
  enc=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-an',
       '-c:v','libx264','-preset','veryfast','-crf','16','-threads','3','-pix_fmt','yuv420p',
       path.join(dir,'picture.mp4')],{stdio:['pipe','inherit','inherit']});
  const status=once(enc,'close');
  enc.stdin.on('error',()=>{});
  const frames=732,pace=1.095;
  for(let i=0;i<frames;i++){
   const buffer=await page.evaluate(t=>{drawFrame(t);return document.getElementById('film').toDataURL('image/jpeg',.94).slice(23)},i*pace/30);
   if(!enc.stdin.write(Buffer.from(buffer,'base64'))) await once(enc.stdin,'drain');
   if(i%120===0)console.log('Frame',i,'/',frames);
  }
  enc.stdin.end();
  const [code]=await status;
  if(code!==0)throw Error('Visual encoding failed: '+code);
  console.log('Visual rendered',frames,'frames');
 }finally{if(enc&&enc.exitCode===null)enc.kill();await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});

