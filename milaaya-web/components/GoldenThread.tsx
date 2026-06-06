'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Spline control points — thread weaves elegantly through each section
const splinePoints = [
  new THREE.Vector3(0.6,   6.0,   0.0),   // Hero top
  new THREE.Vector3(-0.8,  4.2,  -0.3),   // Hero mid-loop
  new THREE.Vector3(1.2,   2.5,   0.4),   // Hero exit curl
  new THREE.Vector3(0.0,   0.8,   0.0),   // About entry
  new THREE.Vector3(-1.3,  -1.0,  0.3),   // About body
  new THREE.Vector3(0.9,  -2.8,  -0.4),   // About exit
  new THREE.Vector3(1.4,  -4.5,   0.2),   // Collections entry
  new THREE.Vector3(-0.6,  -6.2,  0.0),   // Collections mid
  new THREE.Vector3(0.3,  -8.0,  -0.3),   // Collections exit
  new THREE.Vector3(-1.0,  -9.8,  0.4),   // Founders sweep
  new THREE.Vector3(0.8,  -11.6,  0.0),   // Founders bio
  new THREE.Vector3(-0.4,  -13.4, -0.2),  // Craftsmanship entry
  new THREE.Vector3(1.1,  -15.0,  0.3),   // Craftsmanship mid
  new THREE.Vector3(-0.7,  -16.8, 0.0),   // Craftsmanship exit
  new THREE.Vector3(0.5,  -18.5, -0.3),   // Global presence
  new THREE.Vector3(-0.9,  -20.2,  0.2),  // Contact entry
  new THREE.Vector3(0.4,  -22.0,  0.0),   // Contact form
  new THREE.Vector3(0.0,  -24.0,  0.0),   // Footer end
];

const curve = new THREE.CatmullRomCurve3(splinePoints, false, 'centripetal', 0.5);

// The gold thread mesh — no needle, just the luminous thread
function GoldThread({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const progressRef = useRef(0);

  // Smooth uniforms for shader
  const uniforms = useRef({
    uProgress: { value: 0 },
    uTime:     { value: 0 },
  });

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    uniforms.current.uTime.value = time;

    // Smoothly lerp the draw progress
    progressRef.current = THREE.MathUtils.lerp(
      progressRef.current,
      scrollProgress,
      0.06
    );
    uniforms.current.uProgress.value = progressRef.current;
  });

  // Tube geometry following the spline — thin, elegant thread
  const tubeGeometry = new THREE.TubeGeometry(curve, 200, 0.012, 8, false);

  return (
    <mesh ref={meshRef} geometry={tubeGeometry}>
      <shaderMaterial
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        uniforms={uniforms.current}
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewPosition;

          void main() {
            vUv = uv;

            // Subtle organic fabric sway
            vec3 pos = position;
            float sway = sin(pos.y * 1.8 + uTime * 1.5) * 0.025;
            pos.x += sway;
            pos.z += cos(pos.y * 1.3 + uTime * 1.2) * 0.018;

            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            vViewPosition = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform float uProgress;
          uniform float uTime;
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewPosition;

          void main() {
            // Only draw up to current scroll progress
            if (vUv.x > uProgress + 0.001) {
              discard;
            }

            // Metallic gold PBR-ish shading
            vec3 normal   = normalize(vNormal);
            vec3 viewDir  = normalize(vViewPosition);
            vec3 lightDir = normalize(vec3(3.0, 5.0, 4.0));
            vec3 halfDir  = normalize(lightDir + viewDir);

            float diff = max(dot(normal, lightDir), 0.0);
            float spec = pow(max(dot(normal, halfDir), 0.0), 48.0);

            // Gold color palette
            vec3 goldDark      = vec3(0.55, 0.35, 0.10); // deep shadow
            vec3 goldBase      = vec3(0.72, 0.54, 0.29); // #B88A4A
            vec3 goldMid       = vec3(0.79, 0.63, 0.39); // #C9A063
            vec3 goldLight     = vec3(0.89, 0.76, 0.54); // #E3C18A
            vec3 goldHighlight = vec3(0.95, 0.82, 0.64); // #F2D2A2

            vec3 color = mix(goldDark, goldBase, 0.4 + 0.6 * diff);
            color = mix(color, goldLight, spec * 0.6);
            color += goldHighlight * spec * 0.5;

            // Animated shimmer along the thread length
            float shimmer = sin(vUv.x * 30.0 - uTime * 3.0) * 0.5 + 0.5;
            shimmer = pow(shimmer, 4.0) * 0.15;
            color += goldLight * shimmer;

            // Luminous glowing tip — bright halo at the draw head
            float tipDist = uProgress - vUv.x;
            float tipGlow = smoothstep(0.06, 0.0, tipDist);
            float tipCore = smoothstep(0.015, 0.0, tipDist);
            color += goldHighlight * tipGlow * 0.6;
            color += vec3(1.0, 0.95, 0.75) * tipCore * 1.2;

            // Fade alpha: full thread visible, brighter near tip
            float alpha = 1.0;
            // Soft fade at the very beginning (first 2%)
            float startFade = smoothstep(0.0, 0.02, vUv.x);
            alpha *= startFade;

            gl_FragColor = vec4(color, alpha);
          }
        `}
      />
    </mesh>
  );
}

// Camera follows the thread tip down the page
function Scene({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth)  * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });
    return () => window.removeEventListener('mousemove', onMouse);
  }, []);

  useFrame(() => {
    // Camera Y moves from hero top (5) to footer (-24)
    const targetY = 5 - scrollProgress * 30;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.07);

    // Gentle mouse parallax
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouseRef.current.x * 0.25, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 3.5 + mouseRef.current.y * 0.15, 0.06);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[8, 10, 8]}  intensity={1.2} />
      <directionalLight position={[-6, -8, -6]} intensity={0.2} />
      <pointLight position={[0, 0, 4]} intensity={0.8} color="#F2D2A2" />
      <GoldThread scrollProgress={scrollProgress} />
    </>
  );
}

export default function GoldenThread() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      setScrollProgress(window.scrollY / scrollHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <Canvas
        camera={{ position: [0, 5, 3.5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'none' }}
      >
        <Scene scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
