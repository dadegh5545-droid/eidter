/* مكتبة شكل «ظلال على غروب» (الشكل 2 اللي اختاره المستخدم 2026-12-03): مشهد بملء الشاشة 1080×1920،
   سماء متدرّجة + شمس + تلّة سوداء + شخصيات سيلويت، عنوان أبيض فوق، كابشن بكرت داكن والكلمة المنطوقة برتقالية.
   الاستخدام: clip.json فيه "lib":"animlib_dusk.js"، وscenes.js:  const A=window.A,{w,sky,hill,man,…}=A; … A.run([[وقت, دالة(t)]…]);
   الإحداثيات بالشاشة كاملة. منطقة الرسم الآمنة y 330–1250، الكابشن 1330–1480. */
(()=>{
const AN=window.AN, WD=AN.words, w=i=>WD[Math.min(i,WD.length-1)][1];
const K='#120b22', OR='#F7B24A', WHT='#FFFFFF', CREAM='#FFE7A3';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,k)=>a+(b-a)*k;
const pop=(t,s,d=0.4)=>back(pr(t,s,s+d)), up=(t,s,d=0.35)=>ease(pr(t,s,s+d));
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const mixc=(a,b,k)=>{const p=hex(a),q=hex(b);return 'rgb('+p.map((v,i)=>Math.round(lerp(v,q[i],cl(k,0,1)))).join(',')+')';};
const SKY={dusk:['#2b1b54','#7a2f6b','#e2603f','#f7b24a'],eve:['#1a1440','#4a2560','#a8443f','#d9843f'],night:['#070b22','#1a2152','#3a3278','#6f4f92'],dawn:['#3b3a78','#c56a8a','#f59a5b','#ffe2a0']};
function sky(a,b,k){const p=SKY[a],q=SKY[b||a],g=X.createLinearGradient(0,0,0,1300);[0,0.36,0.68,1].forEach((s,i)=>g.addColorStop(s,mixc(p[i],q[i],k||0)));X.fillStyle=g;X.fillRect(0,0,1080,1920);}
function stars(t,a){ if(a<=0)return; for(let i=0;i<70;i++){const x=(i*197)%1080,y=(i*131)%1050,tw=0.35+0.65*Math.abs(Math.sin(t*1.3+i));X.fillStyle='rgba(255,255,255,'+(a*tw)+')';X.beginPath();X.arc(x,y,1.6+(i%3),0,6.283);X.fill();} }
function glowAt(x,y,r,a,col){ if(a<=0)return; X.save();X.globalAlpha*=cl(a,0,1);const g=X.createRadialGradient(x,y,4,x,y,r);g.addColorStop(0,col||CREAM);g.addColorStop(1,'rgba(255,231,163,0)');X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r);X.restore();}
function sunD(x,y,r,col){glowAt(x,y,r*2.4,0.55,col||CREAM);X.fillStyle=col||CREAM;X.beginPath();X.arc(x,y,r,0,6.283);X.fill();}
function moon(x,y,r){glowAt(x,y,r*3,0.3);X.fillStyle=CREAM;X.beginPath();X.arc(x,y,r,-2.0,2.0,false);X.arc(x+r*0.5,y,r*0.86,1.72,-1.72,true);X.closePath();X.fill();}
const hillY=x=>1185+38*Math.sin(x/1080*3.6+0.6);
function hill(){X.fillStyle=K;X.beginPath();X.moveTo(0,1920);for(let x=0;x<=1080;x+=20)X.lineTo(x,hillY(x));X.lineTo(1080,1920);X.closePath();X.fill();}
function G(x,y,s,rot,fn){X.save();X.translate(x,y);if(rot)X.rotate(rot);X.scale(s,s);fn();X.restore();}
/* رجل بثوب (سيلويت). x = مكانه على التلّة. o: s, armL/armR (0 تحت … 1 فوق), kneel, rot, flip, y */
function man(x,s,o={}){const y=o.y!=null?o.y:hillY(x)+8; X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);if(o.rot)X.rotate(o.rot);
  X.fillStyle=K;X.strokeStyle=K;X.lineCap='round';
  const kn=o.kneel?1:0, top=kn?-150:-212, hy=kn?-190:-252;
  X.beginPath();X.arc(0,hy,34,0,6.283);X.fill();
  X.beginPath(); if(kn){X.moveTo(-38,top);X.lineTo(38,top);X.lineTo(70,0);X.lineTo(-70,0);}else{X.moveTo(-36,top);X.lineTo(36,top);X.lineTo(56,0);X.lineTo(-56,0);} X.closePath();X.fill();
  X.lineWidth=20; [[-1,o.armL||0],[1,o.armR||0]].forEach(([d,a])=>{const th=lerp(0.22,2.8,cl(a,0,1)),L=118;X.beginPath();X.moveTo(d*30,top+16);X.lineTo(d*30+d*L*Math.sin(th),top+16+L*Math.cos(th));X.stroke();});
  X.restore(); }
/* باب واقف على التلّة: open 0..1 (فتحة مضيئة) */
function doorS(x,s,open,y){const yy=y!=null?y:hillY(x)+10; if(open>0.02)glowAt(x,yy-190*s,420*s,0.55*open); G(x,yy,s,0,()=>{X.fillStyle=K;X.fillRect(-120,-400,240,400);X.beginPath();X.arc(0,-400,120,3.1416,0);X.fill();
  if(open>0.02){X.fillStyle=CREAM;const ww=190*cl(open,0,1);X.beginPath();X.rect(-95,-390,ww,390);X.fill();}
  X.fillStyle=open>0.5?K:OR;X.beginPath();X.arc(62,-190,9,0,6.283);X.fill();}); }
function big(s,x,y,size,col,a,sc){ if(!(a>0))return; X.save();X.globalAlpha*=cl(a,0,1);X.translate(x,y);const z=sc==null?0.85+0.15*cl(a,0,1):sc;X.scale(z,z);X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=22;X.shadowOffsetY=6;T(s,0,0,'900 '+size+'px '+FONT,col||WHT,'center','rtl');X.restore(); }
function numB(s,x,y,size,col,a){ if(!(a>0))return; X.save();X.globalAlpha*=cl(a,0,1);X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=22;X.shadowOffsetY=6;T(s,x,y,'900 '+size+'px Inter,'+FONT,col||WHT,'center','ltr');X.restore(); }
/* شارة رقم العلامة + اسمها */
function label(n,s,a){ if(!(a>0))return; X.save();X.globalAlpha*=cl(a,0,1);X.font='900 66px '+FONT;const tw=X.measureText(s).width, tot=tw+130, x0=540+tot/2;
  X.fillStyle=OR;X.beginPath();X.arc(x0-48,420,48,0,6.283);X.fill();T(String(n),x0-48,424,'900 60px Inter,'+FONT,K,'center','ltr');
  X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=18;X.shadowOffsetY=5;T(s,x0-124-tw/2,424,'900 66px '+FONT,WHT,'center','rtl');X.restore(); }
function bub(x,y,ww,h,k,tail,col){ if(k<=0)return; G(x,y,cl(k,0,1.1),0,()=>{X.fillStyle=col||'rgba(255,255,255,.94)';rr(-ww/2,-h/2,ww,h,h/2.4);X.fill();X.beginPath();const d=tail||1;X.moveTo(d*ww*0.2,h/2-4);X.lineTo(d*ww*0.34,h/2+34);X.lineTo(d*ww*0.05,h/2-4);X.closePath();X.fill();}); }

/* ---------- الكابشن ---------- */
const CARDS=[]; (()=>{let cur=[];WD.forEach((x,i)=>{cur.push(i);const gap=i+1<WD.length?WD[i+1][1]-x[1]:9, end=/[،.!؟:]$/.test(x[0]);
  if(cur.length>=4||gap>0.8||i===WD.length-1||end){CARDS.push(cur);cur=[];}});})();
function caption(t){ let c=null; for(const k of CARDS){ if(t>=w(k[0])-0.08) c=k; } if(!c) return;
  const a=up(t,w(c[0])-0.08,0.2); X.save(); rr(100,1332,880,146,40);X.fillStyle='#1d1433';X.fill();X.strokeStyle='rgba(247,178,74,.55)';X.lineWidth=3;X.stroke();
  const st=s=>s.replace(/[،.!؟:]+$/,''); let fs=60; X.font='900 60px '+FONT; const sp=22; let ws=c.map(i=>X.measureText(st(WD[i][0])).width), tot=ws.reduce((p,q)=>p+q,0)+sp*(c.length-1);
  if(tot>800){fs=Math.floor(60*800/tot);X.font='900 '+fs+'px '+FONT;ws=c.map(i=>X.measureText(st(WD[i][0])).width);tot=ws.reduce((p,q)=>p+q,0)+sp*(c.length-1);}
  let x=540+tot/2; X.globalAlpha=a; c.forEach((i,n)=>{ const on=t>=WD[i][1]-0.04&&t<(n+1<c.length?WD[c[n+1]][1]-0.04:WD[i][2]+0.35), said=t>=WD[i][1]-0.04;
    if(on){X.fillStyle=OR;rr(x-ws[n],1448,ws[n],8,4);X.fill();}
    T(st(WD[i][0]),x-ws[n]/2,1404,'900 '+fs+'px '+FONT,on?OR:(said?WHT:'rgba(255,255,255,.38)')); x-=ws[n]+sp; }); X.restore(); }

/* ---------- الإطار + تشغيل المشاهد (تداخل ناعم بين المشاهد) ---------- */
function run(SC){ function film(t){ if(t>=VEND) return;
  let i=0; for(let k=0;k<SC.length;k++) if(t>=SC[k][0]) i=k;
  const s0=SC[i][0], q=i>0?pr(t,s0,s0+0.45):1;
  if(q<1){SC[i-1][1](t);X.save();X.globalAlpha=ease(q);SC[i][1](t);X.restore();} else SC[i][1](t);
  const tk=ease(pr(t,0.05,0.6)); X.save();X.globalAlpha=tk;X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=20;X.shadowOffsetY=6;
  let fs=62;X.font='900 62px '+FONT;const tw=X.measureText(AN.title).width;if(tw>940)fs=Math.floor(62*940/tw);
  T(AN.title,540,222-(1-tk)*30,'900 '+fs+'px '+FONT,WHT,'center','rtl');X.restore();
  X.fillStyle=OR;rr(540-60*tk,276,120*tk,7,3.5);X.fill();
  const p=t/VEND; X.fillStyle='rgba(255,255,255,.14)';rr(100,1500,880,8,4);X.fill(); X.fillStyle=OR;rr(100+880*(1-p),1500,880*p,8,4);X.fill();
  caption(t); }
  SCENE_LIST.push(['film',film]); }
window.A={K,OR,WHT,CREAM,w,WD,cl,lerp,pop,up,mixc,sky,stars,glowAt,sunD,moon,hill,hillY,G,man,doorS,big,numB,label,bub,run};
})();
