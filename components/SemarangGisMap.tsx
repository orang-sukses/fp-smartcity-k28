"use client";

import { useState } from "react";
import { KECAMATAN_LIST, KecamatanData } from "@/lib/stalent-data";
import { MapPin, Users, Briefcase, GraduationCap, AlertTriangle } from "lucide-react";

const CLUSTER_COLORS: Record<
  KecamatanData["cluster"],
  { fill: string; stroke: string; badge: string; dot: string }
> = {
  prioritas: {
    fill: "#DC2626",
    stroke: "#991B1B",
    badge: "bg-red-50 text-red-700 ring-red-200",
    dot: "bg-red-600",
  },
  industri: {
    fill: "#2563EB",
    stroke: "#1E40AF",
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    dot: "bg-blue-600",
  },
  kampus: {
    fill: "#059669",
    stroke: "#065F46",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    dot: "bg-emerald-600",
  },
  penyangga: {
    fill: "#D97706",
    stroke: "#92400E",
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-600",
  },
};

export function SemarangGisMap() {
  const [selectedId, setSelectedId] = useState<string>("semarang-timur");
  const [filter, setFilter] = useState<"all" | KecamatanData["cluster"]>("all");

  const selected =
    KECAMATAN_LIST.find((k) => k.id === selectedId) ?? KECAMATAN_LIST[0];

  const visibleList =
    filter === "all"
      ? KECAMATAN_LIST
      : KECAMATAN_LIST.filter((k) => k.cluster === filter);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Map Canvas */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-7 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Peta GIS Spasial: 16 Kecamatan Kota Semarang
            </h3>
            <p className="text-xs text-slate-500">
              Klik titik kecamatan untuk melihat konsentrasi pencari kerja &amp; rekomendasi BLK
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "Semua (16)" },
              { id: "prioritas", label: "Prioritas Padat" },
              { id: "industri", label: "Industri" },
              { id: "kampus", label: "Kampus" },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id as typeof filter)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  filter === btn.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schematic SVG GIS Map */}
        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <svg
            viewBox="0 0 500 360"
            className="h-auto w-full select-none"
            role="img"
            aria-label="Peta Spasial 16 Kecamatan Kota Semarang"
          >
            {/* Background Grid & Coastline */}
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
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>
            <rect width="500" height="360" fill="url(#gis-grid)" />

            {/* Laut Jawa (North) */}
            <path
              d="M 0 0 L 500 0 L 500 62 Q 390 78 270 68 Q 140 85 0 70 Z"
              fill="#E0F2FE"
            />
            <text
              x="250"
              y="30"
              textAnchor="middle"
              className="fill-sky-700 text-[11px] font-semibold tracking-widest uppercase"
            >
              Laut Jawa • Koridor Pelabuhan Tanjungmas
            </text>

            {/* Semarang Boundary Silhouette */}
            <path
              d="M 35 88 Q 140 82 260 72 Q 390 75 455 95 L 448 215 Q 405 310 340 322 L 245 332 L 155 320 L 62 295 L 42 185 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="4 3"
            />

            {/* Connecting Corridor Lines */}
            <line
              x1="82"
              y1="112"
              x2="252"
              y2="148"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1="252"
              y1="148"
              x2="412"
              y2="110"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1="252"
              y1="148"
              x2="356"
              y2="276"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1="252"
              y1="148"
              x2="178"
              y2="288"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Kecamatan Nodes */}
            {visibleList.map((kec) => {
              const colors = CLUSTER_COLORS[kec.cluster];
              const isSelected = kec.id === selected.id;
              return (
                <g
                  key={kec.id}
                  onClick={() => setSelectedId(kec.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={kec.cx}
                      cy={kec.cy}
                      r={kec.r + 7}
                      fill="none"
                      stroke={colors.fill}
                      strokeWidth="2"
                      strokeOpacity="0.45"
                    />
                  )}
                  <circle
                    cx={kec.cx}
                    cy={kec.cy}
                    r={kec.r}
                    fill={colors.fill}
                    fillOpacity={isSelected ? 0.95 : 0.78}
                    stroke={isSelected ? "#0F172A" : "#FFFFFF"}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  <text
                    x={kec.cx}
                    y={kec.cy + 3}
                    textAnchor="middle"
                    className="fill-white text-[9px] font-bold pointer-events-none"
                  >
                    {kec.verifiedJobs}
                  </text>
                  <text
                    x={kec.cx}
                    y={kec.cy + kec.r + 12}
                    textAnchor="middle"
                    className={`text-[9.5px] font-semibold pointer-events-none ${
                      isSelected ? "fill-slate-900" : "fill-slate-600"
                    }`}
                  >
                    {kec.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
            <span>Prioritas Intervensi Tinggi (Padat)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            <span>Klaster Kawasan Industri (KIW/Genuk)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            <span>Klaster Kampus &amp; Tumbuh Cepat</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
            <span>Koridor Penyangga</span>
          </div>
        </div>
      </div>

      {/* Inspector Panel */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5 sm:p-6">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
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
              <h4 className="mt-3 text-xl font-bold text-slate-900">
                Kecamatan {selected.name}
              </h4>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <MapPin className="h-5 w-5" />
            </div>
          </div>

          {selected.growthNote && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-2 text-xs font-medium text-sky-800 ring-1 ring-sky-200">
              <AlertTriangle className="h-4 w-4 shrink-0 text-sky-600" />
              <span>{selected.growthNote}</span>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Users className="h-3.5 w-3.5" />
                <span>Pencari Kerja Terdidik</span>
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                {selected.jobSeekers.toLocaleString("id-ID")}
              </p>
              <p className="text-[11px] text-slate-500">
                Kepadatan: {selected.density}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Lowongan Terverifikasi</span>
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-sky-700">
                {selected.verifiedJobs.toLocaleString("id-ID")}
              </p>
              <p className="text-[11px] text-slate-500">
                Rasio Terserap: {Math.round((selected.verifiedJobs / selected.jobSeekers) * 100)}%
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                Skill Gap Dominan
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {selected.topSkillGap}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-800">
                <GraduationCap className="h-4 w-4" />
                <span>Intervensi BLK Disnaker</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {selected.blkRecommendation}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Selector Chips */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="mb-2 text-xs font-medium text-slate-500">
            Pilih cepat kecamatan prioritas:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["semarang-timur", "tugu", "tembalang", "genuk", "mijen", "candisari"].map(
              (id) => {
                const item = KECAMATAN_LIST.find((k) => k.id === id);
                if (!item) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedId(id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      selected.id === id
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

