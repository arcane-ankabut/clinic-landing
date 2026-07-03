"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Organic flowing gradient (fbm over 2D simplex noise), weighted to the right
// so the DOM headline on the left keeps a calm background.
const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uBg;
  uniform vec3 uMid;
  uniform vec3 uHi;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 10.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p = p * 2.05 + 17.0;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = vUv * vec2(1.7, 1.0);
    float t = uTime * 0.055;
    vec2 drift = uMouse * 0.18;

    float n = fbm(p * 2.1 + vec2(t, -t * 0.6) + drift);
    float n2 = fbm(p * 3.3 - vec2(t * 0.8, t * 0.45) + n * 0.9);

    float focus = smoothstep(0.12, 0.9, vUv.x);
    float veil = (n2 * 0.5 + 0.5) * focus;

    vec3 col = uBg;
    col = mix(col, uMid, smoothstep(0.38, 0.92, veil));
    col = mix(col, uHi, smoothstep(0.68, 0.98, (n * 0.5 + 0.5) * focus));

    float grain = fract(sin(dot(vUv * 780.0, vec2(12.9898, 78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.028;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PALETTES = {
  light: {
    bg: new THREE.Color("#fafafa"),
    mid: new THREE.Color("#bcd8cc"),
    hi: new THREE.Color("#0e6a52"),
  },
  dark: {
    bg: new THREE.Color("#0d1110"),
    mid: new THREE.Color("#2e7c5b"),
    hi: new THREE.Color("#5be0b0"),
  },
};

function AuroraPlane() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(() => {
    const dark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const pal = dark ? PALETTES.dark : PALETTES.light;
    return {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uBg: { value: pal.bg.clone() },
      uMid: { value: pal.mid.clone() },
      uHi: { value: pal.hi.clone() },
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const pal = mq.matches ? PALETTES.dark : PALETTES.light;
      uniforms.uBg.value.copy(pal.bg);
      uniforms.uMid.value.copy(pal.mid);
      uniforms.uHi.value.copy(pal.hi);
    };
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [uniforms]);

  useFrame((state, delta) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value += delta;
    // Lerp toward the pointer for a soft parallax; no React state involved.
    mouse.current.lerp(state.pointer, 0.06);
    mat.current.uniforms.uMouse.value.copy(mouse.current);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        alpha: false,
      }}
      onCreated={() => onReady?.()}
      className="!absolute !inset-0"
    >
      <AuroraPlane />
    </Canvas>
  );
}
