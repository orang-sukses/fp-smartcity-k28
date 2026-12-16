import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { STalentLogo } from "./STalentLogo";

const FOOTER_ROUTES = [
  { href: "/", label: "Beranda" },
  { href: "/talenta", label: "AI Matching" },
  { href: "/gis", label: "GIS 16 Kec." },
  { href: "/mitra", label: "Mitra & BKK" },
  { href: "/arsitektur", label: "Arsitektur" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#DCE8F3] bg-white text-[#0F172A]">
      <div className="mx-auto max-w-[1280px] px-6 py-8 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <Link href="/" className="inline-flex items-center">
              <STalentLogo size="sm" />
            </Link>
            <p className="text-xs text-slate-500">
              AI Job Matching &amp; Talent Analytics Smart Economy Kota Semarang.
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600"
          >
            {FOOTER_ROUTES.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="transition-colors hover:text-[#0A74B8]"
              >
                {route.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-[#EEF3F8] pt-5 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <span>
            Kelompok 28 (Hansen Chang, Ahmad Yazid A., Reza Aziz S.) • TI ITS Surabaya 2026
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>UU PDP AES-256 • BPS &amp; Disnaker Kota Semarang</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
