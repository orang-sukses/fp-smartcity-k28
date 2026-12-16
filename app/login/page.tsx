import type { Metadata } from "next";
import { AuthPageClient } from "@/components/AuthPageClient";

export const metadata: Metadata = {
  title: "Masuk & Daftar Akun",
  description:
    "Login atau daftar akun S-Talent AI dengan email dan password terintegrasi database PostgreSQL NeonDB.",
};

export default function LoginPage() {
  return <AuthPageClient />;
}

