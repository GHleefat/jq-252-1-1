import { Droplets, Calendar, TrendingUp } from 'lucide-react';
import { useRainwaterStore } from '@/store/useRainwaterStore';

export function DataPanel() {
  const { currentVolume, weeklyTotal, maxCapacity } = useRainwaterStore();
  const fillPercentage = Math.round((currentVolume / maxCapacity) * 100);

  const formatNumber = (num: number) => {
    return Math.round(num).toLocaleString('zh-CN');
  };

  return (
    <div className="flex flex-col gap-4 w-80">
      <div className="backdrop-blur-xl bg-white/20 rounded-3xl p-6 shadow-2xl border border-white/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg">
            <Droplets className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-300 font-medium">当前蓄水量</p>
            <p className="text-xs text-gray-400">Current Volume</p>
          </div>
        </div>
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-white tabular-nums tracking-tight">
              {formatNumber(currentVolume)}
            </span>
            <span className="text-xl text-blue-200 font-medium">L</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-300">
            <span>容量</span>
            <span>{fillPercentage}%</span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 rounded-full transition-all duration-500 ease-out relative"
              style={{ width: `${fillPercentage}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-pulse" />
            </div>
          </div>
          <p className="text-xs text-gray-400 text-right">
            最大容量: {formatNumber(maxCapacity)} L
          </p>
        </div>
      </div>

      <div className="backdrop-blur-xl bg-white/20 rounded-3xl p-6 shadow-2xl border border-white/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-lg">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-300 font-medium">本周收集总量</p>
            <p className="text-xs text-gray-400">Weekly Total</p>
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold text-white tabular-nums tracking-tight">
            {formatNumber(weeklyTotal)}
          </span>
          <span className="text-xl text-emerald-200 font-medium">L</span>
        </div>
        <div className="mt-4 flex items-center gap-2 text-emerald-300">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">正在积极收集雨水</span>
        </div>
      </div>

      <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-4 border border-white/20">
        <p className="text-xs text-gray-300 leading-relaxed">
          💡 <span className="text-white font-medium">环保提示：</span>
          收集的雨水可用于浇灌植物、冲洗地面，每周可节约自来水约 {formatNumber(weeklyTotal)} 升。
        </p>
      </div>
    </div>
  );
}
