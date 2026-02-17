"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture, Float } from "@react-three/drei";
import * as THREE from "three";

/* ================================================================== */
/*  Photos for the orbiting background                                 */
/* ================================================================== */
const ORBIT_PHOTOS = [
  "/oakley-sunglasses.jpg",
  "/oakley-baseball.jpg",
  "/nikki-and-oakley.jpg",
  "/nikki's_dog_oakley.jpg",
  "/nikki's_dog_oakley2.jpg",
  "/nikki's_dog_oakley3.jpg",
  "/nikki's_dog_oakley_withsunglass.jpg",
  "/niki_with_dog.jpg",
  "/nikki_with_dog_extra_one.jpg",
];

/* ================================================================== */
/*  Soft red particles drifting in the background                      */
/* ================================================================== */
function Particles({ count = 120 }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 35;
      p[i * 3 + 1] = (Math.random() - 0.5) * 35;
      p[i * 3 + 2] = (Math.random() - 0.5) * 35;
    }
    return p;
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#C8102E"
        size={0.07}
        transparent
        opacity={0.45}
        sizeAttenuation
      />
    </points>
  );
}

/* ================================================================== */
/*  Tiny warm sparkles                                                 */
/* ================================================================== */
function Sparkles({ count = 80 }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 28;
      p[i * 3 + 1] = (Math.random() - 0.5) * 28;
      p[i * 3 + 2] = (Math.random() - 0.5) * 28;
    }
    return p;
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = -clock.getElapsedTime() * 0.007;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.005) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.025}
        transparent
        opacity={0.3}
        sizeAttenuation
      />
    </points>
  );
}

/* ================================================================== */
/*  A single orbiting photo plane                                      */
/* ================================================================== */
function OrbitPhoto({
  src,
  angle,
  radius,
  yOffset,
}: {
  src: string;
  angle: number;
  radius: number;
  yOffset: number;
}) {
  const texture = useTexture(src);
  const meshRef = useRef<THREE.Mesh>(null!);

  const img = texture.image as HTMLImageElement | undefined;
  const aspect = img && img.width ? img.width / img.height : 1;
  const h = 1.6;
  const w = h * aspect;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const a = angle + t * 0.04;
    meshRef.current.position.x = Math.cos(a) * radius;
    meshRef.current.position.z = Math.sin(a) * radius;
    meshRef.current.position.y = yOffset + Math.sin(t * 0.3 + angle) * 0.2;
    meshRef.current.rotation.y = -a + Math.PI / 2;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.35}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* ================================================================== */
/*  Camera rig — slow drift                                            */
/* ================================================================== */
function CameraRig() {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.04) * 0.8;
    camera.position.y = Math.cos(t * 0.03) * 0.3;
    camera.position.z = 7 + Math.sin(t * 0.02) * 0.4;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ================================================================== */
/*  MAIN SCENE EXPORT                                                  */
/* ================================================================== */
export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
      }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Deep SEMO-themed background */}
      <color attach="background" args={["#1a1018"]} />

      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 10]} intensity={0.3} color="#C8102E" />

      <Particles count={140} />
      <Sparkles count={90} />

      {/* Orbiting dog/Nikki photos — subtle, ghostly in background */}
      {ORBIT_PHOTOS.map((src, i) => {
        const angle = (i / ORBIT_PHOTOS.length) * Math.PI * 2;
        const radius = 9 + (i % 3) * 1.5;
        const yOffset = (Math.sin(i * 1.7) * 2);
        return (
          <OrbitPhoto
            key={src}
            src={src}
            angle={angle}
            radius={radius}
            yOffset={yOffset}
          />
        );
      })}

      <CameraRig />
    </Canvas>
  );
}
