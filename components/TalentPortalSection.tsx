"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ALL_SKILLS,
  BLK_COURSES,
  computeCosineMatchScore,
  JobListing,
  KECAMATAN_LIST,
} from "@/lib/stalent-data";
import { PRESET_PERSONAS, useSTalent } from "./STalentProvider";
import {
  BadgeCheck,
  BellRing,
  BookOpenCheck,
  CheckCircle2,
  FileText,
  GraduationCap,
  Loader2,
  Lock,
  MapPin,
  MessageSquare,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Upload,
  UserCheck,
} from "lucide-react";

interface TalentPortalSectionProps {
  jobs?: JobListing[];
}

export function TalentPortalSection({ jobs: jobsProp }: TalentPortalSectionProps) {
  const {
    jobs: ctxJobs,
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
  } = useSTalent();

  const jobs = jobsProp ?? ctxJobs;
  const [jobFilter, setJobFilter] = useState<"all" | "ready" | "gap">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // CV Verification & NLP Skill Extraction
  const [cvText, setCvText] = useState("");
  const [cvFileName, setCvFileName] = useState<string | null>(null);
  const [cvVerifying, setCvVerifying] = useState(false);
  const [cvResult, setCvResult] = useState<{
    verifiedCount: number;
    confidenceScore: number;
    verificationSummary: string;
  } | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);

  const handleCvFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvFileName(file.name);
    setCvError(null);
    try {
      const text = await file.text();
      setCvText(text.slice(0, 12000));
    } catch {
      setCvError("Gagal membaca file CV. Anda dapat menempelkan teks CV secara langsung.");
    }
  };

  const handleVerifyCvSkills = async () => {
    setCvVerifying(true);
    setCvError(null);
    try {
      const res = await fetch("/api/cv-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText, fileName: cvFileName }),
      });
      const data = (await res.json()) as {
        extractedSkills?: string[];
        verifiedCount?: number;
        confidenceScore?: number;
        verificationSummary?: string;
        error?: string;
      };
      if (!res.ok) {
        setCvError(data.error ?? "Gagal memverifikasi CV.");
        return;
      }
      if (data.extractedSkills && data.extractedSkills.length > 0) {
        setSelectedSkills(
          Array.from(new Set([...selectedSkills, ...data.extractedSkills]))
        );
      }
      setCvResult({
        verifiedCount: data.verifiedCount ?? 0,
        confidenceScore: data.confidenceScore ?? 80,
        verificationSummary: data.verificationSummary ?? "",
      });
    } catch {
      setCvError("Gagal menghubungi layanan verifikasi CV.");
    } finally {
      setCvVerifying(false);
    }
  };

  const rankedJobs = useMemo(() => {
    return jobs
      .map((job) => {
        const result = computeCosineMatchScore(
          selectedSkills,
          job.requiredSkills,
          selectedKecamatan,
          job.kecamatan
        );
        return { job, ...result };
      })
      .sort((a, b) => b.score - a.score);
  }, [jobs, selectedSkills, selectedKecamatan]);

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

  const isNikValid = /^\d{16}$/.test(nik);

  const readinessScore = useMemo(() => {
    const base =
      50 + selectedSkills.length * 6 + (nikVerified && isNikValid ? 8 : 0);
    return Math.min(99, base);
  }, [selectedSkills.length, nikVerified, isNikValid]);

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

  const handleRunAiAnalysis = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/ai-matching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateName,
          education,
          kecamatan: selectedKecamatan,
          skills: selectedSkills,
          topJobs: rankedJobs
            .slice(0, 4)
            .map(({ job, score, matchedSkills, missingSkills }) => ({
              title: job.title,
              company: job.company,
              kecamatan: job.kecamatan,
              score,
              matchedSkills,
              missingSkills,
            })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error ?? "Gagal menjalankan analisis AI.");
      } else {
        setAiAnalysis(data.analysis);
      }
    } catch {
      setAiError("Tidak dapat terhubung ke layanan AI Matching.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Page Header Band */}
      <div className="bg-gradient-to-b from-[#E6F3FC]/60 to-[#F4F8FC] pb-8 pt-4">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
          <header className="pb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Portal Pencari Kerja Terdidik &amp; Rekomendasi BLK Disnaker
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Sesuaikan profil keterampilan atau pilih preset CV untuk menghitung{" "}
              <span className="font-semibold text-[#0F172A]">
                Match Score (Cosine Similarity)
              </span>{" "}
              terhadap lowongan SKKNI. Ambang batas rekomendasi lamar instan adalah{" "}
              <span className="font-mono font-bold text-[#0A74B8]">≥ 75%</span>.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <div className="animate-float-slow hidden h-32 w-32 sm:block lg:h-36 lg:w-36">
              <Image
                src="/images/icon-ai-matching.png"
                alt="Ikon AI Job Matching"
                width={144}
                height={144}
                className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(10,116,184,0.18)]"
              />
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#DCE8F3] bg-white px-4 py-3 text-xs">
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-[#0A74B8]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold text-[#0F172A]">Privasi Data UU PDP</p>
                <p className="text-[11px] text-slate-500">
                  Enkripsi AES-256 • Consent Aktif
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Preset NLP CV Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-slate-500">
            Preset Profil CV:
          </span>
          {PRESET_PERSONAS.map((p) => {
            const isActive = candidateName === p.name;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPersona(p)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
                  isActive
                    ? "bg-[#0A74B8] text-white"
                    : "border border-[#DCE8F3] bg-white text-slate-700 hover:border-[#0A74B8]/40 hover:text-[#0A74B8]"
                }`}
              >
                {p.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSelectedSkills([])}
            className="ml-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DCE8F3] bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Skill</span>
          </button>
        </div>
      </header>

      {/* Sticky Live Candidate Summary Strip (single-layer bar, solid white) */}
      <div className="sticky top-[68px] z-30 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE8F3] bg-white px-4 py-2.5 shadow-[0_4px_16px_-6px_rgba(15,23,42,0.08)]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="inline-flex items-center gap-1 font-bold text-[#0F172A]">
            {candidateName}
            {nikVerified && (
              <BadgeCheck
                className="h-4 w-4 fill-[#0A74B8] text-white"
                aria-hidden="true"
              />
            )}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-600">Kec. {selectedKecamatan}</span>
          <span className="rounded-md bg-[#E6F3FC] px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-[#0A74B8]">
            Skor {readinessScore}/100
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-[#0F172A]">
            {readyJobCount} Siap Lamar
          </span>
        </div>

        <nav
          aria-label="Loncat ke bagian"
          className="hidden items-center gap-1 text-xs font-semibold text-slate-500 md:flex"
        >
          {[
            { href: "#bagian-profil", label: "01. Profil" },
            { href: "#bagian-matching", label: "02. AI Matching" },
            { href: "#bagian-blk", label: "03. BLK Disnaker" },
            { href: "#bagian-notifikasi", label: "04. Notifikasi" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1 transition-colors hover:bg-[#E6F3FC] hover:text-[#0A74B8]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
        </div>
      </div>

      {/* Bagian 1: Profil Talenta & NLP CV (Full-view band) */}
      <section
        id="bagian-profil"
        className="scroll-mt-20 flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center border-t border-[#DCE8F3] bg-white py-14"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
            01. Profil Talenta &amp; Ekstraksi Skill (NLP CV)
          </h2>
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
              nikVerified
                ? "bg-[#E6F3FC] text-[#0A74B8]"
                : "bg-amber-50 text-amber-800"
            }`}
          >
            {nikVerified && (
              <BadgeCheck
                className="h-3.5 w-3.5 fill-[#0A74B8] text-white"
                aria-hidden="true"
              />
            )}
            {nikVerified ? "NIK Dukcapil Terverifikasi" : "NIK Belum Verifikasi"}
          </span>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Identitas & Readiness Score */}
            <div className="space-y-5 lg:col-span-5">
              <div>
                <label
                  htmlFor="candidate-name"
                  className="block text-xs font-semibold text-slate-600"
                >
                  Nama Lengkap &amp; Gelar
                </label>
                <input
                  id="candidate-name"
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="candidate-nik"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    NIK Dukcapil (16 Digit)
                  </label>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isNikValid ? "text-[#0A74B8]" : "text-amber-700"
                    }`}
                  >
                    {isNikValid
                      ? nik.startsWith("3374")
                        ? "✓ KTP Kota Semarang"
                        : "✓ 16 Digit Valid"
                      : `${nik.length}/16 digit`}
                  </span>
                </div>
                <input
                  id="candidate-nik"
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  placeholder="Masukkan 16 digit NIK"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3.5 py-2.5 font-mono text-sm font-semibold text-[#0F172A] transition-colors focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="candidate-edu"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    Jenjang Pendidikan
                  </label>
                  <select
                    id="candidate-edu"
                    value={education}
                    onChange={(e) =>
                      setEducation(e.target.value as "SMA/SMK" | "D3" | "S1")
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                  >
                    <option value="SMA/SMK">SMA / SMK</option>
                    <option value="D3">Diploma (D3)</option>
                    <option value="S1">Sarjana (S1)</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="candidate-kec"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    Domisili Kecamatan
                  </label>
                  <select
                    id="candidate-kec"
                    value={selectedKecamatan}
                    onChange={(e) => setSelectedKecamatan(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                  >
                    {KECAMATAN_LIST.map((k) => (
                      <option key={k.id} value={k.name}>
                        {k.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Readiness Score separated by whitespace & hairline divider (no nested card) */}
              <div className="border-t border-[#EEF3F8] pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">
                    Skor Kesiapan Pasar Kerja
                  </span>
                  <span
                    className={`font-semibold ${
                      readinessScore >= 80 ? "text-[#0A74B8]" : "text-amber-700"
                    }`}
                  >
                    {readinessScore >= 80 ? "Sangat Siap" : "Perlu Upskilling"}
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <p className="text-3xl font-bold tabular-nums text-[#0F172A]">
                    {readinessScore}
                    <span className="ml-1 text-sm font-medium text-slate-400">
                      / 100
                    </span>
                  </p>
                  <span className="font-mono text-xs font-bold text-[#0A74B8]">
                    {readyJobCount} lowongan ≥ 75%
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EEF3F8]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      readinessScore >= 80 ? "bg-[#0A74B8]" : "bg-amber-500"
                    }`}
                    style={{ width: `${readinessScore}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-slate-500">
                  Tracer Study: Aktif Mencari Kerja • Bonus GIS Kec.{" "}
                  {selectedKecamatan} (+4%)
                </p>
              </div>
            </div>

            {/* Right: Interactive Skill Picker & Consent */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-7 lg:border-l lg:border-[#EEF3F8] lg:pl-8">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold text-[#0F172A]">
                    Kompetensi Terpetakan ({selectedSkills.length}/{ALL_SKILLS.length}{" "}
                    Skill)
                  </p>
                  <span className="text-[11px] text-slate-500">
                    Klik skill untuk memperbarui skor AI
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ALL_SKILLS.map((skill) => {
                    const active = selectedSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
                          active
                            ? "bg-[#0A74B8] text-white"
                            : "bg-[#EEF3F8] text-slate-700 hover:bg-[#E6F3FC] hover:text-[#0A74B8]"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Verifikasi & Ekstraksi Skill dari CV */}
              <div className="border-t border-[#EEF3F8] pt-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                    <FileText className="h-3.5 w-3.5 text-[#0A74B8]" aria-hidden="true" />
                    Verifikasi Skill dari CV (NLP Ekstraksi)
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-1 text-[11px] font-semibold text-[#0A74B8] transition-colors hover:border-[#0A74B8] hover:bg-[#E6F3FC]">
                    <Upload className="h-3 w-3" aria-hidden="true" />
                    <span>{cvFileName ? cvFileName : "Unggah CV (.txt/.pdf)"}</span>
                    <input
                      type="file"
                      accept=".txt,.md,.pdf,.csv"
                      onChange={handleCvFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <textarea
                  rows={2}
                  value={cvText}
                  onChange={(e) => setCvText(e.target.value)}
                  placeholder="Tempelkan ringkasan CV atau pengalaman Anda (mis. Menguasai Python, SQL Data, Power BI, Next.js, atau Cloud AWS)..."
                  className="w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3.5 py-2 text-xs text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
                />

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={cvVerifying}
                    onClick={handleVerifyCvSkills}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0A74B8] disabled:opacity-60"
                  >
                    {cvVerifying ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Memverifikasi CV...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Verifikasi Skill dari CV</span>
                      </>
                    )}
                  </button>

                  {cvResult && (
                    <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-700">
                      {cvResult.verifiedCount} Skill Terverifikasi • Akurasi{" "}
                      {cvResult.confidenceScore}%
                    </span>
                  )}
                </div>

                {cvError && (
                  <p className="mt-2 text-[11px] font-medium text-red-600">
                    {cvError}
                  </p>
                )}
                {cvResult && (
                  <p className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-[11px] text-emerald-950">
                    {cvResult.verificationSummary}
                  </p>
                )}
              </div>

              <div className="grid gap-3 border-t border-[#EEF3F8] pt-4 text-xs sm:grid-cols-2">
                <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-2 py-2 transition-colors hover:bg-[#F8FBFF]">
                  <span className="flex items-center gap-2 font-semibold text-[#0F172A]">
                    <UserCheck
                      className="h-4 w-4 text-[#0A74B8]"
                      aria-hidden="true"
                    />
                    Validasi NIK Dukcapil &amp; Ijazah
                  </span>
                  <input
                    type="checkbox"
                    checked={nikVerified}
                    onChange={(e) => setNikVerified(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0A74B8]"
                  />
                </label>
                <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-2 py-2 transition-colors hover:bg-[#F8FBFF]">
                  <span className="flex items-center gap-2 font-semibold text-[#0F172A]">
                    <Lock
                      className="h-4 w-4 text-[#0A74B8]"
                      aria-hidden="true"
                    />
                    Persetujuan Privasi (UU PDP 27/2022)
                  </span>
                  <input
                    type="checkbox"
                    checked={uuPdpConsent}
                    onChange={(e) => setUuPdpConsent(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0A74B8]"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Bagian 2: Rekomendasi AI Job Matching (Full-view band) */}
      <section
        id="bagian-matching"
        className="scroll-mt-20 flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center border-t border-[#DCE8F3] bg-[#F4F8FC] py-14"
      >
        <div className="mx-auto w-full max-w-[1280px] space-y-5 px-6 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              02. Rekomendasi AI Job Matching ({filteredJobs.length})
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Diurutkan otomatis berdasarkan Cosine Similarity (%) dan kedekatan domisili kecamatan
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari posisi, perusahaan, skill..."
                className="w-full rounded-xl border border-[#DCE8F3] bg-white py-2.5 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-slate-400 focus-visible:border-[#0A74B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8]"
              />
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-[#DCE8F3] bg-white p-1">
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
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] ${
                    jobFilter === tab.id
                      ? "bg-[#0A74B8] text-white"
                      : "text-slate-600 hover:text-[#0A74B8]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {(!nikVerified || !isNikValid || !uuPdpConsent) && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            Lengkapi NIK 16 digit, aktifkan validasi NIK Dukcapil, dan centang persetujuan UU PDP pada Bagian 01 untuk mengaktifkan fitur Lamar Instan (1-Klik).
          </div>
        )}

        {/* Single-layer AI Career Advisor Card (no nested boxes) */}
        <div className="rounded-2xl border border-[#BAE0FD] bg-[#F0F8FF] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Image
                src="/images/icon-ai-matching.png"
                alt="Ikon Asisten Karier AI"
                width={56}
                height={56}
                className="animate-float-delayed h-14 w-14 shrink-0 object-contain"
              />
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Asisten Karier AI (S-Talent Engine)
                </h3>
                <p className="text-xs text-slate-600">
                  Analisis kecocokan lowongan &amp; rekomendasi pelatihan BLK Disnaker
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={aiLoading}
              onClick={handleRunAiAnalysis}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A74B8] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#085f99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74B8] focus-visible:ring-offset-2 disabled:opacity-60"
            >
              {aiLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Menganalisis Profil...</span>
                </>
              ) : (
                <span>
                  {aiAnalysis ? "Analisis Ulang AI" : "Analisis Kecocokan AI"}
                </span>
              )}
            </button>
          </div>

          {aiError && (
            <p className="mt-3 text-xs font-semibold text-red-700">
              {aiError}
            </p>
          )}

          {aiAnalysis && (
            <div className="mt-4 max-w-4xl whitespace-pre-line border-t border-[#CBE4F7] pt-4 text-xs leading-[1.75] text-[#0F172A]">
              {aiAnalysis}
            </div>
          )}
        </div>

        {/* 2-Column Job Cards directly on page background (flat, single layer) */}
        <div className="grid gap-4 md:grid-cols-2">
          {filteredJobs.length === 0 ? (
            <div className="surface-card col-span-full rounded-2xl p-8 text-center">
              <p className="text-sm font-semibold text-[#0F172A]">
                Tidak ada lowongan yang sesuai filter saat ini.
              </p>
              <button
                type="button"
                onClick={() => {
                  setJobFilter("all");
                  setSearchQuery("");
                }}
                className="mt-3 rounded-full bg-[#0A74B8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#085f99]"
              >
                Tampilkan Semua Lowongan
              </button>
            </div>
          ) : (
            filteredJobs.map(({ job, score, matchedSkills, missingSkills }) => {
              const isHighMatch = score >= 75;
              const isApplied = appliedJobIds.includes(job.id);

              return (
                <article
                  key={job.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                    isHighMatch
                      ? "border-[#BAE0FD] bg-white"
                      : "border-[#DCE8F3] bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base font-bold text-[#0F172A]">
                            {job.title}
                          </h3>
                          {job.smartPartnerBadge && (
                            <BadgeCheck
                              className="h-4.5 w-4.5 shrink-0 fill-[#0A74B8] text-white"
                              aria-label="Smart Partner Pemkot"
                            />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-slate-500">
                          {job.company}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                          isHighMatch
                            ? "bg-[#0A74B8] text-white"
                            : "bg-amber-50 text-amber-900"
                        }`}
                      >
                        {score}% Match
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#0A74B8]"
                          aria-hidden="true"
                        />
                        Kec. {job.kecamatan}
                      </span>
                      <span>• {job.education}</span>
                      <span className="font-bold text-[#0F172A]">
                        • {job.salaryRange}
                      </span>
                      <span>• {job.openSeats} kuota</span>
                    </div>

                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF3F8]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isHighMatch ? "bg-[#0A74B8]" : "bg-amber-400"
                        }`}
                        style={{ width: `${score}%` }}
                      />
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {matchedSkills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md bg-[#E6F3FC] px-2 py-0.5 text-[11px] font-semibold text-[#0A74B8]"
                        >
                          ✓ {s}
                        </span>
                      ))}
                      {missingSkills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800"
                        >
                          Gap: {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-[#EEF3F8] pt-3.5">
                    {isHighMatch ? (
                      <button
                        type="button"
                        disabled={
                          isApplied || !nikVerified || !isNikValid || !uuPdpConsent
                        }
                        onClick={() => applyJob(job, score)}
                        className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                          isApplied
                            ? "bg-[#E6F3FC] text-[#0A74B8]"
                            : "bg-[#0A74B8] text-white hover:bg-[#085f99] disabled:opacity-40"
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <CheckCircle2
                              className="h-4 w-4 text-[#0A74B8]"
                              aria-hidden="true"
                            />
                            <span>Lamaran Terkirim (Notifikasi WA Aktif)</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Lamar Instan (1-Klik)</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <p className="text-xs font-medium leading-relaxed text-amber-800">
                        Match &lt; 75%: Selesaikan modul BLK di Bagian 03 untuk menutup gap{" "}
                        <span className="font-bold">
                          ({missingSkills.join(", ")})
                        </span>
                        .
                      </p>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
        </div>
      </section>

      {/* Bagian 3: Tutup Skill Gap BLK Disnaker (Full-view band) */}
      <section
        id="bagian-blk"
        className="scroll-mt-20 flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center border-t border-[#DCE8F3] bg-white py-14"
      >
        <div className="mx-auto w-full max-w-[1280px] space-y-5 px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              03. Tutup Skill Gap via Pelatihan BLK Disnaker
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Pelatihan vokasi gratis berbasis kebutuhan industri Kota Semarang untuk mendongkrak Match Score ≥ 75%
            </p>
          </div>
          <GraduationCap
            className="h-5 w-5 text-[#0A74B8]"
            aria-hidden="true"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {recommendedBlk.slice(0, 3).map(({ course, missingCount }) => {
            const isDone = completedBlkIds.includes(course.id);
            return (
              <div
                key={course.id}
                className="surface-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      {course.title}
                    </h3>
                    <span className="shrink-0 rounded-md bg-[#E6F3FC] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0A74B8]">
                      +{course.matchBoost}%
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    {course.provider} • {course.duration}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {course.schedule}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {course.skillsCovered.map((s) => {
                      const alreadyHas = selectedSkills.includes(s);
                      return (
                        <span
                          key={s}
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            alreadyHas
                              ? "bg-[#E6F3FC] text-[#0A74B8]"
                              : "bg-[#EEF3F8] text-[#0F172A]"
                          }`}
                        >
                          {alreadyHas ? "✓ " : ""}
                          {s}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isDone}
                  onClick={() =>
                    enrollBlk(course.id, course.skillsCovered, course.title)
                  }
                  className={`mt-5 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                    isDone
                      ? "bg-[#E6F3FC] text-[#0A74B8]"
                      : "border border-[#0A74B8] bg-white text-[#0A74B8] hover:bg-[#0A74B8] hover:text-white"
                  }`}
                >
                  <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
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
      </section>

      {/* Bagian 4: Notifikasi WhatsApp & Jadwal Wawancara (Full-view band) */}
      <section
        id="bagian-notifikasi"
        className="scroll-mt-20 flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center border-t border-[#DCE8F3] bg-[#F4F8FC] py-14"
      >
        <div className="mx-auto w-full max-w-[1280px] space-y-5 px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              04. Notifikasi WhatsApp Gateway &amp; Jadwal Wawancara
            </h2>
            <span className="rounded-md bg-[#EF4444] px-2 py-0.5 font-mono text-xs font-bold text-white">
              {String(notifications.length).padStart(2, "0")}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A74B8]">
            <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp &amp; Email Aktif
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="surface-card rounded-2xl p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#0F172A]">
                  {n.title}
                </span>
                <span className="shrink-0 text-[11px] text-slate-500">
                  {n.time}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {n.detail}
              </p>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0A74B8]">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{n.channel}</span>
              </p>
            </div>
          ))}
        </div>
        </div>
      </section>
    </div>
  );
}
