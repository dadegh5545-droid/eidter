/* «ركل أخته… وش صار له ثاني يوم؟» — قصة يرويها النابلسي. الجديد: قطار الزواج + الشاحنة والحادث + لوحة «أمس / اليوم». */
(()=>{
const A=window.A,{C,w,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,person,bubble,check,cross,tag,star,sun,arrowR}=A;
const MAN={col:'#B5523B',tie:'#7A2E1E'}, SIS='#7E8AA2', WIFE='#C56BA4';
function lady(x,y,s,col,mood,rot){G(x,y,s,rot||0,()=>{ poly([[-72,-190],[72,-190],[106,0],[-106,0]],col,C.ink,6); circ(0,-250,74,col,C.ink,6); ell(0,-244,46,52,C.skin);
  circ(-18,-250,6,C.ink);circ(18,-250,6,C.ink); X.strokeStyle=C.ink;X.lineWidth=5;X.lineCap='round';X.beginPath(); if(mood==='sad')X.arc(0,-212,14,3.5,5.9); else X.arc(0,-234,15,0.5,2.64); X.stroke();
  if(mood==='sad'){X.fillStyle='#6FB7E8';X.beginPath();X.ellipse(-30,-226,6,10,0,0,6.283);X.fill();} });}
function ground(col){X.fillStyle=col;X.fillRect(0,820,960,120);}
function say(x,y,s,k,tail,size){ if(k<=0)return; const z=size||54; X.font='900 '+z+'px '+FONT; const ww=X.measureText(s).width+90; bubble(x,y,ww,z*2.1,k,tail); if(k>0.5)txt(s,x,y+4,z,C.ink); }
function train(x,y){G(x,y,1,0,()=>{[0,170].forEach(d=>{box(d,-80,150,80,14,C.teal,C.ink,6);box(d+20,-62,40,34,6,'#C9E8F5',C.ink,4);box(d+84,-62,40,34,6,'#C9E8F5',C.ink,4);circ(d+36,6,18,C.ink);circ(d+114,6,18,C.ink);});
  box(-130,-100,120,100,14,C.red,C.ink,6);box(-110,-140,30,44,6,C.ink);circ(-96,6,18,C.ink);circ(-40,6,18,C.ink);[0,1,2].forEach(i=>circ(-96-i*26,-170-i*22,16+i*5,'rgba(135,146,166,.5)'));});}
function truck(x,y,s,rot){G(x,y,s,rot||0,()=>{box(-60,-190,330,170,14,C.mus,C.ink,7);box(-230,-140,170,120,18,C.red,C.ink,7);box(-214,-124,70,54,8,'#C9E8F5',C.ink,5);[-170,10,190].forEach(a=>{circ(a,0,40,C.ink);circ(a,0,16,C.grey);});});}
function leg(x,y,s,col,rot){G(x,y,s,rot||0,()=>{box(-26,-170,52,170,22,col,C.ink,6);ell(-22,6,58,26,C.ink);});}
function glow(x,y,r,a){ if(a<=0)return; X.save();X.globalAlpha=a;const g=X.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,'#FFE9A8');g.addColorStop(1,'rgba(255,233,168,0)');X.fillStyle=g;X.fillRect(0,0,960,940);X.restore();}

function n1(t){ bg('#FDF1E3'); ground('#EAD9B8');                                        /* واحد عنده زوجته شابة، وأخته متقدمة بالسن عانس، فاتها قطار الزواج */
  person(480,880,1.15,MAN);
  const a=pop(t,w(2)); if(a>0){G(770,880,a,0,()=>lady(0,0,1.05,WIFE));} tag(770,470,'زوجته',WIFE,pop(t,w(2)+0.15),50);
  const b=pop(t,w(4)); if(b>0){G(190,880,b,0,()=>lady(0,0,1.05,SIS,t>=w(8)?'sad':''));} tag(190,470,'أخته',SIS,pop(t,w(4)+0.15),50);
  const k=pr(t,w(8)-0.1,w(10)+1.0); if(k>0&&k<1){train(lerp(1100,-420,k),300);} tag(480,110,'قطار الزواج فاتها',C.ink,pop(t,w(9)),52,C.white); }
function n2(t){ bg('#F8E4DC'); ground('#E6CFC2'); const kick=pr(t,w(11)-0.1,w(11)+0.25), back=pr(t,w(13),w(13)+0.5), kk=kick-back;  /* ركل أخته بقدمه، قال لها: هاتي كاسة مي! قامت جابت له كاسة مي */
  const hit=t>=w(11)+0.2, sh2=hit?Math.sin(t*40)*8*(1-pr(t,w(11)+0.2,w(11)+0.9)):0, go=pr(t,w(19),w(21));
  box(560,640,330,200,30,C.wood,C.ink,7); person(720,760,1.1,{...MAN,mood:t>=w(14)&&t<w(19)?'talk':'',ph:t});
  if(kk>0){X.save();X.translate(650,790);X.rotate(1.2*kk);leg(0,0,1,'#B5523B',1.5708);X.restore();}
  const sx=280+sh2+(go<1?Math.sin(go*3.14)*-120:0); lady(sx,880,1.05,SIS,'sad',hit&&t<w(14)?-0.08:0);
  if(hit){const z=pr(t,w(11)+0.2,w(11)+0.8); if(z<1){X.save();X.globalAlpha=1-z;star(430,720,40+50*z,C.mus,t*4);X.restore();}}
  tag(480,110,'ركل أخته!',C.red,pop(t,w(11)+0.15)*(1-up(t,w(16),0.25)),62);
  say(600,300,'كاسة مي!',pop(t,w(17))*(1-up(t,w(21)+0.6,0.3)),1,58);
  const cup=pop(t,w(21)); if(cup>0)G(430,650,cup,0,()=>{poly([[-28,-50],[28,-50],[20,40],[-20,40]],'#C9E8F5',C.ink,6);poly([[-23,-10],[23,-10],[19,36],[-19,36]],'#6FB7E8');}); }
function n3(t){ bg('#DDEFF7'); X.fillStyle='#8792A6';X.fillRect(0,700,960,240); for(let i=0;i<8;i++)box(((i*150-t*380)%1200+1200)%1200-120,812,80,14,6,C.white);   /* وهو سائق شاحنة، ثاني يوم… عمل حادث */
  sun(800,170,70,t); const cr=t>=w(33), k=pr(t,w(32),w(33));
  if(!cr)truck(lerp(520,470,k),760+Math.sin(t*22)*4,1,0); else {const z=pr(t,w(33),w(33)+0.5); truck(470,770,1,0.16*z); X.save();X.globalAlpha=1;star(250,650,90+20*Math.sin(t*20)*(1-z),C.red,t);star(300,560,50,C.mus,-t);X.restore();
    for(let i=0;i<3;i++)circ(560+i*40,500-i*50-z*40,30+i*12,'rgba(60,60,70,.45)');}
  if(cr){X.fillStyle='rgba(224,85,61,'+(0.25*(1-pr(t,w(33),w(33)+0.6)))+')';X.fillRect(0,0,960,940);}
  tag(300,110,'ثاني يوم',C.ink,pop(t,w(26)),56,C.white); tag(480,330,'حادث!',C.red,pop(t,w(33)),72); }
function n4(t){ bg('#F3ECE3'); line([[480,60],[480,880]],C.ink,6,1,[18,18]);                       /* قطعت رجله من أعلى الفخذ، التي ركل بها أخته */
  tag(720,120,'اليوم',C.ink,pop(t,w(34)-0.1),52,C.white); leg(720,640,1.9,'#B5523B'); cross(720,470,150,pr(t,w(34),w(35)+0.3),null);
  const y=pop(t,w(38)-0.1); tag(240,120,'أمس',C.ink,y,52,C.white);
  if(y>0){X.save();X.translate(300,600);X.rotate(1.0);leg(0,0,1.5,'#B5523B',1.5708);X.restore(); star(150,470,44+8*Math.sin(t*9),C.mus,t*2); tag(240,780,'ركل بها أخته',C.red,pop(t,w(39)),50);}
  arrowR(600,300,360,300,C.red,12,pr(t,w(38),w(40))); tag(720,860,'نفس الرِّجل',C.red,pop(t,w(38)),50); }
function n5(t){ bg(C.night); for(let i=0;i<30;i++){X.fillStyle='rgba(255,255,255,'+(0.3+0.5*Math.abs(Math.sin(t*1.5+i)))+')';X.beginPath();X.arc((i*173)%960,(i*97)%900,2+(i%3),0,6.283);X.fill();}   /* الله كبير! أوعك تغلط مع الله */
  glow(480,380,560,0.5+0.15*Math.sin(t*3)); const k=pop(t,w(42)-0.05,0.5);
  G(480,360,0.8+0.2*k,0,()=>{X.globalAlpha*=cl(k,0,1);sh(24,10,0.25);box(-360,-130,720,260,44,C.white,C.mus,8);nsh();T('الله كبير',0,6,'900 130px '+FONT,C.ink,'center','rtl');});
  tag(480,650,'أوعك تغلط مع الله',C.red,pop(t,w(45)),60); }
A.run([[0,n1],[w(11)-0.25,n2],[w(23)-0.2,n3],[w(34)-0.2,n4],[w(42)-0.2,n5]]);
})();
