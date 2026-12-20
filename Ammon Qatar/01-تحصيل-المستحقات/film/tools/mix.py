# -*- coding: utf-8 -*-
"""مكس عمّون قطر 01 (تحصيل المستحقات): التعليق + موسيقى Mixkit «Close Up» (رقم 1167، Corporate — تعديل مصطفى 2026-12-19؛ قبلها 77) + صوت انتقال (هوا).
   python -X utf8 tools/mix.py            → renders/audio/mix.wav + renders/final.mp4 (لو renders/video.mp4 موجود)
- التعليق على -16 LUFS، والموسيقى -21 LUFS وتنخفض 4 dB وقت الكلام (≈ 9 dB تحت الصوت)، والمكس النهائي -14 LUFS وذروة ≤ -1.8 dBTP.
- صوت العميل (2026-12-19، 64 ث): الضربة الأخيرة بالمقطوعة (الثانية 90.54، وبعدها ترن وتخفت لين 96) تنزل مع آخر كلمة
  بالموقع («.com» تخلص عند l10 + 12.6) — كذا الموسيقى قوية طول الختام، وهدوء المقطوعة (46–61) يجي على الخدمات.
- صوت «Air woosh» (1489) على كل انتقال بين المراحل (الشرائح)، و«Cinematic whoosh» (1492) على انتقال الختام،
  و«Modern technology select» (3124) نقرة خفيفة مع كل رقم بلوحة الاتصال — الذروة تنحسب من الملف نفسه."""
import json, os, re, subprocess, tempfile
import numpy as np

FILM = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUD = os.path.join(os.path.dirname(FILM), "audio")
FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
SR = 48000
MUSIC, MUSIC_HIT, HIT = os.path.join(AUD, "music", "1167.mp3"), 91.10, 12.65   # الضربة = بداية l10 + 12.65 (نهاية «.com»)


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
L10 = next(v["start"] for v in T["vo"] if v["id"] == "l10")
MUSIC_AT = max(0.0, MUSIC_HIT - (L10 + HIT))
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
# انتقال الشرائح (stage.js الشكل 1: يبدأ على الكلمة الأولى - 0.04 ومدته 0.72) — ذروة الهوا لما الشرائح بنص طلعتها
FX = []
for j, l in enumerate(("l2", "l3", "l6", "l7", "l8")):                         # المراحل اللي تبدأ بانتقال (film.js turn)
    FX.append(("1489", W(l, 0) - .04 + .3, -17, (.2, -.2)[j % 2]))
FX.append(("1492", SC["outro"] - .02, -15, 0))                                  # انتقال الختام (0.7 حول بداية الختام)
for d, pan in zip((1.33, 2.13, 2.93, 3.58, 4.43, 5.28, 6.13, 6.93), (.25, .25, .25, 0, 0, -.25, 0, 0)):   # لوحة الاتصال (outro.js DIG) — الصوت من جهة الزر
    FX.append(("3124", L10 + d - .02, -27, pan))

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
