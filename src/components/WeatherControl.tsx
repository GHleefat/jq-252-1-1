import { Sun, CloudRain } from 'lucide-react';
import { useRainwaterStore, Weather } from '@/store/useRainwaterStore';

export function WeatherControl() {
  const { weather, setWeather } = useRainwaterStore();

  const handleToggle = () => {
    const newWeather: Weather = weather === 'sunny' ? 'rainy' : 'sunny';
    setWeather(newWeather);
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={handleToggle}
        className={`relative flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold text-white shadow-lg transition-all duration-500 transform hover:scale-105 active:scale-95 ${
          weather === 'sunny'
            ? 'bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600'
            : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700'
        }`}
      >
        <div className="relative">
          {weather === 'sunny' ? (
            <Sun className="w-6 h-6 animate-pulse" />
          ) : (
            <CloudRain className="w-6 h-6 animate-bounce" />
          )}
        </div>
        <span className="text-lg">
          {weather === 'sunny' ? '切换到暴雨模式' : '切换到晴天模式'}
        </span>
        <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full animate-ping ${
          weather === 'sunny' ? 'bg-amber-300' : 'bg-blue-300'
        }`} />
      </button>
    </div>
  );
}
