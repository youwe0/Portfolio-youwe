import { Vector3 } from "three";
import { profile } from "@/data/profile";

/** Single source of truth for where things sit in the room (metres, Y up, +Z = toward the door). */
export const bookCenters: Vector3[] = [];
const n = profile.experience.length;
const gap = 1.05;
const boardsX = 1.5;

export const layout = {
  roomW: 6,
  roomD: 5,
  roomH: 3,
  doorZ: 2.5,
  backZ: -2.5,
  desk: new Vector3(-1.4, 0, -2.15),
  deskTop: 0.75,
  screenCenter: new Vector3(-1.4, 0.75 + 0.334, -2.26),
  shelfX: -2.86,
  shelfZ: 0.9,
  boardsX,
  boardsWidth: (n - 1) * gap + 0.9,
  boardPos: (i: number) => new Vector3(boardsX + (i - (n - 1) / 2) * gap, 1.65, -2.45),
  /** world centre of book i; the Shelf component registers the real positions once its GLB has loaded */
  bookWorld: (i: number) => bookCenters[i]?.clone() ?? new Vector3(-2.86, 1.05, 0.9),
};
