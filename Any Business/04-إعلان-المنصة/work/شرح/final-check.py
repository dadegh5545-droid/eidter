from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
import importlib.util
import json
import subprocess

HERE=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location("exporter",HERE/"export.py")
module=importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
base=json.loads((HERE/"exports.json").read_text(encoding="utf-8"))
bonus=json.loads((HERE/"platform-exports.json").read_text(encoding="utf-8"))
all_videos=sorted(base+bonus,key=lambda entry:entry["code"])
assert [int(j["code"]) for j in all_videos]==list(range(26))
module.index(all_videos)
index=(module.DELIVERY/"فهرس-الفيديوهات.html").read_text(encoding="utf-8")
assert all(quote(j["name"]) in index for j in all_videos)
def validate(job):
    video=module.DELIVERY / job["name"]
    assert video.stat().st_size > 100000
    subprocess.run(["ffmpeg","-nostdin","-v","error","-xerror","-threads","2","-i",str(video),
                    "-map","0:v","-map","0:a","-f","null","NUL"],check=True)
    return job["code"]
with ThreadPoolExecutor(max_workers=4) as pool:
    verified=list(pool.map(validate,all_videos))
print("Decoded",len(verified),"videos")
print("Overview",all_videos[0]["duration"],"Dashboard",all_videos[1]["duration"],"Total",round(sum(j["duration"] for j in all_videos)))
