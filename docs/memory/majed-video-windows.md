---
name: majed-video-windows
description: سكلات ماجد (majed-video 6.3.0) على جهاز المستخدم الويندوز — مُصلَّحة في مكانها (2026-11-09)، والنسخ الأصلية وملف الإصلاحات في AIVideoEditor\majed-fixes
metadata:
  node_type: memory
  type: reference
  modified: 2026-12-13T17:39:48.272Z
---

في 2026-11-09 طلب المستخدم «عدّل كل شي بدون أي خطأ». فصلّحت أداة ماجد في مكانها داخل كاش الإضافة (`…\.claude\plugins\cache\majed-plugins\majed-video\6.3.0\`). ما عاد فيه نسخ `_win` لازمة.

**الإصلاحات:**
- مسار `C:` في الفحص.
- تحويل الألوان من 601 إلى 709 في `build` وفي أداة المؤثرات.
- المخرَج بمدى ألوان محدود.
- `--fps auto`، فمقاطع 24 تبقى 24.
- مؤثرات صوتية آلية من `beat-sfx.js`، ومعايرة ‎-14 LUFS خطّية.
- `كلمة@ثانية~مدة` للكلمات.
- حدّ الكلمة غامق دايمًا.
- `--pool` لاختيار المؤثرات.
- في `06b_master`: `$PY` بدل `python3`، وبدون تلاشي في المونتاج الصامت، وحدّ للذروات قبل المعايرة.
- `00_setup.sh --montage` بدون Whisper، ويفحص scipy وpillow، وينزّل Python.

**أماكن الملفات:**
- النسخ الأصلية، والنسخ المصلّحة، وملف patch، و`specs\` مع `apply-spec.js`، وطريقة إعادة التطبيق بعد التحديث، كلها في `%LOCALAPPDATA%\AIVideoEditor\majed-fixes\` (اقرأ `README.md`).
- الـspecs تعيد بناء الملفات المصلّحة من الأصلية بايت ببايت (مجرّبة).
- puppeteer-core 25.10.0 داخل مجلد السكل (`npm ci`).

**البيئة:**
- Python 3.12 أول شي في PATH المستخدم، ومعه `python3.exe`. نسخة PATH القديمة في `majed-fixes\user-PATH-backup.txt`.
- الجلسات المفتوحة قبل التعديل لسا تحتاج PATH صريح (`/c/Users/DELL/AppData/Local/Programs/Python/Python312`). و`_compat.sh` يلقى Python وffmpeg بنفسه.
- **FFmpeg في Git Bash:** مساره `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg_…\ffmpeg-9.0.2-full_build\bin`، وفيه zscale.

**تنبيهات عند الشغل:**
- **ملفات ماجد بنهايات CRLF:** عدّلها بـ`apply-spec.js` وملفات spec نصية. أداة Bash تدمج `\\` إلى `\`، فلا تمرّر نص تعديل فيه backslash داخل heredoc.
- **التصميم الآلي للمؤثرات:** أحيانًا أعنف من ذوق هوية فاخرة (رجّة 0.88، وضربة على كل نبضة). استخدم `--pool`، أو عدّل `beatfx.json` بيدك.

**محرّك الموشن (`motion/render.js`) على ويندوز (جُرّب 2026-11-13):**
- ما يلقى كروم بنفسه. صدّر `CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe"` و`GL=gpu`، فيشتغل على كرت Intel UHD 620 عن طريق ANGLE D3D11.
- ⛔ بدون `GL=gpu` يرسم بـSwiftShader على المعالج = أبطأ عشر مرات تقريبًا (2026-12-13: فريم 3D من 5 ث إلى 0.5 ث). صدّره من أول أمر.
- `ctx.X` يكون `null` داخل `setup`. لحساب تخطيط النص هناك استخدم `document.createElement('canvas').getContext('2d')`.
- المسارات العربية تشتغل.
- `edge-tts` ما كان منزّل، فنزّلته بـpip.
- **فحص نطق الأصوات:** Whisper حق بايثون مو منزّل. استخدم whisper.cpp: `%LOCALAPPDATA%\AIVideoEditor\whisper.cpp\Release\whisper-cli.exe -m …\models\ggml-large-v3-turbo-q8_0.bin -l ar -nt -np -f x.wav` (يبي wav بتردد 16k).
- **أصوات edge-tts متعددة اللغات** (Remy وWilliam وBrian وFlorian) تقرا العربي صح. أما Giuseppe وHyunsu فيفشلون.
- `35_moves.py` بلا أمر فرعي (حتى مع `--help`) يفتح المعرض وينتظر، فيعلق الأمر.
- `31_device3d.js` يبني رابط `/work` من مسار مطلق، وهذا على ويندوز غالبًا يخرب. بدلًا منه ابنِ الآيفون داخل مشهد موشن، وانقل النموذج من `device3d.html`.

**وضع كاب كت (`40_capcut.py`) على ويندوز (2026-12-13):**
- المستخدم سأل «كاب كت كيف أربطه معك». ما فيه ربط ولا تسجيل دخول: أنا أكتب ملف المشروع وهو يفتحه.
- المشاريع في `%LOCALAPPDATA%\CapCut\User Data\Projects\com.lveditor.draft` (غير مشفّرة). كاب كت حدّث نفسه من 9.6 إلى **10.0** وسط الجلسة، والمشاريع الجديدة صارت نسخة 189 والقالب 183. السكربت ينبّه على الفرق، وهذا عادي.
- ويندوز يسمّي الملف `draft_content.json` بدل `draft_info.json`، فصلّحته (الإصلاح 14 في majed-fixes).
- ✅ **مجرّب ويشتغل (2026-12-13):** كتبت 5 ث من فيلم Any Business 08 في مشروعه «1213»، وانفتح في كاب كت 10.0 وطلع كل شي (اللقطة والعنوان والصوت والمؤثرات).
- الطريقة: هو يسوي مشروع فاضي باسم ويسكّر كاب كت كامل، بعدين `40_capcut.py all <plan>`. بعد التحديث كاب كت يرجع يشتغل بالخلفية بلا نافذة (`--src1`)، فانتظر لين تكون عملياته صفر ولا تقتلها.

**«ماجد»:** لما المستخدم يكتب «ماجد» يقصد يشتغل بأدوات ماجد نفسها، بكل خطواتها، ومنها مؤثرات النبضة.

**Why:** المستخدم اعتبر الأداة جيدة لكن ملاحظاتها كثيرة، وطلب إصلاحها كلها.
**How to apply:** شغّل أدوات ماجد مباشرة. إذا ظهر إصدار جديد من الإضافة، طبّق الإصلاحات حسب `majed-fixes\README.md` قبل الاستعمال. والسياق في [[angora-cleaning-client]] و[[ai-video-editor-montage]].
