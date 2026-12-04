"use client";

import { ActiveTab } from "./EditorialNavbar";

interface EditorialHeroProps {
  onSelectSection: (tab: ActiveTab) => void;
}

const HERO_VIDEO_URL =
  "https://designerstephen.github.io/public-assets/videos/serene-art-hero.mp4";

export function EditorialHero({ onSelectSection }: EditorialHeroProps) {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[hsl(201,100%,13%)]">
      {/* Full-bleed Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>

      {/* Subtle legibility veil for #0f172a editorial typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/35 backdrop-blur-[1px]"
      />

      {/* Centered Hero Content with Staggered Entrance */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-8 pb-16 pt-28 text-center">
        <h1 className="animate-fade-rise animate-delay-0 font-serif text-[48px] font-normal leading-[0.95] tracking-[-2.46px] text-[#0f172a] md:text-[80px]">
          Menyatukan Talenta <em className="not-italic">Semarang</em>
          <br className="hidden sm:inline" /> dengan Masa Depan Karier
        </h1>

        <p className="animate-fade-rise animate-delay-200 mx-auto mt-6 max-w-[670px] text-center text-[18px] font-normal leading-[1.625] text-[hsl(215,25%,32%)]">
          Platform Smart Economy Kota Semarang berbasis Cosine Similarity,
          pemetaan skill gap real-time, pelatihan vokasi BLK Disnaker, dan
          analitik spasial 16 kecamatan untuk menekan pengangguran terdidik.
        </p>

        <button
          type="button"
          onClick={() => onSelectSection("talenta")}
          className="animate-fade-rise animate-delay-400 mt-[48px] rounded-full bg-[#000000] px-[56px] py-[20px] text-[16px] font-medium text-[#ffffff] transition-transform duration-200 ease-in-out hover:scale-[1.03]"
        >
          Find my dream
        </button>
      </div>
    </section>
  );
}
