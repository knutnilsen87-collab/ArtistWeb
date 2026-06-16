import { SmartlinkActions } from "@/components/SmartlinkActions";
import { getReleaseBundle, recordEvent } from "@/lib/store";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function SmartlinkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bundle = await getReleaseBundle(slug);
  if (!bundle) notFound();
  const { artist, release, mediaAssets } = bundle;
  await recordEvent({ releaseId: release.id, type: "page_view", label: "Smartlink page" });
  const cover = mediaAssets.find((asset) => asset.kind === "cover");

  return (
    <main className="shell">
      <section className="section container" style={{ maxWidth: 680 }}>
        <Link className="brand" href="/">
          <span className="brand-mark" />
          <span>{artist.name}</span>
        </Link>
        <div className="panel stack" style={{ marginTop: 28 }}>
          {cover ? <img className="cover-art" src={cover.url} alt={`${release.title} cover`} /> : <div className="cover-art" />}
          <div>
            <p className="eyebrow">Smartlink</p>
            <h1 style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}>{release.title}</h1>
            <p>{release.description}</p>
          </div>
          <SmartlinkActions releaseId={release.id} />
          <div className="grid grid-2">
            <Link className="button secondary" href={`/releases/${release.slug}`}>
              Release page
            </Link>
            <Link className="button secondary" href="/">
              Artist home
            </Link>
          </div>
          <p className="kicker">Clicks are tracked locally so the cockpit can recommend the next campaign action.</p>
        </div>
      </section>
    </main>
  );
}
