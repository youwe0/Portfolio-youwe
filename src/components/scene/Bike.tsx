"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box3, DoubleSide, MathUtils, Object3D, Vector3, type Mesh, type MeshStandardMaterial, type Sprite, type SpotLight } from "three";
import { useStore } from "@/lib/store";
import { ModelBoundary, Placeholder, useModel } from "@/lib/useModel";
import { palette } from "@/lib/palette";
import { Interactive } from "./Interactive";
import { softDot } from "./Steam";
import { layout } from "./layout";

/** Sport bike parked left of the door. Touch it: headlight on + exhaust smoke. Touch again: off. */
export function Bike() {
  return (
    <ModelBoundary fallback={<Placeholder size={[0.6, 1, 2]} color={palette.terra} />}>
      <BikeInner />
    </ModelBoundary>
  );
}

const N = 14;

function BikeInner() {
  const { object } = useModel("/models/bike.glb");
  const on = useStore((s) => s.bikeOn);
  const toggle = useStore((s) => s.toggleBike);
  const map = useMemo(softDot, []);
  const smoke = useRef<(Sprite | null)[]>([]);
  const spot = useRef<SpotLight>(null);
  const cone = useRef<Mesh>(null);
  const level = useRef(0); // smoothed 0..1 light / smoke amount
  const target = useMemo(() => {
    const t = new Object3D();
    t.position.set(0, 0.35, 3);
    return t;
  }, []);

  const { bulb, tip } = useMemo(() => {
    let bulbMat: MeshStandardMaterial | null = null;
    const tipPos = new Vector3(0.17, 0.29, -1.1);
    object.updateMatrixWorld(true);
    object.traverse((o) => {
      if (o.name === "headlight" && (o as Mesh).isMesh) bulbMat = (o as Mesh).material as MeshStandardMaterial;
      if (o.name === "exhaust_tip") new Box3().setFromObject(o).getCenter(tipPos);
    });
    return { bulb: bulbMat as MeshStandardMaterial | null, tip: tipPos };
  }, [object]);

  useFrame((s, dt) => {
    level.current = MathUtils.damp(level.current, on ? 1 : 0, 8, dt);
    const l = level.current;
    if (bulb) {
      bulb.emissive.set("#fff2c8");
      bulb.emissiveIntensity = 4 * l;
      bulb.color.set(l > 0.05 ? "#fff2c8" : "#c9c4b8");
    }
    if (spot.current) spot.current.intensity = 30 * l;
    if (cone.current) (cone.current.material as { opacity: number }).opacity = 0.08 * l;
    const t = s.clock.elapsedTime;
    smoke.current.forEach((sp, i) => {
      if (!sp) return;
      const life = (t * 0.55 + i / N) % 1;
      // engine "revs" slightly so the puffs pulse
      const pulse = 0.7 + 0.3 * Math.sin(t * 9 + i);
      sp.position.set(Math.sin(t + i * 2) * 0.03 * life, life * 0.28, -life * 0.75);
      const k = 0.05 + life * 0.22;
      sp.scale.set(k, k, k);
      sp.material.opacity = Math.sin(Math.PI * life) * 0.4 * l * pulse;
    });
  });

  useEffect(() => () => void (document.body.style.cursor = "auto"), []);

  return (
    <Interactive
      position={[-1.25, 0, 3.75]}
      rotation={[0, 1.15, 0]}
      label={on ? "Switch the bike off" : "Start the bike - headlight on"}
      labelOffset={[0, 1.4, 0]}
      onClick={toggle}
      glow={0.18}
      hit={[0.8, 1.2, 2.5]}
      hitOffset={[0, 0.55, 0]}
    >
      <primitive object={object} />
      <primitive object={target} />
      <spotLight ref={spot} position={[0, 0.8, 0.75]} target={target} angle={0.5} penumbra={0.7} decay={1.6} distance={9} intensity={0} color="#fff3d6" />
      {/* faint beam so the light reads in daytime too */}
      <mesh ref={cone} position={[0, 0.78, 1.55]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.5, 1.6, 24, 1, true]} />
        <meshBasicMaterial color="#fff3d6" transparent opacity={0} depthWrite={false} side={DoubleSide} />
      </mesh>
      {/* exhaust smoke from the silencer */}
      <group position={tip}>
        {Array.from({ length: N }, (_, i) => (
          <sprite key={i} ref={(el) => void (smoke.current[i] = el)}>
            <spriteMaterial map={map} transparent depthWrite={false} opacity={0} color="#d6d2ca" />
          </sprite>
        ))}
      </group>
    </Interactive>
  );
}
