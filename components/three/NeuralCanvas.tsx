"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { coreState, SHAPES } from "@/lib/three-store";
import { cubeGrid, phone, seededRandom, sphere, wave } from "./shapes";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uFrom;
  uniform float uTo;
  uniform float uMix;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  attribute vec3 aSphere;
  attribute vec3 aPhone;
  attribute vec3 aCube;
  attribute vec3 aWave;
  attribute vec3 aColor;
  attribute float aRand;
  attribute float aSpark;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpark;

  vec3 pick(float i) {
    if (i < 0.5) return aSphere;
    if (i < 1.5) return aPhone;
    if (i < 2.5) return aCube;
    return aWave;
  }

  void main() {
    // per-particle staggered morph progress
    float m = clamp(uMix * 1.5 - aRand * 0.5, 0.0, 1.0);
    m = m * m * (3.0 - 2.0 * m);
    vec3 p = mix(pick(uFrom), pick(uTo), m);

    // living voice waveform
    float waveW = (uFrom > 2.5 ? 1.0 - m : 0.0) + (uTo > 2.5 ? m : 0.0);
    float env = exp(-p.x * p.x * 0.32);
    float amp = 0.55 + 0.45 * sin(uTime * 1.7 + p.z * 4.0);
    p.y += waveW * env * amp * 0.7 * sin(p.x * 3.4 - uTime * 3.2 + p.z * 3.0);

    // breathing + scatter while in transit
    p += normalize(p + 1e-4) * sin(uTime * 1.3 + aRand * 40.0) * 0.025;
    float transit = sin(m * 3.14159);
    p += (vec3(aRand, fract(aRand * 7.31), fract(aRand * 13.7)) - 0.5) * transit * 1.1;

    vec4 world = modelMatrix * vec4(p, 1.0);
    // pointer repulsion (world space)
    vec3 d = world.xyz - uPointer;
    float dist = length(d.xy);
    world.xy += normalize(d.xy + 1e-4) * smoothstep(1.3, 0.0, dist) * 0.42;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.5 + aRand * 0.8) * (1.0 + aSpark * 0.45);
    gl_PointSize = size * uPixelRatio / -mv.z;

    vColor = aColor;
    vSpark = aSpark;
    vAlpha = (0.5 + 0.5 * aRand) * (1.0 - transit * 0.35);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpark;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // crisp core + soft halo: reads as "glow" on a light background
    float core = smoothstep(0.22, 0.0, d);
    float halo = smoothstep(0.5, 0.0, d) * (0.18 + vSpark * 0.12);
    float a = clamp(core + halo, 0.0, 1.0) * vAlpha;
    gl_FragColor = vec4(vColor, a);
    #include <colorspace_fragment>
  }
`;

function Particles({ count }: { count: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const morph = useRef({ from: 0, to: 0, mix: 1 });
  const { viewport, gl } = useThree();

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const s = sphere(count);
    g.setAttribute("position", new THREE.BufferAttribute(s, 3));
    g.setAttribute("aSphere", new THREE.BufferAttribute(s, 3));
    g.setAttribute("aPhone", new THREE.BufferAttribute(phone(count), 3));
    g.setAttribute("aCube", new THREE.BufferAttribute(cubeGrid(count), 3));
    g.setAttribute("aWave", new THREE.BufferAttribute(wave(count), 3));

    const colors = new Float32Array(count * 3);
    const rnd = new Float32Array(count);
    const spark = new Float32Array(count);
    const sky = new THREE.Color("#5DB7E8");
    const skyDeep = new THREE.Color("#2F8DC4");
    const berry = new THREE.Color("#A8325C");
    const orange = new THREE.Color("#F26B3A");
    for (let i = 0; i < count; i++) {
      const r = seededRandom();
      const c = r < 0.045 ? orange : r < 0.2 ? berry : r < 0.45 ? skyDeep : sky;
      colors.set([c.r, c.g, c.b], i * 3);
      rnd[i] = seededRandom();
      spark[i] = r < 0.045 ? 1 : 0;
    }
    g.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
    g.setAttribute("aSpark", new THREE.BufferAttribute(spark, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFrom: { value: 0 },
      uTo: { value: 0 },
      uMix: { value: 1 },
      uSize: { value: 46 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
    }),
    [gl],
  );

  useFrame((state, delta) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    const dt = Math.min(delta, 1 / 20);
    const m = morph.current;
    const target = coreState.target;

    if (target !== m.to) {
      if (target === m.from) {
        // reversing mid-flight: swap direction smoothly
        m.from = m.to;
        m.to = target;
        m.mix = 1 - m.mix;
      } else {
        m.from = m.mix > 0.5 ? m.to : m.from;
        m.to = target;
        m.mix = 0;
      }
    }
    m.mix = Math.min(1, m.mix + dt * 0.85);

    u.uTime!.value = state.clock.elapsedTime;
    u.uFrom!.value = m.from;
    u.uTo!.value = m.to;
    u.uMix!.value = m.mix;
    u.uPointer!.value.set(
      (coreState.pointer.x * viewport.width) / 2,
      (coreState.pointer.y * viewport.height) / 2,
      0,
    );
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Burgundy organic core, only visible in the sphere state. A standard PBR material with a tiny
 * vertex-displacement patch (onBeforeCompile) gives the "living" wobble without pulling in drei.
 */
function Core() {
  const ref = useRef<THREE.Mesh>(null);
  const time = useRef({ value: 0 });
  const material = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({
      color: "#7A1F3D",
      emissive: "#4E1027",
      emissiveIntensity: 0.2,
      roughness: 0.28,
      metalness: 0.15,
    });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time.current;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nuniform float uTime;")
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
           float w = sin(position.x * 3.1 + uTime * 1.6) * sin(position.y * 2.7 + uTime * 1.3) * sin(position.z * 2.9 + uTime * 1.1);
           transformed += normal * w * 0.16;`,
        );
    };
    return m;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    time.current.value = state.clock.elapsedTime;
    const want = coreState.target === SHAPES.sphere ? 1 : 0.001;
    const s = THREE.MathUtils.damp(ref.current.scale.x, want, 4, delta);
    ref.current.scale.setScalar(s);
    ref.current.visible = s > 0.01;
    ref.current.rotation.y += delta * 0.2;
  });
  return (
    <mesh ref={ref} material={material}>
      <icosahedronGeometry args={[0.66, 24]} />
    </mesh>
  );
}

/** Drops pixel ratio to 1 if the average frame time stays above ~40 ms (replaces drei's PerformanceMonitor). */
function FrameBudget({ onDecline }: { onDecline: () => void }) {
  const acc = useRef({ t: 0, n: 0, done: false });
  useFrame((_, delta) => {
    const a = acc.current;
    if (a.done) return;
    a.t += delta;
    a.n += 1;
    if (a.n >= 90) {
      if (a.t / a.n > 0.04) {
        a.done = true;
        onDecline();
      }
      a.t = 0;
      a.n = 0;
    }
  });
  return null;
}

const SHAPE_ANGLE: Record<number, number | null> = {
  [SHAPES.sphere]: null, // free spin
  [SHAPES.cube]: null,
  [SHAPES.phone]: -0.38,
  [SHAPES.wave]: 0.22,
};

function Rig({ count, compact }: { count: number; compact: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const tilt = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  useFrame((_, delta) => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const dt = Math.min(delta, 1 / 20);
    const vw = viewport.width;
    const vh = viewport.height;

    // layout presets
    let x: number, y: number, s: number;
    if (compact) {
      x = 0;
      y = vh * 0.2;
      s = Math.min(0.72, vw / 5.2);
    } else if (coreState.stage === "services") {
      x = vw * 0.3;
      y = vh * 0.16;
      s = 0.68;
    } else {
      x = vw * 0.24;
      y = -0.05;
      s = Math.min(1.05, vw / 9);
    }
    o.position.x = THREE.MathUtils.damp(o.position.x, x, 3, dt);
    o.position.y = THREE.MathUtils.damp(o.position.y, y, 3, dt);
    o.scale.setScalar(THREE.MathUtils.damp(o.scale.x, s, 3, dt));

    // rotation: free spin for sphere/cube, settle to a hero angle for phone/wave
    const angle = SHAPE_ANGLE[coreState.target];
    if (angle == null) spin.current += dt * 0.16;
    else {
      const base = Math.round(spin.current / (Math.PI * 2)) * Math.PI * 2 + angle;
      spin.current = THREE.MathUtils.damp(spin.current, base, 2.2, dt);
    }
    // pointer tilt only while a real pointer is on screen (it's parked at ±9 otherwise)
    const p = coreState.pointer;
    const onScreen = Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1;
    tilt.current.x = THREE.MathUtils.damp(tilt.current.x, onScreen ? p.x : 0, 3, dt);
    tilt.current.y = THREE.MathUtils.damp(tilt.current.y, onScreen ? p.y : 0, 3, dt);
    i.rotation.y = spin.current + tilt.current.x * 0.35;
    i.rotation.x = -tilt.current.y * 0.25 + 0.12;
  });

  return (
    <group ref={outer}>
      <group ref={inner}>
        <Core />
        <Particles count={count} />
      </group>
    </group>
  );
}

export type NeuralCanvasProps = {
  count: number;
  compact: boolean;
  active: boolean;
  onReady?: () => void;
};

export default function NeuralCanvas({ count, compact, active, onReady }: NeuralCanvasProps) {
  const maxDpr = compact ? 1.5 : 1.75;
  const [dpr, setDpr] = useState(() => Math.min(maxDpr, window.devicePixelRatio || 1));

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={dpr}
      camera={{ position: [0, 0, 7], fov: 45, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <FrameBudget onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-3, -1, 2]} intensity={12} color="#F26B3A" distance={10} />
      <pointLight position={[2, 2, -2]} intensity={10} color="#5DB7E8" distance={10} />
      <Rig count={count} compact={compact} />
    </Canvas>
  );
}
