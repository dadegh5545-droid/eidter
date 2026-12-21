#!/bin/bash
# ينشر منشور شركة وحدة من posts.json: يفتح الشركة، يدخل مكتبتها من الفيديو، يفتح صفحة النشر، يعبّي، يراجع، ينشر، ويقرأ النتيجة.
# أي خطوة تفشل توقّف السلسلة (ما فيه إعادة محاولة). الخروج من وضع الدعم خطوة لحالها بعد ما أشوف النتيجة.
#   bash pubone.sh "<الشركة>" "<عنوان الفيديو الجاهز>" "<الأماكن>"
set -o pipefail
C="$1"; T="$2"; P="$3"
node opencompany.js "$C" 2>&1 | tail -1 || { echo "STOP: opencompany"; exit 1; }
node enter_here.js "$C" "$T" 2>&1 | tail -2 | cut -c1-300 || { echo "STOP: enter_here"; exit 1; }
node clickbtn.js "انشر هذا" 7000 2>&1 | tail -1 || { echo "STOP: click publish-this"; exit 1; }
node compose.js posts.json "$C" "$P" --review 2>&1 | cut -c1-1500 || { echo "STOP: compose"; exit 1; }
node publish_now.js posts.json "$C" "$P" --go > "pubrun_$$.log" 2>&1; RC=$?
grep -E '^(CHECK|CLICK|ERR|END)' "pubrun_$$.log" | cut -c1-500
grep -oE '"hot":\[[^]]*\]' "pubrun_$$.log" | tail -1 | cut -c1-500
[ $RC -eq 0 ] || { echo "STOP: publish_now rc=$RC"; exit 1; }
node postlinks.js "$C" 2>&1 | cut -c1-700
