export type ReleaseStatus = "draft" | "ready" | "published" | "unpublished";
export type JobStatus = "queued" | "processing" | "completed" | "failed";
export type CaptionMode = "safe" | "balanced" | "aggressive";
export type SocialPlatform = "instagram" | "tiktok" | "youtube";

export type Artist = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  bio: string;
  heroImage: string;
  accent: string;
};

export type MediaAsset = {
  id: string;
  releaseId: string;
  kind: "audio" | "cover" | "promo" | "zip";
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  createdAt: string;
};

export type PromoAsset = {
  id: string;
  releaseId: string;
  format: "9:16" | "1:1" | "story";
  title: string;
  url: string;
  status: JobStatus;
  humanErrorMessage?: string;
  createdAt: string;
};

export type CaptionSet = {
  id: string;
  releaseId: string;
  mode: CaptionMode;
  platform: SocialPlatform;
  caption: string;
  hashtags: string[];
  explanation: string;
  approved: boolean;
  createdAt: string;
};

export type SocialPost = {
  id: string;
  releaseId: string;
  platform: SocialPlatform;
  status: "planned" | "ready" | "posted" | "failed";
  captionSetId?: string;
  promoAssetId?: string;
  externalUrl?: string;
  manualMetrics?: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
  };
  humanErrorMessage?: string;
  updatedAt: string;
};

export type AnalyticsEvent = {
  id: string;
  releaseId?: string;
  type:
    | "page_view"
    | "release_view"
    | "smartlink_click"
    | "audio_play"
    | "promo_download"
    | "social_posted";
  label: string;
  metadata?: Record<string, string | number | boolean>;
  createdAt: string;
};

export type Release = {
  id: string;
  artistId: string;
  title: string;
  slug: string;
  status: ReleaseStatus;
  releaseDate: string;
  description: string;
  genre: string;
  mood: string;
  smartlinkUrl?: string;
  audioAssetId?: string;
  coverAssetId?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};

export type AppData = {
  artists: Artist[];
  releases: Release[];
  mediaAssets: MediaAsset[];
  promoAssets: PromoAsset[];
  captionSets: CaptionSet[];
  socialPosts: SocialPost[];
  analyticsEvents: AnalyticsEvent[];
};

export type ReadinessItem = {
  key: string;
  label: string;
  complete: boolean;
  fixAction: string;
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function calculateReadiness(
  release: Release,
  mediaAssets: MediaAsset[],
  promoAssets: PromoAsset[],
  captionSets: CaptionSet[],
  socialPosts: SocialPost[],
): { score: number; nextAction: string; items: ReadinessItem[] } {
  const items: ReadinessItem[] = [
    {
      key: "metadata",
      label: "Release metadata is complete",
      complete: Boolean(release.title && release.description && release.genre && release.mood),
      fixAction: "Complete title, story, genre, and mood.",
    },
    {
      key: "cover",
      label: "Cover art is attached",
      complete: mediaAssets.some((asset) => asset.releaseId === release.id && asset.kind === "cover"),
      fixAction: "Upload cover art.",
    },
    {
      key: "audio",
      label: "Audio file is attached",
      complete: mediaAssets.some((asset) => asset.releaseId === release.id && asset.kind === "audio"),
      fixAction: "Upload the master audio file.",
    },
    {
      key: "promo",
      label: "Promo pack has rendered assets",
      complete: promoAssets.filter((asset) => asset.releaseId === release.id && asset.status === "completed").length >= 3,
      fixAction: "Generate the promo pack.",
    },
    {
      key: "captions",
      label: "Platform captions are approved",
      complete: ["instagram", "tiktok", "youtube"].every((platform) =>
        captionSets.some((set) => set.releaseId === release.id && set.platform === platform && set.approved),
      ),
      fixAction: "Generate and approve captions.",
    },
    {
      key: "social",
      label: "Social launch cards are ready",
      complete: ["instagram", "tiktok", "youtube"].every((platform) =>
        socialPosts.some((post) => post.releaseId === release.id && post.platform === platform),
      ),
      fixAction: "Prepare social launch cards.",
    },
  ];

  const completed = items.filter((item) => item.complete).length;
  const score = Math.round((completed / items.length) * 100);
  const firstMissing = items.find((item) => !item.complete);

  return {
    score,
    nextAction: firstMissing ? firstMissing.fixAction : "Review and launch the campaign.",
    items,
  };
}

const modeTone: Record<CaptionMode, string> = {
  safe: "polished, grounded, and brand-safe",
  balanced: "confident, warm, and release-ready",
  aggressive: "high-energy, direct, and momentum-driven",
};

export function generateCaptionSet(
  release: Release,
  platform: SocialPlatform,
  mode: CaptionMode,
): Omit<CaptionSet, "id" | "releaseId" | "createdAt" | "approved"> {
  const platformHooks: Record<SocialPlatform, string> = {
    instagram: "Save this for your next late-night drive.",
    tiktok: "Use this sound when the room shifts from calm to electric.",
    youtube: "A cinematic new Echo Groove release is now live.",
  };
  const hashtags = buildHashtags(release, platform, mode);

  return {
    platform,
    mode,
    caption: `${platformHooks[platform]} "${release.title}" blends ${release.genre || "electronic"} texture with ${release.mood || "focused"} motion. Listen now, share the moment, and keep the groove moving.`,
    hashtags,
    explanation: `Built in ${mode} mode for a ${modeTone[mode]} ${platform} post. Tags avoid blocked or unrelated trends and stay close to the release mood.`,
  };
}

function buildHashtags(release: Release, platform: SocialPlatform, mode: CaptionMode) {
  const base = ["EchoGroove", "NewMusic", "ArtistWebWorld"];
  const genre = release.genre ? release.genre.replace(/[^a-z0-9]/gi, "") : "ElectronicMusic";
  const mood = release.mood ? release.mood.replace(/[^a-z0-9]/gi, "") : "NightDrive";
  const byPlatform: Record<SocialPlatform, string[]> = {
    instagram: ["MusicRelease", "IndieArtist", "NowPlaying"],
    tiktok: ["NewSound", "MusicTok", "OriginalSound"],
    youtube: ["OfficialAudio", "MusicVideo", "ReleaseDay"],
  };
  const intensity = mode === "aggressive" ? ["ViralMusic", "MustListen"] : mode === "balanced" ? ["FreshFinds"] : ["CleanPromo"];
  return [...base, genre, mood, ...byPlatform[platform], ...intensity].slice(0, 10);
}

export function campaignRecommendation(events: AnalyticsEvent[], posts: SocialPost[]) {
  const smartlinkClicks = events.filter((event) => event.type === "smartlink_click").length;
  const audioPlays = events.filter((event) => event.type === "audio_play").length;
  const posted = posts.filter((post) => post.status === "posted").length;

  if (posted === 0) return "Finish at least one manual social post, then compare platform response.";
  if (smartlinkClicks > audioPlays) return "Smartlink interest is ahead of plays. Reuse direct listen CTAs and move audio preview higher.";
  if (audioPlays >= 5) return "Audio preview is pulling attention. Reuse this cover-first promo style on the next release.";
  return "Keep the balanced caption set and test one stronger hook on TikTok.";
}
