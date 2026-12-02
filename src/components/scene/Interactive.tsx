"use client";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Html, useCursor } from "@react-three/drei";
import type { Group } from "three";
import type { ThreeElements } from "@react-three/fiber";
import { setGlow } from "@/lib/glow";

type Props = Omit<ThreeElements["group"], "onClick" | "children"> & {
  label?: string;
  labelOffset?: [number, number, number];
  onClick?: () => void;
  onHover?: (hovered: boolean) => void;
  disabled?: boolean;
  glow?: number;
  /** invisible, larger hit box [w,h,d] centred at hitOffset: easier taps on phones */
  hit?: [number, number, number];
  hitOffset?: [number, number, number];
  children: ReactNode;
};

/** Pointer cursor + warm highlight + short label on hover, click handler. Wrap anything clickable in this. */
export function Interactive({ label, labelOffset = [0, 0.25, 0], onClick, onHover, disabled, glow = 0.35, hit, hitOffset = [0, 0, 0], children, ...group }: Props) {
  const ref = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && !disabled);

  useEffect(() => {
    if (ref.current) setGlow(ref.current, hovered && !disabled, glow);
  }, [hovered, disabled, glow]);

  return (
    <group
      ref={ref}
      {...group}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover?.(true);
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover?.(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onClick?.();
      }}
    >
      {children}
      {hit && (
        <mesh position={hitOffset}>
          <boxGeometry args={hit} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      {hovered && !disabled && label && (
        <Html position={labelOffset} center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full bg-charcoal/90 px-3 py-1 text-xs font-medium text-cream shadow-lg ring-1 ring-brass/60">
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}
