"use client";

import { useState } from "react";
import { JOB_LISTINGS, JobListing } from "@/lib/stalent-data";
import { ActiveTab, EditorialNavbar } from "./EditorialNavbar";
import { EditorialHero } from "./EditorialHero";
import { Footer } from "./Footer";
import { OverviewSection } from "./OverviewSection";
import { TalentPortalSection } from "./TalentPortalSection";
import { AnalyticsSection } from "./AnalyticsSection";
import { PartnerPortalSection } from "./PartnerPortalSection";

export function STalentApp() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [jobs, setJobs] = useState<JobListing[]>(JOB_LISTINGS);

  const handleAddJob = (newJob: JobListing) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const scrollToWorkspace = () => {
    if (typeof window !== "undefined") {
      const el = document.getElementById("platform-workspace");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleSelectSection = (tab: ActiveTab) => {
    setActiveTab(tab);
    scrollToWorkspace();
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0f172a]">
      <EditorialNavbar
        activeTab={activeTab}
        onSelectSection={handleSelectSection}
      />

      <EditorialHero onSelectSection={handleSelectSection} />

      <div
        id="platform-workspace"
        className="flex flex-1 flex-col scroll-mt-20 bg-slate-50/50"
      >
        {/* Subtle Editorial Section Switcher Pill Bar */}
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-8 py-4">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "overview", label: "01. Ringkasan & Arsitektur" },
                { id: "talenta", label: "02. Portal Talenta & AI" },
                { id: "analytics", label: "03. Analytics & GIS 16 Kec." },
                { id: "mitra", label: "04. Portal Mitra & BKK" },
              ].map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id as ActiveTab)}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#000000] text-[#ffffff]"
                        : "text-[hsl(215,25%,32%)] hover:bg-slate-100 hover:text-[#0f172a]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <span className="hidden text-xs font-medium text-[hsl(215,25%,32%)] sm:inline">
              UU PDP AES-256 • SLA 99,5%
            </span>
          </div>
        </div>

        <main
          key={activeTab}
          className="animate-fade-rise mx-auto w-full max-w-[1280px] flex-1 px-8 py-14"
        >
          {activeTab === "overview" && (
            <OverviewSection onNavigate={handleSelectSection} />
          )}
          {activeTab === "talenta" && <TalentPortalSection jobs={jobs} />}
          {activeTab === "analytics" && <AnalyticsSection />}
          {activeTab === "mitra" && (
            <PartnerPortalSection
              jobs={jobs}
              onAddJob={handleAddJob}
              onGoToTalent={() => handleSelectSection("talenta")}
            />
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
