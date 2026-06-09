import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { EffectComposer, Bloom, SMAA } from '@react-three/postprocessing';
import { RainBarrel } from './RainBarrel';
import { WaterSurface } from './WaterSurface';
import { RainParticles } from './RainParticles';
import { Ripples } from './Ripples';
import { useRainwaterStore } from '@/store/useRainwaterStore';

export function Scene3D() {
  const { weather } = useRainwaterStore();

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [3, 2.5, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={[weather === 'rainy' ? '#1a2a3a' : '#f0f4f8']} />
        <fog attach="fog" args={[weather === 'rainy' ? '#1a2a3a' : '#f0f4f8', 8, 20]} />

        <ambientLight intensity={weather === 'rainy' ? 0.4 : 0.6} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={weather === 'rainy' ? 0.5 : 1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[0, 2, 0]} intensity={0.5} color="#87ceeb" />
        <pointLight position={[-2, 1, 2]} intensity={0.3} color="#4a90a4" />

        <RainBarrel />
        <WaterSurface />
        <RainParticles />
        <Ripples />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.7, 0]} receiveShadow>
          <circleGeometry args={[6, 64]} />
          <meshStandardMaterial
            color={weather === 'rainy' ? '#2a3a4a' : '#d4d8dc'}
            roughness={0.8}
          />
        </mesh>

        <Environment preset={weather === 'rainy' ? 'night' : 'city'} />

        <OrbitControls
          enablePan={false}
          minDistance={3}
          maxDistance={10}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.1}
          enableDamping
          dampingFactor={0.05}
        />

        <EffectComposer>
          <Bloom
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            intensity={0.5}
          />
          <SMAA />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
