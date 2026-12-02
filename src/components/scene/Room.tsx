"use client";
import { useMemo } from "react";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
import { palette } from "@/lib/palette";
import { layout } from "./layout";

function plankTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  const n = 8;
  for (let i = 0; i < n; i++) {
    const l = 44 + ((i * 37) % 9);
    g.fillStyle = `hsl(25 38% ${l}%)`;
    g.fillRect((i * 512) / n, 0, 512 / n, 512);
    for (let k = 0; k < 24; k++) {
      g.fillStyle = `rgba(60,30,10,${0.03 + ((k * 7 + i) % 5) * 0.012})`;
      g.fillRect((i * 512) / n + ((k * 13) % 56), (k * 53 + i * 71) % 512, 1 + (k % 3), 20 + ((k * 29) % 90));
    }
    g.fillStyle = "rgba(30,15,5,.55)";
    g.fillRect((i * 512) / n, 0, 2, 512);
    g.fillRect((i * 512) / n, ((i * 211) % 480) + 10, 512 / n, 2);
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(3, 2.5);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const wallMat = <meshStandardMaterial color={palette.wall} roughness={0.95} />;

export function Room() {
  const floorTex = useMemo(plankTexture, []);
  const { roomW: W, roomD: D, roomH: H } = layout;
  const hw = W / 2;
  const hd = D / 2;
  return (
    <group>
      {/* floor */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial map={floorTex} roughness={0.8} />
      </mesh>
      {/* ceiling */}
      <mesh position={[0, H, 0]} rotation-x={Math.PI / 2}>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#e6d1ae" roughness={1} />
      </mesh>
      {/* back wall */}
      <mesh position={[0, H / 2, -hd]} receiveShadow>
        <planeGeometry args={[W, H]} />
        {wallMat}
      </mesh>
      {/* left wall (faces +x) */}
      <mesh position={[-hw, H / 2, 0]} rotation-y={Math.PI / 2} receiveShadow>
        <planeGeometry args={[D, H]} />
        {wallMat}
      </mesh>
      {/* right wall (faces -x) */}
      <mesh position={[hw, H / 2, 0]} rotation-y={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[D, H]} />
        {wallMat}
      </mesh>
      {/* front wall: two blocks + lintel around the 1.12 m door opening, 0.15 m thick */}
      <mesh position={[-(hw + 0.56) / 2, H / 2, hd]} receiveShadow castShadow>
        <boxGeometry args={[hw - 0.56, H, 0.15]} />
        <meshStandardMaterial color="#d9bc94" emissive="#d9bc94" emissiveIntensity={0.3} roughness={0.95} />
      </mesh>
      <mesh position={[(hw + 0.56) / 2, H / 2, hd]} receiveShadow castShadow>
        <boxGeometry args={[hw - 0.56, H, 0.15]} />
        <meshStandardMaterial color="#d9bc94" emissive="#d9bc94" emissiveIntensity={0.3} roughness={0.95} />
      </mesh>
      <mesh position={[0, (2.16 + H) / 2, hd]} receiveShadow>
        <boxGeometry args={[1.12, H - 2.16, 0.15]} />
        <meshStandardMaterial color="#d9bc94" emissive="#d9bc94" emissiveIntensity={0.3} roughness={0.95} />
      </mesh>

      {/* wainscot + baseboards: the cosy lower band of the three inner walls */}
      {[
        { p: [0, 0.5, -hd + 0.004], r: 0, w: W },
        { p: [-hw + 0.004, 0.5, 0], r: Math.PI / 2, w: D },
        { p: [hw - 0.004, 0.5, 0], r: -Math.PI / 2, w: D },
      ].map((s, i) => (
        <group key={i} position={s.p as [number, number, number]} rotation-y={s.r}>
          <mesh>
            <planeGeometry args={[s.w, 1]} />
            <meshStandardMaterial color="#9fb192" roughness={1} />
          </mesh>
          <mesh position={[0, 0.5, 0.012]}>
            <boxGeometry args={[s.w, 0.04, 0.024]} />
            <meshStandardMaterial color={palette.walnut} roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.45, 0.015]}>
            <boxGeometry args={[s.w, 0.1, 0.03]} />
            <meshStandardMaterial color={palette.walnut} roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* rug */}
      <mesh position={[0.2, 0.012, 0.35]} scale={[1.45, 1, 1]} receiveShadow>
        <cylinderGeometry args={[1, 1, 0.02, 56]} />
        <meshStandardMaterial color={palette.sage} roughness={1} />
      </mesh>
      <mesh position={[0.2, 0.024, 0.35]} scale={[1.3, 1, 0.88]} receiveShadow>
        <cylinderGeometry args={[1, 1, 0.012, 56]} />
        <meshStandardMaterial color={palette.cream} roughness={1} />
      </mesh>
      <mesh position={[0.2, 0.032, 0.35]} scale={[1.05, 1, 0.7]} receiveShadow>
        <cylinderGeometry args={[1, 1, 0.012, 56]} />
        <meshStandardMaterial color={palette.sage} roughness={1} />
      </mesh>

      <Outside />
    </group>
  );
}

/** What the visitor sees before the door opens: grass, a path, a step, two bushes and a lantern (the bike lives in Bike.tsx). */
function Outside() {
  const z = layout.doorZ;
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 20]} receiveShadow>
        <planeGeometry args={[80, 60]} />
        <meshStandardMaterial color="#7f9a6b" roughness={1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.012, z + 3.6]} receiveShadow>
        <planeGeometry args={[1.3, 8]} />
        <meshStandardMaterial color="#dcc7a2" roughness={1} />
      </mesh>
      <mesh position={[0, 0.04, z + 0.28]} receiveShadow castShadow>
        <boxGeometry args={[1.4, 0.08, 0.5]} />
        <meshStandardMaterial color={palette.walnut} roughness={0.8} />
      </mesh>
      {/* right bush only: the left side is where the bike is parked */}
      <mesh position={[1.2, 0.3, z + 0.45]} castShadow>
        <sphereGeometry args={[0.34, 20, 16]} />
        <meshStandardMaterial color={palette.sage} roughness={1} />
      </mesh>
      <group position={[0.95, 1.9, z + 0.14]}>
        <mesh>
          <boxGeometry args={[0.12, 0.2, 0.12]} />
          <meshStandardMaterial color={palette.charcoal} roughness={0.5} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color="#ffd9a0" emissive="#ffb35a" emissiveIntensity={2} />
        </mesh>
      </group>
    </group>
  );
}
