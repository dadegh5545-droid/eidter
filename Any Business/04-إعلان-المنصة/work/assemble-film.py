from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import math
import re
import subprocess
import wave

WORK = Path(__file__).resolve().parent
ROOT = WORK.parents[2]
DELIVERY = ROOT / "Any Business" / "التسليمات" / WORK.parent.name
FPS = 24
SCENES = json.loads((WORK / "film-scenes.json").read_text(encoding="utf-8-sig"))
NARRATION = json.loads((WORK / "narration.json").read_text(encoding="utf-8-sig"))
MUSIC = next((ROOT / "Any Business").glob("03-*")) / "music" / "Inspiring_Corporate_394ae39d.mp3"
CREDIT = "Music: Inspiring Corporate — Soundrider/Dope, CC BY 3.0; https://www.jamendo.com/track/1670484. Edited and mixed."

def run(*args):
    subprocess.run([str(arg) for arg in args], check=True)

def stamp(seconds):
    ms = round(seconds * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"

def voice_mix():
    files = [WORK / "voice" / f"{i:02}.wav" for i in range(len(SCENES))]
    if not all(f.exists() for f in files):
        raise RuntimeError("Narration files incomplete")
    paced = WORK / "paced"
    paced.mkdir(exist_ok=True)
    adjusted = []
    for file in files:
        converted = paced / file.name
        run("ffmpeg", "-v", "error", "-y", "-i", file, "-af", "atempo=1.42",
            "-ac", "1", "-ar", "22050", "-c:a", "pcm_s16le", converted)
        adjusted.append(converted)
    files = adjusted
    duration_frames, captions = [], []
    start_frame = 0
    with wave.open(str(WORK / "voice-final.wav"), "wb") as output:
        with wave.open(str(files[0]), "rb") as first:
            format_info = first.getparams()
        output.setparams(format_info)
        rate = format_info.framerate
        bytes_per_frame = format_info.sampwidth * format_info.nchannels
        for scene, words, file in zip(SCENES, NARRATION, files, strict=True):
            with wave.open(str(file), "rb") as voice:
                if voice.getparams()[:3] != format_info[:3]:
                    raise RuntimeError("Narration formats differ")
                samples = voice.getnframes()
                audio = voice.readframes(samples)
            length = samples / rate
            frames = max(FPS * scene["t"], math.ceil((length + 1.05) * FPS))
            n_samples = round((start_frame + frames) * rate / FPS) - round(start_frame * rate / FPS)
            lead = round(0.36 * rate)
            output.writeframes(b"\0" * (lead * bytes_per_frame))
            output.writeframes(audio)
            output.writeframes(b"\0" * ((n_samples - lead - samples) * bytes_per_frame))
            sentences = [sentence.strip() for sentence in re.split(r"(?<=[.؟])\s+", words) if sentence.strip()]
            total_words = sum(len(sentence.split()) for sentence in sentences)
            pos = start_frame / FPS + 0.36
            for sentence in sentences:
                end = pos + max(0.0, length - 0.2) * len(sentence.split()) / total_words
                captions.append((pos, end, sentence))
                pos = end
            duration_frames.append(frames)
            start_frame += frames
    entries = [f"{i}\n{stamp(begin)} --> {stamp(end)}\n{caption}" for i, (begin, end, caption) in enumerate(captions, 1)]
    (WORK / "narration.srt").write_text("\n\n".join(entries) + "\n", encoding="utf-8")
    return duration_frames

def render_segment(job):
    i, count = job
    card = WORK / "cards" / f"{i:02}.jpg"
    output = WORK / "segments" / f"{i:02}.mp4"
    if not card.is_file():
        raise FileNotFoundError(card)
    move = "0.035" if SCENES[i]["mode"] in {"hero", "message"} else "0.018"
    filters = (
        "scale=2304:1296:flags=bilinear,"
        f"zoompan=z='1+{move}*on/{count}':x='iw/2-iw/zoom/2':"
        f"y='ih/2-ih/zoom/2':d={count}:s=1920x1080:fps={FPS},"
        "format=yuv420p,setsar=1"
    )
    if i == 0:
        filters += f",fade=in:s=0:n={FPS//3}"
    if i == len(SCENES)-1:
        filters += f",fade=out:s={count-FPS}:n={FPS}"
    run("ffmpeg", "-v", "error", "-y", "-filter_threads", "1", "-i", card, "-vf", filters,
        "-frames:v", count, "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
        "-threads", "2", "-pix_fmt", "yuv420p", "-movflags", "+faststart", output)
    print(f"Encoded {i+1}/{len(SCENES)}", flush=True)
    return output

def main():
    DELIVERY.mkdir(parents=True, exist_ok=True)
    (WORK / "segments").mkdir(exist_ok=True)
    counts = voice_mix()
    duration = sum(counts) / FPS
    print(f"Duration: {duration:.2f}s", flush=True)
    with ThreadPoolExecutor(max_workers=3) as pool:
        segments = list(pool.map(render_segment, enumerate(counts)))
    playlist = WORK / "join.txt"
    playlist.write_text("\n".join(f"file 'segments/{segment.name}'" for segment in segments) + "\n", encoding="utf-8")
    result = DELIVERY / "Any Business - عرض العميل 1080p.mp4"
    audio = (
        "[1:a]highpass=f=80,acompressor=threshold=0.085:ratio=2:attack=8:release=160,volume=1.25[voice];"
        f"[2:a]volume=0.095,afade=t=in:st=0:d=0.8,afade=t=out:st={duration-1.5}:d=1.5[bed];"
        "[voice][bed]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=8[audio]"
    )
    run("ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", playlist,
        "-i", WORK / "voice-final.wav", "-stream_loop", "-1", "-i", MUSIC, "-i", WORK / "narration.srt",
        "-filter_complex", audio, "-map", "0:v:0", "-map", "[audio]", "-map", "3:s:0",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-c:s", "mov_text",
        "-metadata:s:s:0", "language=ara", "-disposition:s:0", "0",
        "-metadata", "title=Any Business | عرض العميل", "-metadata", f"comment={CREDIT}",
        "-t", str(duration), "-movflags", "+faststart", result)
    (DELIVERY / "اعتماد-الموسيقى.txt").write_text(CREDIT + "\n", encoding="utf-8")
    print(f"Final: {result.name}", flush=True)

if __name__ == "__main__":
    main()

