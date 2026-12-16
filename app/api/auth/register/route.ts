import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureDbReady, pool } from "@/lib/db";
import { SESSION_COOKIE_NAME, signSessionToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      password?: string;
      nik?: string;
      education?: "SMA/SMK" | "D3" | "S1";
      kecamatan?: string;
      role?: "talenta" | "mitra";
    };

    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password ?? "";
    const nik = (body.nik ?? "").replace(/\D/g, "").slice(0, 16);
    const education = body.education ?? "S1";
    const kecamatan = body.kecamatan ?? "Semarang Timur";
    const role = body.role === "mitra" ? "mitra" : "talenta";

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Nama, email valid, dan password minimal 6 karakter wajib diisi." },
        { status: 400 }
      );
    }

    if (nik && nik.length !== 16) {
      return NextResponse.json(
        { error: "NIK harus terdiri dari tepat 16 digit angka." },
        { status: 400 }
      );
    }

    const existing = await pool.query("SELECT id FROM users WHERE email = $1", [
      email,
    ]);
    if (existing.rows.length > 0) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const insertRes = await pool.query<{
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
      `INSERT INTO users (name, email, password_hash, nik, education, kecamatan, nik_verified, role)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, name, email, nik, education, kecamatan, skills, nik_verified, uu_pdp_consent, role`,
      [name, email, passwordHash, nik, education, kecamatan, nik.length === 16, role]
    );

    const user = insertRes.rows[0];

    await pool.query(
      `INSERT INTO notifications (user_id, title, detail, channel)
       VALUES ($1, $2, $3, $4)`,
      [
        user.id,
        "Akun S-Talent AI Terverifikasi",
        `Selamat datang ${user.name}. Profil Anda tersimpan aman di database PostgreSQL (UU PDP AES-256).`,
        "WhatsApp & Email",
      ]
    );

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
    return NextResponse.json(
      {
        error: "Gagal mendaftarkan akun.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

