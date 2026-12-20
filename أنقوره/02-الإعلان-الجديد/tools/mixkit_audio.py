# -*- coding: utf-8 -*-
"""Audio from the Mixkit files (audio/mixkit): one music candidate + the new transition SFX + the owner's voice.

For a music track it:
  * estimates the tempo and stretches it to exactly 120 BPM (atempo keeps the pitch) so every cut (0.5 s grid) is on the beat,
  * finds where the track's energy jumps (a section start / drop) and places that moment at 1.5 s — the frame where the
    messy majlis is wiped clean,
  * fades out over the end card, ducks 8 dB under the voice (15.45..18.35 s).
SFX are placed by their measured peak, so each whoosh peaks on its cut.

Usage: python -I mixkit_audio.py <project dir> <music id> [--start SECONDS (section start in the track, used instead of the auto pick)] → audio/mix-<id>.wav (+ audio/sfx-mixkit.wav)
"""
import json, os, subprocess, sys
import numpy as np
from scipy.io import wavfile

FF = "C:/Users/DELL/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
P = sys.argv[1]
MID = sys.argv[2]
FORCE_START = float(sys.argv[sys.argv.index("--start") + 1]) if "--start" in sys.argv else None
A = os.path.join(P, "audio")
MK = os.path.join(A, "mixkit")
SR = 48000
DUR = 22.5
DROP = 1.5


def load(path, sr=SR, ch=2):
    raw = subprocess.run([FF, "-v", "error", "-i", path, "-ac", str(ch), "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()


def tempo_and_drop(x, force=None):
    m = x.mean(1)
    sr = SR // 2
    m = m[::2]
    hop, n = 512, 2048
    fr = np.lib.stride_tricks.sliding_window_view(m, n)[::hop] * np.hanning(n)
    S = np.abs(np.fft.rfft(fr, axis=1))
    flux = np.maximum(0, np.diff(np.log1p(S * 10), axis=0)).sum(1)
    fps = sr / hop
    f = (flux - flux.mean()) / (flux.std() + 1e-9)
    ac = np.correlate(f, f, "full")[len(f) - 1:]
    best, bpm = -1e9, 120.0
    for b in np.arange(84, 168, 0.25):
        l = 60 / b * fps
        s = np.interp(l, np.arange(len(ac)), ac) + 0.5 * np.interp(2 * l, np.arange(len(ac)), ac)
        if s > best:
            best, bpm = s, b
    if bpm < 100:  # prefer the double-time reading near 120
        bpm *= 2
    # energy in 0.25 s frames → biggest jump (4 s after vs 4 s before)
    w = int(sr * 0.25)
    e = 10 * np.log10(np.array([np.mean(m[i:i + w] ** 2) + 1e-10 for i in range(0, len(m) - w, w)]))
    k = 16
    total = len(e) * 0.25
    scores = []
    for i in range(k, len(e) - k):
        t = i * 0.25
        if 4 <= t <= min(total - DUR - 2, 80):
            scores.append((e[i:i + k].mean() - e[i - k:i].mean(), t))
    score, t = max(scores)
    if force is not None:  # a chosen section start (e.g. the track's main hook), still snapped to its onset
        t = force
        score = float('nan')
    # snap to the strongest onset within ±0.3 s
    ft = np.arange(len(flux)) / fps
    win = (ft > t - 0.3) & (ft < t + 0.3)
    if win.any():
        t = float(ft[win][np.argmax(flux[win])])
    return float(bpm), t, float(score)


def music(mid):
    x = load(os.path.join(MK, "music", f"{mid}.mp3"))
    bpm, drop, score = tempo_and_drop(x, FORCE_START)
    a = 120.0 / bpm  # atempo factor
    start = drop - DROP * a
    start = max(0.0, start)
    out = os.path.join(A, f"music-{mid}.wav")
    subprocess.run([FF, "-v", "error", "-y", "-ss", f"{start:.3f}", "-t", f"{DUR * a + 0.2:.3f}", "-i", os.path.join(MK, "music", f"{mid}.mp3"),
                    "-af", f"atempo={a:.5f},atrim=0:{DUR},afade=t=in:st=0:d=0.04,afade=t=out:st=20.6:d=1.9,aresample={SR}", "-ac", "2", out], check=True)
    return out, dict(id=mid, bpm=round(bpm, 2), atempo=round(a, 4), drop_in_track=round(drop, 2), jump_db=round(score, 1), start=round(start, 2))


def sfx():
    # (file id, time the sound should PEAK in the film, gain)
    plan = [
        ("2633", 1.72, 0.55),  # light squeegee wipe across the majlis (36..47 f)
        ("3062", 2.05, 0.30),  # sparkles on the floor
        ("166", 2.92, 0.40),  # → stain
        ("3005", 3.18, 0.30),  # «لين آخر بقعة»
        ("3083", 5.12, 0.40),  # stain gone
        ("168", 5.42, 0.40),  # → homes
        ("3005", 5.62, 0.28),  # «للبيوت»
        ("175", 6.46, 0.45),  # bed → living room
        ("166", 7.42, 0.40),  # → companies
        ("3005", 7.62, 0.28),  # «وللشركات»
        ("175", 8.46, 0.45),  # glass → desk
        ("168", 9.42, 0.42),  # → price 1
        ("2344", 9.80, 0.38),  # 75
        ("166", 11.42, 0.42),  # → price 2
        ("2344", 11.80, 0.38),  # 150
        ("168", 13.42, 0.40),  # → monthly
        ("3005", 13.62, 0.28),  # «ومبيت شهري»
        ("3005", 13.88, 0.22),  # «السعر على الواتساب»
        ("175", 15.42, 0.35),  # → the owner (soft — her line follows)
        ("2638", 18.50, 0.55),  # end card
        ("3062", 20.62, 0.30),  # WhatsApp button shine
    ]
    cache = {}
    out = np.zeros((int(DUR * SR), 2), np.float32)
    for fid, tpk, g in plan:
        if fid not in cache:
            s = load(os.path.join(MK, "sfx", f"{fid}.mp3"))
            s = s / (np.abs(s).max() + 1e-9) * 10 ** (-6 / 20)  # peak -6 dBFS
            w = int(SR * 0.02)
            env = np.sqrt(np.convolve((s ** 2).mean(1), np.ones(w) / w, "same"))
            cache[fid] = (s, env.argmax() / SR)
        s, pk = cache[fid]
        i0 = int(round((tpk - pk) * SR))
        a, b = max(0, i0), min(len(out), i0 + len(s))
        if b > a:
            out[a:b] += s[a - i0:b - i0] * g
    path = os.path.join(A, "sfx-mixkit.wav")
    wavfile.write(path, SR, out)
    return path


mpath, info = music(MID)
spath = sfx()
voice = os.path.join(A, "voice.wav")
mix = os.path.join(A, f"mix-{MID}.wav")
# music at about -17 LUFS before mixing, ducked under the voice; SFX and voice on top (master to -14 LUFS happens later)
meas = subprocess.run([FF, "-hide_banner", "-nostats", "-i", mpath, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float([l for l in meas.splitlines() if l.strip().startswith("I:")][-1].split()[1])
g = -17.0 - I
subprocess.run([FF, "-v", "error", "-y", "-i", mpath, "-i", spath, "-i", voice, "-filter_complex",
                f"[0:a]volume={g:.2f}dB,volume='1-0.6*clip((t-15.45)/0.3,0,1)+0.6*clip((t-18.05)/0.3,0,1)':eval=frame[m];"
                "[1:a]aresample=48000[s];[2:a]aresample=48000,adelay=15333|15333,volume=1.25[v];"
                f"[m][s][v]amix=inputs=3:duration=first:normalize=0,atrim=0:{DUR}[a]",
                "-map", "[a]", "-c:a", "pcm_s24le", mix], check=True)
info.update(music_lufs=round(I, 1), music_gain_db=round(g, 1), mix=mix)
print(json.dumps(info, ensure_ascii=False))
