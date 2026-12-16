import { NextRequest, NextResponse } from "next/server";
import { ensureDbReady, pool } from "@/lib/db";
import { getSessionUserId } from "@/lib/auth";

export async function GET() {
  try {
    await ensureDbReady();
    const res = await pool.query<{
      id: string;
      title: string;
      company: string;
      kecamatan: string;
      sector: string;
      education: "SMA/SMK" | "D3" | "S1" | "D3/S1";
      salary_range: string;
      skkni_code: string;
      required_skills: string[];
      verified_partner: boolean;
      smart_partner_badge: boolean;
      open_seats: number;
    }>("SELECT * FROM jobs ORDER BY created_at DESC");

    return NextResponse.json({
      jobs: res.rows.map((r) => ({
        id: r.id,
        title: r.title,
        company: r.company,
        kecamatan: r.kecamatan,
        sector: r.sector,
        education: r.education,
        salaryRange: r.salary_range,
        skkniCode: r.skkni_code,
        requiredSkills: r.required_skills,
        verifiedPartner: r.verified_partner,
        smartPartnerBadge: r.smart_partner_badge,
        openSeats: r.open_seats,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal memuat daftar lowongan.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const userId = await getSessionUserId();
    const body = (await req.json()) as {
      id?: string;
      title: string;
      company: string;
      kecamatan: string;
      sector?: string;
      education: "SMA/SMK" | "D3" | "S1" | "D3/S1";
      salaryRange: string;
      skkniCode?: string;
      requiredSkills: string[];
      openSeats?: number;
    };

    if (!body.title?.trim() || !body.company?.trim() || !body.requiredSkills?.length) {
      return NextResponse.json(
        { error: "Data lowongan tidak lengkap." },
        { status: 400 }
      );
    }

    const id = body.id ?? `job-db-${Date.now()}`;
    await pool.query(
      `INSERT INTO jobs (
        id, title, company, kecamatan, sector, education, salary_range,
        skkni_code, required_skills, verified_partner, smart_partner_badge, open_seats, created_by
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,TRUE,TRUE,$10,$11)`,
      [
        id,
        body.title.trim(),
        body.company.trim(),
        body.kecamatan,
        body.sector ?? "Mitra Industri Terverifikasi",
        body.education,
        body.salaryRange.trim() || "Kompetitif",
        body.skkniCode ?? "SKKNI-SMG-2026",
        body.requiredSkills,
        body.openSeats ?? 5,
        userId,
      ]
    );

    return NextResponse.json({ ok: true, id });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal menyimpan lowongan ke database.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

