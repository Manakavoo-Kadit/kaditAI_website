"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Edges,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";

export type PrismMaterialPreset = "mineral" | "monochrome" | "frosted";

interface ThreeSlabPrismProps {
  preset?: PrismMaterialPreset;
  paused?: boolean;
  onContextLost?: () => void;
}

const PRESETS = {
  mineral: {
    color: "#dcebf4",
    attenuationColor: "#48748f",
    roughness: 0.14,
    chromaticAberration: 0.055,
    thickness: 0.9,
    rimColor: "#9cc0d6",
    edgeColor: "#a8c7da",
    glowColor: "#355a70",
    coreColor: "#252f3a",
  },
  monochrome: {
    color: "#f4f3ef",
    attenuationColor: "#848d98",
    roughness: 0.09,
    chromaticAberration: 0.015,
    thickness: 0.75,
    rimColor: "#f4f3ef",
    edgeColor: "#e4e3de",
    glowColor: "#414852",
    coreColor: "#272d35",
  },
  frosted: {
    color: "#dbe3e9",
    attenuationColor: "#5c6c79",
    roughness: 0.36,
    chromaticAberration: 0.03,
    thickness: 1.05,
    rimColor: "#b8cad6",
    edgeColor: "#cbd6de",
    glowColor: "#475966",
    coreColor: "#2b343e",
  },
} as const;

function PrismSculpture({ preset = "mineral" }: { preset: PrismMaterialPreset }) {
  const groupRef = useRef<THREE.Group>(null);
  const slab1Ref = useRef<THREE.Mesh>(null);
  const slab2Ref = useRef<THREE.Mesh>(null);
  const slab3Ref = useRef<THREE.Mesh>(null);

  const cfg = PRESETS[preset];

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      // Restrained pointer-reactive parallax tilt
      const targetY = -0.34 + state.pointer.x * 0.28 + Math.sin(t * 0.28) * 0.09;
      const targetX = 0.1 - state.pointer.y * 0.15 + Math.cos(t * 0.22) * 0.04;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        dt * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        dt * 3
      );
    }

    // Subtle counter-breathing between the 3 architectural planes (Explore / Engineer / Solve)
    if (slab1Ref.current) {
      slab1Ref.current.position.y = 0.14 + Math.sin(t * 0.45) * 0.06;
    }
    if (slab2Ref.current) {
      slab2Ref.current.position.y = Math.sin(t * 0.45 + 1.4) * 0.05;
    }
    if (slab3Ref.current) {
      slab3Ref.current.position.y = -0.14 + Math.sin(t * 0.45 + 2.8) * 0.06;
    }
  });

  return (
    <Float speed={1.0} rotationIntensity={0.07} floatIntensity={0.12}>
      <group ref={groupRef} position={[0, -0.02, 0]}>
        {/* Backlit architectural lightbar behind the glass slabs so refraction glows subtly */}
        <mesh position={[-0.2, 0.1, -1.05]} rotation={[0, 0, -0.12]}>
          <planeGeometry args={[1.65, 2.7]} />
          <meshBasicMaterial color={cfg.glowColor} transparent opacity={0.34} />
        </mesh>
        <mesh position={[0.45, -0.2, -0.95]} rotation={[0, 0, 0.1]}>
          <planeGeometry args={[0.9, 2.2]} />
          <meshBasicMaterial color={cfg.rimColor} transparent opacity={0.22} />
        </mesh>

        {/* Precision brushed anodized inner core */}
        <mesh position={[0.02, 0, -0.18]} rotation={[0, 0.15, 0.04]}>
          <boxGeometry args={[0.42, 2.15, 0.22]} />
          <meshStandardMaterial
            color={cfg.coreColor}
            metalness={0.78}
            roughness={0.3}
          />
          <Edges threshold={15} color={cfg.rimColor} opacity={0.35} transparent />
        </mesh>

        {/* Slab 1 — Explore */}
        <mesh
          ref={slab1Ref}
          position={[-0.92, 0.14, -0.34]}
          rotation={[0, -0.28, -0.09]}
        >
          <boxGeometry args={[1.08, 2.55, 0.12]} />
          <MeshTransmissionMaterial
            resolution={256}
            samples={4}
            transmission={0.96}
            roughness={cfg.roughness}
            thickness={cfg.thickness}
            ior={1.48}
            chromaticAberration={cfg.chromaticAberration}
            attenuationColor={cfg.attenuationColor}
            attenuationDistance={2.2}
            color={cfg.color}
            distortion={0.04}
            distortionScale={0.2}
            temporalDistortion={0.04}
          />
          <Edges threshold={15} color={cfg.edgeColor} opacity={0.5} transparent />
        </mesh>

        {/* Slab 2 — Engineer (focal center plane) */}
        <mesh
          ref={slab2Ref}
          position={[0.02, 0, 0.16]}
          rotation={[0, 0.1, 0.02]}
        >
          <boxGeometry args={[1.22, 2.85, 0.15]} />
          <MeshTransmissionMaterial
            resolution={256}
            samples={6}
            transmission={0.96}
            roughness={cfg.roughness * 0.85}
            thickness={cfg.thickness + 0.15}
            ior={1.52}
            chromaticAberration={cfg.chromaticAberration}
            attenuationColor={cfg.attenuationColor}
            attenuationDistance={1.9}
            color={cfg.color}
            distortion={0.03}
            distortionScale={0.15}
            temporalDistortion={0.03}
          />
          <Edges threshold={15} color={cfg.rimColor} opacity={0.72} transparent />
        </mesh>

        {/* Slab 3 — Solve */}
        <mesh
          ref={slab3Ref}
          position={[0.96, -0.14, 0.44]}
          rotation={[0, 0.3, 0.08]}
        >
          <boxGeometry args={[0.96, 2.28, 0.12]} />
          <MeshTransmissionMaterial
            resolution={256}
            samples={4}
            transmission={0.96}
            roughness={cfg.roughness}
            thickness={cfg.thickness}
            ior={1.46}
            chromaticAberration={cfg.chromaticAberration}
            attenuationColor={cfg.attenuationColor}
            attenuationDistance={2.2}
            color={cfg.color}
            distortion={0.04}
            distortionScale={0.2}
            temporalDistortion={0.04}
          />
          <Edges threshold={15} color={cfg.edgeColor} opacity={0.55} transparent />
        </mesh>
      </group>
    </Float>
  );
}

export default function ThreeSlabPrism({
  preset = "mineral",
  paused = false,
  onContextLost,
}: ThreeSlabPrismProps) {
  const cfg = PRESETS[preset];

  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0.12, 5.5], fov: 37 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost?.();
        });
      }}
    >
      <color attach="background" args={["#090b0e"]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4.5, 5, 4.5]} intensity={2.2} color="#f7f6f2" />
      <directionalLight position={[-4.5, -1.5, 2.5]} intensity={1.4} color={cfg.rimColor} />

      {/* Pure procedural Drei Lightformer studio rig — 0 KB HDRI download! */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2.2, 0, 0]}
          scale={[11, 5, 1]}
          color="#f7f6f2"
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          position={[6, 1, 2]}
          rotation={[0, -Math.PI / 2.4, 0]}
          scale={[3, 10, 1]}
          color={cfg.rimColor}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-6, -0.5, 2]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={[4, 9, 1]}
          color="#e3eef5"
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          position={[0, 0, -4.5]}
          scale={8}
          color={cfg.rimColor}
        />
      </Environment>

      <PrismSculpture preset={preset} />
    </Canvas>
  );
}
