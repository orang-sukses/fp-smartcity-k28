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
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

interface TalentPortalSectionProps {
  jobs: JobListing[];
}

interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  channel: string;
  time: string;
}

export function TalentPortalSection({ jobs }: TalentPortalSectionProps) {
  const [candidateName, setCandidateName] = useState("Rina Kusuma, S.Kom");
  const [education, setEducation] = useState<"SMA/SMK" | "D3" | "S1">("S1");
  const [kecamatan, setKecamatan] = useState("Semarang Timur");
  const [nikVerified, setNikVerified] = useState(true);
  const [uuPdpConsent, setUuPdpConsent] = useState(true);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Python",
    "SQL Data",
    "UI/UX",
    "Power BI",
    "Cloud AWS",
  ]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [completedBlkIds, setCompletedBlkIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "notif-1",
      title: "Undangan Wawancara HRD",
      detail: "PT KIW Semarang • Besok, 10:00 WIB (Data Analyst Junior)",
      channel: "Terkirim ke WhatsApp & Email",
      time: "Baru saja",
    },
    {
      id: "notif-2",
      title: "Semarang Smart Job Fair 2026",
      detail: "Lawang Sewu Hall • 14 Des 2026 • Akses QR Terverifikasi",
      channel: "Terkirim ke WhatsApp & Email",
      time: "Hari ini",
    },
  ]);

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

  const readinessScore = useMemo(() => {
    const base = 50 + selectedSkills.length * 6 + (nikVerified ? 8 : 0);
    return Math.min(99, base);
  }, [selectedSkills.length, nikVerified]);

  const recommendedBlk = useMemo(() => {
    const candidateSet = new Set(selectedSkills);
    return [...BLK_COURSES].sort((a, b) => {
      const aMissing = a.skillsCovered.filter((s) => !candidateSet.has(s)).length;
      const bMissing = b.skillsCovered.filter((s) => !candidateSet.has(s)).length;
      return bMissing - aMissing;
    });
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
        channel: "Notifikasi Otomatis WhatsApp & Email",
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
        channel: "Sinkronisasi API BLK Disnaker",
        time: "Baru saja",
      },
      ...prev,
    ]);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-[#0f172a]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Smart Job-Matching Engine (Cosine Similarity &amp; SKKNI)</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0f172a] sm:text-4xl">
              Portal Pencari Kerja Terdidik &amp; Rekomendasi BLK Disnaker
            </h1>
            <p className="mt-1.5 text-sm leading-[1.625] text-[hsl(215,25%,32%)]">
              Sesuaikan profil keterampilan Anda untuk melihat perhitungan{" "}
              <span className="font-medium text-[#0f172a]">Match Score (%)</span>{" "}
              secara real-time. Ambang batas rekomendasi lamar instan adalah{" "}
              <span className="font-mono font-semibold text-[#0f172a]">≥ 75%</span>.
            </p>
          </div>

          <div className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-[#0f172a]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <div>
              <p className="font-medium">Privasi Data UU PDP</p>
              <p className="text-[11px] text-[hsl(215,25%,32%)]">
                Enkripsi AES-256 • Consent Aktif
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Column 1: Profil Talenta & Skill Picker */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-serif text-xl font-normal text-[#0f172a]">
              1. Profil Talenta &amp; NLP CV
            </h2>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-[#0f172a]">
              {nikVerified ? "NIK Terverifikasi" : "Belum Verifikasi"}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                Nama Lengkap &amp; Gelar
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                  Jenjang
                </label>
                <select
                  value={education}
                  onChange={(e) =>
                    setEducation(e.target.value as "SMA/SMK" | "D3" | "S1")
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
                >
                  <option value="SMA/SMK">SMA / SMK</option>
                  <option value="D3">Diploma (D3)</option>
                  <option value="S1">Sarjana (S1)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[hsl(215,25%,32%)]">
                  Domisili Kecamatan
                </label>
                <select
                  value={kecamatan}
                  onChange={(e) => setKecamatan(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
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

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[hsl(215,25%,32%)]">
                Skor Kesiapan Pasar Kerja
              </span>
              <span className="rounded-full bg-[#000000] px-2.5 py-0.5 text-[11px] font-medium text-[#ffffff]">
                {readinessScore >= 80 ? "Sangat Siap" : "Perlu Upskilling"}
              </span>
            </div>
            <p className="mt-1.5 font-serif text-3xl font-normal text-[#0f172a]">
              {readinessScore} / 100
            </p>
            <p className="mt-0.5 text-[11px] text-[hsl(215,25%,32%)]">
              Status Tracer Study: Aktif Mencari Kerja • Kec. {kecamatan}
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-medium text-[#0f172a]">
                Kompetensi Terpetakan ({selectedSkills.length} Skill)
              </p>
              <span className="text-[11px] text-[hsl(215,25%,32%)]">
                Klik untuk ubah
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ALL_SKILLS.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                      active
                        ? "bg-[#000000] text-[#ffffff]"
                        : "border border-slate-200 bg-slate-50 text-[hsl(215,25%,32%)] hover:bg-slate-100"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3 text-xs">
            <label className="flex cursor-pointer items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#0f172a]">
                <UserCheck className="h-3.5 w-3.5" />
                Validasi NIK Dukcapil &amp; Ijazah
              </span>
              <input
                type="checkbox"
                checked={nikVerified}
                onChange={(e) => setNikVerified(e.target.checked)}
                className="h-4 w-4 accent-[#000000]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#0f172a]">
                <Lock className="h-3.5 w-3.5" />
                Persetujuan Privasi (UU PDP No. 27/2022)
              </span>
              <input
                type="checkbox"
                checked={uuPdpConsent}
                onChange={(e) => setUuPdpConsent(e.target.checked)}
                className="h-4 w-4 accent-[#000000]"
              />
            </label>
          </div>
        </div>

        {/* Column 2: Rekomendasi AI Job Matching */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-serif text-xl font-normal text-[#0f172a]">
                2. Rekomendasi AI Matching
              </h2>
              <p className="text-[11px] text-[hsl(215,25%,32%)]">
                Diurutkan berdasarkan Cosine Similarity (%)
              </p>
            </div>
            <Briefcase className="h-4 w-4 text-[#0f172a]" />
          </div>

          {(!nikVerified || !uuPdpConsent) && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              Aktifkan validasi NIK Dukcapil dan persetujuan UU PDP pada panel profil
              untuk mengaktifkan fitur Lamar Instan (1-Klik).
            </div>
          )}

          <div className="max-h-[620px] space-y-3 overflow-y-auto pr-1">
            {rankedJobs.map(({ job, score, matchedSkills, missingSkills }) => {
              const isHighMatch = score >= 75;
              const isApplied = appliedJobIds.includes(job.id);

              return (
                <div
                  key={job.id}
                  className={`rounded-xl border p-4 transition-all ${
                    isHighMatch
                      ? "border-[#0f172a] bg-slate-50/70"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-medium text-[#0f172a]">
                          {job.title}
                        </h3>
                        {job.smartPartnerBadge && (
                          <BadgeCheck
                            className="h-4 w-4 shrink-0 text-[#0f172a]"
                            aria-label="Smart Partner Pemkot"
                          />
                        )}
                      </div>
                      <p className="text-xs text-[hsl(215,25%,32%)]">
                        {job.company}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-xs font-medium ${
                        isHighMatch
                          ? "bg-[#000000] text-[#ffffff]"
                          : "border border-slate-300 bg-white text-[#0f172a]"
                      }`}
                    >
                      {score}% Match
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[hsl(215,25%,32%)]">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Kec. {job.kecamatan}
                    </span>
                    <span>• {job.education}</span>
                    <span className="font-medium text-[#0f172a]">
                      • {job.salaryRange}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {matchedSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-800 ring-1 ring-emerald-200"
                      >
                        ✓ {s}
                      </span>
                    ))}
                    {missingSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800 ring-1 ring-amber-200"
                      >
                        Gap: {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 border-t border-slate-100 pt-3">
                    {isHighMatch ? (
                      <button
                        type="button"
                        disabled={isApplied || !nikVerified || !uuPdpConsent}
                        onClick={() => handleApplyJob(job, score)}
                        className={`flex w-full items-center justify-center gap-2 rounded-full px-[24px] py-[10px] text-xs font-medium transition-transform duration-300 ease-in-out ${
                          isApplied
                            ? "cursor-default bg-slate-200 text-[#0f172a]"
                            : "bg-[#000000] text-[#ffffff] hover:scale-[1.03] disabled:opacity-40"
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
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
                      <p className="text-[11px] font-medium text-amber-800">
                        Match &lt; 75%: Selesaikan modul upskilling BLK di panel kanan
                        untuk menutup skill gap ({missingSkills.join(", ")}).
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 3: Upskilling BLK Disnaker & Notifikasi WhatsApp */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="font-serif text-xl font-normal text-[#0f172a]">
                  3. Tutup Skill Gap (BLK Disnaker)
                </h2>
                <p className="text-[11px] text-[hsl(215,25%,32%)]">
                  Pelatihan vokasi gratis berbasis kebutuhan industri Semarang
                </p>
              </div>
              <GraduationCap className="h-4 w-4 text-[#0f172a]" />
            </div>

            <div className="mt-3 space-y-3">
              {recommendedBlk.slice(0, 3).map((course) => {
                const isDone = completedBlkIds.includes(course.id);
                return (
                  <div
                    key={course.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs font-medium text-[#0f172a]">
                        {course.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0f172a] ring-1 ring-slate-200">
                        +{course.matchBoost}% Match
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[hsl(215,25%,32%)]">
                      {course.provider} • {course.duration}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {course.skillsCovered.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-[#0f172a] ring-1 ring-slate-200"
                        >
                          {s}
                        </span>
                      ))}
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
                      className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-full px-[20px] py-[9px] text-xs font-medium transition-transform duration-300 ease-in-out ${
                        isDone
                          ? "cursor-default bg-slate-200 text-[#0f172a]"
                          : "bg-[#000000] text-[#ffffff] hover:scale-[1.03]"
                      }`}
                    >
                      <BookOpenCheck className="h-3.5 w-3.5" />
                      <span>
                        {isDone
                          ? "Kompetensi Telah Ditambahkan"
                          : "Daftar & Simulasi Lulus BLK"}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="font-serif text-xl font-normal text-[#0f172a]">
                  Notifikasi WhatsApp &amp; Jadwal
                </h2>
                <p className="text-[11px] text-[hsl(215,25%,32%)]">
                  Integrasi WhatsApp Gateway &amp; SMTP Email
                </p>
              </div>
              <BellRing className="h-4 w-4 text-[#0f172a]" />
            </div>

            <div className="mt-3 max-h-[240px] space-y-2.5 overflow-y-auto pr-1">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#0f172a]">
                      {n.title}
                    </span>
                    <span className="text-[10px] text-[hsl(215,25%,32%)]">
                      {n.time}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[hsl(215,25%,32%)]">
                    {n.detail}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-[#0f172a]">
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
