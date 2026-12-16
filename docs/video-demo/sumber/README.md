# Sumber Render Video Demo S-Talent AI

Semua aset dibuat ulang dari skrip di folder ini:

| File | Fungsi |
|------|--------|
| `vo.py` | Voiceover AI bahasa Indonesia (`id-ID-ArdiNeural`, Microsoft neural TTS via `edge-tts`), teks dari proposal Kel. 28 |
| `scenes.mjs` | Timeline global 120 s: kartu judul/paradoks/penutup + koreografi 6 scene website (kamera, kursor, lower-third) |
| `render.mjs` | Render deterministik 60 fps frame-by-frame (Edge headless + CDP, zoom tajam via clip scale) |
| `plan.py` → `plan.json` | Posisi VO, 82 event SFX, kurva energi musik |
| `synth.py` | Musik ambient-tech orisinal 108 BPM (D–A–Bm–G) + SFX (click, whoosh, chime, ping, bass hit, riser) — disintesis, bebas lisensi |
| `mix.py` | Ducking otomatis (musik ~16 dB di bawah VO, ~6 dB di jeda), loudness −14 LUFS / −1 dBTP |

Urutan render ulang:

```bash
pip install edge-tts numpy scipy && npm i playwright-core
python vo.py && python plan.py && python synth.py audio plan.json && python mix.py
npm run build && npx next start -p 3100      # di root proyek
node render.mjs <scene> clips/<scene>.mp4    # title paradox beranda hero talenta gis mitra arsitektur closing
```

Lalu gabungkan klip dengan `xfade` 0,3 s pada offset awal tiap scene (lihat `scenes.mjs`) dan mux `audio/mix.wav`.

## Versi 3D (`3d/`)

Visual 3D dibangun dengan Three.js (`stage.js`): kamera bergerak antar-"set" di satu dunia 3D, rekaman website (dirender ulang tanpa lower-third, `NOLT=1 node render.mjs <scene>`) diputar sebagai tekstur layar kaca melayang, ditambah bloom, partikel, dan objek data 3D (kerumunan 5.625 figur, peta 16 kecamatan, batang AHP, tumpukan 4 lapis).

```bash
# frame rekaman → frames/<scene>/%05d.jpg + frames/count.json, font situs → stage/fonts/
node server3d.mjs                         # melayani stage/, three, frames di :3200
node render3d.mjs 0 30 chunks/c000.mp4    # dst. per rentang, lalu concat + mux audio/mix.wav + subtitle
```
