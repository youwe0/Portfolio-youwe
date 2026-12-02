"use client";
import { RoundedBox, Text } from "@react-three/drei";
import { useStore } from "@/lib/store";
import { palette } from "@/lib/palette";
import { profile } from "@/data/profile";
import { Interactive } from "./Interactive";

const BOLD = "/fonts/Poppins-Bold.ttf";

/** Bean bag + gaming table on the right wall. Click to see hobbies. */
export function Hobbies() {
  const active = useStore((s) => s.view === "hobbies");
  return (
    <Interactive
      position={[2.55, 0, -1.2]}
      label="My hobbies - gaming corner"
      labelOffset={[0, 1.05, 0]}
      onClick={() => useStore.getState().setView("hobbies")}
      disabled={active}
      glow={0.2}
      hit={[1.5, 1.1, 1.5]}
      hitOffset={[-0.3, 0.5, 0.2]}
    >
      {/* bean bag leaning on the wall */}
      <group position={[-0.1, 0, 0.75]}>
        <mesh position={[0, 0.27, 0]} scale={[0.52, 0.3, 0.5]} castShadow receiveShadow>
          <sphereGeometry args={[1, 28, 20]} />
          <meshStandardMaterial color={palette.mustard} roughness={1} />
        </mesh>
        <mesh position={[0.3, 0.5, 0]} scale={[0.26, 0.38, 0.42]} castShadow>
          <sphereGeometry args={[1, 28, 20]} />
          <meshStandardMaterial color={palette.mustard} roughness={1} />
        </mesh>
        <mesh position={[-0.12, 0.5, 0]} scale={[0.3, 0.1, 0.3]}>
          <sphereGeometry args={[1, 20, 12]} />
          <meshStandardMaterial color="#c98a1f" roughness={1} />
        </mesh>
      </group>
      {/* small round table */}
      <group position={[0.15, 0, -0.3]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.04, 32]} />
          <meshStandardMaterial color={palette.wood} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.05, 0.5, 12]} />
          <meshStandardMaterial color={palette.walnut} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.02, 24]} />
          <meshStandardMaterial color={palette.walnut} roughness={0.6} />
        </mesh>
        {/* TV on the table, screen facing into the room */}
        <group position={[0, 0.52, 0]} rotation={[0, -0.62, 0]}>
          <RoundedBox args={[0.2, 0.016, 0.12]} radius={0.006} smoothness={4} position={[0, 0.008, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={palette.charcoal} roughness={0.5} />
          </RoundedBox>
          <mesh position={[0, 0.035, 0]} castShadow>
            <boxGeometry args={[0.035, 0.05, 0.03]} />
            <meshStandardMaterial color={palette.charcoal} roughness={0.5} />
          </mesh>
          <RoundedBox args={[0.52, 0.33, 0.03]} radius={0.012} smoothness={4} position={[0, 0.22, 0]} castShadow>
            <meshStandardMaterial color={palette.charcoal} roughness={0.45} />
          </RoundedBox>
          {/* big glowing screen with the game logos */}
          <mesh position={[0, 0.22, 0.016]}>
            <planeGeometry args={[0.48, 0.285]} />
            <meshBasicMaterial color="#0b1518" />
          </mesh>
          <Text position={[0, 0.315, 0.018]} font={BOLD} fontSize={0.05} color={palette.mustard} anchorX="center" anchorY="middle">
            GAME ON
          </Text>
          {profile.hobbies.slice(0, 3).map((h, i) => (
            <group key={h.name} position={[(i - 1) * 0.155, 0.215, 0.018]}>
              <mesh>
                <planeGeometry args={[0.145, 0.085]} />
                <meshBasicMaterial color={[palette.mustard, palette.terra, palette.teal][i % 3]} />
              </mesh>
              <Text position={[0, 0, 0.001]} font={BOLD} fontSize={h.name.length > 6 ? 0.022 : 0.028} color={i === 0 ? palette.charcoal : palette.cream} anchorX="center" anchorY="middle">
                {h.name.toUpperCase()}
              </Text>
            </group>
          ))}
          <mesh position={[0, 0.052, 0.017]}>
            <boxGeometry args={[0.018, 0.004, 0.002]} />
            <meshStandardMaterial color={palette.mustard} emissive={palette.mustard} emissiveIntensity={2} />
          </mesh>
        </group>
        {/* controller */}
        <group position={[0.14, 0.535, 0.18]} rotation={[0, -0.4, 0]}>
          <mesh castShadow><boxGeometry args={[0.15, 0.03, 0.09]} /><meshStandardMaterial color={palette.charcoal} roughness={0.5} /></mesh>
          {[-0.04, 0.04].map((x) => (
            <mesh key={x} position={[x, 0.02, 0.01]}><cylinderGeometry args={[0.01, 0.01, 0.015, 12]} /><meshStandardMaterial color={palette.cream} /></mesh>
          ))}
        </group>
      </group>
      {/* gaming console standing on the floor beside the table */}
      <group position={[0.28, 0, 0.32]} rotation={[0, -0.6, 0]}>
        <RoundedBox args={[0.16, 0.36, 0.22]} radius={0.025} smoothness={4} position={[0, 0.18, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={palette.cream} roughness={0.55} />
        </RoundedBox>
        <mesh position={[0, 0.18, 0.111]} castShadow>
          <boxGeometry args={[0.14, 0.31, 0.012]} />
          <meshStandardMaterial color={palette.charcoal} roughness={0.4} />
        </mesh>
        <mesh position={[0.045, 0.18, 0.118]}>
          <boxGeometry args={[0.012, 0.26, 0.004]} />
          <meshStandardMaterial color="#7fd0d8" emissive="#5bb8c4" emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[0.045, 0.055, 0.119]}>
          <boxGeometry args={[0.012, 0.012, 0.005]} />
          <meshStandardMaterial color={palette.mustard} emissive={palette.mustard} emissiveIntensity={2} />
        </mesh>
      </group>
      <Text position={[0.6, 1.0, 0.2]} rotation={[0, -Math.PI / 2, 0]} font={BOLD} fontSize={0.09} color={palette.terra} anchorX="center">
        GAME ON
      </Text>
    </Interactive>
  );
}
