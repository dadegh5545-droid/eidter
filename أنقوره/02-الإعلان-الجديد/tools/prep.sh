#!/bin/bash
# Prepare working copies of the source clips (originals are only READ, never touched):
# trim with handles, convert BT.601 matrix -> 709 (zscale), upscale 720p -> 1080x1920 (lanczos + light sharpen),
# 24 fps, short GOP for frame-accurate seeking in Remotion. Audio is dropped (mixed separately).
set -e
export PATH="/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin:$PATH"
N="$(cd "$(dirname "$0")/.." && pwd)"
D="/c/Users/DELL/Downloads/انقوره للتنظفات"
Z="$1"   # folder with the files extracted (copied) from the zip
VF="zscale=matrixin=170m:matrix=709:rangein=limited:range=limited:primariesin=709:primaries=709:transferin=709:transfer=709,scale=1080:1920:flags=lanczos,unsharp=5:5:0.55:5:5:0,format=yuv420p"
enc() { # id src ss to [extra filter before scale]
  ffmpeg -v error -y -ss "$3" -to "$4" -i "$2" -an -vf "${5}${VF},fps=24" -c:v libx264 -preset slow -crf 14 -g 12 -bf 0 \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart "$N/public/clips/$1.mp4"
  echo "ok $1"; }
enc c18 "$Z/Dust_particles_drifting_in_sunbeam_4d096f5d.mp4" 0 3
enc c19 "$Z/Generating_video_with_Arabic_voi…_b9c11fe7.mp4" 0 4
# 02: stain -> glove -> clean, 1.3..6.8 s played ~2x (frames dropped evenly, no blending)
enc c02 "$D/Gloved_hand_wiping_coffee_table_1b17cc2c.mp4" 1.3 6.8 "setpts=(PTS-STARTPTS)/2.04,"
enc c07 "$D/Cleaner_making_bed_and_organizing_5e61bcc8.mp4" 0 3.8
enc c12 "$Z/Cleaner_tidying_luxury_living_room_2ec2e7f6.mp4" 2.5 6
enc c03 "$D/Cleaner_cleaning_glass_office_pa…_23013479.mp4" 0 3
enc c06 "$D/Woman_wiping_office_desk_b8441990.mp4" 0 3
enc c01 "$D/Woman_mops_marble_floor_cc1090b5.mp4" 0.5 4
enc c20 "$Z/Team_standing_outside_modern_villa_4252da9b.mp4" 0 4
enc c10 "$Z/Cleaner_preparing_in_dirty_kitchen_78323d57.mp4" 4.8 8
enc c23 "$Z/Woman_reacting_in_clean_room_4b04aab8.mp4" 4.2 8.04
ffmpeg -v error -y -ss 1.5 -i "$N/public/clips/c19.mp4" -frames:v 1 -q:v 2 "$N/public/majlis.jpg"; echo "ok majlis.jpg"
