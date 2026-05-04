"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./Rating.module.css";

interface RatingProps {
  score: number;
  size?: "small" | "medium" | "large";
  showBar?: boolean;
  showLabel?: boolean;
}

export function Rating({
  score,
  size = "medium",
  showBar = false,
  showLabel = true,
}: RatingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const sizeClass = {
    small: styles.scoreSmall,
    medium: styles.scoreMedium,
    large: styles.scoreLarge,
  };

  return (
    <div className={styles.rating} ref={ref}>
      {showLabel && <span className={styles.label}>Rating</span>}
      <span className={`${styles.score} ${sizeClass[size]}`}>{score}</span>
      <span className={styles.outOf}>/100</span>
      {showBar && (
        <div className={styles.bar}>
          <motion.div
            className={styles.barFill}
            initial={{ width: 0 }}
            animate={isInView ? { width: `${score}%` } : { width: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          />
        </div>
      )}
    </div>
  );
}
