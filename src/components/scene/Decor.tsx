"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Html, Text, useCursor } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Box3, type Group, type Mesh, type MeshStandardMaterial, type Object3D, type Points, Vector3 } from "three";
import gsap from "gsap";
import { useStore } from "@/lib/store";
import { setGlow } from "@/lib/glow";
import { ModelBoundary, Placeholder, useModel } from "@/lib/useModel";
import { palette } from "@/lib/palette";
import { books, profile } from "@/data/profile";
import { Interactive } from "./Interactive";
import { bookCenters, layout } from "./layout";
import { softDot } from "./Steam";
import { sky } from "./daylight";

const BOLD = "/fonts/Poppins-Bold.ttf";

/* ---------------------------------------------------------------- bookshelf: every book is a skill or a certificate */
const bookIndex = (o: Object3D | null) => {
  for (let n: Object3D | null = o; n; n = n.parent) {
    const m = /^(?:book|band)_(\d+)$/.exec(n.name);
    if (m) return Number(m[1]);
  }
  return null;
};

export function Shelf() {
  return (
    <ModelBoundary fallback={<Placeholder size={[0.9, 1.75, 0.28]} color={palette.wood} />}>
      <ShelfInner />
    </ModelBoundary>
  );
}

function ShelfInner() {
  const { object } = useModel("/models/shelf.glb");
  const wrapper = useRef<Group>(null);
  const [hover, setHover] = useState<number | null>(null);
  const view = useStore((s) => s.view);
  useCursor(hover !== null || false);

  const nodes = useMemo(() => {
    const arr: Object3D[] = [];
    object.traverse((o) => {
      const m = /^book_(\d+)$/.exec(o.name);
      if (m) arr[Number(m[1])] = o;
    });
    return arr;
  }, [object]);

  // let the camera rig know where each book really is
  useEffect(() => {
    wrapper.current?.updateWorldMatrix(true, true);
    nodes.forEach((n, i) => {
      if (n) bookCenters[i] = new Box3().setFromObject(n).getCenter(new Vector3());
    });
  }, [nodes]);

  useEffect(() => {
    nodes.forEach((n, i) => n && setGlow(n, hover === i, 0.55));
  }, [hover, nodes]);

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHover(bookIndex(e.object));
  };
  const labelAt = hover !== null ? bookCenters[hover] : null;

  return (
    <>
      <group
        ref={wrapper}
        position={[layout.shelfX, 0, layout.shelfZ]}
        rotation={[0, Math.PI / 2, 0]}
        onPointerMove={onMove}
        onPointerOut={() => setHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          const i = bookIndex(e.object);
          if (i !== null) useStore.getState().focusBook(i);
          else if (view !== "shelf") useStore.getState().setView("shelf");
        }}
      >
        <primitive object={object} />
      </group>
      {labelAt && hover !== null && books[hover] && (
        <Html position={[labelAt.x + 0.12, labelAt.y + 0.18, labelAt.z]} center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full bg-charcoal/90 px-3 py-1 text-xs font-medium text-cream shadow-lg ring-1 ring-brass/60">
            {books[hover].label} <span className="text-brass">- {books[hover].kind}</span>
          </div>
        </Html>
      )}
    </>
  );
}

export function Trophy() {
  return (
    <ModelBoundary fallback={null}>
      <TrophyInner />
    </ModelBoundary>
  );
}
function TrophyInner() {
  const { object } = useModel("/models/trophy.glb");
  return (
    <Interactive position={[layout.shelfX, 1.75, layout.shelfZ + 0.1]} rotation={[0, Math.PI / 2, 0]} label={profile.certificates[0] ?? "Trophy"} labelOffset={[0, 0.25, 0]} onClick={() => useStore.getState().focusBook(profile.skills.length)} hit={[0.12, 0.2, 0.1]} hitOffset={[0, 0.09, 0]}>
      <primitive object={object} />
    </Interactive>
  );
}

/* ---------------------------------------------------------------- plant: sways, click gives it a shake */
export function Plant() {
  return (
    <ModelBoundary fallback={<Placeholder size={[0.3, 0.5, 0.3]} color={palette.sage} />}>
      <PlantInner />
    </ModelBoundary>
  );
}
function PlantInner() {
  const { object } = useModel("/models/plant.glb");
  const sway = useRef<Group>(null);
  const shake = useRef({ a: 0 });
  useFrame((s) => {
    if (sway.current) sway.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.9) * 0.012 + shake.current.a;
  });
  return (
    <Interactive
      position={[2.5, 0, 1.75]}
      label="Water me?"
      labelOffset={[0, 0.6, 0]}
      hit={[0.45, 0.45, 0.45]}
      hitOffset={[0, 0.2, 0]}
      onClick={() => {
        shake.current.a = 0.09;
        gsap.to(shake.current, { a: 0, duration: 1.6, ease: "elastic.out(1,0.25)" });
      }}
    >
      <group ref={sway}>
        <primitive object={object} />
      </group>
    </Interactive>
  );
}

/* ---------------------------------------------------------------- sleeping cat on the rug */
export function Cat() {
  const body = useRef<Mesh>(null);
  const zz = useRef<Group>(null);
  const purr = useRef(0);
  const [purring, setPurring] = useState(false);
  const fur = "#d98c5f";
  const belly = palette.cream;

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    purr.current = Math.max(0, purr.current - dt);
    const rate = purr.current > 0 ? 9 : 1.5;
    const amp = purr.current > 0 ? 0.03 : 0.045;
    if (body.current) body.current.scale.set(0.21, 0.1 * (1 + amp * Math.sin(t * rate)), 0.13);
    if (zz.current) {
      zz.current.position.y = 0.2 + ((t * 0.12) % 0.12);
      zz.current.visible = purr.current <= 0;
    }
    if (purr.current <= 0 && purring) setPurring(false);
  });

  return (
    <Interactive
      position={[0.95, 0.04, 0.75]}
      rotation={[0, -0.6, 0]}
      label="Don't wake the cat... pet it"
      labelOffset={[0, 0.32, 0]}
      hit={[0.5, 0.2, 0.34]}
      hitOffset={[0.04, 0.07, 0]}
      onClick={() => {
        purr.current = 2.4;
        setPurring(true);
      }}
    >
      <mesh ref={body} position={[0, 0.09, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={fur} roughness={1} />
      </mesh>
      <mesh position={[0.02, 0.045, 0.07]} scale={[0.15, 0.05, 0.05]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color={belly} roughness={1} />
      </mesh>
      <mesh position={[0.2, 0.08, 0.04]} castShadow>
        <sphereGeometry args={[0.075, 20, 16]} />
        <meshStandardMaterial color={fur} roughness={1} />
      </mesh>
      {[-1, 1].map((k) => (
        <mesh key={k} position={[0.22, 0.15, 0.04 + k * 0.045]} rotation={[k * 0.3, 0, -0.2]} castShadow>
          <coneGeometry args={[0.025, 0.05, 4]} />
          <meshStandardMaterial color={fur} roughness={1} />
        </mesh>
      ))}
      {[-1, 1].map((k) => (
        <mesh key={k} position={[0.265, 0.085, 0.04 + k * 0.03]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.004, 0.003, 0.02]} />
          <meshBasicMaterial color={palette.charcoal} />
        </mesh>
      ))}
      <mesh position={[-0.2, 0.05, -0.05]} rotation={[Math.PI / 2, 0, 0.6]} castShadow>
        <torusGeometry args={[0.11, 0.022, 8, 18, Math.PI * 1.1]} />
        <meshStandardMaterial color={fur} roughness={1} />
      </mesh>
      <group ref={zz} position={[0.22, 0.2, 0.04]}>
        <Text font={BOLD} fontSize={0.07} color={palette.walnut} fillOpacity={0.75} anchorX="left">
          z z z
        </Text>
      </group>
      {purring && (
        <Text position={[0.1, 0.3, 0]} font={BOLD} fontSize={0.07} color={palette.terra} anchorX="center">
          purr~
        </Text>
      )}
    </Interactive>
  );
}

/* ---------------------------------------------------------------- floating dust in the window light */
export function Dust({ count = 140 }: { count?: number }) {
  const ref = useRef<Points>(null);
  const map = useMemo(softDot, []);
  const data = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -2.9 + Math.random() * 2.6;
      pos[i * 3 + 1] = 0.3 + Math.random() * 2.4;
      pos[i * 3 + 2] = -2 + Math.random() * 3;
      seed[i * 3] = Math.random() * 6.28;
      seed[i * 3 + 1] = 0.02 + Math.random() * 0.05;
      seed[i * 3 + 2] = Math.random() * 6.28;
    }
    return { pos, seed };
  }, [count]);

  useFrame((s, dt) => {
    const p = ref.current;
    if (!p) return;
    const a = p.geometry.attributes.position;
    const t = s.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const k = data.seed[i * 3 + 1];
      a.setX(i, a.getX(i) + Math.sin(t * 0.3 + data.seed[i * 3]) * k * dt);
      a.setY(i, a.getY(i) + (Math.sin(t * 0.2 + data.seed[i * 3 + 2]) * 0.5 - 0.1) * k * dt);
      a.setZ(i, a.getZ(i) + Math.cos(t * 0.25 + data.seed[i * 3]) * k * dt);
      if (a.getY(i) < 0.15) a.setY(i, 2.7);
      if (a.getY(i) > 2.8) a.setY(i, 0.2);
    }
    a.needsUpdate = true;
    (p.material as { opacity: number }).opacity = 0.15 + 0.45 * sky.d;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial map={map} size={0.035} sizeAttenuation transparent depthWrite={false} color="#fff1d0" opacity={0.5} />
    </points>
  );
}
