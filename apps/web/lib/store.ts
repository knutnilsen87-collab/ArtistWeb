import { promises as fs } from "node:fs";
import path from "node:path";
import {
  type AnalyticsEvent,
  type AppData,
  type AudioAsset,
  type AudioTrack,
  type CaptionMode,
  type CaptionSet,
  calculateReadiness,
  campaignRecommendation,
  generateCaptionSet,
  looksLikeTemporaryTitle,
  slugify,
  type MediaAsset,
  type PromoAsset,
  type PublicVinylItem,
  type Release,
  type SocialPlatform,
  type SocialPost,
  type WebsitePlacement,
  type WebsitePlacementSection,
} from "@aww/domain";

const dataDir = path.join(process.cwd(), "data");
const dataPath = path.join(dataDir, "data.json");
const publicDir = path.join(process.cwd(), "public");
const uploadDir = path.join(publicDir, "uploads");
const generatedDir = path.join(publicDir, "generated");

function now() {
  return new Date().toISOString();
}

function id(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function seedData(): AppData {
  const artistId = "artist_echo_groove";
  const releaseId = "rel_midnight_signal";
  const createdAt = now();
  return {
    artists: [
      {
        id: artistId,
        name: "Echo Groove",
        slug: "echo-groove",
        tagline: "Neon soul, late-night rhythm, launch-ready worlds.",
        bio: "Echo Groove builds cinematic electronic releases shaped for immersive listening, sharp visuals, and momentum-led launches.",
        heroImage: "/generated/echo-groove-hero.svg",
        accent: "#4ee6b8",
      },
    ],
    releases: [
      {
        id: releaseId,
        artistId,
        title: "Midnight Signal",
        slug: "midnight-signal",
        status: "draft",
        releaseDate: new Date().toISOString().slice(0, 10),
        description: "A pulse-led first draft release ready for the private Launch OS flow.",
        genre: "electronic",
        mood: "night drive",
        smartlinkUrl: "/s/midnight-signal",
        createdAt,
        updatedAt: createdAt,
      },
    ],
    mediaAssets: [],
    audioAssets: [],
    audioTracks: [],
    websitePlacements: [],
    promoAssets: [],
    captionSets: [],
    socialPosts: [],
    analyticsEvents: [],
  };
}

async function ensureFiles() {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.mkdir(generatedDir, { recursive: true });
  await ensureHero();
  try {
    await fs.access(dataPath);
  } catch {
    await fs.writeFile(dataPath, JSON.stringify(seedData(), null, 2));
  }
}

async function ensureHero() {
  const heroPath = path.join(generatedDir, "echo-groove-hero.svg");
  try {
    await fs.access(heroPath);
  } catch {
    await fs.writeFile(
      heroPath,
      `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1100" viewBox="0 0 1800 1100"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#07100f"/><stop offset=".5" stop-color="#14231f"/><stop offset="1" stop-color="#331d42"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="18"/></filter></defs><rect width="1800" height="1100" fill="url(#g)"/><path d="M0 820 C320 700 510 1000 820 860 C1120 720 1240 380 1800 450 L1800 1100 L0 1100 Z" fill="#4ee6b8" opacity=".16"/><g stroke="#f7cf5d" stroke-width="6" opacity=".62"><path d="M240 650 C480 520 640 760 880 610 C1120 460 1230 240 1560 350" fill="none"/><path d="M210 720 C520 590 690 830 950 690 C1210 550 1320 330 1600 420" fill="none"/></g><circle cx="1340" cy="300" r="155" fill="#f7cf5d" opacity=".2" filter="url(#blur)"/><circle cx="530" cy="760" r="190" fill="#4ee6b8" opacity=".14" filter="url(#blur)"/><text x="130" y="220" fill="#f5f7ef" font-family="Arial, sans-serif" font-size="96" font-weight="700">Echo Groove</text><text x="136" y="300" fill="#b9c9c1" font-family="Arial, sans-serif" font-size="34">private launch signal</text></svg>`,
    );
  }
}

export async function readData(): Promise<AppData> {
  await ensureFiles();
  const raw = await fs.readFile(dataPath, "utf8");
  const parsed = JSON.parse(raw) as AppData;
  return normalizeData(parsed);
}

export async function writeData(data: AppData) {
  await ensureFiles();
  await fs.writeFile(dataPath, JSON.stringify(normalizeData(data), null, 2));
}

function normalizeData(data: AppData): AppData {
  data.audioAssets ||= [];
  data.audioTracks ||= [];
  data.websitePlacements ||= [];
  data.mediaAssets ||= [];
  data.promoAssets ||= [];
  data.captionSets ||= [];
  data.socialPosts ||= [];
  data.analyticsEvents ||= [];

  for (const release of data.releases) {
    const legacyAudio = release.audioAssetId
      ? data.mediaAssets.find((asset) => asset.id === release.audioAssetId && asset.kind === "audio")
      : data.mediaAssets.find((asset) => asset.releaseId === release.id && asset.kind === "audio");
    if (!legacyAudio) continue;

    const existingTrack = release.sourceAudioTrackId
      ? data.audioTracks.find((track) => track.id === release.sourceAudioTrackId)
      : data.audioTracks.find((track) => track.audioAssetId === `aud_${legacyAudio.id}`);
    if (existingTrack) {
      release.sourceAudioTrackId = existingTrack.id;
      release.audioTrackIds = Array.from(new Set([...(release.audioTrackIds || []), existingTrack.id]));
      continue;
    }

    const uploadedAt = legacyAudio.createdAt || now();
    const audioAsset: AudioAsset = {
      id: `aud_${legacyAudio.id}`,
      artistId: release.artistId,
      filename: legacyAudio.filename,
      url: legacyAudio.url,
      mimeType: legacyAudio.mimeType,
      sizeBytes: legacyAudio.size,
      uploadedAt,
    };
    data.audioAssets.push(audioAsset);
    const title = release.title || titleFromFilename(legacyAudio.filename) || "Untitled track";
    const track: AudioTrack = {
      id: `track_${legacyAudio.id}`,
      artistId: release.artistId,
      audioAssetId: audioAsset.id,
      suggestedTitle: title,
      publicTitle: looksLikeTemporaryTitle(title) ? undefined : title,
      titleConfirmed: !looksLikeTemporaryTitle(title),
      versionType: "master",
      genre: release.genre,
      mood: release.mood,
      status: "used_in_release",
      createdAt: uploadedAt,
      updatedAt: release.updatedAt || uploadedAt,
    };
    data.audioTracks.push(track);
    release.sourceAudioTrackId = track.id;
    release.audioTrackIds = Array.from(new Set([...(release.audioTrackIds || []), track.id]));
  }

  data.audioTracks = data.audioTracks.map((track) => ({
    versionType: "master",
    ...track,
    status: track.status || (track.titleConfirmed ? "ready" : "metadata_needed"),
  }));

  return data;
}

export async function getDashboard() {
  const data = await readData();
  const artist = data.artists[0];
  const releases = [...data.releases].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const activeRelease = releases[0];
  const readiness = activeRelease
    ? calculateReadiness(activeRelease, data.mediaAssets, data.promoAssets, data.captionSets, data.socialPosts)
    : null;
  return { data, artist, releases, activeRelease, readiness };
}

export async function createRelease(input: Partial<Release>) {
  const data = await readData();
  const artist = data.artists[0];
  const sourceTrack = input.sourceAudioTrackId ? data.audioTracks.find((track) => track.id === input.sourceAudioTrackId) : undefined;
  const sourceAudio = sourceTrack ? data.audioAssets.find((asset) => asset.id === sourceTrack.audioAssetId) : undefined;
  const title = input.title?.trim() || sourceTrack?.publicTitle || sourceTrack?.suggestedTitle || "Untitled Release";
  const slugBase = slugify(title) || "untitled-release";
  const slug = uniqueSlug(slugBase, data.releases);
  const timestamp = now();
  const release: Release = {
    id: id("rel"),
    artistId: artist.id,
    title,
    slug,
    status: "draft",
    releaseDate: input.releaseDate || new Date().toISOString().slice(0, 10),
    description: input.description || "",
    genre: input.genre || "",
    mood: input.mood || "",
    smartlinkUrl: `/s/${slug}`,
    sourceAudioTrackId: sourceTrack?.id,
    audioTrackIds: sourceTrack ? [sourceTrack.id] : [],
    audioAssetId: sourceAudio?.id,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  data.releases.unshift(release);
  if (sourceTrack) {
    sourceTrack.status = "used_in_release";
    sourceTrack.updatedAt = timestamp;
  }
  data.analyticsEvents.push({
    id: id("event"),
    artistId: artist.id,
    releaseId: release.id,
    sourceType: sourceTrack ? "audio_track" : "release",
    sourceId: sourceTrack?.id || release.id,
    type: "release_created",
    label: "Release draft created",
    createdAt: timestamp,
  });
  await writeData(data);
  return release;
}

export async function updateRelease(idValue: string, input: Partial<Release>) {
  const data = await readData();
  const release = data.releases.find((item) => item.id === idValue);
  if (!release) throw new Error("Release not found");
  const sourceTrack = input.sourceAudioTrackId ? data.audioTracks.find((track) => track.id === input.sourceAudioTrackId) : undefined;
  Object.assign(release, {
    title: input.title ?? release.title,
    releaseDate: input.releaseDate ?? release.releaseDate,
    description: input.description ?? release.description,
    genre: input.genre ?? release.genre,
    mood: input.mood ?? release.mood,
    sourceAudioTrackId: input.sourceAudioTrackId ?? release.sourceAudioTrackId,
    audioTrackIds: input.sourceAudioTrackId ? Array.from(new Set([...(release.audioTrackIds || []), input.sourceAudioTrackId])) : release.audioTrackIds,
    audioAssetId: sourceTrack?.audioAssetId ?? release.audioAssetId,
    updatedAt: now(),
  });
  if (sourceTrack) {
    sourceTrack.status = "used_in_release";
    sourceTrack.updatedAt = now();
  }
  if (input.title && slugify(input.title) !== release.slug && release.status !== "published") {
    release.slug = uniqueSlug(slugify(input.title), data.releases.filter((item) => item.id !== idValue));
    release.smartlinkUrl = `/s/${release.slug}`;
  }
  await writeData(data);
  return release;
}

export async function publishRelease(idValue: string, publish: boolean) {
  const data = await readData();
  const release = data.releases.find((item) => item.id === idValue);
  if (!release) throw new Error("Release not found");
  release.status = publish ? "published" : "unpublished";
  release.publishedAt = publish ? now() : undefined;
  release.updatedAt = now();
  const existingPlacement = data.websitePlacements.find((item) => item.sourceType === "release" && item.sourceId === release.id);
  if (publish) {
    const timestamp = now();
    if (existingPlacement) {
      existingPlacement.visibility = "public";
      existingPlacement.displayTitle = release.title;
      existingPlacement.updatedAt = timestamp;
      existingPlacement.publishedAt ||= timestamp;
    } else {
      data.websitePlacements.unshift({
        id: id("place"),
        artistId: release.artistId,
        sourceType: "release",
        sourceId: release.id,
        section: "latest_releases",
        visibility: "public",
        displayTitle: release.title,
        ctaText: "Out Now",
        glowColor: data.artists[0]?.accent,
        publishedAt: timestamp,
        createdAt: timestamp,
        updatedAt: timestamp,
      });
    }
  } else if (existingPlacement) {
    existingPlacement.visibility = "draft";
    existingPlacement.updatedAt = now();
  }
  data.analyticsEvents.push({
    id: id("event"),
    artistId: release.artistId,
    releaseId: release.id,
    sourceType: "release",
    sourceId: release.id,
    type: publish ? "release_published" : "release_unpublished",
    label: publish ? "Release published" : "Release unpublished",
    createdAt: now(),
  });
  await writeData(data);
  return release;
}

export async function saveAudioToLibrary(file: File) {
  const data = await readData();
  const artist = data.artists[0];
  validateUpload(file, "audio");
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filename = `audio-${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadDir, filename), buffer);
  const timestamp = now();
  const suggestedTitle = titleFromFilename(file.name) || "Untitled track";
  const titleConfirmed = !looksLikeTemporaryTitle(suggestedTitle);
  const audioAsset: AudioAsset = {
    id: id("aud"),
    artistId: artist.id,
    filename,
    url: `/uploads/${filename}`,
    mimeType: file.type || "application/octet-stream",
    sizeBytes: file.size,
    uploadedAt: timestamp,
  };
  const track: AudioTrack = {
    id: id("track"),
    artistId: artist.id,
    audioAssetId: audioAsset.id,
    suggestedTitle,
    publicTitle: titleConfirmed ? suggestedTitle : undefined,
    titleConfirmed,
    versionType: "master",
    status: titleConfirmed ? "ready" : "metadata_needed",
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  data.audioAssets.unshift(audioAsset);
  data.audioTracks.unshift(track);
  data.analyticsEvents.push({
    id: id("event"),
    artistId: artist.id,
    sourceType: "audio_track",
    sourceId: track.id,
    type: "audio_uploaded",
    label: "Audio uploaded to library",
    metadata: { filename: file.name, size: file.size },
    createdAt: timestamp,
  });
  await writeData(data);
  return { audioAsset, track };
}

export async function updateAudioTrack(trackId: string, input: Partial<AudioTrack>) {
  const data = await readData();
  const track = data.audioTracks.find((item) => item.id === trackId);
  if (!track) throw new Error("Audio track not found");
  const publicTitle = input.publicTitle?.trim();
  Object.assign(track, {
    publicTitle: publicTitle ?? track.publicTitle,
    titleConfirmed: publicTitle ? !looksLikeTemporaryTitle(publicTitle) : track.titleConfirmed,
    versionType: input.versionType ?? track.versionType ?? "master",
    bpm: input.bpm ?? track.bpm,
    musicalKey: input.musicalKey ?? track.musicalKey,
    genre: input.genre ?? track.genre,
    mood: input.mood ?? track.mood,
    notes: input.notes ?? track.notes,
    status: input.status ?? track.status,
    updatedAt: now(),
  });
  if (track.status !== "archived") {
    if (!track.titleConfirmed) track.status = "metadata_needed";
    else if (track.status === "metadata_needed" || track.status === "library_only") track.status = "ready";
  }
  data.analyticsEvents.push({
    id: id("event"),
    artistId: track.artistId,
    sourceType: "audio_track",
    sourceId: track.id,
    type: "audio_metadata_updated",
    label: "Audio metadata updated",
    createdAt: now(),
  });
  await writeData(data);
  return track;
}

export async function publishAudioTrackToSite(trackId: string, input: Partial<WebsitePlacement> = {}) {
  const data = await readData();
  const artist = data.artists[0];
  const track = data.audioTracks.find((item) => item.id === trackId);
  if (!track) throw new Error("Audio track not found");
  const audio = data.audioAssets.find((asset) => asset.id === track.audioAssetId);
  if (!audio) throw new Error("Audio file is missing. Upload the track again.");
  const displayTitle = (input.displayTitle || track.publicTitle || "").trim();
  if (!displayTitle || looksLikeTemporaryTitle(displayTitle) || !track.titleConfirmed) {
    throw new Error("This title looks temporary. Set the final public track title before publishing.");
  }
  const timestamp = now();
  let placement = data.websitePlacements.find((item) => item.sourceType === "audio_track" && item.sourceId === track.id);
  if (!placement) {
    placement = {
      id: id("place"),
      artistId: artist.id,
      sourceType: "audio_track",
      sourceId: track.id,
      section: input.section || "latest_tracks",
      visibility: "public",
      displayTitle,
      ctaText: input.ctaText || "Listen Now",
      position: input.position,
      coverAssetId: input.coverAssetId,
      glowColor: input.glowColor || artist.accent,
      publishedAt: timestamp,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    data.websitePlacements.unshift(placement);
  } else {
    Object.assign(placement, {
      section: input.section || placement.section,
      visibility: "public" as const,
      displayTitle,
      ctaText: input.ctaText || placement.ctaText,
      coverAssetId: input.coverAssetId ?? placement.coverAssetId,
      glowColor: input.glowColor || placement.glowColor || artist.accent,
      publishedAt: placement.publishedAt || timestamp,
      updatedAt: timestamp,
    });
  }
  track.publicTitle = displayTitle;
  track.titleConfirmed = true;
  track.status = "published_to_site";
  track.updatedAt = timestamp;
  data.analyticsEvents.push({
    id: id("event"),
    artistId: artist.id,
    sourceType: "audio_track",
    sourceId: track.id,
    type: "audio_published_to_site",
    label: "Audio published to artist site",
    metadata: { placementId: placement.id, section: placement.section },
    createdAt: timestamp,
  });
  await writeData(data);
  return placement;
}

export async function unpublishAudioTrackFromSite(trackId: string) {
  const data = await readData();
  const track = data.audioTracks.find((item) => item.id === trackId);
  if (!track) throw new Error("Audio track not found");
  const placement = data.websitePlacements.find((item) => item.sourceType === "audio_track" && item.sourceId === track.id && item.visibility === "public");
  if (placement) {
    placement.visibility = "draft";
    placement.updatedAt = now();
  }
  track.status = track.titleConfirmed ? "ready" : "metadata_needed";
  track.updatedAt = now();
  data.analyticsEvents.push({
    id: id("event"),
    artistId: track.artistId,
    sourceType: "audio_track",
    sourceId: track.id,
    type: "audio_unpublished_from_site",
    label: "Audio unpublished from artist site",
    createdAt: now(),
  });
  await writeData(data);
  return placement;
}

export async function createReleaseFromAudioTrack(trackId: string) {
  const data = await readData();
  const track = data.audioTracks.find((item) => item.id === trackId);
  if (!track) throw new Error("Audio track not found");
  if (!track.titleConfirmed || looksLikeTemporaryTitle(track.publicTitle || track.suggestedTitle)) {
    throw new Error("This looks like a temporary title. Set the final public release title before creating promo material.");
  }
  const created = await createRelease({
    title: track.publicTitle || track.suggestedTitle,
    genre: track.genre || "Deep House",
    mood: track.mood || "premium night drive",
    description: track.notes || "",
    sourceAudioTrackId: track.id,
  });
  return created;
}

export async function saveUpload(releaseId: string, file: File, kind: "audio" | "cover") {
  const data = await readData();
  const release = data.releases.find((item) => item.id === releaseId);
  if (!release) throw new Error("Release not found");
  validateUpload(file, kind);
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filename = `${releaseId}-${kind}-${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadDir, filename), buffer);
  const asset: MediaAsset = {
    id: id("asset"),
    releaseId,
    kind,
    filename,
    url: `/uploads/${filename}`,
    mimeType: file.type || "application/octet-stream",
    size: file.size,
    createdAt: now(),
  };
  data.mediaAssets = data.mediaAssets.filter((item) => !(item.releaseId === releaseId && item.kind === kind));
  data.mediaAssets.push(asset);
  if (kind === "audio") {
    release.audioAssetId = asset.id;
    const title = titleFromFilename(file.name);
    if (title && /^untitled release|new echo groove release$/i.test(release.title)) {
      release.title = title;
      release.slug = uniqueSlug(slugify(title), data.releases.filter((item) => item.id !== releaseId));
      release.smartlinkUrl = `/s/${release.slug}`;
    }
  }
  if (kind === "cover") release.coverAssetId = asset.id;
  release.updatedAt = now();
  data.analyticsEvents.push({
    id: id("event"),
    releaseId,
    type: kind === "audio" ? "audio_uploaded" : "cover_uploaded",
    label: kind === "audio" ? "Audio uploaded" : "Cover uploaded",
    metadata: { filename: file.name, size: file.size },
    createdAt: now(),
  });
  await writeData(data);
  return asset;
}

export async function generatePromoAssets(releaseId: string) {
  const data = await readData();
  const release = data.releases.find((item) => item.id === releaseId);
  const artist = data.artists[0];
  if (!release) throw new Error("Release not found");
  const outputs: Array<Pick<PromoAsset, "platform" | "format" | "width" | "height"> & { label: string }> = [
    { platform: "instagram", format: "9:16", width: 1080, height: 1920, label: "Instagram Reel" },
    { platform: "tiktok", format: "9:16", width: 1080, height: 1920, label: "TikTok" },
    { platform: "youtube", format: "9:16", width: 1080, height: 1920, label: "YouTube Shorts" },
    { platform: "facebook", format: "9:16", width: 1080, height: 1920, label: "Facebook Reel" },
    { platform: "story", format: "9:16", width: 1080, height: 1920, label: "Story" },
    { platform: "square", format: "1:1", width: 1200, height: 1200, label: "Square Feed" },
    { platform: "thumbnail", format: "thumbnail", width: 1280, height: 720, label: "Thumbnail" },
  ];
  const created = await Promise.all(
    outputs.map(async (output) => {
      const assetId = id("promo");
      const filename = `${release.slug}-${String(output.platform).replace("_", "-")}-${output.format.replace(":", "x")}.svg`;
      await fs.writeFile(path.join(generatedDir, filename), promoSvg(artist.name, release, output));
      return {
        id: assetId,
        releaseId,
        platform: output.platform,
        format: output.format,
        width: output.width,
        height: output.height,
        title: `${release.title} ${output.label}`,
        url: `/generated/${filename}`,
        status: "completed" as const,
        createdAt: now(),
      };
    }),
  );
  data.promoAssets = data.promoAssets.filter((asset) => asset.releaseId !== releaseId);
  data.promoAssets.push(...created);
  release.updatedAt = now();
  data.analyticsEvents.push({
    id: id("event"),
    releaseId,
    type: "promo_generated",
    label: "Promo campaign generated",
    metadata: { assets: created.length },
    createdAt: now(),
  });
  await ensureSocialPosts(data, releaseId);
  await writeData(data);
  return created;
}

export async function generateCaptions(releaseId: string, mode: CaptionMode) {
  const data = await readData();
  const release = data.releases.find((item) => item.id === releaseId);
  if (!release) throw new Error("Release not found");
  const platforms: SocialPlatform[] = ["instagram", "tiktok", "facebook", "youtube"];
  const created: CaptionSet[] = platforms.map((platform) => ({
    id: id("cap"),
    releaseId,
    approved: true,
    createdAt: now(),
    ...generateCaptionSet(release, platform, mode),
  }));
  data.captionSets = data.captionSets.filter((set) => set.releaseId !== releaseId);
  data.captionSets.push(...created);
  await ensureSocialPosts(data, releaseId, created);
  for (const set of created) {
    data.analyticsEvents.push({
      id: id("event"),
      releaseId,
      type: "social_draft_created",
      label: `${set.platform} caption generated`,
      metadata: { mode },
      createdAt: now(),
    });
  }
  await writeData(data);
  return created;
}

export async function updateSocialPost(releaseId: string, platform: SocialPlatform, input: Partial<SocialPost>) {
  const data = await readData();
  await ensureSocialPosts(data, releaseId);
  const post = data.socialPosts.find((item) => item.releaseId === releaseId && item.platform === platform);
  if (!post) throw new Error("Social post not found");
  Object.assign(post, input, { updatedAt: now() });
  if (input.status === "scheduled") {
    data.analyticsEvents.push({
      id: id("event"),
      releaseId,
      type: "schedule_created",
      label: `${platform} scheduled`,
      metadata: { scheduledFor: input.scheduledFor || "" },
      createdAt: now(),
    });
  }
  if (input.status === "posted") {
    data.analyticsEvents.push({
      id: id("event"),
      releaseId,
      type: "social_posted",
      label: `${platform} posted`,
      createdAt: now(),
    });
  }
  await writeData(data);
  return post;
}

export async function recordEvent(event: Omit<AnalyticsEvent, "id" | "createdAt">) {
  const data = await readData();
  data.analyticsEvents.push({ ...event, id: id("event"), createdAt: now() });
  await writeData(data);
}

export async function getReleaseBundle(slugOrId: string) {
  const data = await readData();
  const release = data.releases.find((item) => item.slug === slugOrId || item.id === slugOrId);
  if (!release) return null;
  const artist = data.artists.find((item) => item.id === release.artistId) || data.artists[0];
  const mediaAssets = data.mediaAssets.filter((item) => item.releaseId === release.id);
  const promoAssets = data.promoAssets.filter((item) => item.releaseId === release.id);
  const captionSets = data.captionSets.filter((item) => item.releaseId === release.id);
  const socialPosts = data.socialPosts.filter((item) => item.releaseId === release.id);
  const events = data.analyticsEvents.filter((item) => item.releaseId === release.id);
  const readiness = calculateReadiness(release, mediaAssets, promoAssets, captionSets, socialPosts);
  const recommendation = campaignRecommendation(events, socialPosts);
  const sourceTrack = release.sourceAudioTrackId ? data.audioTracks.find((track) => track.id === release.sourceAudioTrackId) : undefined;
  const sourceAudio = sourceTrack ? data.audioAssets.find((asset) => asset.id === sourceTrack.audioAssetId) : undefined;
  return { data, artist, release, mediaAssets, promoAssets, captionSets, socialPosts, events, readiness, recommendation, sourceTrack, sourceAudio };
}

export async function getPublicVinylItems(): Promise<PublicVinylItem[]> {
  const data = await readData();
  const artist = data.artists[0];
  const publicPlacements = data.websitePlacements
    .filter((placement) => placement.visibility === "public" && placement.section !== "hidden")
    .sort((a, b) => (a.position ?? 999) - (b.position ?? 999) || b.updatedAt.localeCompare(a.updatedAt));

  const items: PublicVinylItem[] = [];
  for (const placement of publicPlacements) {
    if (placement.sourceType === "audio_track") {
      const track = data.audioTracks.find((item) => item.id === placement.sourceId);
      if (!track || !track.titleConfirmed || looksLikeTemporaryTitle(track.publicTitle || placement.displayTitle)) continue;
      const audio = data.audioAssets.find((asset) => asset.id === track.audioAssetId);
      if (!audio) continue;
      items.push({
        id: placement.id,
        sourceType: "audio_track",
        sourceId: track.id,
        title: placement.displayTitle,
        artistName: artist.name,
        audioUrl: audio.url,
        coverUrl: placement.coverAssetId ? resolveCoverUrl(data, placement.coverAssetId) : undefined,
        ctaText: placement.ctaText,
        status: placement.ctaText === "Pre-save" ? "pre_save" : "listen_now",
        placement: publicPlacementSection(placement.section),
        position: placement.position,
        glowColor: placement.glowColor,
      });
    }
    if (placement.sourceType === "release") {
      const release = data.releases.find((item) => item.id === placement.sourceId);
      if (!release || release.status !== "published" || looksLikeTemporaryTitle(release.title)) continue;
      const audio = resolveReleaseAudio(data, release);
      if (!audio) continue;
      items.push({
        id: placement.id,
        sourceType: "release",
        sourceId: release.id,
        title: placement.displayTitle || release.title,
        artistName: artist.name,
        audioUrl: audio.url,
        coverUrl: placement.coverAssetId ? resolveCoverUrl(data, placement.coverAssetId) : resolveReleaseCover(data, release)?.url,
        releaseUrl: `/releases/${release.slug}`,
        smartlinkUrl: release.smartlinkUrl,
        ctaText: placement.ctaText,
        status: release.status === "published" ? "out_now" : "pre_save",
        placement: publicPlacementSection(placement.section),
        position: placement.position,
        glowColor: placement.glowColor,
      });
    }
  }
  return items;
}

function resolveReleaseAudio(data: AppData, release: Release) {
  const track = release.sourceAudioTrackId ? data.audioTracks.find((item) => item.id === release.sourceAudioTrackId) : undefined;
  const audioAsset = track ? data.audioAssets.find((asset) => asset.id === track.audioAssetId) : undefined;
  if (audioAsset) return { url: audioAsset.url, id: audioAsset.id };
  const legacy = data.mediaAssets.find((asset) => asset.id === release.audioAssetId || (asset.releaseId === release.id && asset.kind === "audio"));
  return legacy ? { url: legacy.url, id: legacy.id } : undefined;
}

function resolveReleaseCover(data: AppData, release: Release) {
  return data.mediaAssets.find((asset) => asset.id === release.coverAssetId || (asset.releaseId === release.id && asset.kind === "cover"));
}

function resolveCoverUrl(data: AppData, coverAssetId: string) {
  return data.mediaAssets.find((asset) => asset.id === coverAssetId)?.url;
}

function publicPlacementSection(section: WebsitePlacementSection): PublicVinylItem["placement"] {
  return section === "hidden" ? "player_only" : section;
}

async function ensureSocialPosts(data: AppData, releaseId: string, captionSets = data.captionSets.filter((set) => set.releaseId === releaseId)) {
  const platforms: SocialPlatform[] = ["instagram", "tiktok", "facebook", "youtube"];
  const promos = data.promoAssets.filter((asset) => asset.releaseId === releaseId);
  for (const platform of platforms) {
    if (!data.socialPosts.some((post) => post.releaseId === releaseId && post.platform === platform)) {
      const caption = captionSets.find((set) => set.platform === platform);
      const promo = promos.find((asset) => asset.platform === platform) || promos.find((asset) => asset.format === "9:16") || promos[0];
      data.socialPosts.push({
        id: id("social"),
        releaseId,
        platform,
        status: caption ? "ready" : "needs_connection",
        captionSetId: caption?.id,
        promoAssetId: promo?.id,
        updatedAt: now(),
      });
      data.analyticsEvents.push({
        id: id("event"),
        releaseId,
        type: "social_draft_created",
        label: `${platform} social draft created`,
        createdAt: now(),
      });
    }
  }
}

function uniqueSlug(base: string, releases: Release[]) {
  let candidate = base;
  let index = 2;
  while (releases.some((release) => release.slug === candidate)) {
    candidate = `${base}-${index}`;
    index += 1;
  }
  return candidate;
}

function validateUpload(file: File, kind: "audio" | "cover") {
  const name = file.name.toLowerCase();
  const audioOk = kind === "audio" && (file.type.includes("audio") || /\.(mp3|wav)$/.test(name));
  const coverOk = kind === "cover" && (file.type.includes("image") || /\.(png|jpe?g|webp)$/.test(name));
  if (!audioOk && !coverOk) {
    throw new Error(kind === "audio" ? "Use an MP3 or WAV audio file." : "Use a PNG, JPG, or WEBP cover image.");
  }
}

function titleFromFilename(filename: string) {
  const stem = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  if (!stem) return "";
  const withoutArtist = stem.includes(" - ") ? stem.split(" - ").slice(1).join(" - ") : stem;
  return withoutArtist.replace(/\b\w/g, (char) => char.toUpperCase()).slice(0, 80);
}

function promoSvg(artist: string, release: Release, output: Pick<PromoAsset, "platform" | "format" | "width" | "height"> & { label: string }) {
  const size = [output.width, output.height];
  const subtitle = `${release.genre || "electronic"} / ${release.mood || "night drive"}`;
  const titleSize = output.format === "thumbnail" ? 78 : 96;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size[0]}" height="${size[1]}" viewBox="0 0 ${size[0]} ${size[1]}"><defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#050308"/><stop offset=".55" stop-color="#160d24"/><stop offset="1" stop-color="#331138"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="70"/></filter></defs><rect width="100%" height="100%" fill="url(#bg)"/><circle cx="${size[0] * 0.22}" cy="${size[1] * 0.16}" r="${size[0] * 0.22}" fill="#5E43A1" opacity=".35" filter="url(#blur)"/><circle cx="${size[0] * 0.82}" cy="${size[1] * 0.82}" r="${size[0] * 0.25}" fill="#A7266E" opacity=".28" filter="url(#blur)"/><rect x="72" y="72" width="${size[0] - 144}" height="${size[1] - 144}" rx="42" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" stroke-width="3"/><path d="M120 ${size[1] * 0.68} C 330 ${size[1] * 0.56}, 510 ${size[1] * 0.78}, 760 ${size[1] * 0.62} S 980 ${size[1] * 0.42}, ${size[0] - 100} ${size[1] * 0.52}" fill="none" stroke="#B286FD" stroke-width="14" opacity=".55"/><text x="96" y="${size[1] * 0.14}" fill="#B286FD" font-family="Arial, sans-serif" font-size="34" font-weight="700">${escapeXml(output.label)}</text><text x="96" y="${size[1] * 0.22}" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="54" font-weight="700">${escapeXml(artist)}</text><text x="96" y="${size[1] * 0.50}" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="${titleSize}" font-weight="800">${escapeXml(release.title)}</text><text x="100" y="${size[1] * 0.57}" fill="#A39BB0" font-family="Arial, sans-serif" font-size="34">${escapeXml(subtitle)}</text><text x="96" y="${size[1] - 140}" fill="#B286FD" font-family="Arial, sans-serif" font-size="38" font-weight="700">Manual fallback ready</text></svg>`;
}

function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char] || char);
}
