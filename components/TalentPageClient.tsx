"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useSTalent } from "./STalentProvider";
import { TalentPortalSection } from "./TalentPortalSection";

export function TalentPageClient() {
  const { jobs } = useSTalent();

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
            Portal Talenta &amp; AI Matching
          </span>
        </nav>
      </div>

      <TalentPortalSection jobs={jobs} />
    </main>
  );
}
