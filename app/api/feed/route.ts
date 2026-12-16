import { NextRequest, NextResponse } from "next/server";
import { ensureDbReady, pool } from "@/lib/db";

export async function GET() {
  try {
    await ensureDbReady();

    const [storiesRes, videosRes, postsRes, commentsRes] = await Promise.all([
      pool.query("SELECT * FROM feed_stories ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM feed_videos ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM feed_posts ORDER BY pinned DESC, created_at DESC"),
      pool.query("SELECT * FROM feed_comments ORDER BY created_at ASC"),
    ]);

    return NextResponse.json({
      stories: storiesRes.rows.map((r) => ({
        id: r.id,
        partnerId: r.partner_id,
        partnerName: r.partner_name,
        logoSrc: r.logo_src,
        verified: r.verified,
        headline: r.headline,
        summary: r.summary,
        location: r.location,
        sourceUrl: r.source_url,
        youtubeId: r.youtube_id,
      })),
      videos: videosRes.rows.map((r) => ({
        id: r.id,
        title: r.title,
        host: r.host,
        hostLogo: r.host_logo,
        role: r.role,
        viewers: r.viewers,
        schedule: r.schedule,
        kecamatan: r.kecamatan,
        youtubeId: r.youtube_id,
        thumbnailSrc: r.thumbnail_src,
        registeredCount: r.registered_count,
      })),
      posts: postsRes.rows.map((r) => ({
        id: r.id,
        partnerId: r.partner_id,
        author: r.author,
        authorLogo: r.author_logo,
        role: r.role,
        timeLabel: r.time_label,
        category: r.category,
        headline: r.headline,
        summary: r.summary,
        meta: r.meta,
        skkni: r.skkni,
        ctaHref: r.cta_href,
        ctaLabel: r.cta_label,
        likesCount: r.likes_count,
        youtubeId: r.youtube_id,
        imageSrc: r.image_src,
        pinned: r.pinned,
      })),
      comments: commentsRes.rows.map((r) => ({
        id: r.id,
        postId: r.post_id,
        authorName: r.author_name,
        content: r.content,
        createdAt: r.created_at,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal memuat data feed dari NeonDB.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const body = (await req.json()) as {
      partnerId?: string;
      author?: string;
      role?: string;
      category?: "lowongan" | "blk";
      headline?: string;
      summary?: string;
      skkni?: string;
      youtubeUrl?: string;
    };

    const headline = body.headline?.trim() ?? "";
    const summary = body.summary?.trim() ?? "";
    if (!headline || !summary) {
      return NextResponse.json(
        { error: "Judul dan isi postingan wajib diisi." },
        { status: 400 }
      );
    }

    const partnerId = body.partnerId || "blk";
    const logoMap: Record<string, string> = {
      kiw: "/images/partners/kiw.jpg",
      blk: "/images/partners/semarang.png",
      bankjateng: "/images/partners/bankjateng.png",
      undip: "/images/partners/undip.png",
      diskominfo: "/images/partners/semarang.png",
      kadin: "/images/partners/kadin.png",
    };

    // Extract YouTube ID if user pasted a YouTube link
    let youtubeId = "";
    if (body.youtubeUrl?.trim()) {
      const m = body.youtubeUrl.match(
        /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/
      );
      youtubeId = m?.[1] ?? "";
    }

    const id = `feed-${Date.now()}`;
    const insertRes = await pool.query(
      `INSERT INTO feed_posts (
        id, partner_id, author, author_logo, role, time_label, category, headline, summary, meta, skkni, cta_href, cta_label, likes_count, youtube_id, image_src, pinned
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
      RETURNING *`,
      [
        id,
        partnerId,
        body.author?.trim() || "Komunitas Talenta Semarang",
        logoMap[partnerId] ?? "/images/partners/semarang.png",
        body.role?.trim() || "Kontributor Terverifikasi • Kota Semarang",
        "Baru saja",
        body.category === "blk" ? "blk" : "lowongan",
        headline,
        summary,
        "Tersimpan di PostgreSQL NeonDB",
        body.skkni?.trim() || "UPDATE-SMG",
        "/talenta",
        "Cek Match Score",
        1,
        youtubeId,
        youtubeId ? "" : "/images/live-semarang-jobfair.jpg",
        false,
      ]
    );

    const r = insertRes.rows[0];
    return NextResponse.json({
      post: {
        id: r.id,
        partnerId: r.partner_id,
        author: r.author,
        authorLogo: r.author_logo,
        role: r.role,
        timeLabel: r.time_label,
        category: r.category,
        headline: r.headline,
        summary: r.summary,
        meta: r.meta,
        skkni: r.skkni,
        ctaHref: r.cta_href,
        ctaLabel: r.cta_label,
        likesCount: r.likes_count,
        youtubeId: r.youtube_id,
        imageSrc: r.image_src,
        pinned: r.pinned,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal menyimpan postingan ke NeonDB.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await ensureDbReady();
    const body = (await req.json()) as {
      action: "like" | "pin" | "comment" | "register_video";
      postId?: string;
      videoId?: string;
      delta?: number;
      authorName?: string;
      content?: string;
    };

    if (body.action === "like" && body.postId) {
      const delta = body.delta === -1 ? -1 : 1;
      const res = await pool.query(
        `UPDATE feed_posts SET likes_count = GREATEST(0, likes_count + $1) WHERE id = $2 RETURNING likes_count`,
        [delta, body.postId]
      );
      return NextResponse.json({ likesCount: res.rows[0]?.likes_count ?? 0 });
    }

    if (body.action === "pin" && body.postId) {
      const res = await pool.query(
        `UPDATE feed_posts SET pinned = NOT pinned WHERE id = $1 RETURNING pinned`,
        [body.postId]
      );
      return NextResponse.json({ pinned: res.rows[0]?.pinned ?? false });
    }

    if (body.action === "comment" && body.postId && body.content?.trim()) {
      const res = await pool.query(
        `INSERT INTO feed_comments (post_id, author_name, content)
         VALUES ($1, $2, $3) RETURNING *`,
        [
          body.postId,
          body.authorName?.trim() || "Talenta Semarang",
          body.content.trim(),
        ]
      );
      const r = res.rows[0];
      return NextResponse.json({
        comment: {
          id: r.id,
          postId: r.post_id,
          authorName: r.author_name,
          content: r.content,
          createdAt: r.created_at,
        },
      });
    }

    if (body.action === "register_video" && body.videoId) {
      const res = await pool.query(
        `UPDATE feed_videos SET registered_count = registered_count + 1 WHERE id = $1 RETURNING registered_count`,
        [body.videoId]
      );
      return NextResponse.json({
        registeredCount: res.rows[0]?.registered_count ?? 0,
      });
    }

    return NextResponse.json({ error: "Aksi tidak valid." }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Gagal memperbarui data feed di NeonDB.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

