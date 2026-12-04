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
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#000000] px-3 py-1 text-xs font-medium text-[#ffffff]">
              <Activity className="h-3.5 w-3.5" />
              <span>Dashboard Eksekutif Disnaker &amp; Pemkot Semarang</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0f172a] sm:text-4xl">
              Talent Analytics, Pemetaan Skill Gap &amp; GIS Spasial 16 Kecamatan
            </h1>
            <p className="mt-1.5 text-sm leading-[1.625] text-[hsl(215,25%,32%)]">
              Monitoring real-time kesenjangan kompetensi industri, keterserapan
              Tracer Study (3–6 bulan), dan distribusi pencari kerja terdidik.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-right">
            <p className="text-[11px] font-medium tracking-wide text-[hsl(215,25%,32%)] uppercase">
              Status Sistem Cloud (Jakarta)
            </p>
            <p className="font-mono text-sm font-semibold text-[#0f172a]">
              99,5% Uptime • {MACRO_STATS.avgResponseTime.toFixed(2).replace(".", ",")} dtk API
            </p>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[hsl(215,25%,32%)]">
            <span>IPM Kota Semarang</span>
            <TrendingUp className="h-4 w-4 text-[#0f172a]" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
          </p>
          <p className="mt-1 text-xs font-medium text-[hsl(215,25%,32%)]">
            Sangat Tinggi (+11,03 vs Jateng)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[hsl(215,25%,32%)]">
            <span>TPT Kota Semarang</span>
            <BarChart3 className="h-4 w-4 text-[#0f172a]" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
            56.228 jiwa (PPID Resmi)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[hsl(215,25%,32%)]">
            <span>Akun Terverifikasi</span>
            <Users className="h-4 w-4 text-[#0f172a]" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.verifiedAccounts.toLocaleString("id-ID")}
          </p>
          <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
            Target Kapasitas: 100.000
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[hsl(215,25%,32%)]">
            <span>Akurasi AI Matching</span>
            <Cpu className="h-4 w-4 text-[#0f172a]" />
          </div>
          <p className="mt-2 font-serif text-4xl font-normal text-[#0f172a]">
            {MACRO_STATS.aiAccuracy.toFixed(1).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
            Response Time: 0,85 Detik
          </p>
        </div>
      </div>

      {/* GIS Map 16 Kecamatan */}
      <SemarangGisMap />

      {/* Real-Time Skill Gap + Tracer Study */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Pemetaan Skill Gap Industri vs Lulusan
              </h2>
              <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
                Klik klaster kompetensi untuk melihat detail intervensi BLK Disnaker
              </p>
            </div>
          </div>

          <div className="space-y-3.5">
            {SKILL_GAP_METRICS.map((item) => {
              const isSelected = item.domain === activeSkillDomain.domain;
              return (
                <button
                  key={item.domain}
                  type="button"
                  onClick={() => setSelectedDomain(item.domain)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-[#0f172a] bg-slate-50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium text-[#0f172a]">
                    <span>{item.domain}</span>
                    <span className="rounded-full bg-[#000000] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#ffffff]">
                      Gap {item.gap}%
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-28 text-[hsl(215,25%,32%)]">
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
                      <span className="w-28 text-[hsl(215,25%,32%)]">
                        Kesiapan Talenta
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-slate-400"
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

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
            <span className="font-medium text-[#0f172a]">
              Prioritas Upskilling ({activeSkillDomain.domain}):
            </span>{" "}
            <span className="text-[hsl(215,25%,32%)]">
              {activeSkillDomain.topNeededSkills.join(", ")}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
                Pelaporan Tracer Study Kota (3–6 Bulan)
              </h2>
              <p className="mt-1 text-xs text-[hsl(215,25%,32%)]">
                Pelacakan tingkat keterserapan kerja lulusan terdidik di Kota Semarang
              </p>
            </div>
            <GraduationCap className="h-5 w-5 text-[#0f172a]" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-[hsl(215,25%,32%)]">
                  <th className="py-2.5 pr-3 font-medium">Jenjang</th>
                  <th className="py-2.5 pr-3 font-medium">Terlacak</th>
                  <th className="py-2.5 pr-3 font-medium">Serapan 3 Bln</th>
                  <th className="py-2.5 pr-3 font-medium">Serapan 6 Bln</th>
                  <th className="py-2.5 font-medium">Avg Match</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TRACER_STUDY_DATA.map((row) => (
                  <tr key={row.jenjang}>
                    <td className="py-3.5 pr-3 text-xs font-medium text-[#0f172a]">
                      {row.jenjang}
                    </td>
                    <td className="py-3.5 pr-3 font-mono text-xs text-[hsl(215,25%,32%)]">
                      {row.alumniTracked.toLocaleString("id-ID")}
                    </td>
                    <td className="py-3.5 pr-3 font-mono text-xs font-medium text-[#0f172a]">
                      {row.absorbed3Mo}%
                    </td>
                    <td className="py-3.5 pr-3 font-mono text-xs font-semibold text-[#0f172a]">
                      {row.absorbed6Mo}%
                    </td>
                    <td className="py-3.5 font-mono text-xs font-medium text-[#0f172a]">
                      {row.avgMatchScore}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-2.5 rounded-xl border border-slate-200 bg-[hsl(201,100%,13%)] p-5 text-white">
            <div className="flex items-center gap-2 text-xs font-medium text-white">
              <CheckCircle2 className="h-4 w-4 text-white" />
              <span>Dampak Kebijakan Berbasis Bukti (Data-Driven Policy)</span>
            </div>
            <p className="text-xs leading-[1.625] text-slate-300">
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
