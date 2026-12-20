# -*- coding: utf-8 -*-
"""تفريغ سريع بتوقيت الكلمة (faster-whisper).  python -X utf8 fw.py <ملف صوت/فيديو> [model=medium] [offset=0]
يكتب بجانب الملف <الاسم>.words.json بصيغة [[بداية, كلمة, نهاية]…] (الصيغة اللي يقرأها anim_build.py) ويطبع الكلمات بفهارسها."""
import json, os, subprocess, sys, time
import numpy as np
FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
from faster_whisper import WhisperModel
f = sys.argv[1]; model = sys.argv[2] if len(sys.argv) > 2 else "medium"; off = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
t0 = time.time(); m = WhisperModel(model, device="cpu", compute_type="int8", cpu_threads=os.cpu_count())
pcm = subprocess.run([FF, "-v", "error", "-i", f, "-vn", "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
segs, info = m.transcribe(audio, language="ar", word_timestamps=True, condition_on_previous_text=False, vad_filter=False, beam_size=5)
ws = [[round(w.start + off, 2), w.word.strip(), round(w.end + off, 2)] for s in segs for w in s.words]
out = os.path.splitext(f)[0] + ".words.json"; json.dump(ws, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(" ".join(f"{i}:{x[1]}@{x[0]}" for i, x in enumerate(ws)))
print(f"audio {info.duration:.1f}s  took {time.time() - t0:.1f}s  -> {out}")
