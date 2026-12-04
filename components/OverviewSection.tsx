import Link from "next/link";
import {
  MACRO_STATS,
  SMART_CITY_PILLARS,
  TPT_TREND,
} from "@/lib/stalent-data";
import {
  ArrowRight,
  Building2,
  Layers,
  Map,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const PLATFORM_MODULES = [
  {
    href: "/talenta",
    code: "01",
    title: "Portal Talenta & AI Matching",
    desc: "Uji Cosine Similarity real-time, pilih preset NLP CV, lamar instan 1-klik, dan tutup skill gap lewat BLK Disnaker.",
    cta: "Buka Portal Talenta",
    icon: Sparkles,
    accent: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  {
    href: "/gis",
    code: "02",
    title: "Dashboard Analytics & GIS 16 Kec.",
    desc: "Inspeksi sebaran pencari kerja, lowongan terverifikasi, skill gap industri, dan laporan Tracer Study 3–6 bulan.",
    cta: "Eksplorasi Peta GIS",
    icon: Map,
    accent: "bg-slate-100 text-[#0f172a] ring-slate-200",
  },
  {
    href: "/mitra",
    code: "03",
    title: "Portal Mitra Industri & BKK",
    desc: "Unggah lowongan kerja terverifikasi SKKNI, sertifikasi Smart Partner Pemkot, dan roadmap implementasi 12 bulan.",
    cta: "Masuk Portal Mitra",
    icon: Building2,
    accent: "bg-amber-50 text-amber-800 ring-amber-200",
  },
  {
    href: "/arsitektur",
    code: "04",
    title: "Arsitektur Cloud & Metodologi",
    desc: "Tinjau arsitektur 4 lapis Managed Public Cloud Jakarta, alur kerja AI End-to-End, serta matriks APKL–USG–AHP.",
    cta: "Lihat Arsitektur",
    icon: Layers,
    accent: "bg-slate-100 text-[#0f172a] ring-slate-200",
  },
];

export function OverviewSection() {
  return (
    <div id="ringkasan-platform" className="scroll-mt-24 space-y-16">
      {/* Platform Module Gateway Cards */}
      <section>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
              Ekosistem Terintegrasi • 4 Modul Utama
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#0f172a] sm:text-4xl">
              Jelajahi Halaman Platform S-Talent AI
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-600">
            Setiap modul dirancang khusus untuk peran berbeda: pencari kerja terdidik,
            eksekutif Disnaker &amp; Pemkot, mitra industri/BKK, hingga tim teknis cloud.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${mod.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      {mod.code}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal leading-snug text-[#0f172a]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.65] text-slate-600">
                    {mod.desc}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f172a] transition-colors group-hover:text-emerald-700">
                  <span>{mod.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Editorial Intro + Clean 4-Metric Strip */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-9">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
              Latar Belakang • Pilar Smart Economy Kota Semarang
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-[0.98] tracking-[-1.2px] text-[#0f172a] sm:text-5xl">
              Menjembatani Paradoks SDM Semarang dengan{" "}
              <em className="italic">Presisi AI</em>
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] font-normal leading-[1.65] text-slate-600">
              Kota Semarang mencatat IPM{" "}
              <span className="font-semibold text-[#0f172a]">85,80</span> (Sangat
              Tinggi), namun Tingkat Pengangguran Terbuka masih berada di angka{" "}
              <span className="font-semibold text-[#0f172a]">5,65%</span>{" "}
              (±56.228–62.278 jiwa) akibat ketidaksesuaian kompetensi. S-Talent AI
              menyatukan pencocokan kerja Cosine Similarity, pelatihan BLK, dan
              peta spasial 16 kecamatan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/talenta"
              className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-[14px] font-medium text-white shadow-xs transition-all duration-200 hover:bg-slate-800 active:scale-[0.98]"
            >
              <span>Simulasi AI Job Matching</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/arsitektur"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-[14px] font-medium text-[#0f172a] transition-all duration-200 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98]"
            >
              <span>Pelajari Arsitektur</span>
            </Link>
          </div>
        </div>

        {/* 4 Editorial Metrics */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              IPM Kota Semarang (2025)
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-700">
              +11,03 poin di atas Jateng (74,77)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">
              Tingkat Pengangguran Terbuka
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
            </p>
            <p className="mt-1 text-xs text-slate-600">
              56.228 – 62.278 jiwa angkatan kerja
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">
              Kapasitas &amp; Beban Puncak
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              100.000
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Respon &lt; 2 detik @ 1.000 concurrent
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">
              Ketersediaan &amp; Keamanan
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              99,5%
            </p>
            <p className="mt-1 text-xs text-slate-600">
              AES-256 • UU PDP No. 27/2022
            </p>
          </div>
        </div>
      </section>

      {/* Macro Paradox: TPT Trend + Smart City Pillars */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Tren Historis TPT (2020–2025)
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Pertumbuhan ekonomi 6,49% belum menyerap lulusan secara linear
              </p>
            </div>
            <TrendingUp className="h-5 w-5 text-[#0f172a]" />
          </div>

          <div className="mt-6 space-y-3.5">
            {TPT_TREND.map((row) => (
              <div key={row.year} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-[#0f172a]">
                    {row.year}{" "}
                    <span className="font-sans font-normal text-slate-500">
                      — {row.note}
                    </span>
                  </span>
                  <span className="font-mono font-semibold text-[#0f172a]">
                    {row.tpt.toFixed(2).replace(".", ",")}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      row.year === "2025"
                        ? "bg-emerald-600"
                        : row.year === "2021"
                        ? "bg-amber-500"
                        : "bg-slate-300"
                    }`}
                    style={{ width: `${Math.min(100, (row.tpt / 10) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 text-center">
            <div>
              <p className="text-[11px] text-slate-500">UHH</p>
              <p className="font-mono text-sm font-semibold text-[#0f172a]">
                78,72 th
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">RLS</p>
              <p className="font-mono text-sm font-semibold text-[#0f172a]">
                11,11 th
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">HLS</p>
              <p className="font-mono text-sm font-semibold text-[#0f172a]">
                15,58 th
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Sinergi Pilar Kota Cerdas Indonesia
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Berakar pada Smart Economy dengan dukungan Smart Governance, Smart Society, dan Smart Branding
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {SMART_CITY_PILLARS.map((item) => (
              <div
                key={item.pilar}
                className={`rounded-xl border p-4 transition-colors ${
                  item.status === "Pilar Utama"
                    ? "border-emerald-200 bg-emerald-50/40"
                    : "border-slate-200 bg-slate-50/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-normal text-[#0f172a]">
                    {item.pilar}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      item.status === "Pilar Utama"
                        ? "bg-[#0f172a] text-white"
                        : "bg-white text-slate-600 ring-1 ring-slate-200"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-[1.65] text-slate-600">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
