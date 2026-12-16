"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Check,
  MessageSquare,
  Users,
  X,
} from "lucide-react";
import { useSTalent } from "./STalentProvider";

interface InvitationItem {
  id: string;
  sender: string;
  logoSrc: string;
  role: string;
  detail: string;
  category: "people" | "jobs";
  verified: boolean;
}

const INITIAL_INVITATIONS: InvitationItem[] = [
  {
    id: "inv-1",
    sender: "HRD PT KIW Semarang",
    logoSrc: "/images/partners/kiw.jpg",
    role: "Smart Partner Pemkot • Kec. Tugu",
    detail: "Mengundang Anda mengikuti wawancara Data Analyst Junior (Match >= 75%).",
    category: "people",
    verified: true,
  },
  {
    id: "inv-2",
    sender: "BLK Disnaker Kota Semarang",
    logoSrc: "/images/partners/semarang.png",
    role: "Pelatihan Vokasi APBD",
    detail: "Kuota prioritas Bootcamp Cloud & Cybersecurity untuk domisili Semarang Timur.",
    category: "jobs",
    verified: true,
  },
];

export function NotificationsPageClient() {
  const { notifications } = useSTalent();
  const [activeTab, setActiveTab] = useState<"people" | "jobs">("people");
  const [invitationStatus, setInvitationStatus] = useState<
    Record<string, "accepted" | "declined">
  >({});

  const visibleInvitations = INITIAL_INVITATIONS.filter(
    (inv) => activeTab === "people" || inv.category === "jobs"
  );

  const pendingCount = visibleInvitations.filter(
    (inv) => !invitationStatus[inv.id]
  ).length;

  return (
    <main className="mx-auto w-full max-w-[920px] flex-1 px-5 pt-24 pb-16 sm:px-8">
      {/* Top Bar matching Reference Right Screen */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="Kembali ke Beranda"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE8F3] bg-white text-[#0F172A] transition-colors hover:border-[#0A74B8] hover:text-[#0A74B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
          >
            <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Notifikasi
            </h1>
            <p className="text-xs text-slate-500">
              Undangan wawancara HRD, jadwal Job Fair, dan sinkronisasi BLK Disnaker
            </p>
          </div>
        </div>
      </div>

      {/* Segmented Tabs: Mitra & HRD (People) vs Lowongan & BLK (Jobs) */}
      <div
        role="tablist"
        aria-label="Filter kategori notifikasi"
        className="mb-8 inline-flex rounded-full border border-[#DCE8F3] bg-white p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "people"}
          onClick={() => setActiveTab("people")}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
            activeTab === "people"
              ? "bg-[#0A74B8] text-white"
              : "text-slate-600 hover:bg-[#E6F3FC] hover:text-[#0A74B8]"
          }`}
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Mitra &amp; HRD</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "jobs"}
          onClick={() => setActiveTab("jobs")}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
            activeTab === "jobs"
              ? "bg-[#0A74B8] text-white"
              : "text-slate-600 hover:bg-[#E6F3FC] hover:text-[#0A74B8]"
          }`}
        >
          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Lowongan &amp; BLK</span>
        </button>
      </div>

      {/* Section 1: Undangan Baru ("New Invitations [02]") */}
      <section className="mb-8">
        <div className="mb-3.5 flex items-center gap-2.5">
          <h2 className="text-base font-bold text-[#0F172A]">Undangan Baru</h2>
          <span className="rounded-md bg-[#EF4444] px-2 py-0.5 font-mono text-xs font-bold text-white">
            {String(pendingCount).padStart(2, "0")}
          </span>
        </div>

        <div className="space-y-3">
          {visibleInvitations.map((inv) => {
            const status = invitationStatus[inv.id];
            return (
              <div
                key={inv.id}
                className="surface-card flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#DCE8F3] bg-white p-1">
                    <Image
                      src={inv.logoSrc}
                      alt={`Logo ${inv.sender}`}
                      width={44}
                      height={44}
                      className="h-full w-full rounded-full object-contain"
                    />
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-[#0F172A]">
                        {inv.sender}
                      </span>
                      {inv.verified && (
                        <BadgeCheck
                          className="h-4 w-4 shrink-0 fill-[#0A74B8] text-white"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{inv.role}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {inv.detail}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {status === "accepted" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F3FC] px-3.5 py-2 text-xs font-semibold text-[#0A74B8]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Diterima
                    </span>
                  ) : status === "declined" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-600">
                      Ditolak
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setInvitationStatus((prev) => ({
                            ...prev,
                            [inv.id]: "declined",
                          }))
                        }
                        aria-label={`Tolak undangan dari ${inv.sender}`}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#DCE8F3] bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tolak</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setInvitationStatus((prev) => ({
                            ...prev,
                            [inv.id]: "accepted",
                          }))
                        }
                        aria-label={`Terima undangan dari ${inv.sender}`}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[#0A74B8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#085f99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Terima</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Minggu Ini ("This Week" live feed from STalentProvider) */}
      <section>
        <div className="mb-3.5 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0F172A]">Minggu Ini</h2>
          <Link
            href="/talenta"
            className="text-xs font-semibold text-[#0A74B8] hover:underline"
          >
            Kelola lamaran di Portal Talenta
          </Link>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="surface-card rounded-2xl p-4 sm:p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0F172A]">{n.title}</h3>
                <span className="shrink-0 text-[11px] font-medium text-slate-500">
                  {n.time}
                </span>
              </div>
              <div className="mt-2 rounded-xl border border-[#E6EFF8] bg-[#F8FBFF] p-3 text-xs leading-relaxed text-slate-700">
                {n.detail}
              </div>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A74B8]">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{n.channel}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

