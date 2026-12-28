import type { ReactNode } from "react";

/**
 * ready    → the launch button is waiting
 * counting → 10 to 1; one pair of leaves on each branch lights up with every count
 * alight   → the wreath is full, the emblem is back inside it and the web address comes up below
 * opening  → the wreath opens like a window onto the home page
 * open     → the home page can be used; the last doves and leaves are still in the air
 * gone     → nothing left on the page
 */
export type Phase = "ready" | "counting" | "alight" | "opening" | "open" | "gone";

export interface OliveProps {
  phase: Phase;
  /** Pairs of leaves lit on each branch, 0 to 10. Also in CSS as --light, 0 to 1. */
  lit: number;
  /** The UNPAF International emblem. */
  emblem: ReactNode;
  /** Title, motto and launch button. */
  words: ReactNode;
  /** The web address, once the count is over. */
  address: string;
  /** The current number while counting; its size is --number. */
  number: ReactNode;
}
