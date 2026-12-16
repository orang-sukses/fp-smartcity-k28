import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureDbReady, pool } from "@/lib/db";
import { SESSION_COOKIE_NAME, signSessionToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const body = (await req.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim().toLowerCase();
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const userRes = await pool.query<{
      id: number;
      name: string;
      email: string;
      password_hash: string;
      nik: string;
      education: "SMA/SMK" | "D3" | "S1";
      kecamatan: string;
      skills: string[];
      nik_verified: boolean;
      uu_pdp_consent: boolean;
      role: "talenta" | "mitra";
    }>(
      `SELECT id, name, email, password_hash, nik, education, kecamatan, skills, nik_verified, uu_pdp_consent, role
       FROM users WHERE email = $1`,
      [email]
    );

    const user = userRes.rows[0];
    if (!user) {
      return NextResponse.json(
        {
          error: "Akun belum terdaftar.",
          detail: `Email ${email} tidak ditemukan di database. Silakan klik tab "Daftar Baru" untuk membuat akun.`,
        },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return NextResponse.json(
        {
          error: "Password salah.",
          detail: "Kata sandi yang Anda masukkan tidak cocok dengan akun ini.",
        },
        { status: 401 }
      );
    }

    const token = signSessionToken(user.id);
    const res = NextResponse.json({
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
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error("[/api/auth/login] Error:", detail);
    return NextResponse.json(
      {
        error: "Gagal terhubung ke layanan autentikasi database.",
        detail,
      },
      { status: 500 }
    );
  }
}

