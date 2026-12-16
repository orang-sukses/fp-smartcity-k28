"""Mixing akhir: VO + musik (ducking) + SFX -> audio/mix.wav (48 kHz stereo)."""
import json, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
plan = json.load(open("plan.json"))
TOTAL = plan["total"]
N = int(TOTAL * SR)


def load(p):
    sr, x = wavfile.read(p)
    x = x.astype(np.float32) / (32768.0 if x.dtype == np.int16 else 1.0)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    return x.T[:, :N]


def db(x):
    return 10 ** (x / 20)


def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)


# ---- VO
vo = np.zeros(N)
hpf = butter(2, 80, "high", fs=SR, output="sos")
for sid, t in plan["vo"].items():
    sr, x = wavfile.read(f"vo/{sid}.wav")
    x = x.astype(np.float64) / 32768.0
    x = sosfilt(hpf, x)
    i = int(t * SR)
    x = x[: N - i]
    vo[i:i + len(x)] += x
speech = vo[np.abs(vo) > 1e-3]
vo *= db(-18 - rms_db(speech))  # VO pada -18 dBFS RMS

# ---- envelope ducking (attack 60 ms, release 450 ms)
act = np.zeros(N)
win = int(0.03 * SR)
lvl = np.sqrt(np.convolve(vo ** 2, np.ones(win) / win, "same"))
gate = (lvl > db(-40)).astype(float)
env = np.zeros(N); a = np.exp(-1 / (0.06 * SR)); r = np.exp(-1 / (0.45 * SR)); e = 0.0
# hold 250 ms agar tidak "pumping" di antara kata
hold = int(0.25 * SR); last = -hold
for i in range(N):
    if gate[i]: last = i
    g = 1.0 if i - last < hold else 0.0
    e = a * e + (1 - a) * g if g > e else r * e + (1 - r) * g
    env[i] = e

music = load("audio/music.wav")
music *= db(-24 - rms_db(music))  # jeda: ~6 dB di bawah VO
duck_db = -10.0 * env  # saat VO: ~16 dB di bawah VO
music *= db(duck_db)[None, :]

sfx = load("audio/sfx.wav")
sfx *= db(-20 - rms_db(sfx[:, np.abs(sfx).max(axis=0) > 1e-3]))

mix = music + sfx + np.stack([vo, vo])
# fade akhir
fo = int(0.9 * SR)
mix[:, -fo:] *= np.linspace(1, 0, fo) ** 2
mix /= max(1.0, np.abs(mix).max() / 0.98)
wavfile.write("audio/premix.wav", SR, mix.T.astype(np.float32))

# loudness -14 LUFS, true peak -1 dBTP (dua tahap)
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", "audio/premix.wav", "-af",
                    "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"],
                   capture_output=True, text=True).stderr
js = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = ("loudnorm=I=-14:TP=-1:LRA=11:linear=true:"
      f"measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:"
      f"measured_thresh={js['input_thresh']}:offset={js['target_offset']}")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "audio/premix.wav", "-af", af, "-ar", "48000",
                "-c:a", "pcm_s24le", "audio/mix.wav"], check=True)
print("mix ok; input LUFS", js["input_i"])
