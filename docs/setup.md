# تجهيز جهاز جديد

هذا اللي على الجهاز الأصلي (ويندوز 11) بتاريخ 2026-12-20. نزّل نفس الأدوات، وعدّل المسارات حسب جهازك.

## 1. المستودع

```bash
git clone https://github.com/dadegh5545-droid/eidter.git
```

المستودع خاص، فلازم صلاحية من صاحبه.

**المستودع فيه:**
- التعليمات (`CLAUDE.md` و`docs/`).
- ملفات المشاريع: `film/` و`facts.md` والسكربتات.
- التسليمات النهائية.

**ما فيه:** `renders/` و`footage/` والفريمات. هذي تنبني من جديد بأوامر `docs/workflow.md`.

افتح Claude Code **داخل مجلد `eidter`** عشان يقرأ `CLAUDE.md` تلقائيًا.

## 2. Claude Code وإضافة ماجد

**إضافة ماجد للموشن:**
```
/plugin marketplace add majedphotos/majed-plugins
/plugin install majed-video@majed-plugins
```
- النسخة المستخدمة 6.3.0.
- على ويندوز فيها تصليحات محلية (الألوان، 24 فريم، الصوت…). طريقة إعادة تطبيقها في `docs/memory/majed-video-windows.md`.

**الرندر بالمحرّك يحتاج متغيرين:**
- `CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe"`
- `GL=gpu`، وبدونه أبطأ عشر مرات.

## 3. الأدوات

| الأداة | النسخة عندنا | التثبيت (ويندوز) |
|---|---|---|
| ffmpeg (لازم فيه **vidstab** و**zscale**) | 9.0.2 full build | `winget install Gyan.FFmpeg` |
| Node | 24 | `winget install OpenJS.NodeJS` |
| Python | 3.12 | `winget install Python.Python.3.12` |
| faster-whisper | 1.2.1 | `pip install faster-whisper` |
| yt-dlp | — | `winget install yt-dlp.yt-dlp` |
| Git وGit LFS | — | `winget install Git.Git` (فيه LFS) |

**تأكد إن ffmpeg فيه الفلاتر:**
```bash
ffmpeg -hide_banner -filters | grep -E "vidstab|zscale"
```

**التفريغ:**
```bash
python -X utf8 يوتيوب/fw.py <ملف.wav> medium
```
- يكتب `<الاسم>.words.json`.
- أول مرة ينزّل الموديل.
- على ويندوز، Smart App Control يمنع `whisper-cli.exe`، فلا تستخدمه (`docs/memory/smart-app-control-whisper.md`).

## 4. كروم بمنفذ التصحيح 9333

الواتساب وElevenLabs وGoogle Flow وChatGPT كلها تشتغل من كروم مفتوح بمنفذ تصحيح:

```bat
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9333 --user-data-dir="%LOCALAPPDATA%\chrome-9333"
```

- **صاحب الحساب يسجّل دخوله بنفسه** في كل موقع: واتساب ويب بالـQR، وElevenLabs، وقوقل. Claude ما يكتب كلمة سر أبد.
- **تأكد إن المنفذ شغّال:** `curl http://127.0.0.1:9333/json/version`.
- السكربتات في `docs/tools/` تحتاج متغير `PUPPETEER` يأشّر على puppeteer-core. إما اللي داخل إضافة ماجد:
  `~/.claude/plugins/cache/majed-plugins/majed-video/<ver>/video-ad-editor/node_modules/puppeteer-core`
  أو ثبّته بنفسك: `npm i puppeteer-core` في مجلد مؤقت.

## 5. مصادر المواد (بلا حساب)

- **الموسيقى والمؤثرات:** mixkit.co. مجانية وبلا ذكر مصدر.
- **اللقطات التوضيحية:** pexels.com.
- **الصور الحرّة:** commons.wikimedia.org، وتنكتب «توضيحية».
- **الخطوط:** Google Fonts (OFL).

## 6. «مونتاجي»

هذي أدوات Remotion في مجلد `Desktop\مونتاج` على جهاز المستخدم بس، وما هي بالمستودع. إذا طلبها أحد على جهاز ثاني، استخدم محرّك ماجد بدالها، أو اطلب نسخة المجلد.
