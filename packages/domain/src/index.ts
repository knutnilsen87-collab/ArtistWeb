export type ReleaseStatus = "draft" | "ready" | "published" | "unpublished";
export type JobStatus = "queued" | "processing" | "completed" | "failed";
export type CaptionMode = "safe" | "balanced" | "aggressive";
export type SocialPlatform = "instagram" | "tiktok" | "facebook" | "youtube";
export type AudioTrackStatus = "library_only" | "metadata_needed" | "ready" | "published_to_site" | "used_in_release" | "white_label" | "archived";
export type AudioVersionType = "master" | "radio_edit" | "extended_mix" | "club_mix" | "instrumental" | "demo" | "other";
export type WebsitePlacementSection = "latest_tracks" | "latest_releases" | "player_only" | "hidden" | "white_label";
export type WebsitePlacementVisibility = "draft" | "public" | "private" | "gated";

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

export type AudioAsset = {
  id: string;
  artistId: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  durationSeconds?: number;
  uploadedAt: string;
};

export type AudioTrack = {
  id: string;
  artistId: string;
  audioAssetId: string;
  suggestedTitle: string;
  publicTitle?: string;
  titleConfirmed: boolean;
  versionType?: AudioVersionType;
  bpm?: number;
  musicalKey?: string;
  genre?: string;
  mood?: string;
  notes?: string;
  status: AudioTrackStatus;
  createdAt: string;
  updatedAt: string;
};

export type WebsitePlacement = {
  id: string;
  artistId: string;
  sourceType: "audio_track" | "release";
  sourceId: string;
  section: WebsitePlacementSection;
  visibility: WebsitePlacementVisibility;
  displayTitle: string;
  ctaText: "Listen Now" | "Pre-save" | "Out Now" | "Unlock" | "Play";
  position?: number;
  coverAssetId?: string;
  glowColor?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type PublicVinylItem = {
  id: string;
  sourceType: "audio_track" | "release";
  sourceId: string;
  title: string;
  artistName: string;
  audioUrl: string;
  coverUrl?: string;
  releaseUrl?: string;
  smartlinkUrl?: string;
  ctaText: string;
  status: "listen_now" | "pre_save" | "out_now" | "locked";
  placement: Exclude<WebsitePlacementSection, "hidden">;
  position?: number;
  glowColor?: string;
};

export type PromoAsset = {
  id: string;
  releaseId: string;
  platform: SocialPlatform | "story" | "square" | "thumbnail";
  format: "9:16" | "1:1" | "thumbnail";
  title: string;
  url: string;
  width: number;
  height: number;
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
  status: "draft" | "ready" | "scheduled" | "needs_connection" | "posted" | "failed";
  captionSetId?: string;
  promoAssetId?: string;
  scheduledFor?: string;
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
  artistId?: string;
  releaseId?: string;
  sourceType?: "audio_track" | "release" | "placement" | "promo_asset" | "social_post";
  sourceId?: string;
  type:
    | "page_view"
    | "release_view"
    | "smartlink_click"
    | "audio_play"
    | "audio_preview_played"
    | "audio_metadata_updated"
    | "audio_published_to_site"
    | "audio_unpublished_from_site"
    | "release_created"
    | "release_published"
    | "release_unpublished"
    | "audio_uploaded"
    | "cover_uploaded"
    | "vinyl_clicked"
    | "player_started"
    | "player_paused"
    | "release_page_viewed"
    | "smartlink_opened"
    | "smartlink_destination_clicked"
    | "promo_generated"
    | "promo_asset_previewed"
    | "asset_downloaded"
    | "caption_copied"
    | "social_draft_created"
    | "schedule_created"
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
  sourceAudioTrackId?: string;
  audioTrackIds?: string[];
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
  audioAssets: AudioAsset[];
  audioTracks: AudioTrack[];
  websitePlacements: WebsitePlacement[];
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
      key: "audio",
      label: "Audio uploaded",
      complete: Boolean(release.sourceAudioTrackId || release.audioAssetId || mediaAssets.some((asset) => asset.releaseId === release.id && asset.kind === "audio")),
      fixAction: "Upload the master audio file.",
    },
    {
      key: "cover",
      label: "Cover uploaded",
      complete: mediaAssets.some((asset) => asset.releaseId === release.id && asset.kind === "cover"),
      fixAction: "Upload cover art.",
    },
    {
      key: "title",
      label: "Title confirmed",
      complete: Boolean(release.title && !looksLikeTemporaryTitle(release.title)),
      fixAction: "Confirm the release title.",
    },
    {
      key: "releaseDate",
      label: "Release date set",
      complete: Boolean(release.releaseDate),
      fixAction: "Choose the release date.",
    },
    {
      key: "website",
      label: "Website preview ready",
      complete: Boolean(release.smartlinkUrl && release.slug),
      fixAction: "Save release details to refresh preview links.",
    },
    {
      key: "promo",
      label: "Promo assets generated",
      complete: promoAssets.filter((asset) => asset.releaseId === release.id && asset.status === "completed").length >= 7,
      fixAction: "Generate the promo campaign.",
    },
    {
      key: "captions",
      label: "Captions generated",
      complete: ["instagram", "tiktok", "facebook", "youtube"].every((platform) =>
        captionSets.some((set) => set.releaseId === release.id && set.platform === platform && set.approved),
      ),
      fixAction: "Generate platform captions.",
    },
    {
      key: "social",
      label: "Social drafts ready",
      complete: ["instagram", "tiktok", "facebook", "youtube"].every((platform) =>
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

const curatedTrendTags = [
  { tag: "DeepHouse", genres: ["deep house", "house", "electronic"], risk: 0, energy: 2 },
  { tag: "TechHouse", genres: ["tech house", "house", "electronic"], risk: 0, energy: 3 },
  { tag: "MelodicHouse", genres: ["melodic house", "house", "electronic"], risk: 0, energy: 2 },
  { tag: "ClubMusic", genres: ["deep house", "tech house", "electronic"], risk: 0, energy: 3 },
  { tag: "HypnoticGroove", genres: ["deep house", "melodic house", "electronic"], risk: 0, energy: 2 },
  { tag: "NightDrive", genres: ["deep house", "electronic"], risk: 0, energy: 2 },
  { tag: "UndergroundSound", genres: ["tech house", "electronic"], risk: 1, energy: 3 },
  { tag: "Viral", genres: ["pop"], risk: 3, energy: 4 },
  { tag: "Giveaway", genres: ["promo"], risk: 4, energy: 1 },
];

const platformHooks: Record<SocialPlatform, string> = {
  instagram: "Save this for your next late-night drive.",
  tiktok: "Use this sound when the room shifts from calm to electric.",
  facebook: "A warm club-focused signal from Echo Groove is ready to share.",
  youtube: "A cinematic Echo Groove short is ready for the night-drive queue.",
};

export function generateCaptionSet(
  release: Release,
  platform: SocialPlatform,
  mode: CaptionMode,
): Omit<CaptionSet, "id" | "releaseId" | "createdAt" | "approved"> {
  const scored = scoreTrendTags(release.genre, mode);
  const hashtags = buildHashtags(release, platform, mode, scored.selected);

  return {
    platform,
    mode,
    caption: `${platformHooks[platform]} "${release.title}" blends ${release.genre || "electronic"} texture with ${release.mood || "focused"} motion. Listen now, share the moment, and keep the groove moving.`,
    hashtags,
    explanation: `Built in ${mode} mode for a ${modeTone[mode]} ${platform} post. Selected: ${scored.selected.join(", ")}. Rejected as irrelevant or risky: ${scored.rejected.join(", ") || "none"}.`,
  };
}

export function looksLikeTemporaryTitle(value?: string) {
  const title = (value || "").trim().toLowerCase();
  if (!title) return true;
  if (["untitled release", "new echo groove release"].includes(title)) return true;
  if (/\b(test|debug|codex|ux flow|smoke|untitled|temp|draft)\b/.test(title)) return true;
  return /\b\d{6,}\b/.test(title);
}

export function scoreTrendTags(genre: string, mode: CaptionMode) {
  const normalizedGenre = (genre || "deep house").toLowerCase();
  const maxRisk = mode === "aggressive" ? 2 : mode === "balanced" ? 1 : 0;
  const selected = curatedTrendTags
    .filter((tag) => tag.risk <= maxRisk && tag.genres.some((item) => normalizedGenre.includes(item) || item.includes(normalizedGenre) || item === "electronic"))
    .sort((a, b) => b.energy - a.energy)
    .slice(0, mode === "safe" ? 3 : 5)
    .map((tag) => tag.tag);
  const rejected = curatedTrendTags.filter((tag) => !selected.includes(tag.tag)).map((tag) => tag.tag);
  return { selected, rejected };
}

function buildHashtags(release: Release, platform: SocialPlatform, mode: CaptionMode, trendTags: string[]) {
  const base = ["EchoGroove", "NewMusic", "ArtistWebWorld"];
  const genre = release.genre ? release.genre.replace(/[^a-z0-9]/gi, "") : "ElectronicMusic";
  const mood = release.mood ? release.mood.replace(/[^a-z0-9]/gi, "") : "NightDrive";
  const byPlatform: Record<SocialPlatform, string[]> = {
    instagram: ["MusicRelease", "IndieArtist", "NowPlaying"],
    tiktok: ["NewSound", "MusicTok", "OriginalSound"],
    facebook: ["NewRelease", "HouseMusic", "MusicCommunity"],
    youtube: ["Shorts", "YouTubeShorts", "ReleaseDay"],
  };
  const intensity = mode === "aggressive" ? ["ViralMusic", "MustListen"] : mode === "balanced" ? ["FreshFinds"] : ["CleanPromo"];
  return [...base, genre, mood, ...trendTags, ...byPlatform[platform], ...intensity].slice(0, 12);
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
