import json
from pathlib import Path

HERE=Path(__file__).resolve().parent
def entry(line):
    asset,title,step,benefit,voice=line.split("|",4)
    return dict(asset=asset,title=title,step=step,benefit=benefit,voice=voice)

def read():
    jobs=[]
    for line in (HERE/"guide.txt").read_text(encoding="utf-8-sig").splitlines():
        if line.startswith("@"):
            code,title,benefit=line[1:].split("|",2)
            jobs.append(dict(code=code,title=title,benefit=benefit,scenes=[]))
        elif line.strip():
            jobs[-1]["scenes"].append(entry(line))
    overview=[entry(line) for line in (HERE/"overview.txt").read_text(encoding="utf-8-sig").splitlines() if line.strip()]
    return [dict(code="00",title="الجولة الكاملة في Any Business",benefit="من لوحة المعلومات إلى إدارة المبيعات والفريق والحسابات",scenes=jobs[0]["scenes"]+overview),*jobs]

if __name__=="__main__":
    jobs=read()
    assert len(jobs)==22
    voices={}
    for job in jobs:
        for i,scene in enumerate(job["scenes"]):
            value=scene["voice"]
            ident=voices.setdefault(value,f"{len(voices):03}")
            scene.update(audio=ident,frame=f'{job["code"]}-{i:02}')
    (HERE/"jobs.json").write_text(json.dumps(jobs,ensure_ascii=False,indent=2),encoding="utf-8")
    (HERE/"voices.json").write_text(json.dumps({ident:text for text,ident in voices.items()},ensure_ascii=False,indent=2),encoding="utf-8")
    print(len(jobs),sum(len(j["scenes"]) for j in jobs),len(voices))
