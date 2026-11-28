"use client";

import { useEffect, useState } from "react";

/**
 * Keeps an element mounted for `ms` after `open` turns false so a CSS exit animation can play
 * (replaces motion's AnimatePresence). Render while `mounted`; set `data-closing` when `closing`.
 */
export function usePresence(open: boolean, ms: number) {
  const [mounted, setMounted] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setMounted(true);
  }
  useEffect(() => {
    if (open || !mounted) return;
    const t = window.setTimeout(() => setMounted(false), ms);
    return () => window.clearTimeout(t);
  }, [open, mounted, ms]);
  return { mounted: mounted || open, closing: !open && mounted };
}
