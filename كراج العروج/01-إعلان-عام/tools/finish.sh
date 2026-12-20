#!/bin/bash
# Mux the Remotion picture with audio/mix.wav, master to -14 LUFS with Majed's 06b_master.sh, and verify.
# Usage: [MIX=<mix.wav>] finish.sh <video-only.mp4> <out.mp4>
set -e
export PATH="/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin:/c/Users/DELL/AppData/Local/Programs/Python/Python312:$PATH"
N="$(cd "$(dirname "$0")/.." && pwd)"
MAJED="/c/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/scripts"
VID="$1"; OUT="$2"
W="$N/audio/master"; mkdir -p "$W"   # empty work dir: 06b_master.sh would pick up any bg/music file it finds there
ffmpeg -v error -y -i "$VID" -i "${MIX:-$N/audio/mix.wav}" -map 0:v:0 -map 1:a:0 -c:v copy -c:a pcm_s24le -shortest "$W/muxed.mov"
bash "$MAJED/06b_master.sh" "$W" "$W/muxed.mov" "$OUT"
rm -f "$W/muxed.mov"
echo "--- check"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,color_space,color_primaries,color_transfer,sample_rate:format=duration -of compact "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:)" | tr -s ' '
