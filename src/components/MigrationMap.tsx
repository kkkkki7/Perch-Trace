import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MapContainer, 
  TileLayer, 
  Marker, 
  Polyline, 
  Popup, 
  useMap 
} from "react-leaflet";
import L from "leaflet";
import { Bird, Stopover } from "../constants";

// 5角星路径
const STAR_PATH = "M 0,-10 L 2.35,-3.23 L 9.51,-3.23 L 3.76,0.95 L 5.88,7.73 L 0,3.54 L -5.88,7.73 L -3.76,0.95 L -9.51,-3.23 L -2.35,-3.23 Z";

// 飞鸟简笔路径 - 更加优雅的剪影 (去掉了眼镜感，改为写实的飞鸟剪影)
const BIRD_ICON_PATH = "M 0,0 C -5,-2 -15,-10 -25,-10 C -15,-10 -5,-3 0,-1 C 5,-3 15,-10 25,-10 C 15,-10 5,-2 0,0 Z";

const parseCoords = (s: string) => {
  try {
    const [latS, lngS] = s.split(', ');
    const lat = parseFloat(latS) * (latS.includes('S') ? -1 : 1);
    const lng = parseFloat(lngS) * (lngS.includes('W') ? -1 : 1);
    return { lat, lng };
  } catch (e) {
    return { lat: 0, lng: 0 };
  }
};

// 生成曲线路径点 (使用弧度插值)
const getCurvedPath = (waypoints: [number, number][], segmentsPerStep = 40) => {
  const curvedPoints: [number, number][] = [];
  for (let i = 0; i < waypoints.length - 1; i++) {
    const p1 = waypoints[i];
    const p2 = waypoints[i + 1];
    
    for (let j = 0; j <= segmentsPerStep; j++) {
      if (i > 0 && j === 0) continue; 
      const t = j / segmentsPerStep;
      
      const lat = p1[0] + (p2[0] - p1[0]) * t;
      const lng = p1[1] + (p2[1] - p1[1]) * t;
      
      const dist = Math.sqrt(Math.pow(p2[0] - p1[0], 2) + Math.pow(p2[1] - p1[1], 2));
      const curvature = 0.15; 
      const offset = Math.sin(t * Math.PI) * dist * curvature;
      
      const dx = p2[1] - p1[1];
      const dy = -(p2[0] - p1[0]);
      const len = Math.sqrt(dx * dx + dy * dy) || 1;
      
      curvedPoints.push([
        lat + (dy / len) * offset,
        lng + (dx / len) * offset
      ]);
    }
  }
  return curvedPoints;
};

// 自动调整地图视野的组件
function MapAutoBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length > 0) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [points, map]);
  return null;
}

export function MigrationMap({ 
  bird, 
  progress, 
  setProgress, 
  isPlaying, 
  setIsPlaying 
}: { 
  bird: Bird;
  progress: number;
  setProgress: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [hoveredStopover, setHoveredStopover] = useState<Stopover | null>(null);

  // 解析原始坐标点
  const waypoints = useMemo(() => {
    const points: [number, number][] = [[parseCoords(bird.origin.coords).lat, parseCoords(bird.origin.coords).lng]];
    bird.stopovers.forEach(s => {
      const c = parseCoords(s.coords);
      points.push([c.lat, c.lng]);
    });
    const arrival = parseCoords(bird.arrival.coords);
    points.push([arrival.lat, arrival.lng]);
    return points;
  }, [bird]);

  // 生成平滑的曲线路径
  const pathPoints = useMemo(() => getCurvedPath(waypoints), [waypoints]);

  // 计算当前位置 (在曲线路径上插值)
  const currentPos = useMemo(() => {
    if (pathPoints.length < 2) return pathPoints[0];
    
    const totalPoints = pathPoints.length - 1;
    const pointProgress = (progress / 100) * totalPoints;
    const pointIndex = Math.min(Math.floor(pointProgress), totalPoints - 1);
    const localProgress = pointProgress - pointIndex;
    
    const p1 = pathPoints[pointIndex];
    const p2 = pathPoints[pointIndex + 1];
    
    return [
      p1[0] + (p2[0] - p1[0]) * localProgress,
      p1[1] + (p2[1] - p1[1]) * localProgress
    ] as [number, number];
  }, [pathPoints, progress]);

  // 自动播放逻辑
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.12; 
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying, setProgress, setIsPlaying]);

  // 自定义飞鸟图标
  const birdIcon = L.divIcon({
    className: 'custom-bird-icon',
    html: `
      <div class="relative" style="transform: translate(-50%, -50%)">
        <!-- 进度标签 - 绝对定位在上方，不影响中心锚点 -->
        <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg border border-[#4FC3F7]/20 flex items-center gap-2 whitespace-nowrap">
          <span class="text-[10px] font-serif text-[#4FC3F7] font-bold tracking-wider">
            ${Math.round(progress)}% JOURNEY
          </span>
        </div>
        
        <!-- 飞鸟主体 - 中心点对准轨迹线 -->
        <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-[#4FC3F7]/30 animate-pulse-border animate-bob">
          <svg width="24" height="24" viewBox="-30 -30 60 60">
            <path class="animate-flap" d="${BIRD_ICON_PATH}" fill="#2D3E40" stroke="#2D3E40" stroke-width="1" />
          </svg>
        </div>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0]
  });

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F8F9FA] font-serif">
      <MapContainer 
        center={waypoints[0]} 
        zoom={4} 
        className="h-full w-full z-10"
        zoomControl={false}
        attributionControl={false}
      >
        {/* 使用 OpenTopoMap 瓦片，并应用 CSS 滤镜实现“白膜”质感 */}
        <TileLayer
          url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          className="topo-tile-layer"
        />
        
        <MapAutoBounds points={waypoints} />

        <Polyline 
          positions={pathPoints} 
          pathOptions={{ 
            color: '#2D3E40', 
            weight: 1, 
            opacity: 0.1,
            dashArray: '4, 6'
          }} 
        />

        {/* 主路径 - 带有发光感 */}
        <Polyline 
          positions={pathPoints} 
          pathOptions={{ 
            color: '#4FC3F7', 
            weight: 2.5, 
            opacity: 0.4,
            lineCap: 'round'
          }} 
        />

        {/* 流动路径 - 更加明显的动画 */}
        <Polyline 
          positions={pathPoints} 
          pathOptions={{ 
            color: '#FFFFFF', 
            weight: 1.5, 
            opacity: 0.8,
            dashArray: '2, 30',
            className: 'animate-route-flow'
          }} 
        />

        {/* 起点 - 星星 */}
        <Marker position={waypoints[0]} icon={L.divIcon({
          className: 'marker-star-origin',
          html: `
            <div class="flex flex-col items-center" style="transform: translate(-50%, -50%)">
              <svg width="30" height="30" viewBox="-15 -15 30 30" class="animate-twinkle">
                <path d="${STAR_PATH}" fill="#4FC3F7" filter="drop-shadow(0 0 5px rgba(79,195,247,0.8))" />
              </svg>
              <div class="mt-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[9px] font-serif shadow-sm tracking-widest uppercase">START</div>
            </div>
          `,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        })}>
          <Popup>起点: {bird.origin.label}</Popup>
        </Marker>

        {/* 终点 - 星星 */}
        <Marker position={waypoints[waypoints.length - 1]} icon={L.divIcon({
          className: 'marker-star-arrival',
          html: `
            <div class="flex flex-col items-center" style="transform: translate(-50%, -50%)">
              <svg width="30" height="30" viewBox="-15 -15 30 30" class="animate-twinkle" style="animation-delay: 1.5s">
                <path d="${STAR_PATH}" fill="#F27D26" filter="drop-shadow(0 0 5px rgba(242,125,38,0.8))" />
              </svg>
              <div class="mt-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[9px] font-serif shadow-sm tracking-widest uppercase">END</div>
            </div>
          `,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        })}>
          <Popup>终点: {bird.arrival.label}</Popup>
        </Marker>

        {/* 停歇点 */}
        {bird.stopovers.map((s, idx) => (
          <Marker 
            key={idx} 
            position={[parseCoords(s.coords).lat, parseCoords(s.coords).lng]}
            icon={L.divIcon({
              className: 'marker-stopover',
              html: '<div class="w-2 h-2 bg-white border-2 border-[#4FC3F7] rounded-full shadow-sm"></div>',
              iconSize: [8, 8],
              iconAnchor: [4, 4]
            })}
          >
            <Popup>
              <div className="p-1 font-serif">
                <h4 className="text-xs font-bold">{s.name}</h4>
                <p className="text-[10px] mt-1 opacity-70">{s.fact}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* 飞鸟当前位置 */}
        <Marker position={currentPos} icon={birdIcon} zIndexOffset={1000} />
      </MapContainer>

      {/* 极简行程追踪器 - 底部中央 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 w-[320px] bg-white/90 backdrop-blur-md px-5 py-3 rounded-full flex items-center gap-4 border border-[#2D3E40]/5 shadow-xl font-serif">
        <div className="flex flex-col min-w-[80px]">
          <span className="text-[7px] font-serif text-[#2D3E40]/30 uppercase tracking-widest">Position</span>
          <span className="text-[10px] font-serif text-[#2D3E40] truncate">
            {progress < 5 ? bird.origin.label : progress > 95 ? bird.arrival.label : "In Transit"}
          </span>
        </div>
        
        <div className="flex-1 relative h-1 bg-[#2D3E40]/5 rounded-full">
          {bird.milestones.map((_, idx) => (
            <div 
              key={idx}
              className={`absolute top-1/2 -translate-y-1/2 w-0.5 h-0.5 rounded-full z-10 ${progress >= (idx / (bird.milestones.length - 1)) * 100 ? 'bg-[#4FC3F7]' : 'bg-[#2D3E40]/10'}`}
              style={{ left: `${(idx / (bird.milestones.length - 1)) * 100}%` }}
            />
          ))}
          <motion.div 
            className="absolute inset-y-0 left-0 bg-[#4FC3F7] rounded-full"
            style={{ width: `${progress}%` }}
          />
          <input 
            type="range" 
            min="0" 
            max="100" 
            step="0.1"
            value={progress}
            onChange={(e) => setProgress(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          />
        </div>

        <div className="flex flex-col items-end min-w-[40px]">
          <span className="text-[7px] font-serif text-[#2D3E40]/30 uppercase tracking-widest">Prog</span>
          <span className="text-[10px] font-serif text-[#4FC3F7] font-bold">{Math.round(progress)}%</span>
        </div>
      </div>

      <style>{`
        .topo-tile-layer {
          filter: grayscale(1) contrast(1.2) brightness(1.05) opacity(0.8);
        }
        .leaflet-container {
          background: #F8F9FA !important;
        }
      `}</style>
    </div>
  );
}
