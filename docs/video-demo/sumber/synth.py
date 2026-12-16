"""Musik ambient-tech orisinal 108 BPM + SFX, disintesis dengan numpy. Output WAV 48 kHz stereo float."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
import json, sys, os

SR = 48000
BPM = 108
BEAT = 60 / BPM
BAR = BEAT * 4
OUT = sys.argv[1] if len(sys.argv) > 1 else "audio"
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(28)


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, "low", fs=SR, output="sos"), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, "high", fs=SR, output="sos"), x)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "band", fs=SR, output="sos"), x)


def env_adsr(n, a, d, s, r):
    a, d, r = int(a * SR), int(d * SR), int(r * SR)
    e = np.full(n, s, dtype=float)
    e[:a] = np.linspace(0, 1, a) if a else 1
    if d:
        e[a:a + d] = np.linspace(1, s, len(e[a:a + d]))
    if r:
        e[-r:] *= np.linspace(1, 0, r)
    return e


def reverb(x, secs=2.8, mix=0.3, seed=1):
    g = np.random.default_rng(seed)
    n = int(secs * SR)
    t = np.arange(n) / SR
    ir = g.standard_normal((2, n)) * np.exp(-t * 6.5 / secs)
    ir = np.stack([lp(ir[0], 6000), lp(ir[1], 5500)])
    ir /= np.sqrt((ir ** 2).sum(axis=1, keepdims=True))
    mono = x if x.ndim == 1 else x.mean(axis=0)
    wet = np.stack([fftconvolve(mono, ir[0])[: len(mono)], fftconvolve(mono, ir[1])[: len(mono)]])
    dry = np.stack([mono, mono]) if x.ndim == 1 else x
    return dry * (1 - mix) + wet * mix * 1.6


def place(buf, sig, t, gain=1.0):
    i = int(t * SR)
    if i >= buf.shape[-1]:
        return
    sig = sig[..., : buf.shape[-1] - i]
    buf[..., i:i + sig.shape[-1]] += sig * gain


# ------------------------------------------------------------------ MUSIC
LEAD = 1.2
OFF = 30.0 - 14 * BAR  # downbeat tepat di 30,0 s


def chord_for(b):
    if 8 <= b <= 10:
        return 2          # Bm saat paradoks
    if b in (34, 35):
        return 3          # G (IV) menjelang penutup
    if b >= 36:
        return 0          # D (I) resolusi
    return ((b - 14) // 2) % 4


def music(total):
    N = int((total + LEAD) * SR)
    pad = np.zeros(N); arp = np.zeros(N); bass = np.zeros(N)
    kick = np.zeros(N); hat = np.zeros(N)
    chords = [[62, 66, 69, 73], [57, 61, 64, 69], [59, 62, 66, 69], [55, 59, 62, 66]]
    roots = [38, 33, 35, 31]
    nbars = int(np.ceil((total - OFF) / BAR)) + 1
    prev = None
    for b in range(nbars):
        ci = chord_for(b)
        t0 = OFF + b * BAR + LEAD
        final = b >= 36
        if ci != prev or b % 2 == 0:
            span = (total - (OFF + b * BAR)) + 0.2 if final else (2 * BAR if (b % 2 == 0 and chord_for(b + 1) == ci) else BAR)
            if not (final and prev == ci):
                n = int(span * SR) + int((4.0 if final else 1.0) * SR)
                tt = np.arange(n) / SR
                sg = np.zeros(n)
                for note in chords[ci]:
                    for det in (-0.07, 0.0, 0.07):
                        f = midi(note + det)
                        sg += np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt) + 0.12 * np.sin(6 * np.pi * f * tt)
                sg *= env_adsr(n, 0.9, 0.5, 0.8, 3.5 if final else 1.2)
                place(pad, lp(sg, 1800) / 12, t0)
                n2 = int(span * SR)
                tt2 = np.arange(n2) / SR
                sb = np.sin(2 * np.pi * midi(roots[ci]) * tt2) + 0.25 * np.sin(4 * np.pi * midi(roots[ci]) * tt2)
                place(bass, sb * env_adsr(n2, 0.05, 0.3, 0.75, 1.5 if final else 0.3) * 0.5, t0)
        prev = ci
        pattern = [0, 1, 2, 3, 2, 1, 2, 3]
        for k in range(8):
            note = chords[ci][pattern[k]] + 12
            n = int(0.5 * SR); tt = np.arange(n) / SR; f = midi(note)
            sg = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 20)) * np.exp(-tt * 7)
            sg[:96] *= np.linspace(0, 1, 96)
            place(arp, sg * (0.9 if k % 2 == 0 else 0.65), t0 + k * BEAT / 2)
        for k in range(4):
            n = int(0.35 * SR); tt = np.arange(n) / SR
            f = 52 + 90 * np.exp(-tt * 38)
            sg = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 11)
            place(kick, sg, t0 + k * BEAT)
        for k in range(8):
            n = int(0.08 * SR)
            sg = hp(rng.standard_normal(n), 8000) * np.exp(-np.arange(n) / SR * 60)
            place(hat, sg * (0.5 if k % 2 == 0 else 1.0), t0 + k * BEAT / 2)
    L = int(LEAD * SR)
    out = dict(pad=pad[L:], arp=arp[L:], bass=bass[L:], kick=kick[L:], hat=hat[L:])
    out["t"] = np.arange(len(out["pad"])) / SR
    return out


def ramp(t, pts):
    """Automasi linear dari daftar (waktu, nilai)."""
    xs, ys = zip(*pts)
    return np.interp(t, xs, ys)


# ------------------------------------------------------------------ SFX
def sfx_click():
    n = int(0.05 * SR); tt = np.arange(n) / SR
    s = 0.6 * np.sin(2 * np.pi * 2600 * tt) * np.exp(-tt * 140) + 0.4 * hp(rng.standard_normal(n), 3000) * np.exp(-tt * 300)
    return s


def sfx_whoosh(d=0.9):
    n = int(d * SR); tt = np.arange(n) / SR
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    seg = 1024
    for i in range(0, n, seg):
        c = 300 + 3500 * np.sin(np.pi * (i / n)) ** 2
        out[i:i + seg] = bp(noise[max(0, i - 2048):i + seg], c * 0.6, min(c * 1.6, 20000))[-len(out[i:i + seg]):]
    return out * np.sin(np.pi * tt / d) ** 2 * 0.8


def sfx_chime():
    n = int(2.2 * SR); out = np.zeros(n)
    for k, note in enumerate([88, 92, 95, 100]):  # E6 G#6 B6 E7
        m = n - int(k * 0.07 * SR); tt = np.arange(m) / SR; f = midi(note)
        s = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2.76 * f * tt) * np.exp(-tt * 8)) * np.exp(-tt * 2.6)
        s[:48] *= np.linspace(0, 1, 48)
        out[int(k * 0.07 * SR):] += s * 0.3
    return out


def sfx_ping():
    """Notifikasi generik dua nada (bukan suara resmi aplikasi mana pun)."""
    n = int(0.9 * SR); out = np.zeros(n)
    for k, note in enumerate([84, 91]):  # C6 -> G6
        st = int(k * 0.11 * SR); m = n - st; tt = np.arange(m) / SR; f = midi(note)
        s = (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * 4 * f * tt) * np.exp(-tt * 30)) * np.exp(-tt * 9)
        s[:48] *= np.linspace(0, 1, 48)
        out[st:] += s * 0.5
    return out


def sfx_bass_hit():
    n = int(3.0 * SR); tt = np.arange(n) / SR
    f = 34 + 46 * np.exp(-tt * 9)
    s = np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt * 1.6)
    s += 0.5 * lp(rng.standard_normal(n), 900) * np.exp(-tt * 25)
    return s * 0.9


def sfx_riser(d=2.0):
    n = int(d * SR); tt = np.arange(n) / SR
    noise = rng.standard_normal(n)
    s = hp(noise, 1500) * (tt / d) ** 2.5
    return s * 0.35


if __name__ == "__main__":
    plan = json.load(open(sys.argv[2], encoding="utf-8"))
    total = plan["total"]
    m = music(total + 0.5)
    t = m["t"]
    E = plan["music"]  # titik-titik energi
    pad_g = ramp(t, E["pad"]); arp_g = ramp(t, E["arp"]); drum_g = ramp(t, E["drums"]); bass_g = ramp(t, E["bass"])
    mono = m["pad"] * pad_g + m["arp"] * 0.22 * arp_g + m["bass"] * 0.55 * bass_g
    music_st = reverb(mono, 3.2, 0.35)
    drums = m["kick"] * 0.55 + m["hat"] * 0.05
    music_st += np.stack([drums, drums]) * drum_g
    # stereo arp ping-pong kecil
    music_st[0] += m["arp"] * 0.05 * arp_g
    music_st /= np.abs(music_st).max() + 1e-9
    wavfile.write(f"{OUT}/music.wav", SR, music_st.T.astype(np.float32))

    sfx = np.zeros((2, len(t)))
    lib = dict(click=sfx_click, whoosh=sfx_whoosh, chime=sfx_chime, ping=sfx_ping, bass_hit=sfx_bass_hit, riser=sfx_riser)
    for ev in plan["sfx"]:
        s = lib[ev["type"]]()
        wet = reverb(s, 1.8, 0.25 if ev["type"] != "bass_hit" else 0.4, seed=7)
        place(sfx, wet, ev["t"], ev.get("gain", 1.0))
    wavfile.write(f"{OUT}/sfx.wav", SR, sfx.T.astype(np.float32))
    print("music+sfx ok", total)
