from pathlib import Path
import json
import subprocess
import wave
import numpy as np

W=Path(__file__).resolve().parent
P=W.parents[1]
R=P.parents[1]
D=R/"Any Business"/"التسليمات"/"08-واتساب-موشن"
M=R/"أنقوره"/"02-الإعلان-الجديد"/"audio"/"mixkit"/"music"/"33.mp3"
FPS=30
LENGTH=24.4
RATE=48000
PACE=1.095

def ff(*a):
    subprocess.run(["ffmpeg","-nostdin","-v","error","-y",*[str(t) for t in a]],check=True)

def tc(t):
    ms=round(t*1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"

def clips():
    words=json.loads((P/"vo/words.json").read_text(encoding="utf-8-sig"))
    chunks=[(0,4),(5,16),(17,24),(25,32),(33,38),(39,42),(43,47)]
    lines=[]
    for n,(a,b) in enumerate(chunks,1):
        text=" ".join(item[0] for item in words[a:b+1]).replace("إني بزنس","Any Business")
        lines.append(f"{n}\n{tc(words[a][1]/PACE)} --> {tc(words[b][2]/PACE)}\n{text}")
    (W/"caption.srt").write_text("\n\n".join(lines)+"\n",encoding="utf-8")
    fx=np.zeros(round(LENGTH*RATE),dtype=np.float32)
    taps=([(.30,1045,.05),(.80,1175,.045),(1.25,1397,.045),(4.72,430,.08)]
          +[(words[i][1],650,.038) for i in [17,19,20,30,34,37]])
    for original,frequency,level in taps:
        offset=round(original/PACE*RATE)
        t=np.arange(5760)/RATE
        sound=(np.sin(2*np.pi*frequency*t)+.21*np.sin(2*np.pi*frequency*1.52*t))*np.exp(-t*47)
        sound*=np.minimum(1,t/.003)*level
        fx[offset:offset+len(sound)]+=sound
    with wave.open(str(W/"taps.wav"),"wb") as a:
        a.setparams((1,2,RATE,0,"NONE","not compressed"))
        a.writeframes((fx*32767).astype("<i2").tobytes())

def main():
    D.mkdir(parents=True,exist_ok=True)
    clips()
    target=D/"Any Business - واتساب للأعمال - موشن 24 ثانية.mp4"
    aud=(
         f"[1:a]atempo={PACE},aresample=48000,highpass=f=75,acompressor=threshold=0.11:ratio=2.4:attack=4:release=85:makeup=1.24,"
         f"pan=stereo|c0=c0|c1=c0,apad=whole_dur={LENGTH}[voice];"
         f"[2:a]atrim=10.37:{10.37+LENGTH},asetpts=PTS-STARTPTS,volume=0.048,afade=in:d=0.35,afade=out:st=23.45:d=0.95[music];"
         "[3:a]pan=stereo|c0=c0|c1=c0[effects];"
         "[voice][music][effects]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-12.8:TP=-1.2:LRA=6[a]"
    )
    ff("-i",W/"picture.mp4","-i",P/"vo/voice.wav","-i",M,"-i",W/"taps.wav","-i",W/"caption.srt",
       "-filter_complex",aud,"-map","0:v","-map","[a]","-map","4:s",
       "-c:v","copy","-c:a","aac","-b:a","192k","-ar",RATE,"-c:s","mov_text","-disposition:s:0","0",
       "-metadata:s:a:0","language=ara","-metadata:s:s:0","language=ara",
       "-metadata","title=Any Business | WhatsApp Business API",
       "-metadata","comment=Voice reused from project 07. Music: Motivating Mornings, Mixkit.",
       "-t",LENGTH,"-movflags","+faststart",target)
    print(f"Exported {LENGTH:.1f} seconds",flush=True)

if __name__=="__main__":
    main()
