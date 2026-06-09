import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRainwaterStore } from '@/store/useRainwaterStore';

const waterVertexShader = `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    
    float elevation = sin(modelPosition.x * 4.0 + uTime * 1.5) * 0.02 * uIntensity;
    elevation += sin(modelPosition.y * 6.0 + uTime * 2.0) * 0.015 * uIntensity;
    elevation += sin((modelPosition.x + modelPosition.y) * 3.0 + uTime) * 0.01 * uIntensity;
    
    modelPosition.z += elevation;
    vElevation = elevation;
    
    gl_Position = projectionMatrix * viewMatrix * modelPosition;
  }
`;

const waterFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec3 deepColor = vec3(0.1, 0.3, 0.6);
    vec3 shallowColor = vec3(0.2, 0.5, 0.8);
    
    float mixStrength = vElevation * 20.0 + 0.5;
    vec3 color = mix(deepColor, shallowColor, mixStrength);
    
    float ripple = sin(vUv.x * 20.0 + uTime * 2.0) * sin(vUv.y * 20.0 + uTime * 2.5);
    ripple = ripple * 0.5 + 0.5;
    color += ripple * 0.05 * uIntensity;
    
    gl_FragColor = vec4(color, 0.85);
  }
`;

export function WaterSurface() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const currentYRef = useRef<number>(-1.5);
  const { currentVolume, maxCapacity, rainfallIntensity, isRaining } = useRainwaterStore();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uIntensity: { value: isRaining ? rainfallIntensity : 0.15 },
  }), [isRaining, rainfallIntensity]);

  const targetY = useMemo(() => {
    const fillRatio = currentVolume / maxCapacity;
    return -1.45 + fillRatio * 2.8 + 0.02;
  }, [currentVolume, maxCapacity]);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      const targetIntensity = isRaining ? rainfallIntensity : 0.15;
      materialRef.current.uniforms.uIntensity.value += 
        (targetIntensity - materialRef.current.uniforms.uIntensity.value) * 0.05;
    }
    if (meshRef.current) {
      currentYRef.current += (targetY - currentYRef.current) * 0.05;
      meshRef.current.position.y = currentYRef.current;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, targetY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[1.08, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={waterVertexShader}
        fragmentShader={waterFragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
