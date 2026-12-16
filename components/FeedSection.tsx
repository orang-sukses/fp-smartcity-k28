"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSTalent } from "./STalentProvider";
import {
  BadgeCheck,
  Bookmark,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  Loader2,
  MapPin,
  MessageSquare,
  Play,
  Plus,
  Radio,
  Search,
  Send,
  Users,
  Video,
  X,
} from "lucide-react";

interface StoryItem {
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
}

interface VideoItem {
  id: string;
  title: string;
  host: string;
  hostLogo: string;
  role: string;
  viewers: string;
  schedule: string;
  kecamatan: string;
  youtubeId: string;
  thumbnailSrc: string;
  registeredCount: number;
}

interface FeedPostItem {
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

interface CommentItem {
  id: number;
  postId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export function FeedSection() {
  const searchParams = useSearchParams();
  const initialPartner = searchParams.get("partner") ?? "all";
  const { candidateName, selectedKecamatan, selectedSkills, nikVerified } =
    useSTalent();

  const [stories, setStories] = useState<StoryItem[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [posts, setPosts] = useState<FeedPostItem[]>([]);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedPartner, setSelectedPartner] = useState<string>(initialPartner);
  const [feedFilter, setFeedFilter] = useState<
    "all" | "lowongan" | "blk" | "video" | "pinned"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [followedPartners, setFollowedPartners] = useState<string[]>(["blk"]);
  const [openCommentPostId, setOpenCommentPostId] = useState<string | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [playingPostVideos, setPlayingPostVideos] = useState<string[]>([]);

  // Modals for Story Viewer & Video Player
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [registeredVideoIds, setRegisteredVideoIds] = useState<string[]>([]);

  // LinkedIn-style Composer state
  const [composerOpen, setComposerOpen] = useState(false);
  const [newHeadline, setNewHeadline] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newCategory, setNewCategory] = useState<"lowongan" | "blk">("lowongan");
  const [newYoutubeUrl, setNewYoutubeUrl] = useState("");
  const [submittingPost, setSubmittingPost] = useState(false);

  const loadFeed = useCallback(async () => {
    try {
      const res = await fetch("/api/feed", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        stories?: StoryItem[];
        videos?: VideoItem[];
        posts?: FeedPostItem[];
        comments?: CommentItem[];
      };
      if (data.stories) setStories(data.stories);
      if (data.videos) setVideos(data.videos);
      if (data.posts) setPosts(data.posts);
      if (data.comments) setComments(data.comments);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed();
  }, [loadFeed]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveStory(null);
        setActiveVideo(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedPartner !== "all" && post.partnerId !== selectedPartner) {
        return false;
      }
      if (feedFilter === "lowongan" && post.category !== "lowongan") return false;
      if (feedFilter === "blk" && post.category !== "blk") return false;
      if (feedFilter === "video" && !post.youtubeId) return false;
      if (feedFilter === "pinned" && !post.pinned) return false;
      if (!q) return true;
      return (
        post.headline.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.skkni.toLowerCase().includes(q)
      );
    });
  }, [posts, selectedPartner, feedFilter, searchQuery]);

  const handleToggleLike = async (postId: string) => {
    const alreadyLiked = likedPostIds.includes(postId);
    const delta = alreadyLiked ? -1 : 1;

    setLikedPostIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, likesCount: Math.max(0, p.likesCount + delta) } : p
      )
    );

    await fetch("/api/feed", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "like", postId, delta }),
    });
  };

  const handleTogglePin = async (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, pinned: !p.pinned } : p))
    );
    await fetch("/api/feed", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "pin", postId }),
    });
  };

  const handleAddComment = async (postId: string) => {
    const text = (commentDrafts[postId] ?? "").trim();
    if (!text) return;

    setCommentDrafts((prev) => ({ ...prev, [postId]: "" }));
    const res = await fetch("/api/feed", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "comment",
        postId,
        authorName: candidateName,
        content: text,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { comment?: CommentItem };
      if (data.comment) {
        setComments((prev) => [...prev, data.comment as CommentItem]);
      }
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHeadline.trim() || !newSummary.trim()) return;
    setSubmittingPost(true);
    try {
      const res = await fetch("/api/feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerId: "blk",
          author: candidateName,
          role: `Talenta Kec. ${selectedKecamatan} • S-Talent AI`,
          category: newCategory,
          headline: newHeadline,
          summary: newSummary,
          youtubeUrl: newYoutubeUrl,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { post?: FeedPostItem };
        if (data.post) {
          setPosts((prev) => [data.post as FeedPostItem, ...prev]);
        }
        setNewHeadline("");
        setNewSummary("");
        setNewYoutubeUrl("");
        setComposerOpen(false);
      }
    } finally {
      setSubmittingPost(false);
    }
  };

  const handleRegisterVideo = async (videoId: string) => {
    if (registeredVideoIds.includes(videoId)) return;
    setRegisteredVideoIds((prev) => [...prev, videoId]);
    setVideos((prev) =>
      prev.map((v) =>
        v.id === videoId ? { ...v, registeredCount: v.registeredCount + 1 } : v
      )
    );
    await fetch("/api/feed", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "register_video", videoId }),
    });
  };

  const pinnedCount = posts.filter((p) => p.pinned).length;

  return (
    <section className="min-h-[calc(100svh-4.5rem)] w-full bg-[#F4F8FC] py-8">
      <div className="mx-auto grid w-full max-w-[1280px] gap-6 px-6 sm:px-8 lg:grid-cols-12">
        {/* LEFT COLUMN (LinkedIn Profile + Feed Menu) */}
        <aside className="space-y-5 lg:col-span-3">
          <div className="surface-card overflow-hidden rounded-2xl">
            <div className="relative h-20 overflow-hidden bg-[#0F172A]">
              <Image
                src="/images/live-semarang-jobfair.jpg"
                alt="Latar belakang profil Semarang Smart City"
                width={400}
                height={120}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/55 via-[#0A74B8]/25 to-transparent"
              />
            </div>
            <div className="px-5 pb-5">
              <div className="-mt-8 flex items-end justify-between">
                <div className="relative z-10 h-16 w-16 overflow-hidden rounded-full border-4 border-white bg-[#E6F3FC] shadow-sm">
                  <Image
                    src="/images/profile-avatar.jpg"
                    alt={`Foto profil ${candidateName}`}
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                {nikVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F3FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0A74B8]">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    NIK Terverifikasi
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-base font-bold text-[#0F172A]">
                {candidateName}
              </h2>
              <p className="text-xs text-slate-500">
                Kec. {selectedKecamatan} • {selectedSkills.length} Skill Aktif
              </p>

              <div className="mt-4 grid grid-cols-3 divide-x divide-[#EEF3F8] border-y border-[#EEF3F8] py-3 text-center">
                <div>
                  <p className="text-sm font-bold tabular-nums text-[#0F172A]">
                    {posts.length}
                  </p>
                  <p className="text-[10px] text-slate-500">Feed</p>
                </div>
                <div>
                  <p className="text-sm font-bold tabular-nums text-[#0A74B8]">
                    {videos.length}
                  </p>
                  <p className="text-[10px] text-slate-500">Video</p>
                </div>
                <div>
                  <p className="text-sm font-bold tabular-nums text-[#0F172A]">
                    {pinnedCount}
                  </p>
                  <p className="text-[10px] text-slate-500">Disimpan</p>
                </div>
              </div>

              <Link
                href="/talenta"
                className="mt-4 flex min-h-[40px] w-full items-center justify-center rounded-full bg-[#0A74B8] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#085f99]"
              >
                Kelola Profil AI Matching
              </Link>
            </div>
          </div>

          {/* Left Navigation Menu */}
          <nav
            aria-label="Filter Feed"
            className="surface-card rounded-2xl p-2.5"
          >
            <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Kategori Feed
            </p>
            <div className="mt-1 space-y-1">
              {[
                { id: "all", label: "Semua Feed", count: posts.length },
                {
                  id: "lowongan",
                  label: "Lowongan Kerja",
                  count: posts.filter((p) => p.category === "lowongan").length,
                },
                {
                  id: "blk",
                  label: "Pelatihan BLK",
                  count: posts.filter((p) => p.category === "blk").length,
                },
                {
                  id: "video",
                  label: "Watch Videos",
                  count: posts.filter((p) => Boolean(p.youtubeId)).length,
                },
                { id: "pinned", label: "Disematkan", count: pinnedCount },
              ].map((item) => {
                const active = feedFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setFeedFilter(item.id as typeof feedFilter)
                    }
                    className={`flex min-h-[40px] w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#0A74B8] text-white"
                        : "text-slate-700 hover:bg-[#F4F8FC] hover:text-[#0A74B8]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#EEF3F8] text-slate-600"
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}

              {visiblePosts.length > visibleCount && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#DCE8F3] bg-white px-6 py-2 text-xs font-semibold text-[#0A74B8] transition-colors hover:border-[#0A74B8] hover:bg-[#E6F3FC]"
                  >
                    Muat 12 Postingan Berikutnya (Tersisa{" "}
                    {visiblePosts.length - visibleCount} dari {visiblePosts.length})
                  </button>
                </div>
              )}
            </div>
          </nav>
        </aside>

        {/* CENTER COLUMN (Stories + Composer + LinkedIn Feed Stream) */}
        <div className="space-y-5 lg:col-span-6">
          {/* Stories Strip */}
          <div className="surface-card rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h1 className="text-sm font-bold text-[#0F172A]">
                Story Mitra &amp; Lembaga Semarang
              </h1>
              {selectedPartner !== "all" ? (
                <button
                  type="button"
                  onClick={() => setSelectedPartner("all")}
                  className="text-xs font-semibold text-[#0A74B8] hover:underline"
                >
                  Tampilkan semua mitra
                </button>
              ) : (
                <span className="text-[11px] text-slate-500">
                  Klik story untuk lihat program nyata
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                className="group flex shrink-0 flex-col items-center gap-1.5 rounded-xl p-1"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#0A74B8] bg-[#E6F3FC] text-[#0A74B8] transition-colors group-hover:bg-[#0A74B8] group-hover:text-white">
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-semibold text-[#0F172A]">
                  Buat Post
                </span>
              </button>

              {stories.map((story) => {
                const isFiltered = selectedPartner === story.partnerId;
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => setActiveStory(story)}
                    className="group flex shrink-0 flex-col items-center gap-1.5 rounded-xl p-1"
                  >
                    <div
                      className={`relative rounded-full p-[2.5px] transition-transform group-hover:scale-105 ${
                        isFiltered
                          ? "bg-[#0F172A]"
                          : "bg-gradient-to-tr from-[#0A74B8] via-[#38BDF8] to-[#059669]"
                      }`}
                    >
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-white p-1">
                        <Image
                          src={story.logoSrc}
                          alt={story.partnerName}
                          width={48}
                          height={48}
                          className="h-full w-full rounded-full object-contain"
                        />
                        {story.verified && (
                          <BadgeCheck
                            className="absolute -right-0.5 -bottom-0.5 h-4 w-4 fill-[#0A74B8] text-white"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                    <span className="max-w-[72px] truncate text-[11px] font-medium text-slate-700 group-hover:text-[#0A74B8]">
                      {story.partnerName}
                    </span>
                  </button>
                );
              })}

              {visiblePosts.length > visibleCount && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#DCE8F3] bg-white px-6 py-2 text-xs font-semibold text-[#0A74B8] transition-colors hover:border-[#0A74B8] hover:bg-[#E6F3FC]"
                  >
                    Muat 12 Postingan Berikutnya (Tersisa{" "}
                    {visiblePosts.length - visibleCount} dari {visiblePosts.length})
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* LinkedIn-Style Post Composer */}
          <div className="surface-card rounded-2xl p-4 sm:p-5">
            {!composerOpen ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#DCE8F3] bg-[#E6F3FC]">
                    <Image
                      src="/images/profile-avatar.jpg"
                      alt={`Foto profil ${candidateName}`}
                      width={40}
                      height={40}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(true)}
                    className="flex min-h-[42px] flex-1 items-center rounded-full border border-[#DCE8F3] bg-[#F8FBFF] px-4 text-left text-xs text-slate-500 transition-colors hover:border-[#0A74B8] hover:bg-white"
                  >
                    Bagikan info lowongan, pelatihan BLK, atau video Semarang...
                  </button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF3F8] pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setNewCategory("lowongan");
                        setComposerOpen(true);
                      }}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-600 hover:bg-[#EEF3F8] hover:text-[#0A74B8]"
                    >
                      <Video className="h-3.5 w-3.5 text-[#0A74B8]" aria-hidden="true" />
                      <span>Video YouTube</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNewCategory("blk");
                        setComposerOpen(true);
                      }}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-600 hover:bg-[#EEF3F8] hover:text-[#0A74B8]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Info Pelatihan BLK</span>
                    </button>
                  </div>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari di feed..."
                      className="h-8 w-40 rounded-full border border-[#DCE8F3] bg-[#F8FBFF] pr-3 pl-8 text-xs text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:outline-none sm:w-48"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreatePost} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0F172A]">
                    Buat Postingan Baru (Tersimpan di NeonDB)
                  </span>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0F172A]"
                  >
                    Batal
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={newHeadline}
                  onChange={(e) => setNewHeadline(e.target.value)}
                  placeholder="Judul info lowongan / pelatihan / diskusi..."
                  className="w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3.5 py-2 text-xs font-semibold text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Tuliskan detail kompetensi, lokasi kecamatan, atau tautan informasi..."
                  className="w-full rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3.5 py-2 text-xs text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:bg-white focus-visible:outline-none"
                />
                <div className="grid gap-2 sm:grid-cols-2">
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as "lowongan" | "blk")
                    }
                    className="rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    <option value="lowongan">Kategori: Lowongan Kerja</option>
                    <option value="blk">Kategori: Pelatihan BLK</option>
                  </select>
                  <input
                    type="url"
                    value={newYoutubeUrl}
                    onChange={(e) => setNewYoutubeUrl(e.target.value)}
                    placeholder="Opsional: Link YouTube (youtube.com/watch?v=...)"
                    className="rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] px-3 py-2 text-xs text-[#0F172A]"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingPost}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0A74B8] px-5 text-xs font-semibold text-white hover:bg-[#085f99] disabled:opacity-60"
                  >
                    {submittingPost ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                    <span>Publikasikan ke Feed</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Feed Stream */}
          {loading ? (
            <div className="surface-card flex items-center justify-center gap-2 rounded-2xl p-10 text-xs font-semibold text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-[#0A74B8]" />
              <span>Memuat feed dari database NeonDB...</span>
            </div>
          ) : visiblePosts.length === 0 ? (
            <div className="surface-card rounded-2xl p-8 text-center">
              <p className="text-sm font-semibold text-[#0F172A]">
                Belum ada postingan untuk filter ini.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedPartner("all");
                  setFeedFilter("all");
                  setSearchQuery("");
                }}
                className="mt-3 min-h-[40px] rounded-full bg-[#0A74B8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#085f99]"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {visiblePosts.slice(0, visibleCount).map((post) => {
                const isLiked = likedPostIds.includes(post.id);
                const isFollowed = followedPartners.includes(post.partnerId);
                const postComments = comments.filter((c) => c.postId === post.id);
                const isCommentOpen = openCommentPostId === post.id;
                const isVideoPlaying = playingPostVideos.includes(post.id);

                return (
                  <article
                    key={post.id}
                    className="surface-card rounded-2xl p-5 transition-colors hover:border-[#BAE0FD]"
                  >
                    {/* Author Row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#DCE8F3] bg-white p-1">
                          <Image
                            src={post.authorLogo}
                            alt={post.author}
                            width={40}
                            height={40}
                            className="h-full w-full rounded-full object-contain"
                          />
                        </span>
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-[#0F172A]">
                              {post.author}
                            </span>
                            <BadgeCheck
                              className="h-4 w-4 shrink-0 fill-[#0A74B8] text-white"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-[11px] text-slate-500">
                            {post.role} • {post.timeLabel}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setFollowedPartners((prev) =>
                            isFollowed
                              ? prev.filter((id) => id !== post.partnerId)
                              : [...prev, post.partnerId]
                          )
                        }
                        className={`min-h-[34px] shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                          isFollowed
                            ? "bg-[#E6F3FC] text-[#0A74B8]"
                            : "bg-[#0A74B8] text-white hover:bg-[#085f99]"
                        }`}
                      >
                        {isFollowed ? "Mengikuti" : "Ikuti"}
                      </button>
                    </div>

                    {/* Body */}
                    <div className="mt-3.5">
                      <div className="mb-1.5 flex items-center gap-2">
                        <span className="rounded-md bg-[#E6F3FC] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A74B8]">
                          {post.skkni}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          {post.meta}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#0F172A]">
                        {post.headline}
                      </h3>
                      <p className="mt-1.5 text-xs leading-[1.65] text-slate-600">
                        {post.summary}
                      </p>
                    </div>

                    {/* Media: Real YouTube Video Embed or Image */}
                    {post.youtubeId ? (
                      <div className="mt-3.5 overflow-hidden rounded-xl border border-[#DCE8F3] bg-slate-950">
                        {isVideoPlaying ? (
                          <div className="aspect-video w-full">
                            <iframe
                              src={`https://www.youtube.com/embed/${post.youtubeId}?autoplay=1`}
                              title={post.headline}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="h-full w-full border-0"
                            />
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setPlayingPostVideos((prev) => [...prev, post.id])
                            }
                            className="group relative block aspect-video w-full overflow-hidden text-left"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={`https://img.youtube.com/vi/${post.youtubeId}/hqdefault.jpg`}
                              alt={post.headline}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/35 transition-colors group-hover:bg-slate-950/20">
                              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0A74B8] text-white shadow-lg transition-transform group-hover:scale-110">
                                <Play className="ml-0.5 h-6 w-6 fill-white" />
                              </span>
                              <span className="mt-2 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-white">
                                Putar Video YouTube Resmi
                              </span>
                            </div>
                          </button>
                        )}
                      </div>
                    ) : post.imageSrc ? (
                      <div className="mt-3.5 overflow-hidden rounded-xl border border-[#DCE8F3]">
                        <Image
                          src={post.imageSrc}
                          alt={post.headline}
                          width={720}
                          height={400}
                          className="h-52 w-full object-cover"
                        />
                      </div>
                    ) : null}

                    {/* Action Row */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF3F8] pt-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleToggleLike(post.id)}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
                            isLiked
                              ? "bg-red-50 text-[#EF4444]"
                              : "text-slate-600 hover:bg-[#EEF3F8]"
                          }`}
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${isLiked ? "fill-[#EF4444]" : ""}`}
                          />
                          <span>{post.likesCount}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenCommentPostId(isCommentOpen ? null : post.id)
                          }
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-slate-600 hover:bg-[#EEF3F8]"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>{postComments.length} Komentar</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleTogglePin(post.id)}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
                            post.pinned
                              ? "bg-[#E6F3FC] text-[#0A74B8]"
                              : "text-slate-600 hover:bg-[#EEF3F8]"
                          }`}
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 ${post.pinned ? "fill-[#0A74B8]" : ""}`}
                          />
                          <span>{post.pinned ? "Disimpan" : "Simpan"}</span>
                        </button>
                      </div>

                      <Link
                        href={post.ctaHref}
                        className="text-xs font-bold text-[#0A74B8] hover:underline"
                      >
                        {post.ctaLabel} →
                      </Link>
                    </div>

                    {/* Comments Drawer */}
                    {isCommentOpen && (
                      <div className="mt-3 space-y-2.5 border-t border-[#EEF3F8] pt-3">
                        {postComments.map((c) => (
                          <div
                            key={c.id}
                            className="rounded-xl bg-[#F8FBFF] px-3.5 py-2.5 text-xs"
                          >
                            <p className="font-bold text-[#0F172A]">
                              {c.authorName}
                            </p>
                            <p className="mt-0.5 text-slate-600">{c.content}</p>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={commentDrafts[post.id] ?? ""}
                            onChange={(e) =>
                              setCommentDrafts((prev) => ({
                                ...prev,
                                [post.id]: e.target.value,
                              }))
                            }
                            placeholder="Tulis komentar (tersimpan di NeonDB)..."
                            className="flex-1 rounded-full border border-[#DCE8F3] bg-[#F8FBFF] px-3.5 py-1.5 text-xs text-[#0F172A] focus-visible:border-[#0A74B8] focus-visible:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => void handleAddComment(post.id)}
                            className="rounded-full bg-[#0A74B8] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#085f99]"
                          >
                            Kirim
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}

              {visiblePosts.length > visibleCount && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#DCE8F3] bg-white px-6 py-2 text-xs font-semibold text-[#0A74B8] transition-colors hover:border-[#0A74B8] hover:bg-[#E6F3FC]"
                  >
                    Muat 12 Postingan Berikutnya (Tersisa{" "}
                    {visiblePosts.length - visibleCount} dari {visiblePosts.length})
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN (Watch Videos + Agenda Semarang) */}
        <aside className="space-y-5 lg:col-span-3">
          <div className="surface-card rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-[#0F172A]">
                  Video &amp; Sesi Live
                </h2>
                <span className="rounded-md bg-[#EF4444] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  {String(videos.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {videos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="group w-full overflow-hidden rounded-xl border border-[#DCE8F3] bg-[#F8FBFF] text-left transition-colors hover:border-[#0A74B8]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                      alt={vid.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A74B8] text-white">
                        <Play className="ml-0.5 h-4 w-4 fill-white" />
                      </span>
                    </div>
                    <span className="absolute right-2 bottom-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium text-white">
                      {vid.viewers}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-2 text-xs font-bold text-[#0F172A] group-hover:text-[#0A74B8]">
                      {vid.title}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {vid.host} • {vid.registeredCount} terdaftar
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4 sm:p-5">
            <h2 className="text-sm font-bold text-[#0F172A]">
              Agenda Resmi Semarang
            </h2>
            <div className="mt-3 divide-y divide-[#EEF3F8] text-xs">
              <div className="py-2.5">
                <p className="font-semibold text-[#0F172A]">
                  Job Fair Solusi Bursa Kerja
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Auditorium BBPVP Jl. Brigjen Sudiarto No.118
                </p>
              </div>
              <div className="py-2.5">
                <p className="font-semibold text-[#0F172A]">
                  Pelatihan PBK Gratis (SIKER)
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  UPTD BLK Gayamsari &amp; Mijen • KTP Semarang
                </p>
              </div>
              <div className="pt-2.5">
                <p className="font-semibold text-[#0F172A]">
                  UNDIP Grand Career Exhibition
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  BKK &amp; Career Center Tembalang
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Instagram-Style Story Viewer Modal */}
      {activeStory && (() => {
        const activeIdx = stories.findIndex((s) => s.id === activeStory.id);
        const prevStory = activeIdx > 0 ? stories[activeIdx - 1] : null;
        const nextStory =
          activeIdx >= 0 && activeIdx < stories.length - 1
            ? stories[activeIdx + 1]
            : null;

        return (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181818]/95 p-4"
            onClick={() => setActiveStory(null)}
          >
            {/* Top-left Brand & Top-right Close */}
            <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-4">
              <span className="text-base font-bold tracking-tight text-white">
                S-Talent <span className="text-[#38BDF8]">Stories</span>
              </span>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Tutup story"
                className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="flex w-full max-w-[1100px] items-center justify-center gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Preview Card (Desktop) */}
              <div className="hidden w-48 shrink-0 justify-end lg:flex">
                {prevStory && (
                  <button
                    type="button"
                    onClick={() => setActiveStory(prevStory)}
                    className="group relative flex h-[320px] w-44 flex-col items-center justify-center overflow-hidden rounded-2xl bg-slate-900 p-4 text-center opacity-55 transition-all hover:scale-105 hover:opacity-85"
                  >
                    {prevStory.youtubeId && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`https://img.youtube.com/vi/${prevStory.youtubeId}/hqdefault.jpg`}
                        alt={prevStory.partnerName}
                        className="absolute inset-0 h-full w-full object-cover opacity-50"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Image
                        src={prevStory.logoSrc}
                        alt={prevStory.partnerName}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full border-2 border-white bg-white object-contain p-1"
                      />
                      <span className="text-xs font-bold text-white">
                        {prevStory.partnerName}
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* Prev Arrow */}
              <button
                type="button"
                disabled={!prevStory}
                onClick={() => prevStory && setActiveStory(prevStory)}
                aria-label="Story sebelumnya"
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 disabled:opacity-20 sm:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Center Main 9:16 Instagram Story Card */}
              <div className="relative flex h-[82vh] max-h-[720px] w-full max-w-[400px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-[#0F172A] via-[#0B2A4A] to-[#081526] text-white shadow-2xl ring-1 ring-white/15">
                {/* Progress Bars + Header */}
                <div className="relative z-10 bg-gradient-to-b from-black/75 via-black/40 to-transparent px-4 pt-3 pb-6">
                  <div className="mb-3 flex gap-1">
                    {stories.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveStory(s)}
                        aria-label={`Lihat story ${s.partnerName}`}
                        className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                      >
                        <div
                          className={`h-full rounded-full ${
                            idx <= activeIdx ? "w-full bg-white" : "w-0"
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={activeStory.logoSrc}
                        alt={activeStory.partnerName}
                        width={36}
                        height={36}
                        className="h-9 w-9 rounded-full border border-white/50 bg-white object-contain p-0.5"
                      />
                      <div>
                        <p className="flex items-center gap-1 text-xs font-bold text-white">
                          <span>{activeStory.partnerName}</span>
                          <BadgeCheck className="h-3.5 w-3.5 fill-[#38BDF8] text-[#0F172A]" />
                        </p>
                        <p className="text-[10px] text-slate-300">
                          {activeStory.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Story Media Content */}
                <div className="relative z-10 flex flex-1 flex-col justify-center px-4">
                  {activeStory.youtubeId && (
                    <div className="overflow-hidden rounded-xl border border-white/15 bg-black shadow-lg">
                      <div className="aspect-video w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${activeStory.youtubeId}`}
                          title={activeStory.headline}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      </div>
                    </div>
                  )}

                  <div className="mt-4 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                    <h3 className="text-sm font-bold leading-snug text-white">
                      {activeStory.headline}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                      {activeStory.summary}
                    </p>
                  </div>
                </div>

                {/* Bottom IG Story Action Bar */}
                <div className="relative z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pt-6 pb-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPartner(activeStory.partnerId);
                        setActiveStory(null);
                      }}
                      className="flex min-h-[40px] flex-1 items-center justify-center rounded-full bg-[#0A74B8] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#085f99]"
                    >
                      Saring Feed {activeStory.partnerName}
                    </button>
                    <a
                      href={activeStory.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Buka sumber resmi"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white hover:bg-white/20"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Next Arrow */}
              <button
                type="button"
                disabled={!nextStory}
                onClick={() => nextStory && setActiveStory(nextStory)}
                aria-label="Story berikutnya"
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 disabled:opacity-20 sm:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Right Preview Card (Desktop) */}
              <div className="hidden w-48 shrink-0 justify-start lg:flex">
                {nextStory && (
                  <button
                    type="button"
                    onClick={() => setActiveStory(nextStory)}
                    className="group relative flex h-[320px] w-44 flex-col items-center justify-center overflow-hidden rounded-2xl bg-slate-900 p-4 text-center opacity-55 transition-all hover:scale-105 hover:opacity-85"
                  >
                    {nextStory.youtubeId && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`https://img.youtube.com/vi/${nextStory.youtubeId}/hqdefault.jpg`}
                        alt={nextStory.partnerName}
                        className="absolute inset-0 h-full w-full object-cover opacity-50"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Image
                        src={nextStory.logoSrc}
                        alt={nextStory.partnerName}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full border-2 border-white bg-white object-contain p-1"
                      />
                      <span className="text-xs font-bold text-white">
                        {nextStory.partnerName}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DCE8F3] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EEF3F8] px-5 py-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-bold text-[#EF4444]">
                  <Radio className="h-3 w-3" />
                  {activeVideo.schedule}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Tutup video"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE8F3] text-slate-500 hover:bg-[#EEF3F8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <div className="text-xs text-slate-600">
                <p className="font-semibold text-[#0F172A]">
                  {activeVideo.host} ({activeVideo.role})
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#0A74B8]" />
                  <span>{activeVideo.kecamatan}</span>
                  <span>•</span>
                  <Users className="h-3.5 w-3.5 text-[#0A74B8]" />
                  <span>{activeVideo.registeredCount} peserta terdaftar</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleRegisterVideo(activeVideo.id)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0A74B8] px-5 text-xs font-semibold text-white hover:bg-[#085f99]"
              >
                {registeredVideoIds.includes(activeVideo.id) ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Sudah Terdaftar</span>
                  </>
                ) : (
                  <span>Daftar Sesi / Ikuti</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
