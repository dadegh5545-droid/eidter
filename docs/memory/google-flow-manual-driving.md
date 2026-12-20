---
name: google-flow-manual-driving
description: أدوات flow_generate_* معطّلة (تدور زر tune القديم) — نسوق Flow يدوي بـ flow_inspect + CDP على منفذ 9333؛ والتنزيل يروح لمجلد Downloads
metadata:
  node_type: memory
  type: reference
  modified: 2026-11-21T11:32:22.934Z
---

**الحالة (2026-11-21):**
- `flow_generate_image` و`flow_generate_video` يفشلون بـ «waiting for button /tune/»، لأن واجهة Flow الجديدة ما فيها هالزر.
- `flow_media_download` يرجّع HTTP 401.

**الطريقة اللي اشتغلت:**
- **مشروع جديد:** `flow_inspect` → click «New project».
- **الإعدادات:** «Settings trigger» → Image/Video، و9:16، وx1.
  - الصور Nano Banana 2.1 بـ **0 رصيد**.
  - الفيديو Omni 1.2 Flash، 720p، 8 ث، بـ **24 رصيد**.
  - وضع **Frames** يخلي الصورة أول لقطة. أما Ingredients فللمرجع.
  - انتبه: قائمة الموديلات تتحرك، فاختار بـ target `^Omni 1\.2 Flash$` مو بالإحداثيات.
- **المرجع / أول لقطة:** زر «Add ingredients» أو خانة «Start» تفتح قائمة.
  - العناصر بنفس الاسم، فتأكد بلقطة شاشة أي وحدة مختارة قبل «Add to prompt».
- **الكتابة:** لا تضغط على مربع النص بالإحداثيات، لأن تحته بلاطات الشبكة وتفتح فيديو بالغلط.
  - ركّز المربع بـ CDP (`[role=textbox]` → `.focus()`)، وبعدها `flow_inspect` type بدون at.
  - تأكد بعدها من طول النص بـ CDP.
- **تنزيل المعاينة:** روابط `asb` (286×512) تنزل بـ fetch داخل التبويب عبر CDP. السكربتات `cdp_fetch.mjs` و`cdp_eval.mjs` كانت في scratchpad الجلسة.
- **تنزيل الدقة الكاملة:**
  - افتح البلاطة (اضغط على x≈290، يسار مربع الكتابة)، وبعدها «Download media».
  - الفيديو «1080p Upscaled»، والصورة «2K Upscaled». الاثنين مجانيين.
  - الملف ينزل في `%USERPROFILE%\Downloads` وانقله منه.
  - رفع الجودة ياخذ دقايق. إذا طلعت من الصفحة قبل لا يخلص، أحيانًا ما ينزل الملف، فأعد الطلب.

راجع [[codex-image-generation]] و[[mama-food-client]].

**تحديث 2026-12-08 (واجهة Flow الجديدة):**
- الرصيد من زر «Account details» (فوق يمين): «Google Flow credits» يومي (50، يتجدد الساعة 5:48 م) + «AI credits» احتياطي (كان 3,027).
- موديلات الفيديو: Omni 1.2 Flash، Veo 3.1 Lite (10/مقطع)، **Veo 3.1 Fast (20/مقطع)**، Veo 3.1 Quality (100/مقطع)؛ Fast وQuality مكتوب عليها «Leaving Dec 8». الصور Nano Banana 2.1 بـ0 رصيد.
- الإعدادات: «Settings trigger» → Video → Frames → 9:16 → x1. خانة «Start» (@~347,418) تفتح «Select a frame image»: اختار الصورة بإحداثيات سطرها (أسماء متشابهة — تأكد إن aria-checked صار true) ثم «Add to prompt» بالإحداثيات (@576,482؛ الـregex ما يلقاه).
- نافذة «What's new» تقفل الصفحة أول مرة: زر السهم لين يتفعّل «Get started». وشريط الكوكيز يحجب الأزرار: «No thanks».
- **التنزيل:** «1080p Upscaled» صار يحتاج ترقية؛ «720p Original size» ما نزل لمجلد Downloads. الطريقة الشغّالة: افتح الفيديو (بلاطة الشبكة → صفحة edit) ثم `scratchpad/fl_cur.mjs <out.mp4>` (fetch لـ`<video>` المفتوح عبر CDP). التنقل بين الفيديوهات بشريط الصور فوق (aria = اسم الفيديو) أو بالرجوع للشبكة والضغط على البلاطة؛ تأكد من العنوان اللي يطبعه السكربت.
- الصور: `scratchpad/fl_grab.mjs <dir>` ينزّل صور الشبكة (286×512 معاينة).
