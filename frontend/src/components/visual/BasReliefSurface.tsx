"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type ReliefTone = "plaster" | "basalt";

interface BasReliefSurfaceProps {
  tone?: ReliefTone;
  paused?: boolean;
  onContextLost?: () => void;
}

/**
 * Architectural stepped bas-relief monolith surface inspired by Immersive Garden.
 * Fast directional lighting over procedural wave geometry (no transmission buffer overhead).
 */
function ReliefMesh({ tone = "basalt" }: { tone: ReliefTone }) {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(9.5, 6.2, 128, 84);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Sculpted architectural contour bands + soft focal dome
      const dist = Math.hypot((x - 0.8) * 0.65, y * 0.72);
      const focal = Math.exp(-dist * dist * 0.42) * 0.85;
      const ridges = Math.sin(x * 1.25 + Math.sin(y * 0.72) * 0.95) * 0.22;
      const micro = Math.cos(y * 2.2 - x * 0.4) * 0.06;
      const stepped = Math.round((focal + ridges) * 7) / 7;
      pos.setZ(i, THREE.MathUtils.lerp(focal + ridges + micro, stepped, 0.42));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  React.useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    if (lightRef.current) {
      const targetX = state.pointer.x * 4.5 + Math.sin(t * 0.28) * 1.4;
      const targetY = state.pointer.y * 3.0 + Math.cos(t * 0.22) * 0.9;
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        targetX,
        dt * 2.2
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        targetY,
        dt * 2.2
      );
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        state.pointer.x * 0.06,
        dt * 2
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -state.pointer.y * 0.04,
        dt * 2
      );
    }
  });

  const isPlaster = tone === "plaster";

  return (
    <>
      <color attach="background" args={[isPlaster ? "#e9e7e1" : "#090b0e"]} />
      <ambientLight intensity={isPlaster ? 0.62 : 0.22} />
      <directionalLight
        ref={lightRef}
        position={[3.8, 2.4, 2.6]}
        intensity={isPlaster ? 1.95 : 2.8}
        color={isPlaster ? "#ffffff" : "#dce8ef"}
      />
      <directionalLight
        position={[-4, -2, 2.0]}
        intensity={isPlaster ? 0.5 : 1.15}
        color={isPlaster ? "#b7c4cd" : "#8baec4"}
      />
      <mesh ref={meshRef} geometry={geometry} position={[0.25, 0, -0.35]}>
        <meshStandardMaterial
          color={isPlaster ? "#eae8e2" : "#222933"}
          roughness={isPlaster ? 0.86 : 0.62}
          metalness={isPlaster ? 0.02 : 0.38}
        />
      </mesh>
    </>
  );
}

export default function BasReliefSurface({
  tone = "basalt",
  paused = false,
  onContextLost,
}: BasReliefSurfaceProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 4.4], fov: 40 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost?.();
        });
      }}
    >
      <ReliefMesh tone={tone} />
    </Canvas>
  );
}
