"use client";

import { useEffect, useRef } from "react";
import { DOVE_BODY, DOVE_WING } from "./dove";
import styles from "./launch.module.css";
import { LEAF_PATH } from "./wreath";

/** Milliseconds after the screen starts to open. */
export const LET_GO = 1250;
const LASTS = 5800;

const BLUES = ["#ffffff", "#aee0f4", "#2fb1e4", "#0083bc"];
const between = (a: number, b: number) => a + Math.random() * (b - a);
const many = <T,>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));

interface Space {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** The shorter side of the screen. */
  unit: number;
}
/** Draws one moment, `s` seconds after everything was let go. `fade` goes from 1 to 0 in the last second. */
type Scene = (s: number, fade: number) => void;

function dovePainter({ ctx }: Space) {
  const body = new Path2D(DOVE_BODY);
  const wing = new Path2D(DOVE_WING);
  return (x: number, y: number, size: number, flap: number, tilt: number, left = false) => {
    const k = size / 100;
    ctx.save();
    ctx.translate(x, y - flap * size * 0.04);
    ctx.scale(left ? -k : k, k);
    ctx.rotate(tilt);
    // Far wing first, a little darker, then the body and the near wing.
    ctx.fillStyle = "#aee0f4";
    ctx.save();
    ctx.translate(7, -1);
    ctx.scale(0.92, 0.25 + 0.75 * flap);
    ctx.fill(wing);
    ctx.restore();
    ctx.fillStyle = "#ffffff";
    ctx.fill(body);
    ctx.fillStyle = "#eef8fd";
    ctx.scale(1, 0.2 + 0.85 * flap);
    ctx.fill(wing);
    ctx.restore();
  };
}

/** Olive leaves burst from the wreath and a flock of doves rises to both sides. */
function doves(space: Space): Scene {
  const { ctx, width, height, unit } = space;
  const paint = dovePainter(space);
  const leaf = new Path2D(LEAF_PATH);
  const ring = Math.min(width * 0.86, height * 0.74) * 0.36;
  const flock = many(11, (i) => ({
    delay: i * 0.11,
    vx: (i % 2 ? 1 : -1) * between(0.1, 0.42) * width,
    vy: -between(0.2, 0.38) * height,
    size: between(0.1, 0.19) * unit,
    beat: between(9, 13),
    phase: between(0, 6),
  }));
  const leaves = many(80, (i) => ({
    angle: between(0, Math.PI * 2),
    speed: between(0.25, 1.1) * unit,
    size: between(0.03, 0.06) * unit,
    spin: between(-3, 3),
    turn: between(0, Math.PI * 2),
    colour: BLUES[i % BLUES.length],
  }));
  return (s, fade) => {
    ctx.globalAlpha = fade;
    const reach = 1 - Math.exp(-1.9 * s);
    for (const l of leaves) {
      const r = ring + l.speed * reach;
      const k = l.size / 50;
      ctx.save();
      ctx.translate(width / 2 + Math.cos(l.angle) * r + Math.sin(s * 2 + l.turn) * 0.02 * unit, height / 2 + Math.sin(l.angle) * r + 0.045 * height * s * s);
      ctx.rotate(l.turn + l.spin * s);
      ctx.scale(k, k * Math.cos(s * 3 + l.turn));
      ctx.fillStyle = l.colour;
      ctx.fill(leaf);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    for (const d of flock) {
      const t = s - d.delay;
      if (t <= 0) continue;
      const x = width / 2 + d.vx * t * (0.45 + 0.17 * t);
      const y = height / 2 + ring * 0.5 + d.vy * t * (0.5 + 0.2 * t);
      paint(x, y, d.size * Math.min(1, 0.25 + t * 0.9), Math.sin(d.phase + t * d.beat), -0.42, d.vx < 0);
    }
  };
}

/** The doves and leaves over the home page while the wreath opens, drawn on one canvas. */
export function DoveRelease() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const scene = doves({ ctx, width, height, unit: Math.min(width, height) });

    const began = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const elapsed = now - began - LET_GO;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (elapsed > LASTS) return;
      if (elapsed >= 0) scene(elapsed / 1000, Math.min(1, (LASTS - elapsed) / 1000));
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} aria-hidden className={styles.release} />;
}
