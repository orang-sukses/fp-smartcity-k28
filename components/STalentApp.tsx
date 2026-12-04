"use client";

import { useState } from "react";
import { JOB_LISTINGS, JobListing } from "@/lib/stalent-data";
import { EditorialHero } from "./EditorialHero";
import { ActiveTab, Navbar } from "./Navbar";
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

  const handleHeroSelect = (tab: ActiveTab) => {
    setActiveTab(tab);
    scrollToWorkspace();
  };

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    scrollToWorkspace();
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0f172a]">
      <EditorialHero onSelectSection={handleHeroSelect} />

      <div id="platform-workspace" className="flex flex-1 flex-col bg-slate-50/70">
        <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

        <main
          key={activeTab}
          className="animate-fade-rise mx-auto w-full max-w-[1280px] flex-1 px-8 py-12"
        >
          {activeTab === "overview" && (
            <OverviewSection onNavigate={handleTabChange} />
          )}
          {activeTab === "talenta" && <TalentPortalSection jobs={jobs} />}
          {activeTab === "analytics" && <AnalyticsSection />}
          {activeTab === "mitra" && (
            <PartnerPortalSection
              jobs={jobs}
              onAddJob={handleAddJob}
              onGoToTalent={() => handleTabChange("talenta")}
            />
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
