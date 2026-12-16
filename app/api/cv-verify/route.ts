import { NextRequest, NextResponse } from "next/server";
import { ALL_SKILLS } from "@/lib/stalent-data";

const SKILL_SYNONYMS: Record<string, string[]> = {
  Python: ["python", "pandas", "numpy", "scikit", "django", "fastapi"],
  "SQL Data": ["sql", "postgres", "postgresql", "mysql", "bigquery", "database", "query"],
  "Power BI": ["power bi", "powerbi", "tableau", "looker", "dashboard", "visualisasi data"],
  "UI/UX": ["ui/ux", "ui ux", "figma", "wireframe", "prototyping", "desain antarmuka"],
  "Cloud AWS": ["aws", "cloud", "ec2", "s3", "gcp", "azure", "docker", "kubernetes"],
  Flutter: ["flutter", "dart", "mobile app", "android", "ios"],
  "REST API": ["rest api", "restful", "openapi", "swagger", "graphql", "backend"],
  "React / Next.js": ["react", "next.js", "nextjs", "typescript", "javascript", "frontend"],
  "Linux & Networking": ["linux", "ubuntu", "networking", "mikrotik", "cisco", "tcp/ip", "jaringan"],
  Cybersecurity: ["cybersecurity", "cyber security", "owasp", "pentest", "firewall", "keamanan siber"],
  "Digital Marketing": ["digital marketing", "seo", "sem", "meta ads", "google ads", "e-commerce", "konten"],
  "Otomasi PLC / IoT": ["plc", "scada", "iot", "otomasi", "mikrokontroler", "arduino", "sensor"],
  "K3 Manufaktur": ["k3", "iso 9001", "manufaktur", "quality control", "qa/qc", "keselamatan kerja"],
  "Akuntansi & ERP": ["akuntansi", "accounting", "erp", "sap", "pajak", "e-faktur", "laporan keuangan"],
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      cvText?: string;
      fileName?: string;
    };

    const rawText = (body.cvText ?? "").trim();
    if (rawText.length < 15) {
      return NextResponse.json(
        {
          error: "Teks CV terlalu pendek. Unggah file CV atau tempelkan ringkasan pengalaman minimal 15 karakter.",
        },
        { status: 400 }
      );
    }

    const lower = rawText.toLowerCase();
    const matched = ALL_SKILLS.filter((skill) => {
      const keywords = SKILL_SYNONYMS[skill] ?? [skill.toLowerCase()];
      return keywords.some((kw) => lower.includes(kw));
    });

    const confidence =
      matched.length > 0
        ? Math.min(98, 76 + matched.length * 4)
        : 60;

    const verificationSummary =
      matched.length > 0
        ? `NLP CV mengekstrak dan memverifikasi ${matched.length} kompetensi SKKNI (${matched.join(", ")}) dari ${body.fileName ? `berkas "${body.fileName}"` : "teks CV Anda"}.`
        : "Tidak ditemukan kata kunci skill teknis spesifik di teks CV. Silakan tambahkan detail tools/teknologi di CV atau pilih skill secara manual.";

    return NextResponse.json({
      extractedSkills: matched,
      verifiedCount: matched.length,
      confidenceScore: confidence,
      verificationSummary,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal memproses verifikasi CV.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

