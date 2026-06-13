"use client";

import type { AppData, CaptionMode, Release, SocialPlatform } from "@aww/domain";
import { useMemo, useState, useTransition } from "react";

type Props = {
  initialData: AppData;
  activeReleaseId?: string;
};

export function AdminCockpit({ initialData, activeReleaseId }: Props) {
  const [data, setData] = useState(initialData);
  const [selectedId, setSelectedId] = useState(activeReleaseId || initialData.releases[0]?.id);
  const [message, setMessage] = useState("Autosave ready");
  const [powerMode, setPowerMode] = useState(false);
  const [isPending, startTransition] = useTransition();
  const release = data.releases.find((item) => item.id === selectedId) || data.releases[0];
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
        setMessage(error instanceof Error ? error.message : "Something went wrong");
      }
    });
  }

  async function createDraft() {
    const res = await fetch("/api/releases", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "New Echo Groove Release" }),
    });
    const created = (await res.json()) as Release;
    await refresh("Draft created");
    setSelectedId(created.id);
  }

  if (!release || !bundle) {
    return (
      <div className="panel">
        <h1>No release yet</h1>
        <button className="button" onClick={() => run(createDraft)}>
          <span aria-hidden="true">+</span>
          Create first release
        </button>
      </div>
    );
  }

  async function saveRelease(formData: FormData) {
    await fetch(`/api/releases/${release.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    });
    await refresh("Autosaved");
  }

  async function uploadAsset(kind: "audio" | "cover", file?: File) {
    if (!file) return;
    const form = new FormData();
    form.set("kind", kind);
    form.set("file", file);
    await fetch(`/api/releases/${release.id}/upload`, { method: "POST", body: form });
    await refresh(`${kind === "audio" ? "Audio" : "Cover"} uploaded`);
  }

  async function publish(published: boolean) {
    await fetch(`/api/releases/${release.id}/publish`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ publish: published }),
    });
    await refresh(published ? "Published to website" : "Unpublished");
  }

  async function generatePromo() {
    await fetch(`/api/releases/${release.id}/promo`, { method: "POST" });
    await refresh("Promo pack generated");
  }

  async function generateCaptions(mode: CaptionMode) {
    await fetch(`/api/releases/${release.id}/captions`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode }),
    });
    await refresh("Captions approved and social cards prepared");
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

  const cover = bundle.media.find((asset) => asset.kind === "cover");
  const audio = bundle.media.find((asset) => asset.kind === "audio");
  const published = release.status === "published";
  const score = readinessScore(release, bundle.media.length, bundle.promos.length, bundle.captions.length, bundle.social.length);

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" />
          <span>Launch OS</span>
        </div>
        <div className="release-list">
          {data.releases.map((item) => (
            <button className="button secondary" key={item.id} onClick={() => setSelectedId(item.id)}>
              {item.title}
            </button>
          ))}
        </div>
        <div className="section">
          <button className="button" onClick={() => run(createDraft)}>
            <span aria-hidden="true">+</span>
            New release
          </button>
        </div>
      </aside>
      <main className="main">
        <div className="toolbar" style={{ justifyContent: "space-between" }}>
          <div>
            <p className="eyebrow">Private cockpit</p>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>{release.title}</h1>
            <div className="status-line">
              <span className="badge">{release.status}</span>
              <span className="badge">{isPending ? "Working..." : message}</span>
              <label className="badge">
                <input type="checkbox" checked={powerMode} onChange={(event) => setPowerMode(event.target.checked)} />
                Power Mode
              </label>
            </div>
          </div>
          <div className="toolbar">
            <a className="button secondary" href={`/releases/${release.slug}?preview=1`} target="_blank">
              <span aria-hidden="true">[]</span>
              Preview
            </a>
            <button className={published ? "button warning" : "button"} onClick={() => run(() => publish(!published))}>
              <span aria-hidden="true">^</span>
              {published ? "Unpublish" : "Publish"}
            </button>
          </div>
        </div>

        <section className="section grid grid-3">
          <div className="card metric">
            <span className="eyebrow">Readiness</span>
            <strong>{score}%</strong>
            <div className="progress">
              <span style={{ width: `${score}%` }} />
            </div>
          </div>
          <div className="card metric">
            <span className="eyebrow">Promo assets</span>
            <strong>{bundle.promos.length}/3</strong>
            <p>Manual download remains available even without providers.</p>
          </div>
          <div className="card metric">
            <span className="eyebrow">Analytics</span>
            <strong>{bundle.events.length}</strong>
            <p>Events are captured from day one.</p>
          </div>
        </section>

        <section className="grid grid-2">
          <form className="panel grid" action={(formData) => run(() => saveRelease(formData))}>
            <div className="toolbar" style={{ justifyContent: "space-between" }}>
              <h2>Release draft</h2>
              <button className="button" type="submit">
                <span aria-hidden="true">ok</span>
                Save
              </button>
            </div>
            <div className="field">
              <label>Title</label>
              <input name="title" defaultValue={release.title} />
            </div>
            <div className="field">
              <label>Release date</label>
              <input name="releaseDate" type="date" defaultValue={release.releaseDate} />
            </div>
            <div className="grid grid-2">
              <div className="field">
                <label>Genre</label>
                <input name="genre" defaultValue={release.genre} />
              </div>
              <div className="field">
                <label>Mood</label>
                <input name="mood" defaultValue={release.mood} />
              </div>
            </div>
            <div className="field">
              <label>Story</label>
              <textarea name="description" defaultValue={release.description} />
            </div>
            {powerMode ? (
              <div className="card">
                <p className="eyebrow">Power Mode</p>
                <p>Stable slug: {release.slug}</p>
                <p>Smartlink: {release.smartlinkUrl}</p>
              </div>
            ) : null}
          </form>

          <div className="panel grid">
            <h2>Media upload</h2>
            <div className="grid grid-2">
              <label className="card field">
                <span className="toolbar">
                  <span aria-hidden="true">img</span> Cover art
                </span>
                {cover ? <img className="media-preview" src={cover.url} alt="Cover preview" /> : <span className="badge">Waiting for cover</span>}
                <input type="file" accept="image/*" onChange={(event) => run(() => uploadAsset("cover", event.target.files?.[0]))} />
              </label>
              <label className="card field">
                <span className="toolbar">
                  <span aria-hidden="true">wav</span> Audio
                </span>
                <span className="badge">{audio ? audio.filename : "Waiting for audio"}</span>
                <input type="file" accept="audio/*" onChange={(event) => run(() => uploadAsset("audio", event.target.files?.[0]))} />
              </label>
            </div>
          </div>
        </section>

        <section className="section grid grid-3">
          <div className="panel grid">
            <h2>Promo engine</h2>
            <button className="button" onClick={() => run(generatePromo)}>
              <span aria-hidden="true">*</span>
              Generate pack
            </button>
            <a className="button secondary" href={`/api/releases/${release.id}/promo`}>
              <span aria-hidden="true">v</span>
              Download ZIP
            </a>
            <div className="grid">
              {bundle.promos.map((asset) => (
                <a key={asset.id} className="card" href={asset.url} target="_blank">
                  <img className="media-preview" src={asset.url} alt={asset.title} />
                  <p>{asset.title}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="panel grid">
            <h2>Captions</h2>
            <div className="toolbar">
              {(["safe", "balanced", "aggressive"] as CaptionMode[]).map((mode) => (
                <button className="button secondary" key={mode} onClick={() => run(() => generateCaptions(mode))}>
                  {mode}
                </button>
              ))}
            </div>
            {bundle.captions.map((set) => (
              <div className="card" key={set.id}>
                <div className="status-line">
                  <span aria-hidden="true">ok</span>
                  <strong>{set.platform}</strong>
                  <span className="badge">{set.mode}</span>
                </div>
                <p>{set.caption}</p>
                <p>{set.hashtags.map((tag) => `#${tag}`).join(" ")}</p>
              </div>
            ))}
          </div>

          <div className="panel grid">
            <h2>Social launch</h2>
            {(["instagram", "tiktok", "youtube"] as SocialPlatform[]).map((platform) => {
              const post = bundle.social.find((item) => item.platform === platform);
              return (
                <div className="card" key={platform}>
                  <div className="toolbar" style={{ justifyContent: "space-between" }}>
                    <strong>{platform}</strong>
                    <span className="badge">{post?.status || "not ready"}</span>
                  </div>
                  <p>Copy caption, download an asset, post manually, then mark complete.</p>
                  <button className="button secondary" onClick={() => run(() => markPosted(platform))}>
                    <span aria-hidden="true">ok</span>
                    Mark posted
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel grid">
          <div className="toolbar">
            <span aria-hidden="true">#</span>
            <h2>Analytics and learning</h2>
          </div>
          <div className="grid grid-3">
            <div className="card metric">
              <span className="eyebrow">Smartlink clicks</span>
              <strong>{bundle.events.filter((event) => event.type === "smartlink_click").length}</strong>
            </div>
            <div className="card metric">
              <span className="eyebrow">Audio plays</span>
              <strong>{bundle.events.filter((event) => event.type === "audio_play").length}</strong>
            </div>
            <div className="card metric">
              <span className="eyebrow">Posted</span>
              <strong>{bundle.social.filter((post) => post.status === "posted").length}</strong>
            </div>
          </div>
          <p>Recommendation: keep the strongest visual template, compare manual post performance, and reuse winning hooks next release.</p>
        </section>
      </main>
    </div>
  );
}

function readinessScore(release: Release, mediaCount: number, promos: number, captions: number, social: number) {
  const checks = [
    Boolean(release.title && release.description && release.genre && release.mood),
    mediaCount >= 2,
    release.status === "published",
    promos >= 3,
    captions >= 3,
    social >= 3,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}
