'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { navItems } from '@/lib/data';
import Clock from './Clock';
import ThemeSwitcher from './ThemeSwitcher';
import { useTheme } from './ThemeProvider';
import styles from './hud.module.css';

export default function HudHeader() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    if (nav.scrollWidth <= nav.clientWidth) return;
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (active) {
      nav.scrollLeft = Math.max(0, active.offsetLeft - 12);
    }
  }, [pathname]);

  return (
    <header className={styles.header} data-theme-name={theme}>
      <p className={styles.classStrip}>
        <span>Project Dossier // Monolith</span>
        <span>Classification: Declassified</span>
        <span>Ref. MNL-09 / Filed 2026</span>
      </p>

      <div className={styles.brand}>
        <Link href="/" className={styles.wordmark} aria-label="Monolith — home">
          Monolith
        </Link>
        <span className={styles.brandSub}>Monolith — Spatial &amp; Architectural Practice</span>
        <span className={styles.brandMeta}>
          <span className="plus">+</span> /01 Spatial &amp;
          <br />
          Architectural Practice
        </span>
        <span className={styles.brandClock}>
          <Clock />
        </span>
      </div>

      <div className={`${styles.meta} ${styles.coords}`}>
        <span className="lbl">LOC_COORDINATES</span>
        <span className="monoSm">55°45&apos;N 37°37&apos;E</span>
      </div>

      <div className={`${styles.meta} ${styles.chrono}`}>
        <span className="lbl">CHRONO_UTC</span>
        <span className="monoSm">
          <Clock />
        </span>
      </div>

      <div className={styles.navWrap}>
        <nav className={styles.nav} aria-label="Primary" ref={navRef}>
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <span className={styles.navIndex}>{item.index}</span>
                <span className={styles.navRoman} aria-hidden="true">
                  {item.roman}
                </span>
                <span className={styles.navShort}>{item.short}</span>
                <span className={styles.navLabel}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className={styles.themeSlot}>
          <ThemeSwitcher />
        </div>
      </div>

      <div className={`${styles.meta} ${styles.gpu}`}>
        <span className="lbl">GPU:</span>
        <span className={styles.gpuValue}>
          <span className="plus">+</span> ACCELERATED
          <br />
          [CSS/SVG]
        </span>
      </div>

      <div className={styles.headerRight}>
        <Link href="/practice#inquiry" className={styles.cta}>
          <span>
            Inquire
            <br />/ Brief
          </span>
          <span aria-hidden="true">→</span>
        </Link>

        <Link href="/practice#team" className={styles.avatar} aria-label="Studio profile and team" />
      </div>
    </header>
  );
}
