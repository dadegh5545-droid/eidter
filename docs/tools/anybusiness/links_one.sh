#!/bin/bash
# يدخل مساحة الشركة من فيديو منشور، يفتح صفحة المنشور، يلقط روابطه، ويطلع. قراءة بس.
#   bash links_one.sh "<الشركة>" "<عنوان الفيديو>" "<post id>"
set -o pipefail
C="$1"; T="$2"; ID="$3"
node opencompany.js "$C" 2>&1 | tail -1 || { echo "STOP: opencompany"; exit 1; }
node enter_any.js "$C" "$T" 2>&1 | tail -2 | cut -c1-300 || { echo "STOP: enter"; exit 1; }
node go.js "app/marketing/posts/$ID" 7000 2>&1 | cut -c1-160 || { echo "STOP: go"; exit 1; }
timeout 100 node capturelinks.js "$C" 2>&1 | cut -c1-500 || { echo "STOP: capture"; }
node exitsupport.js 2>&1 | sed -n '1,2p' | cut -c1-160
