import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FeedSection } from "@/components/FeedSection";

export const metadata: Metadata = {
  title: "Feed Lowongan & Sesi Live BLK",
  description:
    "Mitra terverifikasi Kota Semarang, sesi live BLK Disnaker & Job Fair, serta feed lowongan SKKNI terbaru.",
};

export default function FeedPage() {
  return (
    <main className="w-full flex-1">
      <div className="border-b border-[#DCE8F3] bg-[#E6F3FC]/60 pt-24 pb-4">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex w-full max-w-[1280px] items-center gap-1.5 px-6 text-xs text-slate-500 sm:px-8"
        >
          <Link href="/" className="transition-colors hover:text-[#0f172a]">
            Beranda
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-[#0f172a]">
            Feed Lowongan &amp; Sesi Live
          </span>
        </nav>
      </div>

      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center text-xs font-semibold text-slate-500">
            Memuat feed industri &amp; sesi live...
          </div>
        }
      >
        <FeedSection />
      </Suspense>
    </main>
  );
}

