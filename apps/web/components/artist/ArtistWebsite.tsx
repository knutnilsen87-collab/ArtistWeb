"use client";

import type { CSSProperties } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { VinylCarousel } from "./VinylCarousel";
import { StickyPlayer } from "./StickyPlayer";
import { useMusicStore, type Track } from "../../lib/musicStore";
import type { PublicVinylItem } from "@aww/domain";
import styles from "./artist.module.css";

function toTrack(item: PublicVinylItem): Track {
  return {
    id: item.id,
    title: item.title,
    artist: item.artistName,
    coverUrl: item.coverUrl ?? "",
    audioUrl: item.audioUrl,
    glowColor: item.glowColor,
  };
}

export function ArtistWebsite({ items }: { items: PublicVinylItem[] }) {
  const accentColor = useMusicStore((s) => s.accentColor);
  const tracks = items.map(toTrack);

  const siteStyle: CSSProperties = {
    ["--bg" as string]: "#0a0a0f",
    ["--cyan" as string]: "#00d4ff",
    ["--magenta" as string]: "#ff00ff",
    ["--glass" as string]: "rgba(255,255,255,0.04)",
    ["--blur" as string]: "blur(20px)",
    ["--blur-heavy" as string]: "blur(40px)",
    ["--font" as string]: "var(--font-montserrat), 'Montserrat', sans-serif",
    ["--tracking" as string]: "3px",
    ["--accent" as string]: accentColor,
  };

  return (
    <div className={styles.site} style={siteStyle}>
      <Navbar />
      <Hero />
      <VinylCarousel tracks={tracks} />
      <StickyPlayer />
    </div>
  );
}
