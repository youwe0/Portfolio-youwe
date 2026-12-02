"use client";
import { type ReactNode, useEffect } from "react";
import dynamic from "next/dynamic";
import { useStore } from "@/lib/store";

const Experience = dynamic(() => import("./Experience"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Shows the 3D room, or the simple version (WebGL failed, reduced motion, or the visitor chose it).
 *  The simple content is always in the DOM (sr-only while 3D is shown) so it is indexable and readable. */
export function AppShell({ children }: { children: ReactNode }) {
  const simple = useStore((s) => s.simple);
  const failed = useStore((s) => s.webglFailed);
  const setSimple = useStore((s) => s.setSimple);
  const failWebgl = useStore((s) => s.failWebgl);

  useEffect(() => {
    if (!hasWebGL()) failWebgl();
    else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setSimple(true);
  }, [failWebgl, setSimple]);

  return (
    <main>
      <div className={simple ? "" : "sr-only"}>{children}</div>
      {!simple && <Experience />}
      {!failed && (
        <button type="button" onClick={() => setSimple(!simple)} className="fixed right-3 top-3 z-[60] min-h-11 rounded-full bg-charcoal/90 px-4 text-sm font-medium text-cream shadow-xl ring-1 ring-brass/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard">
          {simple ? "View 3D room" : "View simple version"}
        </button>
      )}
    </main>
  );
}
