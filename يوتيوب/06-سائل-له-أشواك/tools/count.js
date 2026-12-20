/* الجديد هالمرة: «العدّ التنازلي» — حلقة 3·2·1 فوق الصحن تخلص بالضبط لحظة ما تطلع الأشواك، ثم ومضة وحلقات تنفجر من مكانها. */
(()=>{
const T0=4.2, HIT=6.6, STEP=0.8, CX=925, CY=475, R=92, HX=475, HY=749;
const CR=[[0,2.4,'Gavin Cowie',212],[2.4,15.5,'Tibor Medvegy',262],[15.5,26.6,'Gavin Cowie',212],[26.6,29.5,'Tibor Medvegy',262],[29.5,32.7,'Gavin Cowie',212]];
function count(t){
  if(t>=T0-0.3&&t<HIT){
    const a=ease(pr(t,T0-0.3,T0)), k=Math.max(0,Math.min(2,Math.floor((t-T0)/STEP))), f=Math.max(0,(t-T0)/STEP-k);
    const n=3-k, p=back(pr(f,0,0.28)), all=1-pr(t,T0,HIT);
    X.save(); X.globalAlpha=a; sh(26,10,0.5); X.fillStyle='rgba(20,20,20,.9)'; X.beginPath(); X.arc(CX,CY,R,0,6.283); X.fill(); nsh();
    X.strokeStyle='rgba(255,255,255,.18)'; X.lineWidth=12; X.beginPath(); X.arc(CX,CY,R-14,0,6.283); X.stroke();
    X.strokeStyle=ACC; X.lineCap='round'; X.beginPath(); X.arc(CX,CY,R-14,-1.5708,-1.5708+6.283*all); X.stroke();
    if(t>=T0){ X.translate(CX,CY+6); X.scale(0.6+0.4*p,0.6+0.4*p); T(String(n),0,0,'900 96px '+FONT,'#FFFFFF','center','ltr'); }
    X.restore();
  }
  if(t>=HIT&&t<HIT+0.9){
    const f=pr(t,HIT,HIT+0.9);
    X.save(); X.fillStyle='rgba(255,255,255,'+(0.55*(1-pr(t,HIT,HIT+0.22)))+')'; X.fillRect(0,0,1080,1920);
    for(let i=0;i<3;i++){ const g=Math.max(0,Math.min(1,f*1.3-i*0.15)); if(g<=0||g>=1) continue;
      X.strokeStyle='rgba(255,197,49,'+(1-g)+')'; X.lineWidth=10*(1-g)+2; X.beginPath(); X.arc(HX,HY,40+ease(g)*330,0,6.283); X.stroke(); }
    X.restore();
  }
}
function credit(t){ if(t>=VEND) return; for(const [s,e,tx,y] of CR){ if(t<s||t>=e) continue;
  const a=Math.min(ease(pr(t,s+0.1,s+0.45)),1-pr(t,e-0.25,e));
  X.save(); X.globalAlpha=a*0.9; X.shadowColor='rgba(0,0,0,.8)'; X.shadowBlur=12; X.shadowOffsetY=2;
  T('🎥 '+tx+' · CC BY',540,y,'700 30px '+FONT,'#FFFFFF','center','ltr'); X.restore(); } }
SCENE_LIST.push(['count',t=>{ count(t); credit(t); }]);
})();
