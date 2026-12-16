export interface SeedStory {
  id: string;
  partnerId: string;
  partnerName: string;
  logoSrc: string;
  verified: boolean;
  headline: string;
  summary: string;
  location: string;
  sourceUrl: string;
  youtubeId: string;
  sortOrder: number;
}

export interface SeedFeedPost {
  id: string;
  partnerId: string;
  author: string;
  authorLogo: string;
  role: string;
  timeLabel: string;
  category: "lowongan" | "blk";
  headline: string;
  summary: string;
  meta: string;
  skkni: string;
  ctaHref: string;
  ctaLabel: string;
  likesCount: number;
  youtubeId: string;
  imageSrc: string;
  pinned: boolean;
}

export const SEMARANG_STORIES_SEED: SeedStory[] = [
  {
    id: "story-kiw",
    partnerId: "kiw",
    partnerName: "PT KIW",
    logoSrc: "/images/partners/kiw.jpg",
    verified: true,
    headline: "Kawasan Industri Wijayakusuma (Smart Eco Industrial Park)",
    summary:
      "PT KIW mengelola kawasan industri strategis di Kec. Tugu, Kota Semarang dengan kebutuhan talenta Data Analyst, Otomasi Industri 4.0, dan Logistik Ekspor.",
    location: "Jl. Raya Semarang–Kendal KM 12, Kec. Tugu",
    sourceUrl: "https://www.youtube.com/watch?v=CScfSpGCnws",
    youtubeId: "CScfSpGCnws",
    sortOrder: 1,
  },
  {
    id: "story-blk",
    partnerId: "blk",
    partnerName: "BLK Disnaker",
    logoSrc: "/images/partners/semarang.png",
    verified: true,
    headline: "UPTD BLK Disnaker Kota Semarang (Gratis APBD via SIKER)",
    summary:
      "Pelatihan Berbasis Kompetensi (PBK) gratis bagi warga ber-KTP Semarang di Gayamsari & Mijen: Operator Komputer Muda, Desainer Grafis Muda, hingga Uji Kompetensi resmi.",
    location: "Gayamsari & Mijen • Jl. Ki Mangunsarkoro No. 21",
    sourceUrl: "https://siker.semarangkota.go.id/",
    youtubeId: "3Kd_9fXNiso",
    sortOrder: 2,
  },
  {
    id: "story-bbpvp",
    partnerId: "bbpvp",
    partnerName: "BBPVP Semarang",
    logoSrc: "/images/partners/semarang.png",
    verified: true,
    headline: "Balai Besar Pelatihan Vokasi & Produktivitas Semarang",
    summary:
      "Tuan rumah Job Fair Solusi Bursa Kerja & Naker Fest Kota Semarang serta pelatihan Smart PBL (Project Based Learning) kejuruan TIK, Bisnis Manajemen, dan Fashion Tech.",
    location: "Jl. Brigjen Sudiarto No. 118, Kec. Pedurungan",
    sourceUrl: "https://www.youtube.com/watch?v=AZHiswqFHps",
    youtubeId: "AZHiswqFHps",
    sortOrder: 3,
  },
  {
    id: "story-bankjateng",
    partnerId: "bankjateng",
    partnerName: "Bank Jateng",
    logoSrc: "/images/partners/bankjateng.png",
    verified: true,
    headline: "Bank Jateng Digital Center & FinTech Jawa Tengah",
    summary:
      "Transformasi layanan perbankan daerah di Koridor Pemuda Semarang Tengah membuka peluang IT Support, Cloud Operations, dan Digital Banking Analyst.",
    location: "Jl. Pemuda No. 142, Kec. Semarang Tengah",
    sourceUrl: "https://www.youtube.com/watch?v=AZHiswqFHps",
    youtubeId: "AZHiswqFHps",
    sortOrder: 4,
  },
  {
    id: "story-undip",
    partnerId: "undip",
    partnerName: "BKK UNDIP",
    logoSrc: "/images/partners/undip.png",
    verified: true,
    headline: "UNDIP Grand Career Exhibition (UGCE) & Career Center",
    summary:
      "Pameran karier dan bursa kerja resmi Universitas Diponegoro di Tembalang yang mempertemukan mahasiswa serta alumni dengan puluhan perusahaan mitra.",
    location: "Kampus Tembalang, Kec. Tembalang",
    sourceUrl: "https://www.youtube.com/watch?v=BctyJKpJ_4w",
    youtubeId: "BctyJKpJ_4w",
    sortOrder: 5,
  },
  {
    id: "story-diskominfo",
    partnerId: "diskominfo",
    partnerName: "Diskominfo",
    logoSrc: "/images/partners/semarang.png",
    verified: true,
    headline: "Semarang Smart City & Layanan Publik Digital",
    summary:
      "Penguatan ekosistem Smart Economy dan integrasi portal ketenagakerjaan kota berbasis AI, Cloud Region Jakarta, dan perlindungan data pribadi UU PDP.",
    location: "Jl. Pemuda No. 148, Kec. Semarang Tengah",
    sourceUrl: "https://semarangkota.go.id/",
    youtubeId: "3Kd_9fXNiso",
    sortOrder: 6,
  },
  {
    id: "story-kadin",
    partnerId: "kadin",
    partnerName: "KADIN UMKM",
    logoSrc: "/images/partners/kadin.png",
    verified: true,
    headline: "Akselerasi Ekonomi Kreatif & UMKM Kota Lama",
    summary:
      "KADIN Kota Semarang mendorong digitalisasi UMKM koridor Kota Lama–Tanjungmas melalui rekrutmen talenta Digital Marketing, E-Commerce, dan Desain Produk.",
    location: "Koridor Kota Lama, Kec. Semarang Utara",
    sourceUrl: "https://www.youtube.com/watch?v=AZHiswqFHps",
    youtubeId: "AZHiswqFHps",
    sortOrder: 7,
  },
  {
    id: "story-candi",
    partnerId: "candi",
    partnerName: "KI Candi",
    logoSrc: "/images/partners/kiw.jpg",
    verified: true,
    headline: "Kawasan Industri Candi Ngaliyan",
    summary:
      "Klaster industri manufaktur, farmasi, dan makanan-minuman di Semarang Barat–Ngaliyan yang menyerap ribuan tenaga kerja terampil dan lulusan vokasi.",
    location: "Jl. Gatot Subroto, Kec. Ngaliyan",
    sourceUrl: "https://www.youtube.com/watch?v=CScfSpGCnws",
    youtubeId: "CScfSpGCnws",
    sortOrder: 8,
  },
  {
    id: "story-pelindo",
    partnerId: "pelindo",
    partnerName: "Pelindo 3",
    logoSrc: "/images/partners/semarang.png",
    verified: true,
    headline: "Pelabuhan Tanjung Emas & Logistik Maritim",
    summary:
      "Digitalisasi sistem peti kemas dan rantai pasok pelabuhan di Semarang Utara membuka kebutuhan talenta Supply Chain, Data Operations, dan K3 Pelabuhan.",
    location: "Pelabuhan Tanjung Emas, Kec. Semarang Utara",
    sourceUrl: "https://www.youtube.com/watch?v=BctyJKpJ_4w",
    youtubeId: "BctyJKpJ_4w",
    sortOrder: 9,
  },
  {
    id: "story-unnes",
    partnerId: "unnes",
    partnerName: "BKK UNNES",
    logoSrc: "/images/partners/undip.png",
    verified: true,
    headline: "UNNES Career & Tracer Study Sekaran",
    summary:
      "Penyelarasan kompetensi lulusan kependidikan, teknik, dan ekonomi digital dari Gunungpati menuju kebutuhan industri dan UMKM Kota Semarang.",
    location: "Kampus Sekaran, Kec. Gunungpati",
    sourceUrl: "https://www.youtube.com/watch?v=BctyJKpJ_4w",
    youtubeId: "BctyJKpJ_4w",
    sortOrder: 10,
  },
  {
    id: "story-udinus",
    partnerId: "udinus",
    partnerName: "CC UDINUS",
    logoSrc: "/images/partners/undip.png",
    verified: true,
    headline: "UDINUS Career Center & Inkubator Startup",
    summary:
      "Pusat karier bidang Rekayasa Perangkat Lunak, Data Science, dan Desain Komunikasi Visual di Jl. Imam Bonjol, Kec. Semarang Tengah.",
    location: "Jl. Imam Bonjol No. 207, Kec. Semarang Tengah",
    sourceUrl: "https://www.youtube.com/watch?v=3Kd_9fXNiso",
    youtubeId: "3Kd_9fXNiso",
    sortOrder: 11,
  },
  {
    id: "story-polines",
    partnerId: "polines",
    partnerName: "BKK Polines",
    logoSrc: "/images/partners/undip.png",
    verified: true,
    headline: "Politeknik Negeri Semarang Link-and-Match Vokasi",
    summary:
      "Kolaborasi magang industri dan sertifikasi keahlian teknik elektro, sipil, dan akuntansi terapan bersama industri Jawa Tengah.",
    location: "Jl. Prof. Soedarto, Kec. Tembalang",
    sourceUrl: "https://www.youtube.com/watch?v=CScfSpGCnws",
    youtubeId: "CScfSpGCnws",
    sortOrder: 12,
  },
  {
    id: "story-smkn7",
    partnerId: "smkn7",
    partnerName: "BKK SMKN 7",
    logoSrc: "/images/partners/semarang.png",
    verified: true,
    headline: "BKK SMKN 7 (STM Pembangunan) Semarang",
    summary:
      "Penyaluran lulusan SMK 4 tahun jurusan Teknik Komputer Jaringan, Mekatronika, dan Elektronika Industri ke mitra manufaktur Semarang.",
    location: "Jl. Simpang Lima No. 1, Kec. Semarang Selatan",
    sourceUrl: "https://www.youtube.com/watch?v=AZHiswqFHps",
    youtubeId: "AZHiswqFHps",
    sortOrder: 13,
  },
  {
    id: "story-terboyo",
    partnerId: "terboyo",
    partnerName: "KI Terboyo",
    logoSrc: "/images/partners/kiw.jpg",
    verified: true,
    headline: "Kawasan Industri Terboyo & Koridor Genuk",
    summary:
      "Klaster industri tekstil, kayu olahan, dan pergudangan di Koridor Genuk–Kaligawe yang aktif menyerap tenaga kerja teknik dan operasional.",
    location: "Jl. Kaligawe Raya, Kec. Genuk",
    sourceUrl: "https://www.youtube.com/watch?v=CScfSpGCnws",
    youtubeId: "CScfSpGCnws",
    sortOrder: 14,
  },
  {
    id: "story-kariadi",
    partnerId: "kariadi",
    partnerName: "RSUP Kariadi",
    logoSrc: "/images/partners/semarang.png",
    verified: true,
    headline: "RSUP Dr. Kariadi Digital Health & SIMRS",
    summary:
      "Kebutuhan talenta Rekam Medis Elektronik, IT Infrastruktur Rumah Sakit, dan Analis Data Kesehatan di Semarang Selatan–Gajahmungkur.",
    location: "Jl. Dr. Sutomo No. 16, Kec. Semarang Selatan",
    sourceUrl: "https://www.youtube.com/watch?v=3Kd_9fXNiso",
    youtubeId: "3Kd_9fXNiso",
    sortOrder: 15,
  },
  {
    id: "story-kai",
    partnerId: "kai",
    partnerName: "KAI Daop 4",
    logoSrc: "/images/partners/bankjateng.png",
    verified: true,
    headline: "PT KAI Daop 4 Semarang Tawang–Poncol",
    summary:
      "Operasional perkeretaapian, sistem tiket digital, dan pemeliharaan sarana prasarana di wilayah Semarang Utara dan Tengah.",
    location: "Jl. MH Thamrin No. 3, Kec. Semarang Tengah",
    sourceUrl: "https://www.youtube.com/watch?v=BctyJKpJ_4w",
    youtubeId: "BctyJKpJ_4w",
    sortOrder: 16,
  },
];

interface PartnerProfile {
  partnerId: string;
  author: string;
  authorLogo: string;
  kecamatan: string;
  sector: string;
}

const PARTNER_PROFILES: PartnerProfile[] = [
  {
    partnerId: "blk",
    author: "UPTD BLK Disnaker Kota Semarang",
    authorLogo: "/images/partners/semarang.png",
    kecamatan: "Gayamsari & Mijen",
    sector: "Pelatihan Vokasi APBD",
  },
  {
    partnerId: "kiw",
    author: "PT Kawasan Industri Wijayakusuma",
    authorLogo: "/images/partners/kiw.jpg",
    kecamatan: "Kec. Tugu",
    sector: "Kawasan Industri & Manufaktur",
  },
  {
    partnerId: "bbpvp",
    author: "BBPVP Semarang (Kemenaker)",
    authorLogo: "/images/partners/semarang.png",
    kecamatan: "Kec. Pedurungan",
    sector: "Bursa Kerja & Vokasi Nasional",
  },
  {
    partnerId: "bankjateng",
    author: "Bank Jateng Digital Center",
    authorLogo: "/images/partners/bankjateng.png",
    kecamatan: "Kec. Semarang Tengah",
    sector: "Perbankan & FinTech Daerah",
  },
  {
    partnerId: "undip",
    author: "BKK & Career Center UNDIP",
    authorLogo: "/images/partners/undip.png",
    kecamatan: "Kec. Tembalang",
    sector: "Sinergi Kampus & Alumni",
  },
  {
    partnerId: "kadin",
    author: "KADIN UMKM Kreatif Semarang",
    authorLogo: "/images/partners/kadin.png",
    kecamatan: "Kec. Semarang Utara",
    sector: "UMKM & Ekonomi Kreatif",
  },
  {
    partnerId: "diskominfo",
    author: "Diskominfo Smart City Semarang",
    authorLogo: "/images/partners/semarang.png",
    kecamatan: "Kec. Semarang Tengah",
    sector: "GovTech & Smart Economy",
  },
  {
    partnerId: "candi",
    author: "Kawasan Industri Candi",
    authorLogo: "/images/partners/kiw.jpg",
    kecamatan: "Kec. Ngaliyan",
    sector: "Manufaktur & Farmasi",
  },
  {
    partnerId: "pelindo",
    author: "Pelindo Regional 3 Tanjung Emas",
    authorLogo: "/images/partners/semarang.png",
    kecamatan: "Kec. Semarang Utara",
    sector: "Logistik Maritim & Kepelabuhanan",
  },
  {
    partnerId: "terboyo",
    author: "Kawasan Industri Terboyo",
    authorLogo: "/images/partners/kiw.jpg",
    kecamatan: "Kec. Genuk",
    sector: "Pergudangan & Tekstil",
  },
  {
    partnerId: "udinus",
    author: "UDINUS Career Center",
    authorLogo: "/images/partners/undip.png",
    kecamatan: "Kec. Semarang Tengah",
    sector: "Rekayasa Perangkat Lunak & DKV",
  },
  {
    partnerId: "polines",
    author: "BKK Politeknik Negeri Semarang",
    authorLogo: "/images/partners/undip.png",
    kecamatan: "Kec. Tembalang",
    sector: "Vokasi Teknik & Akuntansi",
  },
  {
    partnerId: "smkn7",
    author: "BKK SMKN 7 (STM Pembangunan)",
    authorLogo: "/images/partners/semarang.png",
    kecamatan: "Kec. Semarang Selatan",
    sector: "Vokasi SMK 4 Tahun",
  },
  {
    partnerId: "kariadi",
    author: "RSUP Dr. Kariadi Semarang",
    authorLogo: "/images/partners/semarang.png",
    kecamatan: "Kec. Semarang Selatan",
    sector: "Kesehatan & SIMRS Digital",
  },
];

interface TopicTemplate {
  category: "lowongan" | "blk";
  roleTitle: string;
  skkni: string;
  skills: string;
  salaryOrQuota: string;
  youtubeId: string;
  imageSrc: string;
}

const TOPIC_TEMPLATES: TopicTemplate[] = [
  {
    category: "lowongan",
    roleTitle: "Data Analyst Junior & Business Intelligence",
    skkni: "SKKNI-TIK-DA-02",
    skills: "Python, SQL Data, dan Power BI",
    salaryOrQuota: "Estimasi Rp6,2 jt • D3/S1",
    youtubeId: "CScfSpGCnws",
    imageSrc: "",
  },
  {
    category: "blk",
    roleTitle: "Pelatihan Berbasis Kompetensi (PBK) Operator Komputer Muda",
    skkni: "SIKER-BLK-TIK-01",
    skills: "Perkantoran Digital, Spreadsheet Analitik, dan Uji Kompetensi BNSP",
    salaryOrQuota: "Gratis APBD • KTP Kota Semarang",
    youtubeId: "3Kd_9fXNiso",
    imageSrc: "",
  },
  {
    category: "lowongan",
    roleTitle: "Full-Stack Web Engineer (Next.js & REST API)",
    skkni: "SKKNI-TIK-WEB-05",
    skills: "React/Next.js, TypeScript, PostgreSQL, dan Cloud AWS",
    salaryOrQuota: "Estimasi Rp7,2 jt • Minimal S1",
    youtubeId: "",
    imageSrc: "/images/live-cloud-bootcamp.jpg",
  },
  {
    category: "blk",
    roleTitle: "Pelatihan PBK Desainer Grafis Muda & Konten UMKM",
    skkni: "SIKER-BLK-DKV-02",
    skills: "Desain Identitas Brand, UI/UX Figma, dan Produksi Media Promosi",
    salaryOrQuota: "Gratis APBD • Kuota 24 Peserta",
    youtubeId: "",
    imageSrc: "/images/live-data-workshop.jpg",
  },
  {
    category: "lowongan",
    roleTitle: "IT Support & Cloud Operations Specialist",
    skkni: "SKKNI-TIK-CLD-01",
    skills: "Linux & Networking, Cloud AWS, dan Dasar Cybersecurity",
    salaryOrQuota: "Estimasi Rp5,8 jt • D3/S1",
    youtubeId: "AZHiswqFHps",
    imageSrc: "",
  },
  {
    category: "lowongan",
    roleTitle: "Digital Marketing & E-Commerce Specialist UMKM",
    skkni: "SKKNI-MKT-DIG-01",
    skills: "Digital Marketing, SEO/SEM, dan Manajemen Marketplace",
    salaryOrQuota: "Estimasi Rp4,5 jt • SMA/SMK/D3",
    youtubeId: "",
    imageSrc: "/images/live-semarang-jobfair.jpg",
  },
  {
    category: "blk",
    roleTitle: "Bootcamp Cloud Security & Administrasi Jaringan Fiber",
    skkni: "BBPVP-CLD-NET-03",
    skills: "MikroTik/Cisco Networking, Firewall, dan Keamanan Data UU PDP",
    salaryOrQuota: "Gratis APBN SiapKerja • 4 Minggu",
    youtubeId: "BctyJKpJ_4w",
    imageSrc: "",
  },
  {
    category: "lowongan",
    roleTitle: "Teknisi Otomasi Industri & PLC Manufaktur",
    skkni: "SKKNI-IND-PLC-04",
    skills: "PLC Schneider/Siemens, SCADA, dan Pemeliharaan Mesin Produksi",
    salaryOrQuota: "Estimasi Rp5,6 jt • SMK/D3",
    youtubeId: "",
    imageSrc: "/images/live-data-workshop.jpg",
  },
  {
    category: "lowongan",
    roleTitle: "Staff Supply Chain, Ekspor-Impor & Gudang Digital",
    skkni: "SKKNI-LOG-SCM-02",
    skills: "ERP Inventory, Bea Cukai Ekspor, dan Manajemen Rantai Pasok",
    salaryOrQuota: "Estimasi Rp5,2 jt • D3/S1",
    youtubeId: "",
    imageSrc: "/images/live-semarang-jobfair.jpg",
  },
  {
    category: "blk",
    roleTitle: "Kelas Vokasi Barista, Pastry & Kewirausahaan Kuliner",
    skkni: "SIKER-BLK-PAR-01",
    skills: "Teknik Seduh Kopi, Higiene Pangan, dan Pemasaran Digital UMKM",
    salaryOrQuota: "Gratis APBD • Sertifikat Kompetensi",
    youtubeId: "",
    imageSrc: "/images/live-semarang-jobfair.jpg",
  },
  {
    category: "lowongan",
    roleTitle: "Quality Control & Analis Laboratorium Industri",
    skkni: "SKKNI-MFG-QC-03",
    skills: "Inspeksi Mutu ISO 9001, Uji Sampel, dan Pelaporan Statistik",
    salaryOrQuota: "Estimasi Rp4,9 jt • SMA IPA/SMK/D3",
    youtubeId: "",
    imageSrc: "/images/live-cloud-bootcamp.jpg",
  },
  {
    category: "lowongan",
    roleTitle: "Analis Keuangan, Perpajakan & Akuntansi Digital",
    skkni: "SKKNI-AKT-FIN-02",
    skills: "Akuntansi Perusahaan, e-Faktur Pajak, dan Audit Spreadsheet",
    salaryOrQuota: "Estimasi Rp5,5 jt • D3/S1",
    youtubeId: "",
    imageSrc: "/images/live-data-workshop.jpg",
  },
];

const SEMARANG_DISTRICTS = [
  "Semarang Timur",
  "Tugu",
  "Tembalang",
  "Genuk",
  "Semarang Tengah",
  "Semarang Utara",
  "Semarang Barat",
  "Pedurungan",
  "Ngaliyan",
  "Gayamsari",
  "Candisari",
  "Gajahmungkur",
  "Semarang Selatan",
  "Banyumanik",
  "Gunungpati",
  "Mijen",
];

const TIME_LABELS = [
  "1 jam lalu",
  "2 jam lalu",
  "3 jam lalu",
  "5 jam lalu",
  "Hari ini",
  "Kemarin",
  "2 hari lalu",
  "3 hari lalu",
  "Minggu ini",
];

export function buildSemarangFeedSeed(): SeedFeedPost[] {
  const posts: SeedFeedPost[] = [];

  for (let i = 0; i < 105; i++) {
    const partner = PARTNER_PROFILES[i % PARTNER_PROFILES.length];
    const topic = TOPIC_TEMPLATES[i % TOPIC_TEMPLATES.length];
    const district = SEMARANG_DISTRICTS[i % SEMARANG_DISTRICTS.length];
    const batchNumber = Math.floor(i / TOPIC_TEMPLATES.length) + 1;
    const quota = 3 + ((i * 7) % 18);

    const isBlk = topic.category === "blk";
    const headline = isBlk
      ? `${topic.roleTitle} — Gelombang ${batchNumber} (${district})`
      : `Dibuka ${quota} Posisi ${topic.roleTitle} di Kec. ${district}`;

    const summary = isBlk
      ? `Program peningkatan kompetensi resmi bagi pencari kerja Kota Semarang (usia minimal 17 tahun) di wilayah ${district}. Materi mencakup ${topic.skills}. Pendaftaran gratis melalui ekosistem S-Talent AI & SIKER Disnaker.`
      : `${partner.author} membuka rekrutmen terverifikasi untuk penempatan di koridor ${district} (${partner.kecamatan}). Dibutuhkan penguasaan ${topic.skills}. Kandidat dengan Match Score ≥ 75% dan NIK Dukcapil valid dapat langsung melamar 1-klik.`;

    // Put embedded video on every 6th post so feed stays snappy yet rich in real YouTube content
    const useVideo = i < 4 || i % 6 === 0;
    const youtubeId = useVideo
      ? topic.youtubeId || "3Kd_9fXNiso"
      : "";
    const imageSrc = useVideo
      ? ""
      : topic.imageSrc || "/images/live-data-workshop.jpg";

    posts.push({
      id: `feed-${i + 1}`,
      partnerId: partner.partnerId,
      author: partner.author,
      authorLogo: partner.authorLogo,
      role: `${partner.sector} • ${partner.kecamatan}`,
      timeLabel: TIME_LABELS[i % TIME_LABELS.length],
      category: topic.category,
      headline,
      summary,
      meta: `${topic.salaryOrQuota} • Kec. ${district}`,
      skkni: topic.skkni,
      ctaHref: isBlk ? "/talenta#bagian-blk" : "/talenta",
      ctaLabel: isBlk ? "Daftar Pelatihan BLK" : "Cek Match Score",
      likesCount: 18 + ((i * 11) % 79),
      youtubeId,
      imageSrc,
      pinned: i < 2,
    });
  }

  return posts;
}

