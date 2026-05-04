import Link from "next/link";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              best<span className={styles.logoAccent}>port</span>wine
            </div>
            <p className={styles.brandText}>
              Expert port wine reviews, tasting notes, and buying guides. We
              help you discover exceptional port wines for every palate and
              budget.
            </p>
          </div>

          <div className={styles.column}>
            <h4>Categories</h4>
            <ul>
              <li><Link href="/tawny-port">Tawny Port</Link></li>
              <li><Link href="/vintage-port">Vintage Port</Link></li>
              <li><Link href="/ruby-port">Ruby Port</Link></li>
              <li><Link href="/lbv-port">LBV Port</Link></li>
              <li><Link href="/colheita-port">Colheita Port</Link></li>
              <li><Link href="/white-port">White Port</Link></li>
              <li><Link href="/rose-port">Ros&eacute; Port</Link></li>
              <li><Link href="/crusted-port">Crusted Port</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Guides</h4>
            <ul>
              <li><Link href="/guides/how-to-drink-port-wine">How to Drink Port</Link></li>
              <li><Link href="/guides/port-wine-for-beginners">For Beginners</Link></li>
              <li><Link href="/guides/tawny-vs-ruby-port">Tawny vs Ruby</Link></li>
              <li><Link href="/guides/port-wine-food-pairing">Food Pairing</Link></li>
              <li><Link href="/guides/how-port-wine-is-made">How It&apos;s Made</Link></li>
              <li><Link href="/guides/storing-and-decanting-port">Storing &amp; Decanting</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Shop by Price</h4>
            <ul>
              <li><Link href="/best-port-wine-under-20">Under $20</Link></li>
              <li><Link href="/best-port-wine-under-30">Under $30</Link></li>
              <li><Link href="/best-port-wine-under-50">Under $50</Link></li>
              <li><Link href="/best-port-wine-under-100">Under $100</Link></li>
            </ul>
            <h4 style={{ marginTop: "var(--space-xl)" }}>More</h4>
            <ul>
              <li><Link href="/find-your-port">Wine Finder Quiz</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} bestportwine.com. All rights
            reserved.
          </p>
          <p className={styles.disclaimer}>
            We may earn a commission when you buy through our links, at no
            extra cost to you. This helps us maintain this site and continue
            providing free reviews.
          </p>
        </div>
      </div>
    </footer>
  );
}
