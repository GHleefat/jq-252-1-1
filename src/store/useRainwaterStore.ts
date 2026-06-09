import { create } from 'zustand';

export type Weather = 'sunny' | 'rainy';

interface RainwaterState {
  currentVolume: number;
  weeklyTotal: number;
  maxCapacity: number;
  weather: Weather;
  isRaining: boolean;
  rainfallIntensity: number;
  setWeather: (weather: Weather) => void;
  updateVolume: (delta: number) => void;
  setRainfallIntensity: (intensity: number) => void;
  reset: () => void;
}

const MAX_CAPACITY = 5000;
const INITIAL_VOLUME = 1200;
const WEEKLY_INITIAL = 8500;

export const useRainwaterStore = create<RainwaterState>((set) => ({
  currentVolume: INITIAL_VOLUME,
  weeklyTotal: WEEKLY_INITIAL,
  maxCapacity: MAX_CAPACITY,
  weather: 'sunny',
  isRaining: false,
  rainfallIntensity: 0,
  setWeather: (weather: Weather) => {
    set((state) => ({
      weather,
      isRaining: weather === 'rainy',
      rainfallIntensity: weather === 'rainy' ? 0.8 : 0,
    }));
  },
  updateVolume: (delta: number) => {
    set((state) => {
      const newVolume = Math.min(
        Math.max(0, state.currentVolume + delta),
        state.maxCapacity
      );
      const actualDelta = newVolume - state.currentVolume;
      return {
        currentVolume: newVolume,
        weeklyTotal: actualDelta > 0 ? state.weeklyTotal + actualDelta : state.weeklyTotal,
      };
    });
  },
  setRainfallIntensity: (intensity: number) => {
    set({ rainfallIntensity: intensity });
  },
  reset: () => {
    set({
      currentVolume: INITIAL_VOLUME,
      weeklyTotal: WEEKLY_INITIAL,
      weather: 'sunny',
      isRaining: false,
      rainfallIntensity: 0,
    });
  },
}));
