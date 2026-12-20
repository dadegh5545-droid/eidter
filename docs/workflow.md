# خطوات الفيديو بالتفصيل

المثال الكامل الشغّال: `المركز الأفريقي/04-مقاطع-المكتب/` (2026-12-20). مقاطع مكتب حقيقية، وصوت بدر، وكابشن «خط القياس»، وباب ينفتح، ولوحة نحاسية بالختام. انسخ منه.

أمثلة ثانية بنفس المحرّك (كلها فيها `film\`):
- `المركز الأفريقي/03-إعلان-يجيب-زبائن`: لقطات Pexels.
- `OneQ/02-قريبا`: موشن بلا لقطات، وشاشات تطبيق داخل جوال.
- `Rodeo Drive/02-إعلان-فخم`: لقطات العميل، وكابشن كروم.
- `Ammon Qatar/01-تحصيل-المستحقات`.
- `KAMARA TRADING/01-التصدير`: خريطة.

---

## 1. استلام الطلب

- اقرأ ملف العميل: `docs/clients.md`، و`docs/memory/<العميل>.md`، و`facts.md` آخر مشروع له.
- حدّد: المقاس (9:16 افتراضي)، والمدة (15–30 ث للإعلان)، وصوت أو بلا صوت، والكتابة على الشاشة.
- **إذا الطلب مباشر من المستخدم** وما قال «بذوقك»، طبّق خطوات البداية (`docs/memory/video-kickoff-checklist.md`):
  - صورة لنص الكابشن وشكله ولونه.
  - «يكتب ولا ما يكتب؟»
  - «بذوقك ولا بذوقي؟»
- **إذا من مصطفى** وقال «على كيفك» أو «فخم» أو «احترافي»: قرّر أنت وكمّل. وعطه تقدير وقت من أول رد.

## 2. المواد

| المصدر | الطريقة |
|---|---|
| ألبوم فيديو بالجروب | `docs/tools/whatsapp/media.js open <msg-id>` ثم `grab <مجلد>/raw <عدد>` ثم `close` |
| صوتية بالجروب | `voice.js <msg-id> <out.ogg>` (تشغيل مكتوم) |
| ملفات المستخدم | `Downloads\<اسم العميل>` |
| موقع أو تطبيق العميل | صوّر من كروم 9333 بدقة ×2 (`docs/memory/tutorial-screens-from-browser.md`) |
| لقطات توضيحية | Pexels (فيديو)، وسجّل الأرقام في `المصادر.txt` |
| موسيقى ومؤثرات | Mixkit (`assets.mixkit.co/music/<رقم>/<رقم>.mp3`) |
| صور مولّدة للأجواء | ChatGPT في كروم 9333، أو Google Flow (`docs/memory/google-flow-manual-driving.md`). مو لأشخاص حقيقيين |

- **فحص المقاطع:**
  - `ffprobe`: الدقة، والدوران (`rotation`)، والمدة.
  - لوحة فريمات لكل مقطع: `fps=8/<المدة>,scale=-2:300,tile=8x1`.
  - لوحة ثانية بثانية إذا المقطع يتنقّل بين مشاهد: `fps=1,...,drawtext=%{eif\:t\:d}`.
- **التثبيت:** `docs/tools/stab.sh` يشتغل بـvidstab على مرحلتين، ويطلع النتيجة في `stab/cN.mp4`. شغّله من مجلد المشروع، لأن مسار `.trf` لازم يكون نسبي.

## 3. النص والصوت

- النص في `film/script.json` على شكل `[{"id":"l1","text":"…"}]`. كل سطر جملة.
  - الإعلان: البراند والرسالة بأول 5 ثواني، والدعوة بالصوت والصورة (`docs/memory/motion-ad-research.md`).
  - كل ادعاء فيه من `facts.md`.
- **ElevenLabs** (المستخدم داخل حسابه في كروم 9333):
  1. افتح `https://elevenlabs.io/app/speech-synthesis/text-to-speech`.
  2. `docs/tools/elevenlabs/do.js now.png '[{"click":"Clear text"}]'` يمسح النص القديم.
  3. `typetext2.js <نص.txt>` يكتب النص، كل جملة بسطر.
  4. `do.js gen.png '[{"click":"Generate speech","after":2000},{"wait":22000}]'` يولّد.
  5. التنزيل بزر النسخة 1 و2 (بالإحداثيات، شوف صورة الشاشة أول). الملف ينزل في `Downloads`.
  6. انسخه إلى `film/audio/bader/`.
  - الإعدادات المعتمدة: Bader AlEnezy - Calm & Confident، Eleven v4، Stability 0.5، Similarity 0.75.
- **فحص النطق:**
  1. `ffmpeg -i x.mp3 -ar 16000 -ac 1 x.wav`
  2. `python -X utf8 يوتيوب/fw.py x.wav medium`
  3. قارن الكلمات بالنص. اختار النسخة الأوضح، وإذا كلمة غلط عدّل النص وولّد من جديد.
- **تقسيم الصوت والتوقيت** (المحرّك في `<majed>/video-ad-editor/motion/`):
  ```
  python -X utf8 "$M/voice.py" . --own audio/bader/bader_v2.mp3
  python -X utf8 "$M/timeline.py" .
  ```
  - ينكتب `vo/words.json` و`timeline.json` و`vo/vo_full.wav`.
  - بـ`project.json` لازم `"timing": {"keepOriginal": true, "snap": "none"}`.

## 4. بناء الفيلم (`film/`)

| الملف | الدور |
|---|---|
| `project.json` | المقاس، fps 30، الألوان، الخطوط (`extraFonts`)، الصور (`images`)، والمشاهد وأسطرها |
| `scenes/stage.js` | مكتبة `R`: تحميل فريمات اللقطات، `fseq` (تتابع اللقطات)، الانتقال `trans`، الكابشن `CAPS` و`capDraw`، والشعار الثابت |
| `scenes/film.js` | قائمة اللقطات: `{t: w('l2',3), vid:'team', turn:true, f0:[fx,fy,zoom], f1:[…]}`. كل لقطة على كلمتها، و`turn` = انتقال |
| `scenes/outro.js` | الختام: الشعار والاسم والدعوة وطرق التواصل (من `facts.md`) |
| `tools/footage.py` | `SHOTS = {'اسم': ('مقطع', من_ثانية, مدة, 30, fx, فلتر, hlg)}`، يقطّع لفريمات 1188×2112 في `footage/<اسم>/` |
| `tools/mix.py` | التعليق −16، والموسيقى −21 وتنخفض 4 dB وقت الكلام، والمؤثرات `FX`، والنهائي −14 LUFS |
| `tools/render_v.js` | التصدير |

- **الكابشن:** `CAPS = [{line:'l1', a:0, b:1, first:true}, {line:'l2', a:3, b:7, brk:2}]`.
  - `a` و`b` أرقام الكلمات في السطر، تبدأ من 0. `brk` = عدد كلمات السطر الأول. `first` = ظاهر من أول فريم.
  - القاعدة: العنوان مكتوب من أول فريم.
- **مدة كل لقطة** = من كلمتها لكلمة اللقطة اللي بعدها، + 0.75 ث (الانتقال). خلّ المقطع أطول من هالمدة.
- **إذا المقطع يتنقّل بين نوافذ** (شاشة كمبيوتر مثلًا): اختار مدى ثابت من اللوحة ثانية بثانية، وتأكد إن أول فريمين ما فيهم ومضة من مشهد ثاني.

## 5. المعاينة والتصدير والمكس

```bash
export CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe" GL=gpu   # GL=gpu ضروري
python -X utf8 tools/footage.py                       # أو أسماء لقطات معيّنة
node tools/render_v.js . preview 0.05 0.5 1.1 2.9 …   # → renders/preview/contact.png
node tools/render_v.js . all --fresh                  # → renders/video.mp4 (حوالي 100 ث لـ27 ث فيديو)
python -X utf8 tools/mix.py                           # → renders/final.mp4
```

- **المعاينة:**
  - شوف `contact.png` بنفسك: الكابشن، والقص، والانتقالات، والختام.
  - كبّر 2–3 فريمات وشوف الحدّة.
- **الموسيقى:** حلّل طاقة المقطوعة (RMS كل ربع ثانية):
  - إذا فيها ضربة واضحة: خلّها مع بداية الختام (`MUSIC_HIT`).
  - إذا طاقتها ثابتة: خلّ نهايتها الطبيعية مع آخر الفيديو (`MUSIC_END`).
- **المؤثرات:** ذروة المؤثر على فريم توقف الحركة.
  - 1489 «Air woosh»: الانتقالات.
  - 1492 «Cinematic whoosh»: الختام.
  - 3124 «tech select»: الأرقام.

## 6. الفحص قبل التسليم

```bash
ffmpeg -i renders/final.mp4 -vf "blackdetect=d=0.2:pix_th=0.08,freezedetect=n=0.003:d=0.8" -an -f null -   # لازم يطلع صفر
ffmpeg -i renders/final.mp4 -vf "fps=1,scale=216:-2,tile=9x3" -frames:v 1 sheet.jpg                         # لوحة كاملة
```

- العلو −14 LUFS، والذروة تحت −1.5.
- إذا فيه لقطة غريبة باللوحة، فحصها بفريمات متتالية (`fps=10`) قبل ما تحكم.

## 7. التسليم

الأسماء والمواصفات بالتفصيل في `docs/structure.md`. باختصار:


- انسخ إلى `<الشركة>/التسليمات/NN-<الوصف>/<الشركة>-<الوصف>-9x16.mp4`.
- الغلاف `…-غلاف.jpg`: فريم من أول ثانية، فيه العنوان.
- للواتساب: نسخة أخف بـ`-crf 20 -preset slow` (حوالي 19 ميقا لـ27 ث)، بعدها `send.js attach` ثم صورة المعاينة ثم `send.js send "<رسالة>"`. شوف `docs/whatsapp.md`.
- الرسالة مع الفيديو: «هذا فيديو <العميل> …، <المدة> ثانية بصوت بدر. وإذا تبغوا تعديلات أعطوني التعديلات».
- **بعد الإرسال:**
  1. شغّل مراقبة الجروب.
  2. حدّث `docs/memory/<العميل>.md` و`docs/clients.md`.
  3. ارفع للـGitHub (الفقرة الجاية).

## 8. حفظ الشغل على GitHub

- المستودع الخاص `dadegh5545-droid/eidter`.
- على جهاز المستخدم: ملفات git برّا OneDrive (`C:\Users\DELL\git-backups\eidter.git`)، فلازم:
  ```bash
  export GIT_DIR=C:/Users/DELL/git-backups/eidter.git GIT_WORK_TREE="C:/Users/DELL/OneDrive/Desktop/eidter"
  git add <المسارات> && git commit -m "…" && git push
  ```
- على أي جهاز ثاني: `git clone` عادي، واشتغل داخله.
- أي ملف فوق 100 ميقا ينرفع بـGit LFS، وينسجّل باسمه في `.gitattributes`.
- قسّم الرفع الكبير لدفعات بحدود 150 ميقا، لأن النت بطيء.
