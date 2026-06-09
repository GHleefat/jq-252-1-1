import { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRainwaterStore } from '@/store/useRainwaterStore';

interface RippleData {
  id: number;
  x: number;
  z: number;
  startTime: number;
  scale: number;
}

export function Ripples() {
  const groupRef = useRef<THREE.Group>(null);
  const [ripples, setRipples] = useState<RippleData[]>([]);
  const rippleIdRef = useRef(0);
  const { isRaining, rainfallIntensity, currentVolume, maxCapacity } = useRainwaterStore();

  const waterTopY = useMemo(() => {
    const fillRatio = currentVolume / maxCapacity;
    return -1.45 + fillRatio * 2.8 + 0.03;
  }, [currentVolume, maxCapacity]);

  useEffect(() => {
    if (!isRaining) return;

    const interval = setInterval(() => {
      if (Math.random() < rainfallIntensity) {
        const newRipple: RippleData = {
          id: rippleIdRef.current++,
          x: (Math.random() - 0.5) * 2,
          z: (Math.random() - 0.5) * 2,
          startTime: performance.now() / 1000,
          scale: 0.5 + Math.random() * 0.5,
        };
        setRipples((prev) => [...prev.slice(-15), newRipple]);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [isRaining, rainfallIntensity]);

  useFrame((state) => {
    if (!groupRef.current) return;

    const currentTime = state.clock.elapsedTime;
    setRipples((prev) =>
      prev.filter((r) => currentTime - r.startTime < 1.5)
    );
  });

  return (
    <group ref={groupRef} position={[0, waterTopY, 0]}>
      {ripples.map((ripple) => (
        <RippleRing key={ripple.id} ripple={ripple} />
      ))}
    </group>
  );
}

function RippleRing({ ripple }: { ripple: RippleData }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const elapsed = state.clock.elapsedTime - ripple.startTime;
    const progress = Math.min(elapsed / 1.5, 1);
    const scale = ripple.scale * (0.1 + progress * 0.8);
    meshRef.current.scale.setScalar(scale);
    const material = meshRef.current.material as THREE.MeshBasicMaterial;
    material.opacity = (1 - progress) * 0.6;
  });

  return (
    <mesh
      ref={meshRef}
      position={[ripple.x, 0, ripple.z]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <ringGeometry args={[0.9, 1, 32]} />
      <meshBasicMaterial
        color="#87ceeb"
        transparent
        opacity={0.6}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
