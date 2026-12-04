"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AHP_COMPARISON,
  APKL_USG_ISSUES,
  ARCHITECTURE_LAYERS,
} from "@/lib/stalent-data";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Database,
  Layers,
  Lock,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";

export function ArchitectureSection() {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);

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
          Arsitektur Sistem &amp; Metodologi
        </span>
      </nav>

      <div className="space-y-10">
        {/* Header */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-3 py-1 text-xs font-medium text-white">
                <Layers className="h-3.5 w-3.5 text-emerald-400" />
                <span>Spesifikasi Teknis &amp; Evaluasi Keputusan</span>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0f172a] sm:text-4xl">
                Arsitektur Cloud 4 Lapis, Alur AI &amp; Matriks APKL–USG–AHP
              </h1>
              <p className="mt-1.5 text-sm leading-[1.65] text-slate-600">
                Rancangan infrastruktur Managed Public Cloud (Region Jakarta)
                dengan kepatuhan penuh terhadap UU PDP No. 27 Tahun 2022 dan
                target kapasitas 100.000 akun terverifikasi.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-xs font-medium text-emerald-900">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Kubernetes Auto-Scaling • Redis • AES-256</span>
            </div>
          </div>
        </div>

        {/* Interactive 4-Layer Architecture */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-7">
          <div className="mb-6">
            <h2 className="font-serif text-3xl font-normal tracking-tight text-[#0f172a]">
              Arsitektur Sistem Empat Lapis
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Pilih lapisan di sebelah kiri untuk meninjau komponen perangkat lunak, AI, dan keamanan
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              {ARCHITECTURE_LAYERS.map((layer, idx) => {
                const icons = [Layers, Database, Network, Lock];
                const Icon = icons[idx] ?? Layers;
                const isSelected = activeLayerIdx === idx;
                return (
                  <button
                    key={layer.layer}
                    type="button"
                    onClick={() => setActiveLayerIdx(idx)}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-[#0f172a] bg-[#0f172a] text-white shadow-sm"
                        : "border-slate-200 bg-slate-50 text-[#0f172a] hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0f172a]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{layer.layer}</p>
                      <p
                        className={`text-xs ${
                          isSelected ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {layer.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-7">
              <h3 className="font-serif text-2xl font-normal text-[#0f172a]">
                {ARCHITECTURE_LAYERS[activeLayerIdx].layer}
              </h3>
              <p className="text-xs text-slate-500">
                {ARCHITECTURE_LAYERS[activeLayerIdx].subtitle}
              </p>
              <div className="mt-4 grid gap-3">
                {ARCHITECTURE_LAYERS[activeLayerIdx].items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <h4 className="text-sm font-semibold text-[#0f172a]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-xs leading-[1.65] text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Flowchart End-to-End */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-[#0f172a]">
                Alur Kerja End-to-End S-Talent AI
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Ambang batas keputusan AI: Match Score ≥ 75% (Lamar Instan) vs &lt; 75% (Upskilling BLK Disnaker)
              </p>
            </div>
            <Users className="h-5 w-5 text-[#0f172a]" />
          </div>

          <div className="grid gap-4 md:grid-cols-5">
            {[
              {
                step: "01",
                title: "Registrasi & Verifikasi",
                desc: "Input NIK, ijazah & CV. Validasi otomatis API Dukcapil & consent UU PDP.",
              },
              {
                step: "02",
                title: "Ekstraksi Skill (NLP)",
                desc: "Ekstraksi kompetensi ke MongoDB & sinkronisasi lowongan SKKNI PostgreSQL.",
              },
              {
                step: "03",
                title: "AI Cosine Similarity",
                desc: "Menghitung Match Score (%) kandidat terhadap lowongan terverifikasi (< 2 detik).",
              },
              {
                step: "04",
                title: "Keputusan ≥ 75% / < 75%",
                desc: "≥ 75%: Lamar 1-Klik + Notifikasi WA/Email. < 75%: Modul Upskilling BLK Disnaker.",
              },
              {
                step: "05",
                title: "Tracer Study & GIS",
                desc: "Log masuk ke Data Warehouse untuk pemetaan skill gap & Tracer Study 3–6 bulan.",
              },
            ].map((node, index) => (
              <div
                key={node.step}
                className="relative rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 transition-colors hover:border-slate-300 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-full bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                    Tahap {node.step}
                  </span>
                  {index < 4 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-slate-400 md:block" />
                  )}
                </div>
                <h3 className="mt-3 font-serif text-lg font-normal text-[#0f172a]">
                  {node.title}
                </h3>
                <p className="mt-1 text-xs leading-[1.625] text-slate-600">
                  {node.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* APKL/USG & AHP Matrix */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                  Penyaringan APKL &amp; Pemeringkatan USG
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Metode Observe–Explore–Validate–Frame terhadap profil Kota Semarang
                </p>
              </div>
              <Award className="h-5 w-5 text-[#0f172a]" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2.5 pr-3 font-medium">Kode</th>
                    <th className="py-2.5 pr-3 font-medium">Rumusan Isu Kandidat</th>
                    <th className="py-2.5 pr-3 font-medium">APKL (20)</th>
                    <th className="py-2.5 pr-3 font-medium">USG (15)</th>
                    <th className="py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {APKL_USG_ISSUES.map((issue) => (
                    <tr
                      key={issue.code}
                      className={issue.isCore ? "bg-emerald-50/40" : ""}
                    >
                      <td className="py-3.5 pr-3 font-mono text-xs font-semibold text-[#0f172a]">
                        {issue.code}
                      </td>
                      <td className="py-3.5 pr-3 text-xs font-medium text-[#0f172a]">
                        {issue.title}
                      </td>
                      <td className="py-3.5 pr-3">
                        <span className="font-mono text-xs font-semibold text-[#0f172a]">
                          {issue.apkl}
                        </span>
                        <span className="block text-[10px] text-slate-500">
                          {issue.apklDetail}
                        </span>
                      </td>
                      <td className="py-3.5 pr-3">
                        <span className="font-mono text-xs font-semibold text-[#0f172a]">
                          {issue.usg}
                        </span>
                        <span className="block text-[10px] text-slate-500">
                          {issue.usgDetail}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-[11px] font-medium ${
                            issue.isCore
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {issue.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-5">
            <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
              Pemilihan Solusi AHP (CR = 0,05) &amp; WDM
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Bobot: Kinerja AI (30%), Keamanan UU PDP (25%), Biaya (15%), Reliabilitas (15%), Implementasi (15%)
            </p>

            <div className="mt-5 space-y-3.5">
              {AHP_COMPARISON.map((alt) => (
                <div
                  key={alt.name}
                  className={`rounded-xl border p-4 ${
                    alt.selected
                      ? "border-emerald-300 bg-emerald-50/40"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0f172a]">
                      {alt.name}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${
                        alt.selected
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {alt.score.toFixed(2).replace(".", ",")} / 5,00
                    </span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${
                        alt.selected ? "bg-emerald-600" : "bg-slate-400"
                      }`}
                      style={{ width: `${(alt.score / 5) * 100}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-600">{alt.highlights}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

