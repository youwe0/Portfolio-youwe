"use client";
import { useEffect, useState } from "react";

export type Quality = { low: boolean; reduceMotion: boolean };

/** Phones / coarse pointers get the low tier: no shadow maps, no antialiasing, lower DPR, no parallax. */
export function useQuality(): Quality {
  const [q, setQ] = useState<Quality>({ low: false, reduceMotion: false });
  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setQ({ low: coarse, reduceMotion: reduce });
  }, []);
  return q;
}
