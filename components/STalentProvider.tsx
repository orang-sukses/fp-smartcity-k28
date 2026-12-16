"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { JOB_LISTINGS, JobListing } from "@/lib/stalent-data";

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  channel: string;
  time: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  nik: string;
  education: "SMA/SMK" | "D3" | "S1";
  kecamatan: string;
  skills: string[];
  nikVerified: boolean;
  uuPdpConsent: boolean;
  role: "talenta" | "mitra";
}

export interface TalentPersona {
  id: string;
  label: string;
  name: string;
  education: "SMA/SMK" | "D3" | "S1";
  kecamatan: string;
  skills: string[];
}

export const PRESET_PERSONAS: TalentPersona[] = [
  {
    id: "data-s1",
    label: "S1 IT & Data",
    name: "Rina Kusuma, S.Kom",
    education: "S1",
    kecamatan: "Semarang Timur",
    skills: ["Python", "SQL Data", "UI/UX", "Power BI", "Cloud AWS"],
  },
  {
    id: "smk-tech",
    label: "SMK Manufaktur",
    name: "Budi Santoso, A.Md.T",
    education: "SMA/SMK",
    kecamatan: "Genuk",
    skills: ["Otomasi PLC / IoT", "K3 Manufaktur"],
  },
  {
    id: "d3-mkt",
    label: "D3 Digital Marketing",
    name: "Nadia Putri, A.Md",
    education: "D3",
    kecamatan: "Semarang Utara",
    skills: ["Digital Marketing", "UI/UX", "Akuntansi & ERP"],
  },
];

interface STalentContextValue {
  authUser: AuthUser | null;
  authLoading: boolean;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
  jobs: JobListing[];
  addJob: (job: JobListing) => void;
  candidateName: string;
  setCandidateName: (name: string) => void;
  nik: string;
  setNik: (nik: string) => void;
  education: "SMA/SMK" | "D3" | "S1";
  setEducation: (edu: "SMA/SMK" | "D3" | "S1") => void;
  selectedKecamatan: string;
  setSelectedKecamatan: (kecamatan: string) => void;
  nikVerified: boolean;
  setNikVerified: (val: boolean) => void;
  uuPdpConsent: boolean;
  setUuPdpConsent: (val: boolean) => void;
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<React.SetStateAction<string[]>>;
  toggleSkill: (skill: string) => void;
  applyPersona: (persona: TalentPersona) => void;
  appliedJobIds: string[];
  applyJob: (job: JobListing, score: number) => void;
  completedBlkIds: string[];
  enrollBlk: (courseId: string, skills: string[], title: string) => void;
  notifications: NotificationItem[];
}

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Undangan Wawancara HRD",
    detail: "PT KIW Semarang • Besok, 10:00 WIB (Data Analyst Junior)",
    channel: "WhatsApp & Email",
    time: "Baru saja",
  },
  {
    id: "notif-2",
    title: "Semarang Smart Job Fair 2026",
    detail: "Lawang Sewu Hall • 14 Des 2026 • Akses QR Terverifikasi",
    channel: "WhatsApp & Email",
    time: "Hari ini",
  },
];

const STalentContext = createContext<STalentContextValue | null>(null);

export function STalentProvider({ children }: { children: React.ReactNode }) {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [jobs, setJobs] = useState<JobListing[]>(JOB_LISTINGS);
  const [candidateName, setCandidateNameState] = useState("Rina Kusuma, S.Kom");
  const [nik, setNikState] = useState("3374011508020001");
  const [education, setEducationState] = useState<"SMA/SMK" | "D3" | "S1">("S1");
  const [selectedKecamatan, setSelectedKecamatanState] =
    useState<string>("Semarang Timur");
  const [nikVerified, setNikVerifiedState] = useState(true);
  const [uuPdpConsent, setUuPdpConsentState] = useState(true);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Python",
    "SQL Data",
    "UI/UX",
    "Power BI",
    "Cloud AWS",
  ]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [completedBlkIds, setCompletedBlkIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    DEFAULT_NOTIFICATIONS
  );

  const syncProfilePatch = useCallback(
    (patch: Record<string, unknown>) => {
      if (!authUser) return;
      void fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
    },
    [authUser]
  );

  const refreshAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          const u = data.user as AuthUser;
          setAuthUser(u);
          setCandidateNameState(u.name);
          setNikState(u.nik || "3374011508020001");
          setEducationState(u.education);
          setSelectedKecamatanState(u.kecamatan);
          setSelectedSkills(u.skills);
          setNikVerifiedState(u.nikVerified);
          setUuPdpConsentState(u.uuPdpConsent);
          if (Array.isArray(data.appliedJobIds)) {
            setAppliedJobIds(data.appliedJobIds);
          }
          if (Array.isArray(data.completedBlkIds)) {
            setCompletedBlkIds(data.completedBlkIds);
          }
          if (
            Array.isArray(data.notifications) &&
            data.notifications.length > 0
          ) {
            setNotifications(data.notifications);
          }
        } else {
          setAuthUser(null);
        }
      }
    } catch {
      // Keep current state if offline
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      await refreshAuth();
      if (!active) return;
      try {
        const res = await fetch("/api/jobs", { cache: "no-store" });
        if (res.ok && active) {
          const data = await res.json();
          if (Array.isArray(data.jobs) && data.jobs.length > 0) {
            setJobs(data.jobs);
          }
        }
      } catch {
        // Fallback to static seed
      }
    })();
    return () => {
      active = false;
    };
  }, [refreshAuth]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthUser(null);
    setAppliedJobIds([]);
    setCompletedBlkIds([]);
    setNotifications(DEFAULT_NOTIFICATIONS);
  };

  const setCandidateName = (name: string) => {
    setCandidateNameState(name);
    syncProfilePatch({ name });
  };

  const setNik = (rawNik: string) => {
    const clean = rawNik.replace(/\D/g, "").slice(0, 16);
    setNikState(clean);
    const valid = clean.length === 16;
    setNikVerifiedState(valid);
    syncProfilePatch({ nik: clean, nikVerified: valid });
  };

  const setEducation = (edu: "SMA/SMK" | "D3" | "S1") => {
    setEducationState(edu);
    syncProfilePatch({ education: edu });
  };

  const setSelectedKecamatan = (kecamatan: string) => {
    setSelectedKecamatanState(kecamatan);
    syncProfilePatch({ kecamatan });
  };

  const setNikVerified = (val: boolean) => {
    setNikVerifiedState(val);
    syncProfilePatch({ nikVerified: val });
  };

  const setUuPdpConsent = (val: boolean) => {
    setUuPdpConsentState(val);
    syncProfilePatch({ uuPdpConsent: val });
  };

  const addJob = (newJob: JobListing) => {
    setJobs((prev) => [newJob, ...prev]);
    void fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newJob),
    });
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) => {
      const next = prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill];
      syncProfilePatch({ skills: next });
      return next;
    });
  };

  const applyPersona = (persona: TalentPersona) => {
    setCandidateNameState(persona.name);
    setEducationState(persona.education);
    setSelectedKecamatanState(persona.kecamatan);
    setSelectedSkills(persona.skills);
    syncProfilePatch({
      name: persona.name,
      education: persona.education,
      kecamatan: persona.kecamatan,
      skills: persona.skills,
    });
  };

  const applyJob = (job: JobListing, score: number) => {
    if (!uuPdpConsent || !nikVerified) return;
    if (appliedJobIds.includes(job.id)) return;
    setAppliedJobIds((prev) => [...prev, job.id]);
    setNotifications((prev) => [
      {
        id: `apply-${job.id}-${Date.now()}`,
        title: `Lamaran Terkirim: ${job.title}`,
        detail: `${job.company} (Match Score ${score}%) • Menunggu konfirmasi jadwal HRD`,
        channel: "WhatsApp & Email",
        time: "Baru saja",
      },
      ...prev,
    ]);
    void fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        score,
        nik,
      }),
    });
  };

  const enrollBlk = (courseId: string, skills: string[], title: string) => {
    if (completedBlkIds.includes(courseId)) return;
    setCompletedBlkIds((prev) => [...prev, courseId]);
    const updatedSkills = Array.from(new Set([...selectedSkills, ...skills]));
    setSelectedSkills(updatedSkills);
    setNotifications((prev) => [
      {
        id: `blk-${courseId}-${Date.now()}`,
        title: `Sertifikat Upskilling BLK: ${title}`,
        detail: `Kompetensi baru (${skills.join(", ")}) ditambahkan ke Profil AI Anda`,
        channel: "API BLK Disnaker",
        time: "Baru saja",
      },
      ...prev,
    ]);
    void fetch("/api/blk-enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseId,
        courseTitle: title,
        skills,
        updatedSkills,
      }),
    });
  };

  return (
    <STalentContext.Provider
      value={{
        authUser,
        authLoading,
        refreshAuth,
        logout,
        jobs,
        addJob,
        candidateName,
        setCandidateName,
        nik,
        setNik,
        education,
        setEducation,
        selectedKecamatan,
        setSelectedKecamatan,
        nikVerified,
        setNikVerified,
        uuPdpConsent,
        setUuPdpConsent,
        selectedSkills,
        setSelectedSkills,
        toggleSkill,
        applyPersona,
        appliedJobIds,
        applyJob,
        completedBlkIds,
        enrollBlk,
        notifications,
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
