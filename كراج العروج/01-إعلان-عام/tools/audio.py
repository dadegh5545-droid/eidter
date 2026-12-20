# -*- coding: utf-8 -*-
"""Sound for the Al Urooj general ad: the client's own voices cut on the words + one Mixkit music bed + Mixkit SFX.

Voice: pieces of the original clips (only READ from Downloads\\كراج العروج), each source levelled to the same loudness,
       placed exactly where the picture needs them (lip-synced shots use the same source time as the video).
Music: the strongest section start (energy jump, snapped to an onset) lands on 5.5 s — the storefront/logo reveal;
       before that it is low-passed (muffled, tension), it opens up on the reveal, ducks under every spoken word,
       rises after the last word and fades out with the end card.
Usage: python -I audio.py <project dir> <music id> [--start SECONDS]   → audio/mix-<id>.wav (+ audio/voice.wav, audio/sfx.wav)
"""
import json, os, subprocess, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
G = "C:/Users/DELL/Downloads/كراج العروج"
P = sys.argv[1]
MID = sys.argv[2]
FORCE = float(sys.argv[sys.argv.index("--start") + 1]) if "--start" in sys.argv else None
A = os.path.join(P, "audio")
MK = os.path.join(A, "mixkit")
SR = 48000
SH = 22 / 24  # 2026-11-13: the customer's repeated «أبي كراج» is cut → everything after his line comes 22 frames earlier
DUR = 578 / 24  # 24.08 s
REVEAL = 5.5 - SH  # storefront + logo (frame 110)
N = int(DUR * SR)

SRC = {
    49: "Man_checking_car_AC_and_20261019231352.mp4",
    48: "Generating_garage_video_from_photo_20261021011744.mp4",
    63: "Mechanic_servicing_car_air_condi…_20261019204057.mp4",
    70: "Mechanic_speaking_to_customer_1080p_20261019211339.mp4",
    26: "AlUrooj_EndCard_Contact.mp4",
}
# (source, in s, out s, film start s) — lip-synced pieces use the video's startFrom (frames/24)
VOICE = [
    (49, 20 / 24, 2.25, 0.0),  # المكيف ما يبرد
    (49, 2.70, 4.35, 1.50),  # ولمبة المكينة ولعت
    (49, 5.875, 7.15, 80 / 24),  # أبي كراج أثق فيه — only his second phrase (starts in his pause, video from src frame 138 at film 77)
    (48, 0.05, 1.42, 5.55 - SH),  # كراج العروج
    (48, 2.15, 4.20, 6.85 - SH),  # وين ما كان عطل سيارتك؟ (keeps the tail of «سيارتك»)
    (48, 4.85, 6.00, 8.70 - SH),  # عندنا حلّه (starts in the pause, before «ع»)
    (63, 0.00, 6.45, 215 / 24),  # مكينة، قير، تكييف، فرامل، سمكرة وصبغ، صيانة كاملة
    (70, 10 / 24, 2.85, 371 / 24),  # سيارتك جاهزة وشغلنا مضمون (stops before the insurance/instalments claim)
    (26, 0.10, 1.25, 19.20 - SH),  # كراج العروج
    (26, 3.00, 5.25, 20.55 - SH),  # سيارتك بأيدي خبراء
]
# (sfx id, time the sound should PEAK in the film, gain)
SFX = [
    ("498", 1.52, 0.55),  # heartbeat thump on the check-engine light
    ("1492", 3.22, 0.22),  # back to the customer
    ("2639", 5.44 - SH, 0.45),  # metal sweep into the reveal
    ("1143", 5.53 - SH, 0.65),  # deep impact: storefront + logo stamp
    ("1490", 8.84 - SH, 0.28),  # → scanner
    ("1485", 9.92 - SH, 0.40),  # مكينة
    ("1485", 10.83 - SH, 0.36),  # قير
    ("1485", 11.58 - SH, 0.36),  # تكييف
    ("1485", 12.50 - SH, 0.30),  # فرامل
    ("833", 12.52 - SH, 0.30),  # metal clank on the brakes
    ("1485", 13.38 - SH, 0.36),  # سمكرة وصبغ
    ("817", 15.26 - SH, 0.32),  # pneumatic wrench under «صيانة كاملة»
    ("1485", 15.61 - SH, 0.22),
    ("1485", 15.98 - SH, 0.22),
    ("1492", 16.40 - SH, 0.28),  # → the mechanic and the customer
    ("2639", 18.96 - SH, 0.40),  # sweep into the end card
    ("1143", 19.03 - SH, 0.70),  # logo stamp
    ("1485", 21.36 - SH, 0.32),  # call / WhatsApp button
    ("1566", 23.30 - SH, 0.45),  # engine start to sign off
]


def load(path, ch=1):
    raw = subprocess.run([FF, "-v", "error", "-i", path, "-vn", "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()


def lufs(x):
    tmp = os.path.join(A, "_meas.wav")
    wavfile.write(tmp, SR, x.astype(np.float32))
    e = subprocess.run([FF, "-hide_banner", "-nostats", "-i", tmp, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    os.remove(tmp)
    return float([l for l in e.splitlines() if l.strip().startswith("I:")][-1].split()[1])


def fades(seg, ms=20):
    n = min(len(seg) // 2, int(SR * ms / 1000))
    r = np.linspace(0, 1, n, dtype=np.float32)[:, None]
    seg[:n] *= r
    seg[-n:] *= r[::-1]
    return seg


def place(buf, seg, t):
    i0 = int(round(t * SR))
    a, b = max(0, i0), min(len(buf), i0 + len(seg))
    if b > a:
        buf[a:b] += seg[a - i0:b - i0]


# ── voice ──
cache = {}
voice = np.zeros((N, 1), np.float32)
for sid, s0, s1, t in VOICE:
    if sid not in cache:
        x = load(os.path.join(G, SRC[sid]))
        cache[sid] = x * 10 ** ((-20.0 - lufs(x)) / 20)  # every source to −20 LUFS before cutting
    x = cache[sid]
    place(voice, fades(x[int(s0 * SR):int(s1 * SR)].copy()), t)
vraw = os.path.join(A, "_voice_raw.wav")
wavfile.write(vraw, SR, voice)
vpath = os.path.join(A, "voice.wav")
subprocess.run([FF, "-v", "error", "-y", "-i", vraw, "-af",
                "highpass=f=85,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000",
                "-ac", "1", vpath], check=True)
os.remove(vraw)
v = load(vpath)[:N]
v = np.pad(v, ((0, N - len(v)), (0, 0)))

# speech activity → ducking envelope (fast attack, slow release)
w = int(SR * 0.02)
rms = np.sqrt(np.convolve(v[:, 0] ** 2, np.ones(w) / w, "same"))
act = (20 * np.log10(rms + 1e-9) > -42).astype(np.float32)
# one-pole follower on 10 ms blocks: ~30 ms attack, ~350 ms release
blk = SR // 100
a_blk = act[: len(act) // blk * blk].reshape(-1, blk).max(1)
e, out = 0.0, []
for x in a_blk:
    e = x + (e - x) * (np.exp(-1 / 3) if x > e else np.exp(-1 / 35))
    out.append(e)
env = np.repeat(np.array(out, np.float32), blk)
env = np.pad(env, (0, N - len(env)), mode="edge")


# ── music ──
def drop_time(x, force=None):
    m = x.mean(1)[::2]
    sr = SR // 2
    hop, n = 512, 2048
    fr = np.lib.stride_tricks.sliding_window_view(m, n)[::hop] * np.hanning(n)
    S = np.abs(np.fft.rfft(fr, axis=1))
    flux = np.maximum(0, np.diff(np.log1p(S * 10), axis=0)).sum(1)
    fps = sr / hop
    wq = int(sr * 0.25)
    e = 10 * np.log10(np.array([np.mean(m[i:i + wq] ** 2) + 1e-10 for i in range(0, len(m) - wq, wq)]))
    k = 16
    total = len(e) * 0.25
    sc = [(e[i:i + k].mean() - e[i - k:i].mean(), i * 0.25) for i in range(k, len(e) - k) if REVEAL + 1 <= i * 0.25 <= min(total - DUR + REVEAL - 2, 80)]
    score, t = max(sc)
    if force is not None:
        t, score = force, float("nan")
    ft = np.arange(len(flux)) / fps
    win = (ft > t - 0.3) & (ft < t + 0.3)
    if win.any():
        t = float(ft[win][np.argmax(flux[win])])
    return t, float(score)


mx = load(os.path.join(MK, "music", f"{MID}.mp3"), ch=2)
drop, score = drop_time(mx, FORCE)
start = max(0.0, drop - REVEAL)
seg = mx[int(start * SR):int(start * SR) + N].copy()
seg = np.pad(seg, ((0, N - len(seg)), (0, 0)))
seg *= 10 ** ((-20.0 - lufs(seg)) / 20)
lp = sosfilt(butter(4, 650, "low", fs=SR, output="sos"), seg, axis=0).astype(np.float32)
t = np.arange(N) / SR
open_ = np.clip((t - (REVEAL - 0.12)) / 0.14, 0, 1)[:, None]  # muffled → full exactly on the reveal
def pw(x, a, b):
    s = x[int(a * SR):int(b * SR)]
    return 10 * np.log10(np.mean(np.asarray(s, np.float64) ** 2) + 1e-12)


# the muffled hook sits 5 dB under the full section, whatever the track's intro does (gain capped at +12 dB)
hook_gain = float(np.clip(pw(seg, REVEAL, DUR) - 5.0 - pw(lp, 0, REVEAL), -12, 12))
mus = lp * (1 - open_) * 10 ** (hook_gain / 20) + seg * open_
g = np.full(N, 0.0)
g -= 6.0 * env  # duck while somebody speaks
g += np.clip((t - (22.85 - SH)) / 0.4, 0, 1) * 3.0  # lifts after the last word
lvl = 10 ** (g / 20) * np.clip((DUR - t) / 1.1, 0, 1) * np.clip(t / 0.05, 0, 1)
mus *= lvl[:, None]
# global music level: 13.5 dB under the voice where it speaks (measured, per track)
spk = env > 0.6
vm = np.mean(v[spk, 0].astype(np.float64) ** 2)
mm = np.mean(mus[spk].mean(1).astype(np.float64) ** 2)
mus *= 10 ** ((10 * np.log10(vm / mm) - 13.5) / 20)
wavfile.write(os.path.join(A, f"music-{MID}.wav"), SR, mus.astype(np.float32))

# ── sfx ──
sfx = np.zeros((N, 2), np.float32)
sc = {}
for fid, tpk, gain in SFX:
    if fid not in sc:
        s = load(os.path.join(MK, "sfx", f"{fid}.mp3"), ch=2)
        if fid == "1566":
            s = s[: int(SR * 1.9)]
        s = fades(s / (np.abs(s).max() + 1e-9) * 10 ** (-6 / 20), 8)
        ww = int(SR * 0.02)
        en = np.sqrt(np.convolve((s ** 2).mean(1), np.ones(ww) / ww, "same"))
        sc[fid] = (s, en.argmax() / SR)
    s, pk = sc[fid]
    place(sfx, s * gain, tpk - pk)
wavfile.write(os.path.join(A, "sfx.wav"), SR, sfx)

# ── mix ──
mix = mus + sfx + np.repeat(v, 2, axis=1) * 1.0
peak = np.abs(mix).max()
if peak > 0.98:
    mix *= 0.98 / peak
mpath = os.path.join(A, f"mix-{MID}.wav")
wavfile.write(mpath, SR, mix.astype(np.float32))
print(json.dumps(dict(music=MID, drop_in_track=round(drop, 2), jump_db=round(score, 1), start=round(start, 2), mix=mpath, peak=round(float(peak), 3)), ensure_ascii=False))
