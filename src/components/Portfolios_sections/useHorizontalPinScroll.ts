import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type HorizontalDirection = "left" | "right";


//    Pins the section while the mouse wheel drives a horizontal move of the
//    track. Direction (GSAP-controlled):
//    - "left": track slides LEFT as you scroll (x: 0 → -distance) — the first
//      card is shown first, reading order left-to-right
//    - "right": track slides RIGHT as you scroll (x: -distance → 0) — the LAST
//      card is shown first, reading order right-to-left, ending on the first
//    Two-phase timeline guarantees the section stays on screen until every card
//    is covered: phase 1 moves the track across all cards, phase 2 holds the
//    final card on screen for a short beat, and only then does the pin release.
 
export function useHorizontalPinScroll(
  sectionRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>,
  direction: HorizontalDirection = "left",
) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Use the pinned section's own width (accounts for the scrollbar).
      const viewport = () => section.clientWidth || window.innerWidth;
      const getDistance = () => Math.max(0, track.scrollWidth - viewport());
      // "left":  x 0 → -distance  (first card first, slides left)
      // "right": x -distance → 0  (last card first, slides right)
      const getStartX = () => (direction === "right" ? -getDistance() : 0);
      const getEndX = () => (direction === "right" ? 0 : -getDistance());
      const getHold = () => viewport() * 0.4;
      const getTotal = () => getDistance() + getHold();

      // Nothing overflows horizontally (e.g. very wide screens): skip the
      // pin rather than create a zero-distance ScrollTrigger pin.
      if (getDistance() <= 0) return;

      // Lock the initial position deterministically (before the timeline is
      // scrubbed), so the section always opens on the right state:
      // - "left":  first card, flush left
      // - "right": LAST card, flush RIGHT — the last element is seen first
      gsap.set(track, { x: getStartX() });

      // Phase 1: move across all cards. Phase 2: hold the last card on
      // screen. scrub: true keeps position lockstep with the scroll.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getTotal()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          track,
          { x: getStartX },
          { x: getEndX, duration: () => getDistance() / getTotal(), ease: "none" },
        )
        .to(track, { x: getEndX, duration: () => getHold() / getTotal(), ease: "none" });
    }, section);

    return () => ctx.revert();
  }, [sectionRef, trackRef, direction]);
}
