import { create } from "zustand";

export type View =
  | "door"        // outside, looking at the closed door
  | "overview"    // inside the room
  | "experience"  // back wall boards
  | "projects"    // monitor close-up
  | "contact"     // drawer + resume
  | "shelf"       // bookshelf
  | "hobbies";    // bean bag + table      // bookshelf

export type TimeMode = "auto" | "day" | "night";

type State = {
  view: View;
  doorOpen: boolean;
  lampOn: boolean;
  radioOn: boolean;
  bikeOn: boolean;
  timeMode: TimeMode;
  activeExperience: number | null;
  activeBook: number | null;
  simple: boolean;
  webglFailed: boolean;
  setView: (v: View) => void;
  openDoor: () => void;
  toggleLamp: () => void;
  toggleRadio: () => void;
  toggleBike: () => void;
  cycleTime: () => void;
  focusExperience: (i: number) => void;
  focusBook: (i: number) => void;
  setActiveExperience: (i: number | null) => void;
  setActiveBook: (i: number | null) => void;
  setSimple: (v: boolean) => void;
  failWebgl: () => void;
  back: () => void;
};

export const useStore = create<State>((set, get) => ({
  view: "door",
  doorOpen: false,
  lampOn: true,
  radioOn: false,
  bikeOn: false,
  timeMode: "auto",
  activeExperience: null,
  activeBook: null,
  simple: false,
  webglFailed: false,
  setView: (view) => set({ view, activeExperience: null, activeBook: null }),
  openDoor: () => set({ doorOpen: true }),
  toggleLamp: () => set((s) => ({ lampOn: !s.lampOn })),
  toggleRadio: () => set((s) => ({ radioOn: !s.radioOn })),
  toggleBike: () => set((s) => ({ bikeOn: !s.bikeOn })),
  cycleTime: () => set((s) => ({ timeMode: s.timeMode === "auto" ? "night" : s.timeMode === "night" ? "day" : "auto" })),
  focusExperience: (i) => set({ view: "experience", activeExperience: i, activeBook: null }),
  focusBook: (i) => set({ view: "shelf", activeBook: i, activeExperience: null }),
  setActiveExperience: (activeExperience) => set({ activeExperience }),
  setActiveBook: (activeBook) => set({ activeBook }),
  setSimple: (simple) => set({ simple }),
  failWebgl: () => set({ webglFailed: true, simple: true }),
  // Esc / back: step out of a detail panel first, then out of the close-up to the overview
  back: () => {
    const { view, activeExperience, activeBook } = get();
    if (activeExperience !== null || activeBook !== null) return set({ activeExperience: null, activeBook: null });
    if (view !== "overview" && view !== "door") set({ view: "overview" });
  },
}));

/** Go to a view; if the door is still closed, open it first (the door component then walks the camera in). */
export function go(view: View) {
  const s = useStore.getState();
  if (!s.doorOpen) {
    s.openDoor();
    window.setTimeout(() => useStore.getState().setView(view), 1700);
  } else {
    s.setView(view);
  }
}
