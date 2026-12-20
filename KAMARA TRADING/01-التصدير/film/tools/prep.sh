#!/usr/bin/env bash
# يجهّز صور الفيلم: قص 4:3 → 1440×1080 + تدريج ألوان موحّد (ظلال كحلية، إضاءات دافية) + نسخة مغبّشة للخلفية.
# صور ويكيميديا 3840×2560: القص 3413×2560 (4:3 كامل الارتفاع).
# الأصل: ../src (صور العميل من مكتبة الوسائط) و src_extra (ويكيميديا، الرخص في المصادر).
set -e
cd "$(dirname "$0")/.."
FF="C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg"
GRADE="eq=contrast=1.06:saturation=1.05:gamma=0.98,colorbalance=rs=-0.03:gs=-0.01:bs=0.05:rh=0.03:gh=0.01:bh=-0.03"
mk(){ # name src crop [sharpen]
  "$FF" -y -v error -i "$2" -vf "$3,scale=1440:1080:flags=lanczos,$GRADE,unsharp=5:5:${4:-0.55}:5:5:0,format=yuvj444p" -q:v 2 "assets/$1.jpg"
  "$FF" -y -v error -i "$2" -vf "$3,scale=360:270,$GRADE,boxblur=18:3,eq=brightness=-0.16:saturation=1.1,scale=720:1280,boxblur=10:2,format=yuvj444p" -q:v 3 "assets/$1_bg.jpg"
}
S=../src
mk cows     $S/p1.jpg "crop=718:539:1:0"
mk sheep    $S/p5.jpg "crop=720:540:0:0"
mk hang     $S/p2.jpg "crop=720:540:0:0"
mk beef     $S/p3.jpg "crop=413:310:44:0" 0.7
mk stack    $S/p4.jpg "crop=720:540:0:0"
# p6: القص من تحت وجه العامل، وتصحيح الخضار (إضاءة فلورسنت) لأبيض محايد
mk cold     $S/p6.jpg "crop=720:540:0:378,hqdn3d=3:3:2:2,colorbalance=rs=0.05:gs=-0.07:bs=0.02:rm=0.04:gm=-0.06:bm=0.02:rh=0.02:gh=-0.03:bh=0.01,eq=contrast=1.16:brightness=0.02:saturation=0.95" 0.8
mk camel    src_extra/camel_market_moussoro.jpg "crop=2048:1536:0:0" 0.3
mk charcoal src_extra/charcoal_GIZ.jpg "crop=3413:2560:0:0" 0.3
mk gum      src_extra/gum_arabic_Eltom.jpg "crop=3413:2560:427:0" 0.3
mk hibiscus src_extra/hibiscus_Popperipopp.jpg "crop=3413:2560:213:0" 0.3
echo prep-ok
mk_v(){ :; }  # gum_v: ffmpeg -i src_extra/gum_arabic_Eltom.jpg -vf "crop=960:1707:1300:846,scale=1188:2112:flags=lanczos,eq=contrast=1.04:saturation=1.04" assets/gum_v.jpg
# hib_v.jpg: Pexels 33501331 (hand-holding-dried-hibiscus-over-sack) → crop=3078:5472:60:0,scale=1188:2112,eq=contrast=1.04:saturation=1.06
