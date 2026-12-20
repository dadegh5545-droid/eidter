/* الجديد هالمرة: عدّاد «مطعم 1 من 4» — يطلع أول الفيديو، والرقم يدور مع بداية كل مطعم (حلقة صفراء تنفجر حوله).
   تحته اسم الحساب الأصلي للمقطع (حقوق). */
(()=>{
const RESTOS=[{at:0.12,src:'@mikechinavlog_2'},{at:9.2,src:'@shavaking.spb'},{at:16.7,src:'@jerusalemshawarmayyc'},{at:20.1,src:'@sumitdnvines'}];
const CDARK='#141414';
function restoCounter(t){
  if(t<RESTOS[0].at||t>DUR) return;
  let i=0; for(let k=0;k<RESTOS.length;k++) if(t>=RESTOS[k].at) i=k;
  const t0=RESTOS[i].at, k=pr(t,t0,t0+0.42);              /* تقدّم دوران الرقم */
  const inA=ease(pr(t,RESTOS[0].at,RESTOS[0].at+0.45)), outA=1-pr(t,DUR-0.3,DUR);
  const ko=eio(pr(t,VEND+0.05,VEND+0.65));   /* بكرت النهاية: العدّاد ينزل ويكبر فوق قائمة المطاعم */
  const alpha=Math.min(inA,outA); if(alpha<=0) return;
  const ke=pr(t,VEND+0.5,VEND+0.95);
  const pop=(i===0?(0.6+0.4*back(pr(t,RESTOS[0].at,RESTOS[0].at+0.5))):(1+0.09*Math.sin(Math.PI*k)))*(1+0.18*ko)*(1+0.08*Math.sin(Math.PI*ke));
  const cy=228+(500-228)*ko, H2=96;
  X.save(); X.globalAlpha=alpha;
  X.font='900 54px '+FONT; const wA=X.measureText('مطعم').width, wB=X.measureText('من 4').width;
  const ic=72, nb=84, g=18, pad=26;
  const w=pad+ic+g+wA+g+nb+g+wB+pad+6, x0=540-w/2;
  X.translate(540,cy); X.scale(pop,pop); X.translate(-540,-cy);
  /* حلقة صفراء تنفجر لحظة تغيّر الرقم */
  const rb=t>=VEND?VEND+0.5:t0;
  if((i>0&&k<1)||(t>=VEND+0.5&&ke<1)){ const r=pr(t,rb,rb+0.55); X.save(); X.globalAlpha=alpha*(1-r)*0.9; X.strokeStyle=ACC; X.lineWidth=8*(1-r)+2;
    const s=1+0.45*ease(r); rr(540-w*s/2,cy-H2*s/2,w*s,H2*s,H2*s/2); X.stroke(); X.restore(); }
  sh(28,10,0.35); X.fillStyle=ACC; rr(x0,cy-H2/2,w,H2,H2/2); X.fill(); nsh();
  /* أيقونة شوكة وسكين بدائرة غامقة (يمين — بداية السطر) */
  let x=x0+w-pad-ic/2; X.fillStyle=CDARK; X.beginPath(); X.arc(x,cy,ic/2,0,Math.PI*2); X.fill();
  X.save(); X.strokeStyle=ACC; X.fillStyle=ACC; X.lineCap='round'; X.lineWidth=4.5;
  const fx=x-11; X.beginPath(); X.moveTo(fx,cy+20); X.lineTo(fx,cy-4); X.stroke();
  for(const d of [-7,0,7]){ X.beginPath(); X.moveTo(fx+d,cy-4); X.lineTo(fx+d,cy-20); X.stroke(); }
  X.beginPath(); X.moveTo(fx-7,cy-4); X.quadraticCurveTo(fx,cy+3,fx+7,cy-4); X.stroke();
  const kx=x+12; X.beginPath(); X.moveTo(kx,cy+20); X.lineTo(kx,cy-2); X.stroke();
  X.beginPath(); X.moveTo(kx-3,cy-2); X.quadraticCurveTo(kx+9,cy-12,kx-1,cy-21); X.lineTo(kx-3,cy-2); X.fill(); X.restore();
  /* «مطعم» */
  x-=ic/2+g; T('مطعم',x-wA/2,cy+3,'900 54px '+FONT,CDARK);
  /* مربع الرقم + الدوران */
  x-=wA+g; const bx=x-nb, by=cy-nb/2; X.fillStyle=CDARK; rr(bx,by,nb,nb,20); X.fill();
  X.save(); rr(bx,by,nb,nb,20); X.clip();
  const cur=String(i+1), prev=String(i), e=eio(k);
  if(i>0&&k<1){ T(prev,bx+nb/2,cy+4-e*nb,'900 64px '+FONT,ACC); T(cur,bx+nb/2,cy+4+(1-e)*nb,'900 64px '+FONT,ACC); }
  else T(cur,bx+nb/2,cy+4,'900 64px '+FONT,ACC);
  X.restore();
  /* «من 4» */
  x=bx-g; T('من 4',x-wB/2,cy+3,'900 54px '+FONT,CDARK);
  X.restore();
  /* اسم الحساب الأصلي تحت العدّاد */
  const ca=Math.min(alpha,ease(pr(t,t0+0.15,t0+0.5)));
  if(ca>0&&t<VEND){ X.save(); X.globalAlpha=ca*0.92; X.shadowColor='rgba(0,0,0,.75)'; X.shadowBlur=10; X.shadowOffsetY=2;
    T('🎥 '+RESTOS[i].src,540,cy+H2/2+38,'700 30px '+FONT,'#FFFFFF','center','ltr'); X.restore(); }
}
SCENE_LIST.push(['restoCounter',t=>{ if(t<VEND) restoCounter(t); }]);
/* كرت النهاية ينرسم آخر شي ويغطي المشاهد — فالعدّاد ينرسم فوقه بعده */
const _draw=window.draw; window.draw=function(t){ _draw(t); if(t>=VEND){ try{ restoCounter(t); }catch(e){ console.error('restoCounter '+e.message); } } };
})();
