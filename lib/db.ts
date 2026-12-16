import { Pool } from "pg";
import { JOB_LISTINGS } from "./stalent-data";
import {
  buildSemarangFeedSeed,
  SEMARANG_STORIES_SEED,
} from "./semarang-feed-seed";

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
  dbInitV4Promise?: Promise<void>;
};

function getPool(): Pool {
  if (!globalForPg.pgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not configured");
    }
    globalForPg.pgPool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 10,
    });
  }
  return globalForPg.pgPool;
}

export const pool = new Proxy({} as Pool, {
  get(_target, prop) {
    const instance = getPool();
    const value = Reflect.get(instance, prop, instance);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});

async function initSchemaAndSeed() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      nik TEXT NOT NULL DEFAULT '',
      education TEXT NOT NULL DEFAULT 'S1',
      kecamatan TEXT NOT NULL DEFAULT 'Semarang Timur',
      skills TEXT[] NOT NULL DEFAULT ARRAY['Python', 'SQL Data', 'UI/UX', 'Power BI', 'Cloud AWS'],
      nik_verified BOOLEAN NOT NULL DEFAULT TRUE,
      uu_pdp_consent BOOLEAN NOT NULL DEFAULT TRUE,
      role TEXT NOT NULL DEFAULT 'talenta',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE users ADD COLUMN IF NOT EXISTS nik TEXT NOT NULL DEFAULT '';

    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      company TEXT NOT NULL,
      kecamatan TEXT NOT NULL,
      sector TEXT NOT NULL,
      education TEXT NOT NULL,
      salary_range TEXT NOT NULL,
      skkni_code TEXT NOT NULL,
      required_skills TEXT[] NOT NULL,
      verified_partner BOOLEAN NOT NULL DEFAULT TRUE,
      smart_partner_badge BOOLEAN NOT NULL DEFAULT TRUE,
      open_seats INTEGER NOT NULL DEFAULT 5,
      created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS applications (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      job_id TEXT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
      match_score INTEGER NOT NULL,
      nik TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, job_id)
    );

    ALTER TABLE applications ADD COLUMN IF NOT EXISTS nik TEXT NOT NULL DEFAULT '';

    CREATE TABLE IF NOT EXISTS blk_enrollments (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL,
      course_title TEXT NOT NULL,
      skills_added TEXT[] NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      detail TEXT NOT NULL,
      channel TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS feed_stories (
      id TEXT PRIMARY KEY,
      partner_id TEXT NOT NULL,
      partner_name TEXT NOT NULL,
      logo_src TEXT NOT NULL,
      verified BOOLEAN NOT NULL DEFAULT TRUE,
      headline TEXT NOT NULL,
      summary TEXT NOT NULL,
      location TEXT NOT NULL,
      source_url TEXT NOT NULL,
      youtube_id TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS feed_videos (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      host TEXT NOT NULL,
      host_logo TEXT NOT NULL,
      role TEXT NOT NULL,
      viewers TEXT NOT NULL,
      schedule TEXT NOT NULL,
      kecamatan TEXT NOT NULL,
      youtube_id TEXT NOT NULL,
      thumbnail_src TEXT NOT NULL,
      registered_count INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS feed_posts (
      id TEXT PRIMARY KEY,
      partner_id TEXT NOT NULL,
      author TEXT NOT NULL,
      author_logo TEXT NOT NULL,
      role TEXT NOT NULL,
      time_label TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'lowongan',
      headline TEXT NOT NULL,
      summary TEXT NOT NULL,
      meta TEXT NOT NULL,
      skkni TEXT NOT NULL,
      cta_href TEXT NOT NULL DEFAULT '/talenta',
      cta_label TEXT NOT NULL DEFAULT 'Cek Match Score',
      likes_count INTEGER NOT NULL DEFAULT 0,
      youtube_id TEXT NOT NULL DEFAULT '',
      image_src TEXT NOT NULL DEFAULT '',
      pinned BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS feed_comments (
      id SERIAL PRIMARY KEY,
      post_id TEXT NOT NULL REFERENCES feed_posts(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const countRes = await pool.query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM jobs"
  );
  if (Number(countRes.rows[0]?.count ?? "0") === 0) {
    for (const job of JOB_LISTINGS) {
      await pool.query(
        `INSERT INTO jobs (
          id, title, company, kecamatan, sector, education, salary_range,
          skkni_code, required_skills, verified_partner, smart_partner_badge, open_seats
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
        ON CONFLICT (id) DO NOTHING`,
        [
          job.id,
          job.title,
          job.company,
          job.kecamatan,
          job.sector,
          job.education,
          job.salaryRange,
          job.skkniCode,
          job.requiredSkills,
          job.verifiedPartner,
          job.smartPartnerBadge,
          job.openSeats,
        ]
      );
    }
  }

  const storyCountRes = await pool.query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM feed_stories"
  );
  if (Number(storyCountRes.rows[0]?.count ?? "0") < SEMARANG_STORIES_SEED.length) {
    await pool.query(
      `INSERT INTO feed_stories (
        id, partner_id, partner_name, logo_src, verified, headline, summary, location, source_url, youtube_id, sort_order
      )
      SELECT * FROM UNNEST (
        $1::text[], $2::text[], $3::text[], $4::text[], $5::boolean[],
        $6::text[], $7::text[], $8::text[], $9::text[], $10::text[], $11::integer[]
      )
      ON CONFLICT (id) DO NOTHING`,
      [
        SEMARANG_STORIES_SEED.map((s) => s.id),
        SEMARANG_STORIES_SEED.map((s) => s.partnerId),
        SEMARANG_STORIES_SEED.map((s) => s.partnerName),
        SEMARANG_STORIES_SEED.map((s) => s.logoSrc),
        SEMARANG_STORIES_SEED.map((s) => s.verified),
        SEMARANG_STORIES_SEED.map((s) => s.headline),
        SEMARANG_STORIES_SEED.map((s) => s.summary),
        SEMARANG_STORIES_SEED.map((s) => s.location),
        SEMARANG_STORIES_SEED.map((s) => s.sourceUrl),
        SEMARANG_STORIES_SEED.map((s) => s.youtubeId),
        SEMARANG_STORIES_SEED.map((s) => s.sortOrder),
      ]
    );
  }

  const videoCountRes = await pool.query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM feed_videos"
  );
  if (Number(videoCountRes.rows[0]?.count ?? "0") === 0) {
    const videos = [
      [
        "vid-1",
        "NGOBRAS: Job Fair & Naker Fest Disnaker Kota Semarang",
        "Disnaker Kota Semarang",
        "/images/partners/semarang.png",
        "Jl. Ki Mangunsarkoro No. 21",
        "1.2rb tayangan",
        "Siaran Resmi Disnaker",
        "Kec. Semarang Tengah",
        "3Kd_9fXNiso",
        "/images/live-semarang-jobfair.jpg",
        342,
        1,
      ],
      [
        "vid-2",
        "Profil Kawasan Industri Wijayakusuma (PT KIW Semarang)",
        "PT KIW (Persero)",
        "/images/partners/kiw.jpg",
        "Smart Eco Industrial Park",
        "980 tayangan",
        "Profil Mitra Industri",
        "Kec. Tugu",
        "CScfSpGCnws",
        "/images/live-data-workshop.jpg",
        286,
        2,
      ],
      [
        "vid-3",
        "Disnaker Kota Semarang Gelar Bursa Kerja & Inklusi",
        "Auditorium BBPVP Semarang",
        "/images/partners/semarang.png",
        "Jl. Brigjen Sudiarto No. 118",
        "1.5rb tayangan",
        "Liputan Bursa Kerja",
        "Kec. Semarang Timur",
        "AZHiswqFHps",
        "/images/live-cloud-bootcamp.jpg",
        518,
        3,
      ],
      [
        "vid-4",
        "Virtual Job Fair Dinas Tenaga Kerja Kota Semarang",
        "Portal JOFEGA Semar",
        "/images/partners/semarang.png",
        "Bursa Kerja Digital",
        "840 tayangan",
        "Arsip Job Fair Digital",
        "Kota Semarang",
        "BctyJKpJ_4w",
        "/images/live-semarang-jobfair.jpg",
        412,
        4,
      ],
    ];
    for (const v of videos) {
      await pool.query(
        `INSERT INTO feed_videos (
          id, title, host, host_logo, role, viewers, schedule, kecamatan, youtube_id, thumbnail_src, registered_count, sort_order
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) ON CONFLICT (id) DO NOTHING`,
        v
      );
    }
  }

  const postCountRes = await pool.query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM feed_posts"
  );
  if (Number(postCountRes.rows[0]?.count ?? "0") < 100) {
    const seedPosts = buildSemarangFeedSeed();
    await pool.query(
      `INSERT INTO feed_posts (
        id, partner_id, author, author_logo, role, time_label, category, headline, summary, meta, skkni, cta_href, cta_label, likes_count, youtube_id, image_src, pinned
      )
      SELECT * FROM UNNEST (
        $1::text[], $2::text[], $3::text[], $4::text[], $5::text[],
        $6::text[], $7::text[], $8::text[], $9::text[], $10::text[],
        $11::text[], $12::text[], $13::text[], $14::integer[], $15::text[],
        $16::text[], $17::boolean[]
      )
      ON CONFLICT (id) DO NOTHING`,
      [
        seedPosts.map((p) => p.id),
        seedPosts.map((p) => p.partnerId),
        seedPosts.map((p) => p.author),
        seedPosts.map((p) => p.authorLogo),
        seedPosts.map((p) => p.role),
        seedPosts.map((p) => p.timeLabel),
        seedPosts.map((p) => p.category),
        seedPosts.map((p) => p.headline),
        seedPosts.map((p) => p.summary),
        seedPosts.map((p) => p.meta),
        seedPosts.map((p) => p.skkni),
        seedPosts.map((p) => p.ctaHref),
        seedPosts.map((p) => p.ctaLabel),
        seedPosts.map((p) => p.likesCount),
        seedPosts.map((p) => p.youtubeId),
        seedPosts.map((p) => p.imageSrc),
        seedPosts.map((p) => p.pinned),
      ]
    );

    await pool.query(
      `INSERT INTO feed_comments (post_id, author_name, content)
       VALUES
         ('feed-1', 'Rina Kusuma, S.Kom', 'Pelatihan Operator Komputer Muda di BLK Gayamsari sangat membantu menaikkan Match Score saya di portal!'),
         ('feed-2', 'Ahmad Yazid A.', 'Apakah lulusan baru Teknik Informatika bisa langsung melamar lewat fitur Lamar Instan 1-Klik jika NIK sudah tervalidasi?')
       ON CONFLICT DO NOTHING`
    );
  }
}

export async function ensureDbReady() {
  if (!globalForPg.dbInitV4Promise) {
    globalForPg.dbInitV4Promise = initSchemaAndSeed().catch((err) => {
      globalForPg.dbInitV4Promise = undefined;
      throw err;
    });
  }
  await globalForPg.dbInitV4Promise;
}

