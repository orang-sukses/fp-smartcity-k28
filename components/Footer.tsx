import Link from "next/link";
import { Lock, Server, ShieldCheck } from "lucide-react";

const FOOTER_ROUTES = [
  { href: "/", label: "Beranda & Ringkasan" },
  { href: "/talenta", label: "Portal Talenta & AI Matching" },
  { href: "/gis", label: "Dashboard Analytics & GIS 16 Kec." },
  { href: "/mitra", label: "Portal Mitra Industri & BKK" },
  { href: "/arsitektur", label: "Arsitektur Cloud & Kepatuhan" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-[#0f172a]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="font-serif text-[30px] font-normal leading-none text-[#0f172a]"
            >
              S-Talent AI<sup className="ml-0.5 text-[13px]">®</sup>
            </Link>
            <p className="mt-3 text-sm leading-[1.65] text-slate-600">
              Platform Smart Job Matching dan Talent Analytics berbasis kecerdasan
              buatan (Cosine Similarity &amp; NLP) pada pilar utama{" "}
              <span className="font-medium text-[#0f172a]">Smart Economy</span> untuk
              menekan pengangguran terdidik (TPT 5,65%) di Kota Semarang.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
              Navigasi
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-slate-600 transition-colors hover:text-[#0f172a]"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
              Tim Penyusun (Kelompok 28)
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#0f172a]">
              <li>1. Hansen Chang (5027241028)</li>
              <li>2. Ahmad Yazid Arifuddin (5027241040)</li>
              <li>3. Reza Aziz Simatupang (5027241051)</li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Departemen Teknologi Informasi • FTEIC • Institut Teknologi Sepuluh
              Nopember (ITS) Surabaya — 2026
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
              Kepatuhan &amp; Infrastruktur
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#0f172a]">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Enkripsi AES-256 &amp; TLS 1.3 (UU PDP No. 27/2022)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Server className="mt-0.5 h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>Managed Public Cloud Region Jakarta (99,5% Uptime)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>Integrasi API Dukcapil, BLK Disnaker &amp; BKK Kampus</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>
            Sumber Data: BPS Kota Semarang (2025), PPID Kota Semarang (2025), dan
            Proposal Final Project Smart City Kel. 28.
          </span>
          <span className="font-mono text-[#0f172a]">
            Target Kapasitas: 100.000 Akun • Response &lt; 2 Detik
          </span>
        </div>
      </div>
    </footer>
  );
}
