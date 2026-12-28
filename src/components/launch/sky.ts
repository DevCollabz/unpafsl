/** Geometry of the night sky and the hill country behind the wreath. */
export const SKY = { width: 1600, height: 900 };
export const HILLS = { width: 1600, height: 300 };

/** Always the same "random" numbers, so the server and the browser draw the same stars. */
function numbers(seed: number) {
  let n = seed;
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
}

/** Stars in three groups that twinkle in turn. The middle stays empty, behind the emblem and the words. */
export const stars = [11, 23, 47].map((seed) => {
  const next = numbers(seed * 7919);
  return Array.from({ length: 60 }, () => ({ x: Math.round(next() * SKY.width), y: Math.round(next() * 640), r: Math.round(8 + next() * 14) / 10 })).filter(
    ({ x, y }) => ((x - 800) / 430) ** 2 + ((y - 420) / 420) ** 2 > 1,
  );
});

/** From the farthest, with one high peak, to the nearest. */
export const hills = [
  "M0 190C120 150 220 120 330 150C440 180 520 130 640 160C760 190 860 170 960 150C1060 130 1140 70 1210 22C1225 12 1240 12 1254 24C1320 80 1400 130 1480 140C1530 146 1570 130 1600 120V300H0Z",
  "M0 150C90 110 170 90 260 130C380 185 470 210 600 205C760 200 840 225 980 215C1120 205 1230 165 1340 175C1440 184 1530 215 1600 205V300H0Z",
  "M0 235C160 205 300 230 460 250C660 274 860 246 1060 256C1260 266 1420 226 1600 244V300H0Z",
];
