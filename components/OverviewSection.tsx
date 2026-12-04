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
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-14">
        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
              <Cpu className="h-3.5 w-3.5" />
              <span>Pilar Utama Smart Economy • Kota Semarang</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Menjembatani Paradoks SDM Semarang dengan{" "}
              <span className="text-sky-400">S-Talent AI</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Kota Semarang meraih IPM{" "}
              <span className="font-semibold text-white">85,80</span> (Sangat Tinggi),
              namun masih menghadapi Tingkat Pengangguran Terbuka{" "}
              <span className="font-semibold text-white">5,65%</span> (±56.228–62.278 jiwa)
              akibat <span className="italic">job mismatch</span>. S-Talent AI menghadirkan
              pencocokan kerja berbasis{" "}
              <span className="font-semibold text-sky-300">
                Cosine Similarity &amp; NLP
              </span>
              , pelatihan BLK Disnaker otomatis, dan analitik GIS 16 kecamatan.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate("talenta")}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                <Briefcase className="h-4 w-4" />
                <span>Coba Simulasi AI Job Matching</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("analytics")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
              >
                <BarChart3 className="h-4 w-4 text-sky-400" />
                <span>Buka Dashboard GIS 16 Kecamatan</span>
              </button>
            </div>
          </div>

          {/* Summary Scorecard Card */}
          <div className="rounded-2xl border border-slate-700/80 bg-slate-800/80 p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Ringkasan Target &amp; Kinerja Sistem
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                AHP Rank 1 (4,30)
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-900/80 p-3.5">
                <p className="text-xs text-slate-400">IPM Kota Semarang (2025)</p>
                <p className="mt-1 font-mono text-2xl font-bold text-sky-400">
                  {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
                </p>
                <p className="text-[11px] text-emerald-400">
                  +11,03 vs Jateng (74,77)
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-3.5">
                <p className="text-xs text-slate-400">TPT Kota Semarang</p>
                <p className="mt-1 font-mono text-2xl font-bold text-amber-400">
                  {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
                </p>
                <p className="text-[11px] text-slate-400">
                  56.228 – 62.278 jiwa
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-3.5">
                <p className="text-xs text-slate-400">Kapasitas &amp; Beban Puncak</p>
                <p className="mt-1 font-mono text-xl font-bold text-white">
                  100.000
                </p>
                <p className="text-[11px] text-slate-400">
                  &lt; 2 dtk @ 1.000 users
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-3.5">
                <p className="text-xs text-slate-400">Keamanan &amp; SLA</p>
                <p className="mt-1 font-mono text-xl font-bold text-emerald-400">
                  99,5%
                </p>
                <p className="text-[11px] text-slate-400">
                  AES-256 • UU PDP 27/2022
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Macro Paradox & TPT Trend + APKL/USG */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* TPT Trend Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Tren Historis TPT Kota Semarang (2020–2025)
              </h2>
              <p className="text-xs text-slate-500">
                Pertumbuhan ekonomi 6,49% belum menyerap lulusan terdidik secara linear
              </p>
            </div>
            <TrendingUp className="h-5 w-5 text-sky-600" />
          </div>

          <div className="mt-6 space-y-3">
            {TPT_TREND.map((row) => (
              <div key={row.year} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-slate-700">
                    {row.year}{" "}
                    <span className="font-sans font-normal text-slate-500">
                      — {row.note}
                    </span>
                  </span>
                  <span className="font-mono font-bold text-slate-900">
                    {row.tpt.toFixed(2).replace(".", ",")}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      row.year === "2025"
                        ? "bg-amber-500"
                        : row.year === "2021"
                        ? "bg-red-500"
                        : "bg-sky-600"
                    }`}
                    style={{ width: `${Math.min(100, (row.tpt / 10) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center">
            <div>
              <p className="text-[11px] text-slate-500">UHH</p>
              <p className="font-mono text-sm font-bold text-slate-900">78,72 th</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">RLS</p>
              <p className="font-mono text-sm font-bold text-slate-900">11,11 th</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">HLS</p>
              <p className="font-mono text-sm font-bold text-slate-900">15,58 th</p>
            </div>
          </div>
        </div>

        {/* APKL & USG Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Penyaringan APKL &amp; Pemeringkatan USG (Core Issue)
              </h2>
              <p className="text-xs text-slate-500">
                Metode Observe–Explore–Validate–Frame terhadap profil Kota Semarang
              </p>
            </div>
            <Award className="h-5 w-5 text-amber-600" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2.5 pr-3">Kode</th>
                  <th className="py-2.5 pr-3">Rumusan Isu Kandidat</th>
                  <th className="py-2.5 pr-3">APKL (20)</th>
                  <th className="py-2.5 pr-3">USG (15)</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {APKL_USG_ISSUES.map((issue) => (
                  <tr
                    key={issue.code}
                    className={issue.isCore ? "bg-sky-50/60" : ""}
                  >
                    <td className="py-3 pr-3 font-mono text-xs font-bold text-slate-900">
                      {issue.code}
                    </td>
                    <td className="py-3 pr-3 text-xs font-medium text-slate-800">
                      {issue.title}
                    </td>
                    <td className="py-3 pr-3">
                      <span className="font-mono text-xs font-bold text-slate-900">
                        {issue.apkl}
                      </span>
                      <span className="block text-[10px] text-slate-500">
                        {issue.apklDetail}
                      </span>
                    </td>
                    <td className="py-3 pr-3">
                      <span className="font-mono text-xs font-bold text-slate-900">
                        {issue.usg}
                      </span>
                      <span className="block text-[10px] text-slate-500">
                        {issue.usgDetail}
                      </span>
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          issue.isCore
                            ? "bg-sky-700 text-white"
                            : "bg-slate-100 text-slate-700"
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
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">
            Pemilihan Solusi AHP (CR = 0,05) &amp; WDM
          </h2>
          <p className="text-xs text-slate-500">
            Bobot: Kinerja AI (30%), Keamanan UU PDP (25%), Biaya (15%), Reliabilitas (15%), Implementasi (15%)
          </p>

          <div className="mt-5 space-y-4">
            {AHP_COMPARISON.map((alt) => (
              <div
                key={alt.name}
                className={`rounded-xl border p-4 ${
                  alt.selected
                    ? "border-sky-300 bg-sky-50/60"
                    : "border-slate-200 bg-slate-50/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {alt.name}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                      alt.selected
                        ? "bg-sky-700 text-white"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {alt.score.toFixed(2).replace(".", ",")} / 5,00
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${
                      alt.selected ? "bg-sky-600" : "bg-slate-400"
                    }`}
                    style={{ width: `${(alt.score / 5) * 100}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-600">{alt.highlights}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <h2 className="text-base font-bold text-slate-900">
            Sinergi Pilar Kota Cerdas Indonesia (S-Talent AI)
          </h2>
          <p className="text-xs text-slate-500">
            Berakar pada Smart Economy dengan dukungan Smart Governance, Smart Society, dan Smart Branding
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SMART_CITY_PILLARS.map((item) => (
              <div
                key={item.pilar}
                className={`rounded-xl border p-4 ${
                  item.status === "Pilar Utama"
                    ? "border-sky-300 bg-sky-50/60"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {item.pilar}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      item.status === "Pilar Utama"
                        ? "bg-sky-700 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Layer Architecture */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Arsitektur Sistem Empat Lapis (Managed Public Cloud Jakarta)
            </h2>
            <p className="text-xs text-slate-500">
              Pilih setiap lapisan untuk melihat komponen teknologi &amp; integrasi end-to-end
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full ring-1 ring-emerald-200">
            <ShieldCheck className="h-4 w-4" />
            <span>Kubernetes Auto-Scaling • Redis Cache • AES-256</span>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const icons = [Layers, Database, Network, Lock];
              const Icon = icons[idx] ?? Layers;
              const isSelected = activeLayerIdx === idx;
              return (
                <button
                  key={layer.layer}
                  type="button"
                  onClick={() => setActiveLayerIdx(idx)}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      isSelected ? "bg-sky-500 text-slate-950" : "bg-white text-slate-700"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{layer.layer}</p>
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

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">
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
                    <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0" />
                    <h4 className="text-sm font-bold text-slate-900">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flowchart End-to-End Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Alur Kerja Sistem End-to-End (Flowchart S-Talent AI)
            </h2>
            <p className="text-xs text-slate-500">
              Ambang batas keputusan AI: Match Score ≥ 75% (Lamar Instan) vs &lt; 75% (Upskilling BLK Disnaker)
            </p>
          </div>
          <Users className="h-5 w-5 text-slate-500" />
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
              <span className="inline-block rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-sky-400">
                Tahap {node.step}
              </span>
              <h3 className="mt-2.5 text-sm font-bold text-slate-900">
                {node.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {node.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

