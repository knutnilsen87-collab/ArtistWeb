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
      <section className="section container" style={{ maxWidth: 620 }}>
        <Link className="brand" href="/">
          <span className="brand-mark" />
          <span>{artist.name}</span>
        </Link>
        <div className="panel grid" style={{ marginTop: 32 }}>
          {cover ? <img className="media-preview" src={cover.url} alt={`${release.title} cover`} /> : null}
          <p className="eyebrow">Smartlink</p>
          <h1 style={{ fontSize: "clamp(2.4rem, 7vw, 4.5rem)" }}>{release.title}</h1>
          <p>{release.description}</p>
          <SmartlinkActions releaseId={release.id} />
          <Link className="button secondary" href={`/releases/${release.slug}`}>
            <span aria-hidden="true">play</span>
            Release page
          </Link>
        </div>
      </section>
    </main>
  );
}
