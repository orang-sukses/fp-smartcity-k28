"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, Map, Sparkles } from "lucide-react";

const HERO_VIDEO_URL =
  "https://designerstephen.github.io/public-assets/videos/serene-art-hero.mp4";

const HERO_METRICS = [
  { label: "IPM Kota Semarang", value: "85,80", sub: "Kategori Sangat Tinggi" },
  { label: "Target Penurunan TPT", value: "5,65%", sub: "56.228+ angkatan kerja" },
  { label: "Pemetaan Spasial", value: "16 Kec.", sub: "Klaster Industri & Kampus" },
  { label: "Keamanan & Kinerja", value: "< 2 dtk", sub: "AES-256 • SLA 99,5%" },
];

export function EditorialHero() {
  return (
    <section className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-slate-100">
      {/* Full-bleed Atmospheric Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>

      {/* Editorial Legibility Veil with Seamless Bottom Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-[#f8fafc]"
      />

      {/* Centered Hero Content with Staggered Entrance */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 pb-10 pt-28 text-center sm:px-8 sm:pt-32">
        <div className="animate-fade-rise animate-delay-0 inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/85 px-4 py-1.5 text-xs font-medium text-[#0f172a] shadow-xs backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>Pilar Smart Economy • Ekosistem Ketenagakerjaan Kota Semarang</span>
        </div>

        <h1 className="animate-fade-rise animate-delay-150 mt-6 max-w-4xl font-serif text-[46px] font-normal leading-[0.98] tracking-[-0.03em] text-[#0f172a] sm:text-[64px] md:text-[78px]">
          Menyatukan Talenta <span className="italic">Semarang</span>
          <br className="hidden sm:inline" /> dengan Masa Depan Karier
        </h1>

        <p className="animate-fade-rise animate-delay-200 mx-auto mt-6 max-w-[660px] text-center text-[16px] font-normal leading-[1.65] text-slate-700 sm:text-[18px]">
          Platform Smart Job Matching berbasis{" "}
          <span className="font-medium text-[#0f172a]">
            Cosine Similarity &amp; NLP
          </span>
          , pemetaan skill gap real-time, pelatihan vokasi BLK Disnaker, dan
          analitik spasial 16 kecamatan untuk menekan pengangguran terdidik.
        </p>

        <div className="animate-fade-rise animate-delay-300 mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/talenta"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#0f172a] px-8 py-4 text-[15px] font-medium text-white shadow-md shadow-slate-900/15 transition-all duration-200 hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span>Mulai Simulasi AI Matching</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/gis"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/90 bg-white/90 px-7 py-4 text-[15px] font-medium text-[#0f172a] shadow-xs backdrop-blur-md transition-all duration-200 hover:border-slate-400 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            <Map className="h-4 w-4 text-slate-600" />
            <span>Peta GIS 16 Kecamatan</span>
          </Link>
        </div>
      </div>

      {/* Bottom Executive Metrics Strip + Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-8 sm:px-8">
        <div className="animate-fade-rise animate-delay-400 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/90 bg-white/85 p-4 shadow-sm backdrop-blur-md sm:grid-cols-4 sm:gap-6 sm:px-6 sm:py-5">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col border-slate-200/80 sm:border-r sm:pr-4 sm:last:border-r-0 sm:last:pr-0"
            >
              <span className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                {metric.label}
              </span>
              <span className="mt-1 font-serif text-2xl font-normal text-[#0f172a] sm:text-3xl">
                {metric.value}
              </span>
              <span className="mt-0.5 text-[11px] text-slate-600">
                {metric.sub}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <a
            href="#ringkasan-platform"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0f172a]"
          >
            <span>Lihat Ringkasan &amp; Modul Platform</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
