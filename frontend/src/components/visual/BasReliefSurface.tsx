"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Float } from "@react-three/drei";
import * as THREE from "three";

export type ReliefTone = "plaster" | "basalt";

interface BasReliefSurfaceProps {
  tone?: ReliefTone;
  paused?: boolean;
  onContextLost?: () => void;
}

/**
 * Elevated architectural basalt/plaster relief scene with dual sweeping studio lights
 * and three calm floating crystalline facet planes orbiting subtly in depth.
 */
function ReliefMesh({ tone = "basalt" }: { tone: ReliefTone }) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const crystalGroupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(11.5, 7.6, 72, 48);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.hypot((x - 1.35) * 0.56, y * 0.68);
      const focal = Math.exp(-dist * dist * 0.34) * 0.92;
      const waves =
        Math.sin(x * 1.15 + Math.sin(y * 0.68) * 1.05) * 0.24 +
        Math.cos(y * 1.85 - x * 0.45) * 0.08;
      const stepped = Math.round((focal + waves) * 6) / 6;
      pos.setZ(i, THREE.MathUtils.lerp(focal + waves, stepped, 0.32));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const basePositions = useMemo(() => {
    const arr = new Float32Array(geometry.attributes.position.array);
    return arr;
  }, [geometry]);

  React.useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // Subtle living architectural wave breath across the relief surface
    const pos = geometry.attributes.position;
    const count = pos.count;
    // Update Z smoothly without allocation
    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];
      const breath = Math.sin(bx * 0.65 + t * 0.42) * Math.cos(by * 0.6 + t * 0.32) * 0.055;
      pos.setZ(i, bz + breath);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();

    if (keyLightRef.current) {
      const targetX = state.pointer.x * 5.2 + Math.sin(t * 0.32) * 2.2;
      const targetY = state.pointer.y * 3.4 + Math.cos(t * 0.26) * 1.4;
      keyLightRef.current.position.x = THREE.MathUtils.lerp(
        keyLightRef.current.position.x,
        targetX,
        dt * 2.4
      );
      keyLightRef.current.position.y = THREE.MathUtils.lerp(
        keyLightRef.current.position.y,
        targetY,
        dt * 2.4
      );
    }

    if (rimLightRef.current) {
      rimLightRef.current.position.x = Math.cos(t * 0.28) * 3.6 + state.pointer.x * 1.6;
      rimLightRef.current.position.y = Math.sin(t * 0.24) * 2.2 + state.pointer.y * 1.2;
    }

    if (meshRef.current) {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        state.pointer.x * 0.06,
        dt * 2
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -state.pointer.y * 0.045,
        dt * 2
      );
    }

    if (crystalGroupRef.current) {
      crystalGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        crystalGroupRef.current.rotation.y,
        state.pointer.x * 0.18 + Math.sin(t * 0.22) * 0.12,
        dt * 2.2
      );
      crystalGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        crystalGroupRef.current.rotation.x,
        -state.pointer.y * 0.1,
        dt * 2.2
      );
    }
  });

  const isPlaster = tone === "plaster";

  return (
    <>
      <color attach="background" args={[isPlaster ? "#ece9e1" : "#0a0b0e"]} />
      <ambientLight intensity={isPlaster ? 0.65 : 0.22} />

      {/* Sweeping grazing key light */}
      <directionalLight
        ref={keyLightRef}
        position={[4.2, 2.8, 2.4]}
        intensity={isPlaster ? 2.0 : 3.1}
        color={isPlaster ? "#ffffff" : "#e3edf3"}
      />

      {/* Warm-cool mineral rim pool floating softly above right focal mound */}
      <pointLight
        ref={rimLightRef}
        position={[2.0, 0.8, 2.1]}
        intensity={isPlaster ? 4.5 : 18}
        distance={9}
        decay={2}
        color={isPlaster ? "#dce8ef" : "#9db8c9"}
      />

      {/* Counter fill light */}
      <directionalLight
        position={[-4.5, -2.5, 2.2]}
        intensity={isPlaster ? 0.55 : 1.05}
        color={isPlaster ? "#b7c4cd" : "#5e859e"}
      />

      {/* Living basalt / plaster relief */}
      <mesh ref={meshRef} geometry={geometry} position={[0.3, 0, -0.5]}>
        <meshStandardMaterial
          color={isPlaster ? "#ece9e1" : "#1f252e"}
          roughness={isPlaster ? 0.86 : 0.54}
          metalness={isPlaster ? 0.03 : 0.44}
        />
      </mesh>

      {/* Subtle architectural floating crystal facets on the right negative space */}
      {!isPlaster && (
        <group ref={crystalGroupRef} position={[2.25, 0.15, 0.55]}>
          <Float speed={1.15} rotationIntensity={0.22} floatIntensity={0.28}>
            <mesh rotation={[0.38, -0.42, 0.24]}>
              <octahedronGeometry args={[0.92, 0]} />
              <meshPhysicalMaterial
                color="#9db8c9"
                roughness={0.14}
                metalness={0.15}
                transparent
                opacity={0.22}
                reflectivity={0.9}
                clearcoat={1}
              />
              <Edges threshold={12} color="#9db8c9" opacity={0.48} transparent />
            </mesh>
          </Float>

          <Float speed={0.9} rotationIntensity={0.18} floatIntensity={0.2}>
            <mesh position={[-0.78, -0.82, 0.45]} rotation={[-0.25, 0.55, 0.12]}>
              <octahedronGeometry args={[0.36, 0]} />
              <meshPhysicalMaterial
                color="#dce8ef"
                roughness={0.12}
                metalness={0.2}
                transparent
                opacity={0.26}
              />
              <Edges threshold={12} color="#dce8ef" opacity={0.55} transparent />
            </mesh>
          </Float>
        </group>
      )}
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
      camera={{ position: [0, 0, 4.5], fov: 42 }}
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
