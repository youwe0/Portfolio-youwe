"use client";
import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";

export function Loader() {
  const { progress, active } = useProgress();
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (!active && progress >= 100) {
      const t = window.setTimeout(() => setGone(true), 500);
      return () => window.clearTimeout(t);
    }
  }, [active, progress]);
  if (gone) return null;
  const done = progress >= 100;
  return (
    <div role="status" aria-live="polite" className={`fixed inset-0 z-50 grid place-items-center bg-charcoal text-cream transition-opacity duration-500 ${done ? "pointer-events-none opacity-0" : "opacity-100"}`}>
      <div className="w-64 text-center">
        <p className="font-display text-2xl">Setting up the room...</p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-cream/15">
          <div className="h-full rounded-full bg-mustard transition-[width] duration-200" style={{ width: `${Math.round(progress)}%` }} />
        </div>
        <p className="mt-2 text-sm text-cream/70">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
