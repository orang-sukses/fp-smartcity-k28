"""Generate voiceover AI bahasa Indonesia (Microsoft neural id-ID) per segmen."""
import asyncio, json, os, subprocess, sys
import edge_tts

VOICE = sys.argv[1] if len(sys.argv) > 1 else "id-ID-ArdiNeural"
RATE = "+4%"
os.makedirs("vo", exist_ok=True)

# (id, teks tampilan/subtitle, teks pelafalan untuk TTS)
SEG = [
 ("v01", "Kota Semarang tumbuh pesat. Tapi, ada satu paradoks yang belum terjawab.",
         "Kota Semarang tumbuh pesat. Tapi, ada satu paradoks yang belum terjawab."),
 ("v02", "Indeks Pembangunan Manusianya mencapai 85,80 — sangat tinggi. Ekonominya tumbuh 6,49 persen.",
         "Indeks Pembangunan Manusianya mencapai delapan puluh lima koma delapan puluh, sangat tinggi. Ekonominya tumbuh enam koma empat sembilan persen."),
 ("v03", "Namun, tingkat pengangguran terbuka masih 5,65 persen. Lebih dari 56 ribu jiwa — banyak di antaranya lulusan terdidik.",
         "Namun, tingkat pengangguran terbuka masih lima koma enam lima persen. Lebih dari lima puluh enam ribu jiwa. Banyak di antaranya, lulusan terdidik."),
 ("v04", "Inilah S-Talent AI: platform Smart Job Matching dan Talent Analytics berbasis kecerdasan buatan, untuk Kota Semarang.",
         "Inilah, Es Talen Ei Ai. Platform smart job matching dan talent analytics berbasis kecerdasan buatan, untuk Kota Semarang."),
 ("v05", "Pencari kerja memverifikasi NIK Dukcapil, lalu keterampilannya diekstraksi otomatis.",
         "Pencari kerja memverifikasi NIK Dukcapil, lalu keterampilannya diekstraksi otomatis."),
 ("v06", "Dalam kurang dari dua detik, algoritma Cosine Similarity menghitung Match Score terhadap setiap lowongan terverifikasi SKKNI.",
         "Dalam kurang dari dua detik, algoritma cosine similarity menghitung match score terhadap setiap lowongan terverifikasi, SKKNI."),
 ("v07", "94 persen. Di atas ambang 75 persen, cukup satu klik untuk melamar — dan jadwal wawancara langsung dikirim lewat WhatsApp.",
         "Sembilan puluh empat persen. Di atas ambang tujuh puluh lima persen, cukup satu klik untuk melamar. Dan jadwal wawancara, langsung dikirim lewat WhatsApp."),
 ("v08", "Di bawah 75 persen? Sistem tidak menolak. Ia mengarahkan ke pelatihan BLK Disnaker untuk menutup skill gap.",
         "Di bawah tujuh puluh lima persen? Sistem tidak menolak. Ia mengarahkan ke pelatihan BLK Disnaker, untuk menutup skill gap."),
 ("v09", "Bagi Pemerintah Kota, dashboard analitik memetakan 16 kecamatan secara spasial: konsentrasi pencari kerja, klaster industri, dan intervensi pelatihan.",
         "Bagi Pemerintah Kota, dasbor analitik memetakan enam belas kecamatan secara spasial. Konsentrasi pencari kerja, klaster industri, dan intervensi pelatihan."),
 ("v10", "Pilih Genuk, lalu simulasikan pencocokan talenta langsung dari peta.",
         "Pilih Genuk, lalu simulasikan pencocokan talenta, langsung dari peta."),
 ("v11", "Di sisi industri, mitra mengunggah lowongan terverifikasi dalam hitungan detik — langsung terindeks oleh mesin AI. Link and match, bukan lagi sekadar slogan.",
         "Di sisi industri, mitra mengunggah lowongan terverifikasi dalam hitungan detik, dan langsung terindeks oleh mesin Ei Ai. Link and match, bukan lagi sekadar slogan."),
 ("v12", "Terpilih lewat analisis AHP dengan skor 4,30, S-Talent AI berjalan di cloud yang aman: enkripsi AES-256, patuh UU PDP, dan ketersediaan 99,5 persen.",
         "Terpilih lewat analisis AHP dengan skor empat koma tiga, Es Talen Ei Ai berjalan di cloud yang aman. Enkripsi A E S dua lima enam, patuh undang-undang pelindungan data pribadi, dan ketersediaan sembilan puluh sembilan koma lima persen."),
 ("v13", "S-Talent AI. Mempertemukan talenta terdidik dengan peluang yang tepat — untuk Semarang yang lebih cerdas.",
         "Es Talen Ei Ai. Mempertemukan talenta terdidik dengan peluang yang tepat. Untuk Semarang, yang lebih cerdas."),
]


async def main():
    out = []
    for sid, disp, tts in SEG:
        mp3 = f"vo/{sid}.mp3"
        await edge_tts.Communicate(tts, VOICE, rate=RATE).save(mp3)
        wav = f"vo/{sid}.wav"
        # trim hening awal/akhir, 48 kHz mono
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp3, "-af",
                        "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",
                        "-ar", "48000", "-ac", "1", wav], check=True)
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav],
                                 capture_output=True, text=True).stdout)
        out.append(dict(id=sid, text=disp, dur=round(d, 3)))
        print(sid, round(d, 2))
    json.dump(out, open("vo/segments.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("TOTAL", round(sum(s["dur"] for s in out), 2))

asyncio.run(main())
