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
      courseId: string;
      courseTitle: string;
      skills: string[];
      updatedSkills: string[];
    };

    await pool.query(
      `INSERT INTO blk_enrollments (user_id, course_id, course_title, skills_added)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, course_id) DO NOTHING`,
      [userId, body.courseId, body.courseTitle, body.skills]
    );

    await pool.query("UPDATE users SET skills = $1 WHERE id = $2", [
      body.updatedSkills,
      userId,
    ]);

    await pool.query(
      `INSERT INTO notifications (user_id, title, detail, channel)
       VALUES ($1, $2, $3, $4)`,
      [
        userId,
        `Sertifikat Upskilling BLK: ${body.courseTitle}`,
        `Kompetensi baru (${body.skills.join(", ")}) ditambahkan ke Profil AI Anda`,
        "API BLK Disnaker",
      ]
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal menyimpan pelatihan BLK.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

