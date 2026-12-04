import { Lock, Server, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-[hsl(201,100%,13%)] text-slate-200">
      <div className="mx-auto max-w-[1280px] px-8 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-[28px] font-normal leading-none text-white">
              S-Talent AI<sup className="ml-0.5 text-[12px]">®</sup>
            </p>
            <p className="mt-3 text-sm leading-[1.625] text-slate-300">
              Platform Smart Job Matching dan Talent Analytics berbasis kecerdasan
              buatan (Cosine Similarity &amp; NLP) pada pilar utama{" "}
              <span className="font-medium text-white">Smart Economy</span> untuk
              menekan pengangguran terdidik (TPT 5,65%) di Kota Semarang.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-widest text-slate-400 uppercase">
              Tim Penyusun (Kelompok 28)
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-200">
              <li>1. Hansen Chang (5027241028)</li>
              <li>2. Ahmad Yazid Arifuddin (5027241040)</li>
              <li>3. Reza Aziz Simatupang (5027241051)</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">
              Departemen Teknologi Informasi • FTEIC • Institut Teknologi Sepuluh
              Nopember (ITS) Surabaya — 2026
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-widest text-slate-400 uppercase">
              Kepatuhan &amp; Infrastruktur
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-white" />
                <span>Enkripsi AES-256 &amp; TLS 1.3 (UU PDP No. 27/2022)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Server className="h-4 w-4 shrink-0 text-white" />
                <span>Managed Public Cloud Region Jakarta (99,5% Uptime)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 shrink-0 text-white" />
                <span>Integrasi API Dukcapil, BLK Disnaker &amp; BKK Kampus</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>
            Sumber Data: BPS Kota Semarang (2025), PPID Kota Semarang (2025), dan
            Proposal Final Project Smart City Kel. 28.
          </span>
          <span className="font-mono text-slate-300">
            Target Kapasitas: 100.000 Akun • Response &lt; 2 Detik
          </span>
        </div>
      </div>
    </footer>
  );
}
