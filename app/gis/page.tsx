import type { Metadata } from "next";
import { GisPageClient } from "@/components/GisPageClient";

export const metadata: Metadata = {
  title: "Analytics & GIS 16 Kecamatan",
  description:
    "Dashboard Eksekutif Disnaker & Pemkot Semarang: peta GIS spasial 16 kecamatan, pemetaan skill gap industri, dan pelaporan Tracer Study 3–6 bulan.",
};

export default function GisPage() {
  return <GisPageClient />;
}

