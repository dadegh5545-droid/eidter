/* عناصر الشاشة لمقاطع Shorts (تتحدد من hud-cfg.js): حقوق المصدر + عنصر جديد لكل مقطع.
   الأنواع: earth · badge · ff · quiz · ladder · hours · touch · steps */
(()=>{
const H=window.HUD||{credits:[],items:[]};
const fade=(t,s,e,i=0.35,o=0.3)=>Math.max(0,Math.min(ease(pr(t,s,s+i)),1-pr(t,e-o,e)));
function pill(x,y,w,h,col){ sh(22,8,0.45); X.fillStyle=col; rr(x-w/2,y-h/2,w,h,Math.min(30,h/2)); X.fill(); nsh(); }
const D={
 earth(t,o){ const a=fade(t,o.s,o.e); if(!a) return; X.save(); X.globalAlpha=a;
   const p=0.5+0.5*Math.sin(t*5); X.strokeStyle=ACC; X.lineWidth=4; X.beginPath(); X.arc(o.x,o.y,o.r+14+p*8,0,6.283); X.stroke();
   X.fillStyle="#3FA9F5"; X.beginPath(); X.arc(o.x,o.y,o.r,0,6.283); X.fill();
   X.strokeStyle=ACC; X.lineWidth=4; X.beginPath(); X.moveTo(o.x,o.y+o.r+24); X.lineTo(o.lx,o.ly-42); X.stroke();
   pill(o.lx,o.ly,o.lw,84,"rgba(20,20,20,.92)"); T(o.text,o.lx,o.ly+3,"900 40px "+FONT,"#FFFFFF"); X.restore(); },
 badge(t,o){ const a=fade(t,o.s,o.e); if(!a) return; X.save(); X.globalAlpha=a; const w=o.w||340;
   pill(o.x,o.y,w,84,"rgba(20,20,20,.92)"); const k=Math.floor(t*6)%4;
   for(let i=0;i<4;i++){ X.fillStyle=i===k?ACC:"rgba(255,255,255,.3)"; rr(o.x-w/2+30+i*15,o.y-16,9,32,3); X.fill(); }
   T(o.text,o.x+40,o.y+3,"900 38px "+FONT,ACC); X.restore(); },
 ff(t,o){ const a=fade(t,o.s,o.e); if(!a) return; X.save(); X.globalAlpha=a; const w=o.w||380;
   pill(o.x,o.y,w,84,"rgba(20,20,20,.92)"); const ph=(t*2.2)%1;
   for(let i=0;i<3;i++){ const xx=o.x-w/2+44+i*30, al=((i/3+ph)%1); X.fillStyle="rgba(255,197,49,"+(0.3+0.7*al)+")";
     X.beginPath(); X.moveTo(xx-11,o.y-18); X.lineTo(xx+11,o.y); X.lineTo(xx-11,o.y+18); X.closePath(); X.fill(); }
   T(o.text,o.x+54,o.y+3,"900 38px "+FONT,"#FFFFFF"); X.restore(); },
 quiz(t,o){ const a=fade(t,o.s,o.e); if(!a) return; X.save(); X.globalAlpha=a; const y=o.y;
   pill(540,y,820,96,"rgba(20,20,20,.92)"); T(o.q,540,y+3,"900 44px "+FONT,"#FFFFFF");
   o.opts.forEach((tx,i)=>{ const b=back(pr(t,o.s+0.35+i*0.2,o.s+0.75+i*0.2)); if(b<=0) return; const x=i?310:770, yy=y+124, win=t>=o.rev&&i===o.ans, lose=t>=o.rev&&i!==o.ans;
     X.save(); X.globalAlpha=a*(lose?0.35:1); X.translate(x,yy); X.scale(0.7+0.3*b,0.7+0.3*b); pill(0,0,360,88,win?ACC:"rgba(255,255,255,.95)");
     T(tx+(win?" ✓":""),0,3,"900 40px "+FONT,"#141414"); X.restore(); });
   if(t<o.rev){ const f=pr(t,o.s+0.8,o.rev); X.fillStyle="rgba(255,255,255,.25)"; rr(160,y+186,760,10,5); X.fill(); X.fillStyle=ACC; rr(160,y+186,760*(1-f),10,5); X.fill(); }
   X.restore(); },
 ladder(t,o){ const a=fade(t,o.s,o.e); if(!a) return; X.save(); X.globalAlpha=a; const x=o.x, y0=o.y0, y1=o.y1;
   pill(x,(y0+y1)/2,190,y1-y0+170,"rgba(20,20,20,.88)");
   X.strokeStyle="rgba(255,255,255,.35)"; X.lineWidth=6; X.beginPath(); X.moveTo(x-56,y0); X.lineTo(x-56,y1); X.stroke();
   const g=eio(pr(t,o.s+0.3,o.s+2.2)); X.strokeStyle=ACC; X.beginPath(); X.moveTo(x-56,y1); X.lineTo(x-56,y1-(y1-y0)*g); X.stroke();
   o.marks.forEach(([f,num,lab,col])=>{ const yy=y1-(y1-y0)*f, on=g>=f-0.02; X.globalAlpha=a*(on?1:0.35);
     X.fillStyle=on?col:"#888"; X.beginPath(); X.arc(x-56,yy,13,0,6.283); X.fill();
     T(num,x+18,yy-14,"900 34px "+FONT,"#FFFFFF","center","ltr"); T(lab,x+18,yy+24,"700 24px "+FONT,on?col:"#AAA"); });
   X.restore(); },
 hours(t,o){ const a=fade(t,o.s,o.e); if(!a) return; let h=o.segs[0][2];
   for(const [s,e,h0,h1] of o.segs){ if(t>=s) h=h0+(h1-h0)*Math.min(1,(t-s)/(e-s)); }
   X.save(); X.globalAlpha=a; const x=o.x,y=o.y; pill(x,y,260,150,"rgba(20,20,20,.92)");
   T(String(Math.round(h)),x+50,y-12,"900 78px "+FONT,ACC,"center","ltr"); T("ساعة",x-56,y-8,"900 36px "+FONT,"#FFFFFF");
   X.fillStyle="rgba(255,255,255,.25)"; rr(x-95,y+46,190,10,5); X.fill(); X.fillStyle=ACC; rr(x-95,y+46,190*Math.min(1,h/o.max),10,5); X.fill(); X.restore(); },
 touch(t,o){ const a=fade(t,o.s,o.e); if(!a) return; X.save(); X.globalAlpha=a; const x=o.x,y=o.y;
   pill(x,y,440,110,"rgba(20,20,20,.92)");
   o.at.forEach((tt,i)=>{ const on=t>=tt, b=on?back(pr(t,tt,tt+0.3)):0, cx=x+110-i*215;
     X.fillStyle=on?ACC:"rgba(255,255,255,.22)"; X.beginPath(); X.arc(cx+62,y,20*(on?0.7+0.3*b:1),0,6.283); X.fill();
     T("لمسة "+(i+1),cx-22,y+3,"900 32px "+FONT,on?"#FFFFFF":"#999"); });
   if(t>=o.at[0]&&t<o.at[1]){ const f=pr(t,o.at[0],o.at[1]); X.fillStyle=ACC; rr(x-180,y+64,360*(1-f),8,4); X.fill(); }
   X.restore(); },
 count(t,o){ const T0=o.at[0], HIT=o.hit; if(t>=T0-0.3&&t<HIT){ let k=0; o.at.forEach((tt,i)=>{ if(t>=tt) k=i; });
     const a=ease(pr(t,T0-0.3,T0)), p=back(pr(t,o.at[k],o.at[k]+0.25)), all=1-pr(t,T0,HIT), R=96;
     X.save(); X.globalAlpha=a; sh(26,10,0.5); X.fillStyle="rgba(20,20,20,.9)"; X.beginPath(); X.arc(o.x,o.y,R,0,6.283); X.fill(); nsh();
     X.strokeStyle="rgba(255,255,255,.18)"; X.lineWidth=12; X.beginPath(); X.arc(o.x,o.y,R-14,0,6.283); X.stroke();
     X.strokeStyle=ACC; X.lineCap="round"; X.beginPath(); X.arc(o.x,o.y,R-14,-1.5708,-1.5708+6.283*all); X.stroke();
     if(t>=T0){ X.translate(o.x,o.y+6); X.scale(0.6+0.4*p,0.6+0.4*p); T(String(o.at.length-k),0,0,"900 100px "+FONT,"#FFFFFF","center","ltr"); }
     X.restore(); }
   if(t>=HIT&&t<HIT+0.3){ X.fillStyle="rgba(255,255,255,"+(0.5*(1-pr(t,HIT,HIT+0.3)))+")"; X.fillRect(0,0,1080,1920); } },
 title(t,o){ const a=fade(t,o.s,o.e,0.3,0.25); if(!a) return; const b=back(pr(t,o.s,o.s+0.45)); X.save(); X.globalAlpha=a; X.translate(540,o.y); X.scale(0.8+0.2*b,0.8+0.2*b);
   X.font="900 "+(o.size||64)+"px "+FONT; const w=Math.min(1020,X.measureText(o.text).width+90); pill(0,0,w,(o.size||64)+56,ACC); T(o.text,0,4,"900 "+(o.size||64)+"px "+FONT,"#141414"); X.restore(); },
 steps(t,o){ let k=-1; o.at.forEach((tt,i)=>{ if(t>=tt) k=i; }); if(k<0||t>=o.e) return; const s=o.at[k], a=Math.min(1,1-pr(t,o.e-0.3,o.e)), b=back(pr(t,s,s+0.4));
   X.save(); X.globalAlpha=a; X.translate(o.x,o.y); X.scale(0.6+0.4*b,0.6+0.4*b); pill(0,0,210,120,ACC);
   T((k+1)+" / "+o.at.length,0,5,"900 60px "+FONT,"#141414","center","ltr"); X.restore();
   const f=pr(t,s,s+0.6); if(f<1){ X.save(); X.strokeStyle="rgba(255,197,49,"+(1-f)+")"; X.lineWidth=8*(1-f)+2; rr(o.x-105-f*40,o.y-60-f*40,210+f*80,120+f*80,30+f*20); X.stroke(); X.restore(); } }
};
function credit(t){ if(t>=VEND) return; for(const [s,e,tx,y] of H.credits){ if(t<s||t>=e) continue; const a=fade(t,s+0.1,e,0.35,0.25);
  X.save(); X.globalAlpha=a*0.9; X.shadowColor="rgba(0,0,0,.8)"; X.shadowBlur=12; X.shadowOffsetY=2;
  T("🎥 "+tx,540,y||200,"700 30px "+FONT,"#FFFFFF","center","ltr"); X.restore(); } }
SCENE_LIST.push(["hud",t=>{ if(t<VEND) for(const o of H.items) D[o.type](t,o); credit(t); }]);
})();
