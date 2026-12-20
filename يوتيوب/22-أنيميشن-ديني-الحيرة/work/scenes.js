/* «مين أكثر واحد يحتار؟» — المطعم والحيرة ثم دعاء «اللهم اهدني وسددني». لا يُرسم أي نبي أو صحابي. */
(()=>{
const A=window.A,{C,w,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,person,bubble,bulb,check,cross,tag,coin,heart,star,book,target,arrowR,plate,menu,crescent,qmarks}=A;
function floor(wall,fl){bg(wall);X.fillStyle=fl;X.fillRect(0,700,960,240);}
function wallet(x,y,s,n){G(x,y,s,0,()=>{box(-120,-74,240,148,26,C.wood,C.ink,7);box(-120,-74,240,56,22,'#A0652F',C.ink,7);circ(70,-18,18,C.mus,C.ink,5);for(let i=0;i<n;i++)coin(-60+i*46,-110-(i%2)*14,24);});}
function mosque(x,y,s){G(x,y,s,0,()=>{const c='#2F467A';X.fillStyle=c;X.fillRect(-260,-150,520,160);X.beginPath();X.arc(0,-150,130,3.1416,0);X.fill();X.fillRect(-8,-320,16,50);
  X.fillRect(220,-380,60,390);X.beginPath();X.arc(250,-380,36,3.1416,0);X.fill();X.fillRect(244,-450,12,40);X.fillRect(206,-290,88,16);
  X.fillStyle=C.mus;[-170,-60,60,170].forEach(a=>{rr(a-26,-90,52,100,26);X.fill();});});}

function e1(t){ bg('#FDF1E3'); const strong=up(t,w(9),0.4);                       /* أكثر الناس تشتتًا؟ … الذي يشعر أنه قادر */
  person(480,880,1.55,{col:C.blue,mood:strong>0.5?'':'wow',arm:strong,armL:strong});
  if(strong<1){X.save();X.globalAlpha=(1-strong)*up(t,w(3));qmarks(480,380,t,5,300);X.restore();}
  tag(480,110,'أكثر الناس تشتتًا؟',C.ink,pop(t,w(3))*(1-up(t,w(8),0.3)),58,C.white);
  tag(480,110,'يشعر أنه قادر!',C.mus,pop(t,w(9)),62,C.ink);
  if(strong>0.5){star(160,330,54,C.mus,t*0.6);star(800,330,54,C.mus,-t*0.6);} }
function e2(t){ floor('#FBEFD9','#EAD9B8');                                        /* يروح مطعم وعنده ضغط وسكر وكوليسترول… لا يحتار */
  person(230,760,1.25,{col:C.grey,mood:'sad'}); box(40,760,420,44,20,C.wood,C.ink,6); box(90,800,34,130,8,C.wood,C.ink,6); box(376,800,34,130,8,C.wood,C.ink,6);
  tag(210,120,'مطعم',C.teal,pop(t,w(17)),58);
  const hide=up(t,w(26)-0.2,0.3); X.save();X.globalAlpha=1-hide*0.0;
  tag(720,110,'ضغط',C.red,pop(t,w(19)),56);tag(720,222,'سكر',C.red,pop(t,w(20)),56);tag(720,334,'كوليسترول',C.red,pop(t,w(21)),56);X.restore();
  const mk=pop(t,w(26)-0.1,0.45); if(mk>0){ const xs=[0,1,2,4].reduce((o,i,n)=>{o[i]=up(t,w(31)+n*0.28,0.3);return o;},[]);
    G(720,640,0.86*mk,0,()=>menu(0,0,1,5,xs,t>w(34)?3:-1)); check(900,683,36,pop(t,w(36))); } }
function e3(t){ bg('#F3ECE3');                                                      /* ما عنده فلوس كثيرة وعنده المشاكل الصحية… فطبقه معروف */
  const a=pop(t,w(41)); if(a>0)G(250,300,a,0,()=>wallet(0,0,1.2,1));
  const b=pop(t,w(45)); if(b>0){G(700,300,b,0,()=>heart(0,0,2.2,'#C9CFDA'));cross(770,360,40,pop(t,w(47)));}
  const p=pop(t,w(49)-0.05,0.5); if(p>0){G(480,720,p,0,()=>plate(0,0,1.5));check(700,640,52,pop(t,w(50)));tag(250,860,'طبق واحد',C.teal,pop(t,w(50)),52);} }
function e4(t){ bg('#EAF6F1');                                                      /* اللي عنده فلوس وفي خير وعافية… يدخل هو اللي يحتار */
  for(let i=0;i<7;i++){const k=pop(t,w(53)+i*0.07,0.3); if(k>0)coin(90+(i%4)*84+(i>3?42:0),290-(i>3?74:0),42*k);}
  const h=pop(t,w(57)); if(h>0){G(480,220,h,0,()=>heart(0,0,1.9));check(560,280,36,pop(t,w(62)));}
  const en=up(t,w(63),0.7), conf=t>w(66); person(lerp(1150,760,en),880,1.3,{col:C.mus,tie:C.ink,mood:conf?'wow':''});
  const mk=pop(t,w(64),0.45); if(mk>0)G(300,640,0.9*mk,0,()=>menu(0,0,1,6,null,conf?Math.floor(t*7)%6:-1));
  if(conf){X.save();X.globalAlpha=up(t,w(66));qmarks(760,430,t,4,150);X.restore();} }
function e5(t){ bg('#EEF0FB'); person(480,900,1.0,{col:C.mus,tie:C.ink,mood:'wow'});      /* قادر على كل هذه الأشياء */
  const P=[[130,170],[300,110],[480,90],[660,110],[830,170]];
  P.forEach(([x,y],i)=>{const k=up(t,w(69)+i*0.3,0.35); if(k<=0)return; arrowR(480,560,lerp(480,x,0.78),lerp(560,y+70,0.78),C.ink,8,k);
    const q=pop(t,w(69)+i*0.3+0.2); if(q>0)G(x,y,q,0,()=>{circ(0,0,62,C.white,C.ink,6); if(i===0)coin(0,0,34); else if(i===1)heart(0,4,0.75); else if(i===2)star(0,0,40); else if(i===3)bulb(0,6,0.6,1); else book(0,0,0.26,C.teal);});});
  if(t>w(79)){X.save();X.globalAlpha=up(t,w(79));qmarks(480,470,t,3,120);X.restore();} }
function e6(t){ bg(C.night);                                                        /* الحيرة… النبي ﷺ دلّ عليًّا */
  for(let i=0;i<26;i++){const x=(i*173)%960,y=(i*97)%480,r=2+(i%3);X.fillStyle='rgba(255,255,255,'+(0.4+0.5*Math.abs(Math.sin(t*1.5+i)))+')';X.beginPath();X.arc(x,y,r,0,6.283);X.fill();}
  crescent(730,170,84,C.mus); X.fillStyle='#22345C';X.fillRect(0,820,960,120); mosque(430,822,1.15);
  const g=up(t,w(93),0.8); if(g>0){X.save();X.globalAlpha=0.28*g;const gr=X.createRadialGradient(430,560,10,430,560,520);gr.addColorStop(0,'#FFE9A8');gr.addColorStop(1,'rgba(255,233,168,0)');X.fillStyle=gr;X.fillRect(0,0,960,940);X.restore();}
  const q=1-up(t,w(93),0.5); if(q>0){X.save();X.globalAlpha=q*up(t,w(88));qmarks(480,300,t,4,260,'#FFFFFF');X.restore();} }
function e7(t){ bg('#FFF6DF');                                                      /* قل: اللهم اهدني وسددني — بمعنى أن أصيب الهدف */
  const k=pop(t,w(100)-0.15,0.5); G(480,270,0.85+0.15*k,0,()=>{X.globalAlpha*=cl(k,0,1);sh(24,10,0.18);box(-410,-200,820,400,44,C.white,C.ink,7);nsh();box(-386,-176,772,352,30,null,C.mus,5);
    [[-386,-176],[386,-176],[-386,176],[386,176]].forEach(([a,b])=>circ(a,b,14,C.mus,C.ink,4));
    const ws=[['اللهم',185,-70,101],['اهدني',-185,-70,102],['وسددني',0,80,103]];
    ws.forEach(([s,x,y,i])=>{const a=up(t,w(i)-0.05,0.35); if(a>0){X.save();X.globalAlpha*=a;T(s,x,y+(1-a)*30,'900 104px '+FONT,i===103?C.teal:C.ink,'center','rtl');X.restore();}}); });
  const tg=pop(t,w(104),0.45); if(tg>0)G(300,740,tg,0,()=>target(0,0,150));
  const f=cl((t-w(106))/Math.max(0.3,w(107)-w(106)+0.25),0,1); if(f>0){arrowR(930,600,lerp(930,318,f),lerp(600,733,f),C.ink,12,1);}
  if(f>=1){const b=pr(t,w(107)+0.25,w(107)+0.9);X.strokeStyle='rgba(42,157,143,'+(1-b)+')';X.lineWidth=12*(1-b)+2;X.beginPath();X.arc(300,740,150+b*120,0,6.283);X.stroke();check(600,740,60,pop(t,w(107)+0.3));tag(720,860,'أصيب الهدف',C.teal,pop(t,w(107)+0.3),50);} }
A.run([[0,e1],[w(12)-0.2,e2],[w(39)-0.2,e3],[w(51)-0.2,e4],[w(67)-0.2,e5],[w(84)-0.2,e6],[w(100)-0.25,e7]]);
})();
