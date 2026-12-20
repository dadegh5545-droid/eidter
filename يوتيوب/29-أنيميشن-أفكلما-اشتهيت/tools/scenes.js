/* «4 أسئلة تصحّيك!» — أفكلما اشتهيت اشتريت؟ … الجديد: درج من 4 درجات (الصبر، التقوى، المقاومة، التوبة) يطلعه درجة مع كل جواب وينتهي بباب النور. */
(()=>{
const A=window.A,{C,w,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,person,bubble,check,cross,tag,star,door,battery,coin,arrowR,crescent}=A;
const M={col:C.teal}, ST=['الصبر','التقوى','المقاومة','التوبة'];
function ground(col){X.fillStyle=col;X.fillRect(0,820,960,120);}
function glow(x,y,r,a,col){ if(a<=0)return; X.save();X.globalAlpha=a;const g=X.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,col||'#FFE9A8');g.addColorStop(1,'rgba(255,233,168,0)');X.fillStyle=g;X.fillRect(0,0,960,940);X.restore();}
function bag(x,y,s,col,k){ if(k<=0)return; G(x,y,s*k,0,()=>{X.strokeStyle=C.ink;X.lineWidth=6;X.beginPath();X.arc(0,-120,34,3.1416,0);X.stroke();box(-60,-120,120,120,10,col,C.ink,6);line([[-60,-86],[60,-86]],C.ink,4);});}
function spot(i){return i<0?[900,820]:[780-165*i,735-85*i];}
function stairs(t,k,wi){ const last=k===3, hit=t>=w(wi), j=pr(t,w(wi),w(wi)+0.4);
  bg(last?'#FFF6DF':'#EEF0FB'); ground(last?'#EAD9B8':'#D9DDF0');
  if(last)glow(116,380,560,0.75*up(t,w(wi),0.7));
  box(30,480,172,340,0,'#E7DFD0',C.ink,6); door(116,480,0.72,last?up(t,w(wi)+0.2,0.7):0,C.wood);
  for(let i=0;i<4;i++){const x=780-165*i,top=735-85*i,on=i<k||(i===k&&hit); box(x-82,top,165,820-top,0,on?C.mus:'#E7DFD0',C.ink,6); txt(ST[i],x,top+44,i===2?30:34,on?C.ink:C.grey);}
  const a=spot(k-1),b=spot(k), e=eio(j), px=lerp(a[0],b[0],e), py=lerp(a[1],b[1],e)-70*Math.sin(j*3.1416);
  person(px,py,0.72,{...M,arm:last&&j>=1?1:0,mood:hit?'':'sad'});
  tag(480,110,'متى؟',C.white,pop(t,w(wi-2+(last?1:0)))*(1-up(t,w(wi),0.2)),62,C.ink);
  tag(480,110,ST[k],last?C.teal:C.mus,pop(t,w(wi)),68,last?undefined:C.ink);
  if(hit){const s=pr(t,w(wi)+0.3,w(wi)+1.0); if(s<1){X.save();X.globalAlpha=1-s;star(b[0]+90,b[1]-230,22+24*s,C.mus,t*3);star(b[0]-80,b[1]-270,16+20*s,C.mus,-t*3);X.restore();}} }

function q1(t){ bg('#FDF1E3'); ground('#EAD9B8'); const buy=t>=w(2);                         /* أفكلما اشتهيت اشتريت؟ */
  person(260,880,1.25,{...M,mood:t>=w(1)&&!buy?'wow':'',arm:buy?1:0});
  const th=pop(t,w(1))*(1-up(t,w(2),0.2)); bubble(520,290,230,190,th,1); if(th>0.5)bag(520,360,0.8,C.red,1);
  bag(560,820,1.3,C.red,pop(t,w(2))); bag(770,820,1.15,C.blue,pop(t,w(2)+0.15)); bag(665,664,1.0,C.mus,pop(t,w(2)+0.3));
  if(buy){const k=pr(t,w(2),w(2)+0.9); X.save();X.globalAlpha=1-k;[0,1,2].forEach(i=>coin(330+i*46,520-k*220-i*36,26));X.restore();}
  tag(480,110,'اشتهيت',C.white,pop(t,w(1))*(1-up(t,w(2),0.2)),62,C.ink); tag(480,110,'اشتريت!',C.red,pop(t,w(2)),66); }
function q2(t){ bg(C.night); ground('#1B2540'); const sin=t>=w(8);                               /* أفكلما خلوت عصيت؟ */
  for(let i=0;i<22;i++){X.fillStyle='rgba(255,255,255,'+(0.3+0.4*Math.abs(Math.sin(t*1.4+i)))+')';X.beginPath();X.arc((i*173)%960,(i*97)%460,2+(i%3),0,6.283);X.fill();}
  crescent(800,250,58,C.mus,C.night);
  const ph=pop(t,w(7)); glow(590,600,300,0.5*ph,'#CFE8FF');
  person(470,880,1.3,{...M,arm:0.45*ph});
  if(ph>0)G(590,600,ph,0.15,()=>box(-36,-62,72,124,12,'#CFE8FF',C.ink,6));
  const b=pop(t,w(7)+0.15)*(1-up(t,w(8),0.2)); bubble(250,330,400,120,b,-1); if(b>0.5)txt('ما أحد يشوفني',250,334,42,C.ink);
  tag(480,110,'خلوت',C.white,pop(t,w(7))*(1-up(t,w(8),0.2)),62,C.ink); tag(480,110,'عصيت!',C.red,pop(t,w(8)),66);
  cross(590,600,74,pr(t,w(8),w(8)+0.4),null); }
function q3(t){ bg('#F3ECE3'); ground('#DDD3C4'); const rest=t>=w(14);                           /* أفكلما تعبت استرحت؟ */
  box(240,740,520,80,26,C.blue,C.ink,6); box(690,660,80,160,22,C.blue,C.ink,6);
  if(!rest)person(430,740,1.2,{...M,mood:t>=w(13)?'tired':'',rot:t>=w(13)?0.08*up(t,w(13)):0});
  else{ person(700,736,1.15,{...M,mood:'tired',rot:-1.5708}); [0,1,2].forEach(i=>{const k=((t*0.7+i*0.33)%1); X.save();X.globalAlpha=1-k;T('Z',300-i*30-k*30,560-i*70-k*60,'900 '+(44+i*14)+'px Inter,'+FONT,C.ink);X.restore();}); }
  const lv=1-0.85*pr(t,w(13),w(13)+0.5); G(790,360,0.9,0,()=>battery(0,0,1,lv)); txt('الطاقة',790,450,40,C.ink);
  tag(480,110,'تعبت',C.white,pop(t,w(13))*(1-up(t,w(14),0.2)),62,C.ink); tag(480,110,'استرحت!',C.red,pop(t,w(14)),66); }
function q4(t){ bg('#EAF6F1'); ground('#CFE6DA'); const go=t>=w(21);                             /* أفكلما يُسِّر لك تماديت؟ */
  const fl=go?0.5+0.5*Math.abs(Math.sin(t*9)):1; X.save();X.globalAlpha=fl;line([[360,300],[360,820]],C.red,10,1,[20,16]);X.restore(); tag(360,260,'الحد',C.red,1,46);
  arrowR(820,400,500,400,C.teal,16,up(t,w(19),0.4));
  const x=lerp(lerp(840,520,eio(pr(t,w(19),w(21)))),150,eio(pr(t,w(21),w(21)+0.5)));
  person(x,880+Math.sin(t*12)*5*(t>=w(19)&&x>152?1:0),1.2,{...M,arm:go?0.8:0});
  tag(480,110,'تيسّرت لك',C.teal,pop(t,w(19))*(1-up(t,w(21),0.2)),60); tag(480,110,'تماديت!',C.red,pop(t,w(21)),66); }
A.run([[0,q1],[w(3)-0.2,t=>stairs(t,0,5)],[w(6)-0.2,q2],[w(9)-0.2,t=>stairs(t,1,11)],[w(12)-0.2,q3],[w(15)-0.2,t=>stairs(t,2,17)],[w(18)-0.2,q4],[w(22)-0.2,t=>stairs(t,3,23)]]);
})();
