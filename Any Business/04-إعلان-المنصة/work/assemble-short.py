from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import importlib.util
import json
import subprocess
import sys
import wave
import numpy as np

WORK = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("film", WORK / "assemble-film.py")
film = importlib.util.module_from_spec(spec)
spec.loader.exec_module(film)
SCENES = json.loads((WORK/"short-revision.json").read_text(encoding="utf-8-sig"))
DIR = WORK / "short-cut"
RATE = 48000
FPS = 24

def narration(counts):
    source = subprocess.check_output(["ffmpeg","-v","error","-i",str(WORK/"voice-elevenlabs.mp3"),
                                       "-ac","1","-ar",str(RATE),"-f","f32le","-"])
    voice = np.frombuffer(source, dtype=np.float32)
    cursor = 0
    subtitles = []
    with wave.open(str(DIR/"narration.wav"),"wb") as out:
        out.setparams((1,2,RATE,0,"NONE","not compressed"))
        for number,(scene,frames) in enumerate(zip(SCENES,counts,strict=True),1):
            length = frames * RATE // FPS
            start = round((scene["in"] - 0.36) * RATE)
            skip = max(-start,0)
            samples = voice[max(start,0):max(start+length,0)]
            segment = np.zeros(length,dtype=np.float32)
            segment[skip:skip+len(samples)] = samples
            fade = round(.02*RATE)
            segment[:fade] *= np.linspace(0,1,fade,dtype=np.float32)
            segment[-fade:] *= np.linspace(1,0,fade,dtype=np.float32)
            out.writeframes((np.clip(segment,-1,1)*32767).astype("<i2").tobytes())
            start_cue = film.stamp(cursor/FPS + .15)
            end_cue = film.stamp((cursor+frames)/FPS - .20)
            subtitles.append(f"{number}\n{start_cue} --> {end_cue}\n{scene['cue']}")
            cursor += frames
    (DIR/"short.srt").write_text("\n\n".join(subtitles)+"\n",encoding="utf-8")

def render(job):
    i,frames = job
    image = WORK / "short-cards" / f"{i:02}.jpg"
    output = DIR / f"{i:02}.mp4"
    if SCENES[i]["type"] in {"hero","channels","meta","search","message","flow"}:
        vf = (f"scale=2304:1296:flags=bilinear,zoompan=z='1+0.016*on/{frames}':"
              f"x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={frames}:s=1920x1080:fps={FPS},format=yuv420p")
    else:
        vf = "fps=24,format=yuv420p"
    if i==len(SCENES)-1:
        vf += f",fade=out:s={frames-14}:n=14:color=0xf8f8f1"
    film.run("ffmpeg","-v","error","-y","-filter_threads","1","-loop","1","-framerate",FPS,
             "-i",image,"-vf",vf,"-frames:v",frames,"-an","-c:v","libx264","-preset","veryfast",
             "-crf","17","-threads","2","-pix_fmt","yuv420p",output)
    print(f"Scene {i+1:02}/{len(SCENES)}",flush=True)
    return output

def main():
    DIR.mkdir(exist_ok=True)
    counts = [round((scene["out"]-scene["in"])*FPS) for scene in SCENES]
    duration = sum(counts)/FPS
    if "--mux-only" in sys.argv:
        clips = [DIR / f"{i:02}.mp4" for i in range(len(counts))]
        if not all(clip.is_file() and clip.stat().st_size for clip in clips):
            raise FileNotFoundError("One or more rendered scenes are missing")
    else:
        narration(counts)
        with ThreadPoolExecutor(max_workers=3) as pool:
            clips = list(pool.map(render,enumerate(counts)))
    listing = DIR/"join.txt"
    listing.write_text("\n".join(f"file '{clip.name}'" for clip in clips)+"\n",encoding="utf-8")
    out = film.DELIVERY / "Any Business - شرح مختصر للعميل 1080p.mp4"
    filters = (
        "[1:a]highpass=f=72,acompressor=threshold=0.10:ratio=2.6:attack=6:release=105:makeup=1.45,"
        "pan=stereo|c0=c0|c1=c0[voice];"
        f"[2:a]volume=0.040,afade=t=in:st=0:d=0.42,afade=t=out:st={duration-1.15}:d=1.15[bed];"
        "[voice][bed]amix=inputs=2:duration=first:normalize=0,"
        "loudnorm=I=-12.5:TP=-1.2:LRA=5[audio]"
    )
    film.run("ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",listing,
             "-i",DIR/"narration.wav","-stream_loop","-1","-i",film.MUSIC,"-i",DIR/"short.srt",
             "-filter_complex",filters,"-map","0:v","-map","[audio]","-map","3:s","-c:v","copy",
             "-c:a","aac","-b:a","192k","-ar","48000","-c:s","mov_text","-metadata:s:a:0","language=ara",
             "-metadata:s:s:0","language=ara","-disposition:s:0","0","-metadata",f"comment={film.CREDIT}",
             "-t",duration,"-movflags","+faststart",out)
    print(f"Exported {duration:.3f}s",flush=True)

if __name__ == "__main__":
    main()

