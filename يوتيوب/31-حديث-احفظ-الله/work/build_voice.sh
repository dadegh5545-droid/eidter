#!/bin/bash
# النسخة بصوت الشيخ عثمان الخميس: المقطع المثبّت + الحديث (Amiri) + صوته فوق موج منخفض.
# الصوت يبدأ عند 0.35 ث: «يا غلام» 0.5، «احفظ الله يحفظك» 4.7، «احفظ الله تجده تجاهك» 7.3–10.6
# bash build_voice.sh <out.mp4>
set -e
cd "$(dirname "$0")"
FF=/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin
OUT="$1"
GRADE="eq=brightness=-0.03:contrast=1.06:saturation=1.1:gamma=0.97,vignette=angle=PI/6"
SEA="highpass=f=120:poles=2,highpass=f=120:poles=2,lowpass=f=14000,afftdn=nr=8:nf=-38,acompressor=threshold=-20dB:ratio=3:attack=15:release=250,volume=5.9dB,volume='if(lt(t,10.8),0.25,min(0.6,0.25+(t-10.8)*0.35))':eval=frame,afade=t=in:d=0.15,afade=t=out:st=13.45:d=0.5"
VOX="volume=10.1dB,adelay=350:all=1,apad"
$FF/ffmpeg -hide_banner -v error -stats -y -i stab.mp4 -i ../src/sea.mp4 -i ../src/voice_khamees.wav \
 -loop 1 -framerate 30 -i layers/amiri_label.png -loop 1 -framerate 30 -i layers/amiri_l1.png \
 -loop 1 -framerate 30 -i layers/amiri_l2.png  -loop 1 -framerate 30 -i layers/amiri_src.png \
 -filter_complex "[0:v]$GRADE,format=yuv420p[bg];[3:v]format=rgba[a];[4:v]format=rgba[b];\
[5:v]format=rgba,fade=t=in:st=7.05:d=0.5:alpha=1[c];[6:v]format=rgba,fade=t=in:st=10.2:d=0.7:alpha=1[d];\
[bg][a]overlay=shortest=1[v1];[v1][b]overlay=shortest=1[v2];[v2][c]overlay=shortest=1[v3];[v3][d]overlay=shortest=1,format=yuv420p[v];\
[1:a]$SEA,aresample=48000[s];[2:a]$VOX,pan=stereo|c0=c0|c1=c0[k];\
[s][k]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:attack=5:release=80:level=false[au]" \
 -map "[v]" -map "[au]" -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -r 30 \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
 -c:a aac -b:a 192k -ar 48000 -t 14 -movflags +faststart "$OUT"
