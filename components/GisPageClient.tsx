"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { useSTalent } from "./STalentProvider";
import { AnalyticsSection } from "./AnalyticsSection";

export function GisPageClient() {
  const router = useRouter();
  const { setSelectedKecamatan } = useSTalent();

  const handleSimulateKecamatan = (kecamatanName: string) => {
    setSelectedKecamatan(kecamatanName);
    router.push("/talenta");
  };

  return (
    <main className="mx-auto w-full max-w-[1280px] flex-1 px-6 pt-24 pb-16 sm:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 text-xs text-slate-500"
      >
        <Link href="/" className="transition-colors hover:text-[#0f172a]">
          Beranda
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#0f172a]">
          Analytics &amp; GIS 16 Kecamatan
        </span>
      </nav>

      <AnalyticsSection onSimulateKecamatan={handleSimulateKecamatan} />
    </main>
  );
}

