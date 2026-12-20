#!/bin/bash
# معاينة مقطع أنيميشن: bash anim_preview.sh <project> t1 t2 …  → <project>/sheet.jpg (6 بالصف، بترتيب الأوقات)
P="$1"; shift; R="$(dirname "$0")"; W="$P/work"
PY=/c/Users/DELL/AppData/Local/Programs/Python/Python312/python
FF="C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin"
M="C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor"
"$PY" -X utf8 -I "$R/anim_build.py" "$P" || exit 1
export PATH="/c/Users/DELL/AppData/Local/Programs/Python/Python312:$FF:$PATH"
rm -rf "${W:?}/prev"; ( cd "$M" && node scripts/04_render_frames.js "$W" preview "$@" 2>&1 | grep -iE "error|خطأ|✗|fail|Uncaught|is not" | head -8 )
ins=""; n=0; flt=""; lay=""
for t in "$@"; do f=$(printf "%s/prev/t%.2f.jpg" "$W" "$t"); [ -f "$f" ] || { echo "missing $f"; continue; }; ins="$ins -i $f"; flt="$flt[$n:v]scale=360:640[s$n];"; lay="$lay$(( (n%6)*360 ))_$(( (n/6)*640 ))|"; n=$((n+1)); done
tags=""; for i in $(seq 0 $((n-1))); do tags="$tags[s$i]"; done
"$FF/ffmpeg" -v error -y $ins -filter_complex "${flt}${tags}xstack=inputs=$n:layout=${lay%|}:fill=black" "$P/sheet.jpg" && echo "sheet $n"
