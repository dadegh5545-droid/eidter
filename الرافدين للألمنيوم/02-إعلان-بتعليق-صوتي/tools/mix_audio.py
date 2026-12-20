"""مزج صوت إعلان الرافدين 02:
تعليق (أسطر vo/*.wav بأوقاتها) بمعالجة إذاعية + موسيقى ومؤثرات المونتاج (work/.bfx-audio/master.wav)
تنخفض تحت الكلام بـsidechain + صوت انفتاح المرايا ورنّة زجاج عند الشعار.
python -I mix_audio.py <مجلد المشروع> [--bed 0.55]
المخرج: work/voice.wav · work/mix_final.wav (−14 LUFS، TP −1.5)"""
import sys, os, json, subprocess, numpy as np, wave

P = sys.argv[1]
BED = float(sys.argv[sys.argv.index('--bed') + 1]) if '--bed' in sys.argv else 0.55
W = os.path.join(P, 'work')
SR = 48000
DUR = 33.233
# نفس جدول VO بـRafidainVO/Main.tsx
VO = [("l1", 0.3), ("l3", 4.95), ("l2", 8.85), ("l4", 11.9), ("l5", 15.35), ("l6", 19.7), ("l7", 31.0)]
DOOR_AT, TING_AT = 15.45, 15.95
WHOOSH = r"C:\Users\DELL\AppData\Local\AIVideoEditor\studio\public\sfx\whoosh.wav"


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if r.returncode:
        raise SystemExit(r.stderr[-1500:])
    return r


def read(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def write(path, x):
    x = np.clip(x, -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())


N = int(DUR * SR)
# 1) مسار التعليق
v = np.zeros(N, np.float32)
for lid, at in VO:
    x = read(os.path.join(P, 'vo', f'{lid}.wav'))
    a = int(at * SR); b = min(N, a + len(x)); v[a:b] += x[:b - a]
write(os.path.join(W, 'voice_raw.wav'), v)
CHAIN = ("highpass=f=75,equalizer=f=140:t=q:w=1:g=3,equalizer=f=350:t=q:w=1.2:g=-2,"
         "equalizer=f=3200:t=q:w=1.5:g=2.5,equalizer=f=7500:t=q:w=2:g=-1.5,"
         "acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3,aecho=0.8:0.85:28:0.06")
run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(W, 'voice_raw.wav'), '-af', CHAIN + ',loudnorm=I=-16:TP=-2:LRA=7', '-ar', str(SR), '-ac', '1', os.path.join(W, 'voice.wav')])

# 2) مؤثرات المرايا: هوا (whoosh) + رنّة زجاج مولّدة (بلا حقوق)
fx = np.zeros(N, np.float32)
wh = read(WHOOSH) * 0.45
a = int(DOOR_AT * SR); fx[a:a + len(wh)] += wh[:N - a]
t = np.arange(int(2.2 * SR)) / SR
ting = sum(amp * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, amp, d in
           [(2093, 0.5, 2.6), (3136, 0.32, 3.4), (4186, 0.22, 4.2), (5274, 0.12, 5.5), (6272, 0.08, 7.0)])
ting *= np.minimum(1, t / 0.004) * 0.22
a = int(TING_AT * SR); fx[a:a + len(ting)] += ting[:N - a].astype(np.float32)
write(os.path.join(W, 'fx_doors.wav'), fx)

# 3) المزج: الموسيقى تنخفض تحت التعليق
FC = (f"[0:a]aresample={SR},aformat=channel_layouts=mono,asplit=2[v][sc];[sc]apad[scp];"
      f"[1:a]aresample={SR},volume={BED}[b];[b][scp]sidechaincompress=threshold=0.08:ratio=3:attack=25:release=350[bd];"
      f"[2:a]aresample={SR},aformat=channel_layouts=mono[fx];"
      f"[v][bd][fx]amix=inputs=3:normalize=0:duration=first[m]")
run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(W, 'voice.wav'), '-i', os.path.join(W, '.bfx-audio', 'master.wav'),
     '-i', os.path.join(W, 'fx_doors.wav'), '-filter_complex', FC, '-map', '[m]', '-ar', str(SR), '-ac', '2', os.path.join(W, 'mix_pre.wav')])
# 4) loudnorm بمرحلتين ← −14
r = run(['ffmpeg', '-hide_banner', '-i', os.path.join(W, 'mix_pre.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'])
js = r.stderr[r.stderr.rfind('{'):r.stderr.rfind('}') + 1]; m = json.loads(js)
ln = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(W, 'mix_pre.wav'), '-af', ln, '-ar', str(SR), os.path.join(W, 'mix_final.wav')])
print('✓ mix_final.wav', 'bed', BED)
