import { AudioPlayer } from "@/components/AudioPlayer";
import { getReleaseBundle, recordEvent } from "@/lib/store";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ReleasePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ preview?: string }> }) {
  const { slug } = await params;
  const query = await searchParams;
  const bundle = await getReleaseBundle(slug);
  if (!bundle) notFound();
  const { artist, release, mediaAssets, promoAssets } = bundle;
  if (release.status !== "published" && query.preview !== "1") notFound();
  await recordEvent({ releaseId: release.id, type: "release_view", label: release.title });
  const cover = mediaAssets.find((asset) => asset.kind === "cover");
  const audio = mediaAssets.find((asset) => asset.kind === "audio");

  return (
    <main className="shell">
      <nav className="container nav">
        <Link className="brand" href="/">
          <span className="brand-mark" />
          <span>{artist.name}</span>
        </Link>
        <div className="nav-links">
          <Link className="button secondary" href={`/s/${release.slug}`}>
            <span aria-hidden="true">link</span>
            Smartlink
          </Link>
          <Link className="button secondary" href="/admin">
            Cockpit
          </Link>
        </div>
      </nav>
      <section className="section container grid grid-2">
        <div className="grid">
          <p className="eyebrow">Release</p>
          <h1>{release.title}</h1>
          <div className="status-line">
            <span aria-hidden="true">date</span>
            <span>{release.releaseDate}</span>
            <span className="badge">{release.genre}</span>
            <span className="badge">{release.mood}</span>
          </div>
          <p>{release.description}</p>
          <AudioPlayer src={audio?.url} releaseId={release.id} />
        </div>
        <div>
          {cover ? <img className="media-preview" src={cover.url} alt={`${release.title} cover art`} /> : <div className="media-preview" />}
        </div>
      </section>
      <section className="section container">
        <div className="toolbar" style={{ justifyContent: "space-between" }}>
          <h2>Promo previews</h2>
          <span className="badge">{promoAssets.length} assets</span>
        </div>
        <div className="grid grid-3" style={{ marginTop: 18 }}>
          {promoAssets.map((asset) => (
            <a className="card" href={asset.url} key={asset.id}>
              <img className="media-preview" src={asset.url} alt={asset.title} />
              <p>{asset.title}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
