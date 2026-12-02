"use client";
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Vector3 } from "three";
import gsap from "gsap";
import { useStore, type View } from "@/lib/store";
import { layout } from "./layout";

type Target = { pos: Vector3; look: Vector3 };

const fit = (w: number, h: number, fov: number, aspect: number) => {
  const t = Math.tan(MathUtils.degToRad(fov) / 2);
  return Math.max(h / (2 * t), w / (2 * t * aspect));
};

/** Camera position + look-at target for a view. Distances are fitted to the viewport so phones frame correctly too. */
function targetFor(view: View, aspect: number, fov: number, exp: number | null, book: number | null): Target {
  const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
  const portrait = aspect < 1;
  const around = (center: Vector3, dir: Vector3, w: number, h: number): Target => ({
    look: center,
    pos: center.clone().addScaledVector(dir.normalize(), fit(w, h, fov, aspect)),
  });
  switch (view) {
    case "door":
      return around(v(-0.5, 1.2, layout.doorZ + 0.6), v(0, 0.12, 1), 5.6, 3.0);
    case "overview":
      return portrait
        ? { pos: v(0, 1.95, 2.35), look: v(0, 1.0, -1.4) }
        : { pos: v(0, 1.85, 1.95), look: v(0, 1.05, -1.0) };
    case "experience": {
      if (exp !== null) return around(layout.boardPos(exp), v(0, 0, 1), 1.15, 1.35);
      return around(v(layout.boardsX, 1.6, layout.backZ), v(0, 0, 1), layout.boardsWidth + 0.5, 1.5);
    }
    case "projects":
      return around(layout.screenCenter, v(0, 0, 1), 0.62 / 0.62, 0.34 / 0.5);
    case "contact":
      return around(v(-1.0, 0.85, -2.05), v(0.12, 0.55, 0.85), 1.5, 0.95);
    case "hobbies":
      return portrait ? { pos: v(0.6, 1.5, 0.9), look: v(2.6, 0.4, -1.0) } : { pos: v(1.0, 1.25, 0.4), look: v(2.8, 0.45, -0.7) };
    case "shelf": {
      if (book !== null) return around(layout.bookWorld(book), v(1, 0.05, 0.25), 0.55, 0.45);
      return around(v(layout.shelfX, 1.05, layout.shelfZ), v(1, 0.1, 0), 1.5, 2.1);
    }
  }
}

export function CameraRig({ parallax, reduceMotion }: { parallax: boolean; reduceMotion: boolean }) {
  const { camera, size } = useThree();
  const view = useStore((s) => s.view);
  const exp = useStore((s) => s.activeExperience);
  const book = useStore((s) => s.activeBook);
  const rig = useRef({ px: 0, py: 1.5, pz: 8, lx: 0, ly: 1.2, lz: 2.5 });
  const par = useRef({ x: 0, y: 0 });
  const first = useRef(true);

  useEffect(() => {
    const aspect = size.width / size.height;
    const fov = aspect < 1 ? 72 : 50;
    const cam = camera as unknown as { fov: number; updateProjectionMatrix: () => void };
    cam.fov = fov;
    cam.updateProjectionMatrix();
    const t = targetFor(view, aspect, fov, exp, book);
    const to = { px: t.pos.x, py: t.pos.y, pz: t.pos.z, lx: t.look.x, ly: t.look.y, lz: t.look.z };
    if (first.current || reduceMotion) {
      Object.assign(rig.current, to);
      first.current = false;
    } else {
      gsap.to(rig.current, { ...to, duration: view === "overview" && !useStore.getState().doorOpen ? 0 : 1.6, ease: "power2.inOut", overwrite: true });
    }
  }, [view, exp, book, size.width, size.height, camera, reduceMotion]);

  useEffect(() => () => void gsap.killTweensOf(rig.current), []);

  useFrame((state, dt) => {
    const r = rig.current;
    const on = parallax && (view === "overview" || view === "door");
    par.current.x = MathUtils.damp(par.current.x, on ? state.pointer.x * 0.12 : 0, 3, dt);
    par.current.y = MathUtils.damp(par.current.y, on ? state.pointer.y * 0.06 : 0, 3, dt);
    camera.position.set(r.px + par.current.x, r.py + par.current.y, r.pz);
    camera.lookAt(r.lx, r.ly, r.lz);
  });
  return null;
}
