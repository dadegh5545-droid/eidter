/* مكتبة «ريل ← أنيميشن مرسوم» (الستايل المعتمد من مقطع 21): الإطار الثابت + الكابشن + عناصر الرسم.
   الاستخدام بملف scenes.js:  const A=window.A,{C,w,pop,up,G,box,circ,…}=A;  …  A.run([[وقت البداية، دالة المشهد(t)]…]);
   إحداثيات المشاهد داخل النافذة 960×940. التوقيت من window.AN.words = [[كلمة، بداية، نهاية]…]. */
(()=>{
const AN=window.AN, WD=AN.words, w=i=>WD[Math.min(i,WD.length-1)][1];
const C={paper:'#F4EBDD',ink:'#22304A',teal:'#2A9D8F',olive:'#5E7C2B',oliveD:'#3F5A1C',mus:'#F2B441',red:'#E0553D',sky:'#C9E8F5',white:'#FFFDF8',skin:'#F1C9A5',wall:'#E9F1EC',wood:'#B9793F',leaf:'#7DBE5A',blue:'#6C7BD9',pink:'#C56BA4',grey:'#8792A6',night:'#1B2A4A'};
const WX=60,WY=350,WW=960,WH=940;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,k)=>a+(b-a)*k;
const pop=(t,s,d=0.4)=>back(pr(t,s,s+d)), up=(t,s,d=0.35)=>ease(pr(t,s,s+d));
function circ(x,y,r,f,st,lw){X.beginPath();X.arc(x,y,r,0,6.283);if(f){X.fillStyle=f;X.fill();}if(st){X.strokeStyle=st;X.lineWidth=lw||5;X.stroke();}}
function box(x,y,ww,h,r,f,st,lw){rr(x,y,ww,h,r);if(f){X.fillStyle=f;X.fill();}if(st){X.strokeStyle=st;X.lineWidth=lw||5;X.stroke();}}
function ell(x,y,rx,ry,f,st,lw,rot){X.beginPath();X.ellipse(x,y,rx,ry,rot||0,0,6.283);if(f){X.fillStyle=f;X.fill();}if(st){X.strokeStyle=st;X.lineWidth=lw||5;X.stroke();}}
function poly(pts,f,st,lw){X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();if(f){X.fillStyle=f;X.fill();}if(st){X.strokeStyle=st;X.lineWidth=lw||5;X.lineJoin='round';X.stroke();}}
function line(pts,col,lw,k=1,dash){X.beginPath();const n=pts.length-1,m=cl(k,0,1)*n;for(let i=0;i<=n;i++){if(i>m+1)break;let p=pts[i];if(i>m){const a=pts[i-1],f=m-(i-1);p=[lerp(a[0],p[0],f),lerp(a[1],p[1],f)];}i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]);}X.strokeStyle=col;X.lineWidth=lw;X.lineCap='round';X.lineJoin='round';if(dash)X.setLineDash(dash);X.stroke();X.setLineDash([]);}
function G(x,y,s,rot,fn){X.save();X.translate(x,y);if(rot)X.rotate(rot);X.scale(s,s);fn();X.restore();}
function bg(col){X.fillStyle=col;X.fillRect(0,0,WW,WH);}
function txt(s,x,y,size,col,wt){T(s,x,y,(wt||900)+' '+size+'px '+FONT,col||C.ink,'center','rtl');}
function num(s,x,y,size,col){T(s,x,y,'900 '+size+'px Inter,'+FONT,col||C.ink,'center','ltr');}

/* ---------- عناصر جاهزة ---------- */
function cloud(x,y,s){G(x,y,s,0,()=>{X.fillStyle=C.white;[[0,0,46],[48,-18,56],[104,0,44],[52,14,50]].forEach(([a,b,r])=>{X.beginPath();X.arc(a,b,r,0,6.283);X.fill();});});}
function person(x,y,s,o={}){G(x,y,s,o.rot||0,()=>{                /* y = أسفل الجسم. o: col, tie, hair, mood(''|sad|talk|wow|tired), arm(0..1), armL(0..1), ph, alpha */
  if(o.alpha!=null)X.globalAlpha*=o.alpha; const col=o.col||C.teal;
  if(o.arm){X.strokeStyle=col;X.lineWidth=30;X.lineCap='round';X.beginPath();X.moveTo(52,-150);X.lineTo(52+70*o.arm,-150-150*o.arm);X.stroke();circ(52+70*o.arm,-150-150*o.arm-16,20,C.skin);}
  if(o.armL){X.strokeStyle=col;X.lineWidth=30;X.lineCap='round';X.beginPath();X.moveTo(-52,-150);X.lineTo(-52-70*o.armL,-150-150*o.armL);X.stroke();circ(-52-70*o.armL,-150-150*o.armL-16,20,C.skin);}
  box(-80,-190,160,200,54,col,C.ink,6);
  poly([[-26,-188],[0,-150],[26,-188]],C.white);
  poly([[-9,-160],[9,-160],[13,-100],[0,-86],[-13,-100]],o.tie||C.red);
  circ(0,-250,62,C.skin,C.ink,6);
  X.fillStyle=o.hair||C.ink;X.beginPath();X.arc(0,-262,62,3.3,6.12);X.closePath();X.fill();
  if(o.mood==='tired'){line([[-30,-246],[-14,-246]],C.ink,5);line([[14,-246],[30,-246]],C.ink,5);}
  else if(o.mood==='wow'){circ(-22,-246,10,C.white,C.ink,4);circ(22,-246,10,C.white,C.ink,4);circ(-22,-246,4,C.ink);circ(22,-246,4,C.ink);}
  else {circ(-22,-246,7,C.ink);circ(22,-246,7,C.ink);}
  X.strokeStyle=C.ink;X.lineWidth=5;X.lineCap='round';X.beginPath();
  if(o.mood==='sad'||o.mood==='tired'){X.arc(0,-208,16,3.5,5.9);}else if(o.mood==='talk'){X.ellipse(0,-222,11,8+5*Math.abs(Math.sin((o.ph||0)*9)),0,0,6.283);}else if(o.mood==='wow'){X.ellipse(0,-220,10,12,0,0,6.283);}else{X.arc(0,-232,18,0.5,2.64);}X.stroke(); });}
function bubble(x,y,ww,h,k,tail){ if(k<=0)return; G(x,y,0.6+0.4*k,0,()=>{X.globalAlpha*=cl(k,0,1);sh(18,6,0.2);box(-ww/2,-h/2,ww,h,36,C.white,C.ink,6);nsh();
  X.fillStyle=C.white;X.strokeStyle=C.ink;X.lineWidth=6;X.beginPath();X.moveTo(tail*30-18,h/2-3);X.lineTo(tail*60,h/2+38);X.lineTo(tail*30+22,h/2-3);X.fill();X.stroke();X.fillStyle=C.white;X.fillRect(tail*30-16,h/2-9,36,8);});}
function bulb(x,y,s,on){G(x,y,s,0,()=>{ if(on>0){X.strokeStyle=C.mus;X.lineWidth=7;X.lineCap='round';for(let i=0;i<8;i++){const a=i*0.785,r0=62,r1=62+22*on;X.beginPath();X.moveTo(Math.cos(a)*r0,Math.sin(a)*r0-8);X.lineTo(Math.cos(a)*r1,Math.sin(a)*r1-8);X.stroke();}}
  circ(0,-8,42,on>0?C.mus:C.white,C.ink,6);box(-18,30,36,26,8,C.ink); });}
function check(x,y,r,k,col){ if(k<=0)return; G(x,y,0.5+0.5*k,0,()=>{circ(0,0,r,col||C.teal);line([[-r*0.42,0],[-r*0.1,r*0.34],[r*0.46,-r*0.34]],C.white,r*0.2,pr(k,0.3,1));});}
function cross(x,y,r,k,bgc){ if(k<=0)return; G(x,y,0.5+0.5*Math.min(1,k),0,()=>{ if(bgc!==null)circ(0,0,r,bgc||C.red); const c=bgc===null?C.red:C.white, lw=bgc===null?r*0.3:r*0.2, d=r*(bgc===null?0.9:0.4);
  line([[-d,-d],[d,d]],c,lw,pr(k,0,0.6));line([[d,-d],[-d,d]],c,lw,pr(k,0.4,1));});}
function tag(x,y,s,col,k,size,ink){ if(k<=0)return; G(x,y,0.6+0.4*k,0,()=>{X.globalAlpha*=cl(k,0,1);X.font='900 '+(size||54)+'px '+FONT;const ww=X.measureText(s).width+70,h=(size||54)+48;sh(16,6,0.2);box(-ww/2,-h/2,ww,h,h/2>30?30:h/2,col||C.red);nsh();T(s,0,4,'900 '+(size||54)+'px '+FONT,ink||C.white,'center','rtl');});}
function coin(x,y,r){circ(x,y,r,C.mus,C.ink,5);T('$',x,y+2,'900 '+Math.round(r*1.1)+'px Inter,'+FONT,C.ink,'center','ltr');}
function heart(x,y,s,col){G(x,y,s,0,()=>{X.fillStyle=col||C.red;X.beginPath();X.moveTo(0,34);X.bezierCurveTo(-70,-14,-36,-62,0,-26);X.bezierCurveTo(36,-62,70,-14,0,34);X.fill();X.strokeStyle=C.ink;X.lineWidth=6;X.stroke();});}
function star(x,y,r,col,rot){G(x,y,1,rot||0,()=>{const p=[];for(let i=0;i<10;i++){const a=-1.5708+i*0.6283,q=i%2?r*0.45:r;p.push([Math.cos(a)*q,Math.sin(a)*q]);}poly(p,col||C.mus,C.ink,5);});}
function door(x,y,s,open,col){G(x,y,s,0,()=>{box(-90,-300,180,300,14,open>0?'#FFF3C4':'#D9D2C5',C.ink,7); if(open>0){X.save();X.globalAlpha*=0.5*open;poly([[-90,0],[90,0],[220,120],[-220,120]],'#FFF3C4');X.restore();}
  const ww=180*(1-0.75*open);box(-90,-300,ww,300,14,col||C.wood,C.ink,7);circ(-90+ww-24,-150,10,C.mus,C.ink,4);});}
function sun(x,y,r,t){G(x,y,1,0,()=>{X.strokeStyle=C.mus;X.lineWidth=12;X.lineCap='round';for(let i=0;i<12;i++){const a=i*0.5236+(t||0)*0.4;X.beginPath();X.moveTo(Math.cos(a)*(r+18),Math.sin(a)*(r+18));X.lineTo(Math.cos(a)*(r+44),Math.sin(a)*(r+44));X.stroke();}circ(0,0,r,C.mus,C.ink,7);});}
function book(x,y,s,col,label,lcol){G(x,y,s,0,()=>{box(-110,-140,220,280,18,col,C.ink,7);box(-110,-140,30,280,10,'rgba(0,0,0,.18)');box(-52,-96,150,190,14,null,lcol||C.mus,5);if(label)T(label,22,0,'900 54px '+FONT,lcol||C.mus,'center','rtl');});}
function battery(x,y,s,lvl,col){G(x,y,s,0,()=>{box(-110,-55,220,110,20,C.white,C.ink,7);box(110,-22,18,44,6,C.ink);const n=4,f=cl(lvl,0,1)*n;for(let i=0;i<n;i++){ if(i<f) box(-96+i*50,-41,42,82,10,col||(lvl<0.3?C.red:C.teal)); }});}
function target(x,y,r){[1,0.72,0.44,0.18].forEach((f,i)=>circ(x,y,r*f,i%2?C.white:C.red,C.ink,5));}
function arrowR(x0,y0,x1,y1,col,lw,k){ if(k<=0)return; const x=lerp(x0,x1,k),y=lerp(y0,y1,k);line([[x0,y0],[x,y]],col,lw);const a=Math.atan2(y1-y0,x1-x0);if(k>0.1)G(x,y,1,a,()=>poly([[lw*2.4,0],[-lw*0.6,-lw*1.6],[-lw*0.6,lw*1.6]],col));}
function bar(x,y,ww,h,k,col){box(x,y,ww,h,h/2,'rgba(34,48,74,.14)',C.ink,5);if(k>0.01)box(x+ww*(1-cl(k,0,1)),y,ww*cl(k,0,1),h,h/2,col||C.teal);}   /* يمتلئ من اليمين (RTL) */
function plate(x,y,s,col){G(x,y,s,0,()=>{ell(0,20,150,34,'rgba(34,48,74,.12)');ell(0,0,140,40,C.white,C.ink,6);ell(0,-8,84,22,col||C.leaf,C.ink,5);});}
function menu(x,y,s,n,xs,pick){G(x,y,s,0,()=>{box(-150,-220,300,440,22,C.white,C.ink,7);box(-110,-190,220,40,12,C.mus);for(let i=0;i<n;i++){const yy=-120+i*(300/Math.max(1,n-1||1))*0.98;box(-110,yy-14,150,28,10,pick===i?C.teal:'#D9DEE8');circ(96,yy,16,pick===i?C.teal:'#EAEDF3',C.ink,4);
  if(xs&&xs[i]>0)line([[-124,yy],[lerp(-124,124,xs[i]),yy]],C.red,9);}});}
function crescent(x,y,r,col,bgc){circ(x,y,r,col||C.mus);circ(x+r*0.42,y-r*0.18,r*0.86,bgc||C.night);}
function qmarks(x,y,t,n,r,col){for(let i=0;i<n;i++){const a=t*1.6+i*6.283/n;T('؟',x+Math.cos(a)*r,y+Math.sin(a)*r*0.5,'900 70px '+FONT,col||C.red);}}

/* ---------- الكابشن: كرت أبيض، والكلمة المنطوقة عليها تمييز ---------- */
const CARDS=[]; (()=>{let cur=[];WD.forEach((x,i)=>{cur.push(i);const gap=i+1<WD.length?WD[i+1][1]-x[1]:9, end=/[،.!؟:]$/.test(x[0]);
  if(cur.length>=4||gap>0.8||i===WD.length-1||(end&&cur.length>=2)){CARDS.push(cur);cur=[];}});})();
function caption(t){ let c=null; for(const k of CARDS){ if(t>=w(k[0])-0.08) c=k; } if(!c) return;
  const a=up(t,w(c[0])-0.08,0.2); X.save(); sh(24,10,0.16); box(110,1326,860,150,40,C.white,C.ink,6); nsh();
  const st=s=>s.replace(/[،.!؟:]+$/,''); let fs=62; X.font='900 62px '+FONT; const sp=22; let ws=c.map(i=>X.measureText(st(WD[i][0])).width), tot=ws.reduce((p,q)=>p+q,0)+sp*(c.length-1);
  if(tot>780){fs=Math.floor(62*780/tot);X.font='900 '+fs+'px '+FONT;ws=c.map(i=>X.measureText(st(WD[i][0])).width);tot=ws.reduce((p,q)=>p+q,0)+sp*(c.length-1);}
  let x=540+tot/2; X.globalAlpha=a; c.forEach((i,n)=>{ const on=t>=WD[i][1]-0.04&&t<(n+1<c.length?WD[c[n+1]][1]-0.04:WD[i][2]+0.35), said=t>=WD[i][1]-0.04;
    if(on){X.fillStyle=C.mus;rr(x-ws[n]-12,1401-44,ws[n]+24,88,20);X.fill();}
    T(st(WD[i][0]),x-ws[n]/2,1404,'900 '+fs+'px '+FONT,said?C.ink:'#9AA3B5'); x-=ws[n]+sp; }); X.restore(); }

/* ---------- الإطار الثابت + تشغيل المشاهد ---------- */
function run(SC){ function film(t){ if(t>=VEND) return;
  X.fillStyle=C.paper;X.fillRect(0,0,1080,1920);
  X.fillStyle='rgba(34,48,74,.07)';for(let y=40;y<1920;y+=60)for(let x=30+(y/60%2)*30;x<1080;x+=60){X.beginPath();X.arc(x,y,3.5,0,6.283);X.fill();}
  const tk=back(pr(t,0.05,0.55)); G(540,222,0.8+0.2*tk,0,()=>{X.globalAlpha=cl(tk,0,1);X.font='900 60px '+FONT;const tw=Math.min(900,X.measureText(AN.title).width+110);sh(20,8,0.2);box(-tw/2,-58,tw,116,36,C.mus,C.ink,6);nsh();T(AN.title,0,4,'900 60px '+FONT,C.ink);});
  T(AN.credit,540,310,'700 28px '+FONT,'rgba(34,48,74,.7)');
  sh(30,14,0.2);box(WX,WY,WW,WH,44,C.white);nsh();
  X.save();rr(WX,WY,WW,WH,44);X.clip();X.translate(WX,WY);
  let i=0; for(let k=0;k<SC.length;k++) if(t>=SC[k][0]) i=k;
  const s0=SC[i][0], q=i>0?pr(t,s0,s0+0.32):1;
  if(q<1){SC[i-1][1](t);X.save();X.translate((1-ease(q))*WW,0);SC[i][1](t);X.restore();} else SC[i][1](t);
  X.restore(); box(WX,WY,WW,WH,44,null,C.ink,7);
  const p=t/VEND; box(WX,WY+WH+14,WW,10,5,'rgba(34,48,74,.15)'); box(WX+WW*(1-p),WY+WH+14,WW*p,10,5,C.teal);
  caption(t); }
  SCENE_LIST.push(['film',film]); }
window.A={C,WW,WH,w,WD,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,cloud,person,bubble,bulb,check,cross,tag,coin,heart,star,door,sun,book,battery,target,arrowR,bar,plate,menu,crescent,qmarks,run};
})();
