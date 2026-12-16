import { NextResponse } from "next/server";
import { ensureDbReady, pool } from "@/lib/db";
import { getSessionUserId } from "@/lib/auth";

export async function GET() {
  try {
    await ensureDbReady();
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ user: null });
    }

    const userRes = await pool.query<{
      id: number;
      name: string;
      email: string;
      nik: string;
      education: "SMA/SMK" | "D3" | "S1";
      kecamatan: string;
      skills: string[];
      nik_verified: boolean;
      uu_pdp_consent: boolean;
      role: "talenta" | "mitra";
    }>(
      `SELECT id, name, email, nik, education, kecamatan, skills, nik_verified, uu_pdp_consent, role
       FROM users WHERE id = $1`,
      [userId]
    );

    const user = userRes.rows[0];
    if (!user) {
      return NextResponse.json({ user: null });
    }

    const [appsRes, blkRes, notifRes] = await Promise.all([
      pool.query<{ job_id: string }>(
        "SELECT job_id FROM applications WHERE user_id = $1",
        [userId]
      ),
      pool.query<{ course_id: string }>(
        "SELECT course_id FROM blk_enrollments WHERE user_id = $1",
        [userId]
      ),
      pool.query<{
        id: number;
        title: string;
        detail: string;
        channel: string;
        created_at: Date;
      }>(
        `SELECT id, title, detail, channel, created_at
         FROM notifications WHERE user_id = $1
         ORDER BY created_at DESC LIMIT 20`,
        [userId]
      ),
    ]);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        nik: user.nik,
        education: user.education,
        kecamatan: user.kecamatan,
        skills: user.skills,
        nikVerified: user.nik_verified,
        uuPdpConsent: user.uu_pdp_consent,
        role: user.role,
      },
      appliedJobIds: appsRes.rows.map((r) => r.job_id),
      completedBlkIds: blkRes.rows.map((r) => r.course_id),
      notifications: notifRes.rows.map((n) => ({
        id: `db-notif-${n.id}`,
        title: n.title,
        detail: n.detail,
        channel: n.channel,
        time: new Date(n.created_at).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }),
      })),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal memuat sesi pengguna.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

