"use client";

import { useState } from "react";
import {
  AHP_COMPARISON,
  APKL_USG_ISSUES,
  ARCHITECTURE_LAYERS,
  MACRO_STATS,
  SMART_CITY_PILLARS,
  TPT_TREND,
} from "@/lib/stalent-data";
import { ActiveTab } from "./Navbar";
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Lock,
  Network,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

interface OverviewSectionProps {
  onNavigate: (tab: ActiveTab) => void;
}

export function OverviewSection({ onNavigate }: OverviewSectionProps) {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);

  return (
    <div className="space-y-12">
      {/* Editorial Executive Summary Banner */}
      <section className="rounded-3xl border border-slate-200 bg-[hsl(201,100%,13%)] px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-slate-200">
              <Cpu className="h-3.5 w-3.5" />
              <span>Pilar Utama Smart Economy • Kota Semarang</span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-[0.98] tracking-[-1.2px] text-white sm:text-5xl">
              Menjembatani Paradoks SDM Semarang dengan{" "}
              <em className="not-italic text-slate-200 underline decoration-white/30 underline-offset-8">
                S-Talent AI
              </em>
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.625] text-slate-300">
              Kota Semarang meraih IPM{" "}
              <span className="font-medium text-white">85,80</span> (Sangat Tinggi),
              namun masih menghadapi Tingkat Pengangguran Terbuka{" "}
              <span className="font-medium text-white">5,65%</span> (±56.228–62.278
              jiwa) akibat <span className="italic">job mismatch</span>. S-Talent AI
              menghadirkan pencocokan kerja berbasis{" "}
              <span className="font-medium text-white">
                Cosine Similarity &amp; NLP
              </span>
              , pelatihan BLK Disnaker otomatis, dan analitik GIS 16 kecamatan.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate("talenta")}
                className="inline-flex items-center gap-2 rounded-full bg-[#000000] px-[28px] py-[13px] text-[14px] font-medium text-[#ffffff] transition-transform duration-300 ease-in-out hover:scale-[1.03]"
              >
                <Briefcase className="h-4 w-4" />
                <span>Coba Simulasi AI Job Matching</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("analytics")}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-[24px] py-[12px] text-[14px] font-medium text-white transition-transform duration-300 ease-in-out hover:scale-[1.03]"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Buka Dashboard GIS 16 Kecamatan</span>
              </button>
            </div>
          </div>

          {/* Summary Scorecard */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xs lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs font-medium tracking-widest text-slate-300 uppercase">
                Ringkasan Target &amp; Kinerja
              </span>
              <span className="rounded-full bg-white px-3 py-0.5 text-xs font-medium text-[#0f172a]">
                AHP Rank 1 (4,30)
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs text-slate-300">IPM Kota Semarang (2025)</p>
                <p className="mt-1 font-serif text-3xl font-normal text-white">
                  {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
                </p>
                <p className="text-[11px] text-slate-300">
                  +11,03 vs Jateng (74,77)
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs text-slate-300">TPT Kota Semarang</p>
                <p className="mt-1 font-serif text-3xl font-normal text-white">
                  {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
                </p>
                <p className="text-[11px] text-slate-300">
                  56.228 – 62.278 jiwa
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs text-slate-300">Kapasitas &amp; Beban Puncak</p>
                <p className="mt-1 font-serif text-3xl font-normal text-white">
                  100.000
                </p>
                <p className="text-[11px] text-slate-300">
                  &lt; 2 dtk @ 1.000 users
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs text-slate-300">Keamanan &amp; SLA</p>
                <p className="mt-1 font-serif text-3xl font-normal text-white">
                  99,5%
                </p>
                <p className="text-[11px] text-slate-300">
                  AES-256 • UU PDP 27/2022
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Macro Paradox & TPT Trend + APKL/USG */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Tren Historis TPT Kota Semarang (2020–2025)
              </h2>
              <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
                Pertumbuhan ekonomi 6,49% belum menyerap lulusan terdidik secara linear
              </p>
            </div>
            <TrendingUp className="h-5 w-5 text-[#0f172a]" />
          </div>

          <div className="mt-6 space-y-3.5">
            {TPT_TREND.map((row) => (
              <div key={row.year} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-medium text-[#0f172a]">
                    {row.year}{" "}
                    <span className="font-sans font-normal text-[hsl(215,25%,32%)]">
                      — {row.note}
                    </span>
                  </span>
                  <span className="font-mono font-semibold text-[#0f172a]">
                    {row.tpt.toFixed(2).replace(".", ",")}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      row.year === "2025"
                        ? "bg-[#0f172a]"
                        : row.year === "2021"
                        ? "bg-slate-700"
                        : "bg-slate-400"
                    }`}
                    style={{ width: `${Math.min(100, (row.tpt / 10) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 text-center">
            <div>
              <p className="text-[11px] text-[hsl(215,25%,32%)]">UHH</p>
              <p className="font-mono text-sm font-semibold text-[#0f172a]">
                78,72 th
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[hsl(215,25%,32%)]">RLS</p>
              <p className="font-mono text-sm font-semibold text-[#0f172a]">
                11,11 th
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[hsl(215,25%,32%)]">HLS</p>
              <p className="font-mono text-sm font-semibold text-[#0f172a]">
                15,58 th
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Penyaringan APKL &amp; Pemeringkatan USG (Core Issue)
              </h2>
              <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
                Metode Observe–Explore–Validate–Frame terhadap profil Kota Semarang
              </p>
            </div>
            <Award className="h-5 w-5 text-[#0f172a]" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-[hsl(215,25%,32%)]">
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
                    className={issue.isCore ? "bg-slate-50" : ""}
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
                      <span className="block text-[10px] text-[hsl(215,25%,32%)]">
                        {issue.apklDetail}
                      </span>
                    </td>
                    <td className="py-3.5 pr-3">
                      <span className="font-mono text-xs font-semibold text-[#0f172a]">
                        {issue.usg}
                      </span>
                      <span className="block text-[10px] text-[hsl(215,25%,32%)]">
                        {issue.usgDetail}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[11px] font-medium ${
                          issue.isCore
                            ? "bg-[#000000] text-[#ffffff]"
                            : "bg-slate-100 text-[hsl(215,25%,32%)]"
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
      </section>

      {/* AHP & WDM + Smart City Pillars */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
            Pemilihan Solusi AHP (CR = 0,05) &amp; WDM
          </h2>
          <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
            Bobot: Kinerja AI (30%), Keamanan UU PDP (25%), Biaya (15%), Reliabilitas (15%), Implementasi (15%)
          </p>

          <div className="mt-5 space-y-3.5">
            {AHP_COMPARISON.map((alt) => (
              <div
                key={alt.name}
                className={`rounded-xl border p-4 ${
                  alt.selected
                    ? "border-[#0f172a] bg-slate-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#0f172a]">
                    {alt.name}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${
                      alt.selected
                        ? "bg-[#000000] text-[#ffffff]"
                        : "bg-slate-100 text-[hsl(215,25%,32%)]"
                    }`}
                  >
                    {alt.score.toFixed(2).replace(".", ",")} / 5,00
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${
                      alt.selected ? "bg-[#0f172a]" : "bg-slate-400"
                    }`}
                    style={{ width: `${(alt.score / 5) * 100}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-[hsl(215,25%,32%)]">
                  {alt.highlights}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
            Sinergi Pilar Kota Cerdas Indonesia
          </h2>
          <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
            Berakar pada Smart Economy dengan dukungan Smart Governance, Smart Society, dan Smart Branding
          </p>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {SMART_CITY_PILLARS.map((item) => (
              <div
                key={item.pilar}
                className={`rounded-xl border p-4 ${
                  item.status === "Pilar Utama"
                    ? "border-[#0f172a] bg-slate-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg font-normal text-[#0f172a]">
                    {item.pilar}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      item.status === "Pilar Utama"
                        ? "bg-[#000000] text-[#ffffff]"
                        : "bg-slate-100 text-[hsl(215,25%,32%)]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Layer Architecture */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
              Arsitektur Sistem Empat Lapis (Managed Public Cloud Jakarta)
            </h2>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              Pilih setiap lapisan untuk melihat komponen teknologi &amp; integrasi end-to-end
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-[#0f172a]">
            <ShieldCheck className="h-4 w-4" />
            <span>Kubernetes Auto-Scaling • Redis Cache • AES-256</span>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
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
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#000000] bg-[#000000] text-[#ffffff]"
                      : "border-slate-200 bg-slate-50 text-[#0f172a] hover:bg-slate-100"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isSelected
                        ? "bg-white text-[#0f172a]"
                        : "bg-white text-[#0f172a] border border-slate-200"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{layer.layer}</p>
                    <p
                      className={`text-xs ${
                        isSelected ? "text-slate-300" : "text-[hsl(215,25%,32%)]"
                      }`}
                    >
                      {layer.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-7">
            <h3 className="font-serif text-xl font-normal text-[#0f172a]">
              {ARCHITECTURE_LAYERS[activeLayerIdx].layer}
            </h3>
            <p className="text-xs text-[hsl(215,25%,32%)]">
              {ARCHITECTURE_LAYERS[activeLayerIdx].subtitle}
            </p>
            <div className="mt-4 grid gap-3">
              {ARCHITECTURE_LAYERS[activeLayerIdx].items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0f172a]" />
                    <h4 className="text-sm font-medium text-[#0f172a]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flowchart End-to-End Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
              Alur Kerja Sistem End-to-End (Flowchart S-Talent AI)
            </h2>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              Ambang batas keputusan AI: Match Score ≥ 75% (Lamar Instan) vs &lt; 75% (Upskilling BLK Disnaker)
            </p>
          </div>
          <Users className="h-5 w-5 text-[#0f172a]" />
        </div>

        <div className="grid gap-3 md:grid-cols-5">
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
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <span className="inline-block rounded-full bg-[#000000] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#ffffff]">
                Tahap {node.step}
              </span>
              <h3 className="mt-3 font-serif text-lg font-normal text-[#0f172a]">
                {node.title}
              </h3>
              <p className="mt-1 text-xs leading-[1.625] text-[hsl(215,25%,32%)]">
                {node.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
