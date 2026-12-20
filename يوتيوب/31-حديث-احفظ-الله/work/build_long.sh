#!/bin/bash
# النسخة الطويلة بصوت الخميس (src/voice_khamees_long.wav، يبدأ عند 0.3 ث وينتهي 13.19):
# «يا غلام» 0.36، «احفظ الله يحفظك» 3.52، «تجده تجاهك» 5.63، «إذا سألت» 9.27، «وإذا استعنت» 11.22
set -e
cd "$(dirname "$0")"
FF=/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin
OUT="$1"
GRADE="eq=brightness=-0.03:contrast=1.06:saturation=1.1:gamma=0.97,vignette=angle=PI/6"
SEA="highpass=f=120:poles=2,highpass=f=120:poles=2,lowpass=f=14000,afftdn=nr=8:nf=-38,acompressor=threshold=-20dB:ratio=3:attack=15:release=250,volume=5.9dB,volume='if(lt(t,13.2),0.25,min(0.5,0.25+(t-13.2)*0.6))':eval=frame,afade=t=in:d=0.15,afade=t=out:st=13.5:d=0.5"
VOX="volume=8.5dB,adelay=300:all=1,apad,pan=stereo|c0=c0|c1=c0"
fadein(){ echo "format=rgba,fade=t=in:st=$1:d=0.35:alpha=1"; }
$FF/ffmpeg -hide_banner -v error -stats -y -i stab.mp4 -i ../src/sea.mp4 -i ../src/voice_khamees_long.wav \
 -loop 1 -framerate 30 -i layers/long_label.png -loop 1 -framerate 30 -i layers/long_intro.png \
 -loop 1 -framerate 30 -i layers/long_l1.png -loop 1 -framerate 30 -i layers/long_l2.png \
 -loop 1 -framerate 30 -i layers/long_l3.png -loop 1 -framerate 30 -i layers/long_l4.png \
 -loop 1 -framerate 30 -i layers/long_src.png \
 -filter_complex "[0:v]$GRADE,format=yuv420p[bg];[3:v]format=rgba[t0];[4:v]format=rgba[t1];\
[5:v]$(fadein 3.40)[t2];[6:v]$(fadein 5.50)[t3];[7:v]$(fadein 9.15)[t4];[8:v]$(fadein 11.10)[t5];[9:v]$(fadein 13.10)[t6];\
[bg][t0]overlay=shortest=1[v0];[v0][t1]overlay=shortest=1[v1];[v1][t2]overlay=shortest=1[v2];[v2][t3]overlay=shortest=1[v3];\
[v3][t4]overlay=shortest=1[v4];[v4][t5]overlay=shortest=1[v5];[v5][t6]overlay=shortest=1,format=yuv420p[v];\
[1:a]$SEA,aresample=48000[s];[2:a]$VOX[k];[s][k]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:attack=5:release=80:level=false[au]" \
 -map "[v]" -map "[au]" -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -r 30 \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
 -c:a aac -b:a 192k -ar 48000 -t 14 -movflags +faststart "$OUT"
