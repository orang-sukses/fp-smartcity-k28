import type { Metadata } from "next";
import { NotificationsPageClient } from "@/components/NotificationsPageClient";

export const metadata: Metadata = {
  title: "Notifikasi & Undangan",
  description:
    "Pusat notifikasi undangan wawancara HRD, jadwal Semarang Smart Job Fair, dan sinkronisasi sertifikat BLK Disnaker.",
};

export default function NotifikasiPage() {
  return <NotificationsPageClient />;
}

