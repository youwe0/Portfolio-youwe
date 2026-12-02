"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Html, RoundedBox, Text, useCursor } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Mesh, MeshStandardMaterial, type Object3D } from "three";
import gsap from "gsap";
import { useStore } from "@/lib/store";
import { setJoint } from "@/lib/joints";
import { download, setGlow } from "@/lib/glow";
import { ModelBoundary, Placeholder, useModel } from "@/lib/useModel";
import { palette } from "@/lib/palette";
import { profile } from "@/data/profile";
import { Interactive } from "./Interactive";
import { Steam } from "./Steam";
import { layout } from "./layout";
import { ProjectsScreen } from "@/components/ui/ProjectsScreen";

const FONT = "/fonts/Poppins-Regular.ttf";
const BOLD = "/fonts/Poppins-Bold.ttf";
const TOP = layout.deskTop;
const DX = layout.desk.x;
const DZ = layout.desk.z;

const underName = (o: Object3D | null, name: string) => {
  for (let n: Object3D | null = o; n; n = n.parent) if (n.name === name) return true;
  return false;
};

export function DeskSetup({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <group>
      <ModelBoundary fallback={<Placeholder size={[1.6, 0.75, 0.7]} color={palette.wood} />}>
        <group position={[DX, 0, DZ]}><Desk reduceMotion={reduceMotion} /></group>
      </ModelBoundary>
      <ModelBoundary fallback={<Placeholder size={[0.64, 0.5, 0.05]} color={palette.charcoal} y={TOP} />}>
        <group position={[DX, TOP, -2.28]}><Monitor reduceMotion={reduceMotion} /></group>
      </ModelBoundary>
      <ModelBoundary fallback={<Placeholder size={[0.44, 0.02, 0.18]} color={palette.charcoal} y={TOP} />}>
        <Keyboard position={[DX, TOP, -1.95]} />
      </ModelBoundary>
      <Mouse position={[-1.0, TOP, -1.95]} />
      <ModelBoundary fallback={<Placeholder size={[0.08, 0.1, 0.08]} color={profile.mug.color} y={TOP} />}>
        <Mug position={[-0.68, TOP, -2.2]} />
      </ModelBoundary>
      <ModelBoundary fallback={<Placeholder size={[0.15, 0.45, 0.15]} color={palette.mustard} y={TOP} />}>
        <Lamp position={[-2.0, TOP, -2.3]} reduceMotion={reduceMotion} />
      </ModelBoundary>
      <ModelBoundary fallback={<Placeholder size={[0.23, 0.13, 0.09]} color={palette.terra} y={TOP} />}>
        <Radio position={[-1.92, TOP, -1.95]} />
      </ModelBoundary>
      <ModelBoundary fallback={<Placeholder size={[0.09, 0.16, 0.06]} color={palette.teal} y={TOP} />}>
        <Robot position={[-0.95, TOP, -2.3]} />
      </ModelBoundary>
      <ResumePaper position={[-0.78, TOP + 0.003, -1.93]} />
    </group>
  );
}

/* ---------------------------------------------------------------- desk + sliding drawer */
function Desk({ reduceMotion }: { reduceMotion: boolean }) {
  const { object, joints } = useModel("/models/desk.glb");
  const view = useStore((s) => s.view);
  const [hover, setHover] = useState(false);
  const drawer = useRef({ v: 0 });
  useCursor(hover);

  useEffect(() => {
    const open = view === "contact";
    const tw = gsap.to(drawer.current, {
      v: open ? 0.3 : 0,
      duration: reduceMotion ? 0 : 0.9,
      ease: "power2.inOut",
      onUpdate: () => setJoint(joints, "drawer_slide", drawer.current.v),
    });
    return () => void tw.kill();
  }, [view, joints, reduceMotion]);

  useEffect(() => {
    const node = joints.drawer_slide?.node;
    if (node) setGlow(node, hover && view !== "contact", 0.3);
  }, [hover, joints, view]);

  const isDrawer = (e: ThreeEvent<PointerEvent | MouseEvent>) => underName(e.object, "drawer_slide");
  return (
    <group
      onPointerMove={(e) => {
        e.stopPropagation();
        setHover(isDrawer(e));
      }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => {
        if (isDrawer(e)) {
          e.stopPropagation();
          useStore.getState().setView("contact");
        }
      }}
    >
      <primitive object={object} />
      {hover && view !== "contact" && (
        <Html position={[0.45, 0.62, 0.45]} center style={{ pointerEvents: "none" }} zIndexRange={[30, 0]}>
          <div className="whitespace-nowrap rounded-full bg-charcoal/90 px-3 py-1 text-xs font-medium text-cream shadow-lg ring-1 ring-brass/60">Open the drawer - contact</div>
        </Html>
      )}
    </group>
  );
}

/* ---------------------------------------------------------------- monitor: tilts, zooms, shows the projects */
function Monitor({ reduceMotion }: { reduceMotion: boolean }) {
  const { object, joints } = useModel("/models/monitor.glb");
  const view = useStore((s) => s.view);
  const [hover, setHover] = useState(false);
  const tilt = useRef({ v: 0.06 });

  useEffect(() => {
    const tw = gsap.to(tilt.current, {
      v: view === "projects" ? 0 : hover ? 0.16 : 0.06,
      duration: reduceMotion ? 0 : 0.5,
      ease: "power2.out",
      onUpdate: () => setJoint(joints, "monitor_tilt", tilt.current.v),
    });
    return () => void tw.kill();
  }, [view, hover, joints, reduceMotion]);

  return (
    <>
      <Interactive
        label="Open my projects"
        labelOffset={[0, 0.55, 0.1]}
        onClick={() => useStore.getState().setView("projects")}
        disabled={view === "projects"}
        glow={0.12}
        onHover={setHover}
      >
        <primitive object={object} />
      </Interactive>
      {view === "projects" && (
        <Html
          transform
          position={[0, 0.334, 0.02]}
          distanceFactor={0.4}
          zIndexRange={[40, 0]}
          style={{ width: 600, height: 340 }}
        >
          <ProjectsScreen />
        </Html>
      )}
    </>
  );
}

function Keyboard({ position }: { position: [number, number, number] }) {
  const { object } = useModel("/models/keyboard.glb");
  return <primitive object={object} position={position} />;
}

function Mouse({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <RoundedBox args={[0.06, 0.028, 0.1]} radius={0.012} smoothness={4} position={[0, 0.014, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={palette.cream} roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.029, -0.03]}>
        <boxGeometry args={[0.006, 0.002, 0.03]} />
        <meshStandardMaterial color={palette.charcoal} />
      </mesh>
    </group>
  );
}

function Mug({ position }: { position: [number, number, number] }) {
  const { object } = useModel("/models/mug.glb");
  return (
    <group position={position}>
      <primitive object={object} />
      <Steam position={[0, 0.086, 0]} />
    </group>
  );
}

/* ---------------------------------------------------------------- articulated lamp: click toggles light + moves the arm */
function Lamp({ position, reduceMotion }: { position: [number, number, number]; reduceMotion: boolean }) {
  const { object, joints } = useModel("/models/lamp.glb");
  const lampOn = useStore((s) => s.lampOn);
  const pose = useRef({ arm: 0, elbow: 0, head: 0 });
  const bulb = useMemo(() => {
    let found: MeshStandardMaterial | null = null;
    object.traverse((o) => {
      if (o.name === "bulb" && (o as Mesh).isMesh) found = (o as Mesh).material as MeshStandardMaterial;
    });
    return found as MeshStandardMaterial | null;
  }, [object]);

  useEffect(() => {
    const tw = gsap.to(pose.current, {
      arm: lampOn ? 0 : -0.25,
      elbow: lampOn ? 0 : 0.45,
      head: lampOn ? 0 : -0.5,
      duration: reduceMotion ? 0 : 0.8,
      ease: "back.out(1.4)",
      onUpdate: () => {
        // values are offsets from the pose sand3d exported (lamp.py bakes in lean / elbow / tilt)
        setJoint(joints, "lamp_arm", pose.current.arm);
        setJoint(joints, "lamp_elbow", pose.current.elbow);
        setJoint(joints, "lamp_head", pose.current.head);
      },
    });
    if (bulb) {
      bulb.emissiveIntensity = lampOn ? 2 : 0;
      bulb.color.set(lampOn ? "#ffd9a0" : "#6b5a46");
    }
    return () => void tw.kill();
  }, [lampOn, joints, bulb, reduceMotion]);

  return (
    <Interactive position={position} label={lampOn ? "Turn the lamp off" : "Turn the lamp on"} labelOffset={[0, 0.55, 0]} onClick={() => useStore.getState().toggleLamp()} hit={[0.2, 0.5, 0.26]} hitOffset={[0, 0.24, 0.04]}>
      <primitive object={object} />
    </Interactive>
  );
}

/* ---------------------------------------------------------------- radio: knurled dial toggles the ambient music */
function Radio({ position }: { position: [number, number, number] }) {
  const { object, joints } = useModel("/models/radio.glb");
  const on = useStore((s) => s.radioOn);
  const dial = useRef({ v: 0 });
  useEffect(() => {
    const tw = gsap.to(dial.current, { v: on ? -2.4 : 0, duration: 0.5, ease: "power2.out", onUpdate: () => setJoint(joints, "dial_knob", dial.current.v) });
    return () => void tw.kill();
  }, [on, joints]);
  return (
    <Interactive position={position} label={on ? "Radio: mute" : "Radio: play ambient music"} labelOffset={[0, 0.3, 0]} onClick={() => useStore.getState().toggleRadio()} hit={[0.3, 0.3, 0.2]} hitOffset={[0, 0.12, 0]}>
      <primitive object={object} />
    </Interactive>
  );
}

/* ---------------------------------------------------------------- mini robot: looks around, waves when clicked */
function Robot({ position }: { position: [number, number, number] }) {
  const { object, joints } = useModel("/models/robot.glb");
  const wave = useRef(0);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    setJoint(joints, "robot_head", Math.sin(t * 0.7) * 0.55);
    wave.current = Math.max(0, wave.current - dt);
    setJoint(joints, "robot_arm", wave.current > 0 ? 1.7 + Math.sin(t * 12) * 0.4 : 0);
  });
  return (
    <Interactive position={position} rotation={[0, 0.35, 0]} label="Say hi to the robot" labelOffset={[0, 0.24, 0]} onClick={() => (wave.current = 2.2)} hit={[0.14, 0.2, 0.12]} hitOffset={[0, 0.08, 0]}>
      <primitive object={object} />
    </Interactive>
  );
}

/* ---------------------------------------------------------------- resume paper -> downloads /resume.pdf */
function ResumePaper({ position }: { position: [number, number, number] }) {
  return (
    <Interactive position={position} rotation={[-Math.PI / 2, 0, 0.12]} label="Download resume (PDF)" labelOffset={[0, 0.02, 0.1]} onClick={() => download(profile.resume, "resume.pdf")} hit={[0.2, 0.26, 0.03]} glow={0.25}>
      <mesh receiveShadow castShadow>
        <planeGeometry args={[0.15, 0.21]} />
        <meshStandardMaterial color={palette.paper} roughness={0.95} />
      </mesh>
      <Text position={[0, 0.075, 0.001]} font={BOLD} fontSize={0.017} color={palette.charcoal} anchorX="center">RESUME</Text>
      <Text position={[0, 0.052, 0.001]} font={FONT} fontSize={0.01} color={palette.walnut} anchorX="center" maxWidth={0.13}>{profile.name}</Text>
      {[0.03, 0.012, -0.006, -0.024, -0.042, -0.06].map((y, i) => (
        <mesh key={i} position={[0, y, 0.0008]}>
          <planeGeometry args={[0.1 - (i % 3) * 0.015, 0.004]} />
          <meshBasicMaterial color={i === 0 ? palette.terra : "#cdbd9f"} />
        </mesh>
      ))}
    </Interactive>
  );
}
