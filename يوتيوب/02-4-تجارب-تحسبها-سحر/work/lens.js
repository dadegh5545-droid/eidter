/* الجديد هالمرة: «عدسة تكشف السر» — عدسة مكبّرة تنفتح فوق التجربة، وجوّاها رسم متحرك للي يصير بالمكبّر:
   ice    ذرات الماء تتحرك سايبة، وأول ما تلمس بذرة الثلج تصفّ شبكة ثلج (جبهة تنتشر)
   starch حبيبات النشا سايبة بالماء، ضربة تنزل ← تتزاحم وتقفل (خطوط تلامس)، وبعدها ترتخي
   field  مغناطيس فوق قرص موصل فائق: خطوط المجال تخترق القرص، وبعد التبريد تنطرد وتلف حوله
   sand   صفيحة تهتز: الرمل يهرب للخطوط الواقفة، وكل نغمة أعلى = شكل أعقد
   الأوقات والأماكن كلها من LENS_CFG (lens-cfg.js) — كل الحركة محسوبة من t (بلا Math.random) عشان الرسم المتوازي يطلع نفس الشي. */
(()=>{
const CFG = window.LENS_CFG || [];
const R0 = 200;                                   /* نصف قطر العدسة */
const COL = {ice:['#0B2233','#164A6B'], starch:['#13202E','#1E3A52'], field:['#10131C','#1F2638'], sand:['#0E0E0E','#202020']};

function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const lerp=(a,b,k)=>a+(b-a)*k;

/* ---------- ice ---------- */
let ICE=null;
function iceInit(R){
  const d=36, pts=[], r=rng(11);
  for(let j=-8;j<=8;j++) for(let i=-8;i<=8;i++){
    const x=i*d+(j&1?d/2:0), y=j*d*0.866;
    if(Math.hypot(x,y)<R-16) pts.push({lx:x,ly:y,jx:(r()-.5)*30,jy:(r()-.5)*30,p1:r()*6.28,p2:r()*6.28,w1:1.4+r()*1.6,w2:1.2+r()*1.8,rot:r()*6.28});
  }
  const nb=[]; for(let a=0;a<pts.length;a++) for(let b=a+1;b<pts.length;b++){ if(Math.hypot(pts[a].lx-pts[b].lx,pts[a].ly-pts[b].ly)<d*1.05) nb.push([a,b]); }
  return {pts,nb,d};
}
function drawIce(c,u,R){
  if(!ICE) ICE=iceInit(R);
  const sx=-R*0.5, sy=R*0.5;                       /* بذرة الثلج تحت يسار */
  const ev=c.ev-c.s, front=Math.max(0,(u-ev))*R*2.1;
  const fz=ICE.pts.map(p=>{ const dd=Math.hypot(p.lx-sx,p.ly-sy); return u>ev? pr(front,dd,dd+R*0.35):0; });
  const pos=ICE.pts.map((p,i)=>{ const k=eio(fz[i]);
    const fx=p.lx+p.jx+12*Math.sin(p.w1*u+p.p1), fy=p.ly+p.jy+12*Math.cos(p.w2*u+p.p2);
    return [lerp(fx,p.lx,k),lerp(fy,p.ly,k)]; });
  /* روابط الثلج */
  X.lineWidth=3; for(const [a,b] of ICE.nb){ const k=Math.min(fz[a],fz[b]); if(k<=0.6) continue;
    X.strokeStyle='rgba(220,245,255,'+(0.7*pr(k,0.6,1))+')'; X.beginPath(); X.moveTo(pos[a][0],pos[a][1]); X.lineTo(pos[b][0],pos[b][1]); X.stroke(); }
  /* الذرات: O زرقا + H بيضتين (تدور وهي سايلة، وتثبت لما تتجمّد) */
  ICE.pts.forEach((p,i)=>{ const [x,y]=pos[i], k=fz[i], a=p.rot+(1-k)*u*2.2;
    X.fillStyle=k>0.5?'#BFEFFF':'#59C3F5'; X.beginPath(); X.arc(x,y,10,0,6.283); X.fill();
    X.fillStyle='#FFFFFF'; for(const da of [-0.95,0.95]){ X.beginPath(); X.arc(x+12*Math.cos(a+da),y+12*Math.sin(a+da),4.5,0,6.283); X.fill(); } });
  /* بذرة الثلج (سداسي) + جبهة التجمّد */
  X.save(); X.translate(sx,sy); X.rotate(u*0.3); X.strokeStyle='#FFFFFF'; X.lineWidth=4; X.fillStyle='rgba(255,255,255,.35)';
  X.beginPath(); for(let q=0;q<6;q++){ const an=q*Math.PI/3; X[q?'lineTo':'moveTo'](26*Math.cos(an),26*Math.sin(an)); } X.closePath(); X.fill(); X.stroke(); X.restore();
  if(u>ev && front<R*3){ X.strokeStyle='rgba(255,255,255,'+(0.55*(1-pr(front,R*1.6,R*3)))+')'; X.lineWidth=5; X.beginPath(); X.arc(sx,sy,front,0,6.283); X.stroke(); }
}

/* ---------- starch ---------- */
let ST=null;
function stInit(R){
  const r=rng(7), g=[];
  for(let i=0;i<46;i++){ const a=r()*6.283, rad=Math.sqrt(r())*(R-30); g.push({x:rad*Math.cos(a),y:rad*Math.sin(a),s:9+r()*8,p1:r()*6.28,p2:r()*6.28}); }
  /* التزاحم: رصّة سداسية حول المركز تحت شوي */
  const pk=[], d=27; let n=0;
  for(let ring=0; n<g.length; ring++){ if(ring===0){ pk.push([0,0]); n++; continue; }
    for(let s=0;s<6&&n<g.length;s++) for(let k=0;k<ring&&n<g.length;k++){
      const a0=s*Math.PI/3, a1=(s+2)*Math.PI/3; pk.push([ring*d*Math.cos(a0)+k*d*Math.cos(a1), ring*d*Math.sin(a0)+k*d*Math.sin(a1)]); n++; } }
  g.forEach((q,i)=>{ q.tx=pk[i][0]; q.ty=pk[i][1]+R*0.18; });
  return g;
}
function drawStarch(c,u,R){
  if(!ST) ST=stInit(R);
  /* ضربات متكررة: كل ضربة تقفل الحبيبات 1.1 ث وبعدها ترتخي */
  const hits=(c.hits||[c.ev]).map(h=>h-c.s);
  let jam=0, hitK=-1;
  for(const h of hits){ const a=eio(pr(u,h,h+0.18))*(1-eio(pr(u,h+1.15,h+1.9))); if(a>jam){ jam=a; } if(u>=h-0.35&&u<h+0.3) hitK=h; }
  /* الماء: خطوط جريان خفيفة */
  X.strokeStyle='rgba(120,190,255,.18)'; X.lineWidth=3;
  for(let i=-3;i<=3;i++){ X.beginPath(); for(let x=-R;x<=R;x+=20){ const y=i*52+10*Math.sin(x/40+u*2.4+i)*(1-jam); X[x===-R?'moveTo':'lineTo'](x,y); } X.stroke(); }
  const pos=ST.map(q=>{ const fx=q.x+16*Math.sin(0.9*u+q.p1), fy=q.y+13*Math.cos(1.1*u+q.p2); return [lerp(fx,q.tx,jam),lerp(fy,q.ty,jam)]; });
  /* خطوط التلامس لما تقفل */
  if(jam>0.5){ X.strokeStyle='rgba(255,197,49,'+(pr(jam,0.5,1)*0.9)+')'; X.lineWidth=3.5;
    for(let a=0;a<pos.length;a++) for(let b=a+1;b<pos.length;b++){ if(Math.hypot(pos[a][0]-pos[b][0],pos[a][1]-pos[b][1])<30){ X.beginPath(); X.moveTo(pos[a][0],pos[a][1]); X.lineTo(pos[b][0],pos[b][1]); X.stroke(); } } }
  ST.forEach((q,i)=>{ const [x,y]=pos[i]; X.fillStyle='#F1E4C2'; X.strokeStyle='#B89F6A'; X.lineWidth=2.5;
    X.beginPath(); X.ellipse(x,y,q.s,q.s*0.86,q.p1,0,6.283); X.fill(); X.stroke(); });
  /* القبضة/السهم ينزل لحظة الضربة */
  if(hitK>=0){ const k=pr(u,hitK-0.35,hitK), out=pr(u,hitK+0.05,hitK+0.3);
    const y=lerp(-R-90,-R*0.42,ease(k)) - out*40, al=1-out;
    X.save(); X.globalAlpha=al; X.fillStyle=ACC; X.translate(0,y);
    X.beginPath(); X.moveTo(-26,-90); X.lineTo(26,-90); X.lineTo(26,-10); X.lineTo(52,-10); X.lineTo(0,46); X.lineTo(-52,-10); X.lineTo(-26,-10); X.closePath(); X.fill();
    X.restore();
    if(u>=hitK&&u<hitK+0.35){ const r=pr(u,hitK,hitK+0.35); X.strokeStyle='rgba(255,197,49,'+(1-r)+')'; X.lineWidth=6; X.beginPath(); X.arc(0,-R*0.42+46,30+r*120,0,6.283); X.stroke(); } }
}

/* ---------- field ---------- */
function drawField(c,u,R){
  const ev=c.ev-c.s, k=eio(pr(u,ev,ev+0.7));
  const dy=R*0.42, rx=R*0.66, ry=R*0.17;               /* القرص */
  const bob=k*(-16+6*Math.sin(2.4*u)), my=-R*0.2+bob, mw=R*0.58, mh=R*0.24;
  /* ضباب بارد يطلع من القرص */
  for(let i=0;i<14;i++){ const ph=(u*0.35+i/14)%1, x=(-0.85+1.7*((i*0.618)%1))*rx, y=dy-ph*R*0.55;
    X.fillStyle='rgba(220,240,255,'+(0.16*(1-ph))+')'; X.beginPath(); X.arc(x,y,16+ph*26,0,6.283); X.fill(); }
  /* خطوط المجال: قبل = تخترق القرص · بعد = تلف حواليه */
  X.lineWidth=4; X.setLineDash([18,14]); X.lineDashOffset=-u*60;
  for(const ox of [-0.8,-0.5,-0.22,0.22,0.5,0.8]){
    const sg=Math.sign(ox), x0=ox*mw*0.5, y0=my+mh/2;
    const thruX=x0*1.15, thruY=dy+ry+R*0.55;                    /* مستقيم لتحت عبر القرص */
    const arX=sg*(rx+26+Math.abs(ox)*55), arY=dy;               /* يلف حول طرف القرص */
    const ex=lerp(thruX,arX,k), ey=lerp(thruY,arY+R*0.05,k);
    X.strokeStyle='rgba(255,197,49,'+(0.95-0.25*Math.abs(ox))+')';
    X.beginPath(); X.moveTo(x0,y0);
    X.bezierCurveTo(x0*lerp(1.05,1.7,k), lerp(y0+60,dy-ry-50,k), lerp(ex,arX*0.92,k), lerp(ey-40,dy-ry-10,k), ex, ey);
    /* يرجع فوق للقطب الثاني */
    X.bezierCurveTo(lerp(ex,arX*1.25,k)+sg*40*(1-k), lerp(ey+30,dy+R*0.1,k), sg*(R*0.95), my-mh*1.6, x0*0.7, my-mh/2);
    X.stroke(); }
  X.setLineDash([]);
  /* القرص (موصل فائق) */
  const gd=X.createLinearGradient(0,dy-ry,0,dy+ry*2); gd.addColorStop(0,'#5A6475'); gd.addColorStop(1,'#1E232D');
  X.fillStyle='#161A22'; X.beginPath(); X.ellipse(0,dy+16,rx,ry,0,0,6.283); X.fill();
  X.fillStyle=gd; X.beginPath(); X.ellipse(0,dy,rx,ry,0,0,6.283); X.fill();
  X.strokeStyle='rgba(200,235,255,'+(0.35+0.5*k)+')'; X.lineWidth=4; X.stroke();
  /* المغناطيس N/S */
  sh(18,8,0.45); X.fillStyle='#E5484D'; rr(-mw/2,my-mh/2,mw,mh/2,10); X.fill(); X.fillStyle='#3E7BFA'; rr(-mw/2,my,mw,mh/2,10); X.fill(); nsh();
  T('N',0,my-mh/4+2,'900 34px '+FONT,'#FFFFFF','center','ltr'); T('S',0,my+mh/4+2,'900 34px '+FONT,'#FFFFFF','center','ltr');
}

/* ---------- sand ---------- */
let SD=null;
function sandF(n,m,x,y){ const P=Math.PI; return Math.cos(n*P*x)*Math.cos(m*P*y)-Math.cos(m*P*x)*Math.cos(n*P*y); }
function sandInit(modes){
  const r=rng(3), N=520, g=[];
  for(let i=0;i<N;i++) g.push({x:r(),y:r(),p:r()*6.28});
  const tg=modes.map(([n,m])=>g.map(q=>{ let x=q.x,y=q.y;
    for(let it=0;it<60;it++){ const f=sandF(n,m,x,y), e=1e-3;
      const gx=(sandF(n,m,x+e,y)-f)/e, gy=(sandF(n,m,x,y+e)-f)/e, gg=gx*gx+gy*gy+1e-6;
      x-=f*gx/gg*0.8; y-=f*gy/gg*0.8; x=Math.min(1,Math.max(0,x)); y=Math.min(1,Math.max(0,y)); if(Math.abs(f)<2e-3) break; }
    return [x,y]; }));
  return {g,tg};
}
function drawSand(c,u,R){
  const modes=c.modes||[[1,2],[2,3],[3,5]];
  if(!SD) SD=sandInit(modes);
  const S=R*1.36, x0=-S/2, y0=-S/2;
  X.fillStyle='#161616'; rr(x0,y0,S,S,10); X.fill(); X.strokeStyle='#4A4A4A'; X.lineWidth=4; X.stroke();
  const evs=(c.evs||[c.ev]).map(e=>e-c.s);
  let j=-1; for(let q=0;q<evs.length;q++) if(u>=evs[q]) j=q;
  const k=j<0?0:eio(pr(u,evs[j],evs[j]+1.0));
  const vib=j<0?0.4:(1-k)*1+0.25;
  X.fillStyle='#F2E6C9';
  SD.g.forEach((q,i)=>{ const from=j<=0?[q.x,q.y]:SD.tg[j-1][i], to=j<0?[q.x,q.y]:SD.tg[j][i];
    const x=lerp(from[0],to[0],k), y=lerp(from[1],to[1],k);
    const jx=Math.sin(u*31+q.p)*vib*3, jy=Math.cos(u*27+q.p*1.3)*vib*3;
    X.fillRect(x0+x*S+jx-2.2,y0+y*S+jy-2.2,4.4,4.4); });
  /* نوتة الصوت + رقم الموجة تكبر مع كل شكل */
  const lv=Math.max(0,j)+1; X.strokeStyle=ACC; X.lineWidth=4;
  X.beginPath(); for(let x=-60;x<=60;x+=4){ const y=R*0.86+10*Math.sin(x/60*Math.PI*lv*1.5+u*14); X[x===-60?'moveTo':'lineTo'](x,y);} X.stroke();
}

const DRAW={ice:drawIce,starch:drawStarch,field:drawField,sand:drawSand};

function lens(t){
  for(const c of CFG){
    if(t<c.s||t>c.e) continue;
    const u=t-c.s, R=c.R||R0;
    const open=back(pr(t,c.s,c.s+0.5)), close=1-eio(pr(t,c.e-0.35,c.e)), sc=Math.max(0,Math.min(open,close));
    if(sc<=0.001) continue;
    X.save(); X.translate(c.cx,c.cy); X.scale(sc,sc);
    /* ظل + يد العدسة (تحت يمين) */
    sh(40,16,0.55);
    X.save(); X.rotate(Math.PI/4); X.fillStyle='#2A2A2A'; rr(R+6,-22,150,44,22); X.fill(); X.fillStyle=ACC; rr(R+40,-17,110,34,17); X.fill(); X.restore();
    X.fillStyle='#000'; X.beginPath(); X.arc(0,0,R+14,0,6.283); X.fill(); nsh();
    /* الداخل */
    X.save(); X.beginPath(); X.arc(0,0,R,0,6.283); X.clip();
    const [c1,c2]=COL[c.k]; const gr=X.createRadialGradient(0,-R*0.3,R*0.1,0,0,R*1.1); gr.addColorStop(0,c2); gr.addColorStop(1,c1);
    X.fillStyle=gr; X.fillRect(-R,-R,2*R,2*R);
    try{ DRAW[c.k](c,u,R); }catch(e){ console.error('lens '+c.k+' '+e.message); }
    /* لمعة الزجاج */
    const hl=X.createLinearGradient(-R,-R,R*0.2,R*0.2); hl.addColorStop(0,'rgba(255,255,255,.22)'); hl.addColorStop(0.45,'rgba(255,255,255,0)');
    X.fillStyle=hl; X.fillRect(-R,-R,2*R,2*R);
    X.restore();
    /* الإطار */
    X.lineWidth=16; X.strokeStyle='#EDEDED'; X.beginPath(); X.arc(0,0,R+6,0,6.283); X.stroke();
    X.lineWidth=4; X.strokeStyle=ACC; X.beginPath(); X.arc(0,0,R+15,0,6.283); X.stroke();
    X.restore();
    /* اسم اللي داخل العدسة (حبة تحتها) */
    if(c.label){ const la=Math.min(ease(pr(t,c.s+0.35,c.s+0.7)),close);
      if(la>0){ X.save(); X.globalAlpha=la; X.font='800 36px '+FONT; const w=X.measureText(c.label).width+56, ly=c.cy+(R+15)*sc+44;
        sh(16,6,0.4); X.fillStyle=ACC; rr(c.cx-w/2,ly-30,w,60,30); X.fill(); nsh();
        T(c.label,c.cx,ly+2,'800 36px '+FONT,BG); X.restore(); } }
  }
}
SCENE_LIST.push(['lens',t=>lens(t)]);
})();
