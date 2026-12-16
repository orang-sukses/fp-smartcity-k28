"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Briefcase,
  Map,
} from "lucide-react";

const HERO_METRICS = [
  {
    label: "IPM Kota Semarang (BPS 2025)",
    value: "85,80",
    sub: "Kategori Sangat Tinggi",
    imageSrc: "/images/icon-ai-matching.png",
  },
  {
    label: "Tingkat Pengangguran Terbuka",
    value: "5,65%",
    sub: "56.228+ angkatan kerja (PPID)",
    imageSrc: "/images/icon-mitra-blk.png",
  },
  {
    label: "Cakupan Spasial GIS",
    value: "16 Kec.",
    sub: "Klaster Industri & Kampus",
    imageSrc: "/images/icon-gis-map.png",
  },
  {
    label: "Target Keamanan & SLA",
    value: "< 2 dtk",
    sub: "AES-256 • SLA 99,5%",
    imageSrc: "/images/icon-cloud-security.png",
  },
];

export function EditorialHero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#D5ECFE] via-[#EBF6FE] to-[#F4F8FC] pt-24 pb-10 sm:pt-28 sm:pb-12">
      {/* Static Scattered Transparent 3D Icons (Extra Large) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1280px] lg:block"
      >
        <div className="animate-float-slow absolute top-20 left-4 -rotate-12 opacity-95 xl:left-6">
          <Image
            src="/images/icon-ai-matching.png"
            alt=""
            width={176}
            height={176}
            className="h-36 w-36 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.22)] xl:h-44 xl:w-44"
          />
        </div>
        <div className="animate-float-delayed absolute top-24 right-4 rotate-12 opacity-95 xl:right-6">
          <Image
            src="/images/icon-gis-map.png"
            alt=""
            width={176}
            height={176}
            className="h-36 w-36 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.22)] xl:h-44 xl:w-44"
          />
        </div>
        <div className="animate-float-delayed absolute bottom-28 left-8 rotate-6 opacity-90 xl:left-12">
          <Image
            src="/images/icon-mitra-blk.png"
            alt=""
            width={168}
            height={168}
            className="h-34 w-34 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.2)] xl:h-42 xl:w-42"
          />
        </div>
        <div className="animate-float-slow absolute right-8 bottom-32 -rotate-6 opacity-90 xl:right-12">
          <Image
            src="/images/icon-cloud-security.png"
            alt=""
            width={168}
            height={168}
            className="h-34 w-34 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.22)] xl:h-42 xl:w-42"
          />
        </div>
      </div>

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center px-6 pt-2 pb-8 text-center sm:px-8">
        <div className="animate-fade-rise animate-delay-0 relative mb-4 flex h-48 w-48 items-center justify-center sm:h-60 sm:w-60">
          <Image
            src="/images/mascot-stalent.png"
            alt="Mascot S-Talent AI Kota Semarang"
            width={240}
            height={240}
            priority
            fetchPriority="high"
            className="animate-float-slow h-full w-full object-contain drop-shadow-[0_20px_32px_rgba(10,116,184,0.26)]"
          />
          <span
            title="Terverifikasi Pemkot Semarang"
            className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <BadgeCheck
              className="h-8 w-8 fill-[#0A74B8] text-white"
              aria-hidden="true"
            />
          </span>
        </div>

        <h1 className="animate-fade-rise animate-delay-150 max-w-4xl text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[54px] md:text-[64px]">
          Menyatukan Talenta{" "}
          <span className="text-[#0A74B8]">Semarang</span>
          <br className="hidden sm:inline" /> dengan Masa Depan Karier
        </h1>

        <p className="animate-fade-rise animate-delay-200 mx-auto mt-4 max-w-[660px] text-center text-[15px] font-normal leading-[1.65] text-slate-600 sm:text-[17px]">
          Platform Smart Economy Kota Semarang berbasis{" "}
          <span className="font-semibold text-[#0F172A]">
            Cosine Similarity &amp; NLP
          </span>
          , pemetaan skill gap real-time, pelatihan vokasi BLK Disnaker, dan
          analitik spasial 16 kecamatan untuk menekan pengangguran terdidik.
        </p>

        <div className="animate-fade-rise animate-delay-300 mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/talenta"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0A74B8] px-7 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#085f99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] focus-visible:ring-offset-2"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Mulai Simulasi AI Matching</span>
          </Link>

          <Link
            href="/gis"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBE4F7] bg-white px-6 py-3 text-[15px] font-semibold text-[#0F172A] transition-colors hover:border-[#0A74B8] hover:text-[#0A74B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] focus-visible:ring-offset-2"
          >
            <Map className="h-4 w-4 text-[#0A74B8]" aria-hidden="true" />
            <span>Peta GIS 16 Kecamatan</span>
          </Link>
        </div>
      </div>

      {/* Bottom Executive Metrics Dock (flat surface-card, clean borders) */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-8">
        <div className="surface-card animate-fade-rise animate-delay-400 grid grid-cols-2 gap-4 rounded-2xl p-5 sm:grid-cols-4 sm:gap-6 sm:px-7 sm:py-5">
          {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex items-start justify-between gap-3 border-[#DCE8F3] sm:border-r sm:pr-5 sm:last:border-r-0 sm:last:pr-0"
              >
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {metric.label}
                  </span>
                  <span className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-[#0F172A] sm:text-3xl">
                    {metric.value}
                  </span>
                  <span className="mt-0.5 text-[11px] text-slate-600">
                    {metric.sub}
                  </span>
                </div>
                <Image
                  src={metric.imageSrc}
                  alt={metric.label}
                  width={44}
                  height={44}
                  className="hidden h-11 w-11 shrink-0 object-contain sm:block"
                />
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}
