import { MathUtils } from "three";

/** Smoothed day factor (1 = bright day, 0 = night) shared by the lights, the window, the sky and the dust. */
export const sky = { d: 1 };

const smooth = (a: number, b: number, x: number) => {
  const t = MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Real local time -> day factor: sunrise ~6-7:30, sunset ~17:30-19:30. */
export function dayFactor(hour: number) {
  return smooth(5.5, 7.5, hour) * (1 - smooth(17.5, 19.5, hour));
}
