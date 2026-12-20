/* أنيميشن مرسوم كامل فوق الصوت الأصلي — قصة «الزيتونة» (ياسر الحزيمي، برنامج مشورة).
   الرسم كله بدوال canvas (بلا صور)، والتوقيت من window.AN.words (توقيت كل كلمة بالصوت). */
(()=>{
const AN=window.AN, WD=AN.words, w=i=>WD[i][1];
const C={paper:'#F4EBDD',ink:'#22304A',teal:'#2A9D8F',olive:'#5E7C2B',oliveD:'#3F5A1C',mus:'#F2B441',red:'#E0553D',sky:'#C9E8F5',white:'#FFFDF8',skin:'#F1C9A5',wall:'#E9F1EC',wood:'#B9793F',leaf:'#7DBE5A'};
const WX=60,WY=350,WW=960,WH=940;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,k)=>a+(b-a)*k;
const pop=(t,s,d=0.4)=>back(pr(t,s,s+d)), up=(t,s,d=0.35)=>ease(pr(t,s,s+d));
function circ(x,y,r,f,st,lw){X.beginPath();X.arc(x,y,r,0,6.283);if(f){X.fillStyle=f;X.fill();}if(st){X.strokeStyle=st;X.lineWidth=lw||5;X.stroke();}}
function box(x,y,ww,h,r,f,st,lw){rr(x,y,ww,h,r);if(f){X.fillStyle=f;X.fill();}if(st){X.strokeStyle=st;X.lineWidth=lw||5;X.stroke();}}
function ell(x,y,rx,ry,f,st,lw,rot){X.beginPath();X.ellipse(x,y,rx,ry,rot||0,0,6.283);if(f){X.fillStyle=f;X.fill();}if(st){X.strokeStyle=st;X.lineWidth=lw||5;X.stroke();}}
function line(pts,col,lw,k=1){X.beginPath();const n=pts.length-1,m=cl(k,0,1)*n;for(let i=0;i<=n;i++){if(i>m+1)break;let p=pts[i];if(i>m){const a=pts[i-1],f=m-(i-1);p=[lerp(a[0],p[0],f),lerp(a[1],p[1],f)];}i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]);}X.strokeStyle=col;X.lineWidth=lw;X.lineCap='round';X.lineJoin='round';X.stroke();}
function G(x,y,s,rot,fn){X.save();X.translate(x,y);if(rot)X.rotate(rot);X.scale(s,s);fn();X.restore();}

/* ---------- عناصر الرسم ---------- */
function cloud(x,y,s){G(x,y,s,0,()=>{X.fillStyle=C.white;[[0,0,46],[48,-18,56],[104,0,44],[52,14,50]].forEach(([a,b,r])=>{X.beginPath();X.arc(a,b,r,0,6.283);X.fill();});});}
function plane(x,y,s,rot){G(x,y,s,rot,()=>{                     /* مقدمتها يسار */
  X.fillStyle=C.teal;X.beginPath();X.moveTo(150,-18);X.lineTo(215,-112);X.lineTo(252,-112);X.lineTo(232,-14);X.closePath();X.fill();   /* الذيل */
  box(-230,-50,470,100,50,C.white,C.ink,7);
  X.fillStyle=C.teal;X.fillRect(-150,8,330,14);
  X.fillStyle=C.ink;for(let i=0;i<6;i++){rr(-150+i*52,-26,26,26,8);X.fill();}
  X.fillStyle='#9FD3E6';rr(-212,-28,44,30,12);X.fill();
  X.fillStyle=C.mus;X.strokeStyle=C.ink;X.lineWidth=7;X.beginPath();X.moveTo(-40,20);X.lineTo(70,150);X.lineTo(120,150);X.lineTo(80,20);X.closePath();X.fill();X.stroke(); });}
function person(x,y,s,o={}){G(x,y,s,0,()=>{                      /* y = أسفل الجسم */
  const col=o.col||C.teal;
  if(o.arm){X.strokeStyle=col;X.lineWidth=30;X.lineCap='round';X.beginPath();X.moveTo(52,-150);X.lineTo(52+70*o.arm,-150-150*o.arm);X.stroke();circ(52+70*o.arm,-150-150*o.arm-16,20,C.skin);}
  box(-80,-190,160,200,54,col,C.ink,6);
  X.fillStyle=C.white;X.beginPath();X.moveTo(-26,-188);X.lineTo(0,-150);X.lineTo(26,-188);X.closePath();X.fill();
  X.fillStyle=o.tie||C.red;X.beginPath();X.moveTo(-9,-160);X.lineTo(9,-160);X.lineTo(13,-100);X.lineTo(0,-86);X.lineTo(-13,-100);X.closePath();X.fill();
  circ(0,-250,62,C.skin,C.ink,6);
  X.fillStyle=o.hair||C.ink;X.beginPath();X.arc(0,-262,62,3.3,6.12);X.closePath();X.fill();
  circ(-22,-246,7,C.ink);circ(22,-246,7,C.ink);
  X.strokeStyle=C.ink;X.lineWidth=5;X.lineCap='round';X.beginPath();
  if(o.mood==='sad'){X.arc(0,-208,16,3.5,5.9);}else if(o.mood==='talk'){X.ellipse(0,-222,11,8+5*Math.abs(Math.sin((o.ph||0)*9)),0,0,6.283);}else{X.arc(0,-232,18,0.5,2.64);}X.stroke(); });}
function bubble(x,y,ww,h,k,tail){ if(k<=0)return; G(x,y,0.6+0.4*k,0,()=>{X.globalAlpha*=cl(k,0,1);sh(18,6,0.2);box(-ww/2,-h/2,ww,h,36,C.white,C.ink,6);nsh();
  X.fillStyle=C.white;X.strokeStyle=C.ink;X.lineWidth=6;X.beginPath();X.moveTo(tail*30-18,h/2-3);X.lineTo(tail*60,h/2+38);X.lineTo(tail*30+22,h/2-3);X.fill();X.stroke();X.fillStyle=C.white;X.fillRect(tail*30-16,h/2-9,36,8);});}
function bulb(x,y,s,on){G(x,y,s,0,()=>{ if(on>0){X.strokeStyle=C.mus;X.lineWidth=7;X.lineCap='round';for(let i=0;i<8;i++){const a=i*0.785,r0=62,r1=62+22*on;X.beginPath();X.moveTo(Math.cos(a)*r0,Math.sin(a)*r0-8);X.lineTo(Math.cos(a)*r1,Math.sin(a)*r1-8);X.stroke();}}
  circ(0,-8,42,on>0?C.mus:C.white,C.ink,6);box(-18,30,36,26,8,C.ink); });}
function olive(x,y,r,rot){G(x,y,r/40,rot||0,()=>{ell(0,0,46,36,C.olive,C.oliveD,6);ell(-14,-10,14,8,'rgba(255,255,255,.35)');circ(30,0,10,C.red);});}
function bowl(x,y,s,n,lift){G(x,y,s,0,()=>{                      /* n زيتونات فوق السلطة؛ lift = [فهرس، نسبة] */
  X.fillStyle=C.leaf;[[-150,-40,70],[-60,-70,80],[40,-74,84],[130,-44,72],[-10,-30,90]].forEach(([a,b,r])=>{X.beginPath();X.arc(a,b,r,0,6.283);X.fill();});
  X.fillStyle='#F26D5B';circ(-110,-70,26,'#F26D5B');circ(96,-92,24,'#F26D5B');
  const pos=[[-70,-128],[10,-150],[86,-124]];
  for(let i=0;i<n;i++){ if(lift&&lift[0]===i)continue; olive(pos[i][0],pos[i][1],40,(i-1)*0.3); }
  X.fillStyle=C.mus;X.strokeStyle=C.ink;X.lineWidth=7;X.beginPath();X.moveTo(-240,-30);X.quadraticCurveTo(-220,170,0,170);X.quadraticCurveTo(220,170,240,-30);X.closePath();X.fill();X.stroke();
  box(-90,166,180,26,10,C.ink); });}
function check(x,y,r,k){ if(k<=0)return; G(x,y,0.5+0.5*k,0,()=>{circ(0,0,r,C.teal);line([[-r*0.42,0],[-r*0.1,r*0.34],[r*0.46,-r*0.34]],C.white,r*0.2,pr(k,0.3,1));});}
function coin(x,y,r){circ(x,y,r,C.mus,C.ink,5);T('$',x,y+2,'900 '+Math.round(r*1.1)+'px Inter,'+FONT,C.ink,'center','ltr');}
function tray(x,y,s){G(x,y,s,0,()=>{box(-70,-10,140,60,14,C.white,C.ink,6);X.fillStyle=C.ink;X.beginPath();X.arc(0,-10,58,3.1416,0);X.fill();circ(0,-74,12,C.ink);});}
function mealbox(x,y,s){G(x,y,s,0,()=>{box(-70,-50,140,100,16,C.white,C.ink,6);box(-56,-36,60,72,10,C.leaf);box(10,-36,46,32,8,C.mus);box(10,4,46,32,8,'#F26D5B');});}

/* ---------- المشاهد (إحداثيات داخل النافذة 960×940) ---------- */
function s1(t){                                                   /* 1986 — شركة الطيران كادت تفلس */
  X.fillStyle=C.sky;X.fillRect(0,0,WW,WH);
  cloud(700-((t*26)%1300)+300,170,1.5);cloud(1150-((t*40)%1500),430,1.1);cloud(980-((t*18)%1400),700,1.9);
  const d=eio(pr(t,w(5),w(8)+0.5)), px=lerp(1250,430,ease(pr(t,0,1.4))), py=330+Math.sin(t*2.2)*14+d*250;
  plane(px,py,1.05,-0.03-d*0.42);
  const k=pop(t,w(1)-0.05);
  if(k>0){G(240,150,0.6+0.4*k,-0.06,()=>{box(-175,-75,350,150,26,C.white,C.ink,7);T('1986',0,6,'900 120px Inter,'+FONT,C.ink,'center','ltr');});}
  const g=pr(t,w(5),w(8)+0.3);
  if(g>0){line([[110,640],[300,620],[470,700],[640,790],[820,870]],C.red,16,g); if(g>=1){X.fillStyle=C.red;X.beginPath();X.moveTo(850,890);X.lineTo(782,884);X.lineTo(826,836);X.closePath();X.fill();}}
  const b=pop(t,w(8)); if(b>0){G(250,820,0.6+0.4*b,0,()=>{box(-150,-52,300,104,30,C.red);T('إفلاس!',0,4,'900 62px '+FONT,C.white);});}
}
function room(){X.fillStyle=C.wall;X.fillRect(0,0,WW,WH);X.fillStyle='#D9E6DE';X.fillRect(0,640,WW,300);
  box(90,70,300,210,18,C.white,C.ink,6);line([[120,120],[190,150],[250,200],[350,250]],C.red,10);    /* لوحة الأرباح النازلة */
  box(600,90,250,170,18,'#BFE3F2',C.ink,6);cloud(660,180,0.5);}
const SEAT=[[150,C.teal],[370,'#6C7BD9'],[590,C.mus],[810,'#C56BA4']];
function table(){box(40,640,880,70,28,C.wood,C.ink,6);box(110,706,40,170,10,C.wood,C.ink,6);box(810,706,40,170,10,C.wood,C.ink,6);}
function s2(t){                                                   /* سوّوا اجتماع — نبغى منكم أفكار */
  room(); SEAT.forEach(([x,c],i)=>{const k=up(t,w(9)+i*0.12);person(x,660+(1-k)*320,1.0,{col:c,mood:i===3?'talk':'',ph:t});}); table();
  bubble(700,300,260,150,pop(t,w(11)),1); if(t>w(11)+0.1) T('أفكار؟',700,304,'900 60px '+FONT,C.ink);
  [0,1,2].forEach(i=>{const k=pop(t,w(19)+i*0.14); if(k>0) G(SEAT[i][0],250,k,0,()=>{bulb(0,0,0.9,0);T('؟',0,-8,'900 50px '+FONT,C.ink);});});
}
function s3(t){                                                   /* واحد من الجلوس قال… هات إيش فكرتك */
  room(); const z=1+0.12*ease(pr(t,w(20),w(20)+0.8)); X.save();X.translate(370,660);X.scale(z,z);X.translate(-370,-660);
  SEAT.forEach(([x,c],i)=>{const me=i===1;person(x,660,1.0,{col:c,mood:me?'talk':'',ph:t,arm:me?ease(pr(t,w(20),w(23))):0});}); table(); X.restore();
  const k=pop(t,w(23)); bubble(330,200,210,180,k,1); if(k>0) bulb(330,196,0.9*Math.min(1,k),pr(t,w(26),w(26)+0.4));
  [0,2,3].forEach((i,n)=>{const q=pop(t,w(34)+n*0.15); if(q>0){G(SEAT[i][0]+ (i?0:10),260,q,0,()=>{circ(0,0,54,C.white,C.ink,6);T('؟',0,2,'900 64px '+FONT,C.red);});}});
}
const ROWS=[[39,42,'شركة طيران',0],[47,49,'خدمات',1],[53,54,'تغذية',2],[60,61,'سلطة',3],[69,72,'3 زيتونات',4]];
function rowIcon(i,x,y){ if(i===0)plane(x,y+6,0.26,0); else if(i===1)tray(x,y+12,0.8); else if(i===2)mealbox(x,y,0.78); else if(i===3)bowl(x,y+4,0.3,3); else {olive(x-42,y+6,26,-0.3);olive(x,y-10,26,0);olive(x+42,y+6,26,0.3);} }
function s4(t){                                                   /* سلسلة «صح»: طيران ← خدمات ← تغذية ← سلطة ← 3 زيتونات */
  X.fillStyle='#E6F3F0';X.fillRect(0,0,WW,WH);
  ROWS.forEach(([a,c,lab,i])=>{ const y=118+i*176, k=pop(t,w(a)-0.05,0.45); if(k<=0) return;
    if(i>0){const yy=y-88; line([[480,yy-26],[480,yy+26]],C.ink,7,pr(t,w(a)-0.3,w(a)));X.fillStyle=C.ink;X.beginPath();X.moveTo(480,yy+40);X.lineTo(464,yy+16);X.lineTo(496,yy+16);X.closePath();X.fill();}
    const cur=t>=w(a)&&(i===4||t<w(ROWS[i+1][0])), pulse=cur?1+0.02*Math.sin(t*6):1;
    G(480,y,(0.7+0.3*k)*pulse,0,()=>{X.globalAlpha*=cl(k,0,1);sh(20,8,0.16);box(-400,-66,800,132,36,C.white,cur?C.teal:C.ink,cur?9:6);nsh();
      circ(300,0,54,'#EAF4F8');rowIcon(i,300,0);T(lab,60,4,'900 62px '+FONT,C.ink,'center','rtl');});
    check(134,y,40,pop(t,w(c)-0.02,0.4)); });
}
function s5(t){                                                   /* نشيل زيتونة */
  X.fillStyle='#FBF3DD';X.fillRect(0,0,WW,WH); const L=eio(pr(t,w(84),w(84)+1.1));
  box(120,720,720,26,13,'#E7D9B5');
  bowl(480,520,1.35,3,L>0?[2,L]:null);
  if(L>0){const x=lerp(596,820,L), y=lerp(353,110-0,L)-Math.sin(L*3.14)*90; olive(x,y,54*(1+0.25*Math.sin(L*3.14)),L*2.2);
    const k=pop(t,w(85),0.4); if(k>0) G(250,170,0.6+0.4*k,-0.08,()=>{box(-120,-70,240,140,34,C.red);T('−1',0,6,'900 96px Inter,'+FONT,C.white,'center','ltr');}); }
  const n=t<w(84)+0.9?3:2; G(160,840,1,0,()=>{box(-110,-56,220,112,30,C.ink);T(String(n),0,6,'900 80px Inter,'+FONT,C.mus,'center','ltr');});
  T('زيتونات',380,846,'900 60px '+FONT,C.ink);
}
function s6(t){                                                   /* الحسبة: زيتونة من كل وجبة ← 120 ألف دولار */
  X.fillStyle='#EAF1FB';X.fillRect(0,0,WW,WH);
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const i=r*4+c, x=150+c*220, y=150+r*170, k=pop(t,w(86)+i*0.05,0.35); if(k<=0)continue;
    const go=w(91)+i*0.22, f=eio(pr(t,go,go+0.9)); G(x,y,k,0,()=>bowl(0,0,0.34,3,f>0?[2,1]:null));
    if(f>0&&f<1) olive(lerp(x+30,480,f),lerp(y-44,640,f)-Math.sin(f*3.14)*70,16,f*5); }
  const jar=pr(t,w(91),w(102)+0.8), m=eio(pr(t,w(103)-0.2,w(104)));
  G(480,690,1,0,()=>{box(-120,-80,240,170,30,'rgba(255,255,255,.75)',C.ink,7);box(-90,-108,180,34,12,C.ink);
    X.save();rr(-112,-72,224,154,24);X.clip();const h=150*jar*(1-m);for(let i=0;i<14;i++){const yy=78-(i%7)*20-(i>6?10:0); if(78-yy<h) olive(-78+(i*53)%160,yy,17,i);}
    if(m>0)for(let i=0;i<10;i++){ if(i/10<m) coin(-70+(i%4)*46,60-Math.floor(i/4)*42,22); } X.restore(); });
  const k=pop(t,w(104)-0.05,0.45); if(k>0){const v=Math.round(120000*ease(pr(t,w(104),w(105)+0.5)));
    G(480,880,0.7+0.3*k,0,()=>{sh(22,8,0.2);box(-330,-58,660,116,36,C.ink);nsh();T('$'+v.toLocaleString('en-US'),0,6,'900 84px Inter,'+FONT,C.mus,'center','ltr');}); }
}
function s7(t){                                                   /* زيتونة فقط؟ سيحتقرها */
  X.fillStyle='#F3ECE3';X.fillRect(0,0,WW,WH);
  person(250,820,1.5,{col:'#8792A6',mood:t>w(114)?'sad':''});
  ell(660,640,170,40,'#E2D6C2');ell(660,620,150,30,C.white,C.ink,6); olive(660,588,34,0);
  const g=pop(t,w(110),0.5); if(g>0){G(700,470,g,0.5,()=>{circ(0,0,120,'rgba(255,255,255,.35)',C.ink,12);box(-14,118,28,150,12,C.ink);});}
  bubble(330,250,330,150,pop(t,w(112)),-1); if(t>w(112)+0.1) T('زيتونة بس؟',330,254,'900 54px '+FONT,C.ink);
  const xk=pr(t,w(114),w(114)+0.35); if(xk>0){line([[560,490],[760,690]],C.red,24,xk);line([[760,490],[560,690]],C.red,24,pr(t,w(114)+0.15,w(114)+0.5));}
}
function s8(t){                                                   /* زيتونة مع زيتونة مع زيتونة… تصنع الفرق */
  X.fillStyle='#EEF6E4';X.fillRect(0,0,WW,WH); const TS=[121,123,125,127], grow=eio(pr(t,w(128)-0.1,w(129)+0.5));
  TS.forEach((wi,i)=>{const k=pr(t,w(wi)-0.05,w(wi)+0.35); if(k<=0)return; const x=150+i*220, y0=lerp(-80,470,ease(k))+(k>=1?0:0);
    const h=grow*(120+i*130); if(grow>0){box(x-62,800-h,124,h,22,C.olive,C.oliveD,6);}
    olive(x,(grow>0?800-h-70:y0)+Math.sin(t*3+i)*5,60,(i-1.5)*0.2);
    if(i<3){const p=pop(t,w(wi+1)-0.05,0.3); if(p>0&&grow<0.5) T('+',x+110,470,'900 '+Math.round(90*p)+'px Inter,'+FONT,C.ink,'center','ltr');} });
  box(60,800,840,18,9,C.ink);
  if(grow>0){line([[110,740],[330,640],[550,500],[810,250]],C.teal,18,grow); if(grow>=1){X.fillStyle=C.teal;X.beginPath();X.moveTo(850,205);X.lineTo(770,232);X.lineTo(820,292);X.closePath();X.fill();}}
}
function s9(t){                                                   /* التغييرات البسيطة هي التي تغيّر الإنسان */
  X.fillStyle='#FFF6DF';X.fillRect(0,0,WW,WH); const N=6, k=pr(t,w(130),w(135)+0.6)*N, st=Math.min(N-1,Math.floor(k)), f=k-st;
  for(let i=0;i<N;i++){const a=up(t,w(130)-0.2+i*0.08); box(70+i*138,820-i*100-(a*0),150,100+i*100+60,10,i<=st?C.teal:'#CFE6E2',C.ink,6);}
  const hop=st<N-1?Math.sin(Math.min(1,f*1.6)*3.14)*46:0, x=145+(st+(st<N-1?ease(Math.min(1,f*1.6)):0))*138, y=820-(st+(st<N-1?ease(Math.min(1,f*1.6)):0))*100;
  person(x,y-hop,0.62,{col:C.mus,tie:C.ink,arm:st>=N-1?1:0});
  G(915,170,1,0,()=>{box(-6,-60,12,210,6,C.ink);X.fillStyle=C.red;X.beginPath();X.moveTo(6,-60);X.lineTo(96,-30);X.lineTo(6,0);X.closePath();X.fill();});
}
const SC=[[0,s1],[w(9)-0.15,s2],[w(20)-0.2,s3],[w(38),s4],[w(73)-0.1,s5],[w(86)-0.2,s6],[w(107)-0.25,s7],[w(117)-0.2,s8],[w(130)-0.2,s9]];

/* ---------- الكابشن: كرت أبيض، والكلمة المنطوقة عليها تمييز ---------- */
const CARDS=[]; (()=>{let cur=[];WD.forEach((x,i)=>{cur.push(i);const gap=i+1<WD.length?WD[i+1][1]-x[1]:9;if(cur.length>=4||gap>0.8||i===WD.length-1){CARDS.push(cur);cur=[];}});})();
function caption(t){ let c=null; for(const k of CARDS){ if(t>=w(k[0])-0.08) c=k; } if(!c) return;
  const a=up(t,w(c[0])-0.08,0.2); X.save(); sh(24,10,0.16); box(70,1326,940,150,40,C.white,C.ink,6); nsh();
  X.font='900 62px '+FONT; const sp=22, ws=c.map(i=>X.measureText(WD[i][0]).width), tot=ws.reduce((p,q)=>p+q,0)+sp*(c.length-1); let x=540+tot/2;
  X.globalAlpha=a; c.forEach((i,n)=>{ const on=t>=WD[i][1]-0.04&&t<(n+1<c.length?WD[c[n+1]][1]-0.04:WD[i][2]+0.35), said=t>=WD[i][1]-0.04;
    if(on){X.fillStyle=C.mus;rr(x-ws[n]-12,1401-44,ws[n]+24,88,20);X.fill();}
    T(WD[i][0],x-ws[n]/2,1404,'900 62px '+FONT,said?C.ink:'#9AA3B5'); x-=ws[n]+sp; }); X.restore(); }

/* ---------- الإطار الثابت + المشاهد ---------- */
function film(t){ if(t>=VEND) return;
  X.fillStyle=C.paper;X.fillRect(0,0,1080,1920);
  X.fillStyle='rgba(34,48,74,.07)';for(let y=40;y<1920;y+=60)for(let x=30+(y/60%2)*30;x<1080;x+=60){X.beginPath();X.arc(x,y,3.5,0,6.283);X.fill();}
  const tk=back(pr(t,0.05,0.55)); G(540,222,0.8+0.2*tk,0,()=>{X.globalAlpha=cl(tk,0,1);sh(20,8,0.2);box(-430,-58,860,116,36,C.mus,C.ink,6);nsh();T(AN.title,0,4,'900 60px '+FONT,C.ink);});
  T(AN.credit,540,310,'700 28px '+FONT,'rgba(34,48,74,.7)');
  sh(30,14,0.2);box(WX,WY,WW,WH,44,C.white);nsh();
  X.save();rr(WX,WY,WW,WH,44);X.clip();X.translate(WX,WY);
  let i=0; for(let k=0;k<SC.length;k++) if(t>=SC[k][0]) i=k;
  const s0=SC[i][0], D=0.32, q=i>0?pr(t,s0,s0+D):1;
  if(q<1){X.save();X.translate(-ease(q)*WW*0.0,0);SC[i-1][1](t);X.restore();X.save();X.translate((1-ease(q))*WW,0);SC[i][1](t);X.restore();}
  else SC[i][1](t);
  X.restore(); box(WX,WY,WW,WH,44,null,C.ink,7);
  const p=t/VEND; box(WX,WY+WH+14,WW,10,5,'rgba(34,48,74,.15)'); box(WX+WW*(1-p),WY+WH+14,WW*p,10,5,C.teal);
  caption(t);
}
SCENE_LIST.push(['film',film]);
})();
