"use client";

import { useState, useMemo } from "react";
import { Wine } from "@/lib/types";
import { WineCard } from "@/components/WineCard/WineCard";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import styles from "./WineGrid.module.css";

interface WineGridProps {
  wines: Wine[];
  variant?: "grid" | "ranked";
  showControls?: boolean;
}

type SortOption = "rating" | "price-low" | "price-high" | "name";

export function WineGrid({
  wines,
  variant = "grid",
  showControls = false,
}: WineGridProps) {
  const [sort, setSort] = useState<SortOption>("rating");

  const sortedWines = useMemo(() => {
    const sorted = [...wines];
    switch (sort) {
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      case "price-low":
        return sorted.sort((a, b) => a.priceRange.low - b.priceRange.low);
      case "price-high":
        return sorted.sort((a, b) => b.priceRange.low - a.priceRange.low);
      case "name":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
  }, [wines, sort]);

  return (
    <>
      {showControls && (
        <div className={styles.controls}>
          <span className={styles.resultCount}>
            {wines.length} wine{wines.length !== 1 ? "s" : ""}
          </span>
          <select
            className={styles.sortSelect}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
          >
            <option value="rating">Sort by Rating</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      )}

      <div
        className={variant === "grid" ? styles.grid : styles.list}
      >
        {sortedWines.map((wine, index) => (
          <AnimatedSection key={wine.slug} delay={index * 0.05}>
            <WineCard
              wine={wine}
              rank={variant === "ranked" ? index + 1 : undefined}
              variant={variant}
            />
          </AnimatedSection>
        ))}
      </div>
    </>
  );
}
