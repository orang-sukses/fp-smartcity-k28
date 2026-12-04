import type { Metadata } from "next";
import { TalentPageClient } from "@/components/TalentPageClient";

export const metadata: Metadata = {
  title: "Portal Talenta & AI Job Matching",
  description:
    "Simulasi AI Smart Job-Matching (Cosine Similarity & SKKNI) dan rekomendasi pelatihan vokasi BLK Disnaker Kota Semarang.",
};

export default function TalentaPage() {
  return <TalentPageClient />;
}

