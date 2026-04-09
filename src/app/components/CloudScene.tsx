"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Clouds() {
  const clouds = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 15; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 40,
          Math.random() * 5 - 2,
          (Math.random() - 0.5) * 20 - 10,
        ] as [number, number, number],
        speed: 0.002 + Math.random() * 0.003,
      });
    }
    return temp;
  }, []);

  return (
    <>
      {clouds.map((cloud, i) => (
        <CloudGroup key={i} initialPosition={cloud.position} speed={cloud.speed} />
      ))}
    </>
  );
}

function CloudGroup({
  initialPosition,
  speed,
}: {
  initialPosition: [number, number, number];
  speed: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 6; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 1,
          (Math.random() - 0.5) * 2,
        ] as [number, number, number],
        scale: 0.8 + Math.random() * 0.8,
      });
    }
    return temp;
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.x += speed;
      if (groupRef.current.position.x > 25) {
        groupRef.current.position.x = -25;
        groupRef.current.position.y = Math.random() * 5 - 2;
      }
    }
  });

  return (
    <group ref={groupRef} position={initialPosition}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.scale, 16, 16]} />
          <meshStandardMaterial
            color="white"
            transparent
            opacity={0.7}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function CloudScene() {
  return (
    <div className="absolute inset-0 sky-gradient">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Clouds />
      </Canvas>
    </div>
  );
}
