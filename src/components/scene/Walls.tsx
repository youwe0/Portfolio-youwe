"use client";
import { useMemo, useRef, type ReactNode } from "react";
import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Mesh, MeshBasicMaterial, Color, type Group } from "three";
import { useStore } from "@/lib/store";
import { setJoint } from "@/lib/joints";
import { openExternal } from "@/lib/glow";
import { ModelBoundary, Placeholder, useModel } from "@/lib/useModel";
import { palette } from "@/lib/palette";
import { profile } from "@/data/profile";
import { Interactive } from "./Interactive";
import { layout } from "./layout";
import { sky } from "./daylight";

const FONT = "/fonts/Poppins-Regular.ttf";
const BOLD = "/fonts/Poppins-Bold.ttf";

/* ---------------------------------------------------------------- experience boards on the back wall */
export function ExperienceBoards() {
  const n = profile.experience.length;
  const w = layout.boardsWidth + 0.2;
  return (
    <group>
      {/* timeline rail + cords */}
      <mesh position={[layout.boardsX, 2.4, layout.backZ + 0.05]} castShadow>
        <boxGeometry args={[w, 0.03, 0.03]} />
        <meshStandardMaterial color={palette.brass} metalness={0.6} roughness={0.35} />
      </mesh>
      {profile.experience.map((e, i) => {
        const p = layout.boardPos(i);
        return (
          <group key={i}>
            <mesh position={[p.x, 2.4 - (2.4 - (p.y + 0.55)) / 2, layout.backZ + 0.05]}>
              <cylinderGeometry args={[0.004, 0.004, 2.4 - (p.y + 0.55), 6]} />
              <meshStandardMaterial color={palette.charcoal} />
            </mesh>
            <Board i={i} e={e} />
          </group>
        );
      })}
      <Text position={[layout.boardsX, 2.62, layout.backZ + 0.02]} font={BOLD} fontSize={0.11} color={palette.walnut} anchorX="center">
        {n > 0 ? "Where I have worked" : ""}
      </Text>
    </group>
  );
}

function Board({ i, e }: { i: number; e: (typeof profile.experience)[number] }) {
  const active = useStore((s) => s.activeExperience === i);
  return (
    <Interactive
      position={layout.boardPos(i)}
      label={`${e.company} - ${e.dates}`}
      labelOffset={[0, 0.72, 0.1]}
      onClick={() => useStore.getState().focusExperience(i)}
      disabled={active}
      glow={0.18}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.92, 1.1, 0.05]} />
        <meshStandardMaterial color={palette.walnut} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.027]}>
        <planeGeometry args={[0.82, 1.0]} />
        <meshStandardMaterial color={palette.paper} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.43, 0.029]}>
        <planeGeometry args={[0.82, 0.14]} />
        <meshStandardMaterial color={[palette.terra, palette.teal, palette.mustard][i % 3]} roughness={0.9} />
      </mesh>
      <Text position={[0, 0.43, 0.032]} font={BOLD} fontSize={0.05} color={palette.paper} anchorX="center" anchorY="middle" maxWidth={0.74}>{e.dates}</Text>
      <Text position={[0, 0.27, 0.03]} font={BOLD} fontSize={0.07} color={palette.charcoal} anchorX="center" anchorY="top" maxWidth={0.74} textAlign="center">{e.company}</Text>
      <Text position={[0, 0.05, 0.03]} font={FONT} fontSize={0.05} color={palette.terra} anchorX="center" anchorY="top" maxWidth={0.74} textAlign="center">{e.title}</Text>
      <Text position={[0, -0.12, 0.03]} font={FONT} fontSize={0.04} color={palette.walnut} anchorX="center" anchorY="top" maxWidth={0.72} textAlign="center" lineHeight={1.3}>{e.impact}</Text>
      <mesh position={[0, 0.56, 0.04]} castShadow>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial color={palette.brass} metalness={0.7} roughness={0.3} />
      </mesh>
    </Interactive>
  );
}

/* ---------------------------------------------------------------- LinkedIn + GitHub plaques on the right wall */
export function Plaques() {
  return (
    <group position={[layout.roomW / 2, 1.55, -0.1]} rotation-y={-Math.PI / 2}>
      <ModelBoundary fallback={<Placeholder size={[0.2, 0.2, 0.03]} color={palette.teal} />}>
        <Plaque url="/models/plaque_linkedin.glb" x={-0.35} label="Open LinkedIn" href={profile.linkedin} />
      </ModelBoundary>
      <ModelBoundary fallback={<Placeholder size={[0.2, 0.2, 0.03]} color={palette.terra} />}>
        <Plaque url="/models/plaque_github.glb" x={0.35} label="Open GitHub" href={profile.github} />
      </ModelBoundary>
    </group>
  );
}

function Plaque({ url, x, label, href }: { url: string; x: number; label: string; href: string }) {
  const { object } = useModel(url);
  return (
    <Interactive position={[x, 0, 0]} label={label} labelOffset={[0, 0.2, 0.1]} onClick={() => openExternal(href)} glow={0.7} hit={[0.22, 0.22, 0.08]} hitOffset={[0, 0, 0.03]}>
      {/* the model is built lying down (+Y up): stand it on the wall */}
      <group rotation-x={Math.PI / 2}>
        <primitive object={object} />
      </group>
    </Interactive>
  );
}

/* ---------------------------------------------------------------- wall clock showing real time */
export function WallClock() {
  return (
    <ModelBoundary fallback={<Placeholder size={[0.36, 0.36, 0.03]} color={palette.walnut} />}>
      <ClockInner />
    </ModelBoundary>
  );
}
function ClockInner() {
  const { object, joints } = useModel("/models/clock.glb");
  useFrame(() => {
    const d = new Date();
    const s = d.getSeconds() + d.getMilliseconds() / 1000;
    const m = d.getMinutes() + s / 60;
    const h = (d.getHours() % 12) + m / 60;
    // axis points at the viewer after hanging, so clockwise is negative
    setJoint(joints, "second_hand", -(s / 60) * Math.PI * 2);
    setJoint(joints, "minute_hand", -(m / 60) * Math.PI * 2);
    setJoint(joints, "hour_hand", -(h / 12) * Math.PI * 2);
  });
  return (
    <group position={[layout.desk.x, 2.15, layout.backZ + 0.002]} rotation-x={Math.PI / 2}>
      <primitive object={object} />
    </group>
  );
}

/* ---------------------------------------------------------------- gear train: two meshing gears (joint `mimic`) */
export function WallGears() {
  return (
    <ModelBoundary fallback={<Placeholder size={[0.18, 0.13, 0.03]} color={palette.walnut} />}>
      <GearsInner />
    </ModelBoundary>
  );
}
function GearsInner() {
  const { object, joints } = useModel("/models/gears.glb");
  const fast = useRef(0);
  const angle = useRef(0);
  useFrame((_, dt) => {
    fast.current = Math.max(0, fast.current - dt);
    angle.current += dt * (fast.current > 0 ? 4 : 0.35);
    setJoint(joints, "gear_big", angle.current);
  });
  return (
    <Interactive position={[-2.62, 1.75, layout.backZ + 0.002]} rotation={[Math.PI / 2, 0, 0]} label="Gears - give them a spin" labelOffset={[0, 0.1, 0.2]} onClick={() => (fast.current = 3)} hit={[0.2, 0.05, 0.14]}>
      <primitive object={object} />
    </Interactive>
  );
}

/* ---------------------------------------------------------------- window with day / night light */
export function WindowView() {
  const glass = useRef<Mesh>(null);
  const disc = useRef<Mesh>(null);
  const stars = useRef<Group>(null);
  const mode = useStore((s) => s.timeMode);
  const day = useMemo(() => new Color("#bfe4ff"), []);
  const night = useMemo(() => new Color("#0d1830"), []);

  useFrame(() => {
    const d = sky.d;
    if (glass.current) (glass.current.material as MeshBasicMaterial).color.lerpColors(night, day, d);
    if (disc.current) {
      const m = disc.current.material as MeshBasicMaterial;
      m.color.set(d > 0.5 ? "#ffe7a3" : "#eef2ff");
      disc.current.position.set(d > 0.5 ? 0.25 : -0.22, d > 0.5 ? 0.3 : 0.32, 0.004);
    }
    stars.current?.children.forEach((c) => ((c as Mesh).material as MeshBasicMaterial).opacity = 1 - d);
  });

  const label = mode === "auto" ? "Window: follows your clock (click to change)" : mode === "night" ? "Window: night (click for day)" : "Window: day (click for auto)";
  return (
    <Interactive position={[-layout.roomW / 2 + 0.012, 1.75, -0.9]} rotation={[0, Math.PI / 2, 0]} label={label} labelOffset={[0, 0.8, 0.1]} onClick={() => useStore.getState().cycleTime()} glow={0.1}>
      <mesh ref={glass}>
        <planeGeometry args={[1.1, 1.2]} />
        <meshBasicMaterial color="#bfe4ff" />
      </mesh>
      <mesh ref={disc}>
        <circleGeometry args={[0.1, 24]} />
        <meshBasicMaterial color="#ffe7a3" />
      </mesh>
      <group ref={stars}>
        {[[-0.35, 0.4], [-0.1, 0.1], [0.3, 0.45], [0.4, -0.2], [-0.4, -0.3], [0.05, 0.5]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.003]}>
            <circleGeometry args={[0.008, 6]} />
            <meshBasicMaterial color="#fff" transparent opacity={0} />
          </mesh>
        ))}
      </group>
      {/* frame, mullions and sill (they cast the sun's shadow bars onto the floor) */}
      {[
        [0, 0.64, 1.18, 0.07], [0, -0.64, 1.18, 0.07],
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.04]} castShadow>
          <boxGeometry args={[w, h, 0.08]} />
          <meshStandardMaterial color={palette.walnut} roughness={0.7} />
        </mesh>
      ))}
      {[-0.575, 0.575].map((x, i) => (
        <mesh key={i} position={[x, 0, 0.04]} castShadow>
          <boxGeometry args={[0.07, 1.26, 0.08]} />
          <meshStandardMaterial color={palette.walnut} roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.04]} castShadow>
        <boxGeometry args={[0.035, 1.2, 0.05]} />
        <meshStandardMaterial color={palette.walnut} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.05, 0.04]} castShadow>
        <boxGeometry args={[1.1, 0.035, 0.05]} />
        <meshStandardMaterial color={palette.walnut} roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.69, 0.1]} castShadow receiveShadow>
        <boxGeometry args={[1.32, 0.04, 0.2]} />
        <meshStandardMaterial color={palette.wood} roughness={0.7} />
      </mesh>
    </Interactive>
  );
}

/* ---------------------------------------------------------------- framed posters */
function Frame({ w = 0.5, h = 0.7, children }: { w?: number; h?: number; children: ReactNode }) {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w + 0.06, h + 0.06, 0.03]} />
        <meshStandardMaterial color={palette.walnut} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial color={palette.paper} roughness={0.95} />
      </mesh>
      <group position={[0, 0, 0.02]}>{children}</group>
    </group>
  );
}

export function Posters() {
  return (
    <group>
      {/* front wall, left of the door: sun over hills */}
      <group position={[-1.8, 1.65, layout.doorZ - 0.09]} rotation-y={Math.PI}>
        <Frame>
          <mesh position={[0, 0.12, 0]}><circleGeometry args={[0.15, 32]} /><meshBasicMaterial color={palette.mustard} /></mesh>
          <mesh position={[-0.1, -0.2, 0.001]}><circleGeometry args={[0.28, 32, 0, Math.PI]} /><meshBasicMaterial color={palette.sage} /></mesh>
          <mesh position={[0.14, -0.28, 0.002]}><circleGeometry args={[0.3, 32, 0, Math.PI]} /><meshBasicMaterial color={palette.teal} /></mesh>
        </Frame>
      </group>
      {/* right wall near the front: type poster */}
      <group position={[layout.roomW / 2 - 0.02, 1.65, 1.6]} rotation-y={-Math.PI / 2}>
        <Frame w={0.55} h={0.75}>
          <mesh position={[0, 0, 0]}><planeGeometry args={[0.5, 0.7]} /><meshBasicMaterial color={palette.terra} /></mesh>
          <Text position={[0, 0.05, 0.002]} font={BOLD} fontSize={0.1} color={palette.paper} anchorX="center" anchorY="middle" maxWidth={0.44} textAlign="center" lineHeight={1}>
            {"make\nthings."}
          </Text>
          <Text position={[0, -0.28, 0.002]} font={FONT} fontSize={0.028} color={palette.cream} anchorX="center">{profile.role}</Text>
        </Frame>
      </group>
      {/* left wall by the back corner: colour grid */}
      <group position={[-layout.roomW / 2 + 0.02, 1.7, -2.1]} rotation-y={Math.PI / 2}>
        <Frame w={0.45} h={0.45}>
          {[0, 1, 2, 3].map((k) => (
            <mesh key={k} position={[(k % 2 ? 1 : -1) * 0.1, (k < 2 ? 1 : -1) * 0.1, 0]}>
              <planeGeometry args={[0.18, 0.18]} />
              <meshBasicMaterial color={[palette.teal, palette.mustard, palette.terra, palette.sage][k]} />
            </mesh>
          ))}
        </Frame>
      </group>
    </group>
  );
}
