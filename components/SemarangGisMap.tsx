"use client";

import { useState } from "react";
import { KECAMATAN_LIST, KecamatanData } from "@/lib/stalent-data";
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";

interface SemarangGisMapProps {
  onSimulateKecamatan?: (kecamatanName: string) => void;
}

const CLUSTER_COLORS: Record<
  KecamatanData["cluster"],
  { fill: string; stroke: string; badge: string; dot: string }
> = {
  prioritas: {
    fill: "#DC2626",
    stroke: "#991B1B",
    badge: "bg-red-50 text-red-800 ring-red-200",
    dot: "bg-red-600",
  },
  industri: {
    fill: "#0F172A",
    stroke: "#020617",
    badge: "bg-slate-100 text-[#0f172a] ring-slate-300",
    dot: "bg-[#0f172a]",
  },
  kampus: {
    fill: "#059669",
    stroke: "#065F46",
    badge: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    dot: "bg-emerald-600",
  },
  penyangga: {
    fill: "#D97706",
    stroke: "#92400E",
    badge: "bg-amber-50 text-amber-800 ring-amber-200",
    dot: "bg-amber-600",
  },
};

export function SemarangGisMap({ onSimulateKecamatan }: SemarangGisMapProps) {
  const [selectedId, setSelectedId] = useState<string>("semarang-timur");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | KecamatanData["cluster"]>("all");

  const selected =
    KECAMATAN_LIST.find((k) => k.id === selectedId) ?? KECAMATAN_LIST[0];

  const visibleList =
    filter === "all"
      ? KECAMATAN_LIST
      : KECAMATAN_LIST.filter((k) => k.cluster === filter);

  const absorptionRatio = Math.min(
    100,
    Math.round((selected.verifiedJobs / selected.jobSeekers) * 100)
  );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Map Canvas */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-7 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl font-normal tracking-tight text-[#0f172a]">
              Peta GIS Spasial: 16 Kecamatan Kota Semarang
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Angka pada titik menunjukkan jumlah lowongan terverifikasi • Klik untuk inspeksi
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "Semua (16)" },
              { id: "prioritas", label: "Prioritas" },
              { id: "industri", label: "Industri" },
              { id: "kampus", label: "Kampus" },
              { id: "penyangga", label: "Penyangga" },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id as typeof filter)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                  filter === btn.id
                    ? "bg-[#0f172a] text-white shadow-xs"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <svg
            viewBox="0 0 500 360"
            className="h-auto w-full select-none"
            role="img"
            aria-label="Peta Spasial 16 Kecamatan Kota Semarang"
          >
            <defs>
              <pattern
                id="gis-grid"
                width="25"
                height="25"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 25 0 L 0 0 0 25"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="500" height="360" fill="url(#gis-grid)" />

            <path
              d="M 0 0 L 500 0 L 500 62 Q 390 78 270 68 Q 140 85 0 70 Z"
              fill="#E2E8F0"
              fillOpacity="0.45"
            />
            <text
              x="250"
              y="30"
              textAnchor="middle"
              className="fill-slate-600 text-[9.5px] font-semibold tracking-widest uppercase"
            >
              Laut Jawa • Koridor Pelabuhan Tanjungmas
            </text>

            <path
              d="M 35 88 Q 140 82 260 72 Q 390 75 455 95 L 448 215 Q 405 310 340 322 L 245 332 L 155 320 L 62 295 L 42 185 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />

            {/* Main corridor connectors */}
            <g stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3">
              <line x1="82" y1="112" x2="252" y2="148" />
              <line x1="252" y1="148" x2="412" y2="110" />
              <line x1="252" y1="148" x2="356" y2="276" />
              <line x1="252" y1="148" x2="178" y2="288" />
            </g>

            {visibleList.map((kec) => {
              const colors = CLUSTER_COLORS[kec.cluster];
              const isSelected = kec.id === selected.id;
              const isHovered = kec.id === hoveredId;
              return (
                <g
                  key={kec.id}
                  onClick={() => setSelectedId(kec.id)}
                  onMouseEnter={() => setHoveredId(kec.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer"
                >
                  {(isSelected || isHovered) && (
                    <circle
                      cx={kec.cx}
                      cy={kec.cy}
                      r={kec.r + 7}
                      fill={colors.fill}
                      fillOpacity={isSelected ? "0.14" : "0.08"}
                      stroke={colors.fill}
                      strokeWidth={isSelected ? "2" : "1.2"}
                      strokeOpacity="0.55"
                    />
                  )}
                  <circle
                    cx={kec.cx}
                    cy={kec.cy}
                    r={isSelected ? kec.r + 1 : kec.r}
                    fill={colors.fill}
                    fillOpacity={isSelected || isHovered ? 0.98 : 0.82}
                    stroke={isSelected ? "#0F172A" : "#FFFFFF"}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  <text
                    x={kec.cx}
                    y={kec.cy + 3.2}
                    textAnchor="middle"
                    className="pointer-events-none fill-white text-[9px] font-bold"
                  >
                    {kec.verifiedJobs}
                  </text>
                  <text
                    x={kec.cx}
                    y={kec.cy + kec.r + 12}
                    textAnchor="middle"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    paintOrder="stroke"
                    className={`pointer-events-none text-[9.5px] ${
                      isSelected
                        ? "fill-[#0f172a] font-bold"
                        : "fill-slate-600 font-medium"
                    }`}
                  >
                    {kec.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
            <span>Prioritas Intervensi Tinggi</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0f172a]" />
            <span>Klaster Industri (KIW/Genuk)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            <span>Klaster Kampus</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
            <span>Koridor Penyangga</span>
          </div>
        </div>
      </div>

      {/* Inspector Panel */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-5 sm:p-6">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${
                  CLUSTER_COLORS[selected.cluster].badge
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    CLUSTER_COLORS[selected.cluster].dot
                  }`}
                />
                {selected.clusterLabel}
              </span>
              <h4 className="mt-3 font-serif text-3xl font-normal text-[#0f172a]">
                Kecamatan {selected.name}
              </h4>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#0f172a]">
              <MapPin className="h-5 w-5" />
            </div>
          </div>

          {selected.growthNote && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-medium text-amber-950">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
              <span>{selected.growthNote}</span>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Users className="h-3.5 w-3.5" />
                <span>Pencari Kerja Terdidik</span>
              </div>
              <p className="mt-1 font-serif text-2xl font-normal text-[#0f172a]">
                {selected.jobSeekers.toLocaleString("id-ID")}
              </p>
              <p className="text-[11px] text-slate-500">
                Kepadatan: {selected.density}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Lowongan Terverifikasi</span>
              </div>
              <p className="mt-1 font-serif text-2xl font-normal text-[#0f172a]">
                {selected.verifiedJobs.toLocaleString("id-ID")}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: `${Math.max(6, absorptionRatio)}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] font-semibold text-slate-700">
                  {absorptionRatio}%
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Skill Gap Dominan
              </p>
              <p className="mt-1 text-sm font-medium text-[#0f172a]">
                {selected.topSkillGap}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                <GraduationCap className="h-3.5 w-3.5 text-emerald-700" />
                <span>Intervensi BLK Disnaker</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#0f172a]">
                {selected.blkRecommendation}
              </p>
            </div>
          </div>

          {onSimulateKecamatan && (
            <button
              type="button"
              onClick={() => onSimulateKecamatan(selected.name)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-xs font-medium text-white shadow-xs transition-all hover:bg-slate-800 active:scale-[0.99]"
            >
              <span>Simulasikan AI Matching untuk Kec. {selected.name}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="mb-2 text-xs font-medium text-slate-500">
            Pilih cepat kecamatan prioritas:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[
              "semarang-timur",
              "tugu",
              "tembalang",
              "genuk",
              "mijen",
              "candisari",
            ].map((id) => {
              const item = KECAMATAN_LIST.find((k) => k.id === id);
              if (!item) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    selected.id === id
                      ? "bg-[#0f172a] text-white"
                      : "border border-slate-200 bg-slate-50 text-[#0f172a] hover:bg-slate-100"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
