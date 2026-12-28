"use client";

import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { localizedPath, type Locale } from "@/i18n/routing";
import { LET_GO } from "./DoveRelease";
import styles from "./launch.module.css";
import { Olive } from "./Olive";
import { playLaunchSound } from "./sound";
import type { Phase } from "./types";

/** One count for each pair of leaves on the wreath's branches. */
const COUNT_FROM = 10;
const SECOND = 1000;
/** Milliseconds after the count ends; the CSS animations use the same times. */
const ALIGHT = 5200;
const OPENED = ALIGHT + 3000;
const FINISHED = ALIGHT + 8000;

/** Shown under the emblem when the count is over. */
const ADDRESS = "www.unpafsl.lk";

/** Kept while the visitor moves around the site, so Back never brings the launch screen up again. Opening /launch afresh resets it. */
const session = { launched: false };

/** Started by the click on the button, because browsers allow sound only then. Without sound the launch goes on as usual. */
function startSound() {
  try {
    const clicked = performance.now();
    const audio = new AudioContext();
    audio.resume().catch(() => {});
    const times = {
      second: SECOND / 1000,
      alight: (COUNT_FROM * SECOND) / 1000,
      opening: (COUNT_FROM * SECOND + ALIGHT) / 1000,
      doves: (COUNT_FROM * SECOND + ALIGHT + LET_GO) / 1000,
    };
    // The audio clock stands still until the speakers are ready. The numbers do not wait for it.
    const begin = () => {
      if (audio.state === "closed") return;
      if (audio.currentTime === 0) window.setTimeout(begin, 20);
      else playLaunchSound(audio, times, (performance.now() - clicked) / 1000 + (audio.outputLatency || 0));
    };
    begin();
    return audio;
  } catch {
    return null;
  }
}

/**
 * Full-screen launch over the real home page, which is already loaded underneath,
 * so nothing has to be fetched once the button is pressed.
 */
export function LaunchScreen() {
  const t = useTranslations("launch");
  const th = useTranslations("home");
  const locale = useLocale() as Locale;
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const sound = useRef<AudioContext | null>(null);
  const [phase, setPhase] = useState<Phase>(() => (session.launched ? "gone" : "ready"));
  const [count, setCount] = useState(COUNT_FROM);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      void sound.current?.close();
      sound.current = null;
    };
  }, []);

  // While the launch screen covers the page, nothing behind it can be focused or read out.
  const covered = phase !== "open" && phase !== "gone";
  useEffect(() => {
    if (!covered || !root.current) return;
    const main = root.current.closest("main");
    const behind = [...document.body.children, ...(main?.children ?? [])].filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== main && el !== root.current && !/^(SCRIPT|STYLE|NEXTJS-PORTAL)$/.test(el.tagName),
    );
    behind.forEach((el) => (el.inert = true));
    return () => behind.forEach((el) => (el.inert = false));
  }, [covered]);

  // The page cannot scroll before it opens. The scrollbar returns while the page is still hidden, so nothing jumps in view.
  const locked = phase === "ready" || phase === "counting" || phase === "alight";
  useEffect(() => {
    if (!locked) return;
    document.documentElement.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [locked]);

  function launch() {
    if (phase !== "ready") return;
    setPhase("counting");
    sound.current = startSound();
    const at = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms));
    for (let n = COUNT_FROM - 1; n > 0; n--) at((COUNT_FROM - n) * SECOND, () => setCount(n));
    const end = COUNT_FROM * SECOND;
    at(end, () => setPhase("alight"));
    at(end + ALIGHT, () => setPhase("opening"));
    at(end + OPENED, () => {
      setPhase("open");
      session.launched = true;
      // The address becomes the home page's, so a refresh or Back does not bring the launch screen back.
      window.history.replaceState(null, "", localizedPath(locale, "/"));
    });
    at(end + FINISHED, () => {
      setPhase("gone");
      void sound.current?.close();
      sound.current = null;
    });
  }

  if (phase === "gone") return null;

  const lit = phase === "ready" ? 0 : phase === "counting" ? COUNT_FROM - count + 1 : COUNT_FROM;

  return (
    <div ref={root} className={styles.screen} data-phase={phase} style={{ "--light": lit / COUNT_FROM } as CSSProperties}>
      <Olive
        phase={phase}
        lit={lit}
        emblem={<Image src="/media/brand/unpaf-international.webp" alt="" width={360} height={360} priority />}
        words={
          <div className={styles.words} inert={phase !== "ready"}>
            <h1 className={styles.title}>{t("title")}</h1>
            <p className={styles.motto}>{th("heroTitle")}</p>
            <button type="button" onClick={launch} className={styles.button}>
              {t("button")}
            </button>
          </div>
        }
        address={phase === "alight" || phase === "opening" ? ADDRESS : ""}
        number={
          phase === "counting" && (
            <span key={count} aria-hidden className={styles.number}>
              {count}
            </span>
          )
        }
      />
      <p aria-live="assertive" className="sr-only">
        {phase === "counting" ? count : phase === "alight" ? ADDRESS : phase === "open" ? t("live") : ""}
      </p>
    </div>
  );
}
