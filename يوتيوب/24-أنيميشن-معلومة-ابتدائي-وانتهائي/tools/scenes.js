/* «أنت ابتدائي ولا انتهائي؟» — الابتدائي (خردلي) يتحمس بالبداية ويوقف، والانتهائي (تركوازي) يخاف يبدأ بس يكمل. */
(()=>{
const A=window.A,{C,w,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,person,check,cross,tag,star,battery,bar,arrowR}=A;
const S={col:C.mus,tie:C.ink}, F={col:C.teal};
function bolt(x,y,s,k){ if(k<=0)return; G(x,y,s*(0.5+0.5*k),0.2,()=>poly([[10,-60],[-30,6],[-4,6],[-16,60],[34,-14],[6,-14]],C.mus,C.ink,5));}
function tree(x,y,s){G(x,y,s,0,()=>{box(-26,-40,52,220,14,C.wood,C.ink,6);[[-90,-90,90],[0,-150,110],[90,-90,90],[0,-60,100]].forEach(([a,b,r])=>circ(a,b,r,C.leaf));
  X.strokeStyle=C.ink;X.lineWidth=6;X.beginPath();X.arc(0,-110,170,3.5,5.92);X.stroke();[[-100,-90],[-30,-170],[60,-150],[110,-70],[10,-70],[-60,-30]].forEach(([a,b])=>circ(a,b,20,C.red,C.ink,4));});}
function loop(x,y,r,t){G(x,y,1,t*1.6,()=>{X.strokeStyle=C.grey;X.lineWidth=16;X.lineCap='round';[0,3.1416].forEach(a=>{X.beginPath();X.arc(0,0,r,a+0.3,a+2.6);X.stroke();const e=a+2.6;G(Math.cos(e)*r,Math.sin(e)*r,1,e+1.5708,()=>poly([[26,0],[-12,-22],[-12,22]],C.grey));});});}
function track(k,done){bar(110,90,740,44,k,done?C.teal:C.mus);G(84,112,1,0,()=>{box(-5,-70,10,96,4,C.ink);poly([[5,-70],[62,-50],[5,-30]],C.red);});}
function piece(x,y,col,lab){G(x,y,1,0,()=>{sh(16,6,0.18);box(-150,-64,300,128,30,col,C.ink,6);nsh();T(lab,0,4,'900 52px '+FONT,col===C.mus?C.ink:C.white,'center','rtl');});}

function f1(t){ bg('#FDF1E3'); line([[480,60],[480,880]],C.ink,6,1,[18,18]);                       /* بعض الناس ابتدائي وبعضهم انتهائي */
  const a=up(t,w(1)); person(710,860+(1-a)*400,1.4,S); tag(710,160,'ابتدائي',C.mus,pop(t,w(4)),66,C.ink);
  const b=up(t,w(6)); person(250,860+(1-b)*400,1.4,F); tag(250,160,'انتهائي',C.teal,pop(t,w(9)),66); }
function f2(t){ bg('#FFF6DF');                                                                       /* الابتدائيون ينشطون في البداية: يتحمس ×4، يدخل ×4 */
  let k=0.06*up(t,w(17)); [24,25,26,27].forEach(i=>k+=0.185*up(t,w(i),0.28)); track(k,false);
  txt('المشروع',480,190,44,C.grey);
  const hopI=[24,25,26,27].map(i=>pr(t,w(i),w(i)+0.28)), hop=Math.max(...hopI.map(h=>h<1?Math.sin(h*3.14):0));
  const hype=[20,21,22,23].map(i=>pr(t,w(i),w(i)+0.4)), hy=Math.max(...hype.map(h=>h<1?Math.sin(h*3.14):0));
  const x=lerp(800,300,k/0.8);
  for(let i=0;i<4;i++){X.globalAlpha=0.5;line([[x+110+i*26,640+i*46],[x+190+i*40,640+i*46]],C.mus,10);X.globalAlpha=1;}
  person(x,880-hop*70,1.3,{col:C.mus,tie:C.ink,arm:0.6+0.4*hy,armL:0.6+0.4*hy,mood:hy>0.1?'wow':''});
  G(190,400,0.85*(1+0.12*hy),0,()=>battery(0,0,1,1,C.teal)); txt('الحماس',190,490,42,C.ink);
  [20,21,22,23].forEach((i,n)=>bolt(330+n*70,330+((n%2)*90),1.1,pop(t,w(i),0.3)*(1-pr(t,w(i)+0.5,w(i)+0.8))));
  tag(790,300,'يتحمس!',C.mus,pop(t,w(20)),56,C.ink); }
function f3(t){ bg('#F3ECE3'); track(0.8,false);                                                      /* جاء وقت القطاف وقف، وملّ وتعب وحسّ بالروتين */
  const tr=pop(t,w(33)-0.1,0.5); if(tr>0)G(170,700,tr,0,()=>tree(0,0,1.0)); tag(170,330,'القطاف',C.teal,pop(t,w(34)),54);
  const tired=t>=w(36); person(470,880,1.3,{col:C.mus,tie:C.ink,mood:tired?'tired':'',rot:tired?0.08*up(t,w(36)):0});
  tag(470,330,'وقف!',C.red,pop(t,w(35)),60);
  const lv=1-0.88*pr(t,w(36),w(38)); G(770,330,0.9,0,()=>battery(0,0,1,lv)); txt('الحماس',770,420,42,C.ink);
  const lp=pop(t,w(39)-0.05); if(lp>0){G(770,640,lp,0,()=>loop(0,0,74,t));tag(770,790,'روتين',C.grey,pop(t,w(39)),52);} }
function f4(t){ bg('#EEF0FB'); line([[700,60],[700,900]],C.ink,7,1,[20,18]);                          /* الانتهائي يخاف من البداية: ما يحب يبدأ/يجدد/يخاطر */
  tag(700,120,'البداية',C.ink,pop(t,w(45)),54,C.white);
  const sh2=t>=w(43)?Math.sin(t*34)*5:0; person(840+sh2,880,1.2,{col:C.teal,mood:t>=w(43)?'wow':''});
  [[50,'يبدأ'],[53,'يجدد'],[56,'يخاطر']].forEach(([i,s],n)=>{const y=330+n*170,k=pop(t,w(i)-0.15); tag(380,y,s,C.white,k,64,C.ink); cross(160,y,46,pop(t,w(i)+0.1)); }); }
function f5(t){ bg('#EAF6F1'); const k=eio(pr(t,w(59),w(60)+1.0)); track(k,true);                      /* لكنه إذا بدأ استمر */
  person(lerp(840,200,k),880+Math.sin(t*10)*6*(k>0&&k<1?1:0),1.3,{col:C.teal,arm:k>=1?1:0});
  tag(480,380,'استمر',C.teal,pop(t,w(60)),72); check(84,220,44,pop(t,w(60)+1.0)); }
function f6(t){ bg('#FFF6DF'); const run=eio(pr(t,w(71),w(74))), go=eio(pr(t,w(77),w(78)+0.7)); track(0.8+0.2*go,go>0);   /* الانتهائي يستفيد من انقطاع نفس الابتدائي فيكمل مشروعه */
  tag(480,230,'من نِعَم الله',C.mus,pop(t,w(63)),58,C.ink);
  person(330,880,1.2,{col:C.mus,tie:C.ink,mood:'tired',rot:0.07}); G(300,440,0.6,0,()=>battery(0,0,1,0.1));
  const fx=lerp(lerp(1100,500,run),150,go); person(fx,880+Math.sin(t*10)*5*((run>0&&run<1)||(go>0&&go<1)?1:0),1.2,{col:C.teal,arm:go>=1?1:0});
  const give=pr(t,w(75),w(76)+0.3), bx=lerp(400,fx-70,give), by=lerp(690,700,give); G(bx,by,1,0.5,()=>box(-12,-50,24,100,12,C.red,C.ink,5));
  tag(630,390,'يكمل المشروع',C.teal,pop(t,w(77)),54); check(84,220,44,pop(t,w(78)+0.7)); }
function f7(t){ bg('#FDF1E3'); track(1,true); check(84,220,44,1);                                      /* الابتدائي يحتاج واحد معه انتهائي فيعينه ويسانده */
  const j=eio(pr(t,w(82),w(85)+0.2)); piece(lerp(820,632,j),330,C.mus,'ابتدائي'); piece(lerp(140,328,j),330,C.teal,'انتهائي');
  if(j>=1){const b=pr(t,w(85)+0.2,w(85)+0.9);X.strokeStyle='rgba(242,180,65,'+(1-b)+')';X.lineWidth=12*(1-b)+2;rr(170-b*30,256-b*30,620+b*60,148+b*60,36);X.stroke();}
  const hi=up(t,w(86)); person(620,890,1.15,{col:C.mus,tie:C.ink,armL:hi}); person(340,890,1.15,{col:C.teal,arm:hi});
  tag(480,460,'يعينه ويسانده',C.ink,pop(t,w(86)),54,C.white); }
A.run([[0,f1],[w(10)-0.2,f2],[w(28)-0.2,f3],[w(40)-0.2,f4],[w(57)-0.2,f5],[w(61)-0.2,f6],[w(79)-0.2,f7]]);
})();
