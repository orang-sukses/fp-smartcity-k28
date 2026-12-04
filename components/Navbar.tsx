"use client";

import { useState } from "react";
import {
  BarChart3,
  Briefcase,
  Building2,
  Compass,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";

export type ActiveTab = "overview" | "talenta" | "analytics" | "mitra";

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; icon: typeof Compass }[] = [
  { id: "overview", label: "Ringkasan & Arsitektur", icon: Compass },
  { id: "talenta", label: "Portal Talenta & AI", icon: Briefcase },
  { id: "analytics", label: "Analytics & GIS 16 Kec.", icon: BarChart3 },
  { id: "mitra", label: "Portal Mitra & BKK", icon: Building2 },
];

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center px-8 py-5 lg:grid-cols-12">
        {/* Left Col: Instrument Serif Brand */}
        <div className="flex items-center justify-start lg:col-span-3">
          <button
            type="button"
            onClick={() => onTabChange("overview")}
            className="text-left focus:outline-none"
          >
            <span className="font-serif text-[28px] font-normal leading-none tracking-tight text-[#0f172a]">
              S-Talent AI<sup className="ml-0.5 text-[13px]">®</sup>
            </span>
            <p className="mt-1 text-[11px] font-medium tracking-wide text-[hsl(215,25%,32%)]">
              Kota Semarang • Smart Economy
            </p>
          </button>
        </div>

        {/* Center Col: Desktop Nav */}
        <nav
          className="hidden items-center justify-center gap-6 lg:col-span-6 lg:flex"
          aria-label="Navigasi Utama"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#000000] text-[#ffffff]"
                    : "text-[#0f172a] hover:bg-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Col: Status + Mobile Toggle */}
        <div className="flex items-center justify-end gap-3 lg:col-span-3">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-[hsl(215,25%,32%)] sm:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0f172a]" />
            <span>UU PDP AES-256 • SLA 99,5%</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-[#0f172a] hover:bg-slate-100 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-8 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onTabChange(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#000000] text-[#ffffff]"
                      : "text-[#0f172a] hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
