import Link from "next/link";
import styles from "./CategoryCard.module.css";

interface CategoryCardProps {
  name: string;
  slug: string;
  description: string;
  wineCount: number;
  color: string;
}

export function CategoryCard({
  name,
  slug,
  description,
  wineCount,
  color,
}: CategoryCardProps) {
  return (
    <Link href={`/${slug}`} className={styles.card}>
      <div
        className={styles.cardBg}
        style={{
          background: `linear-gradient(135deg, ${color}, transparent)`,
        }}
      />
      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <span className={styles.count}>
          {wineCount} wine{wineCount !== 1 ? "s" : ""} reviewed
        </span>
        <p className={styles.description}>{description}</p>
      </div>
      <span className={styles.arrow}>&rarr;</span>
    </Link>
  );
}
