#!/bin/bash
# Audio for the new Angora ad: original music (bright-bed.js, synthesized — no licences), Majed's code-made SFX
# (beat-sfx.js), and the owner's own line from clip 23 (source 4.7 s → 15.333 s, where the clip sits in the film).
# The music ducks under her voice. Output: audio/mix.wav (mastered later with Majed's 06b_master.sh to -14 LUFS).
set -e
export PATH="/c/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin:$PATH"
N="$(cd "$(dirname "$0")/.." && pwd)"; A="$N/audio"
TOOLS="/c/Users/DELL/AppData/Local/AIVideoEditor/tools"
MAJED="/c/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/scripts"
node "$TOOLS/bright-bed.js" "$A/music.json" "$A/music.wav"
node -e "
const fs=require('fs');const {render}=require(process.argv[1]);
const ev=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
console.log('sfx:', render(ev, 22.5, process.argv[3], {gain: 0.8}));" "$MAJED/beat-sfx.js" "$A/sfx.json" "$A/sfx.wav"
SRC="C:/Users/DELL/AppData/Local/Temp/claude/419e4e516a322f97/7108bf2f-fb26-4873-9533-4fb8c5a1dd93/scratchpad/angora-new/zip/Woman_reacting_in_clean_room_4b04aab8.mp4"
[ -n "$VOICE_SRC" ] && SRC="$VOICE_SRC"
ffmpeg -v error -y -ss 4.7 -t 3.0 -i "$SRC" -vn -ac 2 -ar 48000 \
  -af "highpass=f=90,acompressor=threshold=-24dB:ratio=3:attack=5:release=120,afade=t=in:st=0:d=0.08,afade=t=out:st=2.75:d=0.25,loudnorm=I=-16:TP=-2:LRA=7" "$A/voice.wav"
# music: peak to -1 dBFS (the level beat-sfx is calibrated against), then duck 8 dB under the voice (15.45..18.35 s)
PK=$(ffmpeg -hide_banner -nostats -i "$A/music.wav" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \([-0-9.]*\) dB.*/\1/p')
G=$(node -e "console.log((-1 - ($PK)).toFixed(2))")
ffmpeg -v error -y -i "$A/music.wav" -i "$A/sfx.wav" -i "$A/voice.wav" -filter_complex \
 "[0:a]aresample=48000,volume=${G}dB,volume='(1-0.6*clip((t-15.45)/0.3,0,1)+0.6*clip((t-18.05)/0.3,0,1))*(1-0.25*clip((t-18.7)/0.5,0,1))':eval=frame[m];\
  [1:a]aresample=48000[s];\
  [2:a]aresample=48000,adelay=15333|15333,volume=1.25[v];\
  [m][s][v]amix=inputs=3:duration=first:normalize=0,atrim=0:22.5[a]" -map "[a]" -c:a pcm_s24le "$A/mix.wav"
echo "music gain ${G} dB → $A/mix.wav"
