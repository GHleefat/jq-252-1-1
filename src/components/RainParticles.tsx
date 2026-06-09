import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRainwaterStore } from '@/store/useRainwaterStore';

const PARTICLE_COUNT = 800;

export function RainParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { isRaining, rainfallIntensity, currentVolume, maxCapacity } = useRainwaterStore();

  const { positions, velocities, opacities } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT);
    const opacities = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2.5;
      positions[i * 3 + 1] = Math.random() * 6 + 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
      velocities[i] = 0.1 + Math.random() * 0.15;
      opacities[i] = Math.random() * 0.5 + 0.3;
    }

    return { positions, velocities, opacities };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));
    return geo;
  }, [positions, opacities]);

  const waterTopY = useMemo(() => {
    const fillRatio = currentVolume / maxCapacity;
    return -1.45 + fillRatio * 2.8;
  }, [currentVolume, maxCapacity]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !isRaining) return;

    const positionAttribute = pointsRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    const posArray = positionAttribute.array as Float32Array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      posArray[i3 + 1] -= velocities[i] * rainfallIntensity * delta * 60;

      if (posArray[i3 + 1] < waterTopY) {
        posArray[i3] = (Math.random() - 0.5) * 2.5;
        posArray[i3 + 1] = 5 + Math.random() * 2;
        posArray[i3 + 2] = (Math.random() - 0.5) * 2.5;
      }
    }

    positionAttribute.needsUpdate = true;
  });

  if (!isRaining) return null;

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#a8d8ea"
        transparent
        opacity={rainfallIntensity * 0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
