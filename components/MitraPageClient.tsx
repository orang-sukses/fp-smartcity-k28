"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { useSTalent } from "./STalentProvider";
import { PartnerPortalSection } from "./PartnerPortalSection";

export function MitraPageClient() {
  const router = useRouter();
  const { jobs, addJob } = useSTalent();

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
          Portal Mitra Industri &amp; BKK
        </span>
      </nav>

      <PartnerPortalSection
        jobs={jobs}
        onAddJob={addJob}
        onGoToTalent={() => router.push("/talenta")}
      />
    </main>
  );
}

