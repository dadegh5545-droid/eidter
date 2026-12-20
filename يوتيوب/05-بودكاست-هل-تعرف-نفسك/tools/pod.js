/* مقاطع البودكاست: عنوان فوق الكرت + إطار أصفر للكرت + سطر الحقوق. */
(()=>{
const E=window.ENV||[], C=window.CLIP||{title:'',cardY:400,cardH:640};
function pod(t){
  if(t>=VEND) return;
  const a=ease(pr(t,0.05,0.5));
  /* العنوان */
  X.save(); X.globalAlpha=a; const ty=C.cardY-120-(1-a)*30;
  X.font='900 64px '+FONT; const w=Math.min(1000,X.measureText(C.title).width+90);
  sh(24,10,0.45); X.fillStyle=ACC; rr(540-w/2,ty-56,w,112,28); X.fill(); nsh();
  T(C.title,540,ty+4,'900 64px '+FONT,BG); X.restore();
  /* إطار الكرت */
  X.strokeStyle=ACC; X.lineWidth=6; X.strokeRect(-3,C.cardY-3,1086,C.cardH+6);
  /* الحقوق */
  X.save(); X.globalAlpha=0.9*a; X.shadowColor='rgba(0,0,0,.8)'; X.shadowBlur=12; X.shadowOffsetY=2;
  T('ياسر الحزيمي · برنامج مشورة · CC BY',540,172,'700 28px '+FONT,'#FFFFFF'); X.restore();
}
SCENE_LIST.push(['pod',t=>pod(t)]);
})();
