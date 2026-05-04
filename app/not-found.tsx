import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.text}>
          This bottle seems to have gone missing from the cellar. Try browsing
          our categories or searching for a specific wine.
        </p>
        <div className={styles.links}>
          <Link href="/" className={`${styles.link} ${styles.linkPrimary}`}>
            Go Home
          </Link>
          <Link href="/tawny-port" className={styles.link}>
            Tawny Port
          </Link>
          <Link href="/vintage-port" className={styles.link}>
            Vintage Port
          </Link>
          <Link href="/find-your-port" className={styles.link}>
            Wine Finder
          </Link>
        </div>
      </div>
    </div>
  );
}
