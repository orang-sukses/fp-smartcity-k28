"use client";

import { useState } from "react";
import {
  ALL_SKILLS,
  JobListing,
  KECAMATAN_LIST,
} from "@/lib/stalent-data";
import {
  Award,
  Building2,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  PlusCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface PartnerPortalSectionProps {
  jobs: JobListing[];
  onAddJob: (job: JobListing) => void;
  onGoToTalent: () => void;
}

export function PartnerPortalSection({
  jobs,
  onAddJob,
  onGoToTalent,
}: PartnerPortalSectionProps) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [kecamatan, setKecamatan] = useState("Tugu");
  const [education, setEducation] = useState<"SMA/SMK" | "D3" | "S1" | "D3/S1">("D3/S1");
  const [salaryRange, setSalaryRange] = useState("Rp6,0 jt");
  const [requiredSkills, setRequiredSkills] = useState<string[]>([
    "Python",
    "SQL Data",
  ]);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    setRequiredSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !company.trim() || requiredSkills.length === 0) return;

    const newJob: JobListing = {
      id: `job-custom-${Date.now()}`,
      title: title.trim(),
      company: company.trim(),
      kecamatan,
      sector: "Mitra Industri Terverifikasi",
      education,
      salaryRange: salaryRange.trim() || "Kompetitif",
      skkniCode: "SKKNI-SMG-2026",
      requiredSkills,
      verifiedPartner: true,
      smartPartnerBadge: true,
      openSeats: 5,
    };

    onAddJob(newJob);
    setSubmittedMsg(
      `Lowongan "${newJob.title}" di ${newJob.company} berhasil dipublikasikan dan langsung terindeks oleh AI Job-Matching Engine.`
    );
    setTitle("");
    setCompany("");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-3 py-1 text-xs font-medium text-white">
              <Building2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Portal Industri (KADIN/Apindo), UMKM &amp; BKK Kampus</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0f172a] sm:text-4xl">
              Unggah Lowongan Terverifikasi SKKNI &amp; Sinergi Link-and-Match
            </h1>
            <p className="mt-1.5 text-sm leading-[1.625] text-[hsl(215,25%,32%)]">
              Perusahaan mitra memperoleh{" "}
              <span className="font-medium text-[#0f172a]">
                Talent Ranking Otomatis
              </span>{" "}
              berbasis AI serta insentif sertifikasi{" "}
              <span className="font-medium text-[#0f172a]">
                Smart Partner Pemkot Semarang
              </span>
              .
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
            <p className="font-medium text-[hsl(215,25%,32%)]">
              Target Mitra Tahun Ke-1
            </p>
            <p className="font-serif text-2xl font-normal text-[#0f172a]">
              300+ Industri &amp; UMKM
            </p>
          </div>
        </div>
      </div>

      {/* Form + Talent Ranking & Smart Partner */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-serif text-2xl font-normal text-[#0f172a]">
              Unggah Lowongan Kerja Terverifikasi
            </h2>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-[#0f172a]">
              Taksonomi SKKNI
            </span>
          </div>

          {submittedMsg && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-950">
              <p className="font-medium">{submittedMsg}</p>
              <button
                type="button"
                onClick={onGoToTalent}
                className="mt-2 inline-flex items-center gap-1 font-semibold text-emerald-800 underline hover:text-emerald-950"
              >
                Lihat hasil Match Score di Portal Talenta &amp; AI →
              </button>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                Nama Posisi / Jabatan
              </label>
              <input
                type="text"
                required
                placeholder="cth. Cloud Infrastructure Engineer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                Nama Perusahaan / UMKM
              </label>
              <input
                type="text"
                required
                placeholder="cth. PT Semarang Tech Sejahtera"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                Lokasi Kecamatan
              </label>
              <select
                value={kecamatan}
                onChange={(e) => setKecamatan(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              >
                {KECAMATAN_LIST.map((k) => (
                  <option key={k.id} value={k.name}>
                    {k.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                Minimal Pendidikan
              </label>
              <select
                value={education}
                onChange={(e) =>
                  setEducation(
                    e.target.value as "SMA/SMK" | "D3" | "S1" | "D3/S1"
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              >
                <option value="SMA/SMK">SMA / SMK</option>
                <option value="D3">Diploma (D3)</option>
                <option value="S1">Sarjana (S1)</option>
                <option value="D3/S1">D3 / S1</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                Estimasi Gaji
              </label>
              <input
                type="text"
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium text-[#0f172a]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[hsl(215,25%,32%)]">
              Kualifikasi Skill SKKNI ({requiredSkills.length} dipilih)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_SKILLS.map((skill) => {
                const active = requiredSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#0f172a] text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-[14px] font-medium text-white shadow-xs transition-all duration-200 hover:bg-slate-800 active:scale-[0.99]"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Publikasikan Lowongan Terverifikasi</span>
          </button>
        </form>

        <div className="space-y-5 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-[#0f172a]">
              <Award className="h-5 w-5" />
              <h2 className="font-serif text-2xl font-normal">
                Insentif Sertifikasi Smart Partner &amp; Talent Ranking
              </h2>
            </div>
            <p className="mt-2 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
              Untuk memitigasi risiko pasifnya industri swasta dalam memperbarui
              lowongan, Pemkot Semarang memberikan sertifikasi{" "}
              <span className="font-medium text-[#0f172a]">Smart Partner</span>,
              kemudahan fasilitasi perizinan usaha, serta akses langsung ke daftar
              kandidat berperingkat tertinggi (AI Talent Ranking) bebas lowongan fiktif.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-[hsl(215,25%,32%)]">Lowongan Aktif Saat Ini</p>
                <p className="mt-1 font-serif text-2xl font-normal text-[#0f172a]">
                  {jobs.length} Posisi
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-[hsl(215,25%,32%)]">Integrasi BKK Kampus</p>
                <p className="mt-1 font-mono text-xs font-semibold text-[#0f172a]">
                  UNDIP • UNNES • UDINUS • Polines
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-[#0f172a]">
              <GraduationCap className="h-5 w-5" />
              <h2 className="font-serif text-2xl font-normal">
                Kemitraan Perguruan Tinggi &amp; BKK SMK
              </h2>
            </div>
            <ul className="mt-3 space-y-2.5 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>
                  Akses dashboard tren permintaan kompetensi (hard skills &amp; soft
                  skills) industri Semarang untuk pembaruan kurikulum link-and-match.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>
                  Integrasi katalog jadwal pelatihan vokasi BLK Disnaker dan BKK
                  perguruan tinggi dalam satu ekosistem upskilling terpadu.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>
                  Otomatisasi Tracer Study alumni terenkripsi sesuai regulasi UU PDP
                  No. 27 Tahun 2022.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 12-Month Implementation Roadmap */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
              Roadmap Implementasi 12 Bulan S-Talent AI
            </h2>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              Tiga fase terstruktur mulai dari pengembangan cloud hingga Go-Live di Semarang Smart Job Fair
            </p>
          </div>
          <CalendarClock className="h-5 w-5 text-[#0f172a]" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0f172a] px-3 py-0.5 text-[11px] font-medium text-white">
              Fase 1 • Bulan 1–4
            </span>
            <h3 className="mt-3 font-serif text-xl font-normal text-[#0f172a]">
              Pengembangan &amp; Integrasi Sistem
            </h3>
            <p className="mt-1.5 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
              Validasi data Disnaker/MoU KADIN &amp; Kampus, desain arsitektur 4
              lapis, setup Managed Public Cloud Jakarta + Cloudflare WAF,
              pengembangan AI Matching Engine &amp; integrasi API Dukcapil.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0f172a] px-3 py-0.5 text-[11px] font-medium text-white">
              Fase 2 • Bulan 5–7
            </span>
            <h3 className="mt-3 font-serif text-xl font-normal text-[#0f172a]">
              Uji Coba, ToT &amp; Go-Live
            </h3>
            <p className="mt-1.5 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
              Load testing 1.000 concurrent users (&lt; 2 detik), penetration testing
              UU PDP, uji guna SUS (&gt; 75) pada 30 pencari kerja di 3 kecamatan
              prioritas, Training of Trainers Disnaker, &amp; peluncuran resmi di
              Semarang Smart Job Fair.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0f172a] px-3 py-0.5 text-[11px] font-medium text-white">
              Fase 3 • Bulan 8–12
            </span>
            <h3 className="mt-3 font-serif text-xl font-normal text-[#0f172a]">
              Evaluasi, Retraining &amp; Ekspansi
            </h3>
            <p className="mt-1.5 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
              Monitoring uptime 99,5% 24/7, retraining model AI berdasarkan umpan
              balik HRD, Tracer Study gelombang I (3 bulan), dan persiapan ekspansi
              ekosistem ke Semarang Raya (Kedungsepur).
            </p>
          </div>
        </div>
      </div>

      {/* Long-term Vision Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#0f172a]" />
          <div>
            <h3 className="font-serif text-xl font-normal text-[#0f172a]">
              Visi Jangka Panjang: Semarang Raya (Kedungsepur) &amp; Predictive Workforce
            </h3>
            <p className="mt-1 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
              Integrasi Disnakertrans Jateng, AI Career Coach &amp; Mock Interview,
              mikro-kredensial blockchain, serta inkubasi kewirausahaan digital (job-creator hub).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
