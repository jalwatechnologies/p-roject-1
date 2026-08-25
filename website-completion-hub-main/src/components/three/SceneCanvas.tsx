import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { EyewearModel, GltfModel, WatchModel } from "./models";
import type { Group } from "three";

export interface SceneProps {
  kind: "watch" | "eyewear";
  modelUrl?: string;
  /** 0 → 1 progress of the section through the viewport. */
  progress?: number;
  /** Lower detail for mobile / tablet. */
  lite?: boolean;
}

function CameraRig({ progress = 0, lite }: { progress?: number; lite?: boolean }) {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const targetX = lite ? 0 : (state.pointer.x * 0.35 + Math.sin(progress * Math.PI) * 0.3);
    const targetY = lite ? 0 : state.pointer.y * 0.2 - progress * 0.3;
    group.current.rotation.y += (targetX - group.current.rotation.y) * Math.min(1, delta * 2);
    group.current.rotation.x += (targetY * 0.4 - group.current.rotation.x) * Math.min(1, delta * 2);
    group.current.scale.setScalar(1 + progress * 0.12);
  });
  return <group ref={group}>{null}</group>;
}

export default function SceneCanvas({ kind, modelUrl, progress = 0, lite = false }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 4.2], fov: 38 }}
      dpr={lite ? [1, 1.4] : [1, 2]}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      shadows={!lite}
      frameloop="always"
    >
      <color attach="background" args={["#0a0a0a"]} />
      <fog attach="fog" args={["#0a0a0a", 6, 14]} />
      <ambientLight intensity={0.25} />
      <spotLight
        position={[4, 6, 4]}
        angle={0.5}
        penumbra={1}
        intensity={40}
        castShadow={!lite}
        color="#ffffff"
      />
      <pointLight position={[-4, -1, -3]} intensity={18} color="#e8c37a" />

      <Suspense fallback={null}>
        <CameraRig progress={progress} lite={lite} />
        <group rotation={[0, progress * 0.9, 0]} position={[0, -progress * 0.2, progress * 0.5]}>
          {modelUrl ? (
            <GltfModel url={modelUrl} scrollProgress={progress} />
          ) : kind === "watch" ? (
            <WatchModel scrollProgress={progress} />
          ) : (
            <EyewearModel scrollProgress={progress} />
          )}
        </group>
        {!lite && (
          <ContactShadows
            position={[0, -1.6, 0]}
            opacity={0.55}
            scale={12}
            blur={3}
            far={4}
            color="#000000"
          />
        )}
        <Environment resolution={lite ? 128 : 256}>
          <Lightformer intensity={2.4} position={[0, 4, 2]} scale={[8, 3, 1]} color="#ffffff" />
          <Lightformer
            intensity={1.6}
            position={[-4, 1, 2]}
            scale={[3, 6, 1]}
            color="#f0d49a"
            form="rect"
          />
          <Lightformer
            intensity={1.1}
            position={[4, -1, -3]}
            scale={[4, 4, 1]}
            color="#8a8a8a"
            form="ring"
          />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
