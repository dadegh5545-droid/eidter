/* الجديد هالمرة: «معادلة التفاعل» — بطاقة فوق تتركّب قطعة قطعة مع الشرح: H₂O₂ ← ماء + O₂، وفقاعات الأكسجين تطلع منها. */
(()=>{
const S=10.9, E=16.4, Y=330;
const CR=[[0,19.4,'Seriously Scientific'],[19.4,22.8,'Pop Up Science'],[22.8,29.1,'Seriously Scientific']];
function chip(tx,x,a,col,ink,w){ if(a<=0) return; X.save(); X.globalAlpha*=Math.min(1,a); const s=0.7+0.3*back(Math.min(1,a)); X.translate(x,Y); X.scale(s,s);
  sh(20,8,0.45); X.fillStyle=col; rr(-w/2,-52,w,104,26); X.fill(); nsh(); T(tx,0,4,'900 52px '+FONT,ink,'center','ltr'); X.restore(); }
function formula(t){
  if(t<S||t>E) return; const g=Math.min(1,1-pr(t,E-0.3,E));
  X.save(); X.globalAlpha=g;
  chip('H₂O₂',225,pr(t,S,S+0.35),'rgba(20,20,20,.9)','#FFFFFF',250);
  const a2=pr(t,12.3,12.6); if(a2>0){ X.save(); X.globalAlpha=g*a2; T('←',400,Y+4,'900 60px '+FONT,ACC,'center','ltr'); X.restore(); }
  chip('H₂O',560,pr(t,12.4,12.75),'#59C3F5','#141414',210);
  const a3=pr(t,13.1,13.4); if(a3>0){ X.save(); X.globalAlpha=g*a3; T('+',710,Y+4,'900 64px '+FONT,ACC,'center','ltr'); X.restore(); }
  chip('O₂',850,pr(t,13.2,13.55),ACC,'#141414',190);
  if(t>13.5){ for(let i=0;i<7;i++){ const f=((t-13.5)*0.9+i/7)%1; X.globalAlpha=g*(1-f)*0.9; X.strokeStyle=ACC; X.lineWidth=5;
    X.beginPath(); X.arc(850+Math.sin(i*2.3+f*5)*46,Y-60-f*150,10+((i*7)%9),0,6.283); X.stroke(); } }
  X.restore();
}
function credit(t){ if(t>=VEND) return; for(const [s,e,tx] of CR){ if(t<s||t>=e) continue;
  const a=Math.min(ease(pr(t,s+0.1,s+0.45)),1-pr(t,e-0.25,e));
  X.save(); X.globalAlpha=a*0.9; X.shadowColor='rgba(0,0,0,.8)'; X.shadowBlur=12; X.shadowOffsetY=2;
  T('🎥 '+tx+' · CC BY',540,200,'700 30px '+FONT,'#FFFFFF','center','ltr'); X.restore(); } }
SCENE_LIST.push(['formula',t=>{ formula(t); credit(t); }]);
})();
