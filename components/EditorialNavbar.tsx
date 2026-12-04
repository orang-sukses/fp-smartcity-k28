"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Beranda", shortCode: "01" },
  { href: "/talenta", label: "AI Matching", shortCode: "02" },
  { href: "/gis", label: "GIS 16 Kec.", shortCode: "03" },
  { href: "/mitra", label: "Mitra & BKK", shortCode: "04" },
  { href: "/arsitektur", label: "Arsitektur", shortCode: "05" },
];

export function EditorialNavbar() {
  const pathname = usePathname();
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? "border-b border-slate-200/80 bg-white/92 shadow-[0_1px_12px_rgba(15,23,42,0.04)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 transition-all duration-300 sm:px-8 ${
          isSolid ? "py-3.5" : "py-5"
        }`}
      >
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="rounded-md font-serif text-[26px] font-normal leading-none tracking-tight text-[#0f172a] focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 sm:text-[29px]"
          >
            S-Talent AI<sup className="ml-0.5 text-[13px]">®</sup>
          </Link>
          <span className="hidden rounded-full border border-slate-300/80 bg-white/75 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-slate-700 uppercase backdrop-blur-xs lg:inline-flex">
            Semarang
          </span>
        </div>

        {/* Center: Multi-page Route Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center justify-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                  isActive
                    ? "bg-[#0f172a] text-white shadow-xs"
                    : "text-[#0f172a]/80 hover:bg-slate-900/5 hover:text-[#0f172a]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center justify-end gap-2.5">
          <Link
            href="/talenta"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-4 py-2 text-[13px] font-medium text-white shadow-xs transition-all duration-200 hover:bg-slate-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 sm:px-5 sm:py-2.5"
          >
            <span>Mulai AI Matching</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-slate-300/80 bg-white/80 p-2 text-[#0f172a] backdrop-blur-xs transition-colors hover:bg-white md:hidden"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-6 py-4 shadow-lg backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-[14px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#0f172a] text-white"
                      : "text-[#0f172a] hover:bg-slate-100"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`font-mono text-xs ${
                      isActive ? "text-emerald-400" : "text-slate-400"
                    }`}
                  >
                    {link.shortCode}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
