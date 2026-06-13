import { AudioPlayer } from "@/components/AudioPlayer";
import { getDashboard, recordEvent } from "@/lib/store";
import Link from "next/link";

export default async function HomePage() {
  const { artist, releases, data } = await getDashboard();
  await recordEvent({ type: "page_view", label: "Public homepage" });
  const published = releases.filter((release) => release.status === "published");
  const latest = published[0] || releases[0];
  const latestAudio = latest ? data.mediaAssets.find((asset) => asset.id === latest.audioAssetId) : undefined;

  return (
    <main className="shell">
      <section className="hero" style={{ backgroundImage: `url(${artist.heroImage})` }}>
        <div className="container">
          <p className="eyebrow">Artist Web World</p>
          <h1>{artist.name}</h1>
          <p style={{ maxWidth: 640 }}>{artist.tagline}</p>
          <div className="toolbar">
            {latest ? (
              <Link className="button" href={`/releases/${latest.slug}`}>
                <span aria-hidden="true">play</span>
                Latest release
              </Link>
            ) : null}
            <Link className="button secondary" href="/admin">
              Launch cockpit
            </Link>
          </div>
        </div>
      </section>

      <section className="section container grid grid-2">
        <div>
          <p className="eyebrow">World</p>
          <h2>Premium release space for every Echo Groove drop.</h2>
          <p>{artist.bio}</p>
        </div>
        {latest ? <AudioPlayer src={latestAudio?.url} releaseId={latest.id} /> : null}
      </section>

      <section className="section container">
        <div className="toolbar" style={{ justifyContent: "space-between" }}>
          <h2>Releases</h2>
          <span className="badge">{published.length || releases.length} visible</span>
        </div>
        <div className="grid grid-3" style={{ marginTop: 18 }}>
          {(published.length ? published : releases).map((release) => (
            <Link className="card" key={release.id} href={`/releases/${release.slug}`}>
              <div className="status-line">
                <span aria-hidden="true">date</span>
                <span>{release.releaseDate}</span>
              </div>
              <h3>{release.title}</h3>
              <p>{release.description}</p>
              <span className="badge">
                <span aria-hidden="true">link</span>
                Smartlink ready
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
