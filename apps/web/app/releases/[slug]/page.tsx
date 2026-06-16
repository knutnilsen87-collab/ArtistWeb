import { AudioPlayer } from "@/components/AudioPlayer";
import { getReleaseBundle, recordEvent } from "@/lib/store";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ReleasePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const bundle = await getReleaseBundle(slug);
  if (!bundle) notFound();
  const { artist, release, mediaAssets, promoAssets, captionSets, sourceTrack, sourceAudio } = bundle;
  if (release.status !== "published" && query.preview !== "1") notFound();
  await recordEvent({ releaseId: release.id, type: "release_view", label: release.title });
  const cover = mediaAssets.find((asset) => asset.kind === "cover");
  const audio = mediaAssets.find((asset) => asset.kind === "audio");
  const audioUrl = sourceAudio?.url || audio?.url;

  return (
    <main className="shell">
      <nav className="nav">
        <div className="container nav-inner glass">
          <Link className="brand" href="/">
            <span className="brand-mark" />
            <span>{artist.name}</span>
          </Link>
          <div className="nav-links">
            <Link className="button secondary" href={`/s/${release.slug}`}>
              Smartlink
            </Link>
            <Link className="button secondary" href="/admin">
              Cockpit
            </Link>
          </div>
        </div>
      </nav>

      <section className="section container grid grid-2">
        <div className="stack">
          <p className="eyebrow">Release world</p>
          <h1>{release.title}</h1>
          <div className="status-line">
            <span className="chip cyan">{release.releaseDate}</span>
            <span className="chip magenta">{release.genre || "Electronic"}</span>
            <span className="chip green">{release.mood || "Night drive"}</span>
          </div>
          <p>{release.description}</p>
          <div className="toolbar">
            <Link className="button" href={`/s/${release.slug}`}>
              <span className="icon" aria-hidden="true">
                go
              </span>
              Stream / listen
            </Link>
            <a className="button secondary" href="#promo">
              Promo previews
            </a>
          </div>
          <AudioPlayer src={audioUrl} releaseId={release.id} sourceType={sourceTrack ? "audio_track" : "release"} sourceId={sourceTrack?.id || release.id} title={release.title} />
        </div>
        <div className="stack">
          {cover ? <img className="cover-art" src={cover.url} alt={`${release.title} cover art`} /> : <div className="cover-art" />}
          <div className="panel">
            <p className="eyebrow">Credits</p>
            <p>Written and produced in the Echo Groove universe. Press, sync and collaboration inquiries can route through the artist cockpit.</p>
          </div>
        </div>
      </section>

      <section className="section container grid grid-3" id="promo">
        <div className="panel stack">
          <p className="eyebrow">Smart campaign</p>
          <h2>Promo pack</h2>
          <p>Platform-safe visual formats for manual fallback, review, download and scheduling workflows.</p>
          <span className="badge">{promoAssets.length} assets generated</span>
        </div>
        {promoAssets.map((asset) => (
          <a className="preview-card card interactive" href={asset.url} key={asset.id}>
            <div className="preview-frame">
              <img className="media-preview" src={asset.url} alt={asset.title} />
            </div>
            <div className="split">
              <strong>{asset.format}</strong>
              <span className="badge">{asset.status}</span>
            </div>
            <p>{asset.title}</p>
          </a>
        ))}
      </section>

      <section className="section container grid grid-3">
        {captionSets.slice(0, 3).map((set) => (
          <div className="card" key={set.id}>
            <div className="split">
              <p className="eyebrow">{set.platform}</p>
              <span className="badge">{set.mode}</span>
            </div>
            <p>{set.caption}</p>
            <p>{set.hashtags.map((tag) => `#${tag}`).join(" ")}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
