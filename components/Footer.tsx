import { Lock, Server, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white uppercase">
              S-Talent AI Kota Semarang
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Platform Smart Job Matching dan Talent Analytics berbasis kecerdasan
              buatan (Cosine Similarity &amp; NLP) pada pilar utama{" "}
              <span className="text-slate-200 font-medium">Smart Economy</span> untuk
              menekan pengangguran terdidik (TPT 5,65%) di Kota Semarang.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white uppercase">
              Tim Penyusun (Kelompok 28)
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-400">
              <li>1. Hansen Chang (5027241028)</li>
              <li>2. Ahmad Yazid Arifuddin (5027241040)</li>
              <li>3. Reza Aziz Simatupang (5027241051)</li>
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Departemen Teknologi Informasi • FTEIC • Institut Teknologi Sepuluh
              Nopember (ITS) Surabaya — 2026
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white uppercase">
              Kepatuhan &amp; Infrastruktur
            </h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Enkripsi AES-256 &amp; TLS 1.3 (UU PDP No. 27/2022)</span>
              </li>
              <li className="flex items-center gap-2">
                <Server className="h-4 w-4 text-sky-400 shrink-0" />
                <span>Managed Public Cloud Region Jakarta (99,5% Uptime)</span>
              </li>
              <li className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Integrasi API Dukcapil, BLK Disnaker &amp; BKK Kampus</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>
            Sumber Data: BPS Kota Semarang (2025), PPID Kota Semarang (2025), dan
            Proposal Final Project Smart City Kel. 28.
          </span>
          <span className="font-mono text-slate-400">
            Target Kapasitas: 100.000 Akun • Response &lt; 2 Detik
          </span>
        </div>
      </div>
    </footer>
  );
}

