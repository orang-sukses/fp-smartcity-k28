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

interface AnalyticsSectionProps {
  onSimulateKecamatan?: (kecamatanName: string) => void;
}

export function AnalyticsSection({
  onSimulateKecamatan,
}: AnalyticsSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>(
    SKILL_GAP_METRICS[0].domain
  );

  const activeSkillDomain =
    SKILL_GAP_METRICS.find((s) => s.domain === selectedDomain) ??
    SKILL_GAP_METRICS[0];

  const capacityPercent = Math.round(
    (MACRO_STATS.verifiedAccounts / MACRO_STATS.targetCapacity) * 100
  );

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-3 py-1 text-xs font-medium text-white">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              <span>Dashboard Eksekutif Disnaker &amp; Pemkot Semarang</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0f172a] sm:text-4xl">
              Talent Analytics, Pemetaan Skill Gap &amp; GIS Spasial 16 Kecamatan
            </h1>
            <p className="mt-1.5 text-sm leading-[1.65] text-slate-600">
              Monitoring real-time kesenjangan kompetensi industri, keterserapan
              Tracer Study (3–6 bulan), dan distribusi pencari kerja terdidik.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 px-4 py-3 text-right">
            <p className="flex items-center justify-end gap-1.5 text-[11px] font-semibold tracking-wide text-emerald-900 uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Cloud Region Jakarta
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-[#0f172a]">
              99,5% Uptime • {MACRO_STATS.avgResponseTime.toFixed(2).replace(".", ",")} dtk API
            </p>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>IPM Kota Semarang</span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
          </p>
          <p className="mt-1 text-xs font-medium text-emerald-700">
            Sangat Tinggi (+11,03 vs Jateng)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>TPT Kota Semarang</span>
            <BarChart3 className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-slate-600">
            56.228 jiwa (PPID Resmi)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Akun Terverifikasi</span>
            <Users className="h-4 w-4 text-[#0f172a]" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.verifiedAccounts.toLocaleString("id-ID")}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#0f172a]"
                style={{ width: `${capacityPercent}%` }}
              />
            </div>
            <span className="font-mono text-[10px] font-medium text-slate-500">
              {capacityPercent}% / 100rb
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Akurasi AI Matching</span>
            <Cpu className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.aiAccuracy.toFixed(1).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Response Time: 0,85 Detik
          </p>
        </div>
      </div>

      {/* GIS Map 16 Kecamatan */}
      <SemarangGisMap onSimulateKecamatan={onSimulateKecamatan} />

      {/* Real-Time Skill Gap + Tracer Study */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Pemetaan Skill Gap Industri vs Lulusan
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Klik klaster kompetensi untuk melihat detail intervensi BLK Disnaker
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {SKILL_GAP_METRICS.map((item) => {
              const isSelected = item.domain === activeSkillDomain.domain;
              const isCritical = item.gap >= 30;
              return (
                <button
                  key={item.domain}
                  type="button"
                  onClick={() => setSelectedDomain(item.domain)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-[#0f172a] bg-slate-50 shadow-xs"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0f172a]">
                    <span>{item.domain}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isCritical
                          ? "bg-amber-100 text-amber-900"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      Gap {item.gap}%
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-28 text-slate-500">
                        Kebutuhan Industri
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#0f172a]"
                          style={{ width: `${item.industryDemand}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono font-medium text-[#0f172a]">
                        {item.industryDemand}%
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-28 text-slate-500">
                        Kesiapan Talenta
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${item.talentReadiness}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono font-medium text-[#0f172a]">
                        {item.talentReadiness}%
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 text-xs">
            <span className="font-semibold text-[#0f172a]">
              Prioritas Upskilling ({activeSkillDomain.domain}):
            </span>{" "}
            <span className="text-slate-700">
              {activeSkillDomain.topNeededSkills.join(", ")}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                  Pelaporan Tracer Study Kota (3–6 Bulan)
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Pelacakan tingkat keterserapan kerja lulusan terdidik di Kota Semarang
                </p>
              </div>
              <GraduationCap className="h-5 w-5 text-[#0f172a]" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                    <th className="py-2.5 pr-3 font-semibold">Jenjang</th>
                    <th className="py-2.5 pr-3 font-semibold">Terlacak</th>
                    <th className="py-2.5 pr-3 font-semibold">Serapan 3 Bln</th>
                    <th className="py-2.5 pr-3 font-semibold">Serapan 6 Bln</th>
                    <th className="py-2.5 font-semibold">Avg Match</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TRACER_STUDY_DATA.map((row) => (
                    <tr key={row.jenjang} className="hover:bg-slate-50/60">
                      <td className="py-3.5 pr-3 text-xs font-semibold text-[#0f172a]">
                        {row.jenjang}
                      </td>
                      <td className="py-3.5 pr-3 font-mono text-xs text-slate-600">
                        {row.alumniTracked.toLocaleString("id-ID")}
                      </td>
                      <td className="py-3.5 pr-3 font-mono text-xs font-medium text-slate-700">
                        {row.absorbed3Mo}%
                      </td>
                      <td className="py-3.5 pr-3">
                        <div className="flex items-center gap-2">
                          <div className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-slate-100 sm:block">
                            <div
                              className="h-full rounded-full bg-emerald-600"
                              style={{ width: `${row.absorbed6Mo}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs font-semibold text-emerald-700">
                            {row.absorbed6Mo}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 font-mono text-xs font-semibold text-[#0f172a]">
                        {row.avgMatchScore}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 space-y-2 rounded-xl border border-slate-200/80 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0f172a]">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Dampak Kebijakan Berbasis Bukti (Data-Driven Policy)</span>
            </div>
            <p className="text-xs leading-[1.65] text-slate-600">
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
