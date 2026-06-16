import assert from "node:assert/strict";
import {
  calculateReadiness,
  campaignRecommendation,
  generateCaptionSet,
  looksLikeTemporaryTitle,
  type AnalyticsEvent,
  type AudioTrack,
  type MediaAsset,
  type PromoAsset,
  type PublicVinylItem,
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
  smartlinkUrl: "/s/signal-bloom",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const media: MediaAsset[] = [
  { id: "cover", releaseId: release.id, kind: "cover", filename: "cover.png", url: "/cover.png", mimeType: "image/png", size: 1, createdAt: release.createdAt },
  { id: "audio", releaseId: release.id, kind: "audio", filename: "audio.mp3", url: "/audio.mp3", mimeType: "audio/mpeg", size: 1, createdAt: release.createdAt },
];

const promos: PromoAsset[] = [
  ["instagram", "9:16", 1080, 1920],
  ["tiktok", "9:16", 1080, 1920],
  ["youtube", "9:16", 1080, 1920],
  ["facebook", "9:16", 1080, 1920],
  ["story", "9:16", 1080, 1920],
  ["square", "1:1", 1200, 1200],
  ["thumbnail", "thumbnail", 1280, 720],
].map(([platform, format, width, height]) => ({
  id: `promo_${format}`,
  releaseId: release.id,
  platform: platform as PromoAsset["platform"],
  format: format as PromoAsset["format"],
  width: width as number,
  height: height as number,
  title: `${format} promo`,
  url: "/promo.svg",
  status: "completed",
  createdAt: release.createdAt,
}));

const captions = ["instagram", "tiktok", "facebook", "youtube"].map((platform) => ({
  id: `cap_${platform}`,
  releaseId: release.id,
  approved: true,
  createdAt: release.createdAt,
  ...generateCaptionSet(release, platform as "instagram" | "tiktok" | "facebook" | "youtube", "balanced"),
}));

const posts: SocialPost[] = ["instagram", "tiktok", "facebook", "youtube"].map((platform) => ({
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

assert.equal(looksLikeTemporaryTitle("Ux Flow Audio 1781467878838"), true);
assert.equal(looksLikeTemporaryTitle("Final Wizard Signal"), false);

const track: AudioTrack = {
  id: "track_test",
  artistId: release.artistId,
  audioAssetId: "aud_test",
  suggestedTitle: "Codex Test Audio 123456",
  titleConfirmed: false,
  versionType: "master",
  status: "metadata_needed",
  createdAt: release.createdAt,
  updatedAt: release.createdAt,
};
assert.equal(track.status, "metadata_needed");

const vinyl: PublicVinylItem = {
  id: "place_test",
  sourceType: "audio_track",
  sourceId: track.id,
  title: "Final Signal",
  artistName: "Echo Groove",
  audioUrl: "/uploads/final-signal.wav",
  ctaText: "Listen Now",
  status: "listen_now",
  placement: "latest_tracks",
};
assert.equal(vinyl.sourceType, "audio_track");

console.log("Domain tests passed");
