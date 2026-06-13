"use client";

import { useRef, useState } from "react";

export function AudioPlayer({ src, releaseId }: { src?: string; releaseId: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  if (!src) {
    return <p>No audio uploaded yet.</p>;
  }

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await audio.play();
      setPlaying(true);
      await fetch("/api/analytics", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ releaseId, type: "audio_play", label: "Audio play" }),
      });
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="card">
      <div className="toolbar">
        <button className="button" onClick={toggle} aria-label={playing ? "Pause track" : "Play track"}>
          <span aria-hidden="true">{playing ? "II" : ">"}</span>
          {playing ? "Pause" : "Play"}
        </button>
        <span className="badge">Persistent player ready</span>
      </div>
      <audio ref={audioRef} src={src} className="audio-player" controls onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
    </div>
  );
}
