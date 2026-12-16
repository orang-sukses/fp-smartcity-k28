"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Briefcase,
  Building2,
  Home,
  Layers,
  LogIn,
  LogOut,
  Map,
  Menu,
  Newspaper,
  Plus,
  User,
  X,
} from "lucide-react";
import { useSTalent } from "./STalentProvider";
import { STalentLogo } from "./STalentLogo";

const NAV_LINKS = [
  { href: "/", label: "Beranda", shortCode: "01", icon: Home },
  { href: "/feed", label: "Feed & Live", shortCode: "02", icon: Newspaper },
  { href: "/talenta", label: "AI Matching", shortCode: "03", icon: Briefcase },
  { href: "/gis", label: "GIS 16 Kec.", shortCode: "04", icon: Map },
  { href: "/mitra", label: "Mitra & BKK", shortCode: "05", icon: Building2 },
  { href: "/arsitektur", label: "Arsitektur", shortCode: "06", icon: Layers },
];

export function EditorialNavbar() {
  const pathname = usePathname();
  const { notifications, authUser, logout } = useSTalent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const isSolid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Glass surface #1 (R-10 dose cap): Top Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          isSolid
            ? "border-b border-[#DCE8F3] bg-white/92 backdrop-blur-md"
            : "bg-gradient-to-b from-[#D8EEFE]/90 to-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 transition-all duration-200 sm:px-8 ${
            isSolid ? "py-3" : "py-4"
          }`}
        >
          {/* Left: Clean Brand Logo Mark + Wordmark */}
          <div className="flex items-center">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="group rounded-full transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] focus-visible:ring-offset-2"
            >
              <STalentLogo size="md" />
            </Link>
          </div>

          {/* Center: Solid Pill Navigation (no extra blur) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center justify-center gap-1 rounded-full border border-[#DCE8F3] bg-white p-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
                    isActive
                      ? "bg-[#0A74B8] text-white"
                      : "text-slate-600 hover:bg-[#E6F3FC] hover:text-[#0A74B8]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary Auth CTA */}
          <div className="flex items-center justify-end gap-2">

            {authUser ? (
              <div className="hidden items-center gap-1.5 sm:inline-flex">
                <Link
                  href="/talenta"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE4F7] bg-[#E6F3FC] px-3.5 py-2 text-xs font-semibold text-[#0A74B8] transition-colors hover:bg-[#0A74B8] hover:text-white"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="max-w-[110px] truncate">{authUser.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => void logout()}
                  aria-label="Keluar akun"
                  title="Keluar akun"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE8F3] bg-white text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="hidden items-center gap-1.5 rounded-full bg-[#0A74B8] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#085f99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] focus-visible:ring-offset-2 sm:inline-flex"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Masuk</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE8F3] bg-white text-[#0F172A] transition-colors hover:bg-[#E6F3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] md:hidden"
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (solid white, no extra blur) */}
        {mobileOpen && (
          <div className="border-t border-[#DCE8F3] bg-white px-5 py-4 shadow-md md:hidden">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-left text-[14px] font-semibold transition-colors ${
                      isActive
                        ? "bg-[#0A74B8] text-white"
                        : "text-[#0F172A] hover:bg-[#E6F3FC]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{link.label}</span>
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isActive ? "text-sky-100" : "text-slate-400"
                      }`}
                    >
                      {link.shortCode}
                    </span>
                  </Link>
                );
              })}
              <Link
                href="/notifikasi"
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-left text-[14px] font-semibold transition-colors ${
                  pathname.startsWith("/notifikasi")
                    ? "bg-[#0A74B8] text-white"
                    : "text-[#0F172A] hover:bg-[#E6F3FC]"
                }`}
              >
                <span>Notifikasi</span>
                <span className="rounded-md bg-[#EF4444] px-2 py-0.5 font-mono text-xs font-bold text-white">
                  {notifications.length}
                </span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Glass surface #2 (R-10 dose cap): Mobile Floating Bottom Dock */}
      <nav
        aria-label="Navigasi Bawah Mobile"
        className="fixed bottom-3 left-3 right-3 z-50 mx-auto flex max-w-md items-center justify-around rounded-full border border-[#D4E7F7] bg-white/95 px-3 py-2 shadow-[0_10px_28px_-6px_rgba(10,116,184,0.22)] backdrop-blur-md md:hidden"
      >
        <Link
          href="/"
          className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-2 text-[10px] font-semibold ${
            pathname === "/" ? "text-[#0A74B8]" : "text-slate-600"
          }`}
        >
          <Home className="h-4.5 w-4.5" aria-hidden="true" />
          <span>Home</span>
        </Link>
        <Link
          href="/gis"
          className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-2 text-[10px] font-semibold ${
            pathname.startsWith("/gis") ? "text-[#0A74B8]" : "text-slate-600"
          }`}
        >
          <Map className="h-4.5 w-4.5" aria-hidden="true" />
          <span>GIS</span>
        </Link>

        <Link
          href="/talenta"
          aria-label="Mulai AI Matching"
          className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#0A74B8] text-white shadow-[0_8px_18px_rgba(10,116,184,0.38)] ring-4 ring-white transition-transform active:scale-95"
        >
          <Plus className="h-6 w-6" aria-hidden="true" />
        </Link>

        <Link
          href="/notifikasi"
          className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-2 text-[10px] font-semibold ${
            pathname.startsWith("/notifikasi")
              ? "text-[#0A74B8]"
              : "text-slate-600"
          }`}
        >
          <Bell className="h-4.5 w-4.5" aria-hidden="true" />
          <span>Notif</span>
        </Link>
        <Link
          href="/mitra"
          className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-2 text-[10px] font-semibold ${
            pathname.startsWith("/mitra") ? "text-[#0A74B8]" : "text-slate-600"
          }`}
        >
          <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
          <span>Mitra</span>
        </Link>
      </nav>
    </>
  );
}
