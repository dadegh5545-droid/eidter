from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json,re,subprocess
ROOT=Path(__file__).resolve().parents[4]
OUT=ROOT/"Any Business"/"التسليمات"/"05-دروس-Any-Business"
TMP=Path(__file__).resolve().parent/"audio-master"
TMP.mkdir(exist_ok=True)
def measure(video):
    proc=subprocess.run(["ffmpeg","-nostdin","-hide_banner","-nostats","-i",str(video),"-vn","-af","ebur128=peak=true","-f","null","NUL"],
                        capture_output=True,text=True,encoding="utf-8",errors="replace",check=True)
    values=re.findall(r"\bI:\s*(-?[\d.]+)\s*LUFS",proc.stderr)
    if not values:
        raise RuntimeError("Loudness is unavailable")
    return float(values[-1])
def normalize(video):
    before=measure(video)
    gain=min(5.0,max(-2.5,-12.5-before))
    if abs(gain)<0.25:
        return [video.name,before,before]
    stage=TMP/video.name
    filt=f"volume={gain:.2f}dB,alimiter=limit=0.86:attack=4:release=60:level=false:latency=true"
    subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",str(video),"-map","0","-c","copy","-c:a","aac",
                    "-b:a","160k","-af",filt,"-movflags","+faststart",str(stage)],check=True)
    after=measure(stage)
    duration=lambda p:float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",str(p)],text=True))
    if abs(duration(video)-duration(stage))>.12 or not -14.3<=after<=-11.5:
        raise ValueError((video.name,before,after))
    stage.replace(video)
    return [video.name,before,after]
files=sorted(OUT.glob("*.mp4"))
assert len(files)==26, len(files)
with ThreadPoolExecutor(max_workers=4) as pool:
    results=list(pool.map(normalize,files))
(TMP/"levels.json").write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding="utf-8")
print("Mastered",len(files),"videos.")
print("Overview:",results[0][1:])
print("Range:",min(r[2] for r in results),max(r[2] for r in results))
