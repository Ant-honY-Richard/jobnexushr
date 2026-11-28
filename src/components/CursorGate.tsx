"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

/** Same condition as the CSS that hides the cursor (globals.css): desktop mouse, ≥ 1024 px. */
const QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

const CustomCursor = dynamic(() => import("./CustomCursor").then((m) => m.CustomCursor), { ssr: false });

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * Loads the custom cursor (and its per-frame loop) only on fine-pointer screens ≥ 1024 px, where it is
 * visible. Phones and tablets never download or run it.
 */
export function CursorGate() {
  const fine = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  return fine ? <CustomCursor /> : null;
}
