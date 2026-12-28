import type { CSSProperties } from "react";
import { DoveRelease } from "./DoveRelease";
import styles from "./olive.module.css";
import { HILLS, hills, SKY, stars } from "./sky";
import type { OliveProps } from "./types";
import { branchLeaves, branchStem, LEAF_PATH, LEAF_SHADE, WREATH_SIZE } from "./wreath";

/** The olive wreath of the emblem fills with leaves while night turns to day, then opens like a window onto the home page. */
export function Olive({ phase, lit, emblem, words, address, number }: OliveProps) {
  const branch = (
    <>
      <path d={branchStem} className={styles.stem} />
      {branchLeaves.map((pair, i) =>
        pair.map((transform) => (
          <g key={transform} transform={transform}>
            <g className={styles.leaf} data-lit={i < lit || undefined} style={{ "--step": i } as CSSProperties}>
              <path d={LEAF_PATH} fill="#fff" />
              <path d={LEAF_SHADE} className={styles.shade} />
            </g>
          </g>
        )),
      )}
    </>
  );

  return (
    <div className={styles.olive}>
      <div className={styles.sky}>
        <div className={styles.day} />
        <svg viewBox={`0 0 ${SKY.width} ${SKY.height}`} preserveAspectRatio="xMidYMin slice" aria-hidden className={styles.stars}>
          {stars.map((group, i) => (
            <g key={i}>
              {group.map(({ x, y, r }) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
              ))}
            </g>
          ))}
        </svg>
        <div className={styles.sunrise} />
        <svg viewBox={`0 0 ${HILLS.width} ${HILLS.height}`} preserveAspectRatio="xMaxYMax slice" aria-hidden className={styles.hills}>
          {hills.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </div>

      <div className={styles.wreath}>
        <svg viewBox={`0 0 ${WREATH_SIZE} ${WREATH_SIZE}`} aria-hidden className={styles.branches}>
          <g>{branch}</g>
          <g transform={`matrix(-1 0 0 1 ${WREATH_SIZE} 0)`}>{branch}</g>
        </svg>
        <div className={styles.emblem}>{emblem}</div>
        <div className={styles.count}>{number}</div>
      </div>

      <div className={styles.intro}>{words}</div>
      {address && (
        <p aria-hidden className={styles.address}>
          {[...address].map((letter, i) => (
            <span key={i} style={{ "--step": i } as CSSProperties}>
              {letter}
            </span>
          ))}
        </p>
      )}
      {(phase === "opening" || phase === "open") && <DoveRelease />}
    </div>
  );
}
