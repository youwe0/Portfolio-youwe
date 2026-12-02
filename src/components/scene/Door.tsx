"use client";
import { useEffect, useRef } from "react";
import { Text } from "@react-three/drei";
import type { Group } from "three";
import gsap from "gsap";
import { useStore } from "@/lib/store";
import { setJoint } from "@/lib/joints";
import { useModel } from "@/lib/useModel";
import { profile } from "@/data/profile";
import { Interactive } from "./Interactive";
import { layout } from "./layout";

const FONT = "/fonts/Poppins-Bold.ttf";

/** Entry door. sand3d joint `door_hinge` swings the leaf; the name on the brass plate swings with it. */
export function Door({ reduceMotion }: { reduceMotion: boolean }) {
  const { object, joints } = useModel("/models/door.glb");
  const open = useStore((s) => s.doorOpen);
  const view = useStore((s) => s.view);
  const nameRef = useRef<Group>(null);
  const angle = useRef({ a: 0 });

  const apply = () => {
    setJoint(joints, "door_hinge", angle.current.a);
    if (nameRef.current) nameRef.current.rotation.y = angle.current.a;
  };

  useEffect(() => {
    if (!open) return;
    const max = joints.door_hinge?.upper ?? 1.9;
    const tween = gsap.to(angle.current, {
      a: max,
      duration: reduceMotion ? 0 : 1.3,
      ease: "power2.inOut",
      onUpdate: apply,
      onComplete: () => {
        apply();
        // the camera walks in once the door is open
        if (useStore.getState().view === "door") useStore.getState().setView("overview");
      },
    });
    return () => void tween.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <group position={[0, 0, layout.doorZ]}>
      <Interactive label="Knock knock - open the door" onClick={() => useStore.getState().openDoor()} disabled={open || view !== "door"} glow={0.18}>
        <primitive object={object} />
      </Interactive>
      {/* name on the brass plate, hinged with the leaf: pivot at the hinge edge (x = -0.5) */}
      <group position={[-0.5, 0, 0]} ref={nameRef}>
        <Text position={[0.5, 1.628, 0.034]} font={FONT} fontSize={0.065} maxWidth={0.4} anchorX="center" anchorY="middle" color="#f7f0e2" textAlign="center">
          {profile.name}
        </Text>
      </group>
    </group>
  );
}
