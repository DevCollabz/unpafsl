/** Olive wreath drawn like the one on the UN emblem: two branches with ten pairs of leaves each, one pair per count. */
export const WREATH_SIZE = 400;
export const PAIRS_PER_BRANCH = 10;
/** Leaf pointing right from its stem at 0,0. Also used for the leaves that fly off (LaunchRelease). */
export const LEAF_PATH = "M0 0C9 -13 33 -15 50 0C33 11 11 10 0 0Z";
/** Shaded lower half of the same leaf. */
export const LEAF_SHADE = "M0 0C16 3 34 2 50 0C33 11 11 10 0 0Z";

const RADIUS = 150;
/** Degrees from the bottom of the ring where the first and last leaf of a branch sit. */
const FIRST = 14;
const LAST = 156;

// Rounded so the server and the browser print the same markup.
const r2 = (n: number) => Math.round(n * 100) / 100;

function point(deg: number, radius = RADIUS) {
  const a = (deg * Math.PI) / 180;
  return { x: r2(WREATH_SIZE / 2 + radius * Math.sin(a)), y: r2(WREATH_SIZE / 2 + radius * Math.cos(a)) };
}

/** Right-hand branch, bottom to top: at each step one leaf leans outwards and one inwards. The left-hand branch is this one mirrored. */
export const branchLeaves = Array.from({ length: PAIRS_PER_BRANCH }, (_, i) => {
  const deg = FIRST + ((LAST - FIRST) * i) / (PAIRS_PER_BRANCH - 1);
  const { x, y } = point(deg);
  const size = r2(1.02 - i * 0.02);
  return [36, -36].map((lean) => `translate(${x} ${y}) rotate(${r2(-deg + lean)}) scale(${size})`);
});

const start = point(-9, RADIUS + 5);
const end = point(LAST);
export const branchStem = `M${start.x} ${start.y}A${RADIUS} ${RADIUS} 0 0 0 ${end.x} ${end.y}`;
