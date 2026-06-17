"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import { useMusicStore, type Track } from "../../lib/musicStore";
import styles from "./artist.module.css";

const FALLBACK_TRACKS: Track[] = Array.from({ length: 4 }, (_, i) => ({
  id: `fallback-${i}`,
  title: `LÅT ${i + 1}`,
  artist: "Echo Groove",
  coverUrl: "",
  audioUrl: "",
}));

export function VinylCarousel({ tracks }: { tracks: Track[] }) {
  const { setTrack, currentTrack } = useMusicStore();
  const displayTracks = tracks.length > 0 ? tracks : FALLBACK_TRACKS;

  return (
    <section className={styles.carousel} id="music">
      <div className={styles.carouselTrack}>
        {displayTracks.map((track) => (
          <VinylItem
            key={track.id}
            track={track}
            isActive={currentTrack?.id === track.id}
            onClick={() => { if (track.audioUrl) setTrack(track); }}
          />
        ))}
      </div>
    </section>
  );
}

function VinylItem({
  track,
  isActive,
  onClick,
}: {
  track: Track;
  isActive: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const rotation = useMotionValue(0);

  useEffect(() => {
    if (!hovered && !isActive) return;
    let rafId: number;
    const spin = () => {
      rotation.set((rotation.get() + 0.3) % 360);
      rafId = requestAnimationFrame(spin);
    };
    rafId = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(rafId);
  }, [hovered, isActive, rotation]);

  return (
    <div className={styles.vinylSnapItem}>
      <motion.div
        className={styles.vinylItem}
        onClick={onClick}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <div
          className={styles.vinylContainer}
          style={{
            boxShadow:
              hovered || isActive
                ? `0 0 20px var(--cyan), 0 0 40px rgba(0,212,255,0.2)`
                : "none",
          }}
        >
          <motion.div
            className={`${styles.vinylDisc} ${hovered || isActive ? styles.vinylDiscHovered : ""}`}
            style={{ rotate: rotation }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/vinyl-base.png"
              alt=""
              className={styles.vinylDiscImg}
              loading="lazy"
            />
            {track.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={track.coverUrl}
                alt={track.title}
                className={styles.vinylDiscCenter}
                loading="lazy"
              />
            )}
          </motion.div>
        </div>
        <p
          className={`${styles.vinylLabel} ${isActive ? styles.vinylLabelActive : ""}`}
        >
          {track.title}
        </p>
      </motion.div>
    </div>
  );
}
