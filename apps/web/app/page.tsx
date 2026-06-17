import { getDashboard, getPublicVinylItems, recordEvent } from "@/lib/store";
import { ArtistWebsite } from "@/components/artist/ArtistWebsite";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [items] = await Promise.all([
    getPublicVinylItems(),
    recordEvent({ type: "page_view", label: "Public homepage" }),
  ]);

  return <ArtistWebsite items={items} />;
}
