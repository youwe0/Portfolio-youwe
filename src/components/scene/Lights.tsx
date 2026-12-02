"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Color, DirectionalLight, HemisphereLight, MathUtils, Object3D, SpotLight } from "three";
import { useStore } from "@/lib/store";
import { dayFactor, sky } from "./daylight";

const DAY_SKY = new Color("#f3dcb5");
const NIGHT_SKY = new Color("#101a30");
const SUN_LOW = new Color("#ff9a5a");
const SUN_HIGH = new Color("#fff1d6");

export function Lights({ shadows }: { shadows: boolean }) {
  const lampOn = useStore((s) => s.lampOn);
  const mode = useStore((s) => s.timeMode);
  const { scene } = useThree();
  const sun = useRef<DirectionalLight>(null);
  const hemi = useRef<HemisphereLight>(null);
  const spot = useRef<SpotLight>(null);
  const [hour, setHour] = useState(() => new Date().getHours() + new Date().getMinutes() / 60);
  const lampTarget = useMemo(() => {
    const t = new Object3D();
    t.position.set(-1.7, 0.75, -1.95);
    return t;
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      const d = new Date();
      setHour(d.getHours() + d.getMinutes() / 60);
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useFrame((_, dt) => {
    const target = mode === "day" ? 1 : mode === "night" ? 0 : dayFactor(hour);
    sky.d = MathUtils.damp(sky.d, target, 2.5, dt);
    if (sun.current) {
      sun.current.intensity = 2.6 * sky.d;
      sun.current.color.lerpColors(SUN_LOW, SUN_HIGH, MathUtils.smoothstep(sky.d, 0.2, 1));
    }
    if (hemi.current) hemi.current.intensity = 0.32 + 0.55 * sky.d;
    if (spot.current) spot.current.intensity = MathUtils.damp(spot.current.intensity, lampOn ? 14 : 0, 6, dt);
    if (scene.background instanceof Color) scene.background.lerpColors(NIGHT_SKY, DAY_SKY, sky.d);
  });

  return (
    <>
      <color attach="background" args={["#f3dcb5"]} />
      <fog attach="fog" args={["#f3dcb5", 14, 45]} />
      <hemisphereLight ref={hemi} args={["#fff4e0", "#c9a77c", 0.8]} />
      {/* sunlight through the window on the left wall */}
      <directionalLight
        ref={sun}
        position={[-6, 3.6, -1.2]}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-radius={5}
        shadow-bias={-0.0006}
      />
      {/* desk lamp */}
      <primitive object={lampTarget} />
      <spotLight ref={spot} position={[-1.98, 1.18, -2.2]} target={lampTarget} angle={0.9} penumbra={0.85} decay={2} distance={5} color="#ffc78a" />
      {/* a faint warm bounce so the room is never pitch black */}
      <pointLight position={[0, 2.6, 0.2]} intensity={1.2} color="#ffd9a8" distance={9} decay={2} />
    </>
  );
}
