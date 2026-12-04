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
import { ActiveTab } from "./EditorialNavbar";
import {
  ArrowRight,
  Award,
  CheckCircle2,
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
    <div className="space-y-16">
      {/* Editorial Intro + Clean 4-Metric Strip (No clunky dark SaaS box) */}
      <section className="border-b border-slate-200 pb-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[hsl(215,25%,32%)] uppercase">
              01 / Pilar Smart Economy — Kota Semarang
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-[0.98] tracking-[-1.4px] text-[#0f172a] sm:text-5xl">
              Menjembatani Paradoks SDM Semarang dengan{" "}
              <em className="not-italic">Presisi AI</em>
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] font-normal leading-[1.625] text-[hsl(215,25%,32%)]">
              Kota Semarang mencatat IPM{" "}
              <span className="font-medium text-[#0f172a]">85,80</span> (Sangat
              Tinggi), namun Tingkat Pengangguran Terbuka masih berada di angka{" "}
              <span className="font-medium text-[#0f172a]">5,65%</span>{" "}
              (±56.228–62.278 jiwa) akibat ketidaksesuaian kompetensi. S-Talent AI
              menyatukan pencocokan kerja Cosine Similarity, pelatihan BLK, dan
              peta spasial 16 kecamatan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate("talenta")}
              className="inline-flex items-center gap-2 rounded-full bg-[#000000] px-[24px] py-[12px] text-[14px] font-medium text-[#ffffff] transition-transform duration-300 ease-in-out hover:scale-[1.03]"
            >
              <span>Simulasi AI Job Matching</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("analytics")}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-[24px] py-[12px] text-[14px] font-medium text-[#0f172a] transition-transform duration-300 ease-in-out hover:scale-[1.03]"
            >
              <span>Dashboard GIS 16 Kec.</span>
            </button>
          </div>
        </div>

        {/* 4 Editorial Metrics */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[hsl(215,25%,32%)]">
              IPM Kota Semarang (2025)
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
            </p>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              +11,03 poin di atas Jateng (74,77)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[hsl(215,25%,32%)]">
              Tingkat Pengangguran Terbuka
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
            </p>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              56.228 – 62.278 jiwa angkatan kerja
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[hsl(215,25%,32%)]">
              Kapasitas &amp; Beban Puncak
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              100.000
            </p>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              Respon &lt; 2 detik @ 1.000 concurrent
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[hsl(215,25%,32%)]">
              Ketersediaan &amp; Keamanan
            </p>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#0f172a]">
              99,5%
            </p>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              AES-256 • UU PDP No. 27/2022
            </p>
          </div>
        </div>
      </section>

      {/* Macro Paradox & TPT Trend + APKL/USG */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Tren Historis TPT (2020–2025)
              </h3>
              <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
                Pertumbuhan ekonomi 6,49% belum menyerap lulusan secara linear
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
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      row.year === "2025"
                        ? "bg-[#0f172a]"
                        : row.year === "2021"
                        ? "bg-slate-600"
                        : "bg-slate-300"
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
              <p className="font-mono text-sm font-medium text-[#0f172a]">
                78,72 th
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[hsl(215,25%,32%)]">RLS</p>
              <p className="font-mono text-sm font-medium text-[#0f172a]">
                11,11 th
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[hsl(215,25%,32%)]">HLS</p>
              <p className="font-mono text-sm font-medium text-[#0f172a]">
                15,58 th
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Penyaringan APKL &amp; Pemeringkatan USG
              </h3>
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
                    className={issue.isCore ? "bg-slate-50/80" : ""}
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
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-5">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
            Pemilihan Solusi AHP (CR = 0,05) &amp; WDM
          </h3>
          <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
            Bobot: Kinerja AI (30%), Keamanan UU PDP (25%), Biaya (15%), Reliabilitas (15%), Implementasi (15%)
          </p>

          <div className="mt-5 space-y-3.5">
            {AHP_COMPARISON.map((alt) => (
              <div
                key={alt.name}
                className={`rounded-xl border p-4 ${
                  alt.selected
                    ? "border-[#0f172a] bg-slate-50/70"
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

        <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-7">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
            Sinergi Pilar Kota Cerdas Indonesia
          </h3>
          <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
            Berakar pada Smart Economy dengan dukungan Smart Governance, Smart Society, dan Smart Branding
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {SMART_CITY_PILLARS.map((item) => (
              <div
                key={item.pilar}
                className={`rounded-xl border p-4 ${
                  item.status === "Pilar Utama"
                    ? "border-[#0f172a] bg-slate-50/70"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-normal text-[#0f172a]">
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
      <section className="rounded-2xl border border-slate-200 bg-white p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-3xl font-normal tracking-tight text-[#0f172a]">
              Arsitektur Sistem Empat Lapis
            </h3>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
              Managed Public Cloud Region Jakarta — pilih lapisan untuk melihat spesifikasi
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
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0f172a]">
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

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-7">
            <h4 className="font-serif text-2xl font-normal text-[#0f172a]">
              {ARCHITECTURE_LAYERS[activeLayerIdx].layer}
            </h4>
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
                    <h5 className="text-sm font-medium text-[#0f172a]">
                      {item.title}
                    </h5>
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
      <section className="rounded-2xl border border-slate-200 bg-white p-7">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-3xl font-normal tracking-tight text-[#0f172a]">
              Alur Kerja End-to-End S-Talent AI
            </h3>
            <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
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
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <span className="inline-block rounded-full bg-[#000000] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#ffffff]">
                Tahap {node.step}
              </span>
              <h4 className="mt-3 font-serif text-lg font-normal text-[#0f172a]">
                {node.title}
              </h4>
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
