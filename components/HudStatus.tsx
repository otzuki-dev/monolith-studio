import styles from './hud.module.css';

export default function HudStatus() {
  return (
    <footer className={styles.status}>
      <div className={styles.statusLeft}>
        <span className={styles.statusStrong}>
          <span className="plus">+</span> SYSTEM: OPERATIONAL
        </span>
        <span className={styles.statusSep} aria-hidden="true">
          //
        </span>
        <span className={styles.statusHideSm}>SYS_FRAME: 60FPS</span>
        <span className={styles.statusSep} aria-hidden="true">
          //
        </span>
        <span className={styles.statusHideSm}>SCALE 1:100 METRIC</span>
      </div>
      <div className={styles.statusRight}>
        <span className={styles.statusHideMd}>GRID SNAP: 4PX DETERMINISTIC</span>
        <span className={styles.statusSep} aria-hidden="true">
          //
        </span>
        <span className={styles.statusStrong}>© MONOLITH STUDIO MMXXVI</span>
      </div>
      <span className={styles.statusAltLeft}>Monolith — Spatial &amp; Architectural Practice</span>
      <span className={styles.statusAltRight}>Oslo / Kyoto / Zurich — MMXXVI</span>
      <span className={styles.conceptBadge}>Concept · Fictional demo data</span>
    </footer>
  );
}
