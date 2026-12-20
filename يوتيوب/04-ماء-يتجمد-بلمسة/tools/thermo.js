/* الجديد هالمرة: «ميزان الحرارة» — ميزان مرسوم يمين الشاشة، سائله ينزل ويعدّي خط الصفر والماء لسا سائل،
   ولحظة الضربة يومض ويتحوّل لون الثلج. نوعي: ما فيه إلا علامة 0° (المقطع ما يذكر درجته). */
(()=>{
const S0=3.2, E0=12.4, D0=3.5, D1=7.0, HIT=9.5;
const CX=880, TOP=330, H=520, WD=44;
const CR=[[0,16,'🎥 iluvmimac · CC BY'],[16,24,'🎥 Ed Wiebe · CC BY'],[24,32,'🎥 MEL Chemistry · CC BY'],[32,37,'🎥 Ed Wiebe · CC BY']];
function thermo(t){
  if(t<S0||t>E0) return;
  const a=Math.min(ease(pr(t,S0,S0+0.4)),1-pr(t,E0-0.3,E0)); if(a<=0) return;
  const lvl=0.82-0.62*eio(pr(t,D0,D1));          /* 0.82 فوق ← 0.20 تحت الصفر */
  const zero=0.42, fr=pr(t,HIT,HIT+0.5);
  const col=fr>0?'#BFEFFF':(lvl<zero?'#59C3F5':'#FF6B5E');
  X.save(); X.globalAlpha=a;
  sh(26,10,0.5); X.fillStyle='rgba(20,20,20,.88)'; rr(CX-110,TOP-70,220,H+190,34); X.fill(); nsh();
  /* الأنبوب والبصيلة */
  X.fillStyle='#2E2E2E'; rr(CX-WD/2,TOP,WD,H,WD/2); X.fill(); X.beginPath(); X.arc(CX,TOP+H+18,44,0,6.283); X.fill();
  const y=TOP+H*(1-lvl);
  X.fillStyle=col; rr(CX-WD/2+9,y,WD-18,TOP+H-y+10,(WD-18)/2); X.fill(); X.beginPath(); X.arc(CX,TOP+H+18,32,0,6.283); X.fill();
  /* خط الصفر */
  const zy=TOP+H*(1-zero); X.strokeStyle='#FFFFFF'; X.lineWidth=5; X.setLineDash([10,8]); X.beginPath(); X.moveTo(CX-92,zy); X.lineTo(CX+92,zy); X.stroke(); X.setLineDash([]);
  X.lineWidth=3; X.strokeStyle='#8A8A8A'; for(let i=1;i<10;i++){ const yy=TOP+H*i/10; X.beginPath(); X.moveTo(CX+WD/2+6,yy); X.lineTo(CX+WD/2+22,yy); X.stroke(); }
  T('0°',CX-64,zy-26,'900 40px '+FONT,'#FFFFFF','center','ltr');
  /* الحالة */
  const st=fr>0?'ثلج!':(lvl<zero?'لسا سائل':'سائل');
  T(st,CX,TOP-30,'900 36px '+FONT,fr>0?'#BFEFFF':ACC);
  if(fr>0&&fr<1){ X.strokeStyle='rgba(191,239,255,'+(1-fr)+')'; X.lineWidth=8; rr(CX-110-fr*30,TOP-70-fr*30,220+fr*60,H+190+fr*60,34+fr*20); X.stroke(); }
  X.restore();
}
function credit(t){ if(t>=VEND) return; for(const [s,e,tx] of CR){ if(t<s||t>=e) continue;
  const a=Math.min(ease(pr(t,s+0.1,s+0.45)),1-pr(t,e-0.25,e));
  X.save(); X.globalAlpha=a*0.9; X.shadowColor='rgba(0,0,0,.8)'; X.shadowBlur=12; X.shadowOffsetY=2;
  T(tx,540,212,'700 30px '+FONT,'#FFFFFF','center','ltr'); X.restore(); } }
SCENE_LIST.push(['thermo',t=>{ thermo(t); credit(t); }]);
})();
