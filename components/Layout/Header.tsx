"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, STYLE_LINKS } from "@/lib/constants";
import styles from "./Header.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stylesOpen, setStylesOpen] = useState(false);
  const [mobileStylesOpen, setMobileStylesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isStyleActive = STYLE_LINKS.some((link) => pathname === link.href);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setStylesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            best<span className={styles.logoAccent}>port</span>wine
          </Link>

          <nav className={styles.nav}>
            <Link
              href="/"
              className={`${styles.navLink} ${
                pathname === "/" ? styles.navLinkActive : ""
              }`}
            >
              Home
            </Link>

            <div
              className={styles.dropdown}
              ref={dropdownRef}
              onMouseEnter={() => setStylesOpen(true)}
              onMouseLeave={() => setStylesOpen(false)}
            >
              <button
                className={`${styles.navLink} ${styles.dropdownTrigger} ${
                  isStyleActive ? styles.navLinkActive : ""
                }`}
                onClick={() => setStylesOpen(!stylesOpen)}
                aria-expanded={stylesOpen}
              >
                Styles
                <svg
                  className={`${styles.chevron} ${stylesOpen ? styles.chevronOpen : ""}`}
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                >
                  <path
                    d="M1 1L5 5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                className={`${styles.dropdownMenu} ${
                  stylesOpen ? styles.dropdownMenuOpen : ""
                }`}
              >
                {STYLE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`${styles.dropdownLink} ${
                      pathname === link.href ? styles.dropdownLinkActive : ""
                    }`}
                    onClick={() => setStylesOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {NAV_LINKS.filter((l) => l.href !== "/").map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${
                  pathname === link.href ? styles.navLinkActive : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            className={`${styles.menuButton} ${
              menuOpen ? styles.menuOpen : ""
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={styles.menuBar} />
            <span className={styles.menuBar} />
            <span className={styles.menuBar} />
          </button>
        </div>
      </header>

      <nav
        className={`${styles.mobileNav} ${
          menuOpen ? styles.mobileNavOpen : ""
        }`}
      >
        <Link
          href="/"
          className={styles.mobileNavLink}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

        <button
          className={`${styles.mobileNavLink} ${styles.mobileDropdownTrigger}`}
          onClick={() => setMobileStylesOpen(!mobileStylesOpen)}
        >
          Styles
          <svg
            className={`${styles.chevron} ${mobileStylesOpen ? styles.chevronOpen : ""}`}
            width="12"
            height="7"
            viewBox="0 0 10 6"
            fill="none"
          >
            <path
              d="M1 1L5 5L9 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {mobileStylesOpen && (
          <div className={styles.mobileStylesList}>
            {STYLE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.mobileStyleLink}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {NAV_LINKS.filter((l) => l.href !== "/").map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={styles.mobileNavLink}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div style={{ height: "var(--header-height)" }} />
    </>
  );
}
