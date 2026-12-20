/* «3 علامات أن الله يريدك تدعوه» — شكل «ظلال على غروب». الجديد: السماء نفسها تتغيّر مع الكلام (غروب ← ليل ← فجر) والأبواب الثلاثة. */
(()=>{
const A=window.A,{K,OR,WHT,CREAM,w,cl,lerp,pop,up,sky,stars,glowAt,sunD,moon,hill,hillY,G,man,doorS,big,numB,label,bub}=A;
const fade=(t,a,b)=>up(t,a,0.3)*(1-up(t,b,0.3));
function heart(x,y,s,col){G(x,y,s,0,()=>{X.fillStyle=col;X.beginPath();X.moveTo(0,70);X.bezierCurveTo(-130,-20,-80,-120,0,-50);X.bezierCurveTo(80,-120,130,-20,0,70);X.fill();});}
function birds(t,a){ if(a<=0)return; X.save();X.globalAlpha*=a;X.strokeStyle=K;X.lineWidth=6;X.lineCap='round';[[0,0],[90,50],[-70,80],[170,-20]].forEach(([dx,dy],i)=>{const x=260+dx+t*26,y=560+dy+Math.sin(t*2+i)*8,f=10+8*Math.sin(t*9+i);X.beginPath();X.moveTo(x-22,y-f);X.quadraticCurveTo(x-8,y-4,x,y+4);X.quadraticCurveTo(x+8,y-4,x+22,y-f);X.stroke();});X.restore(); }

function s1(t){ sky('dusk'); sunD(540,lerp(1180,880,up(t,0,1.4)),195); hill();                 /* ثلاث علامات إذا حدثت معك فاعلم أن الله يريدك أن تدعوه كي يستجيب */
  const beam=up(t,w(12),0.6); if(beam>0){X.save();X.globalAlpha=0.35*beam;const g=X.createLinearGradient(0,300,0,1200);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,231,163,0)');X.fillStyle=g;X.beginPath();X.moveTo(470,300);X.lineTo(610,300);X.lineTo(760,1200);X.lineTo(320,1200);X.closePath();X.fill();X.restore();}
  const d=up(t,w(10),0.5)*0.6; man(540,1.25,{armL:d,armR:d});
  numB('3',540,500,230,OR,fade(t,w(0),w(5))); big('علامات',540,660,92,WHT,fade(t,w(1),w(5)));
  big('الله يريدك',540,470,96,WHT,fade(t,w(7),w(13)-0.3)); big('أن تدعوه',540,600,110,OR,fade(t,w(10),w(13)-0.3)); }
function s2(t){ sky('dusk','eve',0.3); sunD(250,1010,140); hill();                              /* أولاً: يُغلق عليك باب الخلق، فتستوحش… يبطئون في الرد عليك */
  [[800,0.8],[900,0.92],[1000,0.78]].forEach(([x,s])=>man(x,s,{}));
  doorS(600,1.0,1-up(t,w(14),0.9));
  const lone=up(t,w(18),0.5); man(250,1.2,{rot:-0.06*lone,armR:0.45*up(t,w(23),0.3)*(1-up(t,w(25),0.4))});
  label(1,'باب الخلق',up(t,w(13),0.35));
  const b1=pop(t,w(23))*(1-up(t,w(28)+0.6,0.3)); bub(330,640,250,96,b1,-1); if(b1>0.6)big('السلام عليكم',330,644,34,K,1,1);
  const b2=pop(t,w(25)); bub(800,720,190,90,b2,1,'rgba(255,255,255,.55)'); if(b2>0.6)[0,1,2].forEach(i=>{X.fillStyle='rgba(18,11,34,'+(0.25+0.75*Math.abs(Math.sin(t*2.2-i*0.7)))+')';X.beginPath();X.arc(760+i*40,720,11,0,6.283);X.fill();}); }
function s3(t){ sky('dusk','eve',0.7); sunD(840,1090,130); hill();                               /* ثانياً: يُغلق عليك باب التدبير، فتفكر وتفكر وتفكر… ولا تستطيع لها جواب */
  doorS(820,1.0,1-up(t,w(30),0.9)); const no=up(t,w(40),0.4);
  man(360,1.25,{armR:0.82*up(t,w(34),0.3),rot:0.05*no});
  label(2,'باب التدبير',up(t,w(29),0.35));
  [0,1,2].forEach(i=>{const k=pop(t,w(34+i))*(1-0.75*no); if(k<=0)return; const r=120+62*i; X.save();X.globalAlpha=cl(k,0,1)*0.9;X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=4;X.setLineDash([10,14]);X.beginPath();X.ellipse(360,800,r,r*0.55,0,0,6.283);X.stroke();X.setLineDash([]);
    for(let j=0;j<2+i;j++){const a=t*(1.5-0.3*i)*(i%2?-1:1)+j*6.283/(2+i);T('؟',360+Math.cos(a)*r,804+Math.sin(a)*r*0.55,'900 '+(64-8*i)+'px '+FONT,i===1?OR:WHT);} X.restore();});
  big('بلا جواب',360,560,84,OR,up(t,w(42),0.35)); }
function s4(t){ sky('eve','night',0.45); hill();                                                 /* ثالثاً: يُفتح عليك باب الخشوع والبكاء، ولكن الموضوع أن الله تعالى يكسر قساوة قلبك */
  const op=up(t,w(45),1.0); doorS(800,1.05,op);
  man(400,1.25,{kneel:true,rot:0.1*up(t,w(48),0.5),armL:0.1,armR:0.1});
  label(3,'باب الخشوع',up(t,w(44),0.35));
  if(t>=w(49)&&t<w(55))for(let i=0;i<4;i++){const k=((t-w(49))*0.9+i*0.25)%1; X.fillStyle='rgba(255,231,163,'+(1-k)+')';X.beginPath();X.arc(452+i*9,1010+k*140,7,0,6.283);X.fill();}
  const hk=pop(t,w(51)-0.1), cr=pr(t,w(55),w(55)+0.5), lit=up(t,w(56),0.8);
  if(hk>0){ glowAt(400,640,300,0.75*lit,OR); heart(400,640,1.25*hk,lit>0?A.mixc('#120b22','#E2603F',lit):K);
    X.save();X.strokeStyle=CREAM;X.lineWidth=7;X.lineCap='round';X.lineJoin='round';X.beginPath();const pts=[[400,574],[380,612],[416,642],[388,676],[404,722]],n=cr*(pts.length-1);pts.forEach((p,i)=>{if(i<=Math.ceil(n))i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]);});if(cr>0)X.stroke();X.restore(); } }
function s5(t){ sky('night'); stars(t,1); moon(900,400,54); hill();                              /* فلما تحدث معك هالأمور قوم الساعة 2 الفجر، وتوضأ، صلِّ ركعتين قيام ليل */
  const st=up(t,w(62),0.4), pray=up(t,w(67),0.4);
  if(pray>0){X.save();X.globalAlpha=pray;X.fillStyle='#3a2a63';X.beginPath();X.ellipse(540,hillY(540)+22,210,26,0,0,6.283);X.fill();X.strokeStyle=OR;X.lineWidth=4;X.stroke();X.restore();}
  if(st<0.5)man(540,1.25,{kneel:true,rot:0.08}); else man(540,1.25,{});
  numB('2:00',470,560,190,WHT,fade(t,w(63),w(66))); big('الفجر',470,720,80,OR,fade(t,w(65),w(66)));
  if(t>=w(66)&&t<w(67)+0.2)for(let i=0;i<6;i++){const k=((t-w(66))*1.4+i*0.17)%1; X.fillStyle='rgba(190,225,255,'+(1-k)+')';X.beginPath();X.arc(500+i*16,930+k*170,8,0,6.283);X.fill();}
  big('الوضوء',470,600,90,WHT,fade(t,w(66),w(67))); big('ركعتين',470,600,120,WHT,up(t,w(68),0.3)); }
function s6(t){ sky('night'); stars(t,1); moon(900,400,54); hill();                              /* قل: يا من يجيب المضطر إذا دعاه ويكشف السوء، اكشف عني ما أهمني وأغمني */
  const r=up(t,w(71),0.5); glowAt(540,330,560,0.3*r+0.25*up(t,w(79),0.8));
  for(let i=0;i<14;i++){const k=((t*0.32)+i/14)%1; X.fillStyle='rgba(255,231,163,'+(r*(1-k)*0.9)+')';X.beginPath();X.arc(540+Math.sin(i*2.4+k*5)*(40+90*k),900-k*560,5+3*(i%3),0,6.283);X.fill();}
  man(540,1.25,{armL:0.62*r,armR:0.62*r});
  big('يا من يجيب المضطر',540,520,78,WHT,fade(t,w(72),w(79))); big('ويكشف السوء',540,630,78,OR,fade(t,w(77),w(79)));
  big('اكشف عني',540,560,104,OR,up(t,w(79),0.35)); }
function s7(t){ const k=up(t,w(84),2.2); sky('night','dawn',k); stars(t,1-k); sunD(540,lerp(1320,900,k),200); hill();   /* وأبشر بكشف الله تعالى لضرك وإبداله لعسرك يسرا */
  birds(t-w(84),up(t,w(88),0.6)); man(540,1.25,{armL:0.62+0.3*k,armR:0.62+0.3*k});
  big('أبشر',540,500,130,WHT,fade(t,w(84),w(89))); big('يُسرا',540,500,180,WHT,pop(t,w(91))); }
A.run([[0,s1],[w(13)-0.25,s2],[w(29)-0.25,s3],[w(44)-0.25,s4],[w(58)-0.25,s5],[w(71)-0.25,s6],[w(84)-0.25,s7]]);
})();
