/* الجديد هالمرة: «مؤشّر النغمة» — عدّاد نص دائرة فوق يمين، إبرته تطلع مع كل رسم جديد (واطية ← عالية)،
   وتحته موجة تتكاثف مع ارتفاع النغمة. نوعي بلا أرقام هيرتز (المقطع ما يذكر تردداته). */
(()=>{
const LV=[[9.0,1],[13.5,2],[18.0,3],[21.0,5],[24.0,6],[27.0,7],[32.0,8]], MAX=8, S0=9.0;
const CX=800, CY=560, R=170;
function gauge(t){
  if(t<S0||t>=VEND) return;
  const a=Math.min(back(pr(t,S0,S0+0.5)),1-pr(t,VEND-0.3,VEND)); if(a<=0) return;
  let v=0, last=S0; for(let i=0;i<LV.length;i++){ if(t>=LV[i][0]){ const p=i?LV[i-1][1]:0; v=p+(LV[i][1]-p)*back(pr(t,LV[i][0],LV[i][0]+0.5)); last=LV[i][0]; } }
  const k=Math.max(0,Math.min(1.04,v/MAX));
  X.save(); X.translate(CX,CY); X.scale(a,a);
  /* اللوحة */
  sh(30,12,0.5); X.fillStyle='rgba(20,20,20,.88)'; rr(-R-30,-R-34,2*R+60,R+150,34); X.fill(); nsh();
  /* القوس: رمادي + الجزء المعبّى أصفر */
  X.lineCap='round'; X.lineWidth=22; X.strokeStyle='#3A3A3A'; X.beginPath(); X.arc(0,0,R-20,Math.PI,2*Math.PI); X.stroke();
  X.strokeStyle=ACC; X.beginPath(); X.arc(0,0,R-20,Math.PI,Math.PI*(1+Math.min(1,k))); X.stroke();
  /* شرطات */
  X.lineWidth=4; X.strokeStyle='#8A8A8A';
  for(let i=0;i<=MAX;i++){ const an=Math.PI*(1+i/MAX); X.beginPath(); X.moveTo((R-50)*Math.cos(an),(R-50)*Math.sin(an)); X.lineTo((R-64)*Math.cos(an),(R-64)*Math.sin(an)); X.stroke(); }
  /* الإبرة (ترجف شوي مع النغمة) */
  const an=Math.PI*(1+k)+0.012*Math.sin(t*40);
  X.strokeStyle='#FFFFFF'; X.lineWidth=8; X.beginPath(); X.moveTo(0,0); X.lineTo((R-58)*Math.cos(an),(R-58)*Math.sin(an)); X.stroke();
  X.fillStyle=ACC; X.beginPath(); X.arc(0,0,16,0,6.283); X.fill();
  /* نبضة مع كل تغيّر */
  const pk=pr(t,last,last+0.5); if(pk<1&&last>S0){ X.strokeStyle='rgba(255,197,49,'+(1-pk)+')'; X.lineWidth=6; X.beginPath(); X.arc(0,0,R-20+pk*50,Math.PI,2*Math.PI); X.stroke(); }
  /* الموجة تتكاثف */
  X.strokeStyle=ACC; X.lineWidth=5; X.beginPath();
  for(let x=-R+10;x<=R-10;x+=3){ const y=62+16*Math.sin(x/(R-10)*Math.PI*(1.5+v*1.1)+t*16); X[x===-R+10?'moveTo':'lineTo'](x,y); } X.stroke();
  X.restore();
  if(a>0.9){ T('النغمة',CX,CY-R+6,'900 40px '+FONT,'#FFFFFF'); T('واطية',CX-R+26,CY+26,'700 26px '+FONT,'#BDBDBD'); T('عالية',CX+R-26,CY+26,'700 26px '+FONT,'#BDBDBD'); }
}
function credit(t){ if(t>=VEND) return; const a=ease(pr(t,0.1,0.5));
  X.save(); X.globalAlpha=a*0.9; X.shadowColor='rgba(0,0,0,.8)'; X.shadowBlur=12; X.shadowOffsetY=2;
  T('🎥 Williams College Physics · CC BY',540,212,'700 30px '+FONT,'#FFFFFF','center','ltr'); X.restore(); }
SCENE_LIST.push(['gauge',t=>{ gauge(t); credit(t); }]);
})();
