"use client";

import Image from "next/image";
import Link from "next/link";
import { SMART_CITY_PILLARS, TPT_TREND } from "@/lib/stalent-data";
import { BadgeCheck, Plus } from "lucide-react";

const STORY_PARTNERS = [
  { id: "all", name: "Semua", logoSrc: "/images/logo-stalent-sq.png", verified: false },
  { id: "kiw", name: "PT KIW", logoSrc: "/images/partners/kiw.jpg", verified: true },
  { id: "blk", name: "BLK Disnaker", logoSrc: "/images/partners/semarang.png", verified: true },
  { id: "bankjateng", name: "Bank Jateng", logoSrc: "/images/partners/bankjateng.png", verified: true },
  { id: "undip", name: "BKK UNDIP", logoSrc: "/images/partners/undip.png", verified: true },
  { id: "diskominfo", name: "Diskominfo", logoSrc: "/images/partners/semarang.png", verified: true },
  { id: "kadin", name: "KADIN UMKM", logoSrc: "/images/partners/kadin.png", verified: true },
];

const PLATFORM_MODULES = [
  {
    href: "/talenta",
    code: "01",
    title: "Portal Talenta & AI Matching",
    desc: "Cosine Similarity real-time, preset NLP CV, lamar instan 1-klik, dan rekomendasi BLK Disnaker.",
    cta: "Buka Portal",
    iconSrc: "/images/icon-ai-matching.png",
    iconAlt: "Ikon AI Job Matching dan NLP CV",
  },
  {
    href: "/gis",
    code: "02",
    title: "Analytics & GIS 16 Kecamatan",
    desc: "Sebaran pencari kerja, lowongan terverifikasi, skill gap industri, dan Tracer Study 3-6 bulan.",
    cta: "Buka Peta GIS",
    iconSrc: "/images/icon-gis-map.png",
    iconAlt: "Ikon Peta GIS 16 Kecamatan",
  },
  {
    href: "/feed",
    code: "03",
    title: "Feed Industri & Sesi Live BLK",
    desc: "Pembaruan lowongan SKKNI, jadwal webinar BLK Disnaker, dan update mitra terverifikasi.",
    cta: "Buka Feed",
    iconSrc: "/images/icon-mitra-blk.png",
    iconAlt: "Ikon Feed Industri dan Sesi Live BLK",
  },
  {
    href: "/arsitektur",
    code: "04",
    title: "Arsitektur Cloud & Metodologi",
    desc: "Arsitektur 4 lapis Managed Public Cloud Jakarta, alur kerja AI, serta matriks APKL, USG, dan AHP.",
    cta: "Lihat Cloud",
    iconSrc: "/images/icon-cloud-security.png",
    iconAlt: "Ikon Arsitektur Cloud dan Keamanan UU PDP",
  },
];

export function OverviewSection() {
  return (
    <div id="ringkasan-platform" className="w-full">
      {/* FULL VIEW 2: Mitra Terverifikasi (link ke /feed) & Akses Cepat Modul */}
      <section className="flex min-h-[100svh] w-full flex-col justify-center border-t border-[#DCE8F3] bg-white py-20">
        <div className="mx-auto w-full max-w-[1280px] space-y-10 px-6 sm:px-8">
          <div className="rounded-2xl border border-[#DCE8F3] bg-[#F8FBFF] p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#0F172A]">
                Mitra &amp; Lembaga Terverifikasi Semarang
              </h2>
              <Link
                href="/feed"
                className="text-xs font-semibold text-[#0A74B8] hover:underline"
              >
                Buka Feed Lowongan &amp; Sesi Live →
              </Link>
            </div>
            <div className="flex items-center gap-4 overflow-x-auto pb-1">
              <Link
                href="/talenta"
                className="group flex shrink-0 flex-col items-center gap-1.5 rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
              >
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#0A74B8] bg-[#E6F3FC] text-[#0A74B8] transition-colors group-hover:bg-[#0A74B8] group-hover:text-white">
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-[#0F172A]">
                  Profil AI
                </span>
              </Link>

              {STORY_PARTNERS.map((partner) => (
                <Link
                  key={partner.id}
                  href={
                    partner.id === "all"
                      ? "/feed"
                      : `/feed?partner=${partner.id}`
                  }
                  className="group flex shrink-0 flex-col items-center gap-1.5 rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                >
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white p-1 ring-2 ring-[#CBE4F7] transition-all group-hover:ring-[#0A74B8]">
                    <Image
                      src={partner.logoSrc}
                      alt={`Logo ${partner.name}`}
                      width={48}
                      height={48}
                      className="h-full w-full rounded-full object-contain"
                    />
                    {partner.verified && (
                      <BadgeCheck
                        className="absolute -right-0.5 -bottom-0.5 h-4.5 w-4.5 fill-[#0A74B8] text-white"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="max-w-[72px] truncate text-xs font-medium text-slate-700 group-hover:text-[#0A74B8]">
                    {partner.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  Akses Cepat 4 Modul Platform
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Pilih halaman sesuai peran Anda di ekosistem Smart Economy Kota Semarang.
                </p>
              </div>
              <Link
                href="/mitra"
                className="text-xs font-semibold text-[#0A74B8] hover:underline"
              >
                Portal Mitra &amp; BKK →
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PLATFORM_MODULES.map((mod) => (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className="surface-card group flex min-h-[260px] flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#0A74B8]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Image
                        src={mod.iconSrc}
                        alt={mod.iconAlt}
                        width={80}
                        height={80}
                        className="animate-float-slow h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {mod.code}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0F172A] group-hover:text-[#0A74B8]">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.6] text-slate-600">
                      {mod.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#0A74B8]">
                    {mod.cta}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FULL VIEW 3: Executive Impact & TPT Trend */}
      <section className="flex min-h-[100svh] w-full flex-col justify-center border-t border-[#DCE8F3] bg-[#F4F8FC] py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="surface-card rounded-2xl p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
                    Tren Historis TPT (2020-2025)
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Pertumbuhan ekonomi 6,49% belum menyerap lulusan secara linear
                  </p>
                </div>
                <Image
                  src="/images/icon-gis-map.png"
                  alt="Ikon Tren TPT Semarang"
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 object-contain"
                />
              </div>

              <div className="mt-5 space-y-3">
                {TPT_TREND.map((row) => (
                  <div key={row.year} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#0F172A]">
                        {row.year}{" "}
                        <span className="font-sans font-normal text-slate-500">
                          ({row.note})
                        </span>
                      </span>
                      <span className="font-mono font-bold tabular-nums text-[#0F172A]">
                        {row.tpt.toFixed(2).replace(".", ",")}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEF3F8]">
                      <div
                        className={`h-full rounded-full ${
                          row.year === "2025" ? "bg-[#EF4444]" : "bg-[#0A74B8]"
                        }`}
                        style={{ width: `${(row.tpt / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#EEF3F8] pt-5">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Target TPT 2026
                  </p>
                  <p className="mt-0.5 text-xl font-bold tabular-nums text-[#0A74B8]">
                    4,80%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Waktu Rekrutmen
                  </p>
                  <p className="mt-0.5 text-xl font-bold tabular-nums text-[#0F172A]">
                    -30%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Serapan Terdidik
                  </p>
                  <p className="mt-0.5 text-xl font-bold tabular-nums text-[#0F172A]">
                    +18%
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
                    Pilar Smart City
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Kontribusi S-Talent AI pada RPJMD Kota Semarang
                  </p>
                </div>
                <span className="rounded-md bg-[#E6F3FC] px-2.5 py-1 text-xs font-bold text-[#0A74B8]">
                  Smart Economy
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {SMART_CITY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.pilar}
                    className={`rounded-xl border p-4 ${
                      pillar.active
                        ? "border-[#BAE0FD] bg-[#F0F8FF]"
                        : "border-[#EEF3F8] bg-[#F8FBFF]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F172A]">
                        {pillar.pilar}
                      </span>
                      <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-[#0A74B8]">
                        {pillar.relevance}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-[1.6] text-slate-600">
                      {pillar.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
