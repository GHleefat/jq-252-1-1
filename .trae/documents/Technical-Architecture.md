## 1. 架构设计

```mermaid
graph TD
    A["用户界面层 (React + Tailwind)"] --> B["3D渲染层 (R3F + Three.js)"]
    A --> C["状态管理层 (Zustand)"]
    C --> B
    B --> D["雨水桶模型"]
    B --> E["水面着色器"]
    B --> F["雨滴粒子系统"]
    A --> G["数据面板组件"]
    A --> H["天气控制组件"]
```

## 2. 技术描述
- **前端框架**: React@18 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS@3
- **3D引擎**: three + @react-three/fiber + @react-three/drei
- **后期处理**: @react-three/postprocessing
- **状态管理**: zustand
- **图标库**: lucide-react
- **后端**: 无（纯前端模拟数据）

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 主页面 - 3D雨水桶可视化场景 |

## 4. 数据模型

### 4.1 状态模型定义

```typescript
interface RainwaterState {
  currentVolume: number;      // 当前蓄水量 (L)
  weeklyTotal: number;        // 本周收集总量 (L)
  maxCapacity: number;        // 桶最大容量 (L)
  weather: 'sunny' | 'rainy'; // 当前天气
  isRaining: boolean;         // 是否正在下雨
  rainfallIntensity: number;  // 降雨强度 (0-1)
}
```

### 4.2 模拟参数

| 参数名 | 默认值 | 说明 |
|--------|--------|------|
| maxCapacity | 5000 | 雨水桶最大容量 (L) |
| initialVolume | 1200 | 初始蓄水量 (L) |
| weeklyInitial | 8500 | 本周初始收集量 (L) |
| rainfallRate | 50 | 暴雨时每秒增加水量 (L/s) |
| sunnyEvaporation | 0.1 | 晴天蒸发速率 (L/s) |
