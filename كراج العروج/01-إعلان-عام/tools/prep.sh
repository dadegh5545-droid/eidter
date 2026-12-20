#!/bin/bash
# Working copies for the Al Urooj general ad (originals in Downloads\كراج العروج are only READ, never touched):
# trim with handles, BT.601 matrix -> 709 (zscale), 720p -> 1080x1920 (lanczos + light sharpen), 24 fps,
# short GOP for frame-accurate seeking in Remotion. Audio is dropped here (voice is cut separately in audio.py).
# Usage: bash tools/prep.sh
set -e
export PATH="/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin:$PATH"
N="$(cd "$(dirname "$0")/.." && pwd)"
G="/c/Users/DELL/Downloads/كراج العروج"
VF="zscale=matrixin=170m:matrix=709:rangein=limited:range=limited:primariesin=709:primaries=709:transferin=709:transfer=709,scale=1080:1920:flags=lanczos,unsharp=5:5:0.45:5:5:0,format=yuv420p"
enc() { # id src ss to
  ffmpeg -v error -y -ss "$3" -to "$4" -i "$G/$2" -an -vf "${VF},fps=24" -c:v libx264 -preset slow -crf 14 -g 12 -bf 0 \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart "$N/public/clips/$1.mp4"
  echo "ok $1"; }
enc c49 "Man_checking_car_AC_and_20261019231352.mp4" 0 8                       # hook: «المكيف ما يبرد… أبي كراج أثق فيه» (720p)
enc c40 "Car_advertisement_check-engine_w…_20261019170339.mp4" 0.5 3.5         # check-engine light (720p)
enc c48 "Generating_garage_video_from_photo_20261021011744.mp4" 0.8 5.6         # storefront → inside
enc c54 "Mechanic_diagnosing_car_with_sca…_20261019204121.mp4" 2 5               # scanner
enc c62 "Mechanic_servicing_automotive_en…_1080p_20261020065245.mp4" 0 2         # «مكينة»
enc c35 "Automotive_engine_service_commer…_1080p_20261021131228.mp4" 5 7         # «قير»
enc c34 "Automotive_AC_service_commercial_1080p_20261021123415.mp4" 0 2          # «تكييف»
enc c60 "Mechanic_removing_brake_pad_1080p_20261020062128.mp4" 2.8 5             # «فرامل»
enc c36 "Automotive_paintwork_commercial_…_1080p_20261019235342.mp4" 2.3 5.6     # «سمكرة وصبغ»
enc c67 "Mechanic_servicing_car_engine_oil_20261020064257.mp4" 5 6.6             # oil
enc c66 "Mechanic_servicing_car_battery_w…_20261021005011.mp4" 5 6.6             # battery
enc c55 "Mechanic_inspecting_car_tire_ali…_20261021003238.mp4" 2 3.6             # alignment
enc c70 "Mechanic_speaking_to_customer_1080p_20261019211339.mp4" 0 3.5           # «سيارتك جاهزة وشغلنا مضمون»
# end-card backdrop: the workshop interior (last frames of the storefront move)
ffmpeg -v error -y -ss 7.6 -i "$G/Generating_garage_video_from_photo_20261021011744.mp4" -frames:v 1 \
  -vf "zscale=matrixin=170m:matrix=709:rangein=limited:range=limited,format=rgb24" -q:v 2 "$N/public/workshop.jpg"; echo "ok workshop.jpg"
# fonts (OFL) from the studio
cp -n /c/Users/DELL/AppData/Local/AIVideoEditor/studio/public/fonts/* "$N/public/fonts/"; echo "ok fonts"
