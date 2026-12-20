---
name: eidter-github-backup
description: نسخة مجلد eidter على GitHub — مستودع خاص dadegh5545-droid/eidter، ملفات git برّا OneDrive، وطريقة التحديث والدخول
metadata:
  node_type: memory
  type: project
  modified: 2026-12-20T17:17:50.733Z
---

في 2026-12-20 طلب المستخدم نسخة من كل ملفات `Desktop\eidter` على GitHub. الحساب اللي في كروم 9333 هو **dadegh5545-droid**.

- **المستودع:** github.com/dadegh5545-droid/eidter، وهو **خاص**، لأن فيه ملفات عملاء.
- **ملفات git:** في `C:\Users\DELL\git-backups\eidter.git`، برّا OneDrive، و`core.worktree` يشير لمجلد eidter. ما فيه `.git` داخل eidter.
  - eidter داخل مستودع Desktop القديم ([[fontain-os-deferred-maintenance]])، فلا تشغّل git فيه بدون `GIT_DIR` و`GIT_WORK_TREE`.
- **المستبعد:** في `info/exclude`: `__pycache__` و`*.pyc` و`/.claude/` بس.
  - الفريمات المؤقتة (`renders/` و`footage/` و`vfr/`) كانت مستبعدة أول، بعدين طلب المستخدم رفعها كمان (2026-12-20). حجمها 4.9 جيجا و12 ألف ملف، فالمستودع صار قريب 11 جيجا.
- **الملفات الكبيرة:** أي ملف فوق 100 ميقا ينرفع بـGit LFS. لازم يتسجّل باسمه في `eidter\.gitattributes`، وإلا GitHub يرفض الدفعة. أول مرة كانت 3 فيديوهات في «رياضة».
- **الدخول:**
  - gh CLI فيه حساب insight-option بس.
  - الرفع يصير عبر GCM بالدخول المحفوظ لـdadegh5545-droid. الرابط `https://dadegh5545-droid@github.com/...`، ومعه `GCM_INTERACTIVE=never`.
- **الرفع:** خلص 2026-12-20 الساعة 14:28، والملفات على GitHub (4,501) نفس عددها محليًا.
  - الدفعات اللي فوق 350 ميقا تقريبًا فشلت (HTTP 408 وانقطاع الاتصال)، والنت بطيء: 15 إلى 20 ميقا بالدقيقة.
  - فأي رفع كبير بعدين: قسّمه دفعات بحدود 150 ميقا، كل مجلد فرعي في commit ودفعة لحاله.
- **التحديث بعدين:** صدّر `GIT_DIR` و`GIT_WORK_TREE`، ثم `git add -A` ثم commit ثم `git push`.
- **ذاكرة Claude وتعليماته:** يرفعها المستخدم من جلسة ثانية، مو من هالمستودع.
