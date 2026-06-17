"use client";

import { useState } from "react";
import styles from "./artist.module.css";

const NAV_LINKS = ["HOME", "TOUR", "MUSIC", "MERCH", "COMMUNITY"] as const;

export function Navbar() {
  // No scroll on this page; border appears only if someone manages to scroll
  const [scrolled] = useState(false);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}>
      <ul className={styles.navLinks}>
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} className={styles.navLink}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
