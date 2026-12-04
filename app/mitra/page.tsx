import type { Metadata } from "next";
import { MitraPageClient } from "@/components/MitraPageClient";

export const metadata: Metadata = {
  title: "Portal Mitra Industri & BKK",
  description:
    "Unggah lowongan kerja terverifikasi SKKNI, insentif Smart Partner Pemkot Semarang, sinergi BKK kampus, dan roadmap implementasi 12 bulan.",
};

export default function MitraPage() {
  return <MitraPageClient />;
}

