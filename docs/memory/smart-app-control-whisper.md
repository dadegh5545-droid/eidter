---
name: smart-app-control-whisper
description: Smart App Control صار مفعّلًا (2026-11-23) ويمنع whisper-cli.exe غير الموقّع — لا تلتف عليه؛ البدائل وقرار المستخدم
metadata:
  node_type: memory
  type: project
  modified: 2026-11-23T21:09:16.562Z
---

في 2026-11-23 صار **Smart App Control** مفعّلًا على جهاز المستخدم (`HKLM\SYSTEM\CurrentControlSet\Control\CI\Policy` → `VerifiedAndReputablePolicyState = 1`). يمنع `AIVideoEditor\whisper.cpp\Release\whisper-cli.exe` لأنه غير موقّع. يطلع في bash بـ «Permission denied»، وفي PowerShell بـ «An Application Control policy has blocked this file»، والحدث 3077 في سجل `CodeIntegrity/Operational`. **تصحيح:** SAC ما كان في وضع التقييم. كان مفعّلًا من قبل 2026-11-18، لأنه حجب `remotion.exe` مرة في ذاك اليوم، والرندر بعدها اشتغل عادي. يحكم على كل برنامج غير موقّع بسمعته في سحابة Microsoft، وحكمه يتغيّر. whisper-cli كان يمرّ في 2026-11-21، وانحجب من 2026-11-23 الساعة 23:40، وكان ما زال محجوبًا في 2026-11-24. ويحتمل يحجب أي أداة غير موقّعة في أي لحظة، ومنها `remotion.exe`. وما زالت FFmpeg وnode ورندر Remotion تشتغل.

**Why:** هذا إعداد أمان، فما ألتف عليه (لا نسخ للملف، ولا إعادة تسمية، ولا بناء نسخة ثانية غير موقّعة). وإطفاء SAC قرار المستخدم، ولا يرجع بعدها إلا بإعادة تثبيت ويندوز.

**How to apply:**
- `prepare.sh` يوقف عند الخطوة 5/6. الخطوات 1 إلى 4 (a-roll والصوت ولقطات الذقن) تخلص سليمة قبلها.
- لقص من مقطع انفرّغ قبل: `tools/remap-words.js` ينقل كلمات الأصل إلى التايملاين المقصوص من `pieces.json` (`edit-av.js`) بدون Whisper. انتبه للكلمة الأولى، لأن Whisper أحيانًا يحط توقيتها قبل بداية القص فتسقط.
- لمقطع جديد ما انفرّغ: اسأل المستخدم. إما يطفي SAC بنفسه، أو نجهّز بديلًا يشتغل على مكوّنات موقّعة.
- راجع [[ai-video-editor-montage]] و[[african-center-client]].

**تحديث 2026-11-25:** المستخدم وافق على Whisper حقّة بايثون، وانثبّتت (`pip install openai-whisper`، torch 2.15 cpu) واشتغلت بلا حجب: `python -X utf8 -m whisper <wav> --language ar --model medium --word_timestamps True --fp16 False`. النموذج medium في `~/.cache/whisper`. بطيئة على CPU: 48 ث صوت أخذت 12 دقيقة والرندر شغّال معها، فلا تشغّلها مع رندر. بديل أسرع للمقاطع المنزّلة من يوتيوب: كابشن يوتيوب الآلي `--write-auto-subs --sub-langs ar-orig --sub-format json3` (فيه توقيت كل كلمة)، وطلع مطابق لـWhisper تقريبًا.

**تحديث 2026-11-30:** whisper-cli.exe رجع يشتغل لحاله (SAC ما زال state=1، وحكم السمعة تغيّر مرة ثانية). جرّبه أول قبل نسخة بايثون، لأنه يفرّغ 20 ث في ثوانٍ، ونسخة بايثون medium علّقت أكثر من 16 دقيقة على نفس المقطع.

**تحديث 2026-12-03:** whisper-cli انحجب مرة ثانية. `faster-whisper` 1.2.1 صارت مثبّتة (ثبّتها المستخدم من نافذة ثانية) ونموذجها medium منزَّل في `~/.cache/huggingface`. سكربت جاهز: `python -X utf8 $ENGINE/tools/fw_transcribe.py <wav 16k mono s16> <out.json> medium 8` (يقرأ الـwav بنفسه لأن PyAV المثبّتة ترفض استدعاء faster-whisper، ويطبع كل جملة أول ما تخلص). ما انقاست سرعته بعد لأن openai-whisper خلص قبله (123 ث صوت أخذت 37 دقيقة والجهاز على البطارية). لا تشغّل نسختين مع بعض، واطلب من المستخدم يوصّل الشاحن. `tools/show_segments.py` يعرض نص JSON بالأرقام.

**الحل السريع (2026-12-03):** `faster-whisper` (pip، يشتغل داخل بايثون وما يحظره Smart App Control). السكربت `Desktop\eidter\يوتيوب\fw.py <ملف> [model=medium] [offset]` يكتب `<الاسم>.words.json` بصيغة `[بداية, كلمة, نهاية]`. المقاس: 22 ث في 43 ث، و59 ث في 2.4 دقيقة (القديمة: 3 و9 دقايق) ≈ 4× أسرع. يقرأ الصوت عبر ffmpeg إلى numpy لأن مكتبة av المنصّبة تتعارض (`metadata_errors`). استخدمها بدل `python -m whisper`.
