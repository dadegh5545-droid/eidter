# -*- coding: utf-8 -*-
"""مكس Al Radef RTC 02 (تعريفي): التعليق + موسيقى Mixkit «Uplifting Bass» (رقم 726، melodic/technology) + مؤثرات خفيفة.
   python -X utf8 tools/mix.py            → renders/audio/mix.wav + renders/final.mp4 (لو renders/video.mp4 موجود)
- التعليق على ‎-16 LUFS، والموسيقى ‎-21 LUFS وتنخفض 4 dB وقت الكلام (≈ 9 dB تحت الصوت)، والمكس النهائي ‎-14 LUFS وذروة ≤ ‎-1.8 dBTP.
- الموسيقى تنتهي نهايتها الطبيعية (الثانية 89.8 بالأغنية، آخر رنّة) مع آخر فريم: تبدأ من 89.8 - المدة.
- المؤثرات مربوطة بتوقيت الكلمات من timeline.json (ذروة المؤثر على اللحظة) — الذروة تنحسب من الملف نفسه."""
import json, os, re, subprocess, tempfile
import numpy as np

FILM = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUD = os.path.join(os.path.dirname(FILM), "audio")
FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
SR = 48000
MUSIC, MUSIC_END = os.path.join(AUD, "music", "726.mp3"), 89.8


def dec(path, ss=None, t=None):
    a = [FF, "-v", "error"] + (["-ss", str(ss)] if ss is not None else []) + (["-t", str(t)] if t is not None else [])
    pcm = subprocess.run(a + ["-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.float32).reshape(-1, 2).copy()


def write(path, x):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", path],
                   input=np.ascontiguousarray(x, np.float32).tobytes(), check=True)


def lufs(x):
    fd, p = tempfile.mkstemp(suffix=".wav"); os.close(fd); write(p, x)
    err = subprocess.run([FF, "-hide_banner", "-nostats", "-i", p, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
    os.unlink(p)
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", err)[-1]); tp = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", err)[-1])
    return I, tp


def to_lufs(x, target):
    I, _ = lufs(x); return x * 10 ** ((target - I) / 20)


T = json.load(open(os.path.join(FILM, "timeline.json"), encoding="utf-8"))
DUR = T["duration"]; N = int(round(DUR * SR))
WT = {v["id"]: [w["s"] for w in v["words"]] for v in T["vo"]}
SC = {s["id"]: s["start"] for s in T["scenes"]}
W = lambda l, i: WT[l][i]

# ── التعليق ──
vo = dec(os.path.join(FILM, "vo", "vo_full.wav"))[:N]
vo = np.pad(vo, ((0, N - len(vo)), (0, 0)))
vo = to_lufs(vo, -16.0)

# ── الموسيقى + خفض وقت الكلام ──
MUSIC_AT = max(0.0, MUSIC_END - DUR)
mu = dec(MUSIC, MUSIC_AT, DUR + .5)[:N]
mu = np.pad(mu, ((0, N - len(mu)), (0, 0)))
fi, fo = int(.25 * SR), int(.5 * SR)
mu[:fi] *= np.linspace(0, 1, fi)[:, None]; mu[N - fo:] *= np.linspace(1, 0, fo)[:, None]
mu = to_lufs(mu, -21.0)
hop = int(.01 * SR); nf = N // hop
env = 20 * np.log10(np.sqrt((vo[:nf * hop].mean(1).reshape(nf, hop) ** 2).mean(1)) + 1e-9)
tgt = np.where(env > -38, -4.0, 0.0); g = np.zeros(nf); cur = 0.0
for i in range(nf):                                   # هجوم 40 مللي، رجوع 350 مللي
    k = .25 if tgt[i] < cur else .028
    cur += (tgt[i] - cur) * k; g[i] = cur
gain = np.repeat(10 ** (g / 20), hop); gain = np.pad(gain, (0, N - len(gain)), mode="edge")
mu *= gain[:, None]

# ── المؤثرات: (ملف، لحظة الذروة، dB، pan) ──
FX = [("1143", W("l1", 2) + .05, -14, 0),                                      # «الرادف»: المخطط يصير حقيقة (الأبراج)
      ("1143", W("l3", 9) + .05, -16, 0),                                      # «لين التسليم»: الفلل تصير حقيقية
      ("1143", W("l5", 3) + .02, -12, 0),                                      # «ابنِ بثقة»: أفق الدوحة ينكشف
      ("166", SC["outro"] + .35, -21, 0)]                                      # الشعار بالختام
for l in ("l2", "l3", "l4"):                                                    # ويب بين الأقسام
    FX.append(("1490", W(l, 0) + .06, -17, 0))
FX.append(("168", W("l3", 6) + .02, -20, 0))                                    # القطع للمخطط («من أول فكرة»)
for (l, i), f in zip((("l2", 4), ("l3", 3), ("l3", 4), ("l3", 5), ("l4", 4), ("l4", 7), ("l4", 9), ("l4", 10), ("l4", 12), ("l4", 14), ("l4", 15), ("l4", 16)),
                     ("166", "168") * 6):                                       # قطع نظيف داخل القسم: سويش خفيف جدًا
    FX.append((f, W(l, i) + .02, -22, .2 if f == "166" else -.2))

sfx = np.zeros((N, 2), np.float32); cache = {}
for fid, at, db, pan in FX:
    if fid not in cache:
        s = dec(os.path.join(AUD, "sfx", fid + ".mp3")); pk = int(np.abs(s).max(1).argmax())
        cache[fid] = (s / (np.abs(s).max() + 1e-9) * 10 ** (-6 / 20), pk / SR)
    s, peak = cache[fid]
    s = s * 10 ** ((db + 3) / 20) * np.array([min(1, 1 - pan), min(1, 1 + pan)], np.float32)
    st = int(round((at - peak) * SR)); a0 = max(0, -st); st = max(0, st)
    seg = s[a0:a0 + N - st]; sfx[st:st + len(seg)] += seg

mix = vo + mu + sfx
I, tp = lufs(mix); mix *= 10 ** ((-14.0 - I) / 20)
out = os.path.join(FILM, "renders", "audio", "mix.wav"); os.makedirs(os.path.dirname(out), exist_ok=True)
fd, raw = tempfile.mkstemp(suffix=".wav"); os.close(fd); write(raw, mix)
subprocess.run([FF, "-v", "error", "-y", "-i", raw, "-af", f"alimiter=limit={10 ** (-1.8 / 20):.4f}:attack=3:release=60:level=disabled", "-ar", str(SR), "-c:a", "pcm_s24le", out], check=True)
os.unlink(raw)
for nm, x in (("vo", vo), ("music", mu), ("sfx", sfx)): write(os.path.join(FILM, "renders", "audio", f"stem-{nm}.wav"), x)
fin = dec(out); I2, tp2 = lufs(fin)
print(f"mix: {I2:.1f} LUFS, peak {tp2:.1f} dBFS, music from {MUSIC_AT:.2f}s, {len(FX)} مؤثر, {DUR:.2f}s → {out}")
vid = os.path.join(FILM, "renders", "video.mp4")
if os.path.exists(vid):
    fv = os.path.join(FILM, "renders", "final.mp4")
    subprocess.run([FF, "-v", "error", "-y", "-i", vid, "-i", out, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-shortest", "-movflags", "+faststart", fv], check=True)
    print("✅", fv)
