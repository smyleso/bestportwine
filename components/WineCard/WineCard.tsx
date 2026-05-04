"use client";

import Link from "next/link";
import { Wine } from "@/lib/types";
import { CATEGORY_DISPLAY } from "@/lib/constants";
import styles from "./WineCard.module.css";

interface WineCardProps {
  wine: Wine;
  rank?: number;
  variant?: "grid" | "ranked";
}

export function WineCard({ wine, rank, variant = "grid" }: WineCardProps) {
  const categoryInfo = CATEGORY_DISPLAY[wine.category];

  return (
    <Link
      href={`/${wine.category}/${wine.slug}`}
      className={`${styles.card} ${variant === "ranked" ? styles.ranked : ""}`}
    >
      <div className={styles.imageWrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={wine.image}
          alt={wine.name}
          className={styles.bottleImage}
          loading="lazy"
        />
        <span className={styles.categoryBadge}>
          {categoryInfo?.shortLabel || wine.category}
        </span>
        {rank && <span className={styles.rankNumber}>#{rank}</span>}
      </div>

      <div className={styles.content}>
        <span className={styles.producer}>{wine.producer}</span>
        <h3 className={styles.name}>{wine.name}</h3>
        <p className={styles.description}>{wine.whyWeLoveIt}</p>

        <div className={styles.meta}>
          <span className={styles.price}>
            <span className={styles.priceValue}>
              ${wine.priceRange.low}
            </span>
            {wine.priceRange.high > wine.priceRange.low &&
              ` – $${wine.priceRange.high}`}
          </span>
          <span className={styles.cta}>
            Read Review <span className={styles.arrow}>&rarr;</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
