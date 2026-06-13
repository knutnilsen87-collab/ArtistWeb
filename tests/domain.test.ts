import assert from "node:assert/strict";
import {
  calculateReadiness,
  campaignRecommendation,
  generateCaptionSet,
  type AnalyticsEvent,
  type MediaAsset,
  type PromoAsset,
  type Release,
  type SocialPost,
} from "@aww/domain";

const release: Release = {
  id: "rel_test",
  artistId: "artist_echo",
  title: "Signal Bloom",
  slug: "signal-bloom",
  status: "draft",
  releaseDate: "2026-06-13",
  description: "A focused electronic release.",
  genre: "electronic",
  mood: "night drive",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const media: MediaAsset[] = [
  { id: "cover", releaseId: release.id, kind: "cover", filename: "cover.png", url: "/cover.png", mimeType: "image/png", size: 1, createdAt: release.createdAt },
  { id: "audio", releaseId: release.id, kind: "audio", filename: "audio.mp3", url: "/audio.mp3", mimeType: "audio/mpeg", size: 1, createdAt: release.createdAt },
];

const promos: PromoAsset[] = ["9:16", "1:1", "story"].map((format) => ({
  id: `promo_${format}`,
  releaseId: release.id,
  format: format as PromoAsset["format"],
  title: `${format} promo`,
  url: "/promo.svg",
  status: "completed",
  createdAt: release.createdAt,
}));

const captions = ["instagram", "tiktok", "youtube"].map((platform) => ({
  id: `cap_${platform}`,
  releaseId: release.id,
  approved: true,
  createdAt: release.createdAt,
  ...generateCaptionSet(release, platform as "instagram" | "tiktok" | "youtube", "balanced"),
}));

const posts: SocialPost[] = ["instagram", "tiktok", "youtube"].map((platform) => ({
  id: `post_${platform}`,
  releaseId: release.id,
  platform: platform as SocialPost["platform"],
  status: "ready",
  updatedAt: release.createdAt,
}));

const readiness = calculateReadiness(release, media, promos, captions, posts);
assert.equal(readiness.score, 100);
assert.equal(readiness.nextAction, "Review and launch the campaign.");

const caption = generateCaptionSet(release, "tiktok", "aggressive");
assert.equal(caption.platform, "tiktok");
assert.ok(caption.hashtags.includes("MusicTok"));
assert.ok(caption.explanation.includes("aggressive"));

const events: AnalyticsEvent[] = [
  { id: "e1", releaseId: release.id, type: "audio_play", label: "play", createdAt: release.createdAt },
  { id: "e2", releaseId: release.id, type: "audio_play", label: "play", createdAt: release.createdAt },
  { id: "e3", releaseId: release.id, type: "audio_play", label: "play", createdAt: release.createdAt },
  { id: "e4", releaseId: release.id, type: "audio_play", label: "play", createdAt: release.createdAt },
  { id: "e5", releaseId: release.id, type: "audio_play", label: "play", createdAt: release.createdAt },
];
assert.match(campaignRecommendation(events, [{ ...posts[0], status: "posted" }]), /Audio preview/);

console.log("Domain tests passed");
