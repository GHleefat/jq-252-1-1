import { useEffect, useRef } from 'react';
import { useRainwaterStore } from '@/store/useRainwaterStore';

const RAINFALL_RATE = 50;
const EVAPORATION_RATE = 0.1;

export function useRainSimulation() {
  const { isRaining, rainfallIntensity, updateVolume, weather } = useRainwaterStore();
  const lastTimeRef = useRef<number>(performance.now());
  const animationRef = useRef<number>();

  useEffect(() => {
    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      if (isRaining && rainfallIntensity > 0) {
        const volumeIncrease = RAINFALL_RATE * rainfallIntensity * deltaTime;
        updateVolume(volumeIncrease);
      } else if (weather === 'sunny') {
        const volumeDecrease = -EVAPORATION_RATE * deltaTime;
        updateVolume(volumeDecrease);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRaining, rainfallIntensity, weather, updateVolume]);
}
