"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface ShaderFieldProps {
  tone?: "dark" | "light";
  paused?: boolean;
  onContextLost?: () => void;
}

const VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uAccent;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 p = uv - 0.5;
    p.x *= 1.4;

    float wave1 = sin(p.x * 3.8 + uTime * 0.28 + sin(p.y * 2.6 + uPointer.y * 1.4));
    float wave2 = cos(p.y * 4.4 - uTime * 0.22 + uPointer.x * 1.2 + wave1 * 0.55);
    float band = smoothstep(-0.85, 0.9, wave1 * 0.5 + wave2 * 0.5);

    vec3 col = mix(uColorA, uColorB, band);
    float sheen = smoothstep(0.65, 1.0, wave2) * 0.22;
    col = mix(col, uAccent, sheen * (1.0 - length(p - uPointer * 0.25) * 0.85));

    // Subtle procedural film grain
    float grain = fract(sin(dot(uv * 320.0 + uTime * 0.05, vec2(12.9898, 78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.025;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function SilkPlane({ tone = "dark" }: { tone: "dark" | "light" }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color(tone === "light" ? "#eeede8" : "#090b0e") },
      uColorB: { value: new THREE.Color(tone === "light" ? "#d9e1e6" : "#161d25") },
      uAccent: { value: new THREE.Color(tone === "light" ? "#9ab5c5" : "#8baec4") },
    }),
    [tone]
  );

  useFrame((state, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    matRef.current.uniforms.uPointer.value.lerp(state.pointer, 0.04);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function ShaderField({
  tone = "dark",
  paused = false,
  onContextLost,
}: ShaderFieldProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.25]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 1], fov: 50 }}
      gl={{ antialias: false, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost?.();
        });
      }}
    >
      <SilkPlane tone={tone} />
    </Canvas>
  );
}
