/* «اتهموه ظلمًا… فنطق الرضيع!» — براءة العابد جريج (بدر المشاري). الجديد: الرضيع يتكلم + الصومعة الذهبية ترجع طين. */
(()=>{
const A=window.A,{C,w,cl,lerp,pop,up,circ,box,ell,poly,line,G,bg,txt,num,person,bubble,check,cross,tag,star}=A;
const J={col:C.olive,tie:C.oliveD}, CR=['#7A6FB0','#C56BA4','#5B8FB9','#B9793F'];
function ground(col){X.fillStyle=col;X.fillRect(0,820,960,120);}
function brows(x,y,s){G(x,y,s,0,()=>{line([[-34,-270],[-10,-258]],C.ink,6);line([[34,-270],[10,-258]],C.ink,6);});}
function crowd(t,mood,xs,y,s,fist){xs.forEach((x,i)=>{const b=mood==='angry'?Math.abs(Math.sin(t*7+i))*10:0, f=fist?0.6+0.4*Math.abs(Math.sin(t*7+i)):0;
  person(x,y-b,s,{col:CR[i%4],tie:CR[i%4],mood:mood==='angry'?'sad':mood,arm:i%2?f:0,armL:i%2?0:f}); if(mood==='angry')brows(x,y-b,s);});}
function tower(x,y,s,gold,crack){G(x,y,s,0,()=>{ const a=gold?'#F6C945':'#D8B27A', b=gold?'#E0A51E':'#B98C55';
  poly([[-150,0],[-128,-470],[128,-470],[150,0]],a,C.ink,7); X.fillStyle=b;X.beginPath();X.arc(0,-470,140,3.1416,0);X.closePath();X.fill();X.strokeStyle=C.ink;X.lineWidth=7;X.stroke();
  X.fillStyle='#3A2C22';X.beginPath();X.moveTo(-58,-250);X.lineTo(-58,-350);X.arc(0,-350,58,3.1416,0);X.lineTo(58,-250);X.closePath();X.fill();X.stroke();
  box(-40,-120,80,120,10,gold?'#C98A12':'#8A5A2B',C.ink,6); if(crack)line([[60,-470],[30,-380],[80,-300],[40,-210],[90,-120],[60,0]],C.ink,8); });}
function baby(x,y,s,o={}){G(x,y,s,0,()=>{ box(-150,20,300,50,22,C.wood,C.ink,6); X.strokeStyle=C.ink;X.lineWidth=7;X.beginPath();X.arc(0,70,150,0.25,2.89);X.stroke();
  ell(20,-10,120,56,C.white,C.ink,6); line([[-40,-52],[10,34]],'#C9E8F5',10);line([[40,-58],[86,22]],'#C9E8F5',10);
  circ(-104,-34,56,C.skin,C.ink,6); X.strokeStyle=C.ink;X.lineWidth=5;X.beginPath();X.arc(-104,-84,14,0,3.6);X.stroke();
  circ(-124,-40,6,C.ink);circ(-86,-40,6,C.ink); X.beginPath(); if(o.talk)X.ellipse(-104,-14,10,6+6*Math.abs(Math.sin((o.ph||0)*10)),0,0,6.283); else X.arc(-104,-22,10,0.4,2.74); X.fillStyle='#7A2E2E'; if(o.talk)X.fill(); X.stroke(); });}
function say(x,y,s,k,tail,size){ if(k<=0)return; const z=size||54; X.font='900 '+z+'px '+FONT; const ww=X.measureText(s).width+90; bubble(x,y,ww,z*2.1,k,tail); if(k>0.5)txt(s,x,y+4,z,C.ink); }
function glow(x,y,r,a,col){ if(a<=0)return; X.save();X.globalAlpha=a;const g=X.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,col||'#FFE9A8');g.addColorStop(1,'rgba(255,233,168,0)');X.fillStyle=g;X.fillRect(0,0,960,940);X.restore();}

function h1(t){ bg('#F3D9D2'); ground('#D9B9AE'); const stop=t>=w(10);                    /* فلما أرادوا قتله في ساحة القتل والقصاص… قال لهم: لحظة! */
  X.save();X.globalAlpha=0.5;G(480,822,0.7,0,()=>tower(0,0,1,false,true));X.restore();
  crowd(stop?0:t,stop?'wow':'angry',[130,300],880,0.95,!stop); crowd(stop?0:t+2,stop?'wow':'angry',[680,850],880,0.95,!stop);
  person(490,900,1.15,{...J,mood:stop?'talk':'sad',ph:t,arm:stop?up(t,w(10),0.3):0});
  if(!stop){X.strokeStyle='#8A5A2B';X.lineWidth=10;[-0.42,-0.3].forEach(k=>{X.beginPath();X.moveTo(390,900+k*460);X.lineTo(590,900+k*460);X.stroke();});}
  tag(480,110,'ساحة القصاص',C.red,pop(t,w(4))*(1-up(t,w(8),0.25)),60); say(560,300,'لحظة!',pop(t,w(10)),-1,70); }
function h2(t){ bg('#FDF1E3'); ground('#EAD9B8');                                            /* أبغى أشوف الولد اللي تقول إنه ولدك… فجابوا الولد وجابوا الحرمة */
  person(790,890,1.1,{...J,mood:'talk',ph:t});
  const b=pop(t,w(19)-0.1,0.5); if(b>0)G(470,700,b,0,()=>baby(0,0,1)); tag(470,470,'الولد',C.blue,pop(t,w(20)),54);
  const en=up(t,w(21),0.7); if(en>0){X.save();X.translate(lerp(-200,160,en),880);X.scale(1.05,1.05);poly([[-72,-190],[72,-190],[106,0],[-106,0]],'#A8475A',C.ink,6);circ(0,-250,74,'#A8475A',C.ink,6);ell(0,-244,46,52,C.skin);circ(-18,-250,6,C.ink);circ(18,-250,6,C.ink);line([[-12,-216],[12,-216]],C.ink,5);X.restore();}
  if(t<w(19)){X.save();X.globalAlpha=up(t,w(14));T('؟',470,560,'900 220px '+FONT,C.red);X.restore();}
  tag(480,110,'ولدك؟!',C.ink,pop(t,w(17)),60,C.white); }
function h3(t){ bg('#EAF4F8'); ground('#D9E6DA'); const pray=t>=w(31);                        /* تسمحون لي أصلي ركعتين؟ قالوا: صلِّ. وكبّر، صلّى */
  glow(480,300,520,0.6*up(t,w(31),0.8));
  box(330,850,300,60,14,C.teal,C.ink,6); box(350,862,260,36,8,null,C.mus,4);
  person(480,870,1.2,{...J,arm:pray?up(t,w(31),0.3)*0.55:0,armL:pray?up(t,w(31),0.3)*0.55:0,mood:pray?'':'talk',ph:t});
  crowd(0,'',[120,840],890,0.8,false);
  say(520,250,'ركعتين؟',pop(t,w(28))*(1-up(t,w(29),0.3)),-1,60); say(780,330,'صلِّ',pop(t,w(30))*(1-up(t,w(31),0.3)),1,60);
  tag(480,110,'الله أكبر',C.teal,pop(t,w(31)),60); }
function h4(t){ bg('#FFF6DF'); ground('#EAD9B8'); const ask=t>=w(45);                         /* أعطوني الطفل… أول ما شاله نخسه، قال: ابن من أنت؟ */
  const b=up(t,w(38)-0.1,0.6); G(lerp(-200,400,b),700,1,0,()=>baby(0,0,1));
  person(790,890,1.1,{...J,mood:ask?'talk':'',ph:t});
  const pk=pr(t,w(43)-0.15,w(43)+0.1), back2=pr(t,w(43)+0.1,w(43)+0.5), fx=lerp(700,560,pk-back2*0.6);
  if(t>=w(42)){line([[730,700],[fx,690]],C.olive,30);circ(fx-10,690,20,C.skin,C.ink,5);}
  if(pk>=1&&back2<1){X.save();X.globalAlpha=1-back2;star(520,650,30+30*back2,C.mus,t*3);X.restore();}
  say(560,300,'ابن من أنت؟',pop(t,w(45)),-1,60); }
function h5(t){ bg(C.night); const sp=t>=w(57);                                                /* ما تكلم في المهد إلا ثلاثة، ومنهم هذا. قال: أنا ابن الراعي! */
  for(let i=0;i<26;i++){X.fillStyle='rgba(255,255,255,'+(0.3+0.5*Math.abs(Math.sin(t*1.5+i)))+')';X.beginPath();X.arc((i*173)%960,(i*97)%500,2+(i%3),0,6.283);X.fill();}
  glow(480,640,480,0.55+0.2*Math.sin(t*3));
  G(540,720,1.5,0,()=>baby(0,0,1,{talk:sp,ph:t}));
  tag(480,110,'تكلم في المهد',C.mus,pop(t,w(49))*(1-up(t,w(56),0.25)),58,C.ink);
  [0,1,2].forEach(i=>{const k=pop(t,w(53)+i*0.12)*(1-up(t,w(56),0.25)); if(k>0)G(330+i*150,260,k,0,()=>{circ(0,0,54,i===2?C.teal:C.white,C.ink,6);num(String(i+1),0,4,60,i===2?C.white:C.ink);});});
  say(480,300,'أنا ابن الراعي!',pop(t,w(57),0.5),-1,72);
  if(sp){const k=pr(t,w(57),w(57)+0.8);X.strokeStyle='rgba(242,180,65,'+(1-k)+')';X.lineWidth=12*(1-k)+2;X.beginPath();X.arc(390,670,120+k*220,0,6.283);X.stroke();} }
function h6(t){ bg('#EAF6F1'); ground('#CFE6DA'); const gold=t>=w(68)&&t<w(83), back3=t>=w(83);     /* اعتذروا من جريج… نبني لك صومعة من ذهب وفضة؟ لا… أعيدوها كما كانت */
  crowd(0,'sad',[110,270],890,0.85,false); person(800,890,1.1,{...J,mood:t>=w(74)?'talk':'',ph:t,arm:back3?up(t,w(83),0.3):0});
  tag(200,330,'اعتذروا',C.ink,pop(t,w(60))*(1-up(t,w(66),0.25)),56,C.white);
  const k=pop(t,w(68)-0.05,0.5), sw=pr(t,w(83),w(83)+0.35), sq=back3?1+0.12*Math.sin(sw*3.14):1;
  if(k>0)G(520,822,0.8*k*sq,0,()=>tower(0,0,1,!back3));
  if(gold){glow(520,500,380,0.5); [[400,300],[650,360],[560,180]].forEach(([a,b],i)=>star(a,b,26+8*Math.sin(t*5+i),C.mus,t));}
  tag(480,110,'من ذهب وفضة؟',C.mus,pop(t,w(72))*(1-up(t,w(75),0.25)),58,C.ink);
  if(gold)cross(520,560,170,pr(t,w(75),w(75)+0.45),null);
  tag(480,110,'أعيدوها كما كانت',C.teal,pop(t,w(84)),58); check(660,420,50,pop(t,w(85))); }
A.run([[0,h1],[w(12)-0.25,h2],[w(24)-0.2,h3],[w(34)-0.2,h4],[w(48)-0.2,h5],[w(60)-0.2,h6]]);
})();
