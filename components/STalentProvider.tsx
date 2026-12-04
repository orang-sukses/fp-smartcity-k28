"use client";

import { createContext, useContext, useState } from "react";
import { JOB_LISTINGS, JobListing } from "@/lib/stalent-data";

interface STalentContextValue {
  jobs: JobListing[];
  addJob: (job: JobListing) => void;
  selectedKecamatan: string;
  setSelectedKecamatan: (kecamatan: string) => void;
}

const STalentContext = createContext<STalentContextValue | null>(null);

export function STalentProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<JobListing[]>(JOB_LISTINGS);
  const [selectedKecamatan, setSelectedKecamatan] =
    useState<string>("Semarang Timur");

  const addJob = (newJob: JobListing) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  return (
    <STalentContext.Provider
      value={{
        jobs,
        addJob,
        selectedKecamatan,
        setSelectedKecamatan,
      }}
    >
      {children}
    </STalentContext.Provider>
  );
}

export function useSTalent() {
  const ctx = useContext(STalentContext);
  if (!ctx) {
    throw new Error("useSTalent must be used within STalentProvider");
  }
  return ctx;
}

