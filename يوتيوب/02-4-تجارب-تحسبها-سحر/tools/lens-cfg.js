/* أوقات وأماكن العدسة — s فتح، e قفل، ev لحظة الحدث (مع كلمة الكابشن) */
window.LENS_CFG = [
  {k:'ice',    s:5.95,  ev:10.95, e:12.50, cx:800, cy:540, R:185, label:'ذرات الماء'},
  {k:'starch', s:14.45, hits:[15.30,19.95], e:23.00, cx:800, cy:520, R:185, label:'حبيبات النشا'},
  {k:'field',  s:26.70, ev:28.05, e:33.00, cx:800, cy:520, R:185, label:'خطوط المغناطيس'},
  {k:'sand',   s:35.70, evs:[36.10,39.95,41.65], e:44.20, cx:800, cy:520, R:185, label:'حبات الرمل', modes:[[1,2],[2,3],[3,5]]},
];
/* حقوق المقاطع (CC BY) — سطر صغير فوق */
window.CREDITS = [
  {s:0.0,  e:3.0,  t:'🎥 مقاطع CC BY · الأسماء بالوصف'},
  {s:3.0,  e:12.6, t:'🎥 Ed Wiebe · CC BY'},
  {s:12.6, e:23.1, t:'🎥 Engenius Films · Arvind Gupta · CC BY'},
  {s:23.1, e:33.1, t:'🎥 Rick McMaster · CC BY'},
  {s:33.1, e:48.3, t:'🎥 Williams College Physics · CC BY'},
];
