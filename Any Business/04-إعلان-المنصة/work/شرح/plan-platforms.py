from pathlib import Path
import json
from plan import entry
w=Path(__file__).resolve().parent
original=json.loads((w/"voices.json").read_text(encoding="utf-8"))
jobs=[]
for line in (w/"platforms.txt").read_text(encoding="utf-8-sig").splitlines():
    if line.startswith("@"):
        code,title,benefit=line[1:].split("|",2)
        jobs.append(dict(code=code,title=title,benefit=benefit,scenes=[]))
    elif line.strip():
        jobs[-1]["scenes"].append(entry(line))
voice={}
for job in jobs:
    for i,scene in enumerate(job["scenes"]):
        ident=f"{len(original)+len(voice):03}"
        voice[ident]=scene["voice"]
        scene.update(audio=ident,frame=f'{job["code"]}-{i:02}')
(w/"platform-jobs.json").write_text(json.dumps(jobs,ensure_ascii=False,indent=2),encoding="utf-8")
(w/"platform-voices.json").write_text(json.dumps(voice,ensure_ascii=False,indent=2),encoding="utf-8")
print(len(jobs),len(voice))
