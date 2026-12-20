from bisect import bisect_right
from pathlib import Path
import json
import math
import subprocess
import wave
import numpy as np

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[3]
OUTPUT=ROOT/"Any Business"/"التسليمات"/"06-نموذج-واتساب-موشن"
FPS=30
FRAMES=702
LENGTH=FRAMES/FPS
RATE=48000

def ff(*args):
    subprocess.run(["ffmpeg","-nostdin","-v","error","-y",*[str(a) for a in args]],check=True)

def timecode(seconds):
    ms=round(seconds*1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"

def capture_to_video(capture):
    frames=sorted(capture["frames"],key=lambda row:row["at"])
    times=[max(0.0,row["at"]) for row in frames]
    if times[-1]<17:
        raise RuntimeError("Screen recording ended prematurely")
    packets=[(HERE/"stream"/row["file"]).read_bytes() for row in frames]
    args=["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-",
          "-vf","pad=ceil(iw/2)*2:ceil(ih/2)*2:0:0:color=white","-an","-c:v","libx264","-preset","veryfast","-crf","16","-threads","2","-pix_fmt","yuv420p",
          str(HERE/"phone-recording.mp4")]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as process:
        for i in range(FRAMES):
            index=max(0,bisect_right(times,i/FPS)-1)
            process.stdin.write(packets[index])
        process.stdin.close()
        if process.wait():
            raise RuntimeError("Failed to encode the screen recording")

def audio(capture, start):
    phases=(*start,LENGTH)
    speech=np.zeros(round(LENGTH*RATE),dtype=np.float32)
    text=json.loads((HERE/"voice.json").read_text(encoding="utf-8-sig"))
    cues=[]
    for i,(a,b,words) in enumerate(zip(phases,phases[1:],text)):
        original=HERE/f"voice-{i}.wav"
        with wave.open(str(original),"rb") as source:
            seconds=source.getnframes()/source.getframerate()
        rate=max(1.10,seconds/(b-a-0.32))
        data=subprocess.check_output(["ffmpeg","-nostdin","-v","error","-i",str(original),"-af",f"atempo={rate:.6f}",
                                      "-ac","1","-ar",str(RATE),"-f","f32le","-"])
        voice=np.frombuffer(data,dtype=np.float32)
        k=round((a+.14)*RATE)
        end=min(k+len(voice),round((b-.05)*RATE))
        speech[k:end]=voice[:end-k]
        cues.append(f"{i+1}\n{timecode(k/RATE)} --> {timecode(end/RATE)}\n{words}")
    (HERE/"captions.srt").write_text("\n\n".join(cues)+"\n",encoding="utf-8")
    effect=np.arange(round(.10*RATE))/RATE
    click=(np.sin(2*np.pi*620*effect)+.26*np.sin(2*np.pi*1130*effect))*np.exp(-effect*44)
    click*=np.minimum(1,effect/.003)*.028
    for m in capture["marks"]:
        k=round(m["at"]*RATE)
        speech[k:k+len(click)]+=click
    with wave.open(str(HERE/"narration-mix.wav"),"wb") as mix:
        mix.setparams((1,2,RATE,0,"NONE","not compressed"))
        mix.writeframes((np.clip(speech,-1,1)*32767).astype("<i2").tobytes())

def main():
    OUTPUT.mkdir(parents=True,exist_ok=True)
    capture=json.loads((HERE/"capture.json").read_text(encoding="utf-8"))
    clicks={mark["label"]:mark["at"] for mark in capture["marks"]}
    starts=[0,clicks["chats"],clicks["templates"],clicks["settings"]]
    capture_to_video(capture)
    audio(capture,starts)
    args=["-filter_complex_threads","2","-loop","1","-framerate",FPS,"-i",HERE/"stage.png","-i",HERE/"phone-recording.mp4"]
    for i in range(4):
        args.extend(["-loop","1","-framerate",FPS,"-i",HERE/f"note-{i}.png"])
    args.extend(["-i",HERE/"narration-mix.wav","-i",HERE/"captions.srt"])
    filters=[
        "[1:v]crop=iw:trunc(ih*0.94/2)*2:0:trunc(ih*0.057/2)*2,scale=556:932:flags=bicubic,setsar=1[phone]",
        "[0:v][phone]overlay=x=262:y=405:shortest=1[withphone]",
    ]
    previous="withphone"
    ends=starts[1:]+[LENGTH]
    for i,(start,end) in enumerate(zip(starts,ends,strict=True)):
        filters += [
            f"[{i+2}:v]format=rgba,fade=t=in:st={start:.5f}:d=0.18:alpha=1[note{i}]",
            f"[{previous}][note{i}]overlay=x=82:y='1452+38*max(0,1-(t-{start:.5f})/0.28)':"
            f"enable='gte(t,{start:.5f})*lt(t,{end:.5f})'[layer{i}]",
        ]
        previous=f"layer{i}"
    filters.extend([
        f"[{previous}]format=yuv420p,setsar=1[v]",
        "[6:a]highpass=f=75,acompressor=threshold=0.10:ratio=2.6:attack=5:release=90:makeup=1.45,"
        "pan=stereo|c0=c0|c1=c0,loudnorm=I=-12.7:TP=-1.15:LRA=5[a]",
    ])
    target=OUTPUT/"Any Business - WhatsApp API - نموذج موشن 1080x1920.mp4"
    ff(*args,"-filter_complex",";".join(filters),"-map","[v]","-map","[a]","-map","7:s",
       "-c:v","libx264","-preset","veryfast","-crf","17","-threads","3",
       "-c:a","aac","-b:a","160k","-ar","48000","-c:s","mov_text","-disposition:s:0","0",
       "-metadata:s:a:0","language=ara","-metadata:s:s:0","language=ara",
       "-metadata","title=Any Business | WhatsApp Business API","-t",LENGTH,"-movflags","+faststart",target)
    print(f"{LENGTH:.2f} seconds; {len(capture['frames'])} captured motion frames.",flush=True)

if __name__=="__main__":
    main()

