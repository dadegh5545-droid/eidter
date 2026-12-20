from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from html import escape
from urllib.parse import quote
import argparse
import json
import math
import os
import re
import subprocess
import wave

WORK = Path(__file__).resolve().parent
ROOT = WORK.parents[3]
DELIVERY = ROOT / "Any Business" / "التسليمات" / "05-دروس-Any-Business"
JOBS = json.loads((WORK / os.getenv("AB_TUTORIAL_JOBS", "jobs.json")).read_text(encoding="utf-8"))
FPS = 25
RATE = 24000
PACE = 1.34

def run(*args, capture=False):
    return subprocess.run([str(a) for a in args], check=True, capture_output=capture, text=capture)

def stamp(seconds):
    ms = round(seconds*1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"

def pace(ident):
    out = WORK / "paced" / f"{ident}.wav"
    if not out.is_file() or out.stat().st_size < 100:
        run("ffmpeg","-v","error","-y","-i",WORK/"voice"/out.name,
            "-af",f"atempo={PACE}","-ac","1","-ar",RATE,"-c:a","pcm_s16le",out)
    return out

def make_audio(job, temp):
    clips = [WORK/"paced"/f"{scene['audio']}.wav" for scene in job["scenes"]]
    cues, counts = [], []
    cursor = 0
    with wave.open(str(temp/"narration.wav"), "wb") as output:
        output.setparams((1,2,RATE,0,"NONE","not compressed"))
        for scene,clip in zip(job["scenes"],clips,strict=True):
            with wave.open(str(clip),"rb") as voice:
                samples = voice.getnframes()
                data = voice.readframes(samples)
            frames = max(190,math.ceil((samples/RATE+0.62)*FPS))
            lead = round(.24*RATE)
            output.writeframes(b"\0"*(2*lead))
            output.writeframes(data)
            output.writeframes(b"\0"*(2*(frames*RATE//FPS-lead-samples)))
            sentences = [s.strip() for s in re.split(r"(?<=[.؟])\s+",scene["voice"]) if s.strip()]
            length = sum(len(s.split()) for s in sentences)
            current = cursor/FPS+.24
            for text in sentences:
                end = current + (samples/RATE)*len(text.split())/length
                cues.append(f"{len(cues)+1}\n{stamp(current)} --> {stamp(end)}\n{text}")
                current = end
            cursor += frames
            counts.append(frames)
    (temp/"narration.srt").write_text("\n\n".join(cues)+"\n",encoding="utf-8")
    return counts

def export(job):
    temp = WORK / "exports" / job["code"]
    temp.mkdir(parents=True,exist_ok=True)
    counts = make_audio(job,temp)
    lines = ["ffconcat version 1.0"]
    for scene,count in zip(job["scenes"],counts,strict=True):
        card = WORK/"frames"/f"{scene['frame']}.jpg"
        if not card.is_file():
            raise FileNotFoundError(card)
        lines.extend([f"file '../../frames/{card.name}'", f"duration {count/FPS:.2f}"])
    lines.append(f"file '../../frames/{job['scenes'][-1]['frame']}.jpg'")
    listing = temp/"frames.ffconcat"
    listing.write_text("\n".join(lines)+"\n",encoding="ascii")
    name = f'{job["code"]} - {job["title"]}.mp4'
    out = DELIVERY / name
    duration = sum(counts)/FPS
    run("ffmpeg","-hide_banner","-loglevel","error","-y","-filter_threads","1",
        "-f","concat","-safe","0","-i",listing,"-i",temp/"narration.wav","-i",temp/"narration.srt",
        "-map","0:v:0","-map","1:a:0","-map","2:s:0",
        "-vf","fps=25,format=yuv420p,setsar=1","-frames:v",sum(counts),
        "-c:v","libx264","-preset","ultrafast","-crf","21","-threads","2","-g","100",
        "-af","highpass=f=68,acompressor=threshold=0.12:ratio=2.3:attack=7:release=120,loudnorm=I=-13.3:TP=-1.2:LRA=6",
        "-c:a","aac","-b:a","128k","-ar","48000","-c:s","mov_text",
        "-metadata:s:a:0","language=ara","-metadata:s:s:0","language=ara","-disposition:s:0","0",
        "-metadata",f'title=Any Business | {job["title"]}',"-t",duration,"-movflags","+faststart",out)
    result = run("ffprobe","-v","error","-show_streams","-show_format","-of","json",out,capture=True)
    meta = json.loads(result.stdout)
    streams = {s["codec_type"]:s for s in meta["streams"]}
    if streams["video"]["width"]!=1920 or streams["video"]["height"]!=1080 or not {"audio","subtitle"}.issubset(streams):
        raise ValueError(f"Invalid media export {name}")
    video_seconds = float(streams["video"]["duration"])
    voice_seconds = float(streams["audio"]["duration"])
    if abs(video_seconds-duration)>.12 or abs(voice_seconds-duration)>.14:
        raise ValueError(f"Unexpected track length for {name}: {video_seconds}, {voice_seconds}, expected {duration}")
    print(f'{job["code"]} verified {duration:.2f} sec',flush=True)
    return dict(code=job["code"],title=job["title"],benefit=job["benefit"],name=name,duration=duration)

def index(results):
    cards = []
    for item in results:
        seconds = round(item["duration"])
        code,title,benefit = (escape(item[k]) for k in ("code","title","benefit"))
        link = quote(item["name"])
        cards.append(f'<li><a href="{link}"><span>{code}</span><div><strong>{title}</strong><small>{benefit}</small></div><time dir="ltr">{seconds//60}:{seconds%60:02}</time></a></li>')
    css="*{box-sizing:border-box}body{margin:0;background:#f3f6f0;color:#19382e;font:18px 'Segoe UI',Tahoma,sans-serif}main{max-width:1000px;margin:55px auto;padding:0 24px}h1{font-size:38px;margin:8px 0}p{color:#496b5d;margin:0 0 24px}ol{margin:0;padding:0;list-style:none;display:grid;gap:9px}a{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:17px;padding:16px;text-decoration:none;color:inherit;border:1px solid #dce6d9;background:white;border-radius:12px}a:hover{background:#e8f2ea}a span,a time{font-size:15px;color:#4e7060}strong,small{display:block}small{color:#4e7060;margin-top:4px}"
    document='<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>دليل Any Business</title><style>'+css+'</style><main><h1>دليل Any Business بالفيديو</h1><p>ابدأ بالجولة الكاملة أو افتح القسم اللي تحتاجه.</p><ol>'+''.join(cards)+'</ol></main></html>'
    (DELIVERY/"فهرس-الفيديوهات.html").write_text(document,encoding="utf-8")

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--only",nargs="+")
    args=parser.parse_args()
    jobs=[job for job in JOBS if not args.only or job["code"] in args.only]
    DELIVERY.mkdir(parents=True,exist_ok=True)
    (WORK/"paced").mkdir(exist_ok=True)
    needs=sorted({s["audio"] for j in jobs for s in j["scenes"]})
    with ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(pace,needs))
    print(f"Prepared {len(needs)} voice clips",flush=True)
    with ThreadPoolExecutor(max_workers=3) as pool:
        results=[future.result() for future in as_completed(pool.submit(export,j) for j in jobs)]
    results.sort(key=lambda row:row["code"])
    if len(results)==len(JOBS):
        if not os.getenv("AB_TUTORIAL_JOBS"):
            index(results)
        (WORK/os.getenv("AB_TUTORIAL_EXPORTS","exports.json")).write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding="utf-8")

if __name__=="__main__":
    main()

