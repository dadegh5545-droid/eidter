/* «المستحيل نوعان!» — مستحيل علينا كلنا، ومستحيل لأنك ما رحت له. */
(()=>{
const A=window.A,{C,w,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,person,bubble,check,cross,tag,star,door,sun,book,bar,arrowR}=A;
function wall(x,y,ww,h){X.save();rr(x,y,ww,h,14);X.clip();X.fillStyle='#D98A5B';X.fillRect(x,y,ww,h);X.strokeStyle=C.ink;X.lineWidth=4;
  for(let r=0;r*46<h;r++){X.beginPath();X.moveTo(x,y+r*46);X.lineTo(x+ww,y+r*46);X.stroke();for(let c=0;c*92-46<ww;c++){const xx=x+c*92-(r%2?46:0);X.beginPath();X.moveTo(xx,y+r*46);X.lineTo(xx,y+r*46+46);X.stroke();}}X.restore();box(x,y,ww,h,14,null,C.ink,6);}
function lock(x,y,s){G(x,y,s,0,()=>{X.strokeStyle=C.ink;X.lineWidth=16;X.beginPath();X.arc(0,-34,38,3.1416,0);X.stroke();box(-58,-34,116,96,20,C.mus,C.ink,6);circ(0,10,12,C.ink);box(-5,12,10,28,4,C.ink);});}
function card(x,y,n,on,k,inner){ if(k<=0)return; G(x,y,(0.7+0.3*k)*(on?1.04:1),0,()=>{X.globalAlpha*=cl(k,0,1)*(on?1:0.55);sh(22,10,0.18);box(-190,-230,380,460,40,C.white,on?C.teal:C.ink,on?10:6);nsh();
  circ(0,-150,52,on?C.teal:C.ink);num(String(n),0,-146,64,C.white); inner&&inner(); });}
function rocket(x,y,s,rot){G(x,y,s,rot,()=>{poly([[-26,30],[-58,70],[-26,60]],C.red,C.ink,5);poly([[26,30],[58,70],[26,60]],C.red,C.ink,5);ell(0,0,34,74,C.white,C.ink,6);poly([[-22,-56],[0,-100],[22,-56]],C.red,C.ink,5);circ(0,-12,14,'#9FD3E6',C.ink,5);poly([[-14,72],[0,108],[14,72]],C.mus);});}
function mic(x,y,s){G(x,y,s,0,()=>{box(-34,-110,68,120,34,C.ink);X.strokeStyle=C.ink;X.lineWidth=10;X.beginPath();X.arc(0,-40,58,0.2,2.94);X.stroke();box(-6,18,12,60,4,C.ink);box(-50,74,100,16,8,C.ink);});}
function house(x,y,s){G(x,y,s,0,()=>{box(-90,-80,180,150,10,C.white,C.ink,7);poly([[-120,-76],[0,-176],[120,-76]],C.red,C.ink,7);box(-26,-10,52,80,8,C.wood,C.ink,5);box(-74,-50,40,40,6,'#9FD3E6',C.ink,5);});}
function stars(t,n){for(let i=0;i<n;i++){X.fillStyle='rgba(255,255,255,'+(0.35+0.5*Math.abs(Math.sin(t*1.5+i)))+')';X.beginPath();X.arc((i*173)%960,(i*97)%940,2+(i%3),0,6.283);X.fill();}}

function d1(t){ bg('#EEF0FB'); tag(480,105,'المستحيل',C.ink,pop(t,0.1),70,C.white);                 /* المستحيل نوعان: مستحيل لا يفضي إليك… عليك وعلى غيرك */
  const one=t>=w(2);
  card(710,500,1,one,pop(t,w(1)-0.05),()=>{ if(one){wall(-130,-70,260,200);lock(0,60,0.9*pop(t,w(3)));} });
  card(250,500,2,false,pop(t,w(1)+0.12),()=>{txt('؟',0,60,150,C.grey);});
  tag(480,850,'عليك وعلى غيرك',C.red,pop(t,w(9)),60); }
function d2(t){ bg(C.night); stars(t,30);                                                              /* مستحيل إنك تروح للشمس وتطلع وترجع */
  sun(730,230,120,t); circ(190,790,96,'#4FA3E0',C.white,6); ell(160,770,40,26,'#6FCF7C'); ell(225,820,30,18,'#6FCF7C');
  const P=u=>[lerp(lerp(190,330,u),lerp(330,730,u),u),lerp(lerp(790,250,u),lerp(250,230,u),u)];
  for(let i=0;i<=20;i++){const p=P(i/20);circ(p[0],p[1],5,'rgba(255,255,255,.45)');}
  const g=pr(t,w(15),w(17)+0.2), bk=pr(t,w(18),w(19)+0.5), u=cl(g-bk,0,1)*0.86, p=P(u), q=P(Math.min(1,u+0.03));
  rocket(p[0],p[1],1.0,Math.atan2(q[1]-p[1],q[0]-p[0])+1.5708+(bk>0&&bk<1?3.1416:0));
  const k=pr(t,w(19)+0.2,w(19)+0.7); cross(480,500,150,k,null); tag(480,850,'مستحيل',C.red,pop(t,w(19)+0.3),64); }
function d3(t){ bg('#FDF1E3'); X.fillStyle='#EAF4F8';X.fillRect(0,0,480,940); line([[480,30],[480,910]],C.ink,6,1,[18,18]);  /* تكون هنا في الاستديو وفي مكان آخر — مكانين */
  const a=pop(t,w(24)); if(a>0)G(720,250,a,0,()=>mic(0,0,1.3)); tag(720,440,'الاستديو',C.teal,pop(t,w(26)),54);
  const b=pop(t,w(28)); if(b>0)G(240,270,b,0,()=>house(0,0,1.25)); tag(240,440,'مكان آخر',C.blue,pop(t,w(28)+0.15),54);
  person(720,900,1.15,{col:C.teal,mood:'talk',ph:t});
  const gh=up(t,w(29)); if(gh>0)person(240,900,1.15,{col:C.teal,alpha:gh*(0.3+0.15*Math.sin(t*14))});
  const k=pr(t,w(34),w(34)+0.5); cross(240,720,120,k,null); tag(480,560,'مكانين؟',C.red,pop(t,w(34)+0.1),60); }
function d4(t){ bg('#EEF0FB'); tag(480,105,'المستحيل نوعان',C.ink,pop(t,w(36)),64,C.white);           /* مستحيل لا يفضي إليك ما يجيك — طيب وش الثاني؟ */
  const two=t>=w(44), wob=two?Math.sin(t*9)*0.05*(1-pr(t,w(44),w(46)+0.6)):0;
  card(710,500,1,!two,1,()=>{wall(-130,-70,260,200);lock(0,60,0.9);});
  X.save();X.translate(250,500);X.rotate(wob);X.translate(-250,-500);card(250,500,2,two,1,()=>{txt('؟',0,60,150,two?C.red:C.grey);});X.restore();
  tag(710,850,'ما يجيك',C.red,pop(t,w(42)),56); tag(250,850,'وش الثاني؟',C.teal,pop(t,w(45)),56); }
function d5(t){ bg('#FFF6DF'); X.fillStyle='#F0E2B8';X.fillRect(0,790,960,150);                        /* ممكن لا تفضي إليه فيتحول في حقك مستحيل */
  const op=1-up(t,w(51),1.6); G(730,790,1.55,0,()=>door(0,0,1,op,C.wood));
  line([[330,870],[600,870]],C.ink,8,1,[22,22]);
  person(200,880,1.25,{col:C.grey,mood:'tired'});
  const dead=t>=w(54); if(!dead) tag(730,230,'ممكن',C.teal,pop(t,w(47)),66); else tag(730,230,'مستحيل',C.red,pop(t,w(54)),66);
  tag(215,400,'في حقك',C.ink,pop(t,w(52)),52,C.white); }
function d6(t){ bg('#F3ECE3'); X.fillStyle='#E9F6EF';X.fillRect(0,0,480,940); line([[480,30],[480,910]],C.ink,6,1,[18,18]);   /* الأول علينا كلنا — الثاني ممكن بس انت ما رحت له */
  circ(720,90,46,C.ink);num('1',720,94,58,C.white); wall(560,170,320,330);lock(720,350,1.0);
  [600,720,840].forEach((x,i)=>person(x,900,0.8,{col:[C.teal,C.blue,C.pink][i],mood:'sad'}));
  tag(720,580,'علينا كلنا',C.red,pop(t,w(57)),52);
  const k=pop(t,w(60)-0.05); if(k>0){circ(240,90,46,C.teal);num('2',240,94,58,C.white);G(300,520,1.2*k,0,()=>door(0,0,1,1,C.wood));}
  person(110,900,0.9,{col:C.grey,mood:t>w(67)?'sad':''}); line([[170,870],[250,870]],C.ink,7,1,[16,16]);
  const end=t>=w(70); if(!end){tag(240,600,'ممكن',C.teal,pop(t,w(61)),56);tag(240,720,'ما رحت له',C.ink,pop(t,w(65)),50,C.white);} else tag(240,640,'صار مستحيل',C.red,pop(t,w(70)),54); }
function d7(t){ bg('#EAF6F1');                                                                          /* حفظ القرآن… تطوير لغتك الإنجليزية… إذا ما اجتهدت ستقول مستحيل */
  const a=pop(t,w(71)-0.05); if(a>0){G(700,270,a,0,()=>book(0,0,0.95,'#1F7A5C','القرآن',C.mus));}
  tag(700,470,'حفظ القرآن',C.ink,pop(t,w(72)),50,C.white);
  if(t>w(73)){X.save();X.globalAlpha=up(t,w(73));bar(540,545,320,34,0.04);txt('الاجتهاد',700,618,40,C.grey);X.restore();}
  tag(700,720,'مستحيل',C.red,pop(t,w(79)),60);
  const b=pop(t,w(80)-0.05); if(b>0){G(260,270,b,0,()=>{book(0,0,0.95,C.blue);num('ABC',20,0,64,C.mus);});}
  tag(260,470,'الإنجليزية',C.ink,pop(t,w(82)),50,C.white);
  if(t>w(83)){X.save();X.globalAlpha=up(t,w(83));bar(100,545,320,34,0.04);txt('الاجتهاد',260,618,40,C.grey);X.restore();}
  tag(260,720,'مستحيل',C.red,pop(t,w(92)),60);
  person(480,930,0.72,{col:C.grey,mood:'sad'}); }
A.run([[0,d1],[w(13)-0.2,d2],[w(20)-0.2,d3],[w(35)-0.2,d4],[w(47)-0.2,d5],[w(56)-0.2,d6],[w(71)-0.25,d7]]);
})();
