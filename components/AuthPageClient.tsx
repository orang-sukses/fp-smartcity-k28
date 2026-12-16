"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KECAMATAN_LIST } from "@/lib/stalent-data";
import { useSTalent } from "./STalentProvider";
import { STalentLogo } from "./STalentLogo";
import { Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck, User } from "lucide-react";

export function AuthPageClient() {
  const router = useRouter();
  const { refreshAuth, authUser, logout } = useSTalent();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [nik, setNik] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [education, setEducation] = useState<"SMA/SMK" | "D3" | "S1">("S1");
  const [kecamatan, setKecamatan] = useState("Semarang Timur");
  const [role, setRole] = useState<"talenta" | "mitra">("talenta");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const endpoint =
        mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { name, nik, email, password, education, kecamatan, role };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.detail
          ? `${data.error ?? "Autentikasi gagal."} (${data.detail})`
          : (data.error ?? "Autentikasi gagal.");
        setError(msg);
        setLoading(false);
        return;
      }

      await refreshAuth();
      router.push(role === "mitra" && mode === "register" ? "/mitra" : "/talenta");
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      setError(`Tidak dapat terhubung ke server backend/database (${detail}).`);
    } finally {
      setLoading(false);
    }
  };

  if (authUser) {
    return (
      <main className="flex min-h-[100svh] w-full flex-1 flex-col items-center justify-center bg-gradient-to-b from-[#E6F3FC] via-[#F0F7FD] to-[#F4F8FC] px-6 pt-24 pb-12">
        <div className="surface-card w-full max-w-[520px] rounded-2xl p-7 text-center">
          <div className="mb-4 flex justify-center">
            <STalentLogo size="lg" showWordmark={false} />
          </div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Sudah Masuk sebagai {authUser.name}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            {authUser.email} • Kec. {authUser.kecamatan} ({authUser.education})
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/talenta")}
              className="min-h-[44px] rounded-full bg-[#0A74B8] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#085f99]"
            >
              Buka Portal Talenta
            </button>
            <button
              type="button"
              onClick={async () => {
                await logout();
              }}
              className="min-h-[44px] rounded-full border border-[#DCE8F3] bg-white px-6 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Keluar Akun
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[100svh] w-full flex-1 flex-col items-center justify-center bg-gradient-to-b from-[#E6F3FC] via-[#F0F7FD] to-[#F4F8FC] px-6 pt-24 pb-12">
      <div className="surface-card w-full max-w-[520px] rounded-2xl p-6 sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <STalentLogo size="md" />
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A]">
            {mode === "login"
              ? "Masuk ke Akun S-Talent AI"
              : "Daftar Akun Baru"}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Terhubung langsung dengan database PostgreSQL NeonDB (UU PDP AES-256)
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mb-6 grid grid-cols-2 rounded-full border border-[#DCE8F3] bg-[#F4F8FC] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`min-h-[40px] rounded-full text-xs font-semibold transition-colors ${
              mode === "login"
                ? "bg-[#0A74B8] text-white"
                : "text-slate-600 hover:text-[#0A74B8]"
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`min-h-[40px] rounded-full text-xs font-semibold transition-colors ${
              mode === "register"
                ? "bg-[#0A74B8] text-white"
                : "text-slate-600 hover:text-[#0A74B8]"
            }`}
          >
            Daftar Baru
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Nama Lengkap &amp; Gelar
                </label>
                <div className="relative mt-1">
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="cth. Rina Kusuma, S.Kom"
                    className="w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] py-2.5 pr-3 pl-10 text-sm text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-nik"
                  className="block text-xs font-semibold text-slate-700"
                >
                  NIK (16 Digit KTP Dukcapil)
                </label>
                <input
                  id="auth-nik"
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  required
                  value={nik}
                  onChange={(e) =>
                    setNik(e.target.value.replace(/\D/g, "").slice(0, 16))
                  }
                  placeholder="cth. 3374011508020001"
                  className="mt-1 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3.5 py-2.5 font-mono text-sm text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="auth-role"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Peran Akun
                  </label>
                  <select
                    id="auth-role"
                    value={role}
                    onChange={(e) =>
                      setRole(e.target.value as "talenta" | "mitra")
                    }
                    className="mt-1 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-2.5 text-xs font-semibold text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                  >
                    <option value="talenta">Pencari Kerja (Talenta)</option>
                    <option value="mitra">Mitra Industri / BKK</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="auth-edu"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Jenjang
                  </label>
                  <select
                    id="auth-edu"
                    value={education}
                    onChange={(e) =>
                      setEducation(e.target.value as "SMA/SMK" | "D3" | "S1")
                    }
                    className="mt-1 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-2.5 text-xs font-semibold text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                  >
                    <option value="SMA/SMK">SMA / SMK</option>
                    <option value="D3">Diploma (D3)</option>
                    <option value="S1">Sarjana (S1)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-kec"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Domisili Kecamatan
                </label>
                <select
                  id="auth-kec"
                  value={kecamatan}
                  onChange={(e) => setKecamatan(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-2.5 text-xs font-semibold text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                >
                  {KECAMATAN_LIST.map((k) => (
                    <option key={k.id} value={k.name}>
                      {k.name}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-semibold text-slate-700"
            >
              Email
            </label>
            <div className="relative mt-1">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] py-2.5 pr-3 pl-10 text-sm text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-semibold text-slate-700"
            >
              Password
            </label>
            <div className="relative mt-1">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] py-2.5 pr-11 pl-10 text-sm text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Tampilkan password"
                }
                className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-[#E6F3FC] hover:text-[#0A74B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0A74B8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#085f99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] focus-visible:ring-offset-2 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Memproses...</span>
              </>
            ) : (
              <span>{mode === "login" ? "Masuk Sekarang" : "Buat Akun"}</span>
            )}
          </button>
        </form>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-[#0A74B8]" aria-hidden="true" />
          <span>Password di-hash aman dengan bcrypt • Sesi cookie HTTP-Only</span>
        </p>
      </div>
    </main>
  );
}

