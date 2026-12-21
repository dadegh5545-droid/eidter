---
name: chrome-hidden-window-rendering
description: كروم 9333 يوقف رسم الصفحة إذا نافذته مغطّاة أو الشاشة مقفولة (قوائم فاضية وسكربتات تعلّق)؛ الحل Emulation.setFocusEmulationEnabled عبر CDP طول ما السكربت متصل
metadata:
  node_type: memory
  type: reference
  originSessionId: 0481bdd0-f5b0-4114-b161-cb37f2a0344b
  modified: 2026-12-21T17:10:11.405Z
---

كروم الأتمتة (منفذ 9333) يوقف رسم أي صفحة إذا نافذته مغطّاة كاملة بنافذة ثانية (مثل VS Code مكبّر) أو الشاشة مقفولة: `document.visibilityState` يصير `hidden` وrequestAnimationFrame ما يشتغل.

**العلامات:** قائمة تطلع فاضية مع إن النص موجود، بطاقات ما تنعرض، `waitForFunction` ينتهي وقته، وتبويب الواتساب «يتجمّد». إعادة التحميل تنفع مرة وتخرب مرة.

**الحل (مجرّب 2026-12-21):** بعد الاتصال بالصفحة:
`const s = await page.target().createCDPSession(); await s.send('Emulation.setFocusEmulationEnabled', { enabled: true });`
يشتغل طول ما السكربت متصل بس، فينحط ببداية كل سكربت. موجود الحين في `eidter/docs/tools/anybusiness/lib.js` (دالة `connect`) و`docs/tools/whatsapp/watch.js` و`paste.js`. الفحص: `docs/tools/anybusiness/vis.js`.

**لا تسوّي:** لا تعيد تشغيل كروم بأعلام جديدة ولا تحرّك نوافذ المستخدم عشان هذا.

مرتبط: [[whatsapp-fontain-group]] [[app-content-library-request]] [[google-flow-manual-driving]]
