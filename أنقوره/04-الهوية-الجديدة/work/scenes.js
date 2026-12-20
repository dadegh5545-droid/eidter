/* أنقوره 04 — أسلوب تحريري (مو قالب الكبسولات): خط Dubai، محاذاة يمين على شبكة، كشف بقناع بلا ارتداد،
   وأرقام الأسعار مفرّغة من شاشة بيضاء يبان منها الفيديو. التوقيت على نبضات الموسيقى (window.AB.cuts). */
(()=>{
const C=window.AB.cuts, BLUE='#17338F', GREEN='#56B62C', WHITE='#FFFFFF', SOFT='#CFF2B8', MUT='#5B6B9E';
const F=(w,s)=>w+' '+s+'px Dubai';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), oc=x=>1-Math.pow(1-cl(x,0,1),3), p=(t,a,d)=>cl((t-a)/d,0,1);
function tx(s,x,y,font,col,al,dir){X.font=font;X.fillStyle=col;X.textAlign=al||'right';X.direction=dir||'rtl';X.textBaseline='alphabetic';X.fillText(s,x,y);}
/* سطر ينكشف بقناع: ينزلق للأعلى داخل مستطيل قص، بلا ارتداد */
function reveal(s,x,y,font,col,t,t0,o){ o=o||{}; const k=oc(p(t,t0,o.d||0.55)); if(k<=0)return; const sz=parseInt(font.match(/(\d+)px/)[1]), h=sz*1.3;
  X.save(); X.font=font; const w=X.measureText(s).width, al=o.al||'right', x0=al==='right'?x-w:(al==='center'?x-w/2:x);
  X.beginPath(); X.rect(x0-30,y-sz*1.02,w+60,h); X.clip(); X.globalAlpha=cl(k*1.6,0,1);
  if(o.shadow){X.shadowColor='rgba(4,10,40,.55)';X.shadowBlur=26;X.shadowOffsetY=4;}
  tx(s,x,y+(1-k)*h*0.9,font,col,al,o.dir); X.restore(); }
function rule(xr,y,w,t,t0,col,h){const k=oc(p(t,t0,0.6)); if(k<=0)return; X.fillStyle=col; X.fillRect(xr-w*k,y,w*k,h||5);}
function scrim(){const g=X.createLinearGradient(0,0,0,960);g.addColorStop(0,'rgba(6,14,46,.78)');g.addColorStop(0.55,'rgba(6,14,46,.46)');g.addColorStop(1,'rgba(6,14,46,0)');X.fillStyle=g;X.fillRect(0,0,1080,960);}
function scrimLow(){const g=X.createLinearGradient(0,880,0,1920);g.addColorStop(0,'rgba(6,14,46,0)');g.addColorStop(0.3,'rgba(6,14,46,.52)');g.addColorStop(1,'rgba(6,14,46,.86)');X.fillStyle=g;X.fillRect(0,880,1080,1040);}
/* still = الهوك (ظاهر من أول فريم، فوق). low = الكتابة أسفل اللقطة عشان ما تغطي الوجوه (ويمينها 930 بعيد عن أزرار إنستغرام) */
/* pos='low' أسفل اللقطة (بعيد عن الوجوه، ويمينها 930 بعيد عن أزرار إنستغرام) · 'top' فوق · still = ظاهر كامل من أول فريم (الهوك) */
function head(label,l1,l2,t,s0,pos,still){ const low=pos!=='top', xr=low?930:996, y0=low?1092:360, sz=low?112:118;
  if(low)scrimLow(); else scrim();
  if(still){ X.save();X.shadowColor='rgba(4,10,40,.55)';X.shadowBlur=26;X.shadowOffsetY=4; tx(label,xr,y0,F(500,40),SOFT); X.fillStyle=GREEN;X.fillRect(xr-150,y0+24,150,5);
    tx(l1,xr,y0+152,F(700,sz),WHITE); tx(l2,xr,y0+296,F(700,sz),WHITE); X.restore(); return; }
  reveal(label,xr,y0,F(500,40),SOFT,t,s0+0.05,{shadow:1}); rule(xr,y0+24,150,t,s0+0.12,GREEN,5);
  reveal(l1,xr,y0+152,F(700,sz),WHITE,t,s0+0.06,{shadow:1}); reveal(l2,xr,y0+296,F(700,sz),WHITE,t,s0+0.26,{shadow:1}); }
function scrimLow(){const g=X.createLinearGradient(0,880,0,1920);g.addColorStop(0,'rgba(6,14,46,0)');g.addColorStop(0.3,'rgba(6,14,46,.52)');g.addColorStop(1,'rgba(6,14,46,.86)');X.fillStyle=g;X.fillRect(0,880,1080,1040);}

/* ---- الأرقام المفرّغة ---- */
const OC=document.createElement('canvas'); OC.width=1080; OC.height=1920; const O=OC.getContext('2d'); let NSZ=0;
function price(num,hours,t,s0){ if(!NSZ){O.font=F(700,100); NSZ=Math.floor(100*880/O.measureText('100').width);}
  X.fillStyle='rgba(14,36,118,.42)'; X.fillRect(0,0,1080,1920);                       /* صبغة زرقاء على اللقطة داخل الرقم */
  const sc=1.07-0.07*oc(p(t,s0,0.8));
  O.setTransform(1,0,0,1,0,0); O.globalCompositeOperation='source-over'; O.fillStyle='#FFFFFF'; O.fillRect(0,0,1080,1920);
  O.globalCompositeOperation='destination-out'; O.translate(540,1020); O.scale(sc,sc); O.font=F(700,NSZ); O.textAlign='center'; O.textBaseline='alphabetic'; O.direction='ltr'; O.fillStyle='#000'; O.fillText(num,0,NSZ*0.35);
  O.setTransform(1,0,0,1,0,0); O.globalCompositeOperation='source-over'; X.drawImage(OC,0,0,1080,1920);
  tx('أنقوره',996,262,F(700,56),BLUE); tx('عاملة تنظيف بالساعة',996,322,F(400,40),MUT);
  reveal(hours,996,690,F(500,124),BLUE,t,s0+0.05); rule(996,736,912,t,s0+0.02,GREEN,6);
  reveal('ريال',84,1372,F(300,116),BLUE,t,s0+0.2,{al:'left'}); }

function hook(t){ head('أنقوره لخدمات تنظيف المباني','بيتك يبي له تنظيف','وما عندك وقت؟',t,0,'low',true); }
function arrive(t){ head('خلّها على أنقوره','عاملة تنظيف','توصلك لين البيت',t,C[1],'low'); }
function serv(t){ head('خدماتنا','للبيوت والشركات','وعندنا مبيت شهري',t,C[5],'top'); }
function slog(t){ head('أنقوره','فرق النظافة','يبان من أول نظرة',t,C[6],'low'); }
function endc(t){ const s0=C[7]; const a=1-oc(p(t,s0,0.55)); if(a>0){X.fillStyle='rgba(255,255,255,'+a+')';X.fillRect(0,0,1080,1920);}
  reveal('احجز الآن عبر واتساب',540,1238,F(500,62),BLUE,t,s0+0.5,{al:'center'});
  const k=oc(p(t,s0+0.6,0.6)); X.fillStyle=GREEN; X.fillRect(540-90*k,1272,180*k,6);
  reveal('7120 9880',540,1440,F(700,168),BLUE,t,s0+0.7,{al:'center',dir:'ltr'}); }
function film(t){ if(t>=VEND) return;
  if(t<C[1]) hook(t); else if(t<C[2]) arrive(t); else if(t<C[3]) price('80','4 ساعات',t,C[2]); else if(t<C[4]) price('100','5 ساعات',t,C[3]); else if(t<C[5]) price('120','6 ساعات',t,C[4]);
  else if(t<C[6]) serv(t); else if(t<C[7]) slog(t); else endc(t); }
SCENE_LIST.push(['film',film]);
})();
