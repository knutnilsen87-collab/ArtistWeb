"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import styles from "./artist.module.css";

export function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setRotY(((e.clientX - cx) / rect.width) * 10);
    setRotX(-((e.clientY - cy) / rect.height) * 10);
  }

  return (
    <section className={styles.hero} id="home">
      <motion.div
        ref={wrapperRef}
        className={styles.heroInner}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { setRotX(0); setRotY(0); setHovered(false); }}
        onMouseEnter={() => setHovered(true)}
        animate={{ rotateX: rotX, rotateY: rotY, scale: hovered ? 1.03 : 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
        style={{ perspective: "900px" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero.png"
          alt="Echo Groove"
          className={`${styles.heroImage} ${hovered ? styles.heroImageHovered : ""}`}
          loading="eager"
        />
      </motion.div>
    </section>
  );
}
