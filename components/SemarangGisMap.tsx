"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { KECAMATAN_LIST, KecamatanData } from "@/lib/stalent-data";
import {
  getSemarangBoundaryGeoJson,
  getSemarangDistrictsGeoJson,
  getSemarangPointsGeoJson,
} from "@/lib/semarang-gis-geojson";
import {
  AlertTriangle,
  ArrowRight,
  Box,
  Briefcase,
  Compass,
  GraduationCap,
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

const SEMARANG_CENTER: [number, number] = [110.4203, -6.9932];

export function SemarangGisMap({ onSimulateKecamatan }: SemarangGisMapProps) {
  const [selectedId, setSelectedId] = useState<string>("semarang-timur");
  const [filter, setFilter] = useState<"all" | KecamatanData["cluster"]>("all");
  const [is3D, setIs3D] = useState<boolean>(true);
  const [mapReady, setMapReady] = useState<boolean>(false);
  const [mapError, setMapError] = useState<string | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  const selected =
    KECAMATAN_LIST.find((k) => k.id === selectedId) ?? KECAMATAN_LIST[0];

  const absorptionRatio = Math.min(
    100,
    Math.round((selected.verifiedJobs / selected.jobSeekers) * 100)
  );

  // Initialize Real 3D MapLibre GL Map (OpenFreeMap Liberty 3D Buildings)
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Explicitly point MapLibre worker to static asset for Next.js Turbopack
    maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: SEMARANG_CENTER,
      zoom: 12.2,
      pitch: 55,
      bearing: -16,
    });

    map.addControl(
      new maplibregl.NavigationControl({ visualizePitch: true }),
      "top-right"
    );

    map.on("load", () => {
      setMapError(null);

      // Area poligon 16 kecamatan + garis batas Kota Semarang
      map.addSource("semarang-districts", {
        type: "geojson",
        data: getSemarangDistrictsGeoJson(),
      });

      map.addSource("semarang-city-boundary", {
        type: "geojson",
        data: getSemarangBoundaryGeoJson(),
      });

      map.addSource("semarang-points", {
        type: "geojson",
        data: getSemarangPointsGeoJson(),
      });

      map.addLayer({
        id: "semarang-districts-fill",
        type: "fill",
        source: "semarang-districts",
        paint: {
          "fill-color": ["get", "color"],
          "fill-opacity": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            0.24,
            0.09,
          ],
        },
      });

      map.addLayer({
        id: "semarang-districts-line",
        type: "line",
        source: "semarang-districts",
        paint: {
          "line-color": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            "#0A74B8",
            ["get", "color"],
          ],
          "line-width": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            2.75,
            1.25,
          ],
          "line-opacity": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            0.95,
            0.55,
          ],
        },
      });

      map.addLayer({
        id: "semarang-city-outline",
        type: "line",
        source: "semarang-city-boundary",
        paint: {
          "line-color": "#0F172A",
          "line-width": 2.25,
          "line-dasharray": [3, 2],
          "line-opacity": 0.78,
        },
      });

      // Lingkaran titik pusat kecamatan
      map.addLayer({
        id: "semarang-points-circle",
        type: "circle",
        source: "semarang-points",
        paint: {
          "circle-color": ["get", "color"],
          "circle-radius": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            17,
            13,
          ],
          "circle-stroke-color": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            "#0A74B8",
            "#FFFFFF",
          ],
          "circle-stroke-width": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            3.5,
            2,
          ],
        },
      });

      // Angka lowongan di dalam lingkaran
      map.addLayer({
        id: "semarang-points-count",
        type: "symbol",
        source: "semarang-points",
        layout: {
          "text-field": ["to-string", ["get", "verifiedJobs"]],
          "text-size": 10,
          "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
          "text-allow-overlap": true,
          "text-ignore-placement": true,
        },
        paint: {
          "text-color": "#FFFFFF",
        },
      });

      // Label nama kecamatan (otomatis anti-tumpuk oleh MapLibre collision engine)
      map.addLayer({
        id: "semarang-points-label",
        type: "symbol",
        source: "semarang-points",
        layout: {
          "text-field": ["get", "name"],
          "text-size": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            12,
            11,
          ],
          "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
          "text-variable-anchor": ["bottom", "top", "left", "right"],
          "text-radial-offset": 1.45,
          "text-padding": 6,
          "text-allow-overlap": false,
          "text-optional": true,
          "symbol-sort-key": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            0,
            ["get", "priorityOrder"],
          ],
        },
        paint: {
          "text-color": [
            "case",
            ["==", ["get", "id"], "semarang-timur"],
            "#0A74B8",
            "#0F172A",
          ],
          "text-halo-color": "#FFFFFF",
          "text-halo-width": 2.2,
          "text-halo-blur": 0.5,
        },
      });

      const handleFeatureClick = (e: maplibregl.MapLayerMouseEvent) => {
        const clickedId = e.features?.[0]?.properties?.id;
        if (typeof clickedId === "string") {
          setSelectedId(clickedId);
        }
      };

      map.on("click", "semarang-points-circle", handleFeatureClick);
      map.on("click", "semarang-points-label", handleFeatureClick);
      map.on("click", "semarang-districts-fill", handleFeatureClick);

      for (const layerId of [
        "semarang-points-circle",
        "semarang-points-label",
        "semarang-districts-fill",
      ]) {
        map.on("mouseenter", layerId, () => {
          map.getCanvas().style.cursor = "pointer";
        });
        map.on("mouseleave", layerId, () => {
          map.getCanvas().style.cursor = "";
        });
      }

      setMapReady(true);
    });

    map.on("error", (e) => {
      const msg = e?.error?.message ?? "";
      if (msg.toLowerCase().includes("worker")) {
        setMapError("Gagal memuat worker peta 3D. Silakan muat ulang halaman.");
      }
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Sync 3D Pitch Toggle
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({
      pitch: is3D ? 55 : 0,
      bearing: is3D ? -16 : 0,
      duration: 600,
    });
  }, [is3D]);

  // Sync district polygon highlight, points, & cluster filter
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const clusterFilter: maplibregl.FilterSpecification | null =
      filter === "all" ? null : ["==", ["get", "cluster"], filter];

    if (map.getLayer("semarang-districts-fill")) {
      map.setFilter("semarang-districts-fill", clusterFilter);
      map.setPaintProperty("semarang-districts-fill", "fill-opacity", [
        "case",
        ["==", ["get", "id"], selected.id],
        0.24,
        0.09,
      ]);
    }

    if (map.getLayer("semarang-districts-line")) {
      map.setFilter("semarang-districts-line", clusterFilter);
      map.setPaintProperty("semarang-districts-line", "line-color", [
        "case",
        ["==", ["get", "id"], selected.id],
        "#0A74B8",
        ["get", "color"],
      ]);
      map.setPaintProperty("semarang-districts-line", "line-width", [
        "case",
        ["==", ["get", "id"], selected.id],
        2.75,
        1.25,
      ]);
      map.setPaintProperty("semarang-districts-line", "line-opacity", [
        "case",
        ["==", ["get", "id"], selected.id],
        0.95,
        0.55,
      ]);
    }

    if (map.getLayer("semarang-points-circle")) {
      map.setFilter("semarang-points-circle", clusterFilter);
      map.setPaintProperty("semarang-points-circle", "circle-radius", [
        "case",
        ["==", ["get", "id"], selected.id],
        17,
        13,
      ]);
      map.setPaintProperty("semarang-points-circle", "circle-stroke-color", [
        "case",
        ["==", ["get", "id"], selected.id],
        "#0A74B8",
        "#FFFFFF",
      ]);
      map.setPaintProperty("semarang-points-circle", "circle-stroke-width", [
        "case",
        ["==", ["get", "id"], selected.id],
        3.5,
        2,
      ]);
    }

    if (map.getLayer("semarang-points-count")) {
      map.setFilter("semarang-points-count", clusterFilter);
    }

    if (map.getLayer("semarang-points-label")) {
      map.setFilter("semarang-points-label", clusterFilter);
      map.setLayoutProperty("semarang-points-label", "text-size", [
        "case",
        ["==", ["get", "id"], selected.id],
        12,
        11,
      ]);
      map.setLayoutProperty("semarang-points-label", "symbol-sort-key", [
        "case",
        ["==", ["get", "id"], selected.id],
        0,
        ["get", "priorityOrder"],
      ]);
      map.setPaintProperty("semarang-points-label", "text-color", [
        "case",
        ["==", ["get", "id"], selected.id],
        "#0A74B8",
        "#0F172A",
      ]);
    }
  }, [mapReady, selected.id, filter]);

  // Smooth flyTo when selecting a kecamatan
  const handleSelectKecamatan = (kec: KecamatanData) => {
    setSelectedId(kec.id);
    const map = mapRef.current;
    if (map) {
      map.flyTo({
        center: [kec.lng, kec.lat],
        zoom: 13.8,
        pitch: is3D ? 58 : 0,
        bearing: is3D ? -18 : 0,
        duration: 850,
      });
    }
  };

  const handleResetView = () => {
    const map = mapRef.current;
    if (map) {
      map.flyTo({
        center: SEMARANG_CENTER,
        zoom: 12.2,
        pitch: is3D ? 55 : 0,
        bearing: is3D ? -16 : 0,
        duration: 800,
      });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Real 3D Map Canvas */}
      <div className="surface-card rounded-2xl p-5 lg:col-span-7 sm:p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-[#0F172A]">
              Peta 3D GIS Spasial: 16 Kecamatan Kota Semarang
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Peta interaktif 3D Kota Semarang (geser, zoom, atau klik kanan untuk memutar sudut 3D)
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIs3D((prev) => !prev)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
                is3D
                  ? "bg-[#0A74B8] text-white"
                  : "bg-[#EEF3F8] text-slate-700 hover:bg-[#E6F3FC]"
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{is3D ? "Mode 3D Aktif" : "Mode 2D"}</span>
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE8F3] bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-[#EEF3F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
            >
              <Compass className="h-3.5 w-3.5 text-[#0A74B8]" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Cluster Filter Chips */}
        <div className="mb-4 flex flex-wrap gap-1.5">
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
              className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
                filter === btn.id
                  ? "bg-[#0A74B8] text-white"
                  : "bg-[#EEF3F8] text-slate-600 hover:bg-[#E6F3FC] hover:text-[#0A74B8]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* MapLibre 3D Container */}
        <div className="relative h-[430px] w-full overflow-hidden rounded-xl border border-[#DCE8F3] bg-[#E6F3FC] sm:h-[480px]">
          <div ref={mapContainerRef} className="h-full w-full" />
          {!mapReady && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F4F8FC]/90 px-4 text-center text-xs font-semibold text-[#0A74B8]">
              <span>
                {mapError ?? "Memuat Peta 3D Kota Semarang..."}
              </span>
            </div>
          )}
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
      <div className="surface-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-5 sm:p-6">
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
              <h4 className="mt-3 text-2xl font-bold text-[#0F172A]">
                Kecamatan {selected.name}
              </h4>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                GPS: {selected.lat.toFixed(4)}, {selected.lng.toFixed(4)}
              </p>
            </div>
            <Image
              src="/images/icon-gis-map.png"
              alt="Ikon Peta Kecamatan"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 object-contain"
            />
          </div>

          {selected.growthNote && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-medium text-amber-950">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <span>{selected.growthNote}</span>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 divide-x divide-[#E2ECF5] border-y border-[#E2ECF5] py-4">
            <div className="pr-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Users className="h-3.5 w-3.5 text-[#0A74B8]" aria-hidden="true" />
                <span>Pencari Kerja Terdidik</span>
              </div>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#0F172A]">
                {selected.jobSeekers.toLocaleString("id-ID")}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Kepadatan: {selected.density}
              </p>
            </div>

            <div className="pl-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Briefcase className="h-3.5 w-3.5 text-[#0A74B8]" aria-hidden="true" />
                <span>Lowongan Terverifikasi</span>
              </div>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#0F172A]">
                {selected.verifiedJobs.toLocaleString("id-ID")}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#EEF3F8]">
                  <div
                    className="h-full rounded-full bg-[#0A74B8]"
                    style={{ width: `${Math.max(6, absorptionRatio)}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] font-bold text-[#0A74B8]">
                  {absorptionRatio}%
                </span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#E2ECF5]">
            <div className="py-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Skill Gap Dominan
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                {selected.topSkillGap}
              </p>
            </div>

            <div className="py-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#0A74B8]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Intervensi BLK Disnaker</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                {selected.blkRecommendation}
              </p>
            </div>
          </div>

          {onSimulateKecamatan && (
            <button
              type="button"
              onClick={() => onSimulateKecamatan(selected.name)}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0A74B8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#085f99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] focus-visible:ring-offset-2"
            >
              <span>Simulasikan AI Matching untuk Kec. {selected.name}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-5 border-t border-[#EEF3F8] pt-4">
          <p className="mb-2 text-xs font-semibold text-slate-500">
            Terbang ke kecamatan prioritas:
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
                  onClick={() => handleSelectKecamatan(item)}
                  className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
                    selected.id === id
                      ? "bg-[#0A74B8] text-white"
                      : "bg-[#EEF3F8] text-[#0F172A] hover:bg-[#E6F3FC] hover:text-[#0A74B8]"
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
