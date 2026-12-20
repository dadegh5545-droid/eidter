/* «دعوة أم غيّرت حياة ولدها!» — العابد جريج وأمه (بدر المشاري). الجديد: ميزان «أمي / صلاتي». */
(()=>{
const A=window.A,{C,w,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,person,bubble,check,cross,tag,heart,star}=A;
const MOM='#6A548F';
function mom(x,y,s,o={}){G(x,y,s,o.rot||0,()=>{ const col=o.col||MOM, a=o.arms||0;
  if(a>0)[-1,1].forEach(d=>{X.strokeStyle=col;X.lineWidth=30;X.lineCap='round';X.beginPath();X.moveTo(d*60,-150);X.lineTo(d*(60+50*a),-150-150*a);X.stroke();circ(d*(60+50*a),-150-150*a-16,20,C.skin);});
  poly([[-72,-190],[72,-190],[106,0],[-106,0]],col,C.ink,6); circ(0,-250,74,col,C.ink,6); ell(0,-244,46,52,C.skin);
  const m=o.mood||''; circ(-18,-250,6,C.ink);circ(18,-250,6,C.ink);
  if(m==='angry'){line([[-32,-272],[-8,-262]],C.ink,6);line([[32,-272],[8,-262]],C.ink,6);}
  X.strokeStyle=C.ink;X.lineWidth=5;X.lineCap='round';X.beginPath();
  if(m==='sad'||m==='angry')X.arc(0,-212,14,3.5,5.9); else if(m==='call')X.ellipse(0,-224,10,7+5*Math.abs(Math.sin((o.ph||0)*9)),0,0,6.283); else X.arc(0,-234,15,0.5,2.64); X.stroke(); });}
function tower(x,y,s,inside,crack){G(x,y,s,0,()=>{ poly([[-150,0],[-128,-470],[128,-470],[150,0]],'#D8B27A',C.ink,7);
  X.fillStyle='#B98C55';X.beginPath();X.arc(0,-470,140,3.1416,0);X.closePath();X.fill();X.strokeStyle=C.ink;X.lineWidth=7;X.stroke();
  X.fillStyle='#3A2C22';X.beginPath();X.moveTo(-58,-250);X.lineTo(-58,-350);X.arc(0,-350,58,3.1416,0);X.lineTo(58,-250);X.closePath();X.fill();X.stroke();
  if(inside){X.save();X.beginPath();X.rect(-56,-408,112,158);X.clip();circ(0,-300,40,C.skin,C.ink,5);X.fillStyle=C.ink;X.beginPath();X.arc(0,-308,40,3.3,6.12);X.closePath();X.fill();box(-52,-262,104,60,20,C.olive,C.ink,5);X.restore();}
  box(-40,-120,80,120,10,'#8A5A2B',C.ink,6); [[-90,-180],[84,-420],[-70,-430]].forEach(([a,b])=>box(a,b,30,14,5,'rgba(0,0,0,.12)'));
  if(crack>0)line([[60,-470],[30,-380],[80,-300],[40,-210],[90,-120],[60,0]],C.ink,8,crack); });}
function call(x,y,s,k,tail,size){ if(k<=0)return; bubble(x,y,(size||54)*5.4,(size||54)*2.2,k,tail); if(k>0.5)txt(s,x,y+4,size||54,C.ink); }
function scale(x,y,tilt,kR,kL,pick){G(x,y,1,0,()=>{ box(-9,0,18,210,6,C.ink); box(-70,200,140,22,10,C.ink); circ(0,0,18,C.mus,C.ink,6);
  const ex=250*Math.cos(tilt), ey=250*Math.sin(tilt); line([[-ex,-ey],[ex,ey]],C.ink,12);
  [[1,'أمي',kR,MOM],[-1,'صلاتي',kL,C.teal]].forEach(([d,s,k,col])=>{const px=d*ex,py=d*ey; line([[px,py],[px-70,py+120]],C.ink,5);line([[px,py],[px+70,py+120]],C.ink,5);
    ell(px,py+124,96,22,C.white,C.ink,6); tag(px,py+62,s,col,k,46); if(pick&&d===-1)check(px+110,py+10,30,pick); }); });}
function clock(x,y,r,t){circ(x,y,r,C.white,C.ink,8);for(let i=0;i<12;i++){const a=i*0.5236;line([[x+Math.cos(a)*r*0.8,y+Math.sin(a)*r*0.8],[x+Math.cos(a)*r*0.9,y+Math.sin(a)*r*0.9]],C.ink,4);}
  line([[x,y],[x+Math.cos(t*2-1.57)*r*0.66,y+Math.sin(t*2-1.57)*r*0.66]],C.red,8);line([[x,y],[x+Math.cos(t*0.3)*r*0.42,y+Math.sin(t*0.3)*r*0.42]],C.ink,10);circ(x,y,9,C.ink);}
function ground(col){X.fillStyle=col;X.fillRect(0,820,960,120);}
function stars(t,n){for(let i=0;i<n;i++){X.fillStyle='rgba(255,255,255,'+(0.35+0.5*Math.abs(Math.sin(t*1.5+i)))+')';X.beginPath();X.arc((i*173)%960,(i*97)%620,2+(i%3),0,6.283);X.fill();}}

function g1(t){ bg('#FDF1E3'); ground('#EAD9B8');                                   /* هذا جريج… وحيد أمه… صار في الصومعة يتعبد وترك أمه */
  const go=A.cl((t-w(17))/Math.max(0.6,w(21)-w(17)),0,1), lv=go*go*(3-2*go);
  const tw=pop(t,w(17)-0.15,0.5); if(tw>0)G(190,822,0.86*tw,0,()=>tower(0,0,1,lv>=1));
  mom(740,870,1.25,{mood:t>=w(21)?'sad':''}); tag(740,390,'أمه',MOM,pop(t,w(3)),54);
  if(lv<1){person(lerp(470,200,lv),870,1.15*(1-0.4*lv),{col:C.olive,tie:C.oliveD}); tag(470,440,'جريج',C.olive,pop(t,w(1))*(1-up(t,w(17),0.25)),54);}
  const h=pop(t,w(10)); if(h>0&&lv<0.05)G(608,640,h*(1+0.06*Math.sin(t*8)),0,()=>heart(0,0,1.1));
  tag(480,110,'وحيد أمه',C.mus,pop(t,w(11))*(1-up(t,w(17),0.25)),60,C.ink);
  tag(190,110,'الصومعة',C.wood,pop(t,w(19)),52); }
function g2(t){ bg('#EAF4F8'); ground('#D9E6DA'); G(250,822,0.92,0,()=>tower(0,0,1,true));     /* وجت أمه تناديه: يا جريج! هو يسمعها ويصلي: الله أكبر */
  const en=up(t,w(23)-0.1,0.6); mom(lerp(1100,740,en),870,1.15,{mood:t>=w(26)&&t<w(28)?'call':'',ph:t});
  call(600,300,'يا جريج!',pop(t,w(26)),1,56);
  if(t>=w(28)){const k=pr(t,w(28),w(29)+0.5);for(let i=0;i<3;i++){X.strokeStyle='rgba(34,48,74,'+(0.5*(1-k))+')';X.lineWidth=6;X.beginPath();X.arc(420,470,40+i*26+k*30,2.4,3.9);X.stroke();}}
  tag(250,120,'الله أكبر',C.teal,pop(t,w(31)),56); }
function g3(t){ bg('#FFF6DF');                                                          /* فأسمع أمي تناديني، فأقول: أمي وصلاتي؟ فغلّبت أن صلاتي أولى */
  const dec=up(t,w(41),0.7), tilt=(1-dec)*0.16*Math.sin(t*4.2)+dec*(-0.2);
  person(480,940,1.15,{col:C.olive,tie:C.oliveD,mood:dec>0.5?'':'wow'});
  scale(480,300,tilt,pop(t,w(38)),pop(t,w(39)),pop(t,w(44)));
  if(dec<1){X.save();X.globalAlpha=(1-dec)*up(t,w(37));T('؟',480,160,'900 110px '+FONT,C.red);X.restore();}
  tag(480,110,'صلاتي أولى',C.teal,pop(t,w(43)),58); }
function g4(t){ bg('#EAF4F8'); ground('#D9E6DA'); G(250,822,0.92,0,()=>tower(0,0,1,true));       /* يا جريج! يا جريج! … فأترك أمي وأقعد في صلاتي. زعلت أمه وراحت */
  const out=eio(pr(t,w(60),w(61)+0.9)); mom(lerp(740,1120,out),870,1.15,{mood:t>=w(59)?'sad':(t<w(49)?'call':''),ph:t});
  const fade=1-up(t,w(53),0.3); X.save();X.globalAlpha=fade; call(610,250,'يا جريج!',pop(t,w(45)),1,54); call(560,420,'يا جريج!',pop(t,w(47)),1,54); X.restore();
  tag(250,120,'في صلاتي',C.teal,pop(t,w(57)),54); if(t<w(59))cross(610,330,90,pr(t,w(54),w(54)+0.5),null);
  tag(700,330,'زعلت',MOM,pop(t,w(59)),56); }
function g5(t){ bg('#F8E4DC'); ground('#E6CFC2'); G(250,822,0.92,0,()=>tower(0,0,1,true));       /* جت المرة الثالثة: جريج! فغضبت */
  G(820,130,pop(t,w(64)),0,()=>{circ(0,0,70,C.red,C.ink,6);num('3',0,4,84,C.white);}); tag(560,130,'المرة الثالثة',C.ink,pop(t,w(63)),50,C.white);
  const ang=t>=w(67), sx=ang?Math.sin(t*40)*6*(1-pr(t,w(67),w(67)+0.7)):0;
  mom(740+sx,870,1.15,{mood:ang?'angry':(t>=w(66)?'call':''),ph:t,col:ang?'#8E3B46':MOM});
  call(590,330,'جريج!',pop(t,w(66))*(ang?1-up(t,w(67),0.25):1),1,60);
  if(ang){const k=pop(t,w(67),0.35);[[610,470,-0.5],[880,450,0.5],[740,400,0]].forEach(([a,b,r])=>G(a,b,k,r,()=>poly([[8,-50],[-24,6],[-2,6],[-12,50],[28,-12],[6,-12]],C.red,C.ink,5)));tag(500,330,'فغضبت',C.red,pop(t,w(67)+0.2),60);} }
function g6(t){ bg(C.night); stars(t,34); X.fillStyle='#22345C';X.fillRect(0,820,960,120);          /* قالت: اللهم لا تمته حتى… — دعاء صعب! */
  G(190,822,0.8,0,()=>{X.globalAlpha=0.9;tower(0,0,1,true,pr(t,w(75),w(81)+0.4));});
  const up2=up(t,w(69)-0.1,0.5); mom(680,880,1.3,{arms:up2,mood:'angry',col:'#8E3B46'});
  [w(69),w(75)].forEach(s=>{const k=pr(t,s,s+2.2); if(k>0&&k<1){X.save();X.globalAlpha=Math.sin(k*3.14)*0.8;const y=lerp(430,40,k);X.strokeStyle='#FFE9A8';X.lineWidth=10;X.lineCap='round';[-70,0,70].forEach(d=>{X.beginPath();X.moveTo(680+d,y+90);X.lineTo(680+d,y);X.stroke();});X.restore();}});
  const gl=up(t,w(69),1.2); X.save();X.globalAlpha=0.3*gl;const gr=X.createRadialGradient(680,60,10,680,60,460);gr.addColorStop(0,'#FFE9A8');gr.addColorStop(1,'rgba(255,233,168,0)');X.fillStyle=gr;X.fillRect(0,0,960,940);X.restore();
  tag(300,140,'دعاء صعب!',C.red,pop(t,w(82)),62); }
function g7(t){ bg('#FDF1E3'); ground('#EAD9B8');                                                  /* الأمهات انتبهي! … رح الله يعميك! يفقرك! يبتليك! — لا، أعوذ بالله */
  const ang=t>=w(90)&&t<w(108); mom(760,880,1.15,{mood:ang?'angry':'',col:ang?'#8E3B46':MOM});
  person(180,880,0.72,{col:C.blue,tie:C.blue,mood:t>=w(99)&&t<w(109)?'sad':''});
  tag(480,110,'انتبهي!',C.red,pop(t,w(88))*(1-up(t,w(97),0.25)),66);
  [[101,'يعميك',300],[104,'يفقرك',430],[107,'يبتليك',560]].forEach(([i,s,y])=>tag(470,y,s,C.red,pop(t,w(i)-0.05),58));
  cross(470,430,190,pr(t,w(108),w(108)+0.45),null); tag(480,110,'لا! أعوذ بالله',C.ink,pop(t,w(108)),58,C.white); }
function g8(t){ bg('#EAF6F1'); ground('#CFE6DA'); const late=t>=w(123), reg=t>=w(131);              /* ادعي له بالهداية… لا تدعوا على أبنائكم، فقد توافق ساعة استجابة وتندمون */
  const gl=up(t,w(112),0.8)*(late?1-up(t,w(123),0.4):1); X.save();X.globalAlpha=0.5*gl;const gr=X.createRadialGradient(480,330,10,480,330,420);gr.addColorStop(0,'#FFE9A8');gr.addColorStop(1,'rgba(255,233,168,0)');X.fillStyle=gr;X.fillRect(0,0,960,940);X.restore();
  mom(740,880,1.15,{arms:late?0:up(t,w(111)-0.1,0.5),mood:reg?'sad':''}); person(230,880,0.72,{col:C.blue,tie:C.blue,mood:reg?'sad':''});
  if(!late){tag(480,330,'بالهداية',C.teal,pop(t,w(112)),70); const s=pop(t,w(115)); if(s>0){star(300,180,46*s,C.mus,t*0.7);star(660,170,36*s,C.mus,-t*0.7);G(480,540,s,0,()=>heart(0,0,1.1));}}
  else { tag(480,110,'لا تدعوا على أبنائكم',C.ink,pop(t,w(123)),50,C.white);
    const c=pop(t,w(128)-0.05); if(c>0)G(250,330,c,0,()=>clock(0,0,96,t)); tag(560,300,'ساعة استجابة',C.mus,pop(t,w(129)),52,C.ink); tag(560,440,'وتندمون',C.red,pop(t,w(131)),58); } }
A.run([[0,g1],[w(23)-0.2,g2],[w(33)-0.2,g3],[w(45)-0.2,g4],[w(62)-0.2,g5],[w(68)-0.2,g6],[w(84)-0.2,g7],[w(111)-0.2,g8]]);
})();
