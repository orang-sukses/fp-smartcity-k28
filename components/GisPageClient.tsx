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
    <main className="w-full flex-1">
      <div className="bg-[#E6F3FC]/60 pt-24 pb-2">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex w-full max-w-[1280px] items-center gap-1.5 px-6 text-xs text-slate-500 sm:px-8"
        >
          <Link href="/" className="transition-colors hover:text-[#0f172a]">
            Beranda
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-[#0f172a]">
            Analytics &amp; GIS 16 Kecamatan
          </span>
        </nav>
      </div>

      <AnalyticsSection onSimulateKecamatan={handleSimulateKecamatan} />
    </main>
  );
}

