export interface KecamatanData {
  id: string;
  name: string;
  cluster: "prioritas" | "industri" | "kampus" | "penyangga";
  clusterLabel: string;
  density: string;
  jobSeekers: number;
  verifiedJobs: number;
  topSkillGap: string;
  blkRecommendation: string;
  growthNote?: string;
  // Real GPS coordinates (Kota Semarang) + schematic fallback
  lat: number;
  lng: number;
  cx: number;
  cy: number;
  r: number;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  kecamatan: string;
  sector: string;
  education: "SMA/SMK" | "D3" | "S1" | "D3/S1";
  salaryRange: string;
  skkniCode: string;
  requiredSkills: string[];
  verifiedPartner: boolean;
  smartPartnerBadge: boolean;
  openSeats: number;
}

export interface BlkCourse {
  id: string;
  title: string;
  provider: string;
  kecamatan: string;
  duration: string;
  skillsCovered: string[];
  matchBoost: number;
  quota: number;
  schedule: string;
  isFree: boolean;
}

export interface SkillGapItem {
  domain: string;
  industryDemand: number;
  talentReadiness: number;
  gap: number;
  topNeededSkills: string[];
}

export const MACRO_STATS = {
  ipmSemarang: 85.8,
  ipmJateng: 74.77,
  tptPercent: 5.65,
  tptCountOfficial: 56228,
  tptCountEstimated: 62278,
  economicGrowth: 6.49,
  uhhYears: 78.72,
  rlsYears: 11.11,
  hlsYears: 15.58,
  verifiedAccounts: 42850,
  targetCapacity: 100000,
  aiAccuracy: 87.4,
  avgResponseTime: 0.85,
  uptimeSla: 99.5,
  susTarget: 75,
};

export const TPT_TREND = [
  { year: "2020", tpt: 4.5, note: "Awal pandemi" },
  { year: "2021", tpt: 9.57, note: "Puncak disrupsi" },
  { year: "2022", tpt: 7.6, note: "Pemulihan bertahap" },
  { year: "2023", tpt: 6.45, note: "Transisi industri" },
  { year: "2024", tpt: 5.82, note: "Melandai lambat" },
  { year: "2025", tpt: 5.65, note: "Paradoks IPM 85,80" },
];

export const APKL_USG_ISSUES = [
  {
    code: "Isu 1",
    title: "Gap IPM Tinggi (85,80) vs Pengangguran Terdidik (TPT 5,65%)",
    apkl: 17,
    apklDetail: "A:5, P:4, K:4, L:4",
    usg: 14,
    usgDetail: "U:5, S:5, G:4",
    status: "CORE ISSUE (Ranking 1)",
    isCore: true,
  },
  {
    code: "Isu 2",
    title: "Ketimpangan Spasial Kemiskinan (4,03%) & Sisa Kawasan Kumuh (7,97 ha)",
    apkl: 13,
    apklDetail: "A:4, P:3, K:3, L:3",
    usg: 10,
    usgDetail: "U:4, S:3, G:3",
    status: "Memenuhi (Ranking 2)",
    isCore: false,
  },
  {
    code: "Isu 3",
    title: "Disparitas Kepadatan Penduduk (10,2x) & Growth Pinggiran (Mijen 3,93%)",
    apkl: 12,
    apklDetail: "A:3, P:3, K:3, L:3",
    usg: 9,
    usgDetail: "U:3, S:3, G:3",
    status: "Memenuhi (Ranking 3)",
    isCore: false,
  },
];

export const AHP_COMPARISON = [
  {
    name: "Alt. A: S-Talent AI (Full Cloud AI)",
    score: 4.3,
    rank: 1,
    selected: true,
    highlights: "AI Matching Otomatis (5/5), Auto-Scaling Cloud 99,5% (5/5), AES-256 + Cloud WAF",
  },
  {
    name: "Alt. B: STH-Vokasi (Hybrid + LMS)",
    score: 3.7,
    rank: 2,
    selected: false,
    highlights: "Matching + LMS (4/5), Hybrid Cloud (4/5), Kompleksitas integrasi LMS tinggi",
  },
  {
    name: "Alt. C: Si-Naker (On-Premise Pemkot)",
    score: 3.5,
    rank: 3,
    selected: false,
    highlights: "Keyword Match Manual (2/5), Rawan bottleneck saat Job Fair (3/5)",
  },
];

export const SMART_CITY_PILLARS = [
  {
    pilar: "Smart Economy",
    relevance: "Sangat Tinggi",
    status: "Pilar Utama",
    role: "Jangkar utama optimasi pasar kerja melalui AI job-matching, inkubasi talenta, dan link-and-match industri.",
    active: true,
  },
  {
    pilar: "Smart Governance",
    relevance: "Sangat Tinggi",
    status: "Pilar Pendukung",
    role: "Penyediaan basis data ketenagakerjaan terpadu (Disnaker, Dukcapil, BPS) dan regulasi insentif industri lokal.",
    active: true,
  },
  {
    pilar: "Smart Society",
    relevance: "Tinggi",
    status: "Pilar Pendukung",
    role: "Penyelarasan kurikulum perguruan tinggi/vokasi serta program upskilling & reskilling angkatan kerja muda.",
    active: true,
  },
  {
    pilar: "Smart Branding",
    relevance: "Sedang",
    status: "Pilar Pendukung",
    role: "Promosi Kota Semarang sebagai simpul talenta terdidik unggul untuk menarik investasi industri bernilai tambah.",
    active: true,
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    layer: "Lapisan 4: Aplikasi (Application Layer)",
    subtitle: "Antarmuka Pengguna Multi-Peran",
    items: [
      {
        title: "Mobile App & Web Portal Pencari Kerja",
        desc: "Flutter (Android/iOS) & Next.js Web Responsive. Profil CV, AI Match Score %, Rekomendasi Upskilling BLK.",
      },
      {
        title: "Portal Dashboard Industri & UMKM",
        desc: "Posting lowongan terverifikasi SKKNI, Talent Ranking otomatis, penjadwalan wawancara.",
      },
      {
        title: "Dashboard Disnaker & GIS Spasial",
        desc: "Analitik Skill Gap real-time, Peta 16 Kecamatan Semarang, Tracer Study Kota (3–6 bulan).",
      },
    ],
  },
  {
    layer: "Lapisan 3: Platform (Platform & AI Layer)",
    subtitle: "Komputasi Awan & Kecerdasan Buatan",
    items: [
      {
        title: "Orkestrasi & Runtime",
        desc: "Ubuntu Server LTS + Docker & Kubernetes (Auto-Scaling Microservices untuk >1.000 concurrent users).",
      },
      {
        title: "AI Matching & Search Engine",
        desc: "Python (FastAPI) + ElasticSearch + Scikit-Learn / OpenAI API (Cosine Similarity & NLP Ekstraksi CV).",
      },
      {
        title: "Basis Data Terpadu",
        desc: "PostgreSQL (Transaksi & Lowongan SKKNI), MongoDB (Profil/CV JSON), Redis (Session & AI Cache).",
      },
    ],
  },
  {
    layer: "Lapisan 2: Jaringan (Network & Security)",
    subtitle: "Keamanan Siber & Kepatuhan UU PDP",
    items: [
      {
        title: "Jaringan Transport Terenkripsi",
        desc: "Internet Publik 4G/5G/Fiber, Protokol HTTPS / TLS 1.3, target response time < 2 detik.",
      },
      {
        title: "Keamanan Siber & Perlindungan Data",
        desc: "Cloudflare WAF & DDoS Shield, Enkripsi AES-256 (UU PDP No. 27/2022), API Gateway + Rate Limiting.",
      },
      {
        title: "Integrasi Eksternal & Notifikasi",
        desc: "API Dukcapil (Verifikasi NIK), API BLK Disnaker & BKK Kampus, WhatsApp Gateway & Email.",
      },
    ],
  },
  {
    layer: "Lapisan 1: Perangkat (Device & Cloud Infra)",
    subtitle: "End-Point & Managed Public Cloud",
    items: [
      {
        title: "User End-Point Pencari Kerja",
        desc: "Smartphone Android 10+ / iOS 14+ & Browser Mobile-First (Kapasitas target 100.000 akun).",
      },
      {
        title: "Workstation Admin & Mitra Industri",
        desc: "PC / Laptop Operator Disnaker, HR Perusahaan Mitra, Admin BKK Perguruan Tinggi.",
      },
      {
        title: "Managed Public Cloud (Region Jakarta)",
        desc: "AWS / Google Cloud Platform, Uptime SLA 99,5% (24/7), Multi-AZ Backup & Load Balancer.",
      },
    ],
  },
];

export const KECAMATAN_LIST: KecamatanData[] = [
  {
    id: "tugu",
    name: "Tugu",
    cluster: "industri",
    clusterLabel: "Klaster Kawasan Industri (KIW)",
    density: "1.201,59 jiwa/km²",
    jobSeekers: 2140,
    verifiedJobs: 620,
    topSkillGap: "Otomasi Industri 4.0 & K3 Manufaktur",
    blkRecommendation: "Pelatihan PLC & Otomasi Industri BLK",
    lat: -6.9765,
    lng: 110.3342,
    cx: 82,
    cy: 112,
    r: 18,
  },
  {
    id: "ngaliyan",
    name: "Ngaliyan",
    cluster: "penyangga",
    clusterLabel: "Koridor Industri & Permukiman Barat",
    density: "3.850 jiwa/km²",
    jobSeekers: 4120,
    verifiedJobs: 310,
    topSkillGap: "Supply Chain & Data Analytics",
    blkRecommendation: "Data Analytics & Manajemen Logistik",
    lat: -7.0012,
    lng: 110.3489,
    cx: 132,
    cy: 165,
    r: 16,
  },
  {
    id: "mijen",
    name: "Mijen",
    cluster: "kampus",
    clusterLabel: "Wilayah Tumbuh Cepat (+3,93%/th)",
    density: "1.420 jiwa/km²",
    jobSeekers: 2680,
    verifiedJobs: 145,
    topSkillGap: "Digital Marketing & Agribisnis Modern",
    blkRecommendation: "Digital Marketing UMKM & E-Commerce",
    growthNote: "Laju pertumbuhan penduduk tertinggi 3,93%/tahun",
    lat: -7.0642,
    lng: 110.3125,
    cx: 95,
    cy: 268,
    r: 17,
  },
  {
    id: "semarang-barat",
    name: "Semarang Barat",
    cluster: "prioritas",
    clusterLabel: "Prioritas Intervensi Tinggi (Padat)",
    density: "7.210 jiwa/km²",
    jobSeekers: 5340,
    verifiedJobs: 290,
    topSkillGap: "Cloud Support & Full-Stack Web",
    blkRecommendation: "Bootcamp Cloud & IT Support BLK",
    lat: -6.9852,
    lng: 110.3886,
    cx: 192,
    cy: 142,
    r: 17,
  },
  {
    id: "semarang-utara",
    name: "Semarang Utara",
    cluster: "prioritas",
    clusterLabel: "Prioritas Intervensi Tinggi (Tanjungmas)",
    density: "10.890 jiwa/km²",
    jobSeekers: 4980,
    verifiedJobs: 275,
    topSkillGap: "Logistik Pelabuhan & Administrasi Ekspor",
    blkRecommendation: "Sertifikasi Logistik Kepabeanan & Excel BI",
    lat: -6.9585,
    lng: 110.4215,
    cx: 255,
    cy: 92,
    r: 17,
  },
  {
    id: "semarang-tengah",
    name: "Semarang Tengah",
    cluster: "kampus",
    clusterLabel: "Klaster Pusat Jasa & Kampus (UDINUS)",
    density: "9.450 jiwa/km²",
    jobSeekers: 3650,
    verifiedJobs: 540,
    topSkillGap: "UI/UX Design, FinTech & AI Prompting",
    blkRecommendation: "Inkubasi UI/UX & Digital Product BKK",
    lat: -6.9825,
    lng: 110.4198,
    cx: 252,
    cy: 148,
    r: 18,
  },
  {
    id: "semarang-timur",
    name: "Semarang Timur",
    cluster: "prioritas",
    clusterLabel: "Prioritas Intervensi Tinggi (Terpadat)",
    density: "12.261,64 jiwa/km²",
    jobSeekers: 5890,
    verifiedJobs: 210,
    topSkillGap: "Data Analytics, Cloud AWS & Digital Marketing",
    blkRecommendation: "Bootcamp Cloud & Cybersecurity BLK Disnaker",
    growthNote: "Kepadatan tertinggi Kota Semarang (10,2x Kec. Tugu)",
    lat: -6.9802,
    lng: 110.4355,
    cx: 312,
    cy: 138,
    r: 20,
  },
  {
    id: "gayamsari",
    name: "Gayamsari",
    cluster: "penyangga",
    clusterLabel: "Koridor Jasa & Perdagangan Timur",
    density: "11.120 jiwa/km²",
    jobSeekers: 3210,
    verifiedJobs: 180,
    topSkillGap: "Akuntansi Digital & CRM Ritel",
    blkRecommendation: "Akuntansi UMKM & Sistem ERP Dasar",
    lat: -6.9942,
    lng: 110.4495,
    cx: 348,
    cy: 158,
    r: 15,
  },
  {
    id: "genuk",
    name: "Genuk",
    cluster: "industri",
    clusterLabel: "Klaster Kawasan Industri Timur",
    density: "4.680 jiwa/km²",
    jobSeekers: 4410,
    verifiedJobs: 590,
    topSkillGap: "Teknisi Mekatronika & Quality Control",
    blkRecommendation: "Reskilling Otomasi Manufaktur & K3",
    lat: -6.9602,
    lng: 110.4785,
    cx: 412,
    cy: 110,
    r: 19,
  },
  {
    id: "pedurungan",
    name: "Pedurungan",
    cluster: "penyangga",
    clusterLabel: "Kawasan Permukiman Padat Timur",
    density: "9.180 jiwa/km²",
    jobSeekers: 5120,
    verifiedJobs: 230,
    topSkillGap: "Flutter Mobile Dev & Digital Marketing",
    blkRecommendation: "Mobile App & E-Commerce Acceleration",
    lat: -7.0075,
    lng: 110.4725,
    cx: 405,
    cy: 188,
    r: 16,
  },
  {
    id: "candisari",
    name: "Candisari",
    cluster: "prioritas",
    clusterLabel: "Prioritas Intervensi Tinggi (Padat)",
    density: "11.820 jiwa/km²",
    jobSeekers: 3890,
    verifiedJobs: 165,
    topSkillGap: "Cybersecurity Dasar & Administrasi Perkantoran",
    blkRecommendation: "Literasi AI Perkantoran & Keamanan Siber",
    lat: -7.0155,
    lng: 110.4275,
    cx: 268,
    cy: 204,
    r: 17,
  },
  {
    id: "gajahmungkur",
    name: "Gajahmungkur",
    cluster: "penyangga",
    clusterLabel: "Kawasan Jasa Pendidikan & Kesehatan",
    density: "6.420 jiwa/km²",
    jobSeekers: 2340,
    verifiedJobs: 195,
    topSkillGap: "Health Informatics & Administrasi RS",
    blkRecommendation: "Sistem Informasi Manajemen & Layanan Publik",
    lat: -7.0108,
    lng: 110.4055,
    cx: 208,
    cy: 205,
    r: 15,
  },
  {
    id: "semarang-selatan",
    name: "Semarang Selatan",
    cluster: "penyangga",
    clusterLabel: "Koridor Komersial & Perkantoran",
    density: "10.340 jiwa/km²",
    jobSeekers: 2980,
    verifiedJobs: 320,
    topSkillGap: "Business Intelligence & Social Media Ads",
    blkRecommendation: "Power BI & Performance Marketing",
    lat: -6.9985,
    lng: 110.4252,
    cx: 245,
    cy: 178,
    r: 14,
  },
  {
    id: "gunungpati",
    name: "Gunungpati",
    cluster: "kampus",
    clusterLabel: "Klaster Kampus (UNNES)",
    density: "1.890 jiwa/km²",
    jobSeekers: 3760,
    verifiedJobs: 140,
    topSkillGap: "EdTech, Content Creation & Data Processing",
    blkRecommendation: "Link-and-Match BKK UNNES & Kewirausahaan",
    lat: -7.0895,
    lng: 110.3885,
    cx: 178,
    cy: 288,
    r: 18,
  },
  {
    id: "banyumanik",
    name: "Banyumanik",
    cluster: "penyangga",
    clusterLabel: "Koridor Selatan & Jasa Pendidikan",
    density: "5.240 jiwa/km²",
    jobSeekers: 3920,
    verifiedJobs: 260,
    topSkillGap: "Full-Stack Web & Project Management",
    blkRecommendation: "Sertifikasi Agile & Web Development",
    lat: -7.0685,
    lng: 110.4215,
    cx: 258,
    cy: 292,
    r: 16,
  },
  {
    id: "tembalang",
    name: "Tembalang",
    cluster: "kampus",
    clusterLabel: "Klaster Kampus Utama (UNDIP & Polines)",
    density: "4.530 jiwa/km²",
    jobSeekers: 6150,
    verifiedJobs: 410,
    topSkillGap: "Cloud Engineering, AI/ML & Industrial IoT",
    blkRecommendation: "Sinergi BKK UNDIP-Polines & Sertifikasi SKKNI",
    lat: -7.0535,
    lng: 110.4485,
    cx: 356,
    cy: 276,
    r: 19,
  },
];

export const ALL_SKILLS = [
  "Python",
  "SQL Data",
  "Power BI",
  "UI/UX",
  "Cloud AWS",
  "Flutter",
  "REST API",
  "React / Next.js",
  "Linux & Networking",
  "Cybersecurity",
  "Digital Marketing",
  "Otomasi PLC / IoT",
  "K3 Manufaktur",
  "Akuntansi & ERP",
];

export const JOB_LISTINGS: JobListing[] = [
  {
    id: "job-1",
    title: "Data Analyst Junior",
    company: "PT Kawasan Industri Wijayakusuma (KIW)",
    kecamatan: "Tugu",
    sector: "Manufaktur & Kawasan Industri",
    education: "D3/S1",
    salaryRange: "Rp6,2 jt",
    skkniCode: "SKKNI-TIK-DA-02",
    requiredSkills: ["Python", "SQL Data", "Power BI"],
    verifiedPartner: true,
    smartPartnerBadge: true,
    openSeats: 6,
  },
  {
    id: "job-2",
    title: "Flutter Mobile Developer",
    company: "Semarang Digital Tech Hub",
    kecamatan: "Semarang Tengah",
    sector: "Teknologi Informasi",
    education: "D3/S1",
    salaryRange: "Rp6,5 jt",
    skkniCode: "SKKNI-TIK-MOB-04",
    requiredSkills: ["Flutter", "REST API", "UI/UX"],
    verifiedPartner: true,
    smartPartnerBadge: true,
    openSeats: 4,
  },
  {
    id: "job-3",
    title: "IT Support & Cloud Operations",
    company: "Bank Jateng Digital Center",
    kecamatan: "Semarang Tengah",
    sector: "Perbankan & FinTech",
    education: "D3/S1",
    salaryRange: "Rp5,8 jt",
    skkniCode: "SKKNI-TIK-CLD-01",
    requiredSkills: ["Linux & Networking", "Cloud AWS", "Cybersecurity"],
    verifiedPartner: true,
    smartPartnerBadge: true,
    openSeats: 5,
  },
  {
    id: "job-4",
    title: "Teknisi Otomasi & PLC Industri",
    company: "PT Nusantara Manufaktur Genuk",
    kecamatan: "Genuk",
    sector: "Industri Pengolahan",
    education: "SMA/SMK",
    salaryRange: "Rp4,8 jt",
    skkniCode: "SKKNI-IND-OTM-03",
    requiredSkills: ["Otomasi PLC / IoT", "K3 Manufaktur", "Linux & Networking"],
    verifiedPartner: true,
    smartPartnerBadge: true,
    openSeats: 12,
  },
  {
    id: "job-5",
    title: "Digital Marketing & E-Commerce Specialist",
    company: "KADIN UMKM Kreatif Kota Lama",
    kecamatan: "Semarang Utara",
    sector: "UMKM & Ekonomi Kreatif",
    education: "SMA/SMK",
    salaryRange: "Rp4,5 jt",
    skkniCode: "SKKNI-MKT-DIG-01",
    requiredSkills: ["Digital Marketing", "UI/UX", "Power BI"],
    verifiedPartner: true,
    smartPartnerBadge: false,
    openSeats: 8,
  },
  {
    id: "job-6",
    title: "Full-Stack Web Engineer (Next.js)",
    company: "Diskominfo Smart City Partner Lab",
    kecamatan: "Tembalang",
    sector: "GovTech & SaaS",
    education: "S1",
    salaryRange: "Rp7,2 jt",
    skkniCode: "SKKNI-TIK-WEB-05",
    requiredSkills: ["React / Next.js", "REST API", "SQL Data", "Cloud AWS"],
    verifiedPartner: true,
    smartPartnerBadge: true,
    openSeats: 3,
  },
];

export const BLK_COURSES: BlkCourse[] = [
  {
    id: "blk-1",
    title: "Bootcamp Cloud & Cybersecurity Dasar",
    provider: "BLK Disnaker Kota Semarang",
    kecamatan: "Pedurungan / Semarang Timur",
    duration: "4 Minggu (Intensif)",
    skillsCovered: ["Cloud AWS", "Cybersecurity", "Linux & Networking"],
    matchBoost: 18,
    quota: 40,
    schedule: "Gelombang Mei 2026 • Gratis APBD",
    isFree: true,
  },
  {
    id: "blk-2",
    title: "Data Analytics, SQL & Power BI untuk Industri",
    provider: "BLK Disnaker x BKK UNDIP",
    kecamatan: "Tembalang",
    duration: "3 Minggu (Hybrid)",
    skillsCovered: ["Python", "SQL Data", "Power BI"],
    matchBoost: 16,
    quota: 50,
    schedule: "Gelombang Mei 2026 • Gratis APBD",
    isFree: true,
  },
  {
    id: "blk-3",
    title: "Sertifikasi Otomasi Industri 4.0 & K3",
    provider: "BLK Disnaker x KIW Tugu",
    kecamatan: "Tugu",
    duration: "4 Minggu (Praktik Lab)",
    skillsCovered: ["Otomasi PLC / IoT", "K3 Manufaktur"],
    matchBoost: 22,
    quota: 35,
    schedule: "Gelombang Juni 2026 • Gratis APBD",
    isFree: true,
  },
  {
    id: "blk-4",
    title: "Mobile Flutter & Full-Stack Web Accelerator",
    provider: "BKK UDINUS x Semarang Digital Hub",
    kecamatan: "Semarang Tengah",
    duration: "5 Minggu",
    skillsCovered: ["Flutter", "React / Next.js", "REST API", "UI/UX"],
    matchBoost: 20,
    quota: 30,
    schedule: "Gelombang Juni 2026 • Beasiswa Smart Partner",
    isFree: true,
  },
  {
    id: "blk-5",
    title: "Digital Marketing & Akuntansi UMKM",
    provider: "BLK Disnaker x KADIN Semarang",
    kecamatan: "Semarang Utara",
    duration: "2 Minggu",
    skillsCovered: ["Digital Marketing", "Akuntansi & ERP"],
    matchBoost: 15,
    quota: 60,
    schedule: "Gelombang Mei 2026 • Gratis APBD",
    isFree: true,
  },
];

export const SKILL_GAP_METRICS: SkillGapItem[] = [
  {
    domain: "Cloud & Cybersecurity",
    industryDemand: 82,
    talentReadiness: 35,
    gap: 47,
    topNeededSkills: ["Cloud AWS", "Linux & Networking", "Cybersecurity"],
  },
  {
    domain: "Otomasi Industri 4.0",
    industryDemand: 78,
    talentReadiness: 39,
    gap: 39,
    topNeededSkills: ["Otomasi PLC / IoT", "K3 Manufaktur"],
  },
  {
    domain: "Full-Stack & Mobile Dev",
    industryDemand: 85,
    talentReadiness: 52,
    gap: 33,
    topNeededSkills: ["React / Next.js", "Flutter", "REST API"],
  },
  {
    domain: "Data Analytics & BI",
    industryDemand: 80,
    talentReadiness: 58,
    gap: 22,
    topNeededSkills: ["Python", "SQL Data", "Power BI"],
  },
  {
    domain: "Digital Marketing UMKM",
    industryDemand: 70,
    talentReadiness: 63,
    gap: 7,
    topNeededSkills: ["Digital Marketing", "UI/UX"],
  },
];

export const TRACER_STUDY_DATA = [
  { jenjang: "SMK / Vokasi", alumniTracked: 14200, absorbed3Mo: 68, absorbed6Mo: 81, avgMatchScore: 82 },
  { jenjang: "SMA Sederajat", alumniTracked: 8400, absorbed3Mo: 54, absorbed6Mo: 71, avgMatchScore: 76 },
  { jenjang: "Diploma (D3/D4)", alumniTracked: 7650, absorbed3Mo: 74, absorbed6Mo: 86, avgMatchScore: 85 },
  { jenjang: "Sarjana (S1)", alumniTracked: 12600, absorbed3Mo: 71, absorbed6Mo: 84, avgMatchScore: 84 },
];

/**
 * Menghitung Cosine Similarity berbasis vektor biner keterampilan + bonus kesesuaian domisili kecamatan
 * sesuai deskripsi mesin AI Smart Job-Matching pada Proposal S-Talent AI.
 */
export function computeCosineMatchScore(
  candidateSkills: string[],
  requiredSkills: string[],
  candidateKecamatan?: string,
  jobKecamatan?: string
): { score: number; matchedSkills: string[]; missingSkills: string[] } {
  const candidateSet = new Set(candidateSkills);
  const matchedSkills = requiredSkills.filter((s) => candidateSet.has(s));
  const missingSkills = requiredSkills.filter((s) => !candidateSet.has(s));

  if (requiredSkills.length === 0 || candidateSkills.length === 0) {
    return { score: 0, matchedSkills: [], missingSkills: requiredSkills };
  }

  // Cosine similarity between candidate skill vector and job skill vector (weighted toward job coverage)
  const dotProduct = matchedSkills.length;
  const magJob = Math.sqrt(requiredSkills.length);
  const magCandidate = Math.sqrt(Math.max(candidateSkills.length, requiredSkills.length));
  const rawCosine = dotProduct / (magJob * magCandidate);

  // Coverage ratio gives practical job-readiness weight
  const coverage = matchedSkills.length / requiredSkills.length;
  let score = Math.round((coverage * 0.72 + rawCosine * 0.28) * 100);

  // Proximity bonus (GIS 16 Kecamatan) up to +4% if same kecamatan, without exceeding 99%
  if (candidateKecamatan && jobKecamatan && candidateKecamatan === jobKecamatan && matchedSkills.length > 0) {
    score = Math.min(99, score + 4);
  }

  return {
    score: Math.min(99, Math.max(0, score)),
    matchedSkills,
    missingSkills,
  };
}

