from bisect import bisect_left
from concurrent.futures import ThreadPoolExecutor
from difflib import SequenceMatcher
from importlib import util
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

WORK = Path(__file__).resolve().parent
spec = util.spec_from_file_location("film", WORK / "assemble-film.py")
film = util.module_from_spec(spec)
spec.loader.exec_module(film)
VOICE = WORK / "voice-elevenlabs.mp3"
TAKE = WORK / "elevenlabs"
OFFSET = 0.36
TAIL = 1.25

def tokenize(text):
    text = "".join(c for c in unicodedata.normalize("NFKC", text.lower()) if not unicodedata.combining(c))
    text = text.translate(str.maketrans("أإآٱىيؤئةگ", "ااااييءيهق"))
    for alternate, canonical in {"جوجل":"قوقل", "google":"قوقل", "tiktok":"تيك توك",
                                 "youtube":"يوتيوب", "business":"بزنس", "فيسبوك":"فيس بوك"}.items():
        text = text.replace(alternate, canonical)
    return re.findall(r"[\w]+", text)

def align():
    transcript = json.loads((WORK / "voice-elevenlabs-transcript.json").read_text(encoding="utf-8"))
    heard, times = [], []
    for segment in transcript:
        for word in segment["words"]:
            tokens = tokenize(word["text"])
            heard.extend(tokens)
            times.extend([(word["start"], word["end"])] * len(tokens))
    expected, paragraphs, phrases = [], [], []
    for paragraph in film.NARRATION:
        paragraphs.append(len(expected))
        for phrase in re.split(r"(?<=[.؟])\s+", paragraph):
            phrase = phrase.strip()
            if phrase:
                start = len(expected)
                expected.extend(tokenize(phrase))
                phrases.append((start, len(expected) - 1, phrase))
    blocks = SequenceMatcher(None, expected, heard, autojunk=False).get_matching_blocks()
    anchors = {}
    for block in blocks:
        for j in range(block.size):
            anchors[block.a+j] = times[block.b+j]
    ratio = len(anchors) / len(expected)
    print(f"Text match: {ratio:.1%}; {len(expected)} script tokens, {len(heard)} recognized", flush=True)
    if ratio < .67 or not (0.78 <= len(heard) / len(expected) <= 1.22):
        raise ValueError("The recording could not be verified as the full script")
    indices = sorted(anchors)

    def time_at(pos, edge=0):
        i = bisect_left(indices, pos)
        if i < len(indices) and indices[i] == pos:
            return anchors[pos][edge]
        if i == 0:
            return max(0.0, anchors[indices[0]][edge] - (indices[0] - pos) * 0.37)
        if i == len(indices):
            return anchors[indices[-1]][edge] + (pos - indices[-1]) * 0.37
        left, right = indices[i-1:i+1]
        fraction = (pos-left)/(right-left)
        return (1-fraction) * anchors[left][edge] + fraction * anchors[right][edge]

    length = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                "format=duration", "-of", "default=nw=1:nk=1", str(VOICE)], text=True))
    starts = [0]
    for word in paragraphs[1:]:
        before = time_at(word-1, 1)
        after = time_at(word, 0)
        cut = max(after - 0.38, min(after, (before + after) / 2))
        starts.append(round(film.FPS * (cut + OFFSET)))
    if any(end - start < 5 * film.FPS for start, end in zip(starts, starts[1:])):
        raise ValueError("Unexpected short paragraph; inspect the transcript and cuts.")
    total = round((length + OFFSET + TAIL) * film.FPS)
    points = starts + [total]
    counts = [end - start for start, end in zip(points, points[1:])]
    subtitles = []
    previous_end = 0.0
    for number, (start, end, phrase) in enumerate(phrases, 1):
        begin = max(previous_end, time_at(start) + OFFSET)
        finish = max(begin+.22, min(length+OFFSET, time_at(end,1) + OFFSET+.12))
        subtitles.append(f"{number}\n{film.stamp(begin)} --> {film.stamp(finish)}\n{phrase}")
        previous_end = finish
    TAKE.mkdir(exist_ok=True)
    (TAKE / "narration.srt").write_text("\n\n".join(subtitles)+"\n", encoding="utf-8")
    (TAKE / "timings.json").write_text(json.dumps([p / film.FPS for p in points]), encoding="utf-8")
    print("Scene lengths:", ", ".join(f"{n / film.FPS:.1f}" for n in counts), flush=True)
    return counts

def render(job):
    index, count = job
    card = WORK / "cards" / f"{index:02}.jpg"
    output = TAKE / f"{index:02}.mp4"
    zoom = "0.035" if film.SCENES[index]["mode"] in {"hero","message"} else "0.018"
    filters = (
        "scale=2304:1296:flags=bilinear,"
        f"zoompan=z='1+{zoom}*on/{count}':x='iw/2-iw/zoom/2':"
        f"y='ih/2-ih/zoom/2':d={count}:s=1920x1080:fps={film.FPS},"
        "format=yuv420p,setsar=1"
    )
    if index == 0:
        filters += f",fade=in:s=0:n={film.FPS//3}"
    if index == len(film.SCENES)-1:
        filters += f",fade=out:s={count-film.FPS}:n={film.FPS}"
    film.run("ffmpeg","-v","error","-y","-filter_threads","1","-i",card,"-vf",filters,
             "-frames:v",count,"-an","-c:v","libx264","-preset","veryfast","-crf","18",
             "-threads","2","-pix_fmt","yuv420p",output)
    print(f"Encoded {index+1}/{len(film.SCENES)}", flush=True)
    return output

def acoustic_counts():
    source_length = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                 "format=duration", "-of", "default=nw=1:nk=1", str(VOICE)], text=True))
    candidates = json.loads((WORK / "elevenlabs-acoustic-check.json").read_text(encoding="utf-8"))
    last = round((source_length+OFFSET+TAIL)*film.FPS)
    boundaries = [0] + [round((t + OFFSET - .1)*film.FPS) for t in candidates[1:]] + [last]
    return [b-a for a,b in zip(boundaries,boundaries[1:])]

def acoustic_subtitles(counts):
    import math
    import wave
    original = [0.]
    updated = [0.]
    for i, count in enumerate(counts):
        with wave.open(str(WORK / "paced" / f"{i:02}.wav"), "rb") as audio:
            seconds = audio.getnframes() / audio.getframerate()
        original_frames = max(film.FPS * film.SCENES[i]["t"], math.ceil((seconds + 1.05) * film.FPS))
        original.append(original[-1] + original_frames / film.FPS)
        updated.append(updated[-1] + count / film.FPS)
    def retime(match):
        hours,minutes,seconds,milliseconds = (int(t) for t in match.groups())
        old_time = hours * 3600 + minutes * 60 + seconds + milliseconds / 1000
        scene = max(0, min(len(counts)-1, bisect_left(original, old_time)-1))
        fraction = (old_time-original[scene])/(original[scene+1]-original[scene])
        return film.stamp(updated[scene]+fraction*(updated[scene+1]-updated[scene]))
    src = (WORK / "narration.srt").read_text(encoding="utf-8")
    text = re.sub(r"(\d\d):(\d\d):(\d\d),(\d\d\d)", retime, src)
    (TAKE / "narration.srt").write_text(text, encoding="utf-8")

def main():
    TAKE.mkdir(exist_ok=True)
    prepared = TAKE / "prepared.json"
    acoustic = acoustic_counts()
    if "--prepare-video" in sys.argv:
        with ThreadPoolExecutor(max_workers=2) as pool:
            list(pool.map(render, enumerate(acoustic)))
        prepared.write_text(json.dumps(acoustic),encoding="utf-8")
        return
    if "--acoustic-only" in sys.argv:
        counts = acoustic
        acoustic_subtitles(counts)
    else:
        counts = align()
    if "--align-only" in sys.argv:
        return
    duration = sum(counts)/film.FPS
    clips = [TAKE / f"{i:02}.mp4" for i in range(len(counts))]
    cached = json.loads(prepared.read_text(encoding="utf-8")) if prepared.exists() else []
    if cached == acoustic and all(c.exists() for c in clips):
        ref = 0
        alt = 0
        differences = []
        for ref_len, alt_len in zip(counts, acoustic, strict=True):
            ref += ref_len
            alt += alt_len
            differences.append(abs(ref-alt)/film.FPS)
        print("Acoustic and word timing median difference:", sorted(differences)[len(differences)//2], flush=True)
        if max(differences) <= 0.65:
            counts = acoustic
        else:
            with ThreadPoolExecutor(max_workers=2) as pool:
                list(pool.map(render, [(i, n) for i,n in enumerate(counts) if n!=cached[i]]))
    else:
        with ThreadPoolExecutor(max_workers=3) as pool:
            clips = list(pool.map(render, enumerate(counts)))
    listing = TAKE / "join.txt"
    listing.write_text("\n".join(f"file '{clip.name}'" for clip in clips)+"\n", encoding="utf-8")
    out = film.DELIVERY / "Any Business - عرض العميل - صوت ElevenLabs 1080p.mp4"
    audio = (
        f"[1:a]highpass=f=65,adelay={round(OFFSET*1000)},apad=whole_dur={duration},"
        "pan=stereo|c0=c0|c1=c0,volume=1.12[spoken];"
        f"[2:a]volume=0.080,afade=t=in:st=0:d=0.7,afade=t=out:st={duration-1.4}:d=1.4[bed];"
        "[spoken][bed]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=8[audio]"
    )
    film.run("ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",listing,"-i",VOICE,
             "-stream_loop","-1","-i",film.MUSIC,"-i",TAKE / "narration.srt","-filter_complex",audio,
             "-map","0:v","-map","[audio]","-map","3:s","-c:v","copy","-c:a","aac","-b:a","192k",
             "-ar","48000","-c:s","mov_text","-metadata:s:a:0","language=ara","-metadata:s:s:0","language=ara",
             "-disposition:s:0","0","-metadata","title=Any Business | عرض العميل",
             "-metadata",f"comment={film.CREDIT}","-t",duration,"-movflags","+faststart",out)
    print(f"Exported {duration:.2f}s", flush=True)

if __name__ == "__main__":
    main()


