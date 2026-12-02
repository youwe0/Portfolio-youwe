"use client";
import { Component, type ReactNode, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Mesh, type Material, type Object3D } from "three";
import { collectJoints, type Joints } from "./joints";

export type Model = { object: Object3D; joints: Joints };

/** Load a sand3d GLB once, clone it per use (own materials, so hover glow never leaks) and index its joints. */
export function useModel(url: string): Model {
  const { scene } = useGLTF(url);
  return useMemo(() => {
    const object = scene.clone(true);
    object.traverse((o) => {
      const m = o as Mesh;
      if (!m.isMesh) return;
      m.castShadow = true;
      m.receiveShadow = true;
      m.material = Array.isArray(m.material) ? m.material.map((x: Material) => x.clone()) : m.material.clone();
    });
    return { object, joints: collectJoints(object) };
  }, [scene]);
}

/** If a GLB is missing or fails to parse, show a simple stand-in instead of taking the whole scene down. */
export class ModelBoundary extends Component<{ fallback?: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(e: unknown) {
    console.warn("[portfolio] model failed to load, using placeholder", e);
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}

/** Temporary / fallback box placeholder (metres). */
export function Placeholder({ size = [0.3, 0.3, 0.3], color = "#c9a15a", y = 0 }: { size?: [number, number, number]; color?: string; y?: number }) {
  return (
    <mesh position={[0, y + size[1] / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

export const MODEL_URLS = [
  "door", "desk", "monitor", "keyboard", "mug", "lamp", "radio", "robot", "gears", "clock",
  "shelf", "trophy", "plant", "plaque_linkedin", "plaque_github", "bike",
].map((n) => `/models/${n}.glb`);
