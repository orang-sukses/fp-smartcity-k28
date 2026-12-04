"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export type ActiveTab = "overview" | "talenta" | "analytics" | "mitra";

interface EditorialNavbarProps {
  activeTab: ActiveTab;
  onSelectSection: (tab: ActiveTab) => void;
}

const NAV_LINKS: { id: ActiveTab; label: string }[] = [
  { id: "overview", label: "Ringkasan" },
  { id: "talenta", label: "AI Matching" },
  { id: "analytics", label: "GIS 16 Kec." },
  { id: "mitra", label: "Mitra & BKK" },
];

export function EditorialNavbar({
  activeTab,
  onSelectSection,
}: EditorialNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (tab: ActiveTab) => {
    setMobileOpen(false);
    onSelectSection(tab);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center px-8 py-6 md:grid-cols-3">
        {/* Left Col: Instrument Serif Brand Logo */}
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMobileOpen(false);
            }}
            className="font-serif text-[30px] font-normal leading-none tracking-tight text-[#0f172a] focus:outline-none"
          >
            S-Talent AI<sup className="ml-0.5 text-[14px]">®</sup>
          </button>
        </div>

        {/* Center Col: 4 Links (Hidden on Mobile) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center justify-center gap-[40px] md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = scrolled && activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`whitespace-nowrap text-[14px] font-medium transition-opacity duration-200 ${
                  isActive
                    ? "text-[#0f172a] underline decoration-[#0f172a] underline-offset-8"
                    : "text-[#0f172a] hover:opacity-65"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Col: Pill Action Button + Mobile Toggle */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => handleNavClick("talenta")}
            className="rounded-full bg-[#000000] px-[24px] py-[10px] text-[14px] font-medium text-[#ffffff] transition-transform duration-200 ease-in-out hover:scale-[1.03]"
          >
            Find my dream
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-slate-300/80 bg-white/70 p-2 text-[#0f172a] backdrop-blur-xs md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-8 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`rounded-full px-4 py-2.5 text-left text-[14px] font-medium ${
                  activeTab === link.id
                    ? "bg-[#000000] text-[#ffffff]"
                    : "text-[#0f172a] hover:bg-slate-100"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

