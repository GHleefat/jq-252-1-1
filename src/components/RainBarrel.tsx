import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRainwaterStore } from '@/store/useRainwaterStore';

export function RainBarrel() {
  const waterMeshRef = useRef<THREE.Mesh>(null);
  const currentYRef = useRef<number>(-1.5);
  const { currentVolume, maxCapacity } = useRainwaterStore();

  const barrelGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(1.2, 1.2, 3, 64, 1, true);
  }, []);

  const barrelRingsGeometry = useMemo(() => {
    return new THREE.TorusGeometry(1.21, 0.04, 16, 64);
  }, []);

  const baseGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(1.25, 1.25, 0.15, 64);
  }, []);

  const targetY = useMemo(() => {
    const fillRatio = currentVolume / maxCapacity;
    return -1.45 + fillRatio * 2.8;
  }, [currentVolume, maxCapacity]);

  useFrame((_, delta) => {
    if (waterMeshRef.current) {
      currentYRef.current += (targetY - currentYRef.current) * Math.min(delta * 2, 1);
      waterMeshRef.current.position.y = currentYRef.current;
      
      const scaleY = Math.max(0.01, (currentYRef.current + 1.45) / 1.4);
      waterMeshRef.current.scale.y = scaleY;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, -1.58, 0]} geometry={baseGeometry} castShadow receiveShadow>
        <meshStandardMaterial color="#4a5568" roughness={0.8} metalness={0.2} />
      </mesh>

      <mesh geometry={barrelGeometry} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#7c9eb2"
          transparent
          opacity={0.25}
          roughness={0.1}
          metalness={0.1}
          transmission={0.6}
          thickness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh geometry={barrelRingsGeometry} rotation={[Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <meshStandardMaterial color="#2d3748" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh geometry={barrelRingsGeometry} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#2d3748" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh geometry={barrelRingsGeometry} rotation={[Math.PI / 2, 0, 0]} position={[0, 1, 0]}>
        <meshStandardMaterial color="#2d3748" roughness={0.6} metalness={0.4} />
      </mesh>

      <mesh ref={waterMeshRef} position={[0, currentYRef.current, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 2.8, 64]} />
        <meshPhysicalMaterial
          color="#2980b9"
          transparent
          opacity={0.75}
          roughness={0.05}
          metalness={0.1}
          transmission={0.3}
          thickness={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  );
}
