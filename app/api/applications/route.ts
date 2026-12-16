import { NextRequest, NextResponse } from "next/server";
import { ensureDbReady, pool } from "@/lib/db";
import { getSessionUserId } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ ok: true, guest: true });
    }

    const body = (await req.json()) as {
      jobId: string;
      jobTitle: string;
      company: string;
      score: number;
      nik?: string;
    };

    const cleanNik = (body.nik ?? "").replace(/\D/g, "").slice(0, 16);

    await pool.query(
      `INSERT INTO applications (user_id, job_id, match_score, nik)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, job_id) DO NOTHING`,
      [userId, body.jobId, body.score, cleanNik]
    );

    await pool.query(
      `INSERT INTO notifications (user_id, title, detail, channel)
       VALUES ($1, $2, $3, $4)`,
      [
        userId,
        `Lamaran Terkirim: ${body.jobTitle}`,
        `${body.company} (Match Score ${body.score}%) • Tersimpan di database & menunggu jadwal HRD`,
        "WhatsApp & Email",
      ]
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal menyimpan lamaran.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

