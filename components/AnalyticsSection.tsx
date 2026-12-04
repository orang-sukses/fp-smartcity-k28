"use client";

import { useState } from "react";
import {
  MACRO_STATS,
  SKILL_GAP_METRICS,
  TRACER_STUDY_DATA,
} from "@/lib/stalent-data";
import { SemarangGisMap } from "./SemarangGisMap";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Cpu,
  GraduationCap,
  TrendingUp,
  Users,
} from "lucide-react";

export function AnalyticsSection() {
  const [selectedDomain, setSelectedDomain] = useState<string>(
    SKILL_GAP_METRICS[0].domain
  );

  const activeSkillDomain =
    SKILL_GAP_METRICS.find((s) => s.domain === selectedDomain) ??
    SKILL_GAP_METRICS[0];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-sky-400">
              <Activity className="h-3.5 w-3.5" />
              <span>Dashboard Eksekutif Disnaker &amp; Pemkot Semarang</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Talent Analytics, Pemetaan Skill Gap &amp; GIS Spasial 16 Kecamatan
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Monitoring real-time kesenjangan kompetensi industri, keterserapan
              Tracer Study (3–6 bulan), dan distribusi pencari kerja terdidik.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-right">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Status Sistem Cloud (Jakarta)
            </p>
            <p className="font-mono text-sm font-bold text-emerald-700">
              99,5% Uptime • {MACRO_STATS.avgResponseTime.toFixed(2).replace(".", ",")} dtk API
            </p>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards (Modeled after Gambar 10) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>IPM Kota Semarang</span>
            <TrendingUp className="h-4 w-4 text-sky-600" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-sky-700">
            {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
          </p>
          <p className="mt-1 text-xs font-medium text-emerald-700">
            Sangat Tinggi (+11,03 vs Jateng)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>TPT Kota Semarang</span>
            <BarChart3 className="h-4 w-4 text-red-600" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-red-600">
            {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            56.228 jiwa (PPID Resmi)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Akun Terverifikasi</span>
            <Users className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-emerald-700">
            {MACRO_STATS.verifiedAccounts.toLocaleString("id-ID")}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Target Kapasitas: 100.000
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Akurasi AI Matching</span>
            <Cpu className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-amber-600">
            {MACRO_STATS.aiAccuracy.toFixed(1).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Response Time: 0,85 Detik
          </p>
        </div>
      </div>

      {/* GIS Map 16 Kecamatan */}
      <SemarangGisMap />

      {/* Real-Time Skill Gap + Tracer Study */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Skill Gap Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Pemetaan Skill Gap Industri vs Lulusan (Real-Time)
              </h2>
              <p className="text-xs text-slate-500">
                Klik klaster kompetensi untuk melihat detail intervensi BLK Disnaker
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {SKILL_GAP_METRICS.map((item) => {
              const isSelected = item.domain === activeSkillDomain.domain;
              return (
                <button
                  key={item.domain}
                  type="button"
                  onClick={() => setSelectedDomain(item.domain)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-sky-300 bg-sky-50/50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>{item.domain}</span>
                    <span className="rounded-full bg-red-50 px-2 py-0.5 font-mono text-[11px] font-bold text-red-700 ring-1 ring-red-200">
                      Gap {item.gap}%
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-28 text-slate-500">Kebutuhan Industri</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-sky-600"
                          style={{ width: `${item.industryDemand}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono font-semibold text-slate-800">
                        {item.industryDemand}%
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-28 text-slate-500">Kesiapan Talenta</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${item.talentReadiness}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono font-semibold text-slate-800">
                        {item.talentReadiness}%
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
            <span className="font-bold text-slate-900">
              Prioritas Upskilling ({activeSkillDomain.domain}):
            </span>{" "}
            <span className="text-slate-700">
              {activeSkillDomain.topNeededSkills.join(", ")}
            </span>
          </div>
        </div>

        {/* Tracer Study Kota 3-6 Bulan */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Pelaporan Tracer Study Kota (3–6 Bulan Pasca-Intervensi)
              </h2>
              <p className="text-xs text-slate-500">
                Pelacakan tingkat keterserapan kerja lulusan terdidik di Kota Semarang
              </p>
            </div>
            <GraduationCap className="h-5 w-5 text-emerald-600" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2.5 pr-3">Jenjang</th>
                  <th className="py-2.5 pr-3">Terlacak</th>
                  <th className="py-2.5 pr-3">Serapan 3 Bln</th>
                  <th className="py-2.5 pr-3">Serapan 6 Bln</th>
                  <th className="py-2.5">Avg Match</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TRACER_STUDY_DATA.map((row) => (
                  <tr key={row.jenjang}>
                    <td className="py-3 pr-3 font-semibold text-slate-900 text-xs">
                      {row.jenjang}
                    </td>
                    <td className="py-3 pr-3 font-mono text-xs text-slate-700">
                      {row.alumniTracked.toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 pr-3 font-mono text-xs font-semibold text-sky-700">
                      {row.absorbed3Mo}%
                    </td>
                    <td className="py-3 pr-3 font-mono text-xs font-bold text-emerald-700">
                      {row.absorbed6Mo}%
                    </td>
                    <td className="py-3 font-mono text-xs font-semibold text-slate-900">
                      {row.avgMatchScore}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Dampak Kebijakan Berbasis Bukti (Data-Driven Policy)</span>
            </div>
            <p className="text-xs leading-relaxed text-emerald-800">
              Data Tracer Study gelombang 3–6 bulan digunakan langsung oleh Disnaker,
              BLK, serta BKK perguruan tinggi (UNDIP, UNNES, UDINUS, Polines) untuk
              menyelaraskan kurikulum vokasi dan mengalokasikan anggaran pelatihan APBD
              secara tepat sasaran.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

