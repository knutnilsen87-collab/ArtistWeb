"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMusicStore } from "../../lib/musicStore";
import styles from "./artist.module.css";

export function StickyPlayer() {
  const {
    currentTrack,
    isPlaying,
    volume,
    accentColor,
    togglePlay,
    setProgress,
    setVolume,
    setAccentColor,
  } = useMusicStore();

  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceConnectedRef = useRef(false);
  const rafRef = useRef<number>(0);
  const hoverXRef = useRef(-1);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isFloat, setIsFloat] = useState(false);

  const progress = duration > 0 ? currentTime / duration : 0;

  // Track change: update src and auto-play
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.audioUrl) return;
    audio.src = currentTrack.audioUrl;
    audio.currentTime = 0;
    setCurrentTime(0);
    audio.play().catch(() => {});
  }, [currentTrack?.id]);

  // Play/pause sync
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.audioUrl) return;
    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  // Volume sync
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // Float mode: hide sticky player when music section is not visible
  useEffect(() => {
    if (!currentTrack) return;
    const section = document.getElementById("music");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsFloat(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [currentTrack]);

  // Dominant color extraction from cover art
  useEffect(() => {
    if (!currentTrack?.coverUrl) {
      setAccentColor("#00d4ff");
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 10;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, 10, 10);
      const [r, g, b] = ctx.getImageData(5, 5, 1, 1).data;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      // Only use if image is saturated enough; otherwise keep cyan
      if (max - min > 40 && max > 80) {
        setAccentColor(`rgb(${r},${g},${b})`);
      } else {
        setAccentColor("#00d4ff");
      }
    };
    img.onerror = () => setAccentColor("#00d4ff");
    img.src = currentTrack.coverUrl;
  }, [currentTrack?.coverUrl, setAccentColor]);

  // Init Web Audio API (must be called from user gesture)
  function initAudio() {
    const audio = audioRef.current;
    if (!audio) return;

    if (sourceConnectedRef.current) {
      audioCtxRef.current?.resume().catch(() => {});
      return;
    }

    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    const source = ctx.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(ctx.destination);
    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    sourceConnectedRef.current = true;
  }

  // Canvas draw loop
  useEffect(() => {
    if (!isPlaying) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    function draw() {
      const canvas = canvasRef.current;
      const analyser = analyserRef.current;

      if (!canvas) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      const ctx2d = canvas.getContext("2d");
      if (!ctx2d) return;

      const audio = audioRef.current;
      const fill = progressFillRef.current;

      // Fallback static waveform when analyser not yet connected
      if (!analyser) {
        const staticBars = 64;
        const bw = (canvas.width / staticBars) - 1;
        const prog = audio && audio.duration ? audio.currentTime / audio.duration : 0;
        const progX = prog * canvas.width;
        ctx2d.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < staticBars; i++) {
          const x = i * (bw + 1);
          const h = Math.max(4, Math.sin((i / staticBars) * Math.PI) * canvas.height * 0.6 + Math.random() * 4);
          ctx2d.fillStyle = x < progX ? "rgba(0,212,255,0.5)" : "rgba(255,255,255,0.12)";
          ctx2d.fillRect(x, canvas.height - h, bw, h);
        }
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      const bufLen = analyser.frequencyBinCount;
      const data = new Uint8Array(bufLen);
      analyser.getByteFrequencyData(data);

      const prog = audio && audio.duration ? audio.currentTime / audio.duration : 0;
      const progX = prog * canvas.width;

      // Kick drum energy: average of first 3 low-freq bins
      const kick = (data[0] + data[1] + data[2]) / (3 * 255);

      // Update progress fill glow directly via DOM (avoids re-render)
      if (fill) {
        fill.style.width = `${prog * 100}%`;
        fill.style.boxShadow = `0 0 ${8 + kick * 18}px ${accentColor}`;
      }

      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      const bw = Math.max(1, canvas.width / bufLen - 1);

      for (let i = 0; i < bufLen; i++) {
        const x = i * (bw + 1);
        const bh = Math.max(2, (data[i] / 255) * canvas.height);
        const underHover = hoverXRef.current >= x && hoverXRef.current < x + bw;
        const isPast = x < progX;

        if (underHover) {
          ctx2d.fillStyle = `rgba(0,212,255,${0.9 + kick * 0.1})`;
        } else if (isPast) {
          ctx2d.fillStyle = "rgba(0,212,255,0.5)";
        } else {
          ctx2d.fillStyle = "rgba(255,255,255,0.14)";
        }
        ctx2d.fillRect(x, canvas.height - bh, bw, bh);
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPlaying, accentColor]);

  // Resize canvas to match physical pixels
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    function sizeCanvas() {
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = canvas!.clientWidth * dpr;
      canvas!.height = canvas!.clientHeight * dpr;
    }
    sizeCanvas();
    const ro = new ResizeObserver(sizeCanvas);
    ro.observe(canvas);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  function handlePlay() {
    initAudio();
    togglePlay();
  }

  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const audio = audioRef.current;
    if (!canvas || !audio || !audio.duration) return;
    const rect = canvas.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
  }

  function handleCanvasMouseMove(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    hoverXRef.current = (e.clientX - rect.left) * dpr;
  }

  const playerStyle = { "--accent": accentColor } as React.CSSProperties;

  return (
    <>
      {/* Audio element always mounted to survive UI mode switches */}
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrentTime(t);
          setProgress(t / (e.currentTarget.duration || 1));
        }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => useMusicStore.getState().togglePlay()}
      />

      {/* Theater / expanded mode */}
      <AnimatePresence>
        {expanded && currentTrack && (
          <motion.div
            className={styles.theater}
            style={playerStyle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button className={styles.theaterClose} onClick={() => setExpanded(false)}>
              CLOSE ✕
            </button>
            {currentTrack.coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className={styles.theaterArt}
              />
            ) : (
              <div className={styles.theaterArtPlaceholder} />
            )}
            <h2 className={styles.theaterTitle}>{currentTrack.title}</h2>
            <p className={styles.theaterArtist}>{currentTrack.artist}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Float / sticky player toggle */}
      {currentTrack && (
        <AnimatePresence mode="wait">
          {isFloat ? (
            <motion.button
              key="float"
              className={styles.playerFloat}
              style={playerStyle}
              onClick={() => setIsFloat(false)}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              aria-label="Restore player"
            >
              {currentTrack.coverUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentTrack.coverUrl}
                  className={styles.playerFloatImg}
                  alt=""
                />
              ) : (
                <span className={styles.playerFloatPlaceholder}>◉</span>
              )}
            </motion.button>
          ) : (
            <motion.div
              key="player"
              className={styles.player}
              style={playerStyle}
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Luminous progress line */}
              <div className={styles.playerProgress}>
                <div
                  ref={progressFillRef}
                  className={styles.playerProgressFill}
                  style={{ width: `${progress * 100}%` }}
                />
              </div>

              <div className={styles.playerInner}>
                {/* Left: art + meta */}
                <div className={styles.playerLeft}>
                  {currentTrack.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={currentTrack.coverUrl}
                      className={styles.playerArt}
                      alt=""
                    />
                  ) : (
                    <div className={styles.playerArtPlaceholder} />
                  )}
                  <div className={styles.playerMeta}>
                    <div className={styles.playerTitle}>{currentTrack.title}</div>
                    <div className={styles.playerArtist}>{currentTrack.artist}</div>
                  </div>
                </div>

                {/* Center: waveform canvas + controls */}
                <div className={styles.playerCenter}>
                  <canvas
                    ref={canvasRef}
                    className={styles.waveformCanvas}
                    onClick={handleCanvasClick}
                    onMouseMove={handleCanvasMouseMove}
                    onMouseLeave={() => { hoverXRef.current = -1; }}
                    aria-label="Audio waveform – click to seek"
                  />
                  <div className={styles.playerControls}>
                    <button className={styles.controlButton} aria-label="Previous">⏮</button>
                    <button
                      className={styles.playButton}
                      onClick={handlePlay}
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? "⏸" : "▶"}
                    </button>
                    <button className={styles.controlButton} aria-label="Next">⏭</button>
                  </div>
                </div>

                {/* Right: volume + expand */}
                <div className={styles.playerRight}>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className={styles.volumeSlider}
                    aria-label="Volume"
                  />
                  <button
                    className={styles.expandButton}
                    onClick={() => setExpanded(true)}
                    aria-label="Theater mode"
                  >
                    ↗
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
