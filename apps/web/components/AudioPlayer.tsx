"use client";

import { type CSSProperties, useRef, useState } from "react";

const bars = [32, 54, 38, 74, 46, 88, 58, 42, 68, 92, 44, 62, 36, 82, 52, 70, 48, 90, 56, 40, 76, 50];
type WaveStyle = CSSProperties & { "--h": string };

export function AudioPlayer({
  src,
  releaseId,
  sourceType = "release",
  sourceId,
  title = "Echo Groove signal",
  compact = false,
}: {
  src?: string;
  releaseId: string;
  sourceType?: "audio_track" | "release";
  sourceId?: string;
  title?: string;
  compact?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio || !src) return;
    if (audio.paused) {
      await audio.play();
      setPlaying(true);
      await fetch("/api/analytics", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ releaseId: sourceType === "release" ? releaseId : undefined, sourceType, sourceId: sourceId || releaseId, type: "audio_play", label: "Audio play" }),
      });
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <div className={compact ? "mini-player" : "mini-player"}>
      <div className="player-top">
        <div>
          <p className="eyebrow">Persistent player</p>
          <h3>{title}</h3>
          <p className="kicker">{src ? (playing ? "Playing now" : "Ready to play") : "Upload audio to unlock playback"}</p>
        </div>
        <button className="button" onClick={toggle} aria-label={playing ? "Pause track" : "Play track"} disabled={!src}>
          <span className="icon" aria-hidden="true">
            {playing ? "II" : ">"}
          </span>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="waveform" aria-label="Audio waveform preview">
        {bars.map((height, index) => (
          <span key={`${height}-${index}`} style={{ "--h": `${playing ? height : Math.max(18, height - 20)}%` } as WaveStyle} />
        ))}
      </div>
      {src ? (
        <audio ref={audioRef} src={src} className="audio-player" controls onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      ) : null}
    </div>
  );
}
