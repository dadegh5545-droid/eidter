/* الجديد هالمرة: «ساعة التسريع» — ساعة عقاربها تدور بسرعة طول اللقطات المسرّعة، وتكبر مع جملة «اللي تشوفه مسرّع». */
(()=>{
const S=2.6, B0=20.6, B1=26.4;
const CR=[[0,2.6,'Charles Eutsler'],[2.6,8.6,'Keshav G'],[8.6,14.6,'Charles Eutsler'],[14.6,20.6,'TonyRaccoon'],[20.6,26.6,'Keshav G'],[26.6,31.0,'Charles Eutsler']];
function clock(t){
  if(t<S||t>=VEND) return; const a=Math.min(ease(pr(t,S,S+0.4)),1-pr(t,VEND-0.3,VEND));
  const big=Math.min(eio(pr(t,B0,B0+0.45)),1-eio(pr(t,B1-0.4,B1)));
  const cx=905-big*365, cy=330+big*90, r=62+big*58;
  X.save(); X.globalAlpha=a; sh(26,10,0.5); X.fillStyle='rgba(20,20,20,.92)'; X.beginPath(); X.arc(cx,cy,r+16,0,6.283); X.fill(); nsh();
  X.strokeStyle=ACC; X.lineWidth=7+big*5; X.beginPath(); X.arc(cx,cy,r,0,6.283); X.stroke();
  X.strokeStyle='rgba(255,255,255,.55)'; X.lineWidth=4; for(let i=0;i<12;i++){ const g=i*0.5236; X.beginPath(); X.moveTo(cx+Math.sin(g)*r*0.82,cy-Math.cos(g)*r*0.82); X.lineTo(cx+Math.sin(g)*r*0.93,cy-Math.cos(g)*r*0.93); X.stroke(); }
  const m=t*5.2, h=m/12; X.lineCap='round';
  X.strokeStyle='#FFFFFF'; X.lineWidth=8+big*5; X.beginPath(); X.moveTo(cx,cy); X.lineTo(cx+Math.sin(h)*r*0.48,cy-Math.cos(h)*r*0.48); X.stroke();
  X.strokeStyle=ACC; X.lineWidth=5+big*4; X.beginPath(); X.moveTo(cx,cy); X.lineTo(cx+Math.sin(m)*r*0.76,cy-Math.cos(m)*r*0.76); X.stroke();
  X.fillStyle='#FFFFFF'; X.beginPath(); X.arc(cx,cy,6+big*5,0,6.283); X.fill();
  T('مسرّع',cx,cy+r+52+big*14,'900 '+Math.round(34+big*26)+'px '+FONT,ACC);
  X.restore();
}
function credit(t){ if(t>=VEND) return; for(const [s,e,tx] of CR){ if(t<s||t>=e) continue;
  const a=Math.min(ease(pr(t,s+0.1,s+0.45)),1-pr(t,e-0.25,e));
  X.save(); X.globalAlpha=a*0.9; X.shadowColor='rgba(0,0,0,.8)'; X.shadowBlur=12; X.shadowOffsetY=2;
  T('🎥 '+tx+' · CC BY',540,200,'700 30px '+FONT,'#FFFFFF','center','ltr'); X.restore(); } }
SCENE_LIST.push(['clock',t=>{ clock(t); credit(t); }]);
})();
