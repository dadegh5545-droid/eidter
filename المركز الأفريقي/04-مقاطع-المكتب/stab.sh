#!/bin/bash
# تثبيت مقاطع المكتب (مصوّرة باليد) بـ vidstab على مرحلتين — raw/cN.mp4 → stab/cN.mp4 (بالطول، بدون صوت)
FF="C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
cd "$(dirname "$0")"
for i in 1 2 3 4 5 6 7; do
  "$FF" -y -v error -i raw/c$i.mp4 -vf "vidstabdetect=shakiness=8:accuracy=15:result=stab/c$i.trf" -f null - &&
  "$FF" -y -v error -i raw/c$i.mp4 -vf "vidstabtransform=input=stab/c$i.trf:smoothing=24:zoom=4:optzoom=0:interpol=bicubic" -an -c:v libx264 -crf 14 -preset fast -pix_fmt yuv420p stab/c$i.mp4 &&
  echo "c$i done"
done
