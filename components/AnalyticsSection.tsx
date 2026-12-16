"use client";

import Image from "next/image";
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
    <div className="w-full">
      {/* Band 1: Header & KPI Telemetry Strip */}
      <section className="bg-gradient-to-b from-[#E6F3FC]/60 to-[#F4F8FC] pt-4 pb-12">
        <div className="mx-auto w-full max-w-[1280px] space-y-7 px-6 sm:px-8">
          <header className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Talent Analytics, Pemetaan Skill Gap &amp; GIS Spasial 16 Kecamatan
            </h1>
            <p className="mt-2 text-sm leading-[1.65] text-slate-600">
              Monitoring real-time kesenjangan kompetensi industri, keterserapan
              Tracer Study (3-6 bulan), dan distribusi pencari kerja terdidik Disnaker Kota Semarang.
            </p>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="animate-float-slow hidden h-36 w-36 sm:block lg:h-44 lg:w-44">
              <Image
                src="/images/icon-gis-map.png"
                alt="Ikon Peta GIS 16 Kecamatan"
                width={176}
                height={176}
                className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(10,116,184,0.18)]"
              />
            </div>
            <div className="rounded-xl border border-[#DCE8F3] bg-white px-4 py-3 text-right">
              <p className="flex items-center justify-end gap-1.5 text-[11px] font-bold text-[#0A74B8]">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                Cloud Region Jakarta
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A]">
                99,5% Uptime • {MACRO_STATS.avgResponseTime.toFixed(2).replace(".", ",")} dtk API
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 4 KPI Strip (Unified Telemetry Surface) */}
      <div className="surface-card grid divide-y divide-[#E2ECF5] overflow-hidden rounded-2xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        <div className="p-5 sm:border-b sm:border-[#E2ECF5] lg:border-b-0">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>IPM Kota Semarang</span>
            <TrendingUp className="h-4 w-4 text-[#0A74B8]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F172A]">
            {MACRO_STATS.ipmSemarang.toFixed(2).replace(".", ",")}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#0A74B8]">
            Sangat Tinggi (+11,03 vs Jateng)
          </p>
        </div>

        <div className="p-5 sm:border-b sm:border-l sm:border-[#E2ECF5] lg:border-b-0 lg:border-l-0">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>TPT Kota Semarang</span>
            <BarChart3 className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F172A]">
            {MACRO_STATS.tptPercent.toFixed(2).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-slate-600">
            56.228 jiwa (PPID Resmi)
          </p>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Akun Terverifikasi</span>
            <Users className="h-4 w-4 text-[#0A74B8]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F172A]">
            {MACRO_STATS.verifiedAccounts.toLocaleString("id-ID")}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#EEF3F8]">
              <div
                className="h-full rounded-full bg-[#0A74B8]"
                style={{ width: `${capacityPercent}%` }}
              />
            </div>
            <span className="font-mono text-[10px] font-bold text-[#0A74B8]">
              {capacityPercent}% / 100rb
            </span>
          </div>
        </div>

        <div className="p-5 sm:border-l sm:border-[#E2ECF5] lg:border-l-0">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Akurasi AI Matching</span>
            <Cpu className="h-4 w-4 text-[#0A74B8]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F172A]">
            {MACRO_STATS.aiAccuracy.toFixed(1).replace(".", ",")}%
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Response Time: 0,85 Detik
          </p>
        </div>
      </div>

        </div>
      </section>

      {/* Band 2: GIS Map 16 Kecamatan (Full-view) */}
      <section className="flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center border-t border-[#DCE8F3] bg-white py-14">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
          <SemarangGisMap onSimulateKecamatan={onSimulateKecamatan} />
        </div>
      </section>

      {/* Band 3: Real-Time Skill Gap + Tracer Study (Full-view) */}
      <section className="flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center border-t border-[#DCE8F3] bg-[#F4F8FC] py-14">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
        <div className="surface-card rounded-2xl p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#E2ECF5] pb-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[#0F172A]">
                Pemetaan Skill Gap Industri vs Lulusan
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Klik klaster kompetensi untuk melihat detail intervensi BLK Disnaker
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#EEF3F8]">
            {SKILL_GAP_METRICS.map((item) => {
              const isSelected = item.domain === activeSkillDomain.domain;
              const isCritical = item.gap >= 30;
              return (
                <button
                  key={item.domain}
                  type="button"
                  onClick={() => setSelectedDomain(item.domain)}
                  className={`w-full border-l-2 py-3.5 pr-2 pl-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-[#0A74B8] bg-[#F4F8FC]"
                      : "border-transparent bg-transparent hover:bg-[#F8FBFF]"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
                    <span>{item.domain}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                        isCritical
                          ? "bg-[#EF4444] text-white"
                          : "bg-[#E6F3FC] text-[#0A74B8]"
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
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EEF3F8]">
                        <div
                          className="h-full rounded-full bg-[#0F172A]"
                          style={{ width: `${item.industryDemand}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono font-semibold text-[#0F172A]">
                        {item.industryDemand}%
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-28 text-slate-500">
                        Kesiapan Talenta
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EEF3F8]">
                        <div
                          className="h-full rounded-full bg-[#0A74B8]"
                          style={{ width: `${item.talentReadiness}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono font-semibold text-[#0A74B8]">
                        {item.talentReadiness}%
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-[#BAE0FD] bg-[#F0F8FF] p-3.5 text-xs">
            <span className="font-bold text-[#0A74B8]">
              Prioritas Upskilling ({activeSkillDomain.domain}):
            </span>{" "}
            <span className="text-slate-700">
              {activeSkillDomain.topNeededSkills.join(", ")}
            </span>
          </div>
        </div>

        <div className="surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-[#0F172A]">
                  Pelaporan Tracer Study Kota (3–6 Bulan)
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Pelacakan tingkat keterserapan kerja lulusan terdidik di Kota Semarang
                </p>
              </div>
              <GraduationCap className="h-5 w-5 text-[#0A74B8]" />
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

          <div className="mt-6 border-t border-[#E2ECF5] pt-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0f172a]">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Dampak Kebijakan Berbasis Bukti (Data-Driven Policy)</span>
            </div>
            <p className="mt-1.5 text-xs leading-[1.65] text-slate-600">
              Data Tracer Study gelombang 3–6 bulan digunakan langsung oleh Disnaker,
              BLK, serta BKK perguruan tinggi (UNDIP, UNNES, UDINUS, Polines) untuk
              menyelaraskan kurikulum vokasi dan mengalokasikan anggaran pelatihan APBD
              secara tepat sasaran.
            </p>
          </div>
        </div>
          </div>
        </div>
      </section>
    </div>
  );
}
