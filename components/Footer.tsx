import { Lock, Server, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-[#0f172a]">
      <div className="mx-auto max-w-[1280px] px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-[30px] font-normal leading-none text-[#0f172a]">
              S-Talent AI<sup className="ml-0.5 text-[13px]">®</sup>
            </p>
            <p className="mt-3 text-sm leading-[1.625] text-[hsl(215,25%,32%)]">
              Platform Smart Job Matching dan Talent Analytics berbasis kecerdasan
              buatan (Cosine Similarity &amp; NLP) pada pilar utama{" "}
              <span className="font-medium text-[#0f172a]">Smart Economy</span> untuk
              menekan pengangguran terdidik (TPT 5,65%) di Kota Semarang.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-widest text-[hsl(215,25%,32%)] uppercase">
              Tim Penyusun (Kelompok 28)
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#0f172a]">
              <li>1. Hansen Chang (5027241028)</li>
              <li>2. Ahmad Yazid Arifuddin (5027241040)</li>
              <li>3. Reza Aziz Simatupang (5027241051)</li>
            </ul>
            <p className="mt-3 text-xs text-[hsl(215,25%,32%)]">
              Departemen Teknologi Informasi • FTEIC • Institut Teknologi Sepuluh
              Nopember (ITS) Surabaya — 2026
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-widest text-[hsl(215,25%,32%)] uppercase">
              Kepatuhan &amp; Infrastruktur
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#0f172a]">
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>Enkripsi AES-256 &amp; TLS 1.3 (UU PDP No. 27/2022)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Server className="h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>Managed Public Cloud Region Jakarta (99,5% Uptime)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 shrink-0 text-[#0f172a]" />
                <span>Integrasi API Dukcapil, BLK Disnaker &amp; BKK Kampus</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-[hsl(215,25%,32%)] sm:flex-row sm:items-center">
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
