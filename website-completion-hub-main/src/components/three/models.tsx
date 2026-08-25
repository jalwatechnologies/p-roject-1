import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";

/**
 * Procedural stand-in geometry.
 *
 * Real .glb / .gltf assets can be dropped into /public/models and passed via the
 * `modelUrl` prop of <LuxuryProductScene />; these primitives are only used until
 * the store supplies photographed 3D scans.
 */

const gold = "#c9a227";
const steel = "#cfd2d6";

export function WatchModel({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = -0.25 + scrollProgress * 0.5;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.05;
  });

  return (
    <group ref={group} scale={1.15}>
      {/* case */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 0.24, 96]} />
        <meshStandardMaterial color={steel} metalness={1} roughness={0.18} />
      </mesh>
      {/* bezel */}
      <mesh position={[0, 0.13, 0]}>
        <torusGeometry args={[0.98, 0.055, 32, 128]} />
        <meshStandardMaterial color={gold} metalness={1} roughness={0.22} />
      </mesh>
      {/* dial */}
      <mesh position={[0, 0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.92, 96]} />
        <meshStandardMaterial color="#0b0b0b" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* crystal */}
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.93, 96]} />
        <meshPhysicalMaterial
          transmission={0.95}
          thickness={0.2}
          roughness={0.02}
          metalness={0}
          ior={1.5}
        />
      </mesh>
      {/* hands */}
      <mesh position={[0, 0.15, -0.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.035, 0.55]} />
        <meshStandardMaterial color={gold} metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0.16, 0.15, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <planeGeometry args={[0.025, 0.38]} />
        <meshStandardMaterial color={steel} metalness={1} roughness={0.2} />
      </mesh>
      {/* crown */}
      <mesh position={[1.03, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.12, 24]} />
        <meshStandardMaterial color={gold} metalness={1} roughness={0.25} />
      </mesh>
      {/* strap */}
      {[1, -1].map((dir) => (
        <mesh key={dir} position={[0, 0, dir * 1.25]} rotation={[dir * 0.25, 0, 0]} castShadow>
          <boxGeometry args={[0.75, 0.09, 1.2]} />
          <meshStandardMaterial color="#141414" roughness={0.85} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

export function EyewearModel({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.5 + scrollProgress * 0.6;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.04;
    group.current.rotation.x = -0.08 + delta * 0;
  });

  const lens = (x: number) => (
    <group key={x} position={[x, 0, 0]}>
      <mesh>
        <torusGeometry args={[0.55, 0.035, 24, 96]} />
        <meshStandardMaterial color={gold} metalness={1} roughness={0.2} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.54, 64]} />
        <meshPhysicalMaterial
          color="#101010"
          transmission={0.85}
          thickness={0.1}
          roughness={0.05}
          metalness={0.1}
          ior={1.45}
        />
      </mesh>
    </group>
  );

  return (
    <group ref={group} scale={1.25}>
      {lens(-0.72)}
      {lens(0.72)}
      {/* bridge */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.42, 0.035, 0.035]} />
        <meshStandardMaterial color={gold} metalness={1} roughness={0.2} />
      </mesh>
      {/* temples */}
      {[-1, 1].map((dir) => (
        <mesh key={dir} position={[dir * 1.32, 0.05, -0.42]} rotation={[0, dir * 0.45, 0]}>
          <boxGeometry args={[0.035, 0.035, 1.05]} />
          <meshStandardMaterial color={gold} metalness={1} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

/** Drop-in renderer for a real .glb once supplied. */
export function GltfModel({ url, scrollProgress = 0 }: { url: string; scrollProgress?: number }) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(url);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = -0.15 + scrollProgress * 0.4;
  });

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  );
}
