---
name: video-tool-keywords
description: كلمتا التمييز بين أداتَي الفيديو — «ماجد» = بلقن majed-video، «مونتاجي» = أدوات مجلد مونتاج؛ وجرد أدوات كل وحدة (ما فيه غيرهم على الجهاز)
metadata:
  node_type: memory
  type: feedback
  modified: 2026-11-11T12:50:00.000Z
---

عند المستخدم أداتان للمونتاج، ويختار بينهما بكلمة في أول طلبه:

- **«ماجد»** (مثل «ماجد: منتج هذا المقطع») ← بلقن `majed-video@majed-plugins` (ثُبِّت 2026-11-09، نسخة 6.3.0، scope: user). حمّل السكل المناسب منه: `majed-video:video-ad-editor` للريل، و`motion-video` و`podcast-video` و`montage-video` و`thumbnail-video` للباقي.
- **«مونتاجي»** ← أدوات مجلد `Desktop\مونتاج` ومحرّكها في `%LOCALAPPDATA%\AIVideoEditor` (انظر [[ai-video-editor-montage]]). اقرأ CLAUDE.md هناك، ولا تشغّل سكلات البلقن.

- **«video-editor-bassam»** في أي brief ملصوق = **ماجد** (قالها المستخدم 2026-11-11: «ماجد قصدي»). ما فيه مهارة بهالاسم على الجهاز، فلا تدوّر عليها ولا تسأل عنها.

## جرد الأدوات (أرسله المستخدم 2026-11-11 «عشان لا تتلخبط»، وتحقّقت منه على الجهاز)
ما فيه على الجهاز أي أداة فيديو غير هالمجموعتين.

**ماجد:** موجود في `~\.claude\plugins\cache\majed-plugins\majed-video\6.3.0\`.
- `video-ad-editor`: ريل من فيديو فيه كلام.
- `motion-video`: موشن 3D من نص، أو شرح موقع أو جهاز.
- `podcast-video`: بودكاست.
- `montage-video`: مقاطع بلا كلام على الإيقاع.
- `thumbnail-video`: كفر وثمبنيل.
- إصلاحات ويندوز والنسخ الأصلية في `AIVideoEditor\majed-fixes\`، راجع [[majed-video-windows]].

**مونتاجي:** مجلد الشغل `Desktop\مونتاج\`، وفيه `brand-sheet.md` (القالب المعتمد). والمحرّك في `%LOCALAPPDATA%\AIVideoEditor\`.
- **في `tools\`:**
  - `prepare.sh`: تفريغ الكلام وتجهيز الكابشن.
  - `fix-captions.js`.
  - `words.js`.
  - `edit-voice.js`: قص الصوت عند أهدأ نقطة.
  - `music-bed.js` و`bright-bed.js`: موسيقى أصلية.
  - `commons-search.js` و`commons-fetch.js`: صور حرّة من ويكيميديا.
  - `analyze-reference.sh`.
- **جنبها:**
  - `studio` (Remotion).
  - `whisper.cpp`، وموديلاته في `AIVideoEditor\models\` (مو داخل whisper.cpp).
  - `hyperframes-engine`.
- **الفرق:** ماجد سكلات تُختار بالجملة، ومونتاجي أدوات تتشغّل خطوة بخطوة على قالب `brand-sheet.md`.

**Why:** الأداتان تستجيبان لنفس الجمل («منتج هذا المقطع»)، والمستخدم طلب كلمة بسيطة عشان ما يتلخبط بينهما.

**How to apply:** إذا جاء طلب مونتاج بلا أي من الكلمتين ولم يتضح من السياق، اسأله سؤالًا واحدًا قصيرًا: «ماجد ولا مونتاجي؟».
