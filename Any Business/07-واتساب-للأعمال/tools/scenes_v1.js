/* Any Business 07 — واتساب للأعمال. شاشة التطبيق الحقيقية داخل جوال، والكاميرا تتنقّل بين أجزائها على كلام المعلّق.
   الجديد: الهوك «تجمّع» (رسائل من ثلاث جوالات تطير وتتجمّع في جوال واحد) + فلاتر حقيقية تفرز القائمة قدّامك + إعلان يطير ويصير جهة اتصال. */
(()=>{
const WA=window.WA, WD=WA.words, SG=WA.segs, w=i=>WD[i][1];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,k)=>a+(b-a)*k;
const oc=x=>1-Math.pow(1-cl(x,0,1),3), io=x=>{x=cl(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;}, p=(t,a,d)=>cl((t-a)/d,0,1);
const C={teal:'#0E6B60',tealD:'#0A4F47',mint:'#7FE3CF',wa:'#25D366',ink:'#15201E',paper:'#F3F5F4',mut:'#6B7C78',line:'#DCE3E1',soft:'#E2F1ED',white:'#FFFFFF'};
const F=(wt,sz)=>wt+' '+sz+'px Dubai';
function R(x,y,ww,h,r){r=Math.min(r,ww/2,h/2);X.beginPath();X.moveTo(x+r,y);X.arcTo(x+ww,y,x+ww,y+h,r);X.arcTo(x+ww,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+ww,y,r);X.closePath();}
function fillR(x,y,ww,h,r,f,s,lw){R(x,y,ww,h,r);if(f){X.fillStyle=f;X.fill();}if(s){X.strokeStyle=s;X.lineWidth=lw||3;X.stroke();}}
function tx(s,x,y,font,col,al,dir){X.font=font;X.fillStyle=col;X.textAlign=al||'right';X.direction=dir||'rtl';X.textBaseline='alphabetic';X.fillText(s,x,y);}
function tw(s,font){X.font=font;return X.measureText(s).width;}
function circ(x,y,r,f,s,lw){X.beginPath();X.arc(x,y,r,0,6.2832);if(f){X.fillStyle=f;X.fill();}if(s){X.strokeStyle=s;X.lineWidth=lw||3;X.stroke();}}
function check(x,y,r,col,lw){X.save();X.strokeStyle=col;X.lineWidth=lw||r*.22;X.lineCap='round';X.lineJoin='round';X.beginPath();X.moveTo(x-r*.42,y+r*.02);X.lineTo(x-r*.1,y+r*.32);X.lineTo(x+r*.45,y-r*.3);X.stroke();X.restore();}
function waIcon(x,y,r){circ(x,y,r,C.wa);X.save();X.strokeStyle='#fff';X.fillStyle='#fff';X.lineWidth=r*.11;X.beginPath();X.arc(x,y,r*.56,2.25,1.95+6.2832*.93);X.stroke();
  X.beginPath();X.moveTo(x-r*.47,y+r*.3);X.lineTo(x-r*.62,y+r*.66);X.lineTo(x-r*.26,y+r*.52);X.closePath();X.fill();
  X.lineWidth=r*.17;X.lineCap='round';X.beginPath();X.arc(x+r*.05,y-r*.05,r*.24,2.2,4.3);X.stroke();X.restore();}
function person(x,y,r,col){circ(x,y-r*.22,r*.3,col);X.beginPath();X.arc(x,y+r*.62,r*.55,3.3,6.12);X.fillStyle=col;X.fill();}
function reveal(s,x,y,font,col,t,t0,o){o=o||{};const k=oc(p(t,t0,o.d||.5));if(k<=0)return;const sz=parseInt(font.match(/(\d+)px/)[1]),h=sz*1.35;X.save();X.font=font;
  const ww=X.measureText(s).width,al=o.al||'right',x0=al==='right'?x-ww:(al==='center'?x-ww/2:x);X.beginPath();X.rect(x0-40,y-sz*1.05,ww+80,h);X.clip();X.globalAlpha*=cl(k*1.6,0,1);
  if(o.shadow){X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=24;X.shadowOffsetY=4;}tx(s,x,y+(1-k)*h*.9,font,col,al,o.dir);X.restore();}

/* ---------- الخلفية: تدرّج + نقشة النجمة الثمانية (نفس نقشة رأس التطبيق) ---------- */
function star8(x,y,r){X.beginPath();for(let k=0;k<2;k++){const a0=k*Math.PI/4;for(let i=0;i<4;i++){const a=a0+i*Math.PI/2,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?X.lineTo(px,py):X.moveTo(px,py);}X.closePath();}X.stroke();}
function bgDraw(t){const g=X.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#031C18');g.addColorStop(1,'#0A3832');X.fillStyle=g;X.fillRect(0,0,1080,1920);
  const r=X.createRadialGradient(540,900,40,540,900,950);r.addColorStop(0,'rgba(127,227,207,.17)');r.addColorStop(1,'rgba(127,227,207,0)');X.fillStyle=r;X.fillRect(0,0,1080,1920);
  X.save();X.strokeStyle='rgba(127,227,207,.065)';X.lineWidth=1.6;const s=96,off=(t*7)%s;for(let y=-s,j=0;y<1920+s;y+=s,j++)for(let x=-s;x<1080+s;x+=s)star8(x+(j%2?s/2:0),y+off,24);X.restore();}

/* ---------- الكاميرا (إحداثيات الشاشة = بكسل اللقطة ×3) ---------- */
const SW=1290, SH=2646, K0=540/1290, IY=110;
const CAM=[[0,1,645,1323,540,884],[3.75,1,645,1323,540,884],[4.25,2.0,645,880,540,900],[5.5,2.0,645,880,540,900],[6.05,1.9,645,1930,540,900],[7.95,1.9,645,1930,540,900],
 [8.35,2.1,645,1900,540,900],[11.35,2.1,645,1900,540,900],[11.95,1.2,645,1500,540,880],[13.4,1.2,645,1500,540,880],[13.95,1.95,645,1980,540,900],[16.75,1.95,645,1980,540,900],
 [17.15,1.9,645,1820,540,900],[18.45,1.9,645,1820,540,900],[18.95,1.8,645,2060,540,900],[20.1,1.8,645,2060,540,900],[20.6,1.02,645,1323,540,884],[21.2,1.02,645,1323,540,884],
 [21.95,.8,645,1080,540,1430],[99,.8,645,1080,540,1430]];
function cam(t){for(let i=0;i<CAM.length-1;i++){const a=CAM[i],b=CAM[i+1];if(t<b[0]){const k=io((t-a[0])/(b[0]-a[0]));return a.map((v,j)=>j?lerp(v,b[j],k):t);}}return CAM[CAM.length-1];}
const toC=(sx,sy,c)=>[c[4]+(sx-c[2])*K0*c[1],c[5]+(sy-c[3])*K0*c[1]];

/* ---------- بيانات توضيحية للقائمة ---------- */
const ROWS=[{i:'س',t:'استفسار عن الأسعار',m:'كم سعر الباقة الشهرية؟',tm:'الآن',n:2,u:1,o:1,c:0},
 {i:'ح',t:'حجز موعد',m:'أبي أحجز يوم الخميس العصر',tm:'3 د',n:1,u:1,o:1,c:0},
 {i:'ع',t:'عميل من إعلان',m:'شفت إعلانكم وحاب أستفسر',tm:'8 د',n:1,u:1,o:1,c:0,ad:1},
 {i:'م',t:'متابعة طلب',m:'تمام وصلني، شكرًا لكم',tm:'1 س',n:0,u:0,o:0,c:1},
 {i:'و',t:'سؤال عن الموقع',m:'وين موقعكم بالضبط؟',tm:'2 س',n:0,u:0,o:1,c:0}];
const FILT=[[-1,'all'],[w(17)-.05,'u'],[w(19)-.05,'o'],[w(20)-.05,'c'],[w(21)-.05,'all']];
const match=(r,f)=>f==='all'?1:(f==='u'?r.u:f==='o'?r.o:r.c);
function filt(t){let i=0;for(let k=0;k<FILT.length;k++)if(t>=FILT[k][0])i=k;return [FILT[i][1],i?FILT[i-1][1]:'all',FILT[i][0]];}
function row(r,x0,y,ww,h,a,hl){if(a<=.01)return;X.save();X.globalAlpha*=a;fillR(x0,y,ww,h,36,C.white,hl?C.teal:C.line,hl?5:3);
  const xr=x0+ww;circ(xr-82,y+h/2,50,r.ad?'#FFF0D2':'#DCEFEA');tx(r.i,xr-82,y+h/2+17,F(700,46),r.ad?'#A66A00':C.teal,'center');
  const tf=F(700,42);tx(r.t,xr-156,y+62,tf,C.ink);let tagx=xr-156-tw(r.t,tf)-22;
  if(r.ad){const s='إعلان',f2=F(600,28),ws=tw(s,f2)+34;fillR(tagx-ws,y+30,ws,44,22,'#FFF0D2');tx(s,tagx-17,y+62,f2,'#A66A00');}
  if(r.c){const s='مغلقة',f2=F(600,28),ws=tw(s,f2)+34;fillR(tagx-ws,y+30,ws,44,22,'#ECEFEE');tx(s,tagx-17,y+62,f2,C.mut);}
  tx(r.m,xr-156,y+h-40,F(400,37),r.n?'#3B4A47':C.mut);tx(r.tm,x0+40,y+60,F(400,32),r.n?'#128C4A':C.mut,'left');
  if(r.n){circ(x0+66,y+h-52,25,C.wa);tx(String(r.n),x0+66,y+h-41,F(700,30),'#fff','center','ltr');}X.restore();}
function chip(x0,x1,y,label,on,h){h=h||124;fillR(x0,y,x1-x0,h,h/2,on?C.soft:C.white,on?C.teal:'#D3DBD8',on?4.5:3);
  if(on){circ(x1-56,y+h/2,24,C.teal);check(x1-56,y+h/2,24,'#fff',5);}else circ(x1-56,y+h/2,22,null,'#9AA8A5',4);tx(label,x1-98,y+h/2+15,F(600,43),C.ink);}

/* ---------- محتوى الشاشة ---------- */
const TABS=[[-1,'chats'],[w(25)-.05,'contacts'],[w(33)-.15,'templates'],[w(35)-.12,'broadcast'],[21.0,'chats']];
const IMG=n=>document.getElementById('cap_'+n);
function cover(y0,y1){X.fillStyle=C.paper;X.fillRect(0,y0,SW,y1-y0);}
function tabChats(t,late){const tTap=w(8)+.22,tCon=w(10)+.12,tList=w(12)-.05;
  if(!late&&t>=tTap&&t<tTap+.7){const k=p(t,tTap,.7);X.save();X.globalAlpha=.35*(1-k);circ(645,796,lerp(40,360,oc(k)),C.teal);X.restore();}
  const ca=late?1:oc(p(t,tCon,.45));if(ca>0){X.save();X.globalAlpha=ca;X.translate(645,664);X.scale(lerp(.97,1,ca),lerp(.97,1,ca));X.translate(-645,-664);
    fillR(54,397,1182,535,60,'#E6F4EF','#BEE3D5',4);waIcon(1236-62-60,397+122,60);const tf=F(700,62),title='واتساب مربوط';tx(title,1236-62-140,397+142,tf,C.ink);
    const cx=1236-62-140-tw(title,tf)-46;circ(cx,397+122,26,C.wa);check(cx,397+122,26,'#fff',5);
    circ(1236-90,397+262,11,C.wa);tx('متصل وجاهز يستقبل رسائل عملائك',1236-118,397+276,F(500,42),'#2F6F62');
    tx('المحادثات والقوالب والرسائل الجماعية، كل ذلك من هنا.',1236-62,397+372,F(400,40),C.mut);
    fillR(1236-62-420,397+420,420,74,37,C.white,'#BEE3D5',3);tx('إعدادات الرقم',1236-62-48,397+468,F(600,34),C.teal);X.restore();}
  const la=late?1:p(t,tList,.25);if(la<=0)return;X.save();X.globalAlpha=la;cover(1620,2515);
  const [f,pf,tc]=filt(t),kf=oc(p(t,tc,.38));chip(1006,1235,1472,'الكل',f==='all');chip(649,977,1472,'غير مقروءة',f==='u');chip(341,622,1472,'مفتوحة',f==='o');chip(59,314,1472,'مغلقة',f==='c');
  let y=1652;ROWS.forEach((r,i)=>{const ap=late?1:oc(p(t,tList+.1+.11*i,.45)),v=lerp(match(r,pf),match(r,f),kf);row(r,54,y+(1-ap)*90,1182,150,ap*(.04+.96*v),false);y+=164*(.25+.75*v);});X.restore();}
function tabContacts(t){cover(1830,1900);tx('كل جهات الاتصال',1236,1876,F(600,40),C.teal);
  const tNew=w(29),tF=w(30)-.1,on=t>=tF;cover(1440,1760);chip(963,1233,1472,'الجميع',!on,123);chip(459,933,1472,'راسلوا على واتساب',false,123);chip(831,1230,1625,'جاؤوا من إعلان',on,123);
  cover(1920,2515);const list=[{i:'س',t:'استفسار عن الأسعار',m:'راسل على واتساب',tm:'',n:0},{i:'ح',t:'حجز موعد',m:'راسل على واتساب',tm:'',n:0},{i:'م',t:'متابعة طلب',m:'راسل على واتساب',tm:'',n:0}];
  const kn=oc(p(t,tNew,.45)),kf=oc(p(t,tF,.35));let y=1930;
  if(kn>0){row({i:'ع',t:'عميل جديد',m:'جاء من إعلان · انضاف تلقائيًا',tm:'',n:0,ad:1},54,y,1182,150,kn,kf>.5);y+=164*kn;}
  list.forEach(r=>{row(r,54,y,1182,150,1-.8*kf,false);y+=164;});}
function bubble(x0,x1,y,lines,a){const h=58*lines.length+56;fillR(x0,y,x1-x0,h,30,'#DCF8C6');lines.forEach((s,i)=>tx(s,x1-34,y+76+58*i,F(400,38),'#1E2B28'));return h;}
function badge(xr,y,k){if(k<=0)return;const s='معتمد',f=F(600,30),ww=tw(s,f)+86;X.save();X.globalAlpha*=cl(k*1.5,0,1);X.translate(xr-ww/2,y+24);X.scale(lerp(1.25,1,k),lerp(1.25,1,k));
  fillR(-ww/2,-24,ww,48,24,'#E2F6EA','#9ED9B5',2.5);circ(ww/2-26,0,14,'#169A52');check(ww/2-26,0,14,'#fff',3.5);tx(s,ww/2-50,11,f,'#137A43');X.restore();}
function tabTemplates(t){cover(1600,2515);const T=[[w(33),'تذكير بالموعد',['مرحبًا، نذكّرك بموعدك غدًا.','للتأكيد اضغط «تأكيد».'],['تأكيد','تغيير الموعد']],[w(33)+.28,'عرض جديد',['عرض نهاية الأسبوع وصل!','احجز الحين قبل ما تخلص المواعيد.'],['احجز الحين']]];
  let y=1640;T.forEach(([t0,title,lines,btns],i)=>{const k=oc(p(t,t0,.5));if(k<=0){y+=430;return;}X.save();X.globalAlpha*=k;X.translate(0,(1-k)*120);
    fillR(54,y,1182,400,44,C.white,C.line,3);tx(title,1236-50,y+74,F(700,44),C.ink);badge(54+50+160,y+40,oc(p(t,w(34)+.12*i,.35)));
    const h=bubble(300,1186,y+104,lines);let bx=1186;btns.forEach(b=>{const f=F(600,34),bw=tw(b,f)+70;fillR(bx-bw,y+104+h+18,bw,68,34,C.white,'#BFD9D2',3);tx(b,bx-35,y+104+h+64,f,C.teal);bx-=bw+16;});
    X.restore();y+=430;});}
function tabBroadcast(t){const tTap=w(35)+.25,tSheet=w(35)+.55,tAud=w(37)-.05,tSend=w(38);
  if(t>=tTap&&t<tTap+.7){const k=p(t,tTap,.7);X.save();X.globalAlpha=.35*(1-k);circ(645,1593,lerp(40,380,oc(k)),C.teal);X.restore();}
  const ks=io(p(t,tSheet,.55));if(ks<=0)return;X.save();X.fillStyle='rgba(10,20,18,'+(.28*ks)+')';X.fillRect(0,0,SW,SH);
  const y0=lerp(SH,1420,ks);fillR(0,y0,SW,SH-y0+80,70,C.white);fillR(SW/2-70,y0+26,140,12,6,'#D5DCDA');
  tx('رسالة جماعية',1236-20,y0+130,F(700,58),C.ink);tx('لمن ترسلها؟',1236-20,y0+214,F(500,40),C.mut);
  const on=t>=tAud;chip(780,1216,y0+250,'كل جهات الاتصال',!on,110);chip(330,760,y0+250,'المهتمون بخدمة',on,110);
  const pressed=t>=tSend&&t<tSend+.25;bubble(250,1216,y0+400,['عرض نهاية الأسبوع وصل!','احجز الحين قبل ما تخلص المواعيد.']);
  fillR(74,y0+640,1142,130,65,pressed?C.tealD:C.teal);tx('إرسال',645,y0+722,F(700,46),'#fff','center');
  if(t>=tSend){const k=p(t,tSend,.6);X.globalAlpha=1-k;circ(645,y0+705,lerp(30,300,oc(k)),'rgba(255,255,255,.35)');}X.restore();}
function screen(t){X.fillStyle=C.paper;X.fillRect(0,0,SW,SH);let i=0;for(let k=0;k<TABS.length;k++)if(t>=TABS[k][0])i=k;
  const draw=(n,ox)=>{X.save();X.translate(ox,0);const im=IMG(n);if(im&&im.complete)X.drawImage(im,0,IY,SW,im.height*SW/im.width);
    if(n==='chats')tabChats(t,TABS[i][0]>=21);else if(n==='contacts')tabContacts(t);else if(n==='templates')tabTemplates(t);else tabBroadcast(t);X.restore();};
  const tc=TABS[i][0],k=i?io(p(t,tc,.45)):1;if(k<1&&i){draw(TABS[i-1][1],SW*k*(TABS[i][0]>=21?-1:1));draw(TABS[i][1],-SW*(1-k)*(TABS[i][0]>=21?-1:1));}else draw(TABS[i][1],0);
  X.fillStyle=C.paper;X.fillRect(0,0,SW,IY);tx('9:41',150,82,F(600,46),C.ink,'center','ltr');fillR(SW/2-175,26,350,98,49,'#050707');
  fillR(1092,52,92,40,12,null,C.ink,3.5);fillR(1100,60,62,24,6,C.ink);fillR(1188,64,8,16,3,C.ink);for(let j=0;j<4;j++)fillR(980+j*20,82-j*10,13,14+j*10,3,C.ink);}
function phone(t){const c=cam(t),rise=1-oc(p(t,2.55,.85));if(t<2.55)return c;X.save();X.globalAlpha=cl(p(t,2.55,.35),0,1);X.translate(c[4],c[5]+rise*1350);X.scale(K0*c[1],K0*c[1]);X.translate(-c[2],-c[3]);
  X.save();X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=70;X.shadowOffsetY=34;fillR(-40,-40,SW+80,SH+80,200,'#080C0C');X.restore();fillR(-40,-40,SW+80,SH+80,200,null,'rgba(255,255,255,.16)',5);
  fillR(-14,-14,SW+28,SH+28,172,null,'#1C2422',6);R(0,0,SW,SH,158);X.save();X.clip();screen(t);X.restore();fillR(SW/2-160,SH-46,320,12,6,'rgba(20,30,28,.55)');X.restore();return c;}

/* ---------- الهوك: ثلاث جوالات تتعبّى إشعارات… والرسائل تتجمّع ---------- */
const PH=[[232,1140,1,-.14],[540,1075,1.06,0],[848,1140,1,.14]];
const BN=[[0,.30,'كم سعر الخدمة؟'],[2,.55,'وين موقعكم؟'],[1,.95,'أبي أحجز موعد'],[0,1.55,'متى تفتحون؟'],[2,1.8,'عندكم توصيل؟'],[1,2.15,'رد علي لو سمحت']];
function banner(x,y,ww,msg,a){if(a<=0)return;X.save();X.globalAlpha*=a;fillR(x,y,ww,96,22,'rgba(244,248,246,.95)');waIcon(x+ww-34,y+34,17);
  tx('واتساب · عميل',x+ww-62,y+42,F(600,17),'#55625F');tx(msg,x+ww-20,y+80,F(600,22),C.ink);tx('الآن',x+18,y+42,F(400,16),'#7A8784','left');X.restore();}
function hook(t){if(t>3.4)return;const conv=io(p(t,2.42,.75)),out=io(p(t,2.5,.7));
  const ha=1-p(t,2.72,.3);if(ha>0){X.save();X.globalAlpha=ha;X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=26;tx('رسايل عملائك',540,372-p(t,0,3)*14,F(700,100),'#fff','center');tx('ضايعة بين الجوالات؟',540,500-p(t,0,3)*14,F(700,100),C.mint,'center');X.restore();}
  PH.forEach(([x,y,s,r],j)=>{const dx=(j-1)*out*260,a=1-out;if(a<=0)return;X.save();X.globalAlpha=a;X.translate(x+dx,y+out*180);X.rotate(r);X.scale(s,s);
    X.save();X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=40;X.shadowOffsetY=20;fillR(-150,-310,300,620,46,'#0A1110');X.restore();fillR(-150,-310,300,620,46,null,'rgba(255,255,255,.18)',2.5);
    const g=X.createLinearGradient(0,-298,0,298);g.addColorStop(0,'#12433C');g.addColorStop(1,'#0A2622');R(-138,-298,276,596,38);X.fillStyle=g;X.fill();fillR(-46,-288,92,26,13,'#050707');
    tx('9:41',0,-178,F(300,66),'rgba(255,255,255,.92)','center','ltr');X.restore();});
  const stack=[0,0,0];BN.forEach(([j,t0,msg])=>{const k=oc(p(t,t0,.35));if(k<=0)return;const [x,y,s,r]=PH[j],i=stack[j]++,n=BN.filter(b=>b[0]===j&&b[1]<=t).length;
    const ly=-150+(n-1-i)*106,bx=-128,by=lerp(-300,ly,k);
    const ph=[x+(j-1)*out*260,y+out*180];const cs=Math.cos(r),sn=Math.sin(r);let gx=ph[0]+(bx+128)*s*cs-(by+48)*s*sn,gy=ph[1]+(bx+128)*s*sn+(by+48)*s*cs;
    const tgx=540,tgy=980,kk=conv*(1-.12*i);const fx=lerp(gx,tgx,kk),fy=lerp(gy,tgy,kk)-Math.sin(kk*3.1416)*160,sc=s*lerp(1,.35,kk),rot=lerp(r,0,kk);
    X.save();X.translate(fx,fy);X.rotate(rot);X.scale(sc,sc);banner(-128,-48,256,msg,k*(1-p(t,3.05,.2)));X.restore();});}

/* ---------- عناصر فوق الجوال (مساحة الشاشة الكاملة) ---------- */
function adFly(t,c){const t0=w(28)-.25,t1=w(29);if(t<t0-.1||t>t1+.05)return;const a=oc(p(t,t0-.1,.3)),k=io(p(t,t0+.25,t1-t0-.25));
  const [tx2,ty2]=toC(645,1930+75,c);const x=lerp(820,tx2,k),y=lerp(470,ty2,k),s=lerp(1,.18,k);X.save();X.globalAlpha=a*(1-p(t,t1-.15,.15));X.translate(x,y);X.rotate(lerp(-.07,0,k));X.scale(s,s);
  X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=40;X.shadowOffsetY=18;fillR(-190,-240,380,480,28,C.white);X.shadowColor='transparent';
  circ(150,-200,22,C.teal);tx('حسابك',118,-205,F(700,24),C.ink);tx('إعلان ممول',118,-178,F(400,18),C.mut);
  const g=X.createLinearGradient(-190,-150,190,110);g.addColorStop(0,'#0E6B60');g.addColorStop(1,'#7FE3CF');X.fillStyle=g;X.fillRect(-190,-150,380,250);
  tx('عرض الأسبوع',0,-15,F(700,44),'#fff','center');tx('احجز الحين',0,35,F(500,28),'rgba(255,255,255,.9)','center');
  fillR(-166,125,332,78,16,C.wa);waIcon(120,164,20);tx('أرسل رسالة واتساب',92,174,F(700,24),'#fff');X.restore();}
const AV=[[132,640],[110,880],[132,1120],[110,1360],[948,640],[970,880],[948,1120],[970,1360]];
function sendFly(t,c){const tS=w(38)+.1;if(t<tS-.3||t>21.6)return;const fa=1-p(t,21.15,.4),ap=oc(p(t,tS-.25,.35));
  AV.forEach(([x,y],i)=>{X.save();X.globalAlpha=ap*fa;circ(x,y,46,'rgba(255,255,255,.1)','rgba(127,227,207,.6)',3);person(x,y,30,'rgba(255,255,255,.85)');
    const k=io(p(t,tS+.05*i,.55));const [sx,sy]=toC(645,2380,c);if(k>0&&k<1){const bx=lerp(sx,x,k),by=lerp(sy,y,k)-Math.sin(k*3.1416)*120;fillR(bx-34,by-22,68,44,16,'#DCF8C6');}
    if(k>=1){const kc=oc(p(t,tS+.05*i+.55,.25));X.globalAlpha*=kc;circ(x+32,y+32,18,C.wa);check(x+32,y+32,18,'#fff',4);}X.restore();});}

/* ---------- العناوين والترجمة ---------- */
const HD=[[2.95,w(12)-.1,'اربط رقم شركتك'],[w(12)-.1,w(17)-.15,'كل المحادثات في مكان واحد'],[w(17)-.15,w(25)-.15,'فرز واضح.. ولا عميل يضيع'],[w(25)-.15,w(33)-.2,'عملاء إعلاناتك يوصلون هنا'],
 [w(33)-.2,w(35)-.15,'قوالب معتمدة من ميتا'],[w(35)-.15,21.05,'رسالة جماعية للمهتمين بس']];
function heads(t){if(t<2.9||t>21.3)return;const g=X.createLinearGradient(0,0,0,460);g.addColorStop(0,'rgba(3,24,20,.98)');g.addColorStop(.7,'rgba(3,24,20,.97)');g.addColorStop(1,'rgba(3,24,20,0)');
  X.save();X.globalAlpha=p(t,2.9,.3)*(1-p(t,21.0,.3));X.fillStyle=g;X.fillRect(0,0,1080,460);
  tx('Any Business',1000,214,F(700,30),C.mint,'right','ltr');X.fillStyle=C.mint;X.fillRect(1000-tw('Any Business',F(700,30))-26,205,14,2.5);tx('واتساب للأعمال',1000-tw('Any Business',F(700,30))-46,214,F(500,30),'rgba(255,255,255,.75)');
  HD.forEach(([a,b,s])=>{if(t<a-.05||t>b+.25)return;X.save();X.globalAlpha*=1-p(t,b,.22);reveal(s,1000,300,F(700,62),'#fff',t,a,{d:.45,shadow:1});X.restore();});
  if(t>=w(12)-.1)tx('مثال توضيحي',80,214,F(400,24),'rgba(255,255,255,.5)','left');X.restore();}
const CH=(()=>{const out=[];for(let s=1;s<=4;s++){const [a,b]=SG[s];let cur=[];const ids=WD.map((x,i)=>i).filter(i=>WD[i][1]>=a-.05&&WD[i][1]<b);
  ids.forEach((i,n)=>{cur.push(i);const end=/[،,.؟]$/.test(WD[i][0])||n===ids.length-1;if(cur.length>=4||end){out.push(cur);cur=[];}});}return out;})();
function disp(ids){const s=ids.map(i=>WD[i][0]).join(' ');return s.replace('إني بزنس','Any Business').replace(/[،,.]$/,'');}
function subs(t){if(t<2.85||t>21)return;const g=X.createLinearGradient(0,1330,0,1920);g.addColorStop(0,'rgba(3,22,19,0)');g.addColorStop(.35,'rgba(3,22,19,.7)');g.addColorStop(1,'rgba(3,22,19,.9)');
  X.save();X.globalAlpha=p(t,2.85,.3)*(1-p(t,20.85,.25));X.fillStyle=g;X.fillRect(0,1330,1080,590);let cur=null,nx=99;
  for(let k=0;k<CH.length;k++){const a=WD[CH[k][0]][1]-.06;if(t>=a){cur=k;nx=k+1<CH.length?WD[CH[k+1][0]][1]-.06:WD[CH[k][CH[k].length-1]][2]+.35;}}
  if(cur!==null&&t<nx+.05){const s=disp(CH[cur]),a=WD[CH[cur][0]][1]-.06,k=oc(p(t,a,.25));X.globalAlpha*=k;let f=F(600,54);if(tw(s,f)>930)f=F(600,Math.floor(54*930/tw(s,f)));
    X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=18;tx(s,540,1572+(1-k)*14,f,'#fff','center');X.shadowColor='transparent';const lw=tw(s,f)*Math.min(1,(t-a)/Math.max(.3,nx-a));X.fillStyle=C.mint;X.fillRect(540-tw(s,f)/2,1598,lw,4);}
  X.restore();}

/* ---------- الختام ---------- */
function outro(t){const t0=w(39);if(t<t0-.1)return;const k=oc(p(t,t0,.6));X.save();X.globalAlpha=k;X.translate(540,330);X.scale(lerp(.92,1,k),lerp(.92,1,k));
  X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=40;X.shadowOffsetY=14;fillR(-86,-86,172,172,44,'#fff');X.shadowColor='transparent';tx('AB',0,30,'800 82px Arial',C.teal,'center','ltr');X.restore();
  reveal('Any Business',540,560,F(700,74),'#fff',t,w(40)-.05,{al:'center',dir:'ltr',d:.5});
  reveal('واتساب شركتك',540,730,F(700,104),'#fff',t,w(41)-.05,{al:'center',d:.5,shadow:1});reveal('صار منظّم.',540,870,F(700,104),C.mint,t,w(43)-.05,{al:'center',d:.5,shadow:1});
  const kc=oc(p(t,w(44)+.5,.5));if(kc>0){X.save();X.globalAlpha=kc;const s='فعّله من قسم «واتساب» في التطبيق',f=F(500,36),ww=tw(s,f)+70;fillR(540-ww/2,940,ww,72,36,'rgba(127,227,207,.12)','rgba(127,227,207,.45)',2);tx(s,540,988,f,'#E6FFF8','center');X.restore();}}

function film(t){if(t>=VEND)return;bgDraw(t);hook(t);const c=phone(t);adFly(t,c);sendFly(t,c);heads(t);subs(t);outro(t);}
SCENE_LIST.push(['film',film]);
})();
