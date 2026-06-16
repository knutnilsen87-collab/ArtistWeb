import { AudioPlayer } from "@/components/AudioPlayer";
import { getDashboard, getPublicVinylItems, recordEvent } from "@/lib/store";
import Link from "next/link";

export default async function HomePage() {
  const { artist, readiness } = await getDashboard();
  const vinylItems = await getPublicVinylItems();
  await recordEvent({ type: "page_view", label: "Public homepage" });
  const latest = vinylItems[0];

  return (
    <main className="shell">
      <nav className="nav">
        <div className="container nav-inner glass">
          <Link className="brand" href="/">
            <span className="brand-mark" />
            <span>{artist.name}</span>
          </Link>
          <div className="nav-links" aria-label="Primary navigation">
            <a className="button secondary" href="#releases">
              Releases
            </a>
            <a className="button secondary" href="#press">
              Press
            </a>
            <Link className="button secondary" href="/admin">
              Cockpit
            </Link>
          </div>
        </div>
      </nav>

      <section className="hero" style={{ backgroundImage: `url(${artist.heroImage})` }}>
        <div className="hero-wave" aria-hidden="true" />
        <div className="container hero-copy">
          <p className="eyebrow">ARTIST WEB WORLD</p>
          <h1>{artist.name}</h1>
          <p>{artist.tagline}</p>
          <div className="toolbar">
            {latest ? (
              <a className="button" href={latest.releaseUrl || "#releases"}>
                <span className="icon" aria-hidden="true">
                  play
                </span>
                play Latest track
              </a>
            ) : null}
            <Link className="button secondary" href="/admin">
              Launch cockpit
            </Link>
          </div>
        </div>
      </section>

      <section className="section container grid grid-2 world-section">
        <div className="panel stack">
          <p className="eyebrow">WORLD</p>
          <h2>{latest ? latest.title : "Audio Library ready for first public track"}</h2>
          <p>{latest ? "Published from the Audio Library into the artist site player." : artist.bio}</p>
          <div className="status-line">
            <span className="chip green">Website ready</span>
            <span className="chip cyan">Smartlink tracked</span>
            <span className="chip magenta">Promo-ready cockpit</span>
          </div>
        </div>
        <div className="stack">
          {latest?.coverUrl ? <img className="cover-art" src={latest.coverUrl} alt={`${latest.title} cover art`} /> : <div className="cover-art" />}
          {latest ? <AudioPlayer src={latest.audioUrl} releaseId={latest.sourceId} sourceType={latest.sourceType} sourceId={latest.sourceId} title={latest.title} /> : null}
        </div>
      </section>

      <section className="section container" id="releases">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Latest releases</p>
            <h2>Playable worlds, not static pages.</h2>
          </div>
          <span className="badge">{vinylItems.length} visible</span>
        </div>
        <div className="release-rail">
          {vinylItems.length === 0 ? (
            <div className="release-card glass">
              <div className="vinyl" aria-hidden="true">
                <span />
              </div>
              <div className="status-line">
                <span className="badge">Audio Library</span>
                <span className="badge">Private</span>
              </div>
              <h3>No public tracks yet</h3>
              <p>Publish a confirmed Audio Library track to make it appear here.</p>
              <span className="chip cyan">Waiting for placement</span>
            </div>
          ) : null}
          {vinylItems.map((item) => (
            <a className="release-card glass" key={item.id} href={item.releaseUrl || item.smartlinkUrl || "#"}>
              <div className="vinyl" aria-hidden="true">
                <span />
              </div>
              <div className="status-line">
                <span className="badge">{item.placement.replace("_", " ")}</span>
                <span className="badge">{item.status.replace("_", " ")}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.sourceType === "audio_track" ? "Published directly from Audio Library." : "Published release placement."}</p>
              <span className="chip cyan">{item.ctaText}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section container grid grid-4">
        {[
          ["Website", "Public release pages, smartlinks, press blocks and persistent listening."],
          ["Cockpit", "Guided release preparation with readiness, fixes and launch actions."],
          ["Promo", "Generated platform cards and a manual promo pack fallback."],
          ["Learning", "Smartlink, audio, promo and manual social signals feed next actions."],
        ].map(([title, text]) => (
          <div className="card" key={title}>
            <p className="eyebrow">{title}</p>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="section container grid grid-2" id="press">
        <div>
          <p className="eyebrow">EPK / Press</p>
          <h2>Neon soul, late-night rhythm, release machinery behind the curtain.</h2>
        </div>
        <div className="panel stack">
          <p>{artist.bio}</p>
          <div className="grid grid-2">
            <a className="button secondary" href="mailto:booking@echogroove.local">
              Booking
            </a>
            <a className="button secondary" href="mailto:press@echogroove.local">
              Press contact
            </a>
          </div>
          <p className="kicker">Newsletter, tour and merch modules are staged as reusable sections for the next product-quality pass.</p>
        </div>
      </section>

      <footer className="footer container split">
        <span>Echo Groove Launch OS</span>
        <span>{readiness ? `Cockpit readiness: ${readiness.score}%` : "Ready for first release"}</span>
      </footer>
    </main>
  );
}
