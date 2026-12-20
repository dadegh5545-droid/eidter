/* حقوق المقاطع (CC BY): سطر صغير فوق بنص الشاشة، يتبدّل مع كل تجربة. */
(()=>{
const C = window.CREDITS || [];
function credits(t){
  for(const c of C){
    if(t<c.s||t>=c.e) continue;
    const a=Math.min(ease(pr(t,c.s+0.1,c.s+0.45)),1-pr(t,c.e-0.25,c.e));
    if(a<=0) return;
    X.save(); X.globalAlpha=a*0.9; X.shadowColor='rgba(0,0,0,.8)'; X.shadowBlur=12; X.shadowOffsetY=2;
    T(c.t,540,212,'700 30px '+FONT,'#FFFFFF','center','ltr'); X.restore();
  }
}
SCENE_LIST.push(['credits',t=>{ if(t<VEND) credits(t); }]);
})();
