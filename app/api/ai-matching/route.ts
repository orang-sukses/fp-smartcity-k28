import { NextRequest, NextResponse } from "next/server";

interface JobSummaryInput {
  title: string;
  company: string;
  kecamatan: string;
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
}

interface AiMatchingRequest {
  candidateName: string;
  education: string;
  kecamatan: string;
  skills: string[];
  topJobs: JobSummaryInput[];
}

const FREE_TIER_MODELS = [
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash-lite",
  "gemini-2.5-flash",
];

function extractGenerateContentText(data: unknown): string {
  if (!data || typeof data !== "object") return "";
  const obj = data as Record<string, unknown>;
  if (!Array.isArray(obj.candidates) || obj.candidates.length === 0) return "";

  const first = obj.candidates[0] as Record<string, unknown>;
  const content = first?.content as Record<string, unknown> | undefined;
  if (!content || !Array.isArray(content.parts)) return "";

  return content.parts
    .map((part) => {
      if (part && typeof part === "object") {
        const text = (part as Record<string, unknown>).text;
        return typeof text === "string" ? text : "";
      }
      return "";
    })
    .join("")
    .trim();
}

function buildLocalFallbackAnalysis(body: AiMatchingRequest): string {
  const { candidateName, education, kecamatan, skills, topJobs } = body;
  const best = topJobs[0];
  const readyJobs = topJobs.filter((j) => j.score >= 75);
  const gapSkills = Array.from(
    new Set(topJobs.flatMap((j) => j.missingSkills))
  ).slice(0, 3);

  const line1 = best
    ? `1. Kesiapan Kerja: ${candidateName} (${education}, Kec. ${kecamatan}) dengan ${skills.length} skill memiliki peluang terbaik pada posisi ${best.title} di ${best.company} (Match ${best.score}%).`
    : `1. Kesiapan Kerja: ${candidateName} (${education}, Kec. ${kecamatan}) memiliki ${skills.length} kompetensi terpetakan.`;

  const line2 =
    gapSkills.length > 0
      ? `2. Skill Gap Prioritas: Disarankan mengambil pelatihan gratis BLK Disnaker Kota Semarang untuk menutup gap pada ${gapSkills.join(", ")}.`
      : `2. Skill Gap Prioritas: Kompetensi Anda sudah memenuhi seluruh syarat utama lowongan prioritas di Semarang.`;

  const line3 =
    readyJobs.length > 0
      ? `3. Langkah Berikutnya: Terdapat ${readyJobs.length} lowongan dengan Match >= 75% yang siap dilamar melalui fitur Lamar Instan (1-Klik).`
      : `3. Langkah Berikutnya: Selesaikan 1 modul upskilling BLK Disnaker pada Bagian 03 untuk menaikkan Match Score menembus ambang batas >= 75%.`;

  return `${line1}\n${line2}\n${line3}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AiMatchingRequest;
    const { candidateName, education, kecamatan, skills, topJobs } = body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      const jobSummaryText = (topJobs ?? [])
        .slice(0, 4)
        .map(
          (j, i) =>
            `${i + 1}. ${j.title} di ${j.company} (Kec. ${j.kecamatan}) — Match ${j.score}% | Cocok: ${j.matchedSkills.join(", ") || "-"} | Gap: ${j.missingSkills.join(", ") || "Tidak ada"}`
        )
        .join("\n");

      const prompt = `Kamu adalah asisten AI karier resmi platform S-Talent AI Kota Semarang (Disnaker Kota Semarang).
Berikan analisis singkat, tajam, dan terstruktur dalam Bahasa Indonesia (maksimal 3 poin bernomor, tanpa markdown tebal/bintang berlebihan) untuk kandidat berikut:
- Nama: ${candidateName}
- Pendidikan: ${education}
- Domisili: Kecamatan ${kecamatan}, Kota Semarang
- Skill saat ini: ${skills.length > 0 ? skills.join(", ") : "Belum ada skill dipilih"}

Hasil Cosine Similarity terhadap lowongan Semarang:
${jobSummaryText}

Berikan:
1. Ringkasan kesiapan kerja & peluang terbaik kandidat saat ini.
2. Skill gap paling kritis yang perlu ditutup lewat pelatihan gratis BLK Disnaker Kota Semarang.
3. Saran langkah berikutnya (lamar instan jika >=75% atau modul BLK jika <75%).`;

      for (const model of FREE_TIER_MODELS) {
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                  temperature: 0.4,
                  maxOutputTokens: 320,
                },
              }),
            }
          );

          if (response.ok) {
            const data = (await response.json()) as unknown;
            const analysis = extractGenerateContentText(data);
            if (analysis) {
              return NextResponse.json({ analysis, model });
            }
          }
        } catch {
          // Try next high-quota free-tier model
        }
      }
    }

    // Zero-limit local deterministic fallback if free-tier API hits rate limit
    return NextResponse.json({
      analysis: buildLocalFallbackAnalysis(body),
      model: "s-talent-local-engine",
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Terjadi kesalahan saat memproses AI Matching.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
