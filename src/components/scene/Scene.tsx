"use client";
import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer, PerformanceMonitor, useGLTF } from "@react-three/drei";
import { PCFSoftShadowMap } from "three";
import { useStore } from "@/lib/store";
import { MODEL_URLS } from "@/lib/useModel";
import { useQuality } from "@/lib/useQuality";
import { CameraRig } from "./CameraRig";
import { Room } from "./Room";
import { Lights } from "./Lights";
import { Door } from "./Door";
import { DeskSetup } from "./DeskSetup";
import { ExperienceBoards, Plaques, WallClock, WallGears, WindowView, Posters } from "./Walls";
import { Bike } from "./Bike";
import { Hobbies } from "./Hobbies";
import { Shelf, Trophy, Plant, Cat, Dust } from "./Decor";

MODEL_URLS.forEach((u) => useGLTF.preload(u));

export default function Scene() {
  const { low, reduceMotion } = useQuality();
  const [dprMax, setDprMax] = useState(2);
  const failWebgl = useStore((s) => s.failWebgl);

  return (
    <Canvas
      aria-hidden
      shadows={low ? false : { type: PCFSoftShadowMap }}
      dpr={[1, low ? Math.min(dprMax, 1.25) : dprMax]}
      gl={{ antialias: !low, powerPreference: "high-performance" }}
      camera={{ fov: 50, near: 0.05, far: 80, position: [0, 1.5, 8] }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          failWebgl();
        });
      }}
    >
      <PerformanceMonitor onDecline={() => setDprMax(1.25)} onIncline={() => setDprMax(low ? 1.25 : 2)} />
      <AdaptiveDpr pixelated={false} />
      <Suspense fallback={null}>
        <CameraRig parallax={!low && !reduceMotion} reduceMotion={reduceMotion} />
        <Lights shadows={!low} />
        {/* offline reflection environment (no HDR download): warm softboxes so brass / steel are not black */}
        <Environment resolution={64} environmentIntensity={0.55}>
          <Lightformer form="rect" intensity={3} color="#fff1d6" position={[-5, 3, 0]} scale={[6, 4, 1]} rotation-y={Math.PI / 2} />
          <Lightformer form="rect" intensity={2} color="#ffd9a8" position={[0, 4, 4]} scale={[8, 3, 1]} rotation-x={Math.PI / 2} />
          <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[4, 2, 6]} scale={[6, 4, 1]} />
        </Environment>
        <Room />
        <Door reduceMotion={reduceMotion} />
        <DeskSetup reduceMotion={reduceMotion} />
        <ExperienceBoards />
        <Plaques />
        <WallClock />
        <WallGears />
        <WindowView />
        <Posters />
        <Shelf />
        <Trophy />
        <Plant />
        <Cat />
        <Bike />
        <Hobbies />
        <Dust count={low ? 60 : 140} />
      </Suspense>
    </Canvas>
  );
}
