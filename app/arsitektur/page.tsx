import type { Metadata } from "next";
import { ArchitectureSection } from "@/components/ArchitectureSection";

export const metadata: Metadata = {
  title: "Arsitektur Sistem & Metodologi",
  description:
    "Arsitektur 4 lapis Managed Public Cloud Region Jakarta, alur kerja AI End-to-End, serta analisis keputusan APKL, USG, dan AHP.",
};

export default function ArsitekturPage() {
  return <ArchitectureSection />;
}

