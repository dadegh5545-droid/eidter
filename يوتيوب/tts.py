# -*- coding: utf-8 -*-
"""تعليق صوتي مولّد (edge-tts) بتوقيت الكلمة. python -I tts.py <out dir> <voice> <rate> "نص1" "نص2" ...
يكتب seg1.mp3… و tts.json: [{"dur":ث, "words":[[كلمة، بداية، نهاية]…]}…] (التوقيت نسبي لبداية المقطع)."""
import asyncio, json, os, subprocess, sys, inspect
import edge_tts
FFB = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/"
out, voice, rate, texts = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
async def one(i, text):
    kw = {"boundary": "WordBoundary"} if "boundary" in inspect.signature(edge_tts.Communicate.__init__).parameters else {}
    c = edge_tts.Communicate(text, voice, rate=rate, **kw); words = []; f = os.path.join(out, f"seg{i}.mp3")
    with open(f, "wb") as fh:
        async for ch in c.stream():
            if ch["type"] == "audio": fh.write(ch["data"])
            elif ch["type"] == "WordBoundary": words.append([ch["text"], round(ch["offset"] / 1e7, 3), round((ch["offset"] + ch["duration"]) / 1e7, 3)])
    d = float(subprocess.run([FFB + "ffprobe.exe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
    return {"dur": round(d, 3), "words": words}
async def main():
    res = [await one(i + 1, t) for i, t in enumerate(texts)]
    json.dump(res, open(os.path.join(out, "tts.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for r in res: print(r["dur"], len(r["words"]), " ".join(f"{w[0]}@{w[1]}" for w in r["words"]))
asyncio.run(main())
