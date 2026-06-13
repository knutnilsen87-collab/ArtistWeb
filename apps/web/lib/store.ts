import { promises as fs } from "node:fs";
import path from "node:path";
import {
  type AnalyticsEvent,
  type AppData,
  type CaptionMode,
  type CaptionSet,
  calculateReadiness,
  campaignRecommendation,
  generateCaptionSet,
  slugify,
  type MediaAsset,
  type PromoAsset,
  type Release,
  type SocialPlatform,
  type SocialPost,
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
  return JSON.parse(raw) as AppData;
}

export async function writeData(data: AppData) {
  await ensureFiles();
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2));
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
  const title = input.title?.trim() || "Untitled Release";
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
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  data.releases.unshift(release);
  await writeData(data);
  return release;
}

export async function updateRelease(idValue: string, input: Partial<Release>) {
  const data = await readData();
  const release = data.releases.find((item) => item.id === idValue);
  if (!release) throw new Error("Release not found");
  Object.assign(release, {
    title: input.title ?? release.title,
    releaseDate: input.releaseDate ?? release.releaseDate,
    description: input.description ?? release.description,
    genre: input.genre ?? release.genre,
    mood: input.mood ?? release.mood,
    updatedAt: now(),
  });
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
  await writeData(data);
  return release;
}

export async function saveUpload(releaseId: string, file: File, kind: "audio" | "cover") {
  const data = await readData();
  const release = data.releases.find((item) => item.id === releaseId);
  if (!release) throw new Error("Release not found");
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
  if (kind === "audio") release.audioAssetId = asset.id;
  if (kind === "cover") release.coverAssetId = asset.id;
  release.updatedAt = now();
  await writeData(data);
  return asset;
}

export async function generatePromoAssets(releaseId: string) {
  const data = await readData();
  const release = data.releases.find((item) => item.id === releaseId);
  const artist = data.artists[0];
  if (!release) throw new Error("Release not found");
  const formats: PromoAsset["format"][] = ["9:16", "1:1", "story"];
  const created = await Promise.all(
    formats.map(async (format) => {
      const assetId = id("promo");
      const filename = `${release.slug}-${format.replace(":", "x")}.svg`;
      await fs.writeFile(path.join(generatedDir, filename), promoSvg(artist.name, release, format));
      return {
        id: assetId,
        releaseId,
        format,
        title: `${release.title} ${format} promo`,
        url: `/generated/${filename}`,
        status: "completed" as const,
        createdAt: now(),
      };
    }),
  );
  data.promoAssets = data.promoAssets.filter((asset) => asset.releaseId !== releaseId);
  data.promoAssets.push(...created);
  release.updatedAt = now();
  await writeData(data);
  return created;
}

export async function generateCaptions(releaseId: string, mode: CaptionMode) {
  const data = await readData();
  const release = data.releases.find((item) => item.id === releaseId);
  if (!release) throw new Error("Release not found");
  const platforms: SocialPlatform[] = ["instagram", "tiktok", "youtube"];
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
  await writeData(data);
  return created;
}

export async function updateSocialPost(releaseId: string, platform: SocialPlatform, input: Partial<SocialPost>) {
  const data = await readData();
  await ensureSocialPosts(data, releaseId);
  const post = data.socialPosts.find((item) => item.releaseId === releaseId && item.platform === platform);
  if (!post) throw new Error("Social post not found");
  Object.assign(post, input, { updatedAt: now() });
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
  return { data, artist, release, mediaAssets, promoAssets, captionSets, socialPosts, events, readiness, recommendation };
}

async function ensureSocialPosts(data: AppData, releaseId: string, captionSets = data.captionSets.filter((set) => set.releaseId === releaseId)) {
  const platforms: SocialPlatform[] = ["instagram", "tiktok", "youtube"];
  const promos = data.promoAssets.filter((asset) => asset.releaseId === releaseId);
  for (const platform of platforms) {
    if (!data.socialPosts.some((post) => post.releaseId === releaseId && post.platform === platform)) {
      data.socialPosts.push({
        id: id("social"),
        releaseId,
        platform,
        status: "ready",
        captionSetId: captionSets.find((set) => set.platform === platform)?.id,
        promoAssetId: promos[0]?.id,
        updatedAt: now(),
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

function promoSvg(artist: string, release: Release, format: PromoAsset["format"]) {
  const size = format === "1:1" ? [1200, 1200] : [1080, 1920];
  const subtitle = `${release.genre || "electronic"} / ${release.mood || "night drive"}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size[0]}" height="${size[1]}" viewBox="0 0 ${size[0]} ${size[1]}"><defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#09110f"/><stop offset=".55" stop-color="#18221f"/><stop offset="1" stop-color="#34213f"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#bg)"/><rect x="72" y="72" width="${size[0] - 144}" height="${size[1] - 144}" rx="42" fill="none" stroke="#4ee6b8" stroke-width="6" opacity=".7"/><circle cx="${size[0] * 0.72}" cy="${size[1] * 0.24}" r="${size[0] * 0.18}" fill="#f7cf5d" opacity=".22"/><path d="M120 ${size[1] * 0.68} C 330 ${size[1] * 0.56}, 510 ${size[1] * 0.78}, 760 ${size[1] * 0.62} S 980 ${size[1] * 0.42}, ${size[0] - 100} ${size[1] * 0.52}" fill="none" stroke="#4ee6b8" stroke-width="16" opacity=".65"/><text x="96" y="${size[1] * 0.18}" fill="#f8faf4" font-family="Arial, sans-serif" font-size="54" font-weight="700">${escapeXml(artist)}</text><text x="96" y="${size[1] * 0.48}" fill="#f8faf4" font-family="Arial, sans-serif" font-size="96" font-weight="800">${escapeXml(release.title)}</text><text x="100" y="${size[1] * 0.55}" fill="#b9c9c1" font-family="Arial, sans-serif" font-size="34">${escapeXml(subtitle)}</text><text x="96" y="${size[1] - 140}" fill="#f7cf5d" font-family="Arial, sans-serif" font-size="38" font-weight="700">Listen now</text></svg>`;
}

function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char] || char);
}
