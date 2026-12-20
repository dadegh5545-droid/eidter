#!/bin/bash
# رندر كامل + مؤثرات + ترميز + معايرة برفع ثابت (بدل loudnorm الديناميكي اللي يضخّم المؤثرات لما الصوت متقطّع) + فحص المنطقة الآمنة.
# bash finish.sh <project dir> <delivery file>
P="$1"; OUT="$2"; W="${3:-$P/work}"
M="C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor"
export PATH="/c/Users/DELL/AppData/Local/Programs/Python/Python312:/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin:$PATH"
cd "$M" || exit 1
node scripts/04_render_frames.js "$W" all > "$W/render.log" 2>&1; echo "render exit $?"; tail -1 "$W/render.log"
python scripts/05_sfx.py "$W" 2>&1 | tail -1
bash scripts/06_encode.sh "$W" "$W/ad-final.mp4" 2>&1 | tail -1
I=$(ffmpeg -hide_banner -nostats -i "$W/ad-final.mp4" -vn -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(awk -v i="$I" 'BEGIN{g=-13.5-i; if(g>30)g=30; if(g<-10)g=-10; printf "%.1f", g}')
ffmpeg -v error -y -i "$W/ad-final.mp4" -c:v copy -af "volume=${G}dB,alimiter=limit=0.84:level=false:attack=3:release=80" -c:a aac -b:a 256k -ar 48000 "$W/ad-master.mp4"
echo "gain ${G} dB (from $I LUFS)"; ffmpeg -hide_banner -nostats -i "$W/ad-master.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | tail -12 | grep -E "^\s+I:|Peak:"
node scripts/08_safe_check.js "$W" --shot 2>&1 | tail -2
mkdir -p "$(dirname "$OUT")"; cp "$W/ad-master.mp4" "$OUT"; ls -la "$OUT"
