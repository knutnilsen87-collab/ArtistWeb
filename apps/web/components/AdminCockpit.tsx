"use client";

import {
  calculateReadiness,
  campaignRecommendation,
  type AppData,
  type AudioAsset,
  type AudioTrack,
  type CaptionMode,
  type MediaAsset,
  type PromoAsset,
  type Release,
  type ReadinessItem,
  type SocialPlatform,
  type SocialPost,
  type WebsitePlacement,
} from "@aww/domain";
import { type CSSProperties, useId, useMemo, useState, useTransition } from "react";
import { AudioPlayer } from "./AudioPlayer";

type Props = {
  initialData: AppData;
  activeReleaseId?: string;
};

type ScoreStyle = CSSProperties & { "--score": number };
type UploadKind = "audio" | "cover";
type View = "Overview" | "Audio" | "Artwork" | "Website" | "Promo" | "Schedule" | "Analytics" | "Media Library";
type NextAction = { label: string; target: View; runPromo?: boolean; runCaptions?: boolean; publish?: boolean; focusTitle?: boolean };
type IconName =
  | "analytics"
  | "calendar"
  | "captions"
  | "check"
  | "copy"
  | "disc"
  | "download"
  | "help"
  | "image"
  | "lightbulb"
  | "library"
  | "lightning"
  | "logout"
  | "plus"
  | "preview"
  | "publish"
  | "schedule"
  | "settings"
  | "upload";

const views: View[] = ["Overview", "Audio", "Artwork", "Website", "Promo", "Schedule", "Analytics", "Media Library"];
const modes: CaptionMode[] = ["safe", "balanced", "aggressive"];
const platforms: Array<{ id: SocialPlatform; label: string }> = [
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "facebook", label: "Facebook" },
  { id: "youtube", label: "YouTube Shorts" },
];

export function AdminCockpit({ initialData, activeReleaseId }: Props) {
  const [data, setData] = useState(initialData);
  const [selectedId, setSelectedId] = useState(activeReleaseId || initialData.releases[0]?.id);
  const [activeView, setActiveView] = useState<View>("Overview");
  const [message, setMessage] = useState("Autosave ready");
  const [powerMode, setPowerMode] = useState(false);
  const [campaignState, setCampaignState] = useState<"idle" | "working" | "ready" | "error">("idle");
  const [uploadState, setUploadState] = useState<Record<UploadKind, string>>({ audio: "Ready", cover: "Ready" });
  const [isPending, startTransition] = useTransition();

  const release = data.releases.find((item) => item.id === selectedId) || data.releases[0];
  const artist = data.artists[0];
  const bundle = useMemo(() => {
    if (!release) return null;
    return {
      media: data.mediaAssets.filter((item) => item.releaseId === release.id),
      promos: data.promoAssets.filter((item) => item.releaseId === release.id),
      captions: data.captionSets.filter((item) => item.releaseId === release.id),
      social: data.socialPosts.filter((item) => item.releaseId === release.id),
      events: data.analyticsEvents.filter((item) => item.releaseId === release.id),
    };
  }, [data, release]);

  async function refresh(nextMessage = "Updated") {
    const res = await fetch("/api/releases", { cache: "no-store" });
    const json = (await res.json()) as AppData;
    setData(json);
    setMessage(nextMessage);
  }

  function run(action: () => Promise<void>) {
    startTransition(async () => {
      try {
        await action();
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "Something needs attention. Try the action again.");
      }
    });
  }

  async function createDraft() {
    const res = await fetch("/api/releases", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "Untitled Release", genre: "Deep House", mood: "premium night drive" }),
    });
    const created = (await res.json()) as Release;
    await refresh("Draft created");
    setSelectedId(created.id);
    setActiveView("Audio");
  }

  if (!release || !bundle) {
    return (
      <main className="admin-shell main">
        <div className="ambient-bg" aria-hidden="true">
          <span />
          <span />
        </div>
        <section className="panel glass-panel stack">
          <p className="eyebrow">Empty cockpit</p>
          <h1>Your next release starts here.</h1>
          <button className="button" onClick={() => run(createDraft)}>
            <Icon name="plus" />
            Drop your song
          </button>
        </section>
      </main>
    );
  }

  const cover = bundle.media.find((asset) => asset.kind === "cover");
  const legacyAudio = bundle.media.find((asset) => asset.kind === "audio");
  const releaseTrack = release.sourceAudioTrackId ? data.audioTracks.find((track) => track.id === release.sourceAudioTrackId) : undefined;
  const releaseAudioAsset = releaseTrack ? data.audioAssets.find((asset) => asset.id === releaseTrack.audioAssetId) : undefined;
  const audio: MediaAsset | undefined =
    legacyAudio ||
    (releaseAudioAsset
      ? {
          id: releaseAudioAsset.id,
          releaseId: release.id,
          kind: "audio",
          filename: releaseAudioAsset.filename,
          url: releaseAudioAsset.url,
          mimeType: releaseAudioAsset.mimeType,
          size: releaseAudioAsset.sizeBytes,
          createdAt: releaseAudioAsset.uploadedAt,
        }
      : undefined);
  const audioTracks = [...data.audioTracks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const audioAssets = data.audioAssets;
  const websitePlacements = data.websitePlacements;
  const readiness = calculateReadiness(release, bundle.media, bundle.promos, bundle.captions, bundle.social);
  const published = release.status === "published";
  const titleNeedsConfirmation = looksLikeTemporaryTitle(release.title);
  const requiredDetailsReady = Boolean(release.title && !titleNeedsConfirmation && release.releaseDate && release.genre && release.mood && artist.name);
  const recommendation = campaignRecommendation(bundle.events, bundle.social);
  const smartlinkClicks = bundle.events.filter((event) => event.type === "smartlink_click").length;
  const audioPlays = bundle.events.filter((event) => event.type === "audio_play").length;
  const posted = bundle.social.filter((post) => post.status === "posted").length;
  const scheduled = bundle.social.filter((post) => post.status === "scheduled").length;
  const nextAction = getNextAction(release, artist.name, audio, cover, bundle.promos, bundle.captions, bundle.social, published);
  const statusCopy = getOverviewStatus(release, artist.name, audio, cover, bundle.promos, bundle.captions, bundle.social, readiness.score, published);
  const sidebarStatus = isPending ? "Working..." : getSidebarStatus(audio, cover, bundle.promos, bundle.captions, bundle.social, readiness.score, message);

  async function saveRelease(formData: FormData) {
    await fetch(`/api/releases/${release.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    });
    await refresh("Autosaved");
  }

  async function uploadAsset(kind: UploadKind, file?: File) {
    if (!file) return;
    setUploadState((state) => ({ ...state, [kind]: "Uploading..." }));
    const form = new FormData();
    form.set("kind", kind);
    form.set("file", file);
    const res = await fetch(`/api/releases/${release.id}/upload`, { method: "POST", body: form });
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setUploadState((state) => ({ ...state, [kind]: body.error || "Upload failed. Try another file." }));
      throw new Error(body.error || "Upload failed. Try another file.");
    }
    setUploadState((state) => ({ ...state, [kind]: "Ready" }));
    await refresh(kind === "audio" ? "Audio uploaded" : "Cover uploaded");
  }

  async function uploadLibraryAudio(file?: File) {
    if (!file) return;
    setUploadState((state) => ({ ...state, audio: "Uploading..." }));
    const form = new FormData();
    form.set("file", file);
    const res = await fetch("/api/audio", { method: "POST", body: form });
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setUploadState((state) => ({ ...state, audio: body.error || "Upload failed. Try another audio file." }));
      throw new Error(body.error || "Upload failed. Try another audio file.");
    }
    setUploadState((state) => ({ ...state, audio: "Ready" }));
    await refresh("Audio uploaded to library");
    setActiveView("Audio");
  }

  async function saveAudioTrack(trackId: string, formData: FormData) {
    const body = Object.fromEntries(formData);
    const res = await fetch(`/api/audio/${trackId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(json.error || "Audio metadata update failed.");
    }
    await refresh("Audio metadata saved");
  }

  async function publishAudioTrack(track: AudioTrack, formData?: FormData) {
    const displayTitle = (formData?.get("displayTitle") as string | null) || track.publicTitle || track.suggestedTitle;
    const section = ((formData?.get("section") as string | null) || "latest_tracks") as WebsitePlacement["section"];
    const res = await fetch(`/api/audio/${track.id}/publish`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ publish: true, displayTitle, section, ctaText: "Listen Now" }),
    });
    if (!res.ok) {
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(json.error || "Publishing needs a confirmed title.");
    }
    await refresh("Track published to artist site");
  }

  async function unpublishAudioTrack(trackId: string) {
    await fetch(`/api/audio/${trackId}/publish`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ publish: false }),
    });
    await refresh("Track unpublished from artist site");
  }

  async function createReleaseFromTrack(trackId: string) {
    const res = await fetch(`/api/audio/${trackId}/release`, { method: "POST" });
    if (!res.ok) {
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(json.error || "Confirm the final title before creating a release.");
    }
    const created = (await res.json()) as Release;
    await refresh("Release created from audio");
    setSelectedId(created.id);
    setActiveView("Overview");
  }

  async function addTrackToCurrentRelease(trackId: string) {
    const res = await fetch(`/api/releases/${release.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sourceAudioTrackId: trackId }),
    });
    if (!res.ok) throw new Error("Could not add audio to the current release.");
    await refresh("Audio added to current release");
    setActiveView("Overview");
  }

  async function archiveAudioTrack(trackId: string) {
    await fetch(`/api/audio/${trackId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: "archived" }),
    });
    await refresh("Audio archived");
  }

  async function publish(publishState: boolean) {
    await fetch(`/api/releases/${release.id}/publish`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ publish: publishState }),
    });
    await refresh(publishState ? "Published to website" : "Unpublished");
  }

  async function generatePromo() {
    setCampaignState("working");
    const promo = await fetch(`/api/releases/${release.id}/promo`, { method: "POST" });
    if (!promo.ok) {
      setCampaignState("error");
      throw new Error("Promo generation stopped. Try again.");
    }
    const captions = await fetch(`/api/releases/${release.id}/captions`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode: "balanced" }),
    });
    if (!captions.ok) {
      setCampaignState("error");
      throw new Error("Captions need another try.");
    }
    setCampaignState("ready");
    await refresh("Promo campaign generated");
    setActiveView("Promo");
  }

  async function generateCaptions(mode: CaptionMode) {
    await fetch(`/api/releases/${release.id}/captions`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode }),
    });
    await refresh(`${mode} captions generated`);
  }

  async function copyCaption(platform: SocialPlatform, text: string) {
    await navigator.clipboard.writeText(text);
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ releaseId: release.id, type: "caption_copied", label: `${platform} caption copied` }),
    });
    setMessage(`${platform} caption copied`);
  }

  async function trackDownload(asset: PromoAsset) {
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ releaseId: release.id, type: "asset_downloaded", label: `${asset.title} downloaded` }),
    });
    await refresh("Download tracked");
  }

  async function schedulePost(platform: SocialPlatform) {
    const date = recommendedTime(platform);
    await fetch(`/api/releases/${release.id}/social`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ platform, status: "scheduled", scheduledFor: date }),
    });
    await refresh(`${platform} scheduled`);
  }

  async function markPosted(platform: SocialPlatform) {
    await fetch(`/api/releases/${release.id}/social`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        platform,
        status: "posted",
        externalUrl: `https://example.com/${platform}/${release.slug}`,
        manualMetrics: { views: 0, likes: 0, comments: 0, shares: 0 },
      }),
    });
    await refresh(`${platform} marked as posted`);
  }

  function handleNextAction(action = nextAction) {
    if (action.runPromo) {
      run(generatePromo);
      return;
    }
    if (action.runCaptions) {
      run(() => generateCaptions("balanced"));
      setActiveView("Promo");
      return;
    }
    if (action.publish) {
      run(() => publish(true));
      return;
    }
    setActiveView(action.target);
  }

  return (
    <div className="admin-layout">
      <div className="ambient-bg" aria-hidden="true">
        <span />
        <span />
      </div>
      <aside className="sidebar glass-panel">
        <div className="brand">
          <span className="brand-mark" />
          <span className="truncate">Launch OS</span>
        </div>
        <p className="kicker" style={{ marginTop: 12 }}>
          Artist cockpit for {artist.name}.
        </p>
        <p className="eyebrow sidebar-section-label">Releases</p>
        <div className="release-list">
          {data.releases.map((item) => {
            const isActive = item.id === release.id;
            return (
              <button className={`nav-item ${isActive ? "active" : ""}`} key={item.id} onClick={() => setSelectedId(item.id)}>
                <span className={`release-dot ${isActive ? "release-dot-active" : ""}`} aria-hidden="true" />
                <span className="truncate">{item.title}</span>
              </button>
            );
          })}
        </div>
        <div className="section stack">
          <button className="button" onClick={() => run(createDraft)}>
            <Icon name="plus" />
            New release
          </button>
          <span className="badge sidebar-autosave">
            <span className="status-dot status-dot-success" aria-hidden="true" />
            {sidebarStatus}
          </span>
        </div>
        <div className="sidebar-footer">
          <span className="sidebar-avatar" aria-hidden="true">
            {artist.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
          <div className="sidebar-footer-meta truncate">
            <strong className="truncate">{artist.name}</strong>
            <span className="kicker truncate">Artist</span>
          </div>
          <div className="sidebar-footer-actions">
            <button className="icon-button" type="button" aria-label="Settings">
              <Icon name="settings" />
            </button>
            <button className="icon-button" type="button" aria-label="Help">
              <Icon name="help" />
            </button>
            <button className="icon-button" type="button" aria-label="Log out">
              <Icon name="logout" />
            </button>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Echo Groove Artist Workspace</p>
            <h1 className="truncate">{release.title}</h1>
            <div className="status-line">
              <span className="kicker">{release.status === "published" ? "Published" : "Draft"}</span>
              <span className="kicker">|</span>
              <span className="kicker">Manual fallback active</span>
            </div>
          </div>
          <div className="toolbar">
            <label className="toggle">
              <input type="checkbox" checked={powerMode} onChange={(event) => setPowerMode(event.target.checked)} />
              <Icon name="lightning" />
              Power Mode
            </label>
            <a className="button secondary" href={`/releases/${release.slug}?preview=1`} target="_blank">
              <Icon name="preview" />
              Preview
            </a>
            <button className={published ? "button warning" : "button"} onClick={() => run(() => publish(!published))}>
              <Icon name="publish" />
              {published ? "Unpublish" : "Publish"}
            </button>
          </div>
        </header>

        <nav className="view-tabs" aria-label="Release cockpit sections">
          {views.map((view) => (
            <button className={`nav-item ${activeView === view ? "active" : ""}`} key={view} onClick={() => setActiveView(view)}>
              <Icon name={iconForView(view)} />
              <span>{view}</span>
            </button>
          ))}
        </nav>

        <section className="dashboard-grid">
          {activeView === "Overview" ? (
            <div className="overview-grid">
              <div className="overview-main">
                {titleNeedsConfirmation ? <TitleConfirmationCard release={release} onSave={(formData) => run(() => saveRelease(formData))} /> : null}
                <div className="overview-top-row">
                  <div className="panel glass-panel stack">
                    <p className="eyebrow">One-sentence status</p>
                    <h2 className="status-headline">
                      <span className="status-pulse-dot" aria-hidden="true" />
                      {statusCopy.heading}
                    </h2>
                    <p>{statusCopy.body}</p>
                    <button className="button button-cta" onClick={() => handleNextAction()} disabled={campaignState === "working"}>
                      <Icon name="lightning" />
                      {nextAction.label}
                    </button>
                  </div>
                  <ReadinessPanel readiness={readiness} />
                  <ReleaseChecklistCard items={readiness.items} />
                </div>
                <ReleaseMediaPanel
                  audio={audio}
                  cover={cover}
                  release={release}
                  onReplaceAudio={() => setActiveView("Audio")}
                  onReplaceCover={() => setActiveView("Artwork")}
                />
                <ReleaseForm release={release} onSave={(formData) => run(() => saveRelease(formData))} powerMode={powerMode} artistName={artist.name} />
              </div>
              <aside className="overview-side">
                <NextBestActionPanel
                  audio={audio}
                  cover={cover}
                  nextAction={nextAction}
                  onAction={() => handleNextAction()}
                  busy={campaignState === "working"}
                />
                <QuickTipCard audio={audio} cover={cover} onNavigate={setActiveView} />
              </aside>
            </div>
          ) : null}

          {activeView === "Audio" ? (
            <AudioLibraryView
              tracks={audioTracks}
              assets={audioAssets}
              placements={websitePlacements}
              state={uploadState.audio}
              onUpload={(file) => run(() => uploadLibraryAudio(file))}
              onSave={(trackId, formData) => run(() => saveAudioTrack(trackId, formData))}
              onPublish={(track, formData) => run(() => publishAudioTrack(track, formData))}
              onUnpublish={(trackId) => run(() => unpublishAudioTrack(trackId))}
              onAddToRelease={(trackId) => run(() => addTrackToCurrentRelease(trackId))}
              onArchive={(trackId) => run(() => archiveAudioTrack(trackId))}
              onCreateRelease={(trackId) => run(() => createReleaseFromTrack(trackId))}
            />
          ) : null}

          {activeView === "Artwork" ? (
            <UploadView
              title="Artwork"
              help="Drag a PNG, JPG, or WEBP cover here. The preview updates as soon as the cover is attached."
              kind="cover"
              current={cover}
              otherAsset={audio}
              nextAction={getUploadNextAction("cover", release, artist.name, audio, cover, bundle.promos, bundle.captions, bundle.social)}
              onNextAction={handleNextAction}
              state={uploadState.cover}
              preview={cover?.url}
              onUpload={(file) => run(() => uploadAsset("cover", file))}
            />
          ) : null}

          {activeView === "Website" ? (
            <WebsiteView release={release} readiness={readiness} />
          ) : null}

          {activeView === "Promo" ? (
            <PromoView
              releaseId={release.id}
              promos={bundle.promos}
              captions={bundle.captions}
              social={bundle.social}
              campaignState={campaignState}
              onGenerate={() => run(generatePromo)}
              onGenerateCaptions={(mode) => run(() => generateCaptions(mode))}
              onCopy={copyCaption}
              onDownload={trackDownload}
            />
          ) : null}

          {activeView === "Schedule" ? (
            <ScheduleView social={bundle.social} captions={bundle.captions} promos={bundle.promos} onSchedule={(platform) => run(() => schedulePost(platform))} onPosted={(platform) => run(() => markPosted(platform))} />
          ) : null}

          {activeView === "Analytics" ? (
            <AnalyticsView events={bundle.events} recommendation={recommendation} posted={posted} scheduled={scheduled} />
          ) : null}

          {activeView === "Media Library" ? (
            <MediaLibrary release={release} media={bundle.media} promos={bundle.promos} captions={bundle.captions} />
          ) : null}
        </section>
      </main>
    </div>
  );
}

function AudioLibraryView({
  tracks,
  assets,
  placements,
  state,
  onUpload,
  onSave,
  onPublish,
  onUnpublish,
  onAddToRelease,
  onArchive,
  onCreateRelease,
}: {
  tracks: AudioTrack[];
  assets: AudioAsset[];
  placements: WebsitePlacement[];
  state: string;
  onUpload: (file?: File) => void;
  onSave: (trackId: string, formData: FormData) => void;
  onPublish: (track: AudioTrack, formData: FormData) => void;
  onUnpublish: (trackId: string) => void;
  onAddToRelease: (trackId: string) => void;
  onArchive: (trackId: string) => void;
  onCreateRelease: (trackId: string) => void;
}) {
  const recentlyUploaded = tracks.slice(0, 3);
  const published = tracks.filter((track) => track.status === "published_to_site");
  const used = tracks.filter((track) => track.status === "used_in_release");
  const archived = tracks.filter((track) => track.status === "archived");

  return (
    <>
      <div className="panel glass-panel stack wide-2">
        <div className="split">
          <div>
            <p className="eyebrow">Audio Library</p>
            <h2>Upload audio without creating a release.</h2>
          </div>
          <span className="chip green">{tracks.length} tracks</span>
        </div>
        <p>Your audio is stored as a reusable source asset first. Publish it to the artist site or create a full release campaign when you are ready.</p>
        <AudioLibraryUpload state={state} onUpload={onUpload} />
      </div>

      <div className="panel glass-panel stack">
        <p className="eyebrow">Library sections</p>
        <div className="asset-status">
          <StatusPill label="All Audio" value={tracks.length} ready={tracks.length > 0} />
          <StatusPill label="Recently Uploaded" value={recentlyUploaded.length} ready={recentlyUploaded.length > 0} />
          <StatusPill label="Used in Releases" value={used.length} ready={used.length > 0} />
          <StatusPill label="Published to Site" value={published.length} ready={published.length > 0} />
          <StatusPill label="Archived" value={archived.length} ready={archived.length > 0} />
        </div>
      </div>

      {tracks.length === 0 ? (
        <div className="panel glass-panel stack wide-2">
          <p className="eyebrow">Empty library</p>
          <h2>Your Audio Library is empty.</h2>
          <p>Upload your first track to start building your artist world. It will stay private until you choose what to do next.</p>
        </div>
      ) : null}

      {tracks.map((track) => {
        const asset = assets.find((item) => item.id === track.audioAssetId);
        const placement = placements.find((item) => item.sourceType === "audio_track" && item.sourceId === track.id && item.visibility === "public");
        return (
          <AudioTrackCard
            key={track.id}
            track={track}
            asset={asset}
            placement={placement}
            onSave={(formData) => onSave(track.id, formData)}
            onPublish={(formData) => onPublish(track, formData)}
            onUnpublish={() => onUnpublish(track.id)}
            onAddToRelease={() => onAddToRelease(track.id)}
            onArchive={() => onArchive(track.id)}
            onCreateRelease={() => onCreateRelease(track.id)}
          />
        );
      })}
    </>
  );
}

function AudioLibraryUpload({ state, onUpload }: { state: string; onUpload: (file?: File) => void }) {
  const inputId = useId();
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState("");

  function handleFile(file?: File) {
    if (!file) return;
    const error = validateUploadFile("audio", file);
    if (error) {
      setLocalError(error);
      return;
    }
    setLocalError("");
    onUpload(file);
  }

  return (
    <div
      className={`audio-library-upload dropzone ${dragging ? "dragging" : ""}`}
      onDragEnter={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        event.stopPropagation();
        event.dataTransfer.dropEffect = "copy";
        setDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
        setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragging(false);
        handleFile(event.dataTransfer.files?.[0]);
      }}
    >
      <div>
        <p className="eyebrow">Upload Audio</p>
        <h3>Drop MP3/WAV or choose file</h3>
        <p className="kicker">Audio uploaded here goes to the library only. It will not create a release or publish publicly.</p>
      </div>
      <span className="badge">{state}</span>
      {localError ? <p className="dropzone-error">{localError}</p> : null}
      <input
        id={inputId}
        className="file-input"
        type="file"
        accept=".mp3,.wav,audio/mpeg,audio/wav,audio/x-wav"
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.currentTarget.value = "";
        }}
      />
      <label className="button upload-picker" htmlFor={inputId}>
        <Icon name="upload" />
        Upload audio
      </label>
    </div>
  );
}

function AudioTrackCard({
  track,
  asset,
  placement,
  onSave,
  onPublish,
  onUnpublish,
  onAddToRelease,
  onArchive,
  onCreateRelease,
}: {
  track: AudioTrack;
  asset?: AudioAsset;
  placement?: WebsitePlacement;
  onSave: (formData: FormData) => void;
  onPublish: (formData: FormData) => void;
  onUnpublish: () => void;
  onAddToRelease: () => void;
  onArchive: () => void;
  onCreateRelease: () => void;
}) {
  const titleNeedsConfirmation = !track.titleConfirmed || looksLikeTemporaryTitle(track.publicTitle || track.suggestedTitle);
  const displayTitle = track.publicTitle || track.suggestedTitle;
  const statusCopy = placement ? "Published to artist site" : track.status === "archived" ? "Archived" : titleNeedsConfirmation ? "Metadata needed" : track.status === "used_in_release" ? "Used in release" : "Library only";

  return (
    <div className="card glass-panel audio-track-card wide-2">
      <div className="split">
        <div className="track-title-row">
          <button className="icon-button" type="button" aria-label={`Preview ${displayTitle}`} disabled={!asset?.url}>
            <Icon name="disc" />
          </button>
          <div>
            <p className="eyebrow">{statusCopy}</p>
            <h3>{displayTitle}</h3>
            <p className="kicker">{asset?.filename || "Audio file missing"}</p>
          </div>
        </div>
        <span className={`chip ${placement ? "green" : titleNeedsConfirmation ? "magenta" : "cyan"}`}>{statusCopy}</span>
      </div>

      {asset?.url ? <audio className="audio-player library-audio" controls src={asset.url} /> : null}

      <div className="grid grid-4 audio-meta-grid">
        <span><strong>Version</strong>{track.versionType || "master"}</span>
        <span><strong>Format</strong>{asset?.mimeType || "Unknown"}</span>
        <span><strong>Size</strong>{asset ? formatBytes(asset.sizeBytes) : "Missing"}</span>
        <span><strong>Site</strong>{placement ? placement.section.replace("_", " ") : "Not visible"}</span>
      </div>

      {titleNeedsConfirmation ? (
        <div className="manual-fallback-note">This title looks temporary. Set the final public track title before publishing.</div>
      ) : (
        <div className="manual-fallback-note">This track is in your Audio Library. It is not a full release campaign unless you choose Create release.</div>
      )}

      <form className="audio-track-form" action={onSave}>
        <div className="grid grid-3">
          <div className="field">
            <label>Public title</label>
            <input name="publicTitle" defaultValue={track.publicTitle || ""} placeholder="Final public track title" />
          </div>
          <div className="field">
            <label>Version</label>
            <select name="versionType" defaultValue={track.versionType || "master"}>
              <option value="master">Master</option>
              <option value="radio_edit">Radio Edit</option>
              <option value="extended_mix">Extended Mix</option>
              <option value="club_mix">Club Mix</option>
              <option value="instrumental">Instrumental</option>
              <option value="demo">Demo</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="field">
            <label>Genre</label>
            <input name="genre" defaultValue={track.genre || ""} placeholder="Deep House" />
          </div>
        </div>
        <div className="grid grid-3">
          <div className="field">
            <label>Mood</label>
            <input name="mood" defaultValue={track.mood || ""} placeholder="night drive" />
          </div>
          <div className="field">
            <label>BPM</label>
            <input name="bpm" defaultValue={track.bpm || ""} inputMode="numeric" />
          </div>
          <div className="field">
            <label>Key</label>
            <input name="musicalKey" defaultValue={track.musicalKey || ""} placeholder="A minor" />
          </div>
        </div>
        <div className="field">
          <label>Notes</label>
          <textarea name="notes" defaultValue={track.notes || ""} placeholder="Hook, mix notes, usage ideas." />
        </div>
        <button className="button secondary" type="submit">
          <Icon name="check" />
          Save metadata
        </button>
      </form>

      <form className="audio-publish-form" action={onPublish}>
        <input name="displayTitle" defaultValue={track.publicTitle || ""} placeholder="Display title for artist site" />
        <select name="section" defaultValue={placement?.section || "latest_tracks"}>
          <option value="latest_tracks">Latest Tracks</option>
          <option value="latest_releases">Latest Releases / Vinyl Grid</option>
          <option value="player_only">Player only</option>
          <option value="hidden">Hidden link only</option>
        </select>
        <div className="toolbar">
          {placement ? (
            <button className="button secondary" type="button" onClick={onUnpublish}>
              <Icon name="publish" />
              Unpublish
            </button>
          ) : (
            <button className="button" type="submit">
              <Icon name="publish" />
              Publish to artist site
            </button>
          )}
          <button className="button secondary" type="button" onClick={onCreateRelease}>
            <Icon name="plus" />
            Create release
          </button>
          <button className="button secondary" type="button" onClick={onAddToRelease}>
            <Icon name="library" />
            Add to existing release
          </button>
          <button className="button secondary" type="button" onClick={onArchive}>
            <Icon name="check" />
            Archive
          </button>
        </div>
      </form>
    </div>
  );
}

function StatusPill({ label, value, ready }: { label: string; value: number; ready: boolean }) {
  return (
    <div className="asset-row">
      <span className={`check-dot ${ready ? "done" : ""}`}>{ready ? "ok" : "!"}</span>
      <div>
        <strong>{label}</strong>
        <p className="kicker">{value}</p>
      </div>
    </div>
  );
}

function ReleaseForm({ release, powerMode, artistName, onSave }: { release: Release; powerMode: boolean; artistName: string; onSave: (formData: FormData) => void }) {
  return (
    <form className="panel glass-panel stack release-details-panel" action={onSave}>
      <div className="split">
        <div>
          <p className="eyebrow">Release Details</p>
          <h2>Essentials</h2>
        </div>
        <button className="button" type="submit">
          <Icon name="check" />
          Save
        </button>
      </div>
      <div className="release-details-row">
        <div className="field">
          <label>
            Title
            <Icon name="check" />
          </label>
          <input name="title" defaultValue={release.title} />
        </div>
        <div className="field">
          <label>
            Release Date
            <Icon name="calendar" />
          </label>
          <DatePicker name="releaseDate" defaultValue={release.releaseDate} />
        </div>
        <div className="field">
          <label>Genre</label>
          <input name="genre" defaultValue={release.genre || "Deep House"} />
        </div>
        <div className="field">
          <label>Mood</label>
          <input name="mood" defaultValue={release.mood || "premium club focus"} />
        </div>
        <div className="field">
          <label>Artist</label>
          <input value={artistName} readOnly />
        </div>
      </div>
      <div className="field">
        <label>
          Story (optional)
          <Icon name="check" />
        </label>
        <textarea name="description" defaultValue={release.description} />
      </div>
      {powerMode ? (
        <div className="check-item">
          <Icon name="disc" />
          <div>
            <strong>{release.slug}</strong>
            <p className="kicker">{release.smartlinkUrl || release.id}</p>
          </div>
        </div>
      ) : null}
    </form>
  );
}

function ReadinessPanel({ readiness }: { readiness: { score: number; nextAction: string; items: ReadinessItem[] } }) {
  const remaining = readiness.items.filter((item) => !item.complete).length;
  const progressNote =
    remaining === 0
      ? "Everything required is ready."
      : `You're making great progress. ${remaining} step${remaining === 1 ? "" : "s"} left to launch.`;
  return (
    <div className="panel glass-panel stack">
      <div className="split">
        <div>
          <p className="eyebrow">Release readiness</p>
          <strong className="metric-value">{readiness.score}%</strong>
        </div>
        <div className="score-ring" style={{ "--score": readiness.score } as ScoreStyle}>
          <strong>{readiness.score}</strong>
        </div>
      </div>
      <div className="progress">
        <span style={{ width: `${readiness.score}%` }} />
      </div>
      <p className="kicker">{progressNote}</p>
      <a className="readiness-link" href="#release-checklist">
        View checklist →
      </a>
    </div>
  );
}

function ReleaseChecklistCard({ items }: { items: ReadinessItem[] }) {
  const completed = items.filter((item) => item.complete).length;
  return (
    <div className="panel glass-panel stack" id="release-checklist">
      <p className="eyebrow">Release checklist</p>
      <div className="checklist">
        {items.map((item) => (
          <div className="checklist-row" key={item.key}>
            <span className={`check-dot ${item.complete ? "done" : ""}`} aria-hidden="true">
              {item.complete ? <Icon name="check" /> : null}
            </span>
            <span className={item.complete ? "" : "kicker"}>{item.label}</span>
          </div>
        ))}
      </div>
      <p className="kicker checklist-footer">
        {completed} / {items.length} complete
      </p>
    </div>
  );
}

function NextBestActionPanel({
  audio,
  cover,
  nextAction,
  onAction,
  busy,
}: {
  audio?: MediaAsset;
  cover?: MediaAsset;
  nextAction: NextAction;
  onAction: () => void;
  busy: boolean;
}) {
  const ready = Boolean(audio && cover);
  const headline = !audio ? "Audio needed" : !cover ? "Audio ready!" : "Looking good!";
  const body = !audio
    ? "Upload your master file to attach it to this release and unlock readiness tracking."
    : !cover
      ? "Your master file is attached to this release and will be used for preview, waveform and promo generation."
      : "Audio and cover-art are both attached. Keep moving through the launch checklist.";

  return (
    <div className="panel glass-panel stack next-action-panel">
      <p className="eyebrow">Next best action</p>
      <span className={`next-action-icon ${ready || audio ? "next-action-icon-ready" : ""}`} aria-hidden="true">
        <Icon name="check" />
      </span>
      <h2>{headline}</h2>
      <p>{body}</p>
      {audio ? (
        <div className="next-action-file-row">
          <Icon name="disc" />
          <div className="truncate">
            <strong className="truncate">{audio.filename}</strong>
            <p className="kicker">
              {(audio.mimeType.split("/")[1] || "audio").toUpperCase()} • {formatBytes(audio.size)}
            </p>
          </div>
          <span className="chip green">Ready</span>
        </div>
      ) : null}
      <p className="eyebrow next-action-whats-next">What's next?</p>
      <p className="kicker">
        {!audio ? "Upload audio to get started." : !cover ? "Upload cover-art to complete your release foundation." : "Generate or review your promo campaign next."}
      </p>
      <button className="button button-cta" type="button" onClick={onAction} disabled={busy}>
        <Icon name={!audio || !cover ? "upload" : "lightning"} />
        {nextAction.label}
      </button>
    </div>
  );
}

function QuickTipCard({
  audio,
  cover,
  onNavigate,
}: {
  audio?: MediaAsset;
  cover?: MediaAsset;
  onNavigate: (view: View) => void;
}) {
  const tip = !audio
    ? { text: "MP3 or WAV both work. A clean master makes for a better waveform and promo videos.", target: "Audio" as View }
    : !cover
      ? { text: "Good cover-art makes a huge difference. Square format (3000x3000px) works best for all platforms.", target: "Artwork" as View }
      : { text: "Review your promo campaign before you launch so every platform gets the right caption and crop.", target: "Promo" as View };

  return (
    <div className="panel glass-panel stack quick-tip-card">
      <p className="eyebrow">
        <Icon name="lightbulb" />
        Quick tip
      </p>
      <p>{tip.text}</p>
      <button className="quick-tip-link" type="button" onClick={() => onNavigate(tip.target)}>
        View {tip.target.toLowerCase()} guide ↗
      </button>
    </div>
  );
}

function ReleaseMediaPanel({
  audio,
  cover,
  release,
  onReplaceAudio,
  onReplaceCover,
}: {
  audio?: MediaAsset;
  cover?: MediaAsset;
  release: Release;
  onReplaceAudio: () => void;
  onReplaceCover: () => void;
}) {
  const bothReady = Boolean(audio && cover);
  return (
    <div className="panel glass-panel stack">
      <p className="eyebrow">Release Assets</p>
      <div className="release-media-grid">
        <div className="release-media-column">
          <div className="split">
            <p className="eyebrow">Audio file</p>
            {audio ? <span className="chip green">Ready</span> : <span className="chip magenta">Missing</span>}
          </div>
          {audio ? (
            <>
              <strong className="truncate">{audio.filename}</strong>
              <p className="kicker">
                {(audio.mimeType.split("/")[1] || "audio").toUpperCase()} • {formatBytes(audio.size)}
              </p>
              <AudioPlayer src={audio.url} releaseId={release.id} title={audio.filename} compact />
              <div className="toolbar">
                <button className="button secondary" type="button" onClick={onReplaceAudio}>
                  Replace audio
                </button>
              </div>
            </>
          ) : (
            <button className="button secondary" type="button" onClick={onReplaceAudio}>
              <Icon name="upload" />
              Upload audio
            </button>
          )}
        </div>
        <div className="release-media-column">
          <div className="split">
            <p className="eyebrow">Cover art</p>
            {cover ? <span className="chip green">Ready</span> : <span className="chip magenta">Missing</span>}
          </div>
          {cover ? (
            <>
              <img className="cover-art release-cover-preview" src={cover.url} alt="Cover art" />
              <strong className="truncate">{cover.filename}</strong>
              <p className="kicker">
                {(cover.mimeType.split("/")[1] || "image").toUpperCase()} • {formatBytes(cover.size)}
              </p>
              <div className="toolbar">
                <a className="button secondary" href={cover.url} target="_blank" rel="noreferrer">
                  View full size ↗
                </a>
                <button className="button secondary" type="button" onClick={onReplaceCover}>
                  Replace cover
                </button>
              </div>
            </>
          ) : (
            <button className="button secondary" type="button" onClick={onReplaceCover}>
              <Icon name="upload" />
              Upload cover-art
            </button>
          )}
        </div>
      </div>
      {bothReady ? (
        <div className="success-banner">
          <Icon name="check" />
          <div>
            <strong>Great work! You have the essential assets in place.</strong>
            <p className="kicker">Next step: generate your promo campaign to create platform-ready content.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function TitleConfirmationCard({ release, onSave }: { release: Release; onSave: (formData: FormData) => void }) {
  return (
    <form className="panel glass-panel stack" action={onSave}>
      <p className="eyebrow">Title needs confirmation</p>
      <h2>Set final track title</h2>
      <p>This looks like a temporary title. What should the final public track title be?</p>
      <p className="kicker">Suggested title: {release.title}</p>
      <div className="field">
        <label>Final track title</label>
        <input name="title" placeholder="Final track title" required />
      </div>
      <input name="releaseDate" type="hidden" value={release.releaseDate || ""} />
      <input name="genre" type="hidden" value={release.genre || ""} />
      <input name="mood" type="hidden" value={release.mood || ""} />
      <input name="description" type="hidden" value={release.description || ""} />
      <button className="button" type="submit">
        <Icon name="check" />
        Confirm track title
      </button>
    </form>
  );
}

function UploadView({
  title,
  help,
  kind,
  current,
  otherAsset,
  nextAction,
  onNextAction,
  preview,
  state,
  onUpload,
}: {
  title: string;
  help: string;
  kind: UploadKind;
  current?: MediaAsset;
  otherAsset?: MediaAsset;
  nextAction: NextAction;
  onNextAction: (action: NextAction) => void;
  preview?: string;
  state: string;
  onUpload: (file?: File) => void;
}) {
  const readyTitle = kind === "audio" ? "Audio attached" : "Cover-art attached";
  const readyBody =
    kind === "audio"
      ? "Your master file is linked to this release and ready for preview, waveform and promo generation."
      : "Your cover is ready for promo, website preview, thumbnails and social assets.";
  const emptyBody = kind === "audio" ? "Upload the master audio file to unlock release readiness." : "Upload cover art to unlock promo and website preview.";
  const fullyReady = current && otherAsset;

  return (
    <>
      <div className="panel glass-panel stack wide-2">
        <p className="eyebrow">{title}</p>
        <h2>{help}</h2>
        <Dropzone kind={kind} current={current} preview={preview} state={state} onUpload={onUpload} />
      </div>
      <div className="panel glass-panel stack action-panel">
        <p className="eyebrow">Next Action</p>
        <h2>{fullyReady ? "Ready for campaign generation" : current ? readyTitle : `${title} missing`}</h2>
        <p>
          {fullyReady
            ? "Audio and cover-art are attached. Your master file is linked. Your cover is ready for website preview, promo cards, thumbnails and social assets. Generate platform-ready promo assets, captions and social drafts."
            : current
              ? readyBody
              : emptyBody}
        </p>
        {current ? (
          <div className="confirmation-card">
            {preview ? <img className="asset-thumb" src={preview} alt="Uploaded cover thumbnail" /> : <Icon name={kind === "audio" ? "disc" : "image"} />}
            <div>
              <p className="eyebrow">{readyTitle}</p>
              <strong>{current.filename}</strong>
              <p className="kicker">{current.mimeType} / {formatBytes(current.size)}</p>
            </div>
          </div>
        ) : null}
        <span className={current ? "chip green" : "chip magenta"}>{state}</span>
        <button className="button" onClick={() => onNextAction(nextAction)}>
          <Icon name="lightning" />
          {nextAction.label}
        </button>
      </div>
    </>
  );
}

function Dropzone({
  kind,
  current,
  preview,
  state,
  onUpload,
}: {
  kind: UploadKind;
  current?: MediaAsset;
  preview?: string;
  state: string;
  onUpload: (file?: File) => void;
}) {
  const inputId = useId();
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState("");
  const accept = kind === "audio" ? ".mp3,.wav,audio/mpeg,audio/wav,audio/x-wav" : ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp";

  function handleFile(file?: File) {
    if (!file) return;
    const error = validateUploadFile(kind, file);
    if (error) {
      setLocalError(error);
      return;
    }
    setLocalError("");
    onUpload(file);
  }

  return (
    <div
      className={`panel dropzone ${dragging ? "dragging" : ""}`}
      onDragEnter={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        event.stopPropagation();
        event.dataTransfer.dropEffect = "copy";
        setDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
        setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragging(false);
        handleFile(event.dataTransfer.files?.[0]);
      }}
    >
      <p className="eyebrow">{kind === "audio" ? "Audio upload" : "Cover upload"}</p>
      <h2>
        <Icon name={kind === "audio" ? "disc" : "image"} />
        {kind === "audio" ? "Drop MP3/WAV or choose file" : "Drop PNG/JPG/WEBP or choose file"}
      </h2>
      <p>{current?.filename || "No file attached yet."}</p>
      {preview ? <img className="media-preview" src={preview} alt="Cover preview" /> : null}
      <span className="badge">{state}</span>
      {localError ? (
        <p className="dropzone-error" role="alert">
          {localError}
        </p>
      ) : null}
      <input
        id={inputId}
        className="file-input"
        type="file"
        accept={accept}
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.currentTarget.value = "";
        }}
      />
      <label className="button secondary upload-picker" htmlFor={inputId}>
        <Icon name="upload" />
        Choose file
      </label>
    </div>
  );
}

function validateUploadFile(kind: UploadKind, file: File) {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  const audioOk = name.endsWith(".mp3") || name.endsWith(".wav") || ["audio/mpeg", "audio/wav", "audio/x-wav", "audio/wave"].includes(type);
  const coverOk =
    name.endsWith(".png") ||
    name.endsWith(".jpg") ||
    name.endsWith(".jpeg") ||
    name.endsWith(".webp") ||
    ["image/png", "image/jpeg", "image/webp"].includes(type);

  if (kind === "audio" && !audioOk) return "Use an MP3 or WAV audio file.";
  if (kind === "cover" && !coverOk) return "Use a PNG, JPG, or WEBP cover image.";
  return "";
}

function WebsiteView({ release, readiness }: { release: Release; readiness: { items: ReadinessItem[] } }) {
  return (
    <>
      <div className="panel glass-panel stack wide-2">
        <p className="eyebrow">Website Preview</p>
        <h2>Public release and smartlink are generated from the local draft.</h2>
        <p>{release.description || "Add release story copy so the preview has a confident public narrative."}</p>
        <div className="toolbar">
          <a className="button" href={`/releases/${release.slug}?preview=1`} target="_blank">
            <Icon name="preview" />
            Open release preview
          </a>
          <a className="button secondary" href={`/s/${release.slug}`} target="_blank">
            <Icon name="preview" />
            Open smartlink
          </a>
        </div>
      </div>
      <div className="panel glass-panel stack">
        <p className="eyebrow">Website checks</p>
        <ReadinessList items={readiness.items.filter((item) => ["title", "releaseDate", "website"].includes(item.key))} />
      </div>
    </>
  );
}

function PromoView({
  releaseId,
  promos,
  captions,
  social,
  campaignState,
  onGenerate,
  onGenerateCaptions,
  onCopy,
  onDownload,
}: {
  releaseId: string;
  promos: PromoAsset[];
  captions: AppData["captionSets"];
  social: SocialPost[];
  campaignState: string;
  onGenerate: () => void;
  onGenerateCaptions: (mode: CaptionMode) => void;
  onCopy: (platform: SocialPlatform, text: string) => void;
  onDownload: (asset: PromoAsset) => void;
}) {
  return (
    <>
      <div className="panel glass-panel stack wide-2">
        <div className="split">
          <div>
            <p className="eyebrow">Promo Studio</p>
            <h2>Generate tangible local campaign assets.</h2>
          </div>
          <button className="button" onClick={onGenerate} disabled={campaignState === "working"}>
            <Icon name="lightning" />
            Generate Promo Campaign
          </button>
        </div>
        <div className="checklist">
          {["Assets rendered", "Captions generated", "Social drafts ready"].map((label, index) => (
            <div className="check-item" key={label}>
              <span className={`check-dot ${promos.length >= 7 && index === 0 ? "done" : captions.length >= 4 && index === 1 ? "done" : social.length >= 4 && index === 2 ? "done" : ""}`}>
                {campaignState === "working" ? "..." : "ok"}
              </span>
              <div>
                <strong>{label}</strong>
                <p className="kicker">{campaignState === "working" ? "Working locally..." : "Ready for manual fallback."}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="toolbar">
          {modes.map((mode) => (
            <button className="button secondary" key={mode} onClick={() => onGenerateCaptions(mode)}>
              <Icon name="captions" />
              {mode}
            </button>
          ))}
          <a className="button secondary" href={`/api/releases/${releaseId}/promo`}>
            <Icon name="download" />
            Download ZIP
          </a>
        </div>
      </div>
      {promos.map((asset) => {
        const platform = platforms.find((item) => item.id === asset.platform)?.id || "instagram";
        const caption = captions.find((item) => item.platform === platform);
        const post = social.find((item) => item.platform === platform);
        return <PromoCard key={asset.id} asset={asset} caption={caption} post={post} onCopy={onCopy} onDownload={onDownload} />;
      })}
    </>
  );
}

function PromoCard({
  asset,
  caption,
  post,
  onCopy,
  onDownload,
}: {
  asset: PromoAsset;
  caption?: AppData["captionSets"][number];
  post?: SocialPost;
  onCopy: (platform: SocialPlatform, text: string) => void;
  onDownload: (asset: PromoAsset) => void;
}) {
  const platform = platforms.find((item) => item.id === asset.platform);
  return (
    <div className="card glass-panel preview-card interactive">
      <div className="preview-frame">
        <img className="media-preview" src={asset.url} alt={asset.title} />
      </div>
      <div className="split">
        <strong className="truncate">{platform?.label || asset.title}</strong>
        <span className="badge">{post?.status?.replace("_", " ") || "needs connection"}</span>
      </div>
      <p className="kicker">{asset.width}x{asset.height} / {asset.format}</p>
      <p>{caption?.caption || "Generate captions to prepare copy for this asset."}</p>
      <p className="kicker">{caption?.hashtags.map((tag) => `#${tag}`).join(" ")}</p>
      <p className="kicker">{caption?.explanation}</p>
      <div className="toolbar">
        {caption && platform ? (
          <button className="button secondary" onClick={() => onCopy(platform.id, `${caption.caption}\n\n${caption.hashtags.map((tag) => `#${tag}`).join(" ")}`)}>
            <Icon name="copy" />
            Copy Caption
          </button>
        ) : null}
        <a className="button secondary" href={asset.url} download onClick={() => onDownload(asset)}>
          <Icon name="download" />
          Download Video
        </a>
      </div>
    </div>
  );
}

function ScheduleView({
  social,
  captions,
  promos,
  onSchedule,
  onPosted,
}: {
  social: SocialPost[];
  captions: AppData["captionSets"];
  promos: PromoAsset[];
  onSchedule: (platform: SocialPlatform) => void;
  onPosted: (platform: SocialPlatform) => void;
}) {
  return (
    <>
      {platforms.map((platform) => {
        const post = social.find((item) => item.platform === platform.id);
        const caption = captions.find((item) => item.platform === platform.id);
        const promo = promos.find((item) => item.platform === platform.id);
        return (
          <div className="panel glass-panel stack" key={platform.id}>
            <p className="eyebrow">{platform.label}</p>
            <h2>{post?.status?.replace("_", " ") || "Needs Connection"}</h2>
            <p>Recommended time: {formatSchedule(recommendedTime(platform.id))}</p>
            <p className="kicker">{caption ? "Caption ready for manual posting." : "Generate captions before scheduling."}</p>
            {promo ? <img className="media-preview" src={promo.url} alt={`${platform.label} preview`} /> : null}
            <div className="toolbar">
              <button className="button secondary" onClick={() => onSchedule(platform.id)}>
                <Icon name="schedule" />
                Schedule draft
              </button>
              <button className="button secondary" onClick={() => onPosted(platform.id)}>
                <Icon name="check" />
                Mark posted
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}

function AnalyticsView({ events, recommendation, posted, scheduled }: { events: AppData["analyticsEvents"]; recommendation: string; posted: number; scheduled: number }) {
  const counts = events.reduce<Record<string, number>>((acc, event) => {
    acc[event.type] = (acc[event.type] || 0) + 1;
    return acc;
  }, {});
  return (
    <>
      <Stat icon="analytics" label="Events" value={`${events.length}`} note="Local release signals" />
      <Stat icon="schedule" label="Scheduled" value={`${scheduled}`} note="Manual calendar drafts" />
      <Stat icon="publish" label="Posted" value={`${posted}`} note="Manual fallback posts" />
      <div className="panel glass-panel stack wide-2">
        <p className="eyebrow">Analytics Dashboard</p>
        <h2>{recommendation}</h2>
        <div className="checklist">
          {Object.entries(counts).map(([type, count]) => (
            <div className="check-item" key={type}>
              <Icon name="analytics" />
              <div>
                <strong>{type.replaceAll("_", " ")}</strong>
                <p className="kicker">{count} event{count === 1 ? "" : "s"}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function MediaLibrary({ release, media, promos, captions }: { release: Release; media: MediaAsset[]; promos: PromoAsset[]; captions: AppData["captionSets"] }) {
  return (
    <>
      <div className="panel glass-panel stack wide-2">
        <p className="eyebrow">Media Library</p>
        <h2>All local outputs grouped for {release.title}.</h2>
      </div>
      {[...media.map((asset) => ({ id: asset.id, title: asset.filename, meta: `${asset.kind} / ${asset.mimeType}`, url: asset.url })), ...promos.map((asset) => ({ id: asset.id, title: asset.title, meta: `${asset.format} / ${asset.width}x${asset.height}`, url: asset.url }))].map((asset) => (
        <a className="card glass-panel interactive" href={asset.url} target="_blank" key={asset.id}>
          <p className="eyebrow">Asset</p>
          <h3 className="truncate">{asset.title}</h3>
          <p className="kicker">{asset.meta}</p>
        </a>
      ))}
      {captions.map((caption) => (
        <div className="card glass-panel" key={caption.id}>
          <p className="eyebrow">{caption.platform}</p>
          <p>{caption.caption}</p>
          <p className="kicker">{caption.hashtags.map((tag) => `#${tag}`).join(" ")}</p>
        </div>
      ))}
    </>
  );
}

function Stat({ icon, label, value, note }: { icon?: IconName; label: string; value: string; note: string }) {
  return (
    <div className="stat-card glass-panel">
      <p className="eyebrow">{icon ? <Icon name={icon} /> : null}{label}</p>
      <h2>{value}</h2>
      <p className="kicker">{note}</p>
    </div>
  );
}

function ReadinessList({ items }: { items: ReadinessItem[] }) {
  return (
    <div className="checklist">
      {items.map((item) => (
        <div className="check-item" key={item.key}>
          <span className={`check-dot ${item.complete ? "done" : ""}`} aria-hidden="true">
            {item.complete ? "ok" : "!"}
          </span>
          <div>
            <strong>{item.label}</strong>
            <p className="kicker">{item.complete ? "Ready." : item.fixAction}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function DatePicker({ name, defaultValue }: { name: string; defaultValue?: string }) {
  const initialDate = parseDateValue(defaultValue) || new Date();
  const [selected, setSelected] = useState(formatDateValue(initialDate));
  const [viewDate, setViewDate] = useState(initialDate);
  const [open, setOpen] = useState(false);
  const days = useMemo(() => calendarDays(viewDate), [viewDate]);

  function changeMonth(delta: number) {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + delta, 1));
  }

  return (
    <div className="datepicker">
      <input name={name} type="hidden" value={selected} />
      <button className="datepicker-trigger" type="button" onClick={() => setOpen((value) => !value)}>
        <span>{selected}</span>
        <Icon name="calendar" />
      </button>
      {open ? (
        <div className="datepicker-menu glass-panel">
          <div className="datepicker-top">
            <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">
              <Icon name="preview" />
            </button>
            <strong>{monthLabel.format(viewDate)}</strong>
            <button type="button" onClick={() => changeMonth(1)} aria-label="Next month">
              <Icon name="preview" />
            </button>
          </div>
          <div className="datepicker-weekdays">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>
          <div className="datepicker-grid">
            {days.map((date) => {
              const value = formatDateValue(date);
              const inMonth = date.getMonth() === viewDate.getMonth();
              return (
                <button
                  className={value === selected ? "active" : ""}
                  key={value}
                  type="button"
                  aria-pressed={value === selected}
                  data-muted={!inMonth}
                  onClick={() => {
                    setSelected(value);
                    setOpen(false);
                  }}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function parseDateValue(value?: string) {
  if (!value) return null;
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatDateValue(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function calendarDays(viewDate: Date) {
  const first = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay());
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function recommendedTime(platform: SocialPlatform) {
  const base = new Date();
  const offsets: Record<SocialPlatform, number> = { instagram: 19, tiktok: 21, facebook: 18, youtube: 20 };
  base.setDate(base.getDate() + 1);
  base.setHours(offsets[platform], 0, 0, 0);
  return base.toISOString();
}

function formatSchedule(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function getNextAction(release: Release, artistName: string, audio: MediaAsset | undefined, cover: MediaAsset | undefined, promos: PromoAsset[], captions: AppData["captionSets"], social: SocialPost[], published: boolean): NextAction {
  if (!audio) return { label: "Upload audio", target: "Audio" };
  if (!cover) return { label: "Upload cover-art next", target: "Artwork" };
  if (looksLikeTemporaryTitle(release.title)) return { label: "Confirm track title", target: "Overview", focusTitle: true };
  if (!release.title || !artistName || !release.releaseDate || !release.genre || !release.mood) return { label: "Complete release details", target: "Overview" };
  if (promos.length < 7) return { label: "Generate Promo Campaign", target: "Promo", runPromo: true };
  if (captions.length < 4) return { label: "Generate Captions", target: "Promo", runCaptions: true };
  if (social.length < 4) return { label: "Create Social Drafts", target: "Schedule", runCaptions: true };
  if (promos.length >= 7 && captions.length >= 4 && social.length >= 4 && !published) return { label: "Review Promo Studio", target: "Promo" };
  return { label: published ? "Review Overview" : "Review & Launch", target: "Overview", publish: !published };
}

function getUploadNextAction(kind: UploadKind, release: Release, artistName: string, audio: MediaAsset | undefined, cover: MediaAsset | undefined, promos: PromoAsset[], captions: AppData["captionSets"], social: SocialPost[]): NextAction {
  if (kind === "audio" && !cover) return { label: "Upload cover-art next", target: "Artwork" };
  if (kind === "cover" && !audio) return { label: "Upload audio next", target: "Audio" };
  if (audio && cover && looksLikeTemporaryTitle(release.title)) return { label: "Confirm final track title", target: "Overview", focusTitle: true };
  if (audio && cover && (!release.title || !artistName || !release.releaseDate || !release.genre || !release.mood)) return { label: "Complete release details", target: "Overview" };
  if (audio && cover && promos.length < 7) return { label: "Generate Promo Campaign", target: "Promo", runPromo: true };
  if (promos.length >= 7 && captions.length < 4) return { label: "Generate Captions", target: "Promo", runCaptions: true };
  if (captions.length >= 4 && social.length < 4) return { label: "Create Social Drafts", target: "Schedule", runCaptions: true };
  if (promos.length >= 7) return { label: "Review Promo Studio", target: "Promo" };
  return getNextAction(release, artistName, audio, cover, promos, captions, social, false);
}

function getOverviewStatus(release: Release, artistName: string, audio: MediaAsset | undefined, cover: MediaAsset | undefined, promos: PromoAsset[], captions: AppData["captionSets"], social: SocialPost[], score: number, published: boolean) {
  if (!audio) {
    return { heading: "Start by uploading your audio.", body: "Upload the track you want to release. We'll use it for the player, waveform and promo videos." };
  }
  if (!cover) {
    return { heading: "Audio is ready. Add cover-art next.", body: "Your master file is attached. Upload cover-art to unlock website preview and promo assets." };
  }
  if (looksLikeTemporaryTitle(release.title)) {
    return { heading: "Audio and cover-art are ready. Confirm release details.", body: "This title looks temporary. Set the final public track title before generating promo assets." };
  }
  if (!release.title || !artistName || !release.releaseDate || !release.genre || !release.mood) {
    return { heading: "Audio and cover-art are ready. Complete release details.", body: "Track title, artist name, release date, genre and mood are required for strong captions and promo output." };
  }
  if (promos.length < 7) {
    return { heading: "Required assets are ready. Generate the promo campaign next.", body: "This will create platform-ready promo assets, captions, hashtags, social drafts and a schedule." };
  }
  if (captions.length < 4) {
    return { heading: "Promo assets are ready. Generate captions next.", body: "Campaign visuals are available; prepare platform copy and hashtags before scheduling." };
  }
  if (social.length < 4) {
    return { heading: "Captions are ready. Create social drafts next.", body: "Turn captions and promo assets into manual-fallback launch drafts." };
  }
  return { heading: published ? "Release is live. Monitor the campaign." : "Release is ready for review and launch.", body: "Audio, cover-art, promo assets, captions and social drafts are ready." };
}

function getSidebarStatus(audio: MediaAsset | undefined, cover: MediaAsset | undefined, promos: PromoAsset[], captions: AppData["captionSets"], social: SocialPost[], score: number, fallback: string) {
  if (!audio) return "Audio missing";
  if (!cover) return "Audio uploaded";
  if (promos.length < 7) return "Cover uploaded";
  if (captions.length < 4) return "Campaign ready";
  if (social.length < 4) return "Captions ready";
  if (score >= 100) return "Ready for launch";
  return fallback;
}

function formatBytes(value: number) {
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${Math.round(value / 1024)} KB`;
  return `${(value / 1024 / 1024).toFixed(1)} MB`;
}

function looksLikeTemporaryTitle(title: string) {
  const normalized = title.trim().toLowerCase();
  if (!normalized || normalized === "untitled release" || normalized === "new echo groove release") return true;
  if (/\b(test|debug|codex|ux flow|smoke|untitled|temp|draft)\b/.test(normalized)) return true;
  return /\b\d{6,}\b/.test(normalized);
}

const monthLabel = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" });

function iconForView(view: View): IconName {
  const map: Record<View, IconName> = {
    Overview: "analytics",
    Audio: "disc",
    Artwork: "image",
    Website: "preview",
    Promo: "lightning",
    Schedule: "schedule",
    Analytics: "analytics",
    "Media Library": "library",
  };
  return map[view];
}

function Icon({ name }: { name: IconName }) {
  const common = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 } as const;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {name === "analytics" ? <><path {...common} d="M4 19V5" /><path {...common} d="M4 19h16" /><path {...common} d="M8 15l3-4 3 2 4-6" /></> : null}
      {name === "calendar" ? <><path {...common} d="M7 3v3M17 3v3M4 9h16" /><rect {...common} x="4" y="5" width="16" height="16" rx="3" /></> : null}
      {name === "captions" ? <><rect {...common} x="4" y="5" width="16" height="14" rx="3" /><path {...common} d="M8 10h3M13 10h3M8 14h8" /></> : null}
      {name === "check" ? <path {...common} d="M5 13l4 4L19 7" /> : null}
      {name === "copy" ? <><rect {...common} x="8" y="8" width="11" height="11" rx="2" /><path {...common} d="M5 15H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" /></> : null}
      {name === "disc" ? <><circle {...common} cx="12" cy="12" r="8" /><circle {...common} cx="12" cy="12" r="2" /></> : null}
      {name === "download" ? <><path {...common} d="M12 4v11" /><path {...common} d="M7 10l5 5 5-5" /><path {...common} d="M5 20h14" /></> : null}
      {name === "help" ? <><circle {...common} cx="12" cy="12" r="8" /><path {...common} d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7v.3" /><path {...common} d="M12 17h.01" /></> : null}
      {name === "image" ? <><rect {...common} x="4" y="5" width="16" height="14" rx="3" /><path {...common} d="M8 14l2-2 3 3 2-2 3 3" /><circle {...common} cx="9" cy="9" r="1" /></> : null}
      {name === "lightbulb" ? <><path {...common} d="M9 18h6" /><path {...common} d="M10 21h4" /><path {...common} d="M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.2v.5h6v-.5c0-.4.2-.9.6-1.2A6 6 0 0 0 12 3z" /></> : null}
      {name === "library" ? <><path {...common} d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path {...common} d="M8 4v16" /></> : null}
      {name === "lightning" ? <path {...common} d="M13 2L5 14h6l-1 8 9-13h-6l0-7z" /> : null}
      {name === "logout" ? <><path {...common} d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3" /><path {...common} d="M15 16l4-4-4-4" /><path {...common} d="M19 12H9" /></> : null}
      {name === "plus" ? <><path {...common} d="M12 5v14" /><path {...common} d="M5 12h14" /></> : null}
      {name === "preview" ? <><path {...common} d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" /><circle {...common} cx="12" cy="12" r="2.5" /></> : null}
      {name === "publish" ? <><path {...common} d="M12 19V5" /><path {...common} d="M6 11l6-6 6 6" /><path {...common} d="M5 19h14" /></> : null}
      {name === "schedule" ? <><circle {...common} cx="12" cy="12" r="8" /><path {...common} d="M12 8v5l3 2" /></> : null}
      {name === "settings" ? <><circle {...common} cx="12" cy="12" r="3" /><path {...common} d="M19.4 13.5a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V19a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H4a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h0a1.7 1.7 0 0 0 1-1.6V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v0a1.7 1.7 0 0 0 1.6 1H20a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1z" /></> : null}
      {name === "upload" ? <><path {...common} d="M12 15V4" /><path {...common} d="M7 9l5-5 5 5" /><path {...common} d="M5 20h14" /></> : null}
    </svg>
  );
}
