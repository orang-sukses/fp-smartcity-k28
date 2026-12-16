import { NextRequest, NextResponse } from "next/server";
import { ensureDbReady, pool } from "@/lib/db";
import { getSessionUserId } from "@/lib/auth";

export async function PATCH(req: NextRequest) {
  try {
    await ensureDbReady();
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ ok: true, guest: true });
    }

    const body = (await req.json()) as {
      name?: string;
      nik?: string;
      education?: "SMA/SMK" | "D3" | "S1";
      kecamatan?: string;
      skills?: string[];
      nikVerified?: boolean;
      uuPdpConsent?: boolean;
    };

    const cleanNik =
      typeof body.nik === "string"
        ? body.nik.replace(/\D/g, "").slice(0, 16)
        : null;

    await pool.query(
      `UPDATE users SET
        name = COALESCE($1, name),
        nik = COALESCE($2, nik),
        education = COALESCE($3, education),
        kecamatan = COALESCE($4, kecamatan),
        skills = COALESCE($5, skills),
        nik_verified = COALESCE($6, nik_verified),
        uu_pdp_consent = COALESCE($7, uu_pdp_consent)
       WHERE id = $8`,
      [
        body.name ?? null,
        cleanNik,
        body.education ?? null,
        body.kecamatan ?? null,
        body.skills ?? null,
        typeof body.nikVerified === "boolean" ? body.nikVerified : null,
        typeof body.uuPdpConsent === "boolean" ? body.uuPdpConsent : null,
        userId,
      ]
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal memperbarui profil.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

