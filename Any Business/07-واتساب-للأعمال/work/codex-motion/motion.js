(() => {
const c=document.getElementById('film'), x=c.getContext('2d',{alpha:false});
const C={ink:'#102d2a',deep:'#0a2227',teal:'#0e7164',mint:'#8af5ce',paper:'#f3f8f2',mut:'#51756b',white:'#fff',line:'#dbebe4'};
const w=window.words.map(row=>row[1]);
const clamp=(z)=>Math.max(0,Math.min(1,z));
const ramp=(t,a,b)=>clamp((t-a)/(b-a));
const smooth=z=>{z=clamp(z);return z*z*(3-2*z)};
const mix=(a,b,k)=>a+(b-a)*k;
const f=(t,a,b)=>smooth(ramp(t,a,b));
function box(l,y,W,H,r,fill,stroke){x.beginPath();x.roundRect(l,y,W,H,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=2;x.stroke()}}
function circle(l,y,r,fill,stroke,width=3){x.beginPath();x.arc(l,y,r,0,Math.PI*2);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=width;x.stroke()}}
function text(s,l,y,size,col=C.ink,align='right',b=700,dir='rtl'){
 x.font=b+' '+size+'px Dubai';x.textAlign=align;x.direction=dir;x.fillStyle=col;x.fillText(s,l,y)
}
function alpha(opacity,draw){x.save();x.globalAlpha*=clamp(opacity);draw();x.restore()}
function pop(t,a,draw){let k=f(t,a,a+.34);alpha(k,()=>{x.translate(0,(1-k)*26);draw()})}
function bg(t){
 const linear=x.createLinearGradient(30,0,1080,1920);linear.addColorStop(0,'#102f30');linear.addColorStop(.55,'#0c252a');linear.addColorStop(1,'#071a23');x.fillStyle=linear;x.fillRect(0,0,1080,1920);
 const g=x.createRadialGradient(530,930,65,530,930,860);g.addColorStop(0,'#28c5a747');g.addColorStop(1,'#0e6b6100');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.fillStyle='#87c9bb22';for(let j=0;j<26;j++)for(let i=0;i<15;i++){x.beginPath();x.arc(44+i*71,51+j*73,1.8,0,Math.PI*2);x.fill()}
}
function brand(y=104){
 box(72,y-40,55,55,14,C.paper);text('AB',99,y-4,27,C.teal,'center',700,'ltr');
 text('Any Business',145,y-4,33,C.white,'left',700,'ltr');
}
function phone(l=150,y=400,W=780,H=1210,draw){
 x.save();x.shadowColor='#03161ca8';x.shadowBlur=54;x.shadowOffsetY=27;box(l,y,W,H,61,'#081519','#9dd7c385');x.restore();
 box(l-7,y+213,7,98,4,'#467569');box(l+W,y+267,7,122,4,'#467569');
 const inner=[l+16,y+16,W-32,H-32];
 x.save();box(...inner,48,C.paper);x.clip();draw(...inner);x.restore();
}
function top(title,desc,t,a){
 pop(t,a,()=>{text(title,1004,240,75,C.white);text(desc,1004,302,38,C.mint,'right',500)});
}
function sub(t,a,s){pop(t,a,()=>{box(92,1696,896,108,28,'#132f34','#52786b');text(s,540,1766,44,C.white,'center')})}
function pulse(px,py,t,a){
 const k=ramp(t,a,a+.58);if(k>0&&k<1){alpha((1-k)*.94,()=>circle(px,py,mix(14,72,k),null,C.teal,6));alpha((1-k)*.27,()=>circle(px,py,mix(14,58,k),C.mint))}
}
function icon(s,px,py,color){circle(px,py,36,color);text(s,px,py+14,34,C.teal,'center')}
function notification(l,y,W,title,detail,accent='#d9f3e8'){
 box(l,y,W,122,29,C.white);icon('و',l+W-66,y+61,accent);
 text(title,l+W-117,y+52,34,C.ink);text(detail,l+W-117,y+91,28,C.mut,'right',500)
}
function hook(t){
 let k=f(t,2.32,2.95);
 alpha(1-k,()=>{pop(t,.19,()=>text('رسايل عملائك',540,378,106,C.white,'center'));
 pop(t,w[2]-.14,()=>text('ضايعة؟',540,536,139,C.mint,'center'))});
 const msgs=[['استفسار عن سعر','كم سعر الخدمة؟',.30],['طلب موعد','أبي أحجز الخميس',.80],['رسالة من إعلان','شفت إعلانكم',1.25]];
 msgs.forEach(([a,b,at],i)=>{
  const e=f(t,at,at+.48),l=mix(72+i*94,161,k),y=mix(750+i*188+(1-e)*92,960,k);
  alpha(e*(1-f(t,2.70,2.96)),()=>{x.save();x.shadowColor='#071c2377';x.shadowBlur=25;notification(l,y,760-i*49,a,b);x.restore()})
 });
}
function clipActual(t,px,py,pw,ph){
 const list=window.recording;let lo=0,hi=list.length;
 while(lo<hi){const mid=(lo+hi)>>1;if(list[mid].t<t)lo=mid+1;else hi=mid}
 const im=list[Math.max(0,lo-1)].image;
 const off=Math.round(im.height*.057), H=im.height-off;
 x.drawImage(im,0,off,im.width,H,px,py,pw,ph);
}
function chrome(px,py,pw,ph,label){
 box(px,py,pw,ph,0,C.paper);
 box(px,py,pw,118,0,'#dfefe8');
 text('واتساب للأعمال',px+pw-38,py+71,54,C.ink);
 text(label,px+pw-38,py+160,31,C.mut,'right',500);
}
const conversations=[
 ['س','استفسار عن السعر','كم سعر الباقة؟','جديدة','#e0f5e8'],
 ['ح','طلب موعد','أبي أحجز الخميس','مفتوحة','#dbf2eb'],
 ['ع','متابعة عرض','شفت إعلانكم','مفتوحة','#f6e9d5'],
 ['م','طلب مكتمل','وصلني، شكرًا','مغلقة','#e9eeec']
];
const filters=[[-5,0],[w[17],1],[w[19],2],[w[20],3],[w[21]+.78,0]];
const ids=(k)=>k===1?[0]:k===2?[1,2]:k===3?[3]:[0,1,2,3];
function row(d,px,y,W,opacity=1){
 alpha(opacity,()=>{const [i,a,b,status,color]=d;box(px,y,W,128,23,C.white,C.line);icon(i,px+W-62,y+64,color);
 text(a,px+W-113,y+55,37,C.ink);text(b,px+W-113,y+96,29,C.mut,'right',500);
 box(px+17,y+42,122,48,19,color);text(status,px+78,y+75,25,C.teal,'center')})
}
function chats(t,px,py,pw,ph){
 chrome(px,py,pw,ph,'صندوق المحادثات · مثال توضيحي');
 const active=filters.findLastIndex(([a])=>t>=a),w0=(pw-76)/4;
 let key=filters[active][1];
 const names=['الكل','غير مقروءة','مفتوحة','مغلقة'];
 names.forEach((s,i)=>{const l=px+38+(3-i)*w0;box(l+3,py+199,w0-10,62,21,key===i?'#caebde':C.white,key===i?C.teal:C.line);
 text(s,l+w0/2,py+241,29,key===i?C.teal:C.mut,'center')});
 pulse(px+38+(3-key+.5)*w0,py+229,t,filters[active][0]);
 let now=ids(key),prev=ids(filters[Math.max(0,active-1)][1]),m=f(t,filters[active][0],filters[active][0]+.33);
 for(let id=0;id<4;id++){
  const a=prev.indexOf(id),b=now.indexOf(id);
  if(a<0&&b<0)continue;
  const y=py+299+mix(a<0?b+.22:a,b<0?a+.22:b,m)*152;
  row(conversations[id],px+30,y,pw-60,mix(a<0?0:1,b<0?0:1,m));
 }
 box(px+26,py+ph-144,pw-52,84,27,'#e2f0e9');text('تابع الرسائل اللي تحتاج رد',px+pw/2,py+ph-90,34,C.teal,'center');
}
function leads(t,px,py,pw,ph){
 chrome(px,py,pw,ph,'جهات الاتصال · مثال توضيحي');
 const phase=f(t,w[28]-.25,w[30]+.16);
 box(px+35,py+207,pw-70,72,23,C.white,C.line);text('المصدر: إعلان',px+pw-72,py+255,33,C.teal);
 row(['ح','حجز موعد','وصل من النموذج','مفتوحة','#e0f4e7'],px+35,py+482,pw-70,.78);
 if(phase>0){alpha(phase,()=>{row(['ع','استفسار جديد','جاء من إعلان','إعلان','#f6ead1'],px+35,py+320,pw-70);pulse(px+pw-65,py+387,t,w[30]+.12)})}
}
function flying(t){
 const k=f(t,w[28]-.18,w[30]+.05);
 if(k<=0||k>=1)return;
 x.save();x.translate(mix(856,540,k),mix(496,771,k)-88*Math.sin(Math.PI*k));x.rotate(.12*(1-k));x.scale(mix(1,.25,k),mix(1,.25,k));
 box(-152,-116,304,232,26,C.white);box(-134,-98,268,124,17,'#d1eddf');text('إعلان',0,-22,51,C.teal,'center');text('راسلنا على واتساب',0,83,32,C.ink,'center');x.restore()
}
function templates(t,px,py,pw,ph){
 chrome(px,py,pw,ph,'القوالب · مثال توضيحي');
 const approved=f(t,w[34]-.13,w[34]+.29);
 const send=f(t,w[35]-.16,w[35]+.38);
 pop(t,w[33]-.17,()=>{
 box(px+40,py+220,pw-80,373,30,C.white,C.line);text('تذكير بالموعد',px+pw-74,py+297,42,C.ink);
 box(px+68,py+343,pw-136,129,22,'#d8f2df');text('نذكّرك بموعدك بكرة',px+pw-96,py+423,43,C.ink);
 box(px+68,py+500,pw-136,60,18,'#edf5eb');text('تأكيد الموعد',px+pw/2,py+542,33,C.teal,'center');
 alpha(approved,()=>{box(px+68,py+247,132,54,17,'#cceee0');text('معتمد',px+134,py+285,31,C.teal,'center')})
 });
 alpha(send,()=>{x.translate(0,(1-send)*90);
 box(px+40,py+653,pw-80,293,29,C.white,C.line);text('رسالة جماعية',px+pw-74,py+727,43,C.ink);
 box(px+68,py+771,pw-136,74,21,'#cceee0');text('المهتمون اللي وافقوا',px+pw-98,py+821,37,C.teal);
 text('اختر المستلمين قبل الإرسال',px+pw-74,py+907,30,C.mut,'right',500)
 });
}
function outro(t){
 const k=f(t,20.82,21.52);
 alpha(k,()=>{x.fillStyle='#102f31';x.fillRect(0,0,1080,1920)});
 pop(t,21.15,()=>{box(460,483,160,160,42,C.paper);text('AB',540,591,66,C.teal,'center',700,'ltr')});
 pop(t,w[39]-.18,()=>{text('واتساب شركتك',540,833,104,C.white,'center');text('صار منظّم.',540,965,115,C.mint,'center')});
 pop(t,w[43]-.16,()=>{box(150,1144,780,102,29,'#d6f6e7');text('فعّله من قسم واتساب في التطبيق',540,1211,44,C.teal,'center')});
 pop(t,23.8,()=>text('Any Business',540,692,50,C.white,'center',700,'ltr'))
}
window.drawFrame=function(t){
 bg(t);brand();
 if(t<2.86){hook(t);return}
 if(t>=20.82){outro(t);return}
 let title,desc,caption,render;
 const entrance=f(t,2.83,3.25);
 if(t<5.92){
  title='افتح واتساب';desc='من الشريط السفلي';caption='اربط رقم واتساب للأعمال';
  const v=mix(.4,2.26,ramp(t,2.86,5.9));
  render=(...q)=>clipActual(v,...q)
 }else if(t<w[25]-.12){
  const phase=filters[filters.findLastIndex(([a])=>t>=a)]?.[1]||0;
  title=['كل المحادثات معك','غير مقروءة','مفتوحة','مغلقة'][phase];
  desc=phase?'فلتر الحالات بضغطة':'تابع الرسائل من مكان واحد';
  caption='تعرف مين يحتاج ردّ';render=(...q)=>chats(t,...q)
 }else if(t<w[33]-.12){
  title='اعرف مصدر عميلك';desc='من إعلان إلى جهة اتصال';caption='تابع الاستفسار من بدايته';render=(...q)=>leads(t,...q)
 }else{
  title=t<w[35]?'قوالب معتمدة':'رسالة للمهتمين';
  desc=t<w[35]?'اختصر الردود المتكررة':'للي وافقوا على الاستلام';
    caption='تذكير موعد أو رسالة جاهزة';
  render=(...q)=>{
   const start=w[33]-.12, finish=w[34]+.19;
   if(t<finish+.23){
    clipActual(mix(9.07,10.16,ramp(t,start,finish)),...q);
    alpha(f(t,finish,finish+.23),()=>templates(t,...q));
   }else templates(t,...q);
  }
 }
  alpha(entrance,()=>{
  const focus=f(t,w[17]-.30,w[17]+.12)*(1-f(t,w[24]-.07,w[25]-.04));
  x.save();x.translate(540,650);x.scale(1+.067*focus,1+.067*focus);x.translate(-540,-650);
  phone(150,400+(1-entrance)*70,780,1210,render);x.restore();
 });
 top(title,desc,t,2.9);
 if(t>w[28]-.18&&t<w[30]+.05)flying(t);
 sub(t,3.2,caption);
}
})();

