import { Scene3D } from '@/components/Scene3D';
import { DataPanel } from '@/components/DataPanel';
import { WeatherControl } from '@/components/WeatherControl';
import { useRainSimulation } from '@/hooks/useRainSimulation';
import { useRainwaterStore } from '@/store/useRainwaterStore';
import { Droplets } from 'lucide-react';

export default function Home() {
  useRainSimulation();
  const { weather } = useRainwaterStore();

  return (
    <div className={`relative w-screen h-screen overflow-hidden transition-all duration-1000 ${
      weather === 'rainy'
        ? 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900'
        : 'bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100'
    }`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {weather === 'rainy' ? (
          <>
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </>
        ) : (
          <>
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-300/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </>
        )}
      </div>

      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20">
        <div className={`flex items-center gap-3 px-8 py-4 rounded-full backdrop-blur-xl shadow-2xl border ${
          weather === 'rainy'
            ? 'bg-white/10 border-white/20'
            : 'bg-white/60 border-white/80'
        }`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            weather === 'rainy'
              ? 'bg-gradient-to-br from-blue-400 to-indigo-500'
              : 'bg-gradient-to-br from-cyan-400 to-blue-500'
          }`}>
            <Droplets className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className={`text-xl font-bold ${weather === 'rainy' ? 'text-white' : 'text-gray-800'}`}>
              小区雨水收集系统
            </h1>
            <p className={`text-xs ${weather === 'rainy' ? 'text-gray-300' : 'text-gray-500'}`}>
              Rainwater Harvesting Visualization
            </p>
          </div>
        </div>
      </div>

      <div className="absolute inset-0">
        <Scene3D />
      </div>

      <div className="absolute top-24 right-8 z-10">
        <DataPanel />
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <WeatherControl />
      </div>

      <div className={`absolute bottom-4 left-4 text-xs ${weather === 'rainy' ? 'text-gray-400' : 'text-gray-500'}`}>
        拖拽旋转视角 | 滚轮缩放
      </div>
    </div>
  );
}
