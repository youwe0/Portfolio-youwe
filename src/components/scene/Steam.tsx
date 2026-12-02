"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, type Sprite } from "three";

let dot: CanvasTexture | null = null;
/** Soft round sprite texture, shared by the steam and the dust. */
export function softDot() {
  if (dot) return dot;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.4, "rgba(255,255,255,.45)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  dot = new CanvasTexture(c);
  return dot;
}

/** Wisps of steam rising from the mug. */
export function Steam({ position, count = 9, still }: { position: [number, number, number]; count?: number; still?: boolean }) {
  const map = useMemo(softDot, []);
  const refs = useRef<(Sprite | null)[]>([]);
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ t: i / count, x: ((i * 37) % 11) / 11 - 0.5, s: 0.6 + ((i * 17) % 5) / 10 })), [count]);

  useFrame((state) => {
    if (still) return;
    const time = state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      const sp = refs.current[i];
      if (!sp) return;
      const life = (time * 0.18 + s.t) % 1;
      sp.position.set(Math.sin(time * 0.9 + i * 2) * 0.012 + s.x * 0.03 + Math.sin(life * 6 + i) * 0.01 * life, life * 0.26, 0);
      const k = 0.035 + life * 0.07 * s.s;
      sp.scale.set(k, k, k);
      sp.material.opacity = Math.sin(Math.PI * life) * 0.32;
    });
  });

  return (
    <group position={position}>
      {seeds.map((_, i) => (
        <sprite key={i} ref={(el) => void (refs.current[i] = el)}>
          <spriteMaterial map={map} transparent depthWrite={false} opacity={0} color="#fff6e8" />
        </sprite>
      ))}
    </group>
  );
}
