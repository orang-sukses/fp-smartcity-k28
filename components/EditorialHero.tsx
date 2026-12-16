"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";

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
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#D5ECFE] pt-24 pb-10 sm:pt-28 sm:pb-12">
      {/* Cinematic Drone FPV Video Background (Tugu Muda Semarang) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="/Footage%20Ikon%20Kota%20Semarang%20Tugumuda%20versi%20Cinematic%20Drone%20FPV.mp4"
          type="video/mp4"
        />
      </video>

      {/* Atmospheric Light Overlay for High Contrast Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FC]/75 via-[#F4F8FC]/55 to-[#F4F8FC]/92"
      />

      {/* Connected Ecosystem Network: SVG Connector Lines + 4 Interactive 3D Icon Nodes */}
      <div className="pointer-events-none absolute inset-0 z-10 mx-auto hidden max-w-[1280px] lg:block">
        <svg
          viewBox="0 0 1280 720"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          {/* Kurva penghubung dari Mascot (640, 210) ke 4 Ikon Pilar */}
          <path
            d="M 590 195 Q 380 125 195 160"
            fill="none"
            stroke="#0A74B8"
            strokeWidth="2.2"
            strokeOpacity="0.45"
            strokeDasharray="8 6"
            className="animate-dash-flow"
          />
          <path
            d="M 690 195 Q 900 125 1085 160"
            fill="none"
            stroke="#0A74B8"
            strokeWidth="2.2"
            strokeOpacity="0.45"
            strokeDasharray="8 6"
            className="animate-dash-flow"
          />
          <path
            d="M 590 230 Q 370 350 205 495"
            fill="none"
            stroke="#0A74B8"
            strokeWidth="2.2"
            strokeOpacity="0.45"
            strokeDasharray="8 6"
            className="animate-dash-flow"
          />
          <path
            d="M 690 230 Q 910 350 1075 495"
            fill="none"
            stroke="#0A74B8"
            strokeWidth="2.2"
            strokeOpacity="0.45"
            strokeDasharray="8 6"
            className="animate-dash-flow"
          />

          {/* Garis penghubung horizontal antar ikon & ke Metrics Dock */}
          <path
            d="M 185 215 L 185 455"
            fill="none"
            stroke="#0A74B8"
            strokeWidth="1.5"
            strokeOpacity="0.28"
            strokeDasharray="5 6"
          />
          <path
            d="M 1095 215 L 1095 455"
            fill="none"
            stroke="#0A74B8"
            strokeWidth="1.5"
            strokeOpacity="0.28"
            strokeDasharray="5 6"
          />

          {/* Node titik sambung */}
          <circle cx="590" cy="195" r="4.5" fill="#0A74B8" />
          <circle cx="690" cy="195" r="4.5" fill="#0A74B8" />
          <circle cx="590" cy="230" r="4.5" fill="#0A74B8" />
          <circle cx="690" cy="230" r="4.5" fill="#0A74B8" />
          <circle cx="195" cy="160" r="4.5" fill="#0A74B8" />
          <circle cx="1085" cy="160" r="4.5" fill="#0A74B8" />
          <circle cx="205" cy="495" r="4.5" fill="#0A74B8" />
          <circle cx="1075" cy="495" r="4.5" fill="#0A74B8" />
        </svg>

        <Link
          href="/talenta"
          className="animate-float-slow pointer-events-auto group absolute top-20 left-6 flex flex-col items-center gap-1.5 transition-transform hover:scale-105 xl:left-8"
        >
          <Image
            src="/images/icon-ai-matching.png"
            alt="AI Job Matching"
            width={148}
            height={148}
            className="h-32 w-32 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.24)] xl:h-36 xl:w-36"
          />
          <span className="rounded-full border border-[#DCE8F3] bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F172A] shadow-xs group-hover:border-[#0A74B8] group-hover:text-[#0A74B8]">
            AI Job Matching
          </span>
        </Link>

        <Link
          href="/gis"
          className="animate-float-delayed pointer-events-auto group absolute top-20 right-6 flex flex-col items-center gap-1.5 transition-transform hover:scale-105 xl:right-8"
        >
          <Image
            src="/images/icon-gis-map.png"
            alt="Peta GIS 16 Kecamatan"
            width={148}
            height={148}
            className="h-32 w-32 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.24)] xl:h-36 xl:w-36"
          />
          <span className="rounded-full border border-[#DCE8F3] bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F172A] shadow-xs group-hover:border-[#0A74B8] group-hover:text-[#0A74B8]">
            GIS 16 Kecamatan
          </span>
        </Link>

        <Link
          href="/mitra"
          className="animate-float-delayed pointer-events-auto group absolute bottom-32 left-8 flex flex-col items-center gap-1.5 transition-transform hover:scale-105 xl:left-12"
        >
          <Image
            src="/images/icon-mitra-blk.png"
            alt="Portal Mitra & BLK"
            width={140}
            height={140}
            className="h-28 w-28 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.22)] xl:h-34 xl:w-34"
          />
          <span className="rounded-full border border-[#DCE8F3] bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F172A] shadow-xs group-hover:border-[#0A74B8] group-hover:text-[#0A74B8]">
            Mitra &amp; BLK Disnaker
          </span>
        </Link>

        <Link
          href="/arsitektur"
          className="animate-float-slow pointer-events-auto group absolute right-8 bottom-32 flex flex-col items-center gap-1.5 transition-transform hover:scale-105 xl:right-12"
        >
          <Image
            src="/images/icon-cloud-security.png"
            alt="Cloud & Keamanan UU PDP"
            width={140}
            height={140}
            className="h-28 w-28 object-contain drop-shadow-[0_16px_28px_rgba(10,116,184,0.24)] xl:h-34 xl:w-34"
          />
          <span className="rounded-full border border-[#DCE8F3] bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F172A] shadow-xs group-hover:border-[#0A74B8] group-hover:text-[#0A74B8]">
            Cloud &amp; UU PDP
          </span>
        </Link>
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
