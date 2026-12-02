"use client";
import { useEffect } from "react";
import { go, useStore, type View } from "@/lib/store";
import { useAmbient } from "@/lib/useAmbient";

const items: { label: string; view: View }[] = [
  { label: "Home", view: "overview" },
  { label: "Experience", view: "experience" },
  { label: "Projects", view: "projects" },
  { label: "Hobbies", view: "hobbies" },
  { label: "Contact", view: "contact" },
];

export function Nav() {
  const view = useStore((s) => s.view);
  const radioOn = useStore((s) => s.radioOn);
  const toggleRadio = useStore((s) => s.toggleRadio);
  const back = useStore((s) => s.back);
  useAmbient(radioOn);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && useStore.getState().back();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const ring = "focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard";
  return (
    <>
      <nav aria-label="Room navigation" className="fixed inset-x-3 bottom-3 z-30 flex justify-center md:inset-x-auto md:bottom-auto md:left-1/2 md:top-3 md:-translate-x-1/2">
        <ul className="flex gap-1 rounded-full bg-charcoal/85 p-1 text-cream shadow-xl ring-1 ring-brass/40 backdrop-blur">
          {items.map((i) => (
            <li key={i.view}>
              <button type="button" onClick={() => go(i.view)} aria-current={view === i.view ? "page" : undefined} className={`min-h-11 min-w-11 rounded-full px-3 text-sm font-medium transition md:px-4 ${ring} ${view === i.view ? "bg-mustard text-charcoal" : "hover:bg-cream/10"}`}>
                {i.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      {view !== "overview" && view !== "door" && (
        <button type="button" onClick={back} className={`fixed left-3 top-3 z-30 min-h-11 rounded-full bg-charcoal/85 px-4 text-sm font-medium text-cream shadow-xl ring-1 ring-brass/40 backdrop-blur ${ring}`}>
          &larr; Back <span className="ml-1 hidden text-cream/60 md:inline">(Esc)</span>
        </button>
      )}
      <button type="button" onClick={toggleRadio} aria-pressed={radioOn} aria-label={radioOn ? "Mute ambient music" : "Play ambient music"} className={`fixed right-3 top-16 z-30 grid h-11 w-11 place-items-center rounded-full bg-charcoal/85 text-lg text-cream shadow-xl ring-1 ring-brass/40 backdrop-blur ${ring}`}>
        {radioOn ? "♪" : "🔇"}
      </button>
      {view === "door" && <p className="pointer-events-none fixed inset-x-0 bottom-20 z-20 text-center text-sm text-cream/90 md:bottom-8">Click the door to come in</p>}
      {view === "overview" && (
        <p className="pointer-events-none fixed bottom-4 left-3 z-20 hidden max-w-xs text-xs text-cream/80 md:block">
          Try the monitor, the boards, the shelf, the lamp, the radio, the drawer, the plaques and the cat.
        </p>
      )}
    </>
  );
}
