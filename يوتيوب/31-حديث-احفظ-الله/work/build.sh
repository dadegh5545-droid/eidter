#!/bin/bash
# يبني الفيديو النهائي: المقطع المثبّت + تلوين + طبقات الحديث (Amiri) + صوت الموج المنظّف.
# bash build.sh <out.mp4>
set -e
cd "$(dirname "$0")"
FF=/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin
OUT="$1"
GRADE="eq=brightness=-0.03:contrast=1.06:saturation=1.1:gamma=0.97,vignette=angle=PI/6"
AUD="highpass=f=120:poles=2,highpass=f=120:poles=2,lowpass=f=14000,afftdn=nr=8:nf=-38,acompressor=threshold=-20dB:ratio=3:attack=15:release=250,volume=5.9dB,alimiter=limit=0.84:attack=5:release=80:level=false,afade=t=in:d=0.15,afade=t=out:st=13.45:d=0.5"
$FF/ffmpeg -hide_banner -v error -stats -y -i stab.mp4 -i ../src/sea.mp4 \
 -loop 1 -framerate 30 -i layers/amiri_label.png -loop 1 -framerate 30 -i layers/amiri_l1.png \
 -loop 1 -framerate 30 -i layers/amiri_l2.png  -loop 1 -framerate 30 -i layers/amiri_src.png \
 -filter_complex "[0:v]$GRADE,format=yuv420p[bg];[2:v]format=rgba[a];[3:v]format=rgba[b];\
[4:v]format=rgba,fade=t=in:st=2.5:d=0.8:alpha=1[c];[5:v]format=rgba,fade=t=in:st=4.0:d=0.7:alpha=1[d];\
[bg][a]overlay=shortest=1[v1];[v1][b]overlay=shortest=1[v2];[v2][c]overlay=shortest=1[v3];[v3][d]overlay=shortest=1,format=yuv420p[v];\
[1:a]$AUD[au]" \
 -map "[v]" -map "[au]" -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -r 30 \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
 -c:a aac -b:a 192k -ar 48000 -t 14 -movflags +faststart "$OUT"
