"use client";

import { useMemo, useState } from "react";
import {
  ALL_SKILLS,
  BLK_COURSES,
  computeCosineMatchScore,
  JobListing,
  KECAMATAN_LIST,
} from "@/lib/stalent-data";
import {
  BadgeCheck,
  BellRing,
  BookOpenCheck,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Lock,
  MapPin,
  MessageSquare,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

interface TalentPortalSectionProps {
  jobs: JobListing[];
  initialKecamatan?: string;
}

interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  channel: string;
  time: string;
}

interface TalentPersona {
  id: string;
  label: string;
  name: string;
  education: "SMA/SMK" | "D3" | "S1";
  kecamatan: string;
  skills: string[];
}

const PRESET_PERSONAS: TalentPersona[] = [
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

export function TalentPortalSection({
  jobs,
  initialKecamatan = "Semarang Timur",
}: TalentPortalSectionProps) {
  const [candidateName, setCandidateName] = useState("Rina Kusuma, S.Kom");
  const [education, setEducation] = useState<"SMA/SMK" | "D3" | "S1">("S1");
  const [kecamatan, setKecamatan] = useState(initialKecamatan);
  const [nikVerified, setNikVerified] = useState(true);
  const [uuPdpConsent, setUuPdpConsent] = useState(true);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Python",
    "SQL Data",
    "UI/UX",
    "Power BI",
    "Cloud AWS",
  ]);
  const [jobFilter, setJobFilter] = useState<"all" | "ready" | "gap">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [completedBlkIds, setCompletedBlkIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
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
  ]);

  const applyPersona = (persona: TalentPersona) => {
    setCandidateName(persona.name);
    setEducation(persona.education);
    setKecamatan(persona.kecamatan);
    setSelectedSkills(persona.skills);
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const rankedJobs = useMemo(() => {
    return jobs
      .map((job) => {
        const result = computeCosineMatchScore(
          selectedSkills,
          job.requiredSkills,
          kecamatan,
          job.kecamatan
        );
        return { job, ...result };
      })
      .sort((a, b) => b.score - a.score);
  }, [jobs, selectedSkills, kecamatan]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rankedJobs.filter(({ job, score }) => {
      if (jobFilter === "ready" && score < 75) return false;
      if (jobFilter === "gap" && score >= 75) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.kecamatan.toLowerCase().includes(q) ||
        job.requiredSkills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [rankedJobs, jobFilter, searchQuery]);

  const readyJobCount = useMemo(
    () => rankedJobs.filter((j) => j.score >= 75).length,
    [rankedJobs]
  );

  const readinessScore = useMemo(() => {
    const base = 50 + selectedSkills.length * 6 + (nikVerified ? 8 : 0);
    return Math.min(99, base);
  }, [selectedSkills.length, nikVerified]);

  const recommendedBlk = useMemo(() => {
    const candidateSet = new Set(selectedSkills);
    return [...BLK_COURSES]
      .map((course) => ({
        course,
        missingCount: course.skillsCovered.filter((s) => !candidateSet.has(s))
          .length,
      }))
      .sort((a, b) => b.missingCount - a.missingCount);
  }, [selectedSkills]);

  const handleApplyJob = (job: JobListing, score: number) => {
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
  };

  const handleEnrollBlk = (courseId: string, skills: string[], title: string) => {
    if (completedBlkIds.includes(courseId)) return;
    setCompletedBlkIds((prev) => [...prev, courseId]);
    setSelectedSkills((prev) => Array.from(new Set([...prev, ...skills])));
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
  };

  return (
    <div className="space-y-7">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-xs font-medium text-emerald-900">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>AI Smart Job-Matching Engine (Cosine Similarity &amp; SKKNI)</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0f172a] sm:text-4xl">
              Portal Pencari Kerja Terdidik &amp; Rekomendasi BLK Disnaker
            </h1>
            <p className="mt-2 text-sm leading-[1.65] text-slate-600">
              Sesuaikan profil keterampilan atau pilih preset persona di bawah untuk melihat
              perhitungan <span className="font-semibold text-[#0f172a]">Match Score (%)</span>{" "}
              secara real-time. Ambang batas rekomendasi lamar instan adalah{" "}
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0f172a]">
                ≥ 75%
              </span>
              .
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="font-semibold text-[#0f172a]">Privasi Data UU PDP</p>
              <p className="text-[11px] text-slate-600">
                Enkripsi AES-256 • Consent Aktif
              </p>
            </div>
          </div>
        </div>

        {/* Preset Persona Quick Bar */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <span className="text-xs font-medium text-slate-500">
            Uji cepat profil (NLP CV Preset):
          </span>
          {PRESET_PERSONAS.map((p) => {
            const isActive = candidateName === p.name;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPersona(p)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[#0f172a] text-white shadow-xs"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setSelectedSkills([]);
              setCompletedBlkIds([]);
            }}
            className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0f172a]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Skill</span>
          </button>
        </div>
      </div>

      {/* 3-Column Workspace */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Column 1: Profil Talenta & Skill Picker */}
        <div className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div>
              <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                Langkah 01
              </span>
              <h3 className="font-serif text-xl font-normal text-[#0f172a]">
                Profil Talenta &amp; NLP CV
              </h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                nikVerified
                  ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                  : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
              }`}
            >
              {nikVerified ? "NIK Terverifikasi" : "Belum Verifikasi"}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="candidate-name"
                className="block text-xs font-medium text-slate-600"
              >
                Nama Lengkap &amp; Gelar
              </label>
              <input
                id="candidate-name"
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-[#0f172a] transition-colors focus:border-[#0f172a] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="candidate-edu"
                  className="block text-xs font-medium text-slate-600"
                >
                  Jenjang
                </label>
                <select
                  id="candidate-edu"
                  value={education}
                  onChange={(e) =>
                    setEducation(e.target.value as "SMA/SMK" | "D3" | "S1")
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-2.5 py-2 text-xs font-medium text-[#0f172a] transition-colors focus:border-[#0f172a] focus:bg-white focus:outline-none"
                >
                  <option value="SMA/SMK">SMA / SMK</option>
                  <option value="D3">Diploma (D3)</option>
                  <option value="S1">Sarjana (S1)</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="candidate-kec"
                  className="block text-xs font-medium text-slate-600"
                >
                  Domisili Kecamatan
                </label>
                <select
                  id="candidate-kec"
                  value={kecamatan}
                  onChange={(e) => setKecamatan(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-2.5 py-2 text-xs font-medium text-[#0f172a] transition-colors focus:border-[#0f172a] focus:bg-white focus:outline-none"
                >
                  {KECAMATAN_LIST.map((k) => (
                    <option key={k.id} value={k.name}>
                      {k.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Readiness Score Card with Visual Bar */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">
                Skor Kesiapan Pasar Kerja
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  readinessScore >= 80
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                {readinessScore >= 80 ? "Sangat Siap" : "Perlu Upskilling"}
              </span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="font-serif text-3xl font-normal text-[#0f172a]">
                {readinessScore}
                <span className="ml-1 font-sans text-sm text-slate-400">/ 100</span>
              </p>
              <span className="font-mono text-xs font-medium text-emerald-700">
                {readyJobCount} lowongan ≥ 75%
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  readinessScore >= 80 ? "bg-emerald-600" : "bg-amber-500"
                }`}
                style={{ width: `${readinessScore}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              Tracer Study: Aktif Mencari Kerja • Bonus GIS Kec. {kecamatan} (+4%)
            </p>
          </div>

          {/* Interactive Skill Picker */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-xs font-semibold text-[#0f172a]">
                Kompetensi Terpetakan ({selectedSkills.length}/{ALL_SKILLS.length})
              </p>
              <span className="text-[11px] text-slate-500">Klik untuk toggle</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ALL_SKILLS.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-150 ${
                      active
                        ? "bg-[#0f172a] text-white shadow-xs"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compliance Checkboxes */}
          <div className="space-y-2.5 border-t border-slate-100 pt-3.5 text-xs">
            <label className="flex cursor-pointer items-center justify-between rounded-lg p-1.5 transition-colors hover:bg-slate-50">
              <span className="flex items-center gap-2 text-[#0f172a]">
                <UserCheck className="h-3.5 w-3.5 text-slate-500" />
                Validasi NIK Dukcapil &amp; Ijazah
              </span>
              <input
                type="checkbox"
                checked={nikVerified}
                onChange={(e) => setNikVerified(e.target.checked)}
                className="h-4 w-4 rounded accent-[#0f172a]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-lg p-1.5 transition-colors hover:bg-slate-50">
              <span className="flex items-center gap-2 text-[#0f172a]">
                <Lock className="h-3.5 w-3.5 text-slate-500" />
                Persetujuan Privasi (UU PDP No. 27/2022)
              </span>
              <input
                type="checkbox"
                checked={uuPdpConsent}
                onChange={(e) => setUuPdpConsent(e.target.checked)}
                className="h-4 w-4 rounded accent-[#0f172a]"
              />
            </label>
          </div>
        </div>

        {/* Column 2: Rekomendasi AI Job Matching */}
        <div className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div>
              <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                Langkah 02
              </span>
              <h3 className="font-serif text-xl font-normal text-[#0f172a]">
                Rekomendasi AI Matching
              </h3>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#0f172a]">
              <Briefcase className="h-4 w-4" />
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari posisi, perusahaan, atau skill..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pr-3 pl-8 text-xs text-[#0f172a] placeholder:text-slate-400 focus:border-[#0f172a] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {[
                { id: "all", label: `Semua (${rankedJobs.length})` },
                { id: "ready", label: `Siap Lamar (${readyJobCount})` },
                {
                  id: "gap",
                  label: `Gap (${rankedJobs.length - readyJobCount})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setJobFilter(tab.id as typeof jobFilter)}
                  className={`flex-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                    jobFilter === tab.id
                      ? "bg-[#0f172a] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {(!nikVerified || !uuPdpConsent) && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              Aktifkan validasi NIK Dukcapil dan persetujuan UU PDP pada panel profil
              untuk mengaktifkan fitur Lamar Instan (1-Klik).
            </div>
          )}

          <div className="custom-scrollbar max-h-[600px] space-y-3 overflow-y-auto pr-1">
            {filteredJobs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
                Tidak ada lowongan yang sesuai filter saat ini.
              </div>
            ) : (
              filteredJobs.map(({ job, score, matchedSkills, missingSkills }) => {
                const isHighMatch = score >= 75;
                const isApplied = appliedJobIds.includes(job.id);

                return (
                  <div
                    key={job.id}
                    className={`rounded-xl border p-4 transition-all duration-200 ${
                      isHighMatch
                        ? "border-emerald-200/90 bg-emerald-50/25 shadow-[0_1px_2px_rgba(16,185,129,0.06)]"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-semibold text-[#0f172a]">
                            {job.title}
                          </h4>
                          {job.smartPartnerBadge && (
                            <BadgeCheck
                              className="h-4 w-4 shrink-0 text-emerald-600"
                              aria-label="Smart Partner Pemkot"
                            />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {job.company}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${
                          isHighMatch
                            ? "bg-emerald-600 text-white"
                            : "bg-amber-50 text-amber-900 ring-1 ring-amber-200"
                        }`}
                      >
                        {score}% Match
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> Kec. {job.kecamatan}
                      </span>
                      <span>• {job.education}</span>
                      <span className="font-semibold text-[#0f172a]">
                        • {job.salaryRange}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {matchedSkills.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-800 ring-1 ring-emerald-200/80"
                        >
                          ✓ {s}
                        </span>
                      ))}
                      {missingSkills.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800 ring-1 ring-amber-200/80"
                        >
                          Gap: {s}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3.5 border-t border-slate-100 pt-3">
                      {isHighMatch ? (
                        <button
                          type="button"
                          disabled={isApplied || !nikVerified || !uuPdpConsent}
                          onClick={() => handleApplyJob(job, score)}
                          className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-all duration-200 ${
                            isApplied
                              ? "cursor-default bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                              : "bg-[#0f172a] text-white shadow-xs hover:bg-slate-800 active:scale-[0.99] disabled:opacity-40"
                          }`}
                        >
                          {isApplied ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                              <span>Lamaran Terkirim (Notifikasi WA Aktif)</span>
                            </>
                          ) : (
                            <>
                              <Send className="h-3.5 w-3.5" />
                              <span>Lamar Instan (1-Klik)</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <p className="rounded-lg bg-amber-50/70 px-2.5 py-2 text-[11px] font-medium text-amber-900">
                          Match &lt; 75%: Selesaikan modul BLK di kanan untuk menutup gap{" "}
                          <span className="font-semibold">
                            ({missingSkills.join(", ")})
                          </span>
                          .
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Column 3: Upskilling BLK Disnaker & Notifikasi WhatsApp */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div>
                <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Langkah 03
                </span>
                <h3 className="font-serif text-xl font-normal text-[#0f172a]">
                  Tutup Skill Gap (BLK Disnaker)
                </h3>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#0f172a]">
                <GraduationCap className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3.5 space-y-3">
              {recommendedBlk.slice(0, 3).map(({ course, missingCount }) => {
                const isDone = completedBlkIds.includes(course.id);
                return (
                  <div
                    key={course.id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-colors hover:border-slate-300"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-semibold text-[#0f172a]">
                        {course.title}
                      </h4>
                      <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                        +{course.matchBoost}%
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      {course.provider} • {course.duration}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1">
                      {course.skillsCovered.map((s) => {
                        const alreadyHas = selectedSkills.includes(s);
                        return (
                          <span
                            key={s}
                            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                              alreadyHas
                                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                                : "bg-white text-[#0f172a] ring-1 ring-slate-200"
                            }`}
                          >
                            {alreadyHas ? "✓ " : ""}
                            {s}
                          </span>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      disabled={isDone}
                      onClick={() =>
                        handleEnrollBlk(
                          course.id,
                          course.skillsCovered,
                          course.title
                        )
                      }
                      className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                        isDone
                          ? "cursor-default bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                          : "border border-[#0f172a] bg-white text-[#0f172a] hover:bg-[#0f172a] hover:text-white active:scale-[0.99]"
                      }`}
                    >
                      <BookOpenCheck className="h-3.5 w-3.5" />
                      <span>
                        {isDone
                          ? "Sertifikat & Skill Ditambahkan"
                          : missingCount > 0
                          ? `Simulasi Lulus BLK (Tutup ${missingCount} Gap)`
                          : "Simulasi Lulus BLK Gratis"}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-serif text-xl font-normal text-[#0f172a]">
                  Notifikasi WhatsApp &amp; Jadwal
                </h3>
                <p className="text-[11px] text-slate-500">
                  Integrasi WhatsApp Gateway &amp; SMTP Email
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <BellRing className="h-3 w-3" />
                {notifications.length}
              </span>
            </div>

            <div className="custom-scrollbar mt-3 max-h-[240px] space-y-2.5 overflow-y-auto pr-1">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0f172a]">
                      {n.title}
                    </span>
                    <span className="shrink-0 text-[10px] text-slate-400">
                      {n.time}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {n.detail}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700">
                    <MessageSquare className="h-3 w-3" />
                    <span>{n.channel}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
