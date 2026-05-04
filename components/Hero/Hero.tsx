"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.vignetteTop} />
      <div className={styles.vignetteBottom} />

      <div className={styles.content}>
        <motion.span
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Expert Reviews &amp; Buying Guides
        </motion.span>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          The Best{" "}
          <span className={styles.titleAccent}>Port Wine</span>
          <br />
          for Every Palate
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          From rich vintage ports to elegant aged tawnies, discover
          expertly reviewed bottles with detailed tasting notes, food
          pairings, and the best places to buy online.
        </motion.p>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/find-your-port" className={styles.ctaPrimary}>
            Find Your Perfect Port
          </Link>
          <Link href="/tawny-port" className={styles.ctaSecondary}>
            Browse by Category
          </Link>
        </motion.div>
      </div>

      <div className={styles.decoration} aria-hidden="true">
        <svg viewBox="0 0 200 300" fill="currentColor" opacity="0.5">
          <ellipse cx="100" cy="60" rx="45" ry="55" />
          <rect x="95" y="115" width="10" height="80" />
          <ellipse cx="100" cy="210" rx="60" ry="12" />
        </svg>
      </div>
    </section>
  );
}
